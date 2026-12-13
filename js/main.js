/* ==========================================================================
   TravelCab India — Shared & Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initLoginModal();
  initBookingWidget();
  initFilterSystem();
  initCitySearch();
  initBookingWizard();
  initPackageModal();
  initContactForm();
  initDestinationCarousel();
  initInnerHeroSlideshow();
  initHeroSlideshow();
  initFaqAccordion();
  initScrollReveal();
});

/* Toast Notification */
function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3400);
}

/* Mobile Navigation */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggleBtn || !navLinks) return;

  // Add mobile Login & Book Now buttons inside drawer once
  if (!navLinks.querySelector('.mobile-actions-row')) {
    const row = document.createElement('div');
    row.className = 'mobile-actions-row';
    row.innerHTML = `
      <a href="#" class="btn btn-outline btn-pill btn-sm" style="flex:1;" data-open-login>👤 Login</a>
      <a href="book.html" class="btn btn-primary btn-pill btn-sm" style="flex:1;">📅 Book Now</a>
    `;
    navLinks.appendChild(row);
  }

  // Mobile dropdown toggle on tap
  navLinks.querySelectorAll('.nav-item').forEach(item => {
    const dropdown = item.querySelector('.dropdown-menu');
    const link = item.querySelector('.nav-link');
    if (dropdown && link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('dropdown-open');
        }
      });
    }
  });

  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    toggleBtn.textContent = navLinks.classList.contains('mobile-open') ? '✕' : '☰';
  });
}

/* Login / Register Modal */
function initLoginModal() {
  const openBtns = document.querySelectorAll('[data-open-login]');
  const modal = document.getElementById('login-modal');
  if (!modal) return;

  const closeBtn = modal.querySelector('[data-close-modal]');
  const loginForm = document.getElementById('login-form');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = loginForm.querySelector('input[type="tel"], input[type="text"]')?.value || 'User';
      modal.classList.remove('open');
      showToast(`Welcome back! Logged in as ${phone}`);
    });
  }
}

/* Home Hero Booking Widget */
function initBookingWidget() {
  const tabs = document.querySelectorAll('.widget-tab');
  const form = document.getElementById('home-booking-form');
  if (!tabs.length || !form) return;

  let activeService = 'Book a Cab';
  const dropInput = document.getElementById('home-drop');
  const dropLabel = document.getElementById('home-drop-label');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeService = tab.dataset.service || tab.textContent.trim();

      if (dropLabel && dropInput) {
        if (activeService === 'Airport Transfer') {
          dropLabel.textContent = 'Airport / Terminal';
          dropInput.placeholder = 'e.g. IGI Airport T3, Delhi';
        } else if (activeService === 'Tour Package') {
          dropLabel.textContent = 'Destination / Package';
          dropInput.placeholder = 'e.g. Golden Triangle, Manali';
        } else {
          dropLabel.textContent = 'Drop Location';
          dropInput.placeholder = 'Enter city or area';
        }
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const pickup = document.getElementById('home-pickup')?.value.trim() || 'New Delhi';
    const drop = document.getElementById('home-drop')?.value.trim() || 'Jaipur';
    const date = document.getElementById('home-date')?.value || '';

    const params = new URLSearchParams({
      service: activeService,
      pickup,
      drop,
      date
    });
    window.location.href = `book.html?${params.toString()}`;
  });
}

/* Generic Filter Pills (Fleet & Packages) */
function initFilterSystem() {
  const filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach(group => {
    const targetId = group.dataset.filterGroup;
    const grid = document.getElementById(targetId);
    if (!grid) return;

    const pills = group.querySelectorAll('.filter-pill');
    const items = grid.querySelectorAll('[data-category]');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const filter = pill.dataset.filter;
        items.forEach(item => {
          const cats = (item.dataset.category || '').split(' ');
          if (filter === 'all' || cats.includes(filter)) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  });
}

/* City Search Filter (Destinations Page) */
function initCitySearch() {
  const searchInput = document.getElementById('city-search-input');
  const cityGrid = document.getElementById('cities-grid');
  if (!searchInput || !cityGrid) return;

  const cards = cityGrid.querySelectorAll('.city-card');
  const emptyMsg = document.getElementById('city-empty-msg');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(query)) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (emptyMsg) {
      emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  });
}

