/* ════════════════════════════════════════════════════
   1. TYPING ANIMATION
════════════════════════════════════════════════════ */
const typingEl = document.getElementById('typingText');
const fullText = 'Become a Professional Game Developer';
let charIndex = 0;

function typeText() {
  if (charIndex < fullText.length) {
    typingEl.textContent += fullText[charIndex];
    charIndex++;
    setTimeout(typeText, 55);
  }
}

/* ════════════════════════════════════════════════════
   2. HERO FADE-IN ON LOAD
════════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero-fade').forEach(el => {
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')));
  });
  setTimeout(typeText, 300);
  initScrollReveal();
  initCountdown();
  initProgressTracker();
  initFAQ();
  initModal();
  initParticles();
  initThemeToggle();
});

/* ════════════════════════════════════════════════════
   3. SCROLL REVEAL
════════════════════════════════════════════════════ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // trigger stat counters when stats bar is visible
        if (entry.target.classList.contains('stats-bar')) {
          animateCounters();
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .stats-bar').forEach(el => observer.observe(el));
}

/* ════════════════════════════════════════════════════
   4. ANIMATED NUMBER COUNTERS
════════════════════════════════════════════════════ */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 1600;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.round(eased * target);

      if (isDecimal) {
        el.textContent = (value / 10).toFixed(1);
      } else {
        el.textContent = value;
      }

      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

/* ════════════════════════════════════════════════════
   5. COUNTDOWN TIMER
════════════════════════════════════════════════════ */
function initCountdown() {
  // Set deadline 3 days from now
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 3);
  deadline.setHours(23, 59, 59, 0);

  function updateCountdown() {
    const now = new Date();
    const diff = deadline - now;

    if (diff <= 0) {
      document.querySelector('.countdown-wrap').style.display = 'none';
      return;
    }

    const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins  = Math.floor((diff / (1000 * 60)) % 60);
    const secs  = Math.floor((diff / 1000) % 60);

    document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent  = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent  = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ════════════════════════════════════════════════════
   6. CURRICULUM PROGRESS TRACKER
════════════════════════════════════════════════════ */
function initProgressTracker() {
  const items = document.querySelectorAll('.c-item');
  const fill  = document.getElementById('progressFill');
  const label = document.getElementById('progressLabel');
  const total = items.length;
  let completed = 0;

  items.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('done');
      completed = document.querySelectorAll('.c-item.done').length;
      const pct = (completed / total) * 100;
      fill.style.width = pct + '%';
      label.textContent = `${completed} / ${total} completed`;
    });
  });
}

/* ════════════════════════════════════════════════════
   7. FAQ ACCORDION
════════════════════════════════════════════════════ */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // open clicked if it was closed
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ════════════════════════════════════════════════════
   8. ENROLLMENT MODAL
════════════════════════════════════════════════════ */
function initModal() {
  const overlay   = document.getElementById('modalOverlay');
  const closeBtn  = document.getElementById('modalClose');
  const enrollBtn = document.getElementById('enrollBtn');
  const ctaBtn    = document.getElementById('ctaEnrollBtn');
  const submitBtn = document.getElementById('submitBtn');
  const success   = document.getElementById('formSuccess');

  function openModal() { overlay.classList.add('open'); }
  function closeModal() {
    overlay.classList.remove('open');
    success.style.display = 'none';
    document.getElementById('inputName').value = '';
    document.getElementById('inputEmail').value = '';
    document.getElementById('inputYear').value = '';
  }

  enrollBtn.addEventListener('click', openModal);
  ctaBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

  submitBtn.addEventListener('click', () => {
    const name  = document.getElementById('inputName').value.trim();
    const email = document.getElementById('inputEmail').value.trim();
    const year  = document.getElementById('inputYear').value;

    if (!name || !email || !year) {
      submitBtn.textContent = 'Please fill all fields!';
      submitBtn.style.background = '#e74c3c';
      setTimeout(() => {
        submitBtn.textContent = 'Submit Enrollment';
        submitBtn.style.background = '';
      }, 2000);
      return;
    }

    submitBtn.textContent = 'Submitting...';
    setTimeout(() => {
      submitBtn.style.display = 'none';
      success.style.display = 'block';
      setTimeout(closeModal, 2500);
      submitBtn.style.display = '';
      submitBtn.textContent = 'Submit Enrollment';
    }, 1000);
  });

  // Close with Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ════════════════════════════════════════════════════
   9. BUTTON RIPPLE
════════════════════════════════════════════════════ */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const size = Math.max(this.offsetWidth, this.offsetHeight);
    const rect = this.getBoundingClientRect();
    ripple.style.cssText = `
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top - size/2}px;
    `;
    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

/* ════════════════════════════════════════════════════
   10. SCROLL-TO-TOP WITH PROGRESS RING
════════════════════════════════════════════════════ */
const scrollWrap = document.getElementById('scrollTopWrap');
const scrollBtn  = document.getElementById('scrollTop');
const ringFill   = document.getElementById('progressRing');
const circumference = 2 * Math.PI * 20; // r=20

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? scrolled / maxScroll : 0;
  const offset = circumference - pct * circumference;
  ringFill.style.strokeDashoffset = offset;

  scrollWrap.classList.toggle('visible', scrolled > 300);
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ════════════════════════════════════════════════════
   11. SMOOTH ANCHOR SCROLLING
════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = document.querySelector('nav').offsetHeight;
    window.scrollTo({ top: target.offsetTop - navH - 12, behavior: 'smooth' });
  });
});

/* ════════════════════════════════════════════════════
   12. DARK / LIGHT THEME TOGGLE
════════════════════════════════════════════════════ */
function initThemeToggle() {
  const btn  = document.getElementById('themeToggle');
  const icon = btn.querySelector('.theme-icon');
  const html = document.documentElement;

  // Load saved preference
  const saved = localStorage.getItem('cic-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  icon.textContent = saved === 'dark' ? '🌙' : '☀️';

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    icon.textContent = next === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('cic-theme', next);
  });
}

/* ════════════════════════════════════════════════════
   13. PARTICLE BACKGROUND
════════════════════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 1.4 + 0.4;
      this.vx   = (Math.random() - 0.5) * 0.25;
      this.vy   = (Math.random() - 0.5) * 0.25;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99,160,255,${this.alpha})`;
      ctx.fill();
    }
  }

  // Create particles
  const count = Math.min(Math.floor(W * H / 8000), 120);
  for (let i = 0; i < count; i++) particles.push(new Particle());

  // Draw connecting lines between close particles
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 90) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59,130,246,${0.08 * (1 - dist / 90)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
}