import { isMobile } from "./consts.js";

const nav = document.querySelector(".nav");
const burgerInput = document.querySelector("#nav-toggle");

export function handleClosingNavigationOnMobile() {
  if (!isMobile) return;

  if (!nav || !burgerInput) return;

  nav.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;

    e.preventDefault();
    document.body.classList.remove("no-scroll");
    burgerInput.checked = false;

    nav.addEventListener("transitionend", () => {
      window.location.href = link.href;
    }, { once: true });
  });
}

export function handleTogglingNav() {
  if (!nav || !burgerInput) return;

  burgerInput.addEventListener("change", (e) => {
    if(e.target.checked) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  })

}