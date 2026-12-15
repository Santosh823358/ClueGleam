/**
 * Lightweight multi-shape confetti cannon burst overlay for level victories.
 */
function drawStar(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = (i * Math.PI) / 5 - Math.PI / 2;
    const x = Math.cos(ang) * rad;
    const y = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

export function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '100';
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ['#facc15', '#38bdf8', '#f43f5e', '#4ade80', '#a855f7', '#fb923c', '#fde047'];
  const shapes = ['rect', 'rect', 'circle', 'star'];
  const W = window.innerWidth;
  const H = window.innerHeight;
  const pieces = Array.from({ length: 84 }, (_, idx) => {
    const origin = idx % 3; // 0: left cannon, 1: right cannon, 2: center
    const startX = origin === 0 ? W * 0.16 : origin === 1 ? W * 0.84 : W * (0.3 + Math.random() * 0.4);
    const startY = origin === 2 ? H * 0.42 : H * 0.62;
    const vxBase = origin === 0 ? 4.5 : origin === 1 ? -4.5 : 0;
    return {
      x: startX,
      y: startY,
      vx: vxBase + (Math.random() - 0.5) * 11,
      vy: (origin === 2 ? -8 : -11) - Math.random() * 8,
      w: 6 + Math.random() * 6,
      h: 4.5 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.24,
      shape: shapes[idx % shapes.length],
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    };
  });

  let frame = 0;
  function step() {
    frame++;
    ctx.clearRect(0, 0, W, H);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.34;
      p.vx *= 0.985;
      p.rot += p.vrot;
      if (frame > 58) p.life -= 0.025;
      if (p.life > 0 && p.y < H + 40) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'star') drawStar(ctx, p.w * 0.65);
        else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
    }
    if (alive && frame < 130) {
      requestAnimationFrame(step);
    } else {
      canvas.remove();
    }
  }
  requestAnimationFrame(step);
}
