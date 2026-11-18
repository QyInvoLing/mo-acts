const SVG_NS = "http://www.w3.org/2000/svg";

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** 按名称生成左右对称的 8×8 像素徽章，同名必得同图。 */
export function sprite(seed: string, color: string): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "sprite");
  svg.setAttribute("viewBox", "0 0 8 8");
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.setAttribute("aria-hidden", "true");

  let state = hash(seed) || 1;
  const next = (): number => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };

  let d = "";
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 4; x++) {
      if (next() < 0.5) {
        d += `M${x} ${y}h1v1h-1z`;
        d += `M${7 - x} ${y}h1v1h-1z`;
      }
    }
  }

  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", color);
  svg.append(path);
  return svg;
}
