
const path = window.location.pathname;
const inPages = /\/pages\/[^/]+\.html$/.test(path);
const prefix = inPages ? "../" : "./";
document.querySelectorAll("[data-home]").forEach(a => a.href = prefix + "index.html");
document.querySelectorAll("[data-path]").forEach(a => a.href = prefix + a.dataset.path);
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "CLOSE ✕" : "MENU ☰";
});
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (toggle) toggle.textContent = "MENU ☰";
}));
const current = path.split("/").pop() || "index.html";
document.querySelectorAll(".main-nav a").forEach(a => {
  if (a.dataset.path.endsWith("/" + current) || (current === "index.html" && a.dataset.path === "index.html")) {
    a.setAttribute("aria-current", "page");
  }
});
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }), {threshold: .12});
  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}
