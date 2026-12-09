// A menü kizárólag rámutatásra vagy billentyűzetes fókuszra nyílik; kattintás nem váltogatja.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".site-menu");
  if (!menu) return;

  const toggle = menu.querySelector(".menu-toggle");
  const dropdown = menu.querySelector(".dropdown");
  if (!toggle || !dropdown) return;

  const setExpanded = (expanded) => {
    toggle.setAttribute("aria-expanded", String(expanded));
  };

  toggle.addEventListener("pointerenter", () => setExpanded(true));
  dropdown.addEventListener("pointerenter", () => setExpanded(true));
  menu.addEventListener("pointerleave", () => setExpanded(false));
  menu.addEventListener("focusin", () => setExpanded(true));
  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) setExpanded(false);
  });
});
