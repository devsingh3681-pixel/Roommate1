// =============================================
// JUBLET LANDING PAGE — script.js
// =============================================

// ── Navbar scroll effect ──────────────────────
const navbar    = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;

  // Navbar glass effect
  if (scrolled > 40) {
    navbar.style.background  = 'rgba(255,255,255,0.92)';
    navbar.style.boxShadow   = '0 1px 20px rgba(0,0,0,0.07)';
  } else {
    navbar.style.background  = 'rgba(255,255,255,0.7)';
    navbar.style.boxShadow   = 'none';
  }

  // Back-to-top visibility
  if (backToTop) backToTop.classList.toggle('show', scrolled > 400);
});

// ── Hamburger / mobile nav ────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.contains('nav-mobile-open');
  navLinks.classList.toggle('nav-mobile-open', !isOpen);
  // Animate hamburger → X
  const spans = hamburger.querySelectorAll('span');
  if (!isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('nav-mobile-open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── Floating CTA show/hide ────────────────────
const floatingCta = document.getElementById('floatingCta');
const heroSection = document.getElementById('home');

const ctaObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    // Show CTA once hero is out of view
    floatingCta.classList.toggle('show', !entry.isIntersecting);
  });
}, { threshold: 0.1 });

if (heroSection) ctaObserver.observe(heroSection);

// ── Scroll-reveal animations ──────────────────
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// ── FAQ accordion ─────────────────────────────
function toggleFAQ(questionEl) {
  const item   = questionEl.parentElement;
  const isOpen = item.classList.contains('active');

  // Close all open items first
  document.querySelectorAll('.faq-item.active').forEach(openItem => {
    openItem.classList.remove('active');
  });

  // Open clicked item if it wasn't already open
  if (!isOpen) item.classList.add('active');
}
// Expose globally (called inline in HTML)
window.toggleFAQ = toggleFAQ;

// ── Smooth scroll for anchor links ───────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 90; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── Active nav link highlight ─────────────────
const sections   = document.querySelectorAll('section[id], div[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${entry.target.id}` ? 'var(--dark)' : '';
        a.style.fontWeight = a.getAttribute('href') === `#${entry.target.id}` ? '700' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));

// ── Stagger children of animated elements ─────
document.querySelectorAll('.features-grid, .steps-grid, .small-features, .testimonials-grid').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.classList.add('animate-on-scroll');
    child.style.transitionDelay = `${i * 0.1}s`;
    observer.observe(child);
  });
});

// ── Hero phone mockup 3D parallax on mouse ───
const heroMockups = document.querySelector('.hero-mockups');
if (heroMockups) {
  const phonesSection = heroMockups.closest('.hero');
  const left  = heroMockups.querySelector('.phone-wrapper.left');
  const center = heroMockups.querySelector('.phone-wrapper.center');
  const right = heroMockups.querySelector('.phone-wrapper.right');

  phonesSection.addEventListener('mousemove', (e) => {
    const rect = phonesSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;  // -0.5 to +0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5;

    if (left)   left.style.transform   = `rotateY(${15 - x * 10}deg) rotateX(${5 - y * 5}deg) translateY(${20 + y * 10}px)`;
    if (center) center.style.transform = `translateY(${-20 + y * 8}px) rotateX(${-y * 4}deg)`;
    if (right)  right.style.transform  = `rotateY(${-15 - x * 10}deg) rotateX(${5 - y * 5}deg) translateY(${20 + y * 10}px)`;
  });

  phonesSection.addEventListener('mouseleave', () => {
    if (left)   left.style.transform   = 'rotateY(15deg) rotateX(5deg) translateY(20px)';
    if (center) center.style.transform = 'translateY(-20px)';
    if (right)  right.style.transform  = 'rotateY(-15deg) rotateX(5deg) translateY(20px)';
  });
}

// ── Feature cards hover glow ──────────────────
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(232,185,35,0.06) 0%, white 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = 'white';
  });
});

// ── Step card hover number glow ───────────────
document.querySelectorAll('.step-card').forEach(card => {
  const num = card.querySelector('.step-num');
  card.addEventListener('mouseenter', () => {
    if (num) {
      num.style.background    = 'var(--yellow)';
      num.style.color         = 'var(--dark)';
      num.style.boxShadow     = '0 0 20px rgba(232,185,35,0.4)';
      num.style.transform     = 'scale(1.1)';
      num.style.transition    = 'all 0.3s';
    }
  });
  card.addEventListener('mouseleave', () => {
    if (num) {
      num.style.background = 'var(--dark)';
      num.style.color      = 'var(--yellow)';
      num.style.boxShadow  = 'none';
      num.style.transform  = 'scale(1)';
    }
  });
});

