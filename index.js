/* =========================================================
   Mobile navigation menu
   Toggles the "menu--open" class on <body>; the CSS handles
   the slide-in animation and locks page scroll while open.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  var openButton = document.getElementById("btn-menu-open");
  var closeButton = document.getElementById("btn-menu-close");
  var menuLinks = document.querySelectorAll(".menu__link");

  function openMenu() {
    document.body.classList.add("menu--open");
    openButton.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    document.body.classList.remove("menu--open");
    openButton.setAttribute("aria-expanded", "false");
  }

  openButton.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);

  // Close the menu after tapping any link so the page is visible
  menuLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Escape key closes the menu
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
});
