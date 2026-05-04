// script.js
console.log('Website Faiz Nur Badrieansya berhasil dimuat!');

const navToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

const revealElements = document.querySelectorAll('.section, .project-card, .skill-card, .about-card, .contact-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
});

revealElements.forEach(el => revealObserver.observe(el));
