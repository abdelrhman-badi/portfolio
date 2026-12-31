const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Subtle reveal animations, with a no-observer fallback.
const targets = document.querySelectorAll(".hero-copy,.hero-visual,.section h2,.about-grid > *, .skill-card,.project-card,.education-row,.contact-inner");
targets.forEach((el, i) => {
  el.classList.add("reveal");
  if (el.matches(".skill-card,.project-card")) el.style.transitionDelay = `${(i % 4) * 65}ms`;
});
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  targets.forEach(el => observer.observe(el));
} else targets.forEach(el => el.classList.add("is-visible"));
