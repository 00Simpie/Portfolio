document.addEventListener("DOMContentLoaded", () => {
  const knop = document.querySelector("#dark-mode-toggle");
  const html = document.documentElement;

  const opgeslagen = localStorage.getItem("theme");
  if (opgeslagen === "dark" || (!opgeslagen && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    html.classList.add("dark");
  }

  if (!knop) return;

  knop.addEventListener("click", () => {
    html.classList.toggle("dark");
    localStorage.setItem("theme", html.classList.contains("dark") ? "dark" : "light");
  });
});