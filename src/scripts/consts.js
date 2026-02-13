export const mqMobile = window.matchMedia("(max-width: 768px)");

export function isMobile() {
  return mqMobile.matches;
}