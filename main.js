// =============================================
//  PORTFOLIO — main.js
// =============================================

/* ---------- Navbar: scroll effect + active link ---------- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled style
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link highlight
  let current = '';
  sections.forEach(sec => {
    const sTop = sec.offsetTop - 90;
    if (window.scrollY >= sTop) current = sec.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

/* ---------- Hamburger menu (mobile) ---------- */
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll(
  '.about-grid, .skill-card, .project-card, .achievement-item, .contact-grid, .about-stat'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ---------- Contact form ---------- */
const contactForm = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Since there's no backend, show a friendly message
  // To actually send emails, hook up EmailJS or Formspree (see README)
  formNote.textContent = '✓ Message received! (connect a service like Formspree to make this real)';
  contactForm.reset();

  setTimeout(() => { formNote.textContent = ''; }, 5000);
});

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Resume button ---------- */
// Change the href to your actual resume PDF path, e.g. 'assets/resume.pdf'
const resumeBtn = document.getElementById('resume-btn');
resumeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.open('assets/ez_resume_pp.pdf', '_blank');
  // To enable: window.open('assets/resume.pdf', '_blank');
});


