import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from collections import Counter
from html.parser import HTMLParser

WRITE = True
OUT_DIR = r"d:\demo\mo-data"
BASE = "https://moapyr.miraheze.org"
API = BASE + "/w/api.php"
ACT_TITLES = {"1": "第一幕", "2": "第二幕", "3": "第三幕"}
# Usage: python _extract_act1.py [1|2|3]   (default 1). Writes act<N>.ts into OUT_DIR.
ACT_NO = sys.argv[1] if len(sys.argv) > 1 else "1"
if ACT_NO not in ACT_TITLES:
    raise SystemExit("用法: python _extract_act1.py [1|2|3]")
ACT_TITLE = ACT_TITLES[ACT_NO]
OUT_FILE = os.path.join(OUT_DIR, "act%s.ts" % ACT_NO)
EXPORT_NAME = "act%s" % ACT_NO
# Factions whose mission list is a separate page instead of a tab on the act page.
# act number -> [(faction name, list page title)]
EXTRA_FACTIONS = {"2": [("焚风反抗军", "焚风起源")]}

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
        "param", "source", "track", "wbr"}
SKIP_TAGS = {"script", "style", "noscript", "img", "meta", "link"}
SKIP_CLASSES = {"mw-editsection", "mw-editsection-visualeditor", "mw-cite-backlink"}
QUOTE_CLASSES = {"Quote_Left", "Quote_Right"}
HEADING_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
BLOCK_TAGS = {"p", "div", "li", "ul", "ol", "dl", "dt", "dd", "tr", "table", "caption",
              "thead", "tbody", "tfoot", "td", "th", "blockquote", "figure", "figcaption",
              "center", "section", "aside", "header", "footer"} | HEADING_TAGS
BLOCK_CONTENT = {"p", "div", "ul", "ol", "dl", "table", "blockquote", "figure", "center"}
INLINE_TAGS = {"a", "abbr", "b", "bdi", "bdo", "big", "br", "cite", "code", "data", "del",
               "dfn", "em", "font", "i", "img", "ins", "kbd", "mark", "q", "s", "samp",
               "small", "span", "strike", "strong", "sub", "sup", "time", "tt", "u", "var", "wbr"}
CJK_CLASS = "[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]"
CJK_NEWLINE = re.compile(r"(?<=" + CJK_CLASS + r")[ \t\r\f\v]*\n[ \t\r\n\f\v]*(?=" + CJK_CLASS + r")")
ASCII_WS = re.compile(r"[ \t\r\n\f\v]+")
ALL_WS = re.compile(r"\s+")

TS_HEADER = (
    "/**\n"
    " * __ACT_TITLE__（心灵终结战役剧情）的任务数据，按该幕页面中的阵营分组。\n"
    " *\n"
    " * 来源：https://moapyr.miraheze.org/wiki/__ACT_TITLE__ 及各任务详情页，抓取日期 2026-11-17。\n"
    " * 文字保持原文，未作翻译或改写；HTML 结构已转换为下方的类型化数据。\n"
    " * 未保存的内容：页面导航模板、“编辑”链接、引文框的引号符号（以 quote 类型表示）。\n"
    " */\n\n"
)

