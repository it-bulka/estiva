
export let isMobile = window.matchMedia("(max-width: 768px)").matches;

export function updateConsts() {
  document.addEventListener('resize', () => {
    isMobile = window.matchMedia("(max-width: 768px)").matches;
  })
}