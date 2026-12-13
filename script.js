const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-primary-nav]");
const narrow = window.matchMedia("(max-width: 760px)");

function setMenu(open) {
  toggle.hidden = !narrow.matches;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
  nav.hidden = narrow.matches && !open;
}

if (toggle && nav) {
  setMenu(false);
  narrow.addEventListener("change", () => setMenu(false));
  toggle.addEventListener("click", () => setMenu(nav.hidden));
  document.addEventListener("click", (event) => {
    if (event.target !== toggle && !nav.hidden && narrow.matches) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && narrow.matches && !nav.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("focusin", (event) => {
    if (!event.target.closest(".mast") && narrow.matches && !nav.hidden) setMenu(false);
  });
}
