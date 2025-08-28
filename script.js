let currentIndex = 0;
const slides = document.getElementById("slides");
const dots = document.querySelectorAll("#dots span");
const totalSlides = slides.children.length;
function showSlide(index) {
  if (index >= totalSlides) index = 0;
  if (index < 0) index = totalSlides - 1;
  currentIndex = index;
  slides.style.transform = `translateX(${-index * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
  const figures = document.querySelectorAll(".slides figure");
  figures.forEach((fig, i) => {
    fig.classList.toggle("active", i === index);
  });
}
function nextSlide() { showSlide(currentIndex + 1); }
function prevSlide() { showSlide(currentIndex - 1); }
function goToSlide(index) { showSlide(index); }
let autoPlay = setInterval(() => { nextSlide(); }, 4000);
const slider = document.querySelector(".slider");
slider.addEventListener("mouseenter", () => clearInterval(autoPlay));
slider.addEventListener("mouseleave", () => {
  autoPlay = setInterval(() => { nextSlide(); }, 4000);
});
showSlide(0);