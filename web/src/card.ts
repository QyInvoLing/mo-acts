import type { Mission } from "../../act1";
import { el } from "./dom";
import { attachTilt } from "./fx/tilt";
import { sprite } from "./sprite";

export function missionCard(
  mission: Mission,
  tone: string,
  onOpen: (mission: Mission) => void,
): HTMLButtonElement {
  const button = el(
    "button",
    { class: "card", type: "button", style: `--tone: ${tone}` },
    el(
      "span",
      { class: "card-top" },
      el("span", { class: "card-num" }, String(mission.order).padStart(2, "0")),
      sprite(mission.name, tone),
    ),
    el("span", { class: "card-name" }, mission.name),
    el("span", { class: "card-summary txt" }, mission.summary),
    el("span", { class: "card-arrow", "aria-hidden": "true" }),
  );
  button.addEventListener("click", () => onOpen(mission));
  attachTilt(button);
  return button;
}
