import 'reset-css/reset.css';
import '../styles/index.css'
import { initPicksGallery } from "./picks-gallery.js";
import { initTestimonialsSlider } from "./testimonials-slider.js";
import { smoothScroll } from "./smoothScroll.js";
import { updateConsts } from "./consts.js";
import { handleClosingNavigationOnMobile } from "./handleClosingNavigationOnMobile.js";
import { handleTogglingNav } from "./handleClosingNavigationOnMobile.js";
import { toggleAccordion } from "./toggleAccordion.js";
import { gsapAnimation } from "./gsapAnimation.js";
import { subscribe } from "./subscribe.js";

document.addEventListener('DOMContentLoaded', () => {
  initPicksGallery();
  initTestimonialsSlider();
  smoothScroll();
  handleClosingNavigationOnMobile();
  handleTogglingNav();
  toggleAccordion();
  gsapAnimation()
  subscribe()

  document.addEventListener('resize', () => {
    updateConsts()
    handleClosingNavigationOnMobile()
  })
});
