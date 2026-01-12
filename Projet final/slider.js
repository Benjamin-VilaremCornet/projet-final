let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
let h1;
let b;


function showSlide(index) {
  if (index >= slides.length) slideIndex = 0;
  if (index < 0) slideIndex = slides.length - 1;

  slides.forEach(slide => slide.classList.remove("active"));
  slides[slideIndex].classList.add("active");
}

function changeSlide(step) {
  if (step == 1){
    document.documentElement.style.setProperty('--start-pos', '100vw');
    document.documentElement.style.setProperty('--end-pos', '0');
    document.documentElement.style.setProperty('--start-pos2', '0');
    document.documentElement.style.setProperty('--end-pos2', '-100vw');
  }
  else{
    document.documentElement.style.setProperty('--start-pos', '-100vw');
    document.documentElement.style.setProperty('--end-pos', '0');
    document.documentElement.style.setProperty('--start-pos2', '0');
    document.documentElement.style.setProperty('--end-pos2', '100vw');
  };


  slideIndex += step;
  showSlide(slideIndex);

}

setInterval(() => changeSlide(1), 20000);