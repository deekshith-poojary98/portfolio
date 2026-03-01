const yearElement = document.getElementById('year');
const menuButton = document.getElementById('menu-btn');
const nav = document.getElementById('site-nav');
const navLinks = document.querySelectorAll('.site-nav a');
const sections = document.querySelectorAll('main section[id]');

yearElement.textContent = new Date().getFullYear();

menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
  nav.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute('id');
      const corresponding = document.querySelector(`.site-nav a[href="#${id}"]`);
      if (!corresponding) {
        return;
      }
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        corresponding.classList.add('active');
      }
    });
  },
  {
    root: null,
    rootMargin: '-40% 0px -50% 0px',
    threshold: 0.01,
  }
);

sections.forEach((section) => observer.observe(section));

// ── Icons ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();
});

