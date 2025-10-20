const menuIconOpenBtn = document.querySelector(".nav__button--open");
const menuIconCloseBtn = document.querySelector(".nav_button--close");
const mobileMenu = document.querySelector(".nav");

menuIconOpenBtn.addEventListener("click", () => {
const state = menuIconOpenBtn.getAttribute("aria-expanded") === "false";

  menuIconOpenBtn.setAttribute("aria-expanded", state);
  mobileMenu.classList.add("nav--expanded");
  menuIconOpenBtn.style.display="none"
});

menuIconCloseBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("nav--expanded");
  menuIconOpenBtn.style.display="flex"
});
