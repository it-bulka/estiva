import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);



export const gsapAnimation = () => {
  animateCounters()
  animHeaderBlockHeader({
    wrapperClass: '.why-us',
    titleClass: '.why-us .text2',
    textClass: '.why-us__text'
  })

  animHeaderBlockHeader({
    wrapperClass: '.invest-card',
    titleClass: '.invest-card__title',
    textClass: '.invest-card__text'
  })

  animHeaderBlockHeader({
    wrapperClass: '.picks__header',
    titleClass: '.picks__header-title',
    textClass: '.picks__header-text'
  })

  animHeaderBlockHeader({
    wrapperClass: '.steps__header',
    titleClass: '.steps__header-title',
    textClass: '.steps__header-text'
  })

  animList({
    wrapperClass: '.steps__cards',
    itemClass: '.step-card'
  });

  animList({
    wrapperClass: '.fqa__list',
    itemClass: '.fqa__item'
  });

  animList({
    wrapperClass: '.find',
    itemClass: '.find__col--1'
  });

}

function animateCounters() {
  const counters = gsap.utils.toArray(".counter");

  ScrollTrigger.create({
    trigger: "#counters",
    start: "top 50%",
    once: true,
    onEnter: () => {
      counters.forEach(el => {
        console.log('Work');
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || "";

        gsap.fromTo(el,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            onUpdate() {
              el.innerText = Math.round(el.innerText) + suffix;
            }
          });
      });
    }
  });
}


function animHeaderBlockHeader({ wrapperClass, titleClass, textClass}) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: wrapperClass,
      start: "top 70%",
      toggleActions: "play reverse play reverse"
    },
    defaults: { duration: 0.8, ease: "power2.out" }
  })
  tl
    .from(titleClass, {
      x: -300,
      opacity: 0,
    })
    .from(textClass, {
      x: 300,
      opacity: 0,
    }, '-=0.4')
}


function animList({ itemClass, wrapperClass }) {
  const items = document.querySelectorAll(itemClass);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: wrapperClass,
      start: "top 70%",
      toggleActions: "play reset play reset"
    },
    defaults: { duration: 0.5, ease: "power2.out" }
  })

  tl.from(items, {
    y: 300,
    x: -30,
    opacity: 0,
    stagger: 0.2,
  });

}