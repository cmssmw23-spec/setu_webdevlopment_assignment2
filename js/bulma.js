document.addEventListener("DOMContentLoaded", () => {
  const navbarBurgers = Array.prototype.slice.call(
    document.querySelectorAll(".navbar-burger"),
    0
  );

  navbarBurgers.forEach((burger) => {
    burger.addEventListener("click", () => {
      const menu = document.getElementById(burger.dataset.target);

      if (!menu) return;

      const isExpanded = burger.classList.toggle("is-active");
      burger.setAttribute("aria-expanded", String(isExpanded));
      menu.classList.toggle("is-active", isExpanded);
    });
  });

});
