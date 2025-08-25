// Typing effect
const text = "Learn English Faster – Small Steps, Big Changes";
let i = 0;
function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}
typing();

// Scroll Reveal
const reveals = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
  for (let el of reveals) {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  }
});

// Carousel
const quotes = [
  "“Practice a little every day.”",
  "“Mistakes are proof that you are trying.”",
  "“Small steps, big changes.”"
];
let qIndex = 0;
function showQuote(){
  const quoteEl = document.getElementById("quote");
  quoteEl.style.opacity = 0;
  setTimeout(()=>{
    quoteEl.innerText = quotes[qIndex];
    quoteEl.style.opacity = 1;
    qIndex = (qIndex + 1) % quotes.length;
  },500);
}
setInterval(showQuote, 3000);
// Menu burger mobile
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("header nav ul");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});
