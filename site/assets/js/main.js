// NEBULA Digital — main.js
(function () {
  // Apply saved theme immediately
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') {
    root.classList.toggle('light', stored === 'light');
  } else {
    // Respect system preference on first load
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    root.classList.toggle('light', prefersLight);
  }

  // Theme toggle
  const themeToggle = document.querySelector('[data-theme-toggle]');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      root.classList.toggle('light');
      const isLight = root.classList.contains('light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      themeToggle.setAttribute('aria-pressed', String(isLight));
    });
  }

  // Mobile nav toggle
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Close on escape and on navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  }

  // Intersection observer for reveal animations
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Basic form validation
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', (e) => {
      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const message = form.querySelector('textarea[name="message"]');
      let error = '';
      if (!name.value.trim()) error = 'Пожалуйста, укажите имя';
      else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) error = 'Введите корректный email';
      else if (message.value.trim().length < 10) error = 'Сообщение должно быть длиннее';
      const out = form.querySelector('[data-form-output]');
      if (error) {
        e.preventDefault();
        out.textContent = error;
        out.style.color = 'var(--color-warning)';
      } else {
        e.preventDefault();
        out.textContent = 'Спасибо! Мы свяжемся с вами в ближайшее время.';
        out.style.color = 'var(--color-accent)';
        form.reset();
      }
    });
  }
})();
