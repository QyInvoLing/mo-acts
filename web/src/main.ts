import "@fontsource/fusion-pixel-12px-monospaced-sc/400.css";
import "./style.css";
import { act1, type Act, type Faction, type Mission } from "../../act1";
import { act2 } from "../../act2";
import { missionCard } from "./card";
import { byId, el, setChildren } from "./dom";
import { startCursor } from "./fx/cursor";
import { pixelWipe } from "./fx/pixel-wipe";
import { startStarfield } from "./fx/starfield";
import { media, renderBlock, renderInfobox, renderRefs, renderSection } from "./render";

const ACTS: readonly Act[] = [act1, act2];
const ACT_TONES = ["#ff4f6a", "#c77dff"];
const FACTION_TONES: Record<string, string> = {
  同盟国联军: "#3e6bff",
  苏维埃联盟: "#ff4f6a",
  厄普西隆军: "#c77dff",
  焚风反抗军: "#3aa1a3",
};
const FALLBACK_TONES = ["#3e6bff", "#ff4f6a", "#c77dff", "#3aa1a3"];

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches && !reduced;

const state = { act: 0, faction: 0, busy: false };

const bg = byId<HTMLCanvasElement>("bg");
const wipe = byId<HTMLCanvasElement>("wipe");
const actNav = byId<HTMLElement>("acts");
const factionNav = byId<HTMLElement>("factions");
const lede = byId<HTMLElement>("lede");
const ticker = byId<HTMLElement>("ticker");
const grid = byId<HTMLElement>("grid");
const dialog = byId<HTMLDialogElement>("detail");

let progressBar: HTMLElement | null = null;
let revealObserver: IntersectionObserver | null = null;

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function countMissions(act: Act): number {
  return act.factions.reduce((sum, faction) => sum + faction.missions.length, 0);
}

function toneOf(faction: Faction, index: number): string {
  return FACTION_TONES[faction.name] ?? FALLBACK_TONES[index % FALLBACK_TONES.length];
}

function currentFaction(): { faction: Faction; tone: string } {
  const faction = ACTS[state.act].factions[state.faction];
  return { faction, tone: toneOf(faction, state.faction) };
}

/* ---------- 导航 ---------- */

function levelButton(index: number, act: Act): HTMLButtonElement {
  const button = el(
    "button",
    {
      class: "level",
      type: "button",
      "aria-pressed": String(index === state.act),
      "data-key": `act-${index}`,
      style: `--tone: ${ACT_TONES[index]}`,
    },
    el("span", { class: "level-no" }, pad(index + 1)),
    el("span", { class: "level-name" }, act.title),
    el("span", { class: "level-count" }, pad(countMissions(act))),
  );
  button.addEventListener("click", () => select(index, 0));
  return button;
}

function factionButton(faction: Faction, index: number): HTMLButtonElement {
  const button = el(
    "button",
    {
      class: "faction",
      type: "button",
      "aria-pressed": String(index === state.faction),
      "data-key": `faction-${index}`,
      style: `--tone: ${toneOf(faction, index)}`,
    },
    el("span", { class: "faction-chip", "aria-hidden": "true" }),
    el("span", {}, faction.name),
    el("span", { class: "faction-count" }, String(faction.missions.length)),
  );
  button.addEventListener("click", () => select(state.act, index));
  return button;
}

function renderNav(): void {
  const act = ACTS[state.act];
  const { faction, tone } = currentFaction();

  setChildren(
    actNav,
    ACTS.map((item, index) => levelButton(index, item)),
  );
  setChildren(
    factionNav,
    act.factions.map((item, index) => factionButton(item, index)),
  );
  setChildren(
    lede,
    el("div", { class: "lede-act" }, act.description),
    faction.description ? el("div", { class: "lede-faction" }, faction.description) : false,
  );

  ticker.style.setProperty("--tone", tone);
  const group = (): HTMLElement =>
    el(
      "div",
      { class: "ticker-group" },
      faction.missions.map((mission) => el("span", {}, mission.name)),
    );
  setChildren(ticker, el("div", { class: "ticker-track" }, group(), group()));
}