TS_TYPES = """export interface Act {
  /** 幕名 */
  title: string;
  /** 幕介绍：幕页面顶部的说明文字 */
  description: string;
  /** 三个阵营，每个阵营 12 个任务 */
  factions: Faction[];
}

export interface Faction {
  /** 阵营名称 */
  name: string;
  /** 阵营列表页开头的说明文字；阵营列在幕页面的标签页中时为 null */
  description: string | null;
  missions: Mission[];
}

export interface Mission {
  /** 阵营内的序号，从 1 开始，与页面中的 01–12 对应 */
  order: number;
  /** 任务名称 */
  name: string;
  /** 幕页面中引用的图片文件名 */
  image: string;
  /** 幕页面中的简介 */
  summary: string;
  /** 任务详情页 */
  detailPage: { title: string; url: string };
  /** 详情页右侧的信息框；页面没有时为 null */
  infobox: Infobox | null;
  /** 详情页第一个标题之前的内容 */
  intro: Block[];
  /** 详情页正文章节，按标题层级嵌套 */
  sections: Section[];
  /** 详情页末尾的脚注 */
  references: string[];
}

export interface Infobox {
  /** 信息框标题 */
  title: string;
  /** 信息框配图与图注；没有时为 null */
  image: { file: string; caption: string } | null;
  groups: InfoboxGroup[];
}

export interface InfoboxGroup {
  /** 分组标题，如“时间线”；没有时为 null */
  header: string | null;
  fields: InfoboxField[];
}

export interface InfoboxField {
  /** 字段名，如“发生于”；没有时为 null */
  label: string | null;
  /** 字段值，多行内容以换行符分隔 */
  value: string;
}

export interface Section {
  /** 章节标题（h2 或 h3） */
  title: string;
  blocks: Block[];
  /** 下一级标题下的章节 */
  sections: Section[];
}

export interface ListItem {
  text: string;
  children: ListItem[];
}

/** 正文内容块，按原文顺序排列 */
export type Block =
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; attribution: string | null }
  | { type: "list"; items: ListItem[] }
  | { type: "table"; rows: string[][] }
  | { type: "gallery"; items: { file: string; caption: string }[] }
  | { type: "image"; file: string; caption: string }
  | { type: "collapsible"; title: string; blocks: Block[] }
  | { type: "references"; items: string[] };

"""


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag = tag
        self.attrs = {k: (v or "") for k, v in attrs}
        self.children = []
        self.parent = parent

    @property
    def classes(self):
        return set(self.attrs.get("class", "").split())


class TreeBuilder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", [], None)
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.cur)
        self.cur.children.append(node)
        if tag not in VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        node = self.cur
        while node is not None and node.tag != tag:
            node = node.parent
        if node is not None and node.parent is not None:
            self.cur = node.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def walk(node):
    if node is None or isinstance(node, str):
        return
    for child in node.children:
        if not isinstance(child, str):
            yield child
            yield from walk(child)


def find_all(node, pred):
    return [n for n in walk(node) if pred(n)]


def find_first(node, pred):
    for n in walk(node):
        if pred(n):
            return n
    return None


def is_tag(n, *tags):
    return not isinstance(n, str) and n.tag in tags


def has_skip_class(n):
    return bool(n.classes & SKIP_CLASSES)


def norm(s):
    return ASCII_WS.sub(" ", CJK_NEWLINE.sub("", s))


def flat(n, skip_tags=frozenset()):
    if isinstance(n, str):
        return norm(n)
    if n.tag in SKIP_TAGS or n.tag in skip_tags or has_skip_class(n):
        return ""
    if n.tag == "br":
        return "\n"
    inner = "".join(flat(c, skip_tags) for c in n.children)
    return ("\n" + inner + "\n") if n.tag in BLOCK_TAGS else inner


def clean(s):
    lines = [ln.strip(" \t\xa0") for ln in s.split("\n")]
    return "\n".join(ln for ln in lines if ln)


def list_items(lst):
    items = []
    for child in lst.children:
        if isinstance(child, str):
            text = clean(norm(child))
            if text:
                items.append({"text": text, "children": []})
        elif child.tag == "li":
            own = clean(flat(child, frozenset({"ul", "ol"})))
            nested = []
            for sub in child.children:
                if is_tag(sub, "ul", "ol"):
                    nested.extend(list_items(sub))
            items.append({"text": own, "children": nested})
        elif child.tag in ("ul", "ol") and items:
            items[-1]["children"].extend(list_items(child))
    return items


def image_info(figure):
    link = find_first(figure, lambda n: n.tag == "a" and "title" in n.attrs)
    if link is not None:
        file_name = link.attrs["title"]
    else:
        img = find_first(figure, lambda n: n.tag == "img")
        file_name = img.attrs.get("alt", "") if img is not None else ""
    caption = find_first(figure, lambda n: n.tag == "figcaption")
    return {"file": file_name, "caption": clean(flat(caption)) if caption is not None else ""}


def gallery_block(ul):
    items = []
    for li in ul.children:
        if not is_tag(li, "li"):
            continue
        link = find_first(li, lambda n: n.tag == "a" and n.attrs.get("title", "").startswith("File:"))
        caption = find_first(li, lambda n: "gallerytext" in n.classes)
        items.append({
            "file": link.attrs["title"] if link is not None else "",
            "caption": clean(flat(caption)) if caption is not None else "",
        })
    return {"type": "gallery", "items": items}


