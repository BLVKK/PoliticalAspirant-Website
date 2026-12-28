const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const next = (key, n) => {
  let i = Math.floor(Math.random() * n);
  try { const old = localStorage.getItem(key); if (old !== null) i = (+old + 1) % n; localStorage.setItem(key, i); } catch {}
  return i;
};
const hero = document.querySelector(".hero, .page-hero");
const TAU = Math.PI * 2, R = Math.random;
let light = false;
const ink = (dark, pale) => (a) => `rgba(${light ? pale : dark},${light ? Math.min(1, a * 3) : a})`;
const gold = ink("226,204,152", "150,115,31"), green = ink("46,190,125", "8,116,67"), red = ink("230,50,60", "181,18,27");
const tone = (i, a) => [gold, green, red][i % 3](a);

/* Backgrounds: each draws one frame */
const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const path = (g, c, f, from, to, step) => { g.strokeStyle = c; g.beginPath(); for (let v = from; v <= to; v += step) g.lineTo(...f(v)); g.stroke(); };
const backgrounds = {
  constellation: (g, w, h, t, p, m) => p.forEach((a, i) => {
    const x = (a.x * w + t * 12 * (a.z - .5) + w) % w, y = a.y * h;
    dot(g, x, y, 2, gold(.8));
    if (Math.hypot(x - m.x, y - m.y) < 180) path(g, gold(.35), (v) => (v ? [m.x, m.y] : [x, y]), 0, 1, 1);
  }),
  starflight: (g, w, h, t, p) => p.forEach((a) => {
    const d = (a.z + t * .12) % 1, x = w / 2 + (a.x - .5) * w * d * 2, y = h / 2 + (a.y - .5) * h * d * 2;
    dot(g, x, y, d * 2.6, gold(d));
  }),
  waves: (g, w, h, t) => { for (let i = 0; i < 16; i++) path(g, tone(i, .3), (x) => [x, h * .55 + i * 11 + Math.sin(x / 130 + t + i * .35) * 38], 0, w + 20, 20); },
  contours: (g, w, h, t) => { for (let i = 1; i < 18; i++) path(g, green(.35), (a) => { const r = i * 28 + Math.sin(a * 3 + i * .5 + t) * 14; return [w * .75 + Math.cos(a) * r * 1.3, h * .5 + Math.sin(a) * r]; }, 0, TAU + .1, .1); },
  lightfall: (g, w, h, t, p) => p.forEach((a, i) => {
    const y = ((a.y + t * (.12 + a.z * .2)) % 1.3) * h;
    g.fillStyle = tone(i, .45); g.fillRect(a.x * w, y - 60, 2, 60);
  }),
  rings: (g, w, h, t, p, m) => { for (let i = 0; i < 9; i++) { const d = (i / 9 + t * .08) % 1; g.strokeStyle = tone(i, 1 - d); g.beginPath(); g.arc(m.x < 0 ? w * .72 : m.x, m.x < 0 ? h / 2 : m.y, d * w * .6, 0, TAU); g.stroke(); } },
  dotfield: (g, w, h, t, p, m) => { for (let x = 14; x < w; x += 30) for (let y = 14; y < h; y += 30) { const near = Math.max(0, 1 - Math.hypot(x - m.x, y - m.y) / 150); dot(g, x, y, 1 + near * 4 + Math.sin(x / 90 + y / 70 + t * 2) * .7, near ? gold(.8) : green(.35)); } },
  orbs: (g, w, h, t, p) => p.slice(0, 14).forEach((a, i) => {
    const x = a.x * w + Math.sin(t * .4 + i) * 60, y = a.y * h + Math.cos(t * .3 + i) * 40, r = 40 + a.z * 70;
    const fill = g.createRadialGradient(x, y, 0, x, y, r); fill.addColorStop(0, tone(i, .35)); fill.addColorStop(1, tone(i, 0));
    dot(g, x, y, r, fill);
  }),
  beams: (g, w, h, t) => { for (let i = 0; i < 7; i++) { const x = w * (i / 6) + Math.sin(t * .5 + i * 2) * 90; g.fillStyle = tone(i, .12); g.beginPath(); g.moveTo(w * .7, -40); g.lineTo(x - 50, h); g.lineTo(x + 50, h); g.fill(); } },
  ribbons: (g, w, h, t) => { for (let i = 0; i < 36; i++) path(g, tone(Math.floor(i / 12), .25), (x) => [x, h * (.25 + Math.floor(i / 12) * .25) + Math.sin(x / 200 + t + i * .08) * 70 * Math.cos(x / 340 - t * .5) + i % 12 * 3], 0, w + 20, 20); },
};
const names = Object.keys(backgrounds);
let draw, stage = 0;
if (hero) {
  const cv = document.createElement("canvas"), g = cv.getContext("2d");
  cv.className = "hero-fx"; cv.setAttribute("aria-hidden", "true"); hero.prepend(cv);
  const points = Array.from({ length: 70 }, () => ({ x: R(), y: R(), z: R() }));
  const mouse = { x: -999, y: -999 };
  let w, h, seen = true, frame;
  draw = backgrounds[names[next("v-bg", names.length)]];
  const paint = (now) => { g.clearRect(0, 0, w, h); g.lineWidth = 1.2; draw(g, w, h, now / 1000, points, mouse); if (seen && !calm) frame = requestAnimationFrame(paint); };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio, 2); w = hero.clientWidth; h = hero.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); if (calm) paint(3000); }).observe(hero);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(frame); if (seen) frame = requestAnimationFrame(paint); }).observe(hero);
  hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
}

