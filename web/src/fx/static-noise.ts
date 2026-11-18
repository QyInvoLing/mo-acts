const WIDTH = 96;
const HEIGHT = 54;

const live = new Set<HTMLCanvasElement>();
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = 0;

/** 电视雪花：每个像素随机亮度，带一点青色色偏。 */
function paint(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const image = ctx.createImageData(WIDTH, HEIGHT);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.random() * 255;
    data[i] = v * 0.25;
    data[i + 1] = v * 0.9;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

function tick(): void {
  for (const canvas of live) {
    if (!canvas.isConnected) {
      live.delete(canvas);
      continue;
    }
    paint(canvas);
  }
  if (live.size === 0) {
    window.clearInterval(timer);
    timer = 0;
  }
}

/** 创建一块持续闪烁的雪花画布，用作图片占位。卸载后自动停止刷新。 */
export function staticNoise(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  canvas.className = "static";
  paint(canvas);
  if (!reduced) {
    live.add(canvas);
    if (!timer) timer = window.setInterval(tick, 90);
  }
  return canvas;
}
