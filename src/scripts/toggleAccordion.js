export const toggleAccordion = () => {
  const accordion = document.querySelector(".accordion");
  if(!accordion) return;

  accordion.addEventListener("click", (e) => {
    const btn = e.target.closest(".accordion__button");
    if(!btn) return;

    const arrow = btn.querySelector(".accordion__arrow");
    if(arrow) arrow.classList.toggle("active");

    const content = btn.nextElementSibling;
    if(content) content.classList.toggle("active");
  });
}