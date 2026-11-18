import type { Block, Infobox, InfoboxField, ListItem, Section } from "../../act1";
import { el } from "./dom";
import { staticNoise } from "./fx/static-noise";

export function media(file: string, caption: string): HTMLElement {
  return el(
    "figure",
    { class: "media" },
    el(
      "div",
      { class: "media-frame" },
      staticNoise(),
      el("span", { class: "media-file" }, file || "NO SIGNAL"),
    ),
    caption ? el("figcaption", {}, caption) : false,
  );
}

export function renderBlock(block: Block): HTMLElement {
  switch (block.type) {
    case "paragraph":
      return el("p", { class: "txt" }, block.text);
    case "quote":
      return el(
        "blockquote",
        { class: "quote" },
        el("p", { class: "txt" }, block.text),
        block.attribution ? el("cite", {}, block.attribution) : false,
      );
    case "list":
      return renderList(block.items);
    case "table":
      return el(
        "table",
        { class: "tbl" },
        el(
          "tbody",
          {},
          block.rows.map((row) => el("tr", {}, row.map((cell) => el("td", { class: "txt" }, cell)))),
        ),
      );
    case "gallery":
      return el("div", { class: "gallery" }, block.items.map((item) => media(item.file, item.caption)));
    case "image":
      return media(block.file, block.caption);
    case "collapsible":
      return el(
        "details",
        { class: "fold" },
        el("summary", {}, block.title),
        el("div", { class: "fold-body" }, block.blocks.map(renderBlock)),
      );
    case "references":
      return renderRefs(block.items);
  }
}

export function renderList(items: ListItem[]): HTMLElement {
  return el(
    "ul",
    { class: "bullets" },
    items.map((item) =>
      el(
        "li",
        {},
        el("span", { class: "txt" }, item.text),
        item.children.length > 0 ? renderList(item.children) : false,
      ),
    ),
  );
}

export function renderRefs(items: string[]): HTMLElement {
  return el("ol", { class: "refs" }, items.map((item) => el("li", { class: "txt" }, item)));
}

/** 顶层章节带 reveal 类，进入视口时淡入滑出。 */
export function renderSection(section: Section, depth: number): HTMLElement {
  return el(
    "section",
    { class: depth === 0 ? "sec reveal" : "sec" },
    heading(Math.min(depth + 3, 6), section.title),
    section.blocks.map(renderBlock),
    section.sections.map((child) => renderSection(child, depth + 1)),
  );
}

/** 这些字段的值是任务名，点击后跳转到对应任务。 */
const JUMP_LABELS = ["上一个", "下一个"];

/**
 * 渲染信息框。jumpTo 接收任务名，找到任务时返回打开它的函数，找不到时返回 undefined。
 */
export function renderInfobox(
  box: Infobox,
  jumpTo: (name: string) => (() => void) | undefined,
): HTMLElement {
  return el(
    "aside",
    { class: "infobox" },
    el("div", { class: "ib-title" }, box.title),
    box.image ? media(box.image.file, box.image.caption) : false,
    box.groups.map((group) =>
      el(
        "div",
        { class: "ib-group" },
        group.header ? el("div", { class: "ib-header" }, group.header) : false,
        group.fields.map((field) =>
          el(
            "div",
            { class: field.label ? "ib-row" : "ib-row no-label" },
            field.label ? el("div", { class: "ib-label" }, field.label) : false,
            infoValue(field, jumpTo),
          ),
        ),
      ),
    ),
  );
}

function infoValue(
  field: InfoboxField,
  jumpTo: (name: string) => (() => void) | undefined,
): HTMLElement {
  const jump = field.label && JUMP_LABELS.includes(field.label) ? jumpTo(field.value) : undefined;
  if (!jump) return el("div", { class: "ib-value txt" }, field.value);

  const node = el(
    "div",
    { class: "ib-value txt ib-link", role: "link", tabindex: "0" },
    field.value,
  );
  node.addEventListener("click", jump);
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter") jump();
  });
  return node;
}

function heading(level: number, text: string): HTMLElement {
  const node = document.createElement(`h${level}`);
  node.textContent = text;
  return node;
}
