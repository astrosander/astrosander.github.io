(() => {
const still = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
const V = [...document.querySelectorAll("video[data-hd]")];
V.forEach(v => { v.lite = v.getAttribute("src"); v.auto = !still; v.byScript = false;
  v.addEventListener("pause", () => { if (!v.byScript && !v.swapping) v.auto = false; v.byScript = false; });
  v.addEventListener("play", () => { if (!still) v.auto = true; }); });
const swap = (v, src) => { if (v.getAttribute("src") === src) return; const t = v.currentTime, p = !v.paused; v.swapping = true; v.src = src;
  v.addEventListener("loadedmetadata", () => { v.currentTime = t; if (p) v.play().catch(() => {}); v.swapping = false; }, { once: true }); v.load(); };
document.addEventListener("fullscreenchange", () => V.forEach(v => swap(v, document.fullscreenElement === v ? v.dataset.hd : v.lite)));
const io = new IntersectionObserver(E => E.forEach(e => { const v = e.target; if (document.fullscreenElement === v) return;
  if (e.isIntersecting) { if (v.auto) v.play().catch(() => {}); } else if (!v.paused) { v.byScript = true; v.pause(); } }), { threshold: 0.4 });
V.forEach(v => io.observe(v));
if (matchMedia("(hover: hover)").matches) document.querySelectorAll(".clip video[controls]").forEach(v => { v.tabIndex = 0;
  const show = () => { v.controls = document.fullscreenElement === v || v.matches(":hover") || v.matches(":focus-visible"); };
  ["mouseenter", "mouseleave", "focus", "blur"].forEach(n => v.addEventListener(n, show)); document.addEventListener("fullscreenchange", show); show(); });
})();
