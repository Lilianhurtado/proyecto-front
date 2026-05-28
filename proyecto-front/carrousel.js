document.addEventListener("DOMContentLoaded", function () {
  autoplayCarousel();
});

function autoplayCarousel() {
  const carouselEl = document.getElementById("carousel");
  if (!carouselEl) return;

  const slideContainerEl = carouselEl.querySelector("#slide-container");
  const slides = Array.from(carouselEl.querySelectorAll(".slide-c"));
  const total = slides.length;
  let currentIndex = 0;
  let autoplay = null;

  const goTo = (index) => {
    currentIndex = (index + total) % total;
    const offset = slides[currentIndex].offsetLeft - slideContainerEl.offsetLeft;
    slideContainerEl.scrollTo({ left: offset, behavior: "smooth" });
  };

  const iniciarAutoplay = () => {
    detenerAutoplay();
    autoplay = setInterval(() => goTo(currentIndex + 1), 3000);
  };

  const detenerAutoplay = () => {
    if (autoplay) { clearInterval(autoplay); autoplay = null; }
  };

  document.querySelector("#back-button").addEventListener("click", () => {
    detenerAutoplay(); goTo(currentIndex - 1); iniciarAutoplay();
  });

  document.querySelector("#forward-button").addEventListener("click", () => {
    detenerAutoplay(); goTo(currentIndex + 1); iniciarAutoplay();
  });

  document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft") { detenerAutoplay(); goTo(currentIndex - 1); iniciarAutoplay(); }
    else if (e.code === "ArrowRight") { detenerAutoplay(); goTo(currentIndex + 1); iniciarAutoplay(); }
  });

  slideContainerEl.addEventListener("mouseenter", () => detenerAutoplay());
  slideContainerEl.addEventListener("mouseleave", () => iniciarAutoplay());

  iniciarAutoplay();
}
