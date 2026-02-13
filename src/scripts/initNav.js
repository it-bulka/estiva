import { isMobile } from "./consts.js";

export function initNav() {
  const nav = document.querySelector(".nav");
  const burgerInput = document.querySelector("#nav-toggle");
  if (!nav || !burgerInput) return;

  nav.addEventListener("click", (e) => {
    if (!isMobile()) return;

    const link = e.target.closest("a");
    if (!link) return;

    e.preventDefault();
    document.body.classList.remove("no-scroll");
    burgerInput.checked = false;

    nav.addEventListener("transitionend", () => {
      window.location.href = link.href;
    }, { once: true });
  });

  burgerInput.addEventListener("change", (e) => {
    document.body.classList.toggle("no-scroll", e.target.checked);
  });
}
