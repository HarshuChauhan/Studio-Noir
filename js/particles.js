const sparkCanvas = document.getElementById("sparkCanvas");
const sctx = sparkCanvas.getContext("2d");

sparkCanvas.width = window.innerWidth;
sparkCanvas.height = window.innerHeight;

let sparks = [];

window.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 3; i++) {
    sparks.push({
      x: e.clientX,
      y: e.clientY,
      r: Math.random() * 2 + 1,
      alpha: 0.6,
      dx: Math.random() * 0.6 - 0.3,
      dy: Math.random() * 0.6 - 0.3
    });
  }
});

function animateSparks() {
  sctx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);

  sparks.forEach((s, i) => {
    s.x += s.dx;
    s.y += s.dy;
    s.alpha -= 0.01;

    if (s.alpha <= 0) sparks.splice(i, 1);

    sctx.beginPath();
    sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sctx.fillStyle = `rgba(194,161,77,${s.alpha})`;
    sctx.fill();
  });

  requestAnimationFrame(animateSparks);
}

animateSparks();

window.addEventListener("resize", () => {
  sparkCanvas.width = window.innerWidth;
  sparkCanvas.height = window.innerHeight;
});
