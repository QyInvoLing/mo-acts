/** 每个画布像素对应的屏幕像素数，画布小、放大后呈现大像素颗粒感。 */
const PIXEL = 4;

interface Star {
  x: number;
  y: number;
  z: number;
}

/** 星空穿越 + 合成器式透视地面 + 像素太阳。返回停止函数。 */
export function startStarfield(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => undefined;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stars: Star[] = [];
  let w = 1;
  let h = 1;
  let px = 0;
  let py = 0;
  let last = performance.now();
  let frameId = 0;

  const spawn = (initial: boolean): Star => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    z: initial ? Math.random() : 1,
  });

  const draw = (dt: number, t: number): void => {
    const horizon = Math.round(h * 0.64);
    const cx = w / 2 + px * 10;
    const cy = h * 0.4 + py * 6;

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#06050d";
    ctx.fillRect(0, 0, w, h);

    // 星星从中心向外飞散，靠近镜头时变亮变大
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.z -= dt * 0.18;
      if (s.z <= 0.02) {
        stars[i] = spawn(false);
        continue;
      }
      const sx = Math.round(cx + (s.x / s.z) * w * 0.5);
      const sy = Math.round(cy + (s.y / s.z) * h * 0.5);
      if (sx < 0 || sx >= w || sy < 0 || sy >= h) {
        stars[i] = spawn(false);
        continue;
      }
      const b = 1 - s.z;
      ctx.globalAlpha = 0.2 + b * 0.8;
      ctx.fillStyle = b > 0.82 ? "#ffffff" : b > 0.5 ? "#3e6bff" : "#8a7cff";
      const size = b > 0.8 ? 2 : 1;
      ctx.fillRect(sx, sy, size, size);
    }

    // 像素太阳：渐变圆盘 + 逐渐变粗的黑色条纹
    const sunR = Math.round(Math.min(w, h) * 0.22);
    const sunY = horizon - Math.round(sunR * 0.25);
    const sun = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
    sun.addColorStop(0, "#ffe27a");
    sun.addColorStop(0.5, "#ff3cac");
    sun.addColorStop(1, "#5b1f9e");
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(cx, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#06050d";
    for (let k = 0; k < 6; k++) {
      const y = Math.round(sunY + sunR * (0.05 + k * 0.17));
      const thick = 1 + Math.floor(k * 0.7);
      ctx.fillRect(Math.round(cx - sunR - 2), y, sunR * 2 + 4, thick);
    }

    // 地面：压暗后叠加向前流动的透视横线与汇聚竖线
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#07050f";
    ctx.fillRect(0, horizon, w, h - horizon);

    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#ff3cac";
    const rows = 16;
    const phase = (t * 0.35) % 1;
    for (let i = 0; i < rows; i++) {
      const f = (i + phase) / rows;
      const y = horizon + Math.round((h - horizon) * f * f);
      if (y > horizon && y < h) ctx.fillRect(0, y, w, 1);
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(255, 60, 172, 0.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = -14; i <= 14; i++) {
      ctx.moveTo(cx, horizon);
      ctx.lineTo(cx + i * w * 0.12, h);
    }
    ctx.stroke();

    // 地平线光晕
    const glow = ctx.createLinearGradient(0, horizon - 14, 0, horizon + 2);
    glow.addColorStop(0, "rgba(255, 60, 172, 0)");
    glow.addColorStop(1, "rgba(255, 60, 172, 0.7)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, horizon - 14, w, 16);
    ctx.globalAlpha = 1;
  };

  const resize = (): void => {
    w = Math.max(1, Math.ceil(innerWidth / PIXEL));
    h = Math.max(1, Math.ceil(innerHeight / PIXEL));
    canvas.width = w;
    canvas.height = h;
    stars.length = 0;
    const count = Math.round((w * h) / 240);
    for (let i = 0; i < count; i++) stars.push(spawn(true));
    draw(0, performance.now() / 1000);
  };

  const frame = (now: number): void => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    draw(dt, now / 1000);
    frameId = requestAnimationFrame(frame);
  };

  const onPointer = (event: PointerEvent): void => {
    px = (event.clientX / innerWidth) * 2 - 1;
    py = (event.clientY / innerHeight) * 2 - 1;
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  if (!reduced) frameId = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointer);
  };
}