// ── Testimonial card subtle tilt ─────────────
document.querySelectorAll('.testimonial-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
    card.style.transform = `rotateX(${-y}deg) rotateY(${x}deg) translateY(-4px)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'none';
    card.style.transition = 'transform 0.5s ease';
  });
});

// ── Typing animation in hero pill ────────────
(function typingPill() {
  const phrases = [
    'Bengaluru\'s Roommate App',
    'Find Your Perfect Flatmate',
    'Lifestyle Matching Done Right',
  ];
  // Target only the pill inside .hero
  const heroPill = document.querySelector('.hero .pill');
  if (!heroPill) return;

  // Keep pill-dot, replace only the text node
  const textSpan = document.createElement('span');
  heroPill.appendChild(textSpan);
  // Remove original text node if any
  heroPill.childNodes.forEach(node => {
    if (node.nodeType === Node.TEXT_NODE) node.textContent = ' ';
  });

  let phrase   = 0;
  let char     = 0;
  let deleting = false;
  let paused   = false;

  function tick() {
    if (paused) return;
    const current = phrases[phrase];
    if (!deleting) {
      char++;
      textSpan.textContent = current.slice(0, char);
      if (char === current.length) {
        paused = true;
        setTimeout(() => { paused = false; deleting = true; }, 1800);
      }
    } else {
      char--;
      textSpan.textContent = current.slice(0, char);
      if (char === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        paused = true;
        setTimeout(() => { paused = false; }, 400);
      }
    }
  }

  setInterval(tick, 75);
})();

// ── Floating "Open Now" badge animation ───────
document.querySelectorAll('.ui-badge.open').forEach((badge, i) => {
  badge.style.animation = `pulse ${1.5 + i * 0.3}s ease-in-out infinite`;
});

// ── Counter animation for match score ─────────
function animateCounter(el, from, to, duration, suffix = '') {
  const start = performance.now();
  function update(time) {
    const elapsed  = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.round(from + (to - from) * eased) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Trigger counter when match screen enters viewport
const matchScore = document.querySelector('.ui-match-score');
if (matchScore) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(matchScore, 0, 87, 1200, '%');
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counterObserver.observe(matchScore);
}

// ── Progress bar animation ────────────────────
document.querySelectorAll('.match-bar-fill').forEach(bar => {
  const targetWidth = bar.style.width;
  bar.style.width   = '0%';
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          bar.style.transition = 'width 1s cubic-bezier(0.16, 1, 0.3, 1)';
          bar.style.width = targetWidth;
        }, 200);
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  barObserver.observe(bar);
});

// ── Scroll progress indicator ─────────────────
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #E8B923, #C99B0A);
  z-index: 200;
  width: 0%;
  transition: width 0.1s;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrolled  = window.scrollY;
  const maxScroll  = document.body.scrollHeight - window.innerHeight;
  const pct        = (scrolled / maxScroll) * 100;
  progressBar.style.width = `${pct}%`;
});

// ── "Back to top" on logo click ───────────────
document.querySelectorAll('.logo').forEach(logo => {
  logo.addEventListener('click', (e) => {
    if (logo.getAttribute('href') === '#') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});

// ── Persona card hover spotlight ─────────────
document.querySelectorAll('.persona-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const isSeeker = card.id === 'seekerCard';
    const color = isSeeker ? 'rgba(232,185,35,0.08)' : 'rgba(52,199,89,0.06)';
    card.style.background = `radial-gradient(circle at ${x}px ${y}px, ${color} 0%, rgba(255,255,255,0.04) 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = 'rgba(255,255,255,0.04)';
  });
});

// ── Comparison grid responsive fix ───────────
function fixComparisonGrid() {
  const grids = document.querySelectorAll('[style*="grid-template-columns:repeat(3,1fr)"]');
  grids.forEach(grid => {
    if (window.innerWidth < 640) {
      grid.style.gridTemplateColumns = '1fr';
    } else {
      grid.style.gridTemplateColumns = 'repeat(3,1fr)';
    }
  });
}
window.addEventListener('resize', fixComparisonGrid);
fixComparisonGrid();

// ── Console easter egg ────────────────────────
console.log(
  '%c🏠 Jublet %c— India\'s roommate compatibility platform',
  'color:#E8B923;font-size:1.4rem;font-weight:800;padding:4px 0',
  'color:#6B6B6B;font-size:0.9rem'
);
console.log('%cInterested in working with us? support@jublet.in', 'color:#6B6B6B;font-size:0.85rem');

