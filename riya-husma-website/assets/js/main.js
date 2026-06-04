/* ===== RIYA HUSMA - EMSOL Automotive ===== */
/* Main JavaScript - WhatsApp, Social, Animations */

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ===== ACTIVE NAV LINK =====
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ===== CATEGORY TABS =====
const tabBtns = document.querySelectorAll('.tab-btn');
const productCards = document.querySelectorAll('.product-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tab = btn.dataset.tab;
    productCards.forEach(card => {
      if (tab === 'all' || card.dataset.category === tab) {
        card.style.display = '';
        card.style.animation = 'fadeIn 0.4s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== WHATSAPP ORDER FORM =====
function sendWhatsAppOrder(e) {
  e.preventDefault();
  const name = document.getElementById('customer-name').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();
  const product = document.getElementById('product-name').value.trim();
  const vehicle = document.getElementById('vehicle-model').value.trim();
  const city = document.getElementById('delivery-city').value.trim();

  if (!name || !phone || !product) {
    showToast('කරුණාකර අවශ්‍ය තොරතුරු සම්පූර්ණ කරන්න', 'error');
    return;
  }

  const message = encodeURIComponent(
    `🚗 *රිය හුස්ම - නව ඇණවුම*\n\n` +
    `👤 *නම:* ${name}\n` +
    `📞 *දුරකථනය:* ${phone}\n` +
    `🔧 *නිෂ්පාදනය:* ${product}\n` +
    `🚙 *වාහනය:* ${vehicle || 'සඳහන් නැත'}\n` +
    `📍 *නගරය:* ${city || 'සඳහන් නැත'}\n\n` +
    `⏰ ඇණවුම: ${new Date().toLocaleString('si-LK')}`
  );

  // Replace with your actual WhatsApp number
  const waNumber = '94722516924';
  window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
  showToast('WhatsApp ඇණවුම යවනු ලැබේ!', 'success');
  e.target.reset();
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast-notification toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  toast.style.cssText = `
    position: fixed; bottom: 100px; right: 24px; z-index: 99999;
    background: ${type === 'success' ? '#22C55E' : '#EF4444'};
    color: white; padding: 14px 20px; border-radius: 12px;
    display: flex; align-items: center; gap: 10px;
    font-family: 'Noto Sans Sinhala', sans-serif; font-size: 0.88rem; font-weight: 600;
    box-shadow: 0 8px 24px rgba(0,0,0,0.3);
    animation: slideInRight 0.3s ease; max-width: 300px;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ===== SCROLL ANIMATIONS =====
const animateObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      animateObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.product-card, .acc-card, .step-card, .testimonial-card, .social-card, .sw-feature, .trust-item, .gallery-item'
).forEach(el => {
  el.classList.add('fade-up');
  animateObserver.observe(el);
});

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 2000;
  const step = (target / duration) * 16;
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start).toLocaleString() + suffix;
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const text = num.textContent;
        const value = parseInt(text.replace(/[^0-9]/g, ''));
        const suffix = text.replace(/[0-9,]/g, '');
        animateCounter(num, value, suffix);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) counterObserver.observe(statsEl);

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 100;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== WHATSAPP FLOAT BUTTON PULSE =====
const waFloat = document.getElementById('whatsapp-float');
setTimeout(() => {
  if (waFloat) {
    waFloat.style.transform = 'scale(1.15)';
    setTimeout(() => { waFloat.style.transform = ''; }, 300);
  }
}, 3000);

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
  document.body.classList.add('loaded');

  // Hero content fade-in
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
      });
    });
  }
});

// ===== ADD CSS ANIMATIONS =====
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
  @keyframes slideInRight { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
  @keyframes fadeOut { from { opacity:1; } to { opacity:0; transform:translateY(10px); } }
  .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
  .hamburger.active span:nth-child(2) { opacity: 0; }
  .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
`;
document.head.appendChild(styleEl);

console.log('🚗 රිය හුස්ම | EMSOL Automotive - Loaded Successfully');