/* 4-Step Booking Wizard (book.html) */
function initBookingWizard() {
  const wizard = document.getElementById('booking-wizard');
  if (!wizard) return;

  const panels = wizard.querySelectorAll('.wizard-panel');
  const steps = wizard.querySelectorAll('.wizard-step');
  const tripPills = wizard.querySelectorAll('.trip-pill');
  const carOptions = wizard.querySelectorAll('.car-option');

  let currentStep = 1;
  let selectedTripType = 'One Way';
  let selectedCar = { name: 'Sedan (Dzire / Etios)', price: 13 };

  // Prefill from URL query params
  const params = new URLSearchParams(window.location.search);
  const pickupEl = document.getElementById('wiz-pickup');
  const dropEl = document.getElementById('wiz-drop');
  const dateEl = document.getElementById('wiz-date');

  if (params.get('pickup') && pickupEl) pickupEl.value = params.get('pickup');
  if (params.get('drop') && dropEl) dropEl.value = params.get('drop');
  if (params.get('date') && dateEl) dateEl.value = params.get('date');

  // Set default date if empty
  if (dateEl && !dateEl.value) {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    dateEl.value = tomorrow;
  }

  tripPills.forEach(pill => {
    pill.addEventListener('click', () => {
      tripPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedTripType = pill.textContent.trim();
    });
  });

  carOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      carOptions.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedCar = {
        name: opt.dataset.carName || 'Sedan',
        price: Number(opt.dataset.carPrice || 13)
      };
    });
  });

  function showStep(stepNum) {
    currentStep = stepNum;
    panels.forEach(p => p.classList.toggle('active', Number(p.dataset.step) === stepNum));
    steps.forEach(s => {
      const n = Number(s.dataset.step);
      s.classList.toggle('active', n === stepNum);
      s.classList.toggle('completed', n < stepNum);
    });

    if (stepNum === 4) {
      updateSummary();
    }
  }

  function updateSummary() {
    const pickup = pickupEl?.value.trim() || 'New Delhi';
    const drop = dropEl?.value.trim() || 'Agra';
    const date = dateEl?.value || 'Flexible';
    const time = document.getElementById('wiz-time')?.value || '09:00 AM';
    const name = document.getElementById('wiz-name')?.value.trim() || 'Guest Traveller';
    const phone = document.getElementById('wiz-phone')?.value.trim() || '+91 98765 43210';

    const baseFare = selectedCar.price * 220; // Estimated 220km base trip
    const gst = Math.round(baseFare * 0.05);
    const total = baseFare + gst;

    const sumRoute = document.getElementById('sum-route');
    const sumType = document.getElementById('sum-type');
    const sumCar = document.getElementById('sum-car');
    const sumDate = document.getElementById('sum-date');
    const sumPassenger = document.getElementById('sum-passenger');
    const sumTotal = document.getElementById('sum-total');

    if (sumRoute) sumRoute.textContent = `${pickup} → ${drop}`;
    if (sumType) sumType.textContent = selectedTripType;
    if (sumCar) sumCar.textContent = `${selectedCar.name} (₹${selectedCar.price}/km)`;
    if (sumDate) sumDate.textContent = `${date} at ${time}`;
    if (sumPassenger) sumPassenger.textContent = `${name} (${phone})`;
    if (sumTotal) sumTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
  }

  wizard.querySelectorAll('[data-next-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep === 1) {
        if (!pickupEl?.value.trim() || !dropEl?.value.trim()) {
          showToast('Please enter both Pickup and Drop locations.');
          return;
        }
      }
      if (currentStep === 3) {
        const nameEl = document.getElementById('wiz-name');
        const phoneEl = document.getElementById('wiz-phone');
        if (!nameEl?.value.trim() || !phoneEl?.value.trim()) {
          showToast('Please enter Passenger Name and Phone Number.');
          return;
        }
      }
      showStep(Math.min(4, currentStep + 1));
    });
  });

  wizard.querySelectorAll('[data-prev-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      showStep(Math.max(1, currentStep - 1));
    });
  });

  const confirmBtn = document.getElementById('confirm-booking-btn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      const bookingId = 'TC' + Math.floor(100000 + Math.random() * 900000);
      showToast(`Booking Confirmed! Reference ID: ${bookingId}`);
      const successBox = document.getElementById('booking-success-box');
      const formWrap = document.getElementById('wizard-payment-wrap');
      const refEl = document.getElementById('confirmed-ref-id');
      if (refEl) refEl.textContent = bookingId;
      if (formWrap) formWrap.style.display = 'none';
      if (successBox) successBox.style.display = 'block';
    });
  }
}

