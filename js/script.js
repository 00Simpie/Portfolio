document.addEventListener("DOMContentLoaded", () => {
  const jaarElementen = document.querySelectorAll("#jaar, .js-jaar");
  const ditJaar = new Date().getFullYear();
  jaarElementen.forEach((el) => {
    el.textContent = ditJaar;
  });
});