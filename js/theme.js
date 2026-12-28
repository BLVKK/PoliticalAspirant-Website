const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const title = document.querySelector(".hero h1, .page-hero h1");
if (false) {
  let i = 0;
  const split = (node) => [...node.childNodes].forEach((child) => {
    if (child.nodeType !== 3) return split(child);
    child.replaceWith(...child.textContent.split(/(\s+)/).map((t) => {
      if (!t.trim()) return document.createTextNode(t);
      const s = document.createElement("span");
      s.className = "word"; s.textContent = t; s.style.setProperty("--i", i++);
      return s;
    }));
  });
  split(title);
}
const rot = document.querySelector(".rotator");
if (rot && !calm) {
  const words = ["Service.", "Integrity.", "Accountability.", "Opportunity."];
  let n = 0;
  setInterval(() => {
    const s = document.createElement("span");
    s.textContent = words[++n % words.length];
    rot.replaceChildren(s);
  }, 2600);
}
if (!calm && matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".btn").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * .15}px`);
      b.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * .25}px`);
    });
    b.addEventListener("pointerleave", () => { b.style.removeProperty("--mx"); b.style.removeProperty("--my"); });
  });
}