/* Package Details Modal (packages.html) */
function initPackageModal() {
  const modal = document.getElementById('package-modal');
  if (!modal) return;

  const titleEl = document.getElementById('pkg-modal-title');
  const routeEl = document.getElementById('pkg-modal-route');
  const priceEl = document.getElementById('pkg-modal-price');
  const descEl = document.getElementById('pkg-modal-desc');
  const bookLink = document.getElementById('pkg-modal-book');
  const closeBtn = modal.querySelector('[data-close-modal]');

  document.querySelectorAll('[data-package-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.dataset.title || 'Tour Package';
      const route = btn.dataset.route || '';
      const price = btn.dataset.price || '';
      const desc = btn.dataset.desc || '';

      if (titleEl) titleEl.textContent = title;
      if (routeEl) routeEl.textContent = route;
      if (priceEl) priceEl.textContent = price;
      if (descEl) descEl.textContent = desc;
      if (bookLink) {
        bookLink.href = `book.html?service=Tour+Package&drop=${encodeURIComponent(title)}`;
      }
      modal.classList.add('open');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
}

/* Contact Form (contact.html) */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#contact-name')?.value.trim() || 'Traveller';
    showToast(`Thank you, ${name}! Our 24x7 team will call you shortly.`);
    form.reset();
  });
}

/* Popular Destinations Auto-Rotating Carousel */
function initDestinationCarousel() {
  const grid = document.getElementById('dest-carousel-grid');
  const prevBtn = document.getElementById('dest-prev');
  const nextBtn = document.getElementById('dest-next');
  if (!grid || !prevBtn || !nextBtn) return;

  function rotateNext() {
    const first = grid.firstElementChild;
    if (first) grid.append(first);
  }

  function rotatePrev() {
    const last = grid.lastElementChild;
    if (last) grid.prepend(last);
  }

  let autoTimer = setInterval(rotateNext, 3500);

  function resetTimer() {
    clearInterval(autoTimer);
    autoTimer = setInterval(rotateNext, 3500);
  }

  prevBtn.addEventListener('click', () => {
    rotatePrev();
    resetTimer();
  });

  nextBtn.addEventListener('click', () => {
    rotateNext();
    resetTimer();
  });

  grid.addEventListener('mouseenter', () => clearInterval(autoTimer));
  grid.addEventListener('mouseleave', resetTimer);
}

/* Hero Multi-Image Auto Slideshow */
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let index = 0;
  let timer = null;

  function goToSlide(nextIdx) {
    slides[index].classList.remove('active');
    if (dots[index]) dots[index].classList.remove('active');
    index = nextIdx % slides.length;
    slides[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
  }

  function startAuto() {
    timer = setInterval(() => {
      goToSlide((index + 1) % slides.length);
    }, 4500);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      goToSlide(i);
      startAuto();
    });
  });

  startAuto();
}

/* FAQ Accordion */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* Inject Animated Multi-Image Background Slideshow into All Inner-Page Heroes */
function initInnerHeroSlideshow() {
  const innerHeroes = document.querySelectorAll('.inner-hero');
  if (!innerHeroes.length) return;

  const images = [
    'images/hero-bg.jpg',
    'images/cab-services.webp',
    'images/hero-airport-kerb.jpg',
    'images/service-tour.jpg',
    'images/cta-incredible-india.jpg'
  ];

  innerHeroes.forEach(hero => {
    if (hero.querySelector('.hero-slideshow')) return;

    const slideshow = document.createElement('div');
    slideshow.className = 'hero-slideshow';
    slideshow.setAttribute('aria-hidden', 'true');

    images.forEach((src, i) => {
      const slide = document.createElement('div');
      slide.className = i === 0 ? 'hero-slide active' : 'hero-slide';
      slide.style.backgroundImage = `url('${src}')`;
      slideshow.appendChild(slide);
    });

    const overlay = document.createElement('div');
    overlay.className = 'hero-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    hero.prepend(overlay);
    hero.prepend(slideshow);
  });
}

/* Scroll-Reveal Animations (Left / Right / Up) */
function initScrollReveal() {
  // Automatically tag major cards & grid items across all pages
  const leftTargets = document.querySelectorAll(
    '.about-grid > div:first-child, .contact-info-card, .coverage-grid > div:first-child, .book-split-layout > div:first-child, .services-showcase-grid > :nth-child(odd)'
  );
  const rightTargets = document.querySelectorAll(
    '.about-grid > div:last-child, .contact-form-card, .coverage-grid > div:last-child, .book-sidebar-card, .services-showcase-grid > :nth-child(even)'
  );
  const alternatingCards = document.querySelectorAll(
    '.cab-service-card, .fleet-card, .package-card, .service-icon-card, .info-box, .step-card, .testimonial-card, .city-card, .trust-card, .faq-item, .routes-table-wrap, .cta-banner'
  );

  leftTargets.forEach(el => el.classList.add('reveal-left'));
  rightTargets.forEach(el => el.classList.add('reveal-right'));

  alternatingCards.forEach((el, idx) => {
    if (el.classList.contains('reveal-left') || el.classList.contains('reveal-right')) return;
    if (idx % 3 === 0) {
      el.classList.add('reveal-left');
    } else if (idx % 3 === 2) {
      el.classList.add('reveal-right');
    } else {
      el.classList.add('reveal-up');
    }
  });

  const revealEls = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach(el => observer.observe(el));
}
