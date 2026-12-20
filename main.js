// Two small helpers: a scroll progress bar and a highlighted nav link.

const bar = document.querySelector(".progress");
const links = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("main section[id]");

// 1. Fill the bar as the page scrolls
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (window.scrollY / max) * 100 + "%";
}, { passive: true });

// 2. Mark the nav link of the section that is on screen
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      link.classList.toggle("is-active", link.hash === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach((section) => observer.observe(section));