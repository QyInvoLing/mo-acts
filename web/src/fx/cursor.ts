/** 像素方块光标：平滑跟随，悬停可交互元素时放大变色，移动时留下像素拖尾。 */
export function startCursor(): () => void {
  const dot = document.createElement("div");
  dot.className = "cursor";
  const core = document.createElement("span");
  dot.append(core);
  document.body.append(dot);

  let tx = innerWidth / 2;
  let ty = innerHeight / 2;
  let x = tx;
  let y = ty;
  let lastTrail = 0;
  let frameId = 0;

  const onMove = (event: PointerEvent): void => {
    tx = event.clientX;
    ty = event.clientY;
    const now = performance.now();
    if (now - lastTrail > 40) {
      lastTrail = now;
      spawnTrail(tx, ty);
    }
  };

  const onOver = (event: PointerEvent): void => {
    const target = event.target;
    const hot = target instanceof Element && target.closest("button, a, [data-hot]") !== null;
    dot.classList.toggle("is-hot", hot);
  };

  const onDown = (): void => dot.classList.add("is-down");
  const onUp = (): void => dot.classList.remove("is-down");

  const loop = (): void => {
    x += (tx - x) * 0.28;
    y += (ty - y) * 0.28;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    frameId = requestAnimationFrame(loop);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerover", onOver);
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  frameId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerover", onOver);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    dot.remove();
  };
}

function spawnTrail(x: number, y: number): void {
  const node = document.createElement("i");
  node.className = "trail";
  node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  node.addEventListener("animationend", () => node.remove());
  document.body.append(node);
}