def collapsible_block(div):
    content = next((c for c in div.children
                    if not isinstance(c, str) and "mw-collapsible-content" in c.classes), None)
    title = ""
    for c in div.children:
        if isinstance(c, str) or c is content:
            continue
        text = clean(flat(c))
        if text:
            title = text
            break
    blocks = blocks_of(content.children) if content is not None else []
    return {"type": "collapsible", "title": title, "blocks": blocks}


def references_items(div):
    items = []
    for li in find_all(div, lambda n: n.tag == "li"):
        ref = find_first(li, lambda n: "reference-text" in n.classes)
        text = clean(flat(ref if ref is not None else li))
        if text:
            items.append(text)
    return items


def table_parts(tbl):
    head, body = [], []
    for c in tbl.children:
        if isinstance(c, str):
            continue
        if c.tag == "thead":
            head.extend(r for r in c.children if is_tag(r, "tr"))
        elif c.tag in ("tbody", "tfoot"):
            body.extend(r for r in c.children if is_tag(r, "tr"))
        elif c.tag == "tr":
            body.append(c)
    return head, body


def cells_of(tr):
    return [c for c in tr.children if is_tag(c, "td", "th")]


def quote_block(tbl):
    texts, attributions = [], []
    for td in find_all(tbl, lambda n: n.tag == "td"):
        if td.classes & QUOTE_CLASSES:
            continue
        attributions.extend(clean(flat(s)) for s in find_all(td, lambda n: n.tag == "small"))
        text = clean(flat(td, frozenset({"small"})))
        if text:
            texts.append(text)
    attributions = [a for a in attributions if a]
    return {"type": "quote", "text": "\n".join(texts),
            "attribution": "\n".join(attributions) if attributions else None}


def table_blocks(tbl):
    if "navbox" in tbl.classes:
        return []
    if find_first(tbl, lambda n: bool(n.classes & QUOTE_CLASSES)) is not None:
        return [quote_block(tbl)]
    out = []
    for c in tbl.children:
        if is_tag(c, "caption"):
            text = clean(flat(c))
            if text:
                out.append({"type": "paragraph", "text": text})
    head, body = table_parts(tbl)
    rows = [cells_of(r) for r in head + body]
    cells = [c for row in rows for c in row]
    has_block = any(is_tag(x, *BLOCK_CONTENT) for c in cells for x in c.children)
    if len(cells) <= 1 or has_block:
        for c in cells:
            out.extend(blocks_of(c.children))
        return out
    out.append({"type": "table", "rows": [[clean(flat(c)) for c in row] for row in rows]})
    return out


def block_of(n):
    tag, cls = n.tag, n.classes
    if tag in SKIP_TAGS or has_skip_class(n):
        return []
    if tag in INLINE_TAGS:
        return blocks_of([n])
    if tag == "p":
        return blocks_of(n.children)
    if tag in ("ul", "ol"):
        if "gallery" in cls:
            return [gallery_block(n)]
        items = list_items(n)
        return [{"type": "list", "items": items}] if items else []
    if tag == "table":
        return table_blocks(n)
    if tag == "figure":
        return [dict(type="image", **image_info(n))]
    if tag == "blockquote":
        text = clean(flat(n))
        return [{"type": "quote", "text": text, "attribution": None}] if text else []
    if tag == "div" and "mw-collapsible" in cls:
        return [collapsible_block(n)]
    if tag == "div" and "mw-references-wrap" in cls:
        return [{"type": "references", "items": references_items(n)}]
    if tag in HEADING_TAGS or (tag == "div" and "mw-heading" in cls):
        text = clean(flat(n))
        return [{"type": "paragraph", "text": text}] if text else []
    return blocks_of(n.children)


def blocks_of(nodes):
    out, buf = [], []

    def flush():
        text = clean("".join(buf))
        buf.clear()
        if text:
            out.append({"type": "paragraph", "text": text})

    for n in nodes:
        if isinstance(n, str):
            buf.append(norm(n))
        elif n.tag in INLINE_TAGS:
            buf.append(flat(n))
        else:
            flush()
            out.extend(block_of(n))
    flush()
    return out


def heading_of(node):
    if isinstance(node, str):
        return None
    if node.tag in HEADING_TAGS:
        return int(node.tag[1]), clean(flat(node))
    if node.tag == "div" and "mw-heading" in node.classes:
        h = find_first(node, lambda x: x.tag in HEADING_TAGS)
        if h is not None:
            return int(h.tag[1]), clean(flat(h))
    return None


