// menu.js — submenu onder Portfolio openen/sluiten met toetsenbord

document.addEventListener("DOMContentLoaded", () => {
  const toggleButtons = document.querySelectorAll("[data-submenu-toggle]");

  toggleButtons.forEach((button) => {
    const submenuId = button.getAttribute("aria-controls");
    const submenu = document.getElementById(submenuId);
    if (!submenu) return;

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      submenu.hidden = isOpen;
    });

    button.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        button.setAttribute("aria-expanded", "false");
        submenu.hidden = true;
        button.focus();
      }
    });

    submenu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        button.setAttribute("aria-expanded", "false");
        submenu.hidden = true;
        button.focus();
      }
    });
  });
});