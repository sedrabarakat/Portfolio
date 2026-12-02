const MAX_POINTS = 70;
const AREA_PER_POINT = 15e3;
const LINK_DISTANCE = 150;
const SPEED = 0.3;
/** Draws the animated dots-and-lines network behind the hero. */
export function startNetworkBackground(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let points = [];
  const createPoint = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * SPEED,
    vy: (Math.random() - 0.5) * SPEED,
    radius: 1 + Math.random() * 2
  });
  function resize() {
    const box = canvas.parentElement.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const count = Math.round(Math.min(MAX_POINTS, width * height / AREA_PER_POINT));
    points = Array.from({ length: count }, createPoint);
  }
  function move(point) {
    point.x += point.vx;
    point.y += point.vy;
    if (point.x < 0 || point.x > width) point.vx *= -1;
    if (point.y < 0 || point.y > height) point.vy *= -1;
  }
  function drawLinks(point, index) {
    for (let other = index + 1; other < points.length; other++) {
      const distance = Math.hypot(point.x - points[other].x, point.y - points[other].y);
      if (distance >= LINK_DISTANCE) continue;
      ctx.strokeStyle = `rgba(76, 184, 255, ${(1 - distance / LINK_DISTANCE) * 0.5})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
      ctx.lineTo(points[other].x, points[other].y);
      ctx.stroke();
    }
  }
  function drawDot(point) {
    ctx.fillStyle = "rgba(190, 232, 255, 0.9)";
    ctx.beginPath();
    ctx.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  function frame() {
    ctx.clearRect(0, 0, width, height);
    points.forEach((point, index) => {
      if (!reduceMotion) move(point);
      drawLinks(point, index);
      drawDot(point);
    });
    if (!reduceMotion) requestAnimationFrame(frame);
  }
  resize();
  frame();
  window.addEventListener("resize", () => {
    resize();
    if (reduceMotion) frame();
  });
}