def parse_data(div):
    label_node = find_first(div, lambda n: n.tag == "h3" and "pi-data-label" in n.classes)
    value_node = find_first(div, lambda n: "pi-data-value" in n.classes)
    label = clean(flat(label_node)) if label_node is not None else None
    if value_node is not None:
        value = clean(flat(value_node))
    else:
        value = clean(flat(div, frozenset({"h3"})))
    return {"label": label, "value": value}


def parse_group(section):
    header, fields = None, []
    for c in section.children:
        if isinstance(c, str):
            continue
        if c.tag == "h2" and "pi-header" in c.classes:
            header = clean(flat(c))
        elif c.tag == "table":
            cap = next((x for x in c.children if is_tag(x, "caption")), None)
            if cap is not None:
                header = clean(flat(cap))
            head, body = table_parts(c)
            labels = [clean(flat(x)) for r in head for x in cells_of(r)]
            for r in body:
                for i, cell in enumerate(cells_of(r)):
                    label = labels[i] if i < len(labels) and labels[i] else None
                    fields.append({"label": label, "value": clean(flat(cell))})
        elif c.tag == "div" and "pi-data" in c.classes:
            fields.append(parse_data(c))
        else:
            text = clean(flat(c))
            if text:
                fields.append({"label": None, "value": text})
    return {"header": header, "fields": fields}


def parse_infobox(aside):
    title, image, groups = "", None, []
    for c in aside.children:
        if isinstance(c, str):
            continue
        if c.tag == "h2" and "pi-title" in c.classes:
            title = clean(flat(c))
        elif c.tag == "figure":
            image = image_info(c)
        elif c.tag == "section" and "pi-group" in c.classes:
            groups.append(parse_group(c))
        elif c.tag == "div" and "pi-data" in c.classes:
            groups.append({"header": None, "fields": [parse_data(c)]})
        else:
            text = clean(flat(c))
            if text:
                groups.append({"header": None, "fields": [{"label": None, "value": text}]})
    return {"title": title, "image": image, "groups": groups}


def strip_levels(sections):
    return [{"title": s["title"], "blocks": s["blocks"], "sections": strip_levels(s["sections"])}
            for s in sections]


def parse_content(root):
    intro, references = [], []
    top = {"level": 1, "blocks": intro, "sections": []}
    stack = [top]
    infobox = None
    for child in root.children:
        if is_tag(child, "aside") and "portable-infobox" in child.classes:
            infobox = parse_infobox(child)
            continue
        if is_tag(child, "div") and "mw-references-wrap" in child.classes:
            references.extend(references_items(child))
            continue
        heading = heading_of(child)
        if heading is not None:
            level, title = heading
            while len(stack) > 1 and stack[-1]["level"] >= level:
                stack.pop()
            section = {"level": level, "title": title, "blocks": [], "sections": []}
            stack[-1]["sections"].append(section)
            stack.append(section)
            continue
        if isinstance(child, str):
            stack[-1]["blocks"].extend(blocks_of([child]))
        else:
            stack[-1]["blocks"].extend(block_of(child))
    return infobox, intro, strip_levels(top["sections"]), references


def parse_root(html):
    tb = TreeBuilder()
    tb.feed(html)
    tb.close()
    root = find_first(tb.root, lambda n: "mw-parser-output" in n.classes)
    if root is None:
        raise RuntimeError("mw-parser-output not found")
    return root


def api_parse(title):
    qs = urllib.parse.urlencode({"action": "parse", "page": title, "prop": "text",
                                 "format": "json", "formatversion": "2", "redirects": "1"})
    req = urllib.request.Request(API + "?" + qs, headers={"User-Agent": "mo-data-extractor/1.0"})
    with urllib.request.urlopen(req, timeout=90) as resp:
        data = json.load(resp)
    if "error" in data:
        raise RuntimeError(title + ": " + json.dumps(data["error"], ensure_ascii=False))
    return data["parse"]["text"]


