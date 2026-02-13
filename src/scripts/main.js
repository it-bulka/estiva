import 'reset-css/reset.css';
import '../styles/index.css'
import { initPicksGallery } from "./picks-gallery.js";
import { initTestimonialsSlider } from "./testimonials-slider.js";
import { smoothScroll } from "./smoothScroll.js";
import { initNav } from "./initNav.js";
import { toggleAccordion, setAccordionSettings } from "./toggleAccordion.js";
import { gsapAnimation } from "./gsapAnimation.js";
import { subscribe } from "./subscribe.js";

const restartFnOnResize = () => {
  initPicksGallery();
  initTestimonialsSlider();
  initNav()
  toggleAccordion();
  gsapAnimation()
  setAccordionSettings()
}

document.addEventListener('DOMContentLoaded', () => {
  smoothScroll();
  subscribe()

  restartFnOnResize()
});

document.addEventListener('resize', () => {
  restartFnOnResize()
})
