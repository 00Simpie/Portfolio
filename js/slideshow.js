document.addEventListener("DOMContentLoaded", () => {
  const slideshow = document.querySelector("[data-slideshow]");
  if (!slideshow) return;

  const slides = slideshow.querySelectorAll("[data-slide]");
  const dots = slideshow.querySelectorAll("[data-slide-dot]");
  const prevBtn = slideshow.querySelector("[data-slide-prev]");
  const nextBtn = slideshow.querySelector("[data-slide-next]");
  const indicator = slideshow.querySelector("[data-slide-indicator]");
  if (!slides.length) return;

  let index = 0;
  let timer = null;
  const autoplay = slideshow.hasAttribute("data-autoplay");
  const interval = Number(slideshow.getAttribute("data-autoplay")) || 5000;

  function toonSlide(i) {
    index = (i + slides.length) % slides.length;

    slides.forEach((slide, n) => {
      slide.hidden = n !== index;
    });

    dots.forEach((dot, n) => {
      dot.style.opacity = n === index ? "1" : "0.4";
    });

    if (indicator) {
      indicator.textContent = `${index + 1} / ${slides.length}`;
    }
  }

  function volgende() {
    toonSlide(index + 1);
  }

  function vorige() {
    toonSlide(index - 1);
  }

  function startAuto() {
    if (!autoplay) return;
    stopAuto();
    timer = setInterval(volgende, interval);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  prevBtn?.addEventListener("click", () => {
    vorige();
    startAuto();
  });

  nextBtn?.addEventListener("click", () => {
    volgende();
    startAuto();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      toonSlide(Number(dot.getAttribute("data-slide-dot")));
      startAuto();
    });
  });

  toonSlide(0);
  startAuto();
});