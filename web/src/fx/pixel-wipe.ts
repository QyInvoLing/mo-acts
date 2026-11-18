const COLORS = ["#3e6bff", "#ff4f6a", "#c77dff", "#3aa1a3"];
const DURATION = 960;

/**
 * 像素溶解转场：方块从中心长大覆盖屏幕，在最满时执行 onMidpoint 切换内容，
 * 随后方块缩小消失。返回的 Promise 在转场结束时完成。
 */
export function pixelWipe(canvas: HTMLCanvasElement, onMidpoint: () => void): Promise<void> {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  if (reduced || !ctx) {
    onMidpoint();
    return Promise.resolve();
  }

  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const cell = Math.max(28, Math.round(Math.min(innerWidth, innerHeight) / 16));
  const cols = Math.ceil(innerWidth / cell);
  const rows = Math.ceil(innerHeight / cell);
  const delay = new Float32Array(cols * rows);
  const color = new Uint8Array(cols * rows);
  for (let i = 0; i < delay.length; i++) {
    delay[i] = Math.random() * 0.45;
    color[i] = Math.floor(Math.random() * COLORS.length);
  }

  const start = performance.now();
  let fired = false;

  return new Promise((resolve) => {
    const step = (now: number): void => {
      const p = Math.min(1, (now - start) / DURATION);
      const cover = p < 0.5 ? p * 2 : (1 - p) * 2;
      if (!fired && p >= 0.5) {
        fired = true;
        onMidpoint();
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const v = Math.min(1, Math.max(0, cover * 1.5 - delay[i]));
          if (v <= 0) continue;
          const size = Math.round(cell * v);
          const offset = Math.round((cell - size) / 2);
          ctx.fillStyle = COLORS[color[i]];
          ctx.fillRect(c * cell + offset, r * cell + offset, size, size);
        }
      }

      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        resolve();
      }
    };
    requestAnimationFrame(step);
  });
}
