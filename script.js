// Navbar scroll effect
const navbar = document.getElementById('navbar');
const stickyCta = document.getElementById('stickyCta');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
    stickyCta.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    stickyCta.classList.remove('visible');
  }
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Animated counters
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

// Intersection Observer for counters & animations
const observerOptions = { threshold: 0.3 };
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => animateCounter(el));
      counterObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const statsSection = document.querySelector('.stats-section');
if (statsSection) counterObserver.observe(statsSection);

// Fade-in on scroll
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.track-card,.pub-card,.price-card,.highlight-card,.committee-card,.timeline-item,.timeline-glass-container,.about-text,.why-attend,.cfp-box').forEach(el => {
  el.classList.add('fade-ready');
  fadeObserver.observe(el);
});

// Registration form
const regForm = document.getElementById('registrationForm');
const formSuccess = document.getElementById('form-success');
if (regForm) {
  regForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('reg-submit');
    btn.textContent = 'Submitting...';
    btn.disabled = true;

    const data = {
      name: document.getElementById('reg-name').value,
      email: document.getElementById('reg-email').value,
      institute: document.getElementById('reg-institute').value,
      category: document.getElementById('reg-category').value,
      paper: document.getElementById('reg-paper').value,
      timestamp: new Date().toISOString()
    };

    // Save locally (localStorage as fallback)
    const existing = JSON.parse(localStorage.getItem('gcaisd_registrations') || '[]');
    existing.push(data);
    localStorage.setItem('gcaisd_registrations', JSON.stringify(existing));

    setTimeout(() => {
      regForm.style.display = 'none';
      formSuccess.style.display = 'block';
      btn.textContent = 'Submit Registration';
      btn.disabled = false;
    }, 1200);
  });
}

// Add fade-in CSS dynamically
const style = document.createElement('style');
style.textContent = `
  .fade-ready { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s ease; }
  .fade-in { opacity: 1 !important; transform: translateY(0) !important; }
`;
document.head.appendChild(style);