/* Headline, card, click and divider styles */
const texts = ["blur", "rise", "flip", "zoom", "slide", "drop", "type", "scramble"];
const h1 = hero?.querySelector("h1");
const original = h1?.innerHTML;
const headline = (style) => {
  if (!h1 || calm) return;
  h1.innerHTML = original;
  h1.setAttribute("aria-label", h1.textContent);
  let i = 0;
  const letters = [];
  const split = (node) => [...node.childNodes].forEach((c) => {
    if (c.nodeType !== 3) return split(c);
    c.replaceWith(...c.textContent.split(/(\s+)/).map((word) => {
      if (!word.trim()) return document.createTextNode(word);
      const box = document.createElement("span"); box.className = "w";
      [...word].forEach((ch) => { const s = document.createElement("span"); s.className = `ch t-${style}`; s.textContent = ch; s.style.setProperty("--i", i++); box.append(s); letters.push([s, ch]); });
      return box;
    }));
  });
  split(h1);
  if (style === "scramble") letters.forEach(([s, ch], n) => {
    let k = 0;
    const id = setInterval(() => { s.textContent = ++k > 6 + n / 2 ? (clearInterval(id), ch) : "ABCDEFGHKMNPRSTUVXZ"[Math.floor(R() * 19)]; }, 45);
  });
};
const cards = ["glare", "tilt", "lift", "border", "flood"];
const clicks = ["sparks", "ripple", "confetti", "stars", "bubbles"];
let click;
const apply = () => {
  headline(texts[next("v-text", texts.length)]);
  document.body.dataset.card = cards[next("v-card", cards.length)];
  click = clicks[next("v-click", clicks.length)];
};
apply();

addEventListener("pointerdown", (e) => {
  if (calm) return;
  const n = click === "ripple" ? 1 : 12;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("i"), a = (i / n) * TAU, d = 30 + R() * 45;
    s.className = `fx fx-${click}`;
    if (click === "stars") s.textContent = "✦";
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:${n > 1 ? Math.cos(a) * d : 0}px;--y:${n > 1 ? Math.sin(a) * d : 0}px;--c:${tone(i, 1)};--a:${a}rad`;
    document.body.append(s); setTimeout(() => s.remove(), 750);
  }
});
document.addEventListener("pointermove", (e) => {
  const c = e.target.closest(".priority-card, .priority-row, .editorial-panel, .contact-card");
  if (!c) return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  c.style.setProperty("--px", `${x * 100}%`); c.style.setProperty("--py", `${y * 100}%`);
  c.style.setProperty("--rx", `${(.5 - y) * 9}deg`); c.style.setProperty("--ry", `${(x - .5) * 9}deg`);
});

if (hero && !calm) {
  const b = document.createElement("button");
  b.className = "remix"; b.textContent = "✦ New look";
  b.onclick = () => { draw = backgrounds[names[next("v-bg", names.length)]]; apply(); };
  hero.append(b);
}

/* Faint copy of the banner effect behind the white areas below it */
if (hero && !calm) {
  const cv = document.createElement("canvas"), g = cv.getContext("2d");
  cv.className = "page-fx"; cv.setAttribute("aria-hidden", "true"); document.body.prepend(cv);
  const count = innerWidth < 700 ? 30 : 70;
  const points = Array.from({ length: count }, () => ({ x: R(), y: R(), z: R() }));
  const mouse = { x: -999, y: -999 };
  let w, h;
  const size = () => {
    const d = Math.min(devicePixelRatio, 1.5);
    w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
  };
  const paint = (now) => {
    const top = Math.max(0, hero.getBoundingClientRect().bottom);
    cv.style.clipPath = `inset(${top}px 0 0 0)`;
    g.clearRect(0, 0, w, h);
    if (top < h) {
      cv.style.opacity = draw === backgrounds.rings || draw === backgrounds.orbs ? .1 : .15;
      light = true; g.lineWidth = 1.5; draw(g, w, h, now / 1000, points, mouse); light = false;
    }
    requestAnimationFrame(paint);
  };
  addEventListener("resize", size);
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  size(); requestAnimationFrame(paint);
}
