/* =============================================
   SALMISTYN - JavaScript Interactions
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // --- Intro Animation ---
  const introOverlay = document.getElementById('introOverlay');
  const introParticles = document.getElementById('introParticles');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createIntroParticles() {
    if (!introParticles || prefersReducedMotion) return;
    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div');
      p.className = 'intro-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 2 + 's';
      p.style.animationDuration = (1.5 + Math.random()) + 's';
      introParticles.appendChild(p);
    }
  }

  function hideIntro() {
    if (!introOverlay) return;
    introOverlay.classList.add('hidden');
    introOverlay.style.pointerEvents = 'none';
    setTimeout(() => {
      introOverlay.style.display = 'none';
      document.body.classList.remove('intro-active');
      document.body.style.overflow = '';
    }, 600);
  }

  function playIntro() {
    if (!introOverlay) return;

    // If session says already played, hide immediately
    if (sessionStorage.getItem('introPlayed')) {
      introOverlay.style.display = 'none';
      document.body.classList.remove('intro-active');
      document.body.style.overflow = '';
      return;
    }

    // Show intro
    document.body.classList.add('intro-active');
    document.body.style.overflow = 'hidden';
    createIntroParticles();

    // After 3 seconds, fade out
    setTimeout(() => {
      sessionStorage.setItem('introPlayed', '1');
      hideIntro();
    }, 3000);
  }

  playIntro();

  // --- Loader (hidden behind intro) ---
  const loader = document.getElementById('loader');
  if (loader) {
    loader.style.display = 'none';
  }

  // --- Cursor Glow ---
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.opacity = '1';
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // Hide glow on mobile
  if ('ontouchstart' in window) {
    cursorGlow.style.display = 'none';
  }

  // --- Navbar Scroll ---
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function handleScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Back to top
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Hamburger Menu ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // --- Smooth Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Scroll Reveal ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Demo Filters ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const demoCards = document.querySelectorAll('.demo-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      demoCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --- Demo Modal ---
  const demoModal = document.getElementById('demoModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalFullscreen = document.getElementById('modalFullscreen');
  const modalIframe = document.getElementById('modalIframe');
  const modalUrl = document.getElementById('modalUrl');

  const demoUrls = {
    restaurant: 'demos/restaurant.html',
    portfolio: 'demos/portfolio.html',
    business: 'demos/business.html',
    beauty: 'demos/beauty.html'
  };

  const demoNames = {
    restaurant: 'luna-restaurant.com',
    portfolio: 'alex-portfolio.dev',
    business: 'nova-digital.io',
    beauty: 'velora-beauty.com'
  };

  document.querySelectorAll('.demo-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const demo = btn.dataset.demo;
      modalIframe.src = demoUrls[demo];
      modalUrl.textContent = demoNames[demo];
      demoModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    demoModal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalIframe.src = '';
    }, 300);
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && demoModal.classList.contains('active')) {
      closeModal();
    }
  });

  // Fullscreen
  modalFullscreen.addEventListener('click', () => {
    const url = modalIframe.src;
    if (url) window.open(url, '_blank');
  });

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Hero "Proje Başlat" buttons → WhatsApp
  document.querySelectorAll('.hero-buttons .btn-outline, .nav-cta, .mobile-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (btn.getAttribute('href') === '#contact') {
        e.preventDefault();
        openWhatsApp('Merhaba, newmediatrx web sitesi üzerinden geliyorum. Proje hakkında bilgi almak istiyorum.');
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          const offset = 80;
          const top = contactSection.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // WhatsApp Direct button
  const whatsappDirect = document.getElementById('whatsappDirect');
  if (whatsappDirect) {
    whatsappDirect.addEventListener('click', (e) => {
      e.preventDefault();
      openWhatsApp('Merhaba, newmediatrx web sitesi üzerinden geliyorum. Proje hakkında bilgi almak istiyorum.');
    });
  }

  // --- Toast Notification ---
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('active');
    setTimeout(() => {
      toast.classList.remove('active');
    }, 3000);
  }

  // --- Active Nav Link ---
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinksAll.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // --- Hero Mouse Parallax ---
  const heroVisual = document.querySelector('.hero-visual');
  const heroSection = document.querySelector('.hero');

  if (heroSection && heroVisual && window.innerWidth > 768) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.transform = `translate(${x * 20}px, ${y * 15}px)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      heroVisual.style.transform = 'translate(0, 0)';
    });
  }

  // --- Trust Statistics Animated Counters ---
  const trustCards = document.querySelectorAll('.trust-number[data-target]');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const isSpecial = el.dataset.special === 'true';

    if (isSpecial) {
      el.textContent = '∞';
      return;
    }

    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }

    let current = 0;
    const duration = 1200;
    const step = target / (duration / 16);

    function update() {
      current += step;
      if (current >= target) {
        el.textContent = target + suffix;
        return;
      }
      el.textContent = Math.floor(current) + suffix;
      requestAnimationFrame(update);
    }
    update();
  }

  const trustObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numbers = entry.target.querySelectorAll('.trust-number[data-target]');
        numbers.forEach((n, i) => {
          setTimeout(() => animateCounter(n), i * 150);
        });
        trustObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const trustSection = document.getElementById('trustStats');
  if (trustSection) trustObserver.observe(trustSection);

  // --- Business Types Card Interactions ---
  document.querySelectorAll('.business-card').forEach(card => {
    card.addEventListener('click', () => {
      const demo = card.dataset.demo;
      if (demo && demo !== 'none' && demoUrls[demo]) {
        // Open demo modal
        const demoModal = document.getElementById('demoModal');
        const modalIframe = document.getElementById('modalIframe');
        const modalUrl = document.getElementById('modalUrl');
        if (demoModal && modalIframe) {
          modalIframe.src = demoUrls[demo];
          const demoNames = {
            restaurant: 'luna-restaurant.com',
            portfolio: 'alex-portfolio.dev',
            business: 'nova-digital.io',
            beauty: 'velora-beauty.com'
          };
          if (modalUrl) modalUrl.textContent = demoNames[demo] || demo;
          demoModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      } else {
        // Scroll to WhatsApp/contact
        const whatsappDirect = document.getElementById('whatsappDirect');
        if (whatsappDirect) {
          whatsappDirect.click();
        }
      }
    });
  });

  // --- Popular Sites Links ---
  document.querySelectorAll('.popular-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.popular-btn') || e.target.closest('.popular-demo-link')) {
        // Let the link work normally
        return;
      }
    });
  });

  // --- Hero Fade In Animation ---
  const style = document.createElement('style');
  style.textContent = `
    @keyframes heroFadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
});

// =============================================
// WHATSAPP INTEGRATION (Global)
// =============================================
const WHATSAPP_NUMBER = '639649516465';
const WHATSAPP_BASE = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=';

function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  window.open(WHATSAPP_BASE + encoded, '_blank');
}

// =============================================
// PRICE CALCULATOR - PRICING_CONFIG
// =============================================
const PRICING_CONFIG = {
  projectTypes: {
    landing: 300,
    personal: 400,
    portfolio: 450,
    restaurant: 500,
    business: 500,
    corporate: 600,
    custom: 700
  },
  projectLabels: {
    landing: 'Landing Page',
    personal: 'Kişisel Web Sitesi',
    portfolio: 'Portföy Sitesi',
    restaurant: 'Restoran & Kafe',
    business: 'Business',
    corporate: 'Kurumsal Web Sitesi',
    custom: 'Özel Proje'
  },
  pages: {
    '1': 0,
    '2-3': 200,
    '4-5': 400,
    '6-8': 600,
    '9-12': 900,
    '12+': 1200
  },
  pageLabels: {
    '1': '1 Sayfa',
    '2-3': '2–3 Sayfa',
    '4-5': '4–5 Sayfa',
    '6-8': '6–8 Sayfa',
    '9-12': '9–12 Sayfa',
    '12+': '12+ Sayfa'
  },
  features: {
    'contact-form': { price: 50, label: 'İletişim formu' },
    'whatsapp': { price: 50, label: 'WhatsApp' },
    'maps': { price: 50, label: 'Google Maps' },
    'social': { price: 0, label: 'Sosyal medya' },
    'gallery': { price: 100, label: 'Galeri' },
    'menu': { price: 100, label: 'Menü / Hizmetler' },
    'blog': { price: 200, label: 'Blog' },
    'reviews': { price: 100, label: 'Yorumlar' },
    'faq': { price: 50, label: 'SSS' },
    'custom-form': { price: 150, label: 'Özel form' },
    'catalog': { price: 200, label: 'Ürün kataloğu' },
    'multilang': { price: 250, label: 'Çoklu dil' },
    'animations': { price: 150, label: 'Özel animasyonlar' }
  },
  designLevels: {
    standard: { multiplier: 1.0, label: 'Standart' },
    modern: { multiplier: 1.2, label: 'Modern' },
    premium: { multiplier: 1.4, label: 'Premium' }
  },
  content: {
    'ready': { extra: 0, label: 'İçerikler hazır' },
    'partial': { extra: 100, label: 'Bir kısmı hazır' },
    'need-help': { extra: 200, label: 'Destek gerekiyor' }
  }
};

// Calculator State
const calcState = {
  step: 1,
  totalSteps: 5,
  projectType: null,
  pages: null,
  customPages: null,
  features: [],
  design: null,
  content: null
};

// Calculator Logic
(function initCalculator() {
  const steps = document.querySelectorAll('.calc-step');
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  const prevBtn = document.getElementById('calcPrev');
  const nextBtn = document.getElementById('calcNext');
  const summaryPrice = document.getElementById('summaryPrice');
  const summaryRange = document.getElementById('summaryRange');
  const summaryDetails = document.getElementById('summaryDetails');
  const summaryCta = document.getElementById('summaryCta');
  const calcResult = document.getElementById('calcResult');

  if (!steps.length) return;

  function updateUI() {
    // Show/hide steps
    steps.forEach(s => s.classList.remove('active'));
    const currentStep = document.querySelector(`.calc-step[data-step="${calcState.step}"]`);
    if (currentStep) currentStep.classList.add('active');

    // Progress
    const pct = (calcState.step / calcState.totalSteps) * 100;
    progressFill.style.width = pct + '%';
    progressText.textContent = calcState.step + ' / ' + calcState.totalSteps;

    // Nav buttons
    prevBtn.style.visibility = calcState.step === 1 ? 'hidden' : 'visible';

    if (calcState.step === calcState.totalSteps) {
      nextBtn.innerHTML = 'Hesapla <span class="arrow">→</span>';
      nextBtn.disabled = false;
    } else {
      nextBtn.innerHTML = 'Sonraki <span class="arrow">→</span>';
      nextBtn.disabled = !isStepValid(calcState.step);
    }

    updateSummary();
  }

  function isStepValid(step) {
    switch (step) {
      case 1: return calcState.projectType !== null;
      case 2: return calcState.pages !== null;
      case 3: return true; // Features are optional
      case 4: return calcState.design !== null;
      case 5: return calcState.content !== null;
      default: return false;
    }
  }

  function calculatePrice() {
    if (!calcState.projectType || !calcState.pages || !calcState.design || !calcState.content) return 0;

    let base = PRICING_CONFIG.projectTypes[calcState.projectType] || 0;
    let pageCost = PRICING_CONFIG.pages[calcState.pages] || 0;

    // Custom page override
    if (calcState.customPages && calcState.customPages > 0) {
      const p = calcState.customPages;
      if (p <= 1) pageCost = 0;
      else if (p <= 3) pageCost = 200;
      else if (p <= 5) pageCost = 400;
      else if (p <= 8) pageCost = 600;
      else if (p <= 12) pageCost = 900;
      else pageCost = 1200;
    }

    let featuresCost = 0;
    calcState.features.forEach(f => {
      const feat = PRICING_CONFIG.features[f];
      if (feat) featuresCost += feat.price;
    });

    let contentExtra = PRICING_CONFIG.content[calcState.content]?.extra || 0;

    let subtotal = base + pageCost + featuresCost + contentExtra;
    let multiplier = PRICING_CONFIG.designLevels[calcState.design]?.multiplier || 1;
    let total = Math.round(subtotal * multiplier);

    return total;
  }

  function formatPrice(n) {
    return n.toLocaleString('tr-TR') + ' ₺';
  }

  function updateSummary() {
    const total = calculatePrice();

    if (total > 0) {
      const low = total;
      const high = Math.round(total * 1.25);
      summaryPrice.style.display = 'none';
      summaryRange.style.display = 'block';
      document.getElementById('rangeLow').textContent = formatPrice(low).replace(' ₺', '');
      document.getElementById('rangeHigh').textContent = formatPrice(high).replace(' ₺', '');
    } else {
      summaryPrice.style.display = 'block';
      summaryRange.style.display = 'none';
      summaryPrice.textContent = '0 ₺';
    }

    // Details
    document.getElementById('sumProject').textContent =
      calcState.projectType ? PRICING_CONFIG.projectLabels[calcState.projectType] : '—';
    document.getElementById('sumPages').textContent =
      calcState.customPages ? calcState.customPages + ' Sayfa' :
      (calcState.pages ? PRICING_CONFIG.pageLabels[calcState.pages] : '—');
    document.getElementById('sumDesign').textContent =
      calcState.design ? PRICING_CONFIG.designLevels[calcState.design].label : '—';
    document.getElementById('sumFeatures').textContent = calcState.features.length;
    document.getElementById('sumContent').textContent =
      calcState.content ? PRICING_CONFIG.content[calcState.content].label : '—';

    // Show CTA after step 5
    summaryCta.style.display = calcState.step === calcState.totalSteps && total > 0 ? 'flex' : 'none';
  }

  // Option clicks
  document.querySelectorAll('.project-types .calc-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.project-types .calc-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      calcState.projectType = btn.dataset.value;
      nextBtn.disabled = false;
      updateSummary();
    });
  });

  document.querySelectorAll('.page-options .calc-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.page-options .calc-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      calcState.pages = btn.dataset.value;
      calcState.customPages = null;
      document.getElementById('customPageCheck').checked = false;
      document.getElementById('customPageWrap').style.display = 'none';
      nextBtn.disabled = false;
      updateSummary();
    });
  });

  // Custom page input
  const customPageCheck = document.getElementById('customPageCheck');
  const customPageWrap = document.getElementById('customPageWrap');
  const customPageInput = document.getElementById('customPageInput');
  const customPageBtn = document.getElementById('customPageBtn');

  if (customPageCheck) {
    customPageCheck.addEventListener('change', () => {
      customPageWrap.style.display = customPageCheck.checked ? 'flex' : 'none';
      if (!customPageCheck.checked) {
        calcState.customPages = null;
      }
    });
  }

  if (customPageBtn) {
    customPageBtn.addEventListener('click', () => {
      const val = parseInt(customPageInput.value);
      if (val > 0 && val <= 50) {
        calcState.customPages = val;
        calcState.pages = 'custom';
        document.querySelectorAll('.page-options .calc-option').forEach(b => b.classList.remove('selected'));
        nextBtn.disabled = false;
        updateSummary();
      }
    });
  }

  // Feature checkboxes
  document.querySelectorAll('.features-options input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      calcState.features = Array.from(
        document.querySelectorAll('.features-options input[type="checkbox"]:checked')
      ).map(c => c.value);
      updateSummary();
    });
  });

  // Design options
  document.querySelectorAll('.design-options .calc-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.design-options .calc-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      calcState.design = btn.dataset.value;
      nextBtn.disabled = false;
      updateSummary();
    });
  });

  // Content options
  document.querySelectorAll('.content-options .calc-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.content-options .calc-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      calcState.content = btn.dataset.value;
      nextBtn.disabled = false;
      updateSummary();
    });
  });

  // Navigation
  prevBtn.addEventListener('click', () => {
    if (calcState.step > 1) {
      calcState.step--;
      updateUI();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (calcState.step < calcState.totalSteps) {
      calcState.step++;
      updateUI();
    } else if (calcState.step === calcState.totalSteps) {
      showResult();
    }
  });

  function showResult() {
    const total = calculatePrice();
    if (total === 0) return;

    const low = total;
    const high = Math.round(total * 1.25);

    document.getElementById('resultLow').textContent = formatPrice(low).replace(' ₺', '');
    document.getElementById('resultHigh').textContent = formatPrice(high).replace(' ₺', '');

    // Summary tags
    const tags = [];
    if (calcState.projectType) tags.push(PRICING_CONFIG.projectLabels[calcState.projectType]);
    tags.push(calcState.customPages ? calcState.customPages + ' Sayfa' : PRICING_CONFIG.pageLabels[calcState.pages]);
    if (calcState.design) tags.push(PRICING_CONFIG.designLevels[calcState.design].label + ' Tasarım');
    tags.push(calcState.features.length + ' Özellik');
    if (calcState.content) tags.push(PRICING_CONFIG.content[calcState.content].label);

    document.getElementById('resultSummary').innerHTML = tags
      .map(t => '<span class="result-tag">' + t + '</span>')
      .join('');

    // Hide steps, show result
    document.querySelector('.calc-steps').style.display = 'none';
    document.querySelector('.calc-summary').style.display = 'none';
    calcResult.style.display = 'block';
    calcResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // Send to WhatsApp
  const sendToContact = document.getElementById('sendToContact');
  const resultContact = document.getElementById('resultContact');

  function buildWhatsAppMessage() {
    const total = calculatePrice();
    const low = total;
    const high = Math.round(total * 1.25);
    const featureLabels = calcState.features.map(f => PRICING_CONFIG.features[f]?.label).filter(Boolean);

    return [
      'Merhaba, fiyat hesaplama aracından geldim.',
      '',
      'Proje türü: ' + (calcState.projectType ? PRICING_CONFIG.projectLabels[calcState.projectType] : '—'),
      'Sayfa sayısı: ' + (calcState.customPages || PRICING_CONFIG.pageLabels[calcState.pages] || calcState.pages),
      'Tasarım: ' + (calcState.design ? PRICING_CONFIG.designLevels[calcState.design].label : '—'),
      'Özellikler: ' + (featureLabels.length ? featureLabels.join(', ') : 'Yok'),
      'İçerik: ' + (calcState.content ? PRICING_CONFIG.content[calcState.content].label : '—'),
      '',
      'Tahmini bütçe: ' + formatPrice(low) + ' – ' + formatPrice(high),
      '',
      'Detaylı bilgi almak istiyorum.'
    ].join('\n');
  }

  if (sendToContact) {
    sendToContact.addEventListener('click', (e) => {
      e.preventDefault();
      const msg = buildWhatsAppMessage();
      openWhatsApp(msg);
    });
  }

  if (resultContact) {
    resultContact.addEventListener('click', (e) => {
      e.preventDefault();
      const msg = buildWhatsAppMessage();
      openWhatsApp(msg);
    });
  }

  // Recalculate
  const recalcBtn = document.getElementById('recalcBtn');
  const resultRecalc = document.getElementById('resultRecalc');

  function resetCalc() {
    calcState.step = 1;
    calcState.projectType = null;
    calcState.pages = null;
    calcState.customPages = null;
    calcState.features = [];
    calcState.design = null;
    calcState.content = null;

    document.querySelectorAll('.calc-option').forEach(b => b.classList.remove('selected'));
    document.querySelectorAll('.features-options input[type="checkbox"]').forEach(c => c.checked = false);
    if (customPageCheck) customPageCheck.checked = false;
    if (customPageWrap) customPageWrap.style.display = 'none';
    if (customPageInput) customPageInput.value = '';

    document.querySelector('.calc-steps').style.display = '';
    document.querySelector('.calc-summary').style.display = '';
    calcResult.style.display = 'none';

    updateUI();
    document.querySelector('.calculator-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (recalcBtn) recalcBtn.addEventListener('click', resetCalc);
  if (resultRecalc) resultRecalc.addEventListener('click', resetCalc);

  // Free description smart detection
  const freeDescBtn = document.getElementById('freeDescBtn');
  const freeDescInput = document.getElementById('freeDescInput');

  if (freeDescBtn && freeDescInput) {
    freeDescBtn.addEventListener('click', () => {
      const text = freeDescInput.value.toLowerCase().trim();
      if (!text) return;

      // Detect project type
      const typeMap = {
        'restoran': 'restaurant', 'cafe': 'restaurant', 'kafe': 'restaurant', 'yemek': 'restaurant',
        'portföy': 'portfolio', 'portfolio': 'portfolio', 'kişisel': 'personal', 'cv': 'personal',
        'şirket': 'corporate', 'firma': 'corporate', 'kurumsal': 'corporate', 'marka': 'corporate',
        'güzellik': 'business', 'salon': 'business', 'işletme': 'business', 'market': 'business',
        'mağaza': 'business', 'dükkan': 'business',
        'landing': 'landing', 'tanıtım': 'landing', 'kampanya': 'landing', 'ürün': 'landing',
        'blog': 'personal', 'yazı': 'personal'
      };

      let detectedType = null;
      for (const [keyword, type] of Object.entries(typeMap)) {
        if (text.includes(keyword)) {
          detectedType = type;
          break;
        }
      }

      if (detectedType) {
        // Select the detected type
        document.querySelectorAll('.project-types .calc-option').forEach(b => b.classList.remove('selected'));
        const targetBtn = document.querySelector(`.project-types .calc-option[data-value="${detectedType}"]`);
        if (targetBtn) {
          targetBtn.classList.add('selected');
          calcState.projectType = detectedType;
        }
      }

      // Detect page count
      const pageMatch = text.match(/(\d+)\s*(sayfa|page)/);
      if (pageMatch) {
        const num = parseInt(pageMatch[1]);
        if (num > 0 && num <= 50) {
          calcState.customPages = num;
          calcState.pages = 'custom';
          // Find matching preset
          if (num <= 1) calcState.pages = '1';
          else if (num <= 3) calcState.pages = '2-3';
          else if (num <= 5) calcState.pages = '4-5';
          else if (num <= 8) calcState.pages = '6-8';
          else if (num <= 12) calcState.pages = '9-12';
          else calcState.pages = '12+';
        }
      }

      // Detect features
      const featureKeywords = {
        'whatsapp': 'whatsapp',
        'iletşim': 'contact-form', 'form': 'contact-form',
        'harita': 'maps', 'maps': 'maps',
        'galeri': 'gallery', 'fotoğraf': 'gallery',
        'menü': 'menu',
        'blog': 'blog',
        'yorum': 'reviews',
        'sss': 'faq',
        'dil': 'multilang', 'ingilizce': 'multilang',
        'animasyon': 'animations'
      };

      const detectedFeatures = [];
      for (const [keyword, feature] of Object.entries(featureKeywords)) {
        if (text.includes(keyword) && !detectedFeatures.includes(feature)) {
          detectedFeatures.push(feature);
        }
      }

      if (detectedFeatures.length) {
        calcState.features = detectedFeatures;
        document.querySelectorAll('.features-options input[type="checkbox"]').forEach(cb => {
          cb.checked = detectedFeatures.includes(cb.value);
        });
      }

      // Default to modern design if not specified
      if (!calcState.design) {
        calcState.design = 'modern';
        document.querySelectorAll('.design-options .calc-option').forEach(b => b.classList.remove('selected'));
        const modernBtn = document.querySelector('.design-options .calc-option[data-value="modern"]');
        if (modernBtn) modernBtn.classList.add('selected');
      }

      // Default to partial content
      if (!calcState.content) {
        calcState.content = 'partial';
        document.querySelectorAll('.content-options .calc-option').forEach(b => b.classList.remove('selected'));
        const partialBtn = document.querySelector('.content-options .calc-option[data-value="partial"]');
        if (partialBtn) partialBtn.classList.add('selected');
      }

      updateSummary();
      showToast('Hesaplama güncellendi! Sonucu görmek için ilerle.');
    });
  }

  // Initialize
  updateUI();
})();

// CSS animation keyframe injected for filter
const style = document.createElement('style');
style.textContent = `@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`;
document.head.appendChild(style);
