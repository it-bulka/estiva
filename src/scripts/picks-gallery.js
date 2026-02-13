import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.mjs'
import { isMobile } from "./consts.js";

export const initPicksGallery = () => {
  // thumbnails
  const thumbs = new Swiper(".picks__gallery-thumbs", {
    loop: true,
    spaceBetween: 20,
    slidesPerView: 3,
    freeMode: false,
    watchSlidesProgress: true,
  });

  // main slider
  const main = new Swiper(".picks__gallery-main", {
    loop: true,
    spaceBetween: 10,
    speed: 800,
    effect: "creative",
    creativeEffect: {
      prev: { opacity: 0 },
      next: { opacity: 0, translate: [80, 80, -200], scale: 0.7  },
    },
    on: {
      slideChangeTransitionStart: (swiper) => {
        const prevSlide = swiper.slides[swiper.previousIndex];
        const activeSlide = swiper.slides[swiper.activeIndex];

        prevSlide.style.transition = 'opacity 0.7s';
        activeSlide.style.transition = 'opacity 1.2s, transform 1.2s';
      },
      init: (swiper) => {
        swiper.el.setAttribute("role", "region");
        swiper.el.setAttribute("aria-roledescription", "carousel");
        swiper.el.setAttribute("aria-label", "Featured properties slider");

        swiper.slides.forEach((slide, i) => {
          slide.setAttribute("role", "group");
          slide.setAttribute("aria-label", `Slide ${i + 1}`);
        });
      }
    },
    thumbs: {
      swiper: thumbs,
    },
    navigation: {
      nextEl: '.gallery-main__btn-next',
      prevEl: '.gallery-main__btn-prev',
    },
  });
}
