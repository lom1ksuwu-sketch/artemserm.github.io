const canvas = document.createElement('canvas');
canvas.style.position = 'fixed';
canvas.style.inset = '0';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';

document.body.prepend(canvas);

const ctx = canvas.getContext('2d');

let w, h;
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const stars = Array.from({ length: 160 }, () => ({
  x: Math.random() * w,
  y: Math.random() * h,
  r: Math.random() * 1.3 + 0.4,
  v: Math.random() * 0.25 + 0.05,
  a: Math.random() * 0.6 + 0.2
}));

function draw() {
  ctx.clearRect(0, 0, w, h);

  for (const s of stars) {
    s.y += s.v;
    if (s.y > h) {
      s.y = 0;
      s.x = Math.random() * w;
    }

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = rgba(200,210,255,${s.a});
    ctx.fill();
  }

  requestAnimationFrame(draw);
}

draw();