function renderGrid(animate: boolean): void {
  const { faction, tone } = currentFaction();
  const cards = faction.missions.map((mission) =>
    missionCard(mission, tone, (item) => openMission(item, tone)),
  );
  setChildren(grid, cards);

  if (!animate || reduced) return;
  cards.forEach((card, index) => {
    card.animate(
      [
        { opacity: 0, transform: "translate3d(0, 52px, 0) scale(0.92)" },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
      ],
      {
        duration: 620,
        delay: index * 42,
        easing: "cubic-bezier(0.2, 0.9, 0.2, 1)",
        fill: "backwards",
      },
    );
  });
}

/** 切换幕或阵营：像素溶解转场，最满时替换内容。 */
function select(act: number, faction: number): void {
  if (state.busy) return;
  if (act === state.act && faction === state.faction) return;

  state.busy = true;
  const active = document.activeElement;
  const focusKey = active instanceof HTMLElement ? active.dataset.key : undefined;

  void pixelWipe(wipe, () => {
    state.act = act;
    state.faction = faction;
    renderNav();
    renderGrid(true);
    if (focusKey) {
      document.querySelector<HTMLElement>(`[data-key="${focusKey}"]`)?.focus({ preventScroll: true });
    }
  }).then(() => {
    state.busy = false;
  });
}

/* ---------- 任务驾驶舱 ---------- */

function observeReveals(): void {
  revealObserver?.disconnect();
  const targets = Array.from(dialog.querySelectorAll<HTMLElement>(".reveal"));
  if (reduced) {
    targets.forEach((target) => target.classList.add("is-in"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        revealObserver?.unobserve(entry.target);
      }
    },
    { root: dialog, threshold: 0.05, rootMargin: "0px 0px -4% 0px" },
  );
  targets.forEach((target) => revealObserver?.observe(target));
}

/** 按任务名在所有幕和阵营中查找，返回打开该任务的函数（使用该任务所在阵营的颜色）。 */
function jumpTo(name: string): (() => void) | undefined {
  for (const act of ACTS) {
    for (const [index, faction] of act.factions.entries()) {
      const mission = faction.missions.find((item) => item.name === name);
      if (mission) return () => openMission(mission, toneOf(faction, index));
    }
  }
  return undefined;
}

function openMission(mission: Mission, tone: string): void {
  if (state.busy) return;

  const bar = el("span", { class: "hud-bar" });
  progressBar = bar;

  const close = el(
    "button",
    { class: "hud-close", type: "button", "aria-label": "关闭", autofocus: "" },
    "X",
  );
  close.addEventListener("click", () => dialog.close());

  const hud = el(
    "header",
    { class: "hud", style: `--tone: ${tone}` },
    el("span", { class: "hud-num" }, pad(mission.order)),
    el("h2", { class: "hud-title" }, mission.name),
    el(
      "a",
      { class: "hud-link", href: mission.detailPage.url, target: "_blank", rel: "noopener noreferrer" },
      "原文",
    ),
    close,
    el("div", { class: "hud-track" }, bar),
  );

  const body = el(
    "article",
    { class: "mission", style: `--tone: ${tone}` },
    el(
      "div",
      { class: "mission-main" },
      media(mission.image, ""),
      mission.intro.map(renderBlock),
      mission.sections.map((section) => renderSection(section, 0)),
      mission.references.length > 0 ? renderRefs(mission.references) : false,
    ),
    mission.infobox ? renderInfobox(mission.infobox, jumpTo) : false,
  );

  setChildren(dialog, hud, body);
  dialog.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
  // 从信息框跳转时，原来的链接已被替换，焦点移到关闭按钮，避免焦点丢失。
  close.focus({ preventScroll: true });
  document.documentElement.classList.remove("has-cursor");
  observeReveals();
}

dialog.addEventListener("scroll", () => {
  if (!progressBar) return;
  const max = dialog.scrollHeight - dialog.clientHeight;
  const ratio = max > 0 ? dialog.scrollTop / max : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
});

dialog.addEventListener("close", () => {
  revealObserver?.disconnect();
  revealObserver = null;
  if (finePointer) document.documentElement.classList.add("has-cursor");
});

/* ---------- 启动 ---------- */

window.addEventListener(
  "pointermove",
  (event) => {
    const root = document.documentElement.style;
    root.setProperty("--px", ((event.clientX / innerWidth) * 2 - 1).toFixed(3));
    root.setProperty("--py", ((event.clientY / innerHeight) * 2 - 1).toFixed(3));
  },
  { passive: true },
);

startStarfield(bg);
if (finePointer) {
  startCursor();
  document.documentElement.classList.add("has-cursor");
}

renderNav();
renderGrid(false);