def parse_panel(panel):
    missions, current, loose = [], None, []

    def close_current():
        # Some summaries are bare text nodes (no <p>), so they are collected as loose text.
        if current is not None and not current["summary"]:
            current["summary"] = clean("".join(loose))
        loose.clear()

    for child in panel.children:
        heading = heading_of(child)
        if heading is not None and heading[0] == 2:
            close_current()
            current = {"name": heading[1], "image": "", "detailTitle": "", "detailHref": "", "summary": ""}
            missions.append(current)
            continue
        if current is None:
            continue
        if isinstance(child, str):
            loose.append(norm(child))
        elif child.tag == "figure":
            link = find_first(child, lambda n: n.tag == "a" and "title" in n.attrs)
            current["image"] = link.attrs["title"] if link is not None else ""
        elif child.tag == "dl":
            link = find_first(child, lambda n: n.tag == "a" and "href" in n.attrs)
            if link is not None:
                current["detailTitle"] = link.attrs.get("title", "") or clean(flat(link))
                current["detailHref"] = link.attrs["href"]
        elif child.tag == "p":
            if not current["summary"]:
                current["summary"] = clean(flat(child))
        elif child.tag in INLINE_TAGS:
            loose.append(flat(child))
    close_current()
    return missions


def page_intro(root):
    """Paragraphs before the first heading of a list page, joined with newlines (None if none)."""
    parts = []
    for child in root.children:
        if heading_of(child) is not None:
            break
        if is_tag(child, "p"):
            text = clean(flat(child))
            if text:
                parts.append(text)
    return "\n".join(parts) if parts else None


def parse_act(root):
    tabber = find_first(root, lambda n: n.tag == "div" and "tabber" in n.classes)
    description = ""
    for child in root.children:
        if child is tabber:
            break
        if is_tag(child, "p"):
            text = clean(flat(child))
            if text:
                description = text
                break
    names = []
    nav = find_first(tabber, lambda n: n.tag == "nav")
    for n in walk(nav):
        if n.tag in ("a", "button"):
            text = clean(flat(n))
            if text and text not in names:
                names.append(text)
    panels = find_all(tabber, lambda n: n.tag == "article" and "tabber__panel" in n.classes)
    if len(names) != len(panels):
        raise RuntimeError("tab names %r do not match %d panels" % (names, len(panels)))
    return description, [{"name": name, "panelMissions": parse_panel(p)}
                         for name, p in zip(names, panels)]


def visible_text_nodes(node, out):
    if isinstance(node, str):
        s = ALL_WS.sub("", node)
        if s:
            out.append(s)
        return
    if node.tag in SKIP_TAGS or has_skip_class(node) or (node.classes & QUOTE_CLASSES):
        return
    if node.tag == "table" and "navbox" in node.classes:
        return
    for child in node.children:
        visible_text_nodes(child, out)


def data_strings(value, out):
    if isinstance(value, str):
        out.append(ALL_WS.sub("", value))
    elif isinstance(value, dict):
        for v in value.values():
            data_strings(v, out)
    elif isinstance(value, list):
        for v in value:
            data_strings(v, out)


def missing_text(root, data, allowed=frozenset()):
    nodes, parts = [], []
    visible_text_nodes(root, nodes)
    data_strings(data, parts)
    joined = "".join(parts)
    return [t for t in nodes if t not in joined and t not in allowed]


def count_types(blocks, counter):
    for b in blocks:
        counter[b["type"]] += 1
        if b["type"] == "collapsible":
            count_types(b["blocks"], counter)


def count_sections(sections, counter):
    total = 0
    for s in sections:
        total += 1
        count_types(s["blocks"], counter)
        total += count_sections(s["sections"], counter)
    return total


def ts_value(v, ind=0):
    pad = "  " * ind
    if v is None:
        return "null"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, int):
        return str(v)
    if isinstance(v, str):
        return json.dumps(v, ensure_ascii=False).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    if isinstance(v, list):
        if not v:
            return "[]"
        body = ",\n".join(pad + "  " + ts_value(x, ind + 1) for x in v)
        return "[\n" + body + "\n" + pad + "]"
    if isinstance(v, dict):
        if not v:
            return "{}"
        body = ",\n".join(pad + "  " + k + ": " + ts_value(x, ind + 1) for k, x in v.items())
        return "{\n" + body + "\n" + pad + "}"
    raise TypeError(repr(type(v)))


