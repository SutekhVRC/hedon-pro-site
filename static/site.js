// The top bar: solid once scrolled or while a menu is open; menus open on
// hover or click, and Escape closes them
const bar = document.querySelector(".topbar");
const solid = () => bar.classList.toggle("solid", scrollY > 10 || document.querySelector(".menu.open"));
addEventListener("scroll", solid, { passive: true });
solid();

const menus = document.querySelector(".menus");
for (const m of document.querySelectorAll(".menu")) {
  const b = m.querySelector("button");
  if (!b) continue;
  let t;
  const open = (on) => {
    // Only opening one closes the others (a late close here mustn't shut the
    // one you've moved on to). Switching straight from one to another swaps
    // the panels at once, without a fade out and back in.
    if (on) {
      const others = [...document.querySelectorAll(".menu.open")].filter((o) => o !== m);
      if (others.length) {
        menus.classList.add("swap");
        requestAnimationFrame(() => requestAnimationFrame(() => menus.classList.remove("swap")));
      }
      others.forEach((o) => { o.classList.remove("open"); o.querySelector("button")?.setAttribute("aria-expanded", false); });
    }
    m.classList.toggle("open", on);
    b.setAttribute("aria-expanded", on);
    solid();
  };
  b.addEventListener("click", () => open(!m.classList.contains("open")));
  m.addEventListener("mouseenter", () => { clearTimeout(t); open(true); });
  m.addEventListener("mouseleave", () => { t = setTimeout(() => open(false), 160); });
}
addEventListener("keydown", (e) => e.key === "Escape" && document.querySelectorAll(".menu.open").forEach((m) => m.classList.remove("open")));

// Things fade up as they enter the window; videos play only while seen
const io = new IntersectionObserver((es) => {
  for (const e of es) {
    if (e.target.tagName === "VIDEO") { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); continue; }
    if (e.isIntersecting) e.target.classList.add("in");
  }
}, { threshold: 0.2 });
document.querySelectorAll(".reveal, video[data-auto]").forEach((el) => io.observe(el));

// Narrow windows: the menu button opens the menu panel
const burger = document.querySelector(".burger"), mnav = document.querySelector(".mobile-nav");
burger?.addEventListener("click", () => { const on = !mnav.classList.contains("open"); mnav.classList.toggle("open", on); burger.setAttribute("aria-expanded", on); bar.classList.add("solid"); });

// Pictures in reading pages open big on a click; a click anywhere or Escape closes them
const box = document.querySelector(".lightbox");
if (box) {
  const big = box.querySelector("img");
  document.querySelectorAll("article img").forEach((img) => {
    img.classList.add("zoom"); img.tabIndex = 0; img.setAttribute("role", "button"); img.title = "Click to see it big";
    const open = () => { big.src = img.currentSrc || img.src; big.alt = img.alt; box.showModal(); };
    img.addEventListener("click", open);
    img.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  box.addEventListener("click", () => box.close());
}

// Adults only: the page stays blurred and out of reach until answered once
// in this browser (the head of base.html adds .gate before the page draws)
if (document.documentElement.classList.contains("gate")) {
  const yes = document.getElementById("ageYes");
  const rest = [...document.body.children].filter((el) => !el.classList.contains("age"));
  rest.forEach((el) => (el.inert = true));
  yes?.focus();
  yes?.addEventListener("click", () => {
    try { localStorage.setItem("hedon-adult", "yes"); } catch (e) {}
    document.documentElement.classList.remove("gate");
    rest.forEach((el) => (el.inert = false));
  });
}
