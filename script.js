// ============================================
//  COFFEE DARK SITE — script.js
// ============================================

// ── Navbar scroll ────────────────────────
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.background = 'rgba(13,13,13,0.98)';
  } else {
    navbar.style.background = 'rgba(13,13,13,0.8)';
  }
});

// ── Scroll reveal ────────────────────────
const revealEls = [
  '.hero-content', '.hero-img',
  '.about-card',
  '.menu-card',
  '.product-card',
  '.review-card',
  '.contact-wrap',
  '.blog-card'
];

revealEls.forEach(sel => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.10 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Smooth scroll ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Contact form submit ──────────────────
const contactBtn = document.querySelector('.contact-form .btn-gold');
if (contactBtn) {
  contactBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.contact-form input');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) {
        inp.style.color = '#e05a5a';
        inp.parentElement.style.borderColor = '#e05a5a';
        valid = false;
        setTimeout(() => {
          inp.style.color = '';
          inp.parentElement.style.borderColor = '';
        }, 1500);
      }
    });
    if (valid) {
      contactBtn.textContent = '✓ Message Sent!';
      contactBtn.style.background = '#2d7a3a';
      setTimeout(() => {
        contactBtn.textContent = 'Contact Now';
        contactBtn.style.background = '';
        inputs.forEach(inp => { inp.value = ''; });
      }, 2500);
    }
  });
}

// ── Add to Cart feedback ─────────────────
document.querySelectorAll('.btn-cart').forEach(btn => {
  btn.addEventListener('click', function () {
    const orig = this.textContent;
    this.textContent = '✓ Added!';
    this.style.background = '#2d7a3a';
    setTimeout(() => {
      this.textContent = orig;
      this.style.background = '';
    }, 1500);
  });
});
