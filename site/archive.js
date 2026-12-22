const links = [...document.querySelectorAll("#sidebar a")];
function highlight() {
  let current = links[0];
  for (const link of links) {
    if (document.querySelector(link.hash).getBoundingClientRect().top < innerHeight * 0.42)
      current = link;
  }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 1) current = links.at(-1);
  for (const link of links) {
    link.classList.toggle("active", current === link);
    if (current === link) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
addEventListener("scroll", highlight, { passive: true });
highlight();
