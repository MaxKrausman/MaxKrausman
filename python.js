// Draws the albino ball python above "What I'm into". It slithers forward as you scroll.
(function () {
  const svg = document.querySelector(".python");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let queued = false;

  function draw() {
    queued = false;
    const w = svg.clientWidth, h = svg.clientHeight;
    const size = h / 120;                      // everything scales with the band height
    const length = Math.min(640 * size, w * 0.8);
    const top = svg.getBoundingClientRect().top;
    const seen = still.matches ? 0.75 : Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight + h)));
    const headX = seen * (w + length * 0.35);

    // The path it follows is a gentle wave; walk back from the head to the tail.
    const wave = 34 * size, turn = 190 * size, mid = h * 0.55;
    const y = x => mid + Math.sin(x / turn * Math.PI) * wave * 0.75;
    const angle = x => Math.atan(Math.cos(x / turn * Math.PI) * wave * 0.75 * Math.PI / turn);
    const width = t => size * (t < 0.1 ? 9 + 70 * t : t > 0.45 ? 1.5 + 14.5 * Math.pow((1 - t) / 0.55, 0.7) : 16);

    let left = [], right = [], spots = "";
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, x = headX - t * length, a = angle(x), r = width(t);
      left.push([x + Math.sin(a) * r, y(x) - Math.cos(a) * r]);
      right.unshift([x - Math.sin(a) * r, y(x) + Math.cos(a) * r]);
    }
    for (let n = 0; n < 15; n++) {
      const t = 0.1 + n * 0.06, x = headX - t * length, r = width(t), side = n % 2 ? 1 : -1;
      const place = `translate(${x} ${y(x)}) rotate(${angle(x) * 57.3}) translate(0 ${side * r * 0.28})`;
      spots += `<g transform="${place}"><ellipse rx="${r * 0.82}" ry="${r * 0.56}" fill="#ffc928"/>` +
               `<circle cx="${-r * 0.2}" r="${r * 0.19}" fill="#fff"/></g>`;
    }
    const outline = left.concat(right).map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L");
    const s = size;
    svg.innerHTML =
      `<path d="M${outline}Z" fill="#fff" stroke="#8fa0ba" stroke-width="${1.75 * size}" stroke-linejoin="round"/>${spots}` +
      `<g transform="translate(${headX} ${y(headX)}) rotate(${angle(headX) * 57.3}) scale(${s})">` +
      `<path d="M30 0H44M44 0l7-4M44 0l7 4" stroke="#e0566b" stroke-width="2" fill="none" stroke-linecap="round"/>` +
      `<path d="M-8-9C2-17 16-15 27-7C33-3 33 3 27 7C16 15 2 17-8 9" fill="#fff" stroke="#8fa0ba" stroke-width="1.75"/>` +
      `<path d="M-6-6C4-11 14-9 24-4" stroke="#ffc928" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      `<circle cx="17" cy="-2.5" r="2.9" fill="#d3213f"/><circle cx="17.8" cy="-3.3" r="0.9" fill="#fff"/></g>`;
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  draw();
})();
