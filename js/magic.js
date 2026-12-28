const $ = (s) => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const add = (tag, cls, parent = document.body) => parent.appendChild(Object.assign(document.createElement(tag), { className: cls }));

const bar = add("div", "progress"), top_ = add("button", "to-top");
top_.textContent = "↑"; top_.setAttribute("aria-label", "Back to top");
top_.onclick = () => scrollTo({ top: 0 });
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $(".site-header").classList.toggle("scrolled", scrollY > 40);
  top_.classList.toggle("show", scrollY > 600);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();

addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $(".main-nav.open")) $(".menu-toggle").click();
});

/* Priority picker */
const KEY = "gm-priorities";
let picks = [];
try { picks = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
const cards = document.querySelectorAll(".priority-card, .priority-row");
if (cards.length) {
  const tray = add("div", "tray"), label = add("span", "", tray), send = add("a", "btn primary", tray);
  label.setAttribute("aria-live", "polite");
  send.textContent = "Tell Gitari";
  send.href = location.pathname.includes("/pages/") ? "contact.html" : "pages/contact.html";
  const paint = () => {
    cards.forEach((c) => {
      const on = picks.includes(c.querySelector("h3").textContent);
      c.classList.toggle("picked", on);
      const b = c.querySelector(".pick");
      b.textContent = on ? "✓ Matters to me" : "This matters to me";
      b.setAttribute("aria-pressed", on);
    });
    label.textContent = `${picks.length} ${picks.length === 1 ? "priority" : "priorities"} chosen`;
    tray.classList.toggle("show", picks.length > 0);
  };
  cards.forEach((c) => {
    const h = c.querySelector("h3");
    add("button", "pick", h.parentElement).type = "button";
    c.addEventListener("click", () => {
      const t = h.textContent;
      picks = picks.includes(t) ? picks.filter((p) => p !== t) : [...picks, t];
      try { localStorage.setItem(KEY, JSON.stringify(picks)); } catch {}
      paint();
    });
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--x", `${e.clientX - r.left}px`);
      c.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  });
  paint();
}

const message = $("#message");
if (message && picks.length && !message.value) {
  message.value = `The priorities that matter most to me:\n- ${picks.join("\n- ")}\n\n`;
  $("#topic").value = "Development suggestion";
}

/* Hero lights: connected points that follow the visitor */
const hero = $(".hero, .page-hero");
if (false) {
  const cv = add("canvas", "hero-fx"), g = cv.getContext("2d");
  hero.prepend(cv); cv.setAttribute("aria-hidden", "true");
  let w, h, dots, mouse, seen = true, frame;
  const size = () => {
    const d = Math.min(devicePixelRatio, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    dots = Array.from({ length: Math.min(70, w / 16) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: Math.random() * .4 - .2, vy: Math.random() * .4 - .2 }));
  };
  const line = (a, b, max) => {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    g.strokeStyle = `rgba(197,166,106,${(1 - d / max) * .35})`;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  };
  const draw = () => {
    g.clearRect(0, 0, w, h);
    dots.forEach((p, i) => {
      p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
      g.fillStyle = "rgba(226,204,152,.8)";
      g.beginPath(); g.arc(p.x, p.y, 1.8, 0, 7); g.fill();
      for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 100);
      if (mouse) line(p, mouse, 180);
    });
    if (seen) frame = requestAnimationFrame(draw);
  };
  hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  hero.addEventListener("pointerleave", () => (mouse = null));
  new ResizeObserver(size).observe(hero); size();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(frame); if (seen) draw(); }).observe(hero);
}