def main():
    act_root = parse_root(api_parse(ACT_TITLE))
    description, raw_factions = parse_act(act_root)
    for name, page in EXTRA_FACTIONS.get(ACT_NO, []):
        list_root = parse_root(api_parse(page))
        raw_factions.append({"name": name, "panelMissions": parse_panel(list_root),
                             "description": page_intro(list_root), "root": list_root})
    problems, notes = [], []
    counter = Counter()
    total_chars = 0
    total_sections = 0
    factions = []
    for raw in raw_factions:
        if len(raw["panelMissions"]) != 12:
            notes.append("%s: 任务数为 %d" % (raw["name"], len(raw["panelMissions"])))
        missions = []
        for order, pm in enumerate(raw["panelMissions"], start=1):
            if not (pm["image"] and pm["summary"] and pm["detailTitle"] and pm["detailHref"]):
                problems.append("%s: 第一幕页面字段缺失 %r" % (pm["name"], pm))
            time.sleep(0.2)
            root = parse_root(api_parse(pm["detailTitle"]))
            infobox, intro, sections, references = parse_content(root)
            if infobox is not None and infobox["title"] != pm["name"]:
                notes.append("%s: 信息框标题为 %s" % (pm["name"], infobox["title"]))
            quote = next((b for b in intro if b["type"] == "quote"), None)
            if quote is None or ALL_WS.sub("", quote["text"]) != ALL_WS.sub("", pm["summary"]):
                notes.append("%s: 详情页开头引文与第一幕简介不一致" % pm["name"])
            aside = find_first(root, lambda n: n.tag == "aside")
            if aside is not None and sum(1 for c in aside.children if is_tag(c, "figure")) > 1:
                problems.append("%s: 信息框图片超过 1 张" % pm["name"])
            mission_data = {"infobox": infobox, "intro": intro, "sections": sections, "references": references}
            missing = missing_text(root, mission_data)
            if missing:
                problems.append("%s: 未覆盖的文字 %r" % (pm["name"], missing[:5]))
            count_types(intro, counter)
            total_sections += count_sections(sections, counter)
            parts = []
            data_strings(mission_data, parts)
            total_chars += sum(len(p) for p in parts)
            missions.append({
                "order": order,
                "name": pm["name"],
                "image": pm["image"],
                "summary": pm["summary"],
                "detailPage": {"title": pm["detailTitle"], "url": BASE + pm["detailHref"]},
                "infobox": infobox,
                "intro": intro,
                "sections": sections,
                "references": references,
            })
            print("ok %s %02d %s" % (raw["name"], order, pm["name"]))
        if raw.get("root") is not None:
            list_data = {"description": raw["description"], "missions": [
                {"name": m["name"], "image": m["image"], "summary": m["summary"], "detailPage": m["detailPage"]}
                for m in missions]}
            list_missing = missing_text(raw["root"], list_data, allowed=frozenset({"详见页面:"}))
            if list_missing:
                problems.append("%s: 列表页未覆盖的文字 %r" % (raw["name"], list_missing[:5]))
        factions.append({"name": raw["name"], "description": raw.get("description"), "missions": missions})

    act = {"title": ACT_TITLE, "description": description, "factions": factions}
    act_data = {"description": description, "factions": [
        {"name": f["name"], "missions": [
            {"name": m["name"], "image": m["image"], "summary": m["summary"], "detailPage": m["detailPage"]}
            for m in f["missions"]]} for f in factions]}
    act_missing = missing_text(act_root, act_data, allowed=frozenset({"详见页面:"}))
    if act_missing:
        problems.append("第一幕页面未覆盖的文字 %r" % act_missing[:5])

    print("任务总数:", sum(len(f["missions"]) for f in factions))
    print("章节总数:", total_sections)
    print("内容块类型:", dict(counter))
    print("数据文字总长:", total_chars)
    for note in notes:
        print("NOTE", note)
    for p in problems:
        print("PROBLEM", p)
    if problems or not WRITE:
        print("未写入文件，问题数:", len(problems))
        return
    sources = "".join(" * 阵营“%s”的任务列表来自“%s”页面。\n" % (name, page)
                      for name, page in EXTRA_FACTIONS.get(ACT_NO, []))
    header = TS_HEADER.replace("__ACT_TITLE__", ACT_TITLE).replace(" */\n\n", sources + " */\n\n", 1)
    text = (header + TS_TYPES
            + ("export const %s: Act = " % EXPORT_NAME) + ts_value(act, 0) + ";\n")
    os.makedirs(os.path.dirname(OUT_FILE), exist_ok=True)
    with open(OUT_FILE, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    print("已写入", OUT_FILE, os.path.getsize(OUT_FILE), "字节")


if __name__ == "__main__":
    main()
