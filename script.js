let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  let top = window.scrollY;
  sections.forEach(sec => {
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
      });
      sec.classList.add("show");
    }
  });
};

const typingElement = document.querySelector(".typing");
const careers = ["Web Developer", "Frontend Designer"];
let careerIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  let current = careers[careerIndex];
  if (isDeleting) {
    typingElement.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      careerIndex = (careerIndex + 1) % careers.length;
      setTimeout(typeEffect, 400);
    } else {
      setTimeout(typeEffect, 50);
    }
  } else {
    typingElement.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
    } else {
      setTimeout(typeEffect, 100);
    }
  }
}
typeEffect();

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuToggle.classList.toggle("open"); 
});
