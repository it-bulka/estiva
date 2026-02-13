import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.mjs'

export const initTestimonialsSlider = () => {
  new Swiper('.testimonials__slider', {
    loop: true,
    autoHeight: true,
    effect: "slide",
    slidesPerView: 1,
    navigation: {
      nextEl: '.testimonials__slider-btn-next',
      prevEl: '.testimonials__slider-btn-prev',
    },
    a11y: {
      prevSlideMessage: 'Previous testimonial',
      nextSlideMessage: 'Next testimonial',
      slideLabelMessage: '{{index}} of {{slidesLength}}',
    },
  });
}