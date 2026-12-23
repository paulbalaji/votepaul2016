const links = [...document.querySelectorAll("#sidebar a")];
const sections = links.map(link => document.querySelector(link.hash));
let selected;
function highlight() {
  let current = links[0];
  for (const [i, section] of sections.entries()) {
    if (section.getBoundingClientRect().top < innerHeight * 0.42) current = links[i];
  }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 1) current = links.at(-1);
  if (selected === current) return;
  selected = current;
  for (const link of links) {
    link.classList.toggle("active", current === link);
    if (current === link) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
addEventListener("resize", highlight);
addEventListener("scroll", highlight, { passive: true });
highlight();

// Play once on a visible tab. The unfragmented icon is the static fallback.
window.addEventListener("load", () => {
  const icon = document.querySelector('link[rel="icon"]');
  const base = icon.href;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const frames = "abcd";
  let next = 0;
  function advance() {
    if (document.hidden || motion.matches || next === frames.length) {
      icon.href = base;
      return;
    }
    icon.href = base + "#" + frames[next++];
    setTimeout(advance, 180);
  }
  if (!document.hidden && !motion.matches) advance();
}, { once: true });
