/**
 * LUMINA Dental & Aesthetic Clinic — Interactive Scripts
 * Vanilla JavaScript (ES6+) — No external frameworks or backend services.
 */

'use strict';

/**
 * Configurable Clinic Contact Settings
 * Replace placeholder values below before commercial deployment.
 */
const LUMINA_CONFIG = {
  clinicName: 'LUMINA Dental & Aesthetic Clinic',
  city: 'Davao City, Philippines',
  // Obvious placeholder number — replace with real international format digits (e.g., '639171234567')
  whatsappNumber: '639000000000',
  whatsappDisplay: '+63 900 000 0000',
  // Obvious placeholder Messenger handle — replace with real Facebook Page Messenger URL
  messengerUrl: 'https://m.me/luminadental.placeholder',
  // Set to false once real client phone & Messenger handles have been configured
  isPlaceholderContact: true,
};

/**
 * Service Modal Content (Factual, non-exaggerated overview copy)
 */
const SERVICE_DETAILS = {
  'general-dentistry': {
    category: 'Preventive & Restorative',
    title: 'General Dentistry',
    selectValue: 'General Dentistry',
    summary:
      'Foundational dental care focused on keeping teeth and gums healthy through regular checkups, visual assessments, and timely everyday restorations.',
    points: [
      'Comprehensive oral examination and discussion of your dental history and goals.',
      'Tooth-colored fillings and routine restorative care when decay or wear is identified.',
      'Practical daily hygiene recommendations tailored to your routine.',
    ],
    note:
      'Specific treatment recommendations are always discussed after an in-person assessment with a licensed dentist.',
  },
  'teeth-cleaning': {
    category: 'Preventive Hygiene',
    title: 'Professional Teeth Cleaning',
    selectValue: 'Professional Teeth Cleaning',
    summary:
      'Gentle oral prophylaxis designed to remove plaque, tartar buildup, and surface stains that regular brushing and flossing cannot fully reach.',
    points: [
      'Careful scaling and polishing conducted with attention to gum comfort.',
      'Review of hard-to-reach areas to help make at-home brushing more effective.',
      'Suggested maintenance intervals based on your individual oral health needs.',
    ],
    note:
      'Let your clinician know if you experience tooth sensitivity so the session can be paced comfortably.',
  },
  'teeth-whitening': {
    category: 'Aesthetic Care',
    title: 'Teeth Whitening',
    selectValue: 'Teeth Whitening',
    summary:
      'Dentist-supervised shade brightening planned around your natural tooth color and enamel condition for a refreshed, balanced appearance.',
    points: [
      'Initial shade review and suitability check before beginning treatment.',
      'Guided brightening protocol with comfort and sensitivity monitoring.',
      'Aftercare tips to help maintain brightness with everyday food and drinks.',
    ],
    note:
      'Individual brightening results vary depending on natural enamel shade and the type of staining.',
  },
  orthodontics: {
    category: 'Alignment & Bite Care',
    title: 'Orthodontics',
    selectValue: 'Orthodontics',
    summary:
      'Thoughtful orthodontic evaluation and alignment planning aimed at gradually improving tooth positioning and bite balance over time.',
    points: [
      'Detailed alignment consultation to review spacing, crowding, and bite concerns.',
      'Clear walkthrough of available orthodontic options and expected visit schedules.',
      'Ongoing follow-up visits and guidance on keeping appliances clean.',
    ],
    note:
      'Treatment duration and appliance suitability depend on each patient’s individual assessment.',
  },
  'dental-veneers': {
    category: 'Aesthetic Dentistry',
    title: 'Dental Veneers',
    selectValue: 'Dental Veneers',
    summary:
      'Custom-designed thin restorations placed on the front surface of teeth to refine shape, proportion, and overall smile harmony.',
    points: [
      'Collaborative smile consultation focusing on natural proportions and shade selection.',
      'Step-by-step explanation of preparation, fitting, and long-term care.',
      'Personalized maintenance guidance to protect your restorations over time.',
    ],
    note:
      'A clinical assessment is required to confirm whether veneers are an appropriate option for your teeth.',
  },
  'tooth-extraction': {
    category: 'Restorative & Comfort Care',
    title: 'Tooth Extraction',
    selectValue: 'Tooth Extraction',
    summary:
      'Careful, comfort-oriented tooth removal performed when a tooth cannot be conservatively restored or requires planned extraction.',
    points: [
      'Thorough pre-procedure explanation so you know what to expect at every step.',
      'Calm, patient-paced approach focused on minimizing discomfort.',
      'Written post-extraction aftercare instructions and follow-up guidance.',
    ],
    note:
      'Your dentist will also discuss restorative or replacement options whenever relevant to your long-term bite health.',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initActiveNavigation();
  initScrollReveal();
  initServiceModal();
  initGalleryLightbox();
  initAppointmentForm();
  initWhatsAppAndMessenger();
  initMobileStickyCta();
  initSocialPlaceholders();
  initCurrentYear();
});

/* ==========================================================================
   1. Sticky Header State
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const updateHeaderState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}

/* ==========================================================================
   2. Mobile Hamburger Navigation
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  const setMenuOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileMenu.hidden = !isOpen;
    document.body.classList.toggle('no-scroll', isOpen);
  };

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isCurrentlyOpen);
  });

  // Close drawer when selecting any link inside it
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Close on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  // Close if viewport widens past mobile breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
    }
  });
}

/* ==========================================================================
   3. Active Section Highlighting in Desktop Navigation
   ========================================================================== */
function initActiveNavigation() {
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  if (!navLinks.length) return;

  const trackedSections = navLinks
    .map((link) => link.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'))
    .map((href) => document.getElementById(href.slice(1)))
    .filter(Boolean);

  if (!trackedSections.length) return;

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let ticking = false;
  const updateActiveSection = () => {
    ticking = false;
    const headerOffset = (document.getElementById('site-header')?.offsetHeight || 82) + 48;
    const scrollPos = window.scrollY + headerOffset;

    let currentId = trackedSections[0].id;
    for (const section of trackedSections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    // If scrolled right to the bottom of the page, highlight Contact
    const atPageBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atPageBottom) {
      currentId = trackedSections[trackedSections.length - 1].id;
    }

    setActiveLink(currentId);
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateActiveSection);
    }
  };

  updateActiveSection();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ==========================================================================
   4. Subtle Scroll Reveal (Respects prefers-reduced-motion)
   ========================================================================== */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window) || !revealElements.length) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-reveal-ready');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. Service Details Modal ("Learn More" Interactive Buttons)
   ========================================================================== */
function initServiceModal() {
  const modal = document.getElementById('service-modal');
  const closeBtn = document.getElementById('service-modal-close');
  const dismissBtn = document.getElementById('service-modal-dismiss');
  const ctaBtn = document.getElementById('service-modal-cta');
  const categoryEl = document.getElementById('service-modal-category');
  const titleEl = document.getElementById('service-modal-title');
  const summaryEl = document.getElementById('service-modal-summary');
  const pointsEl = document.getElementById('service-modal-points');
  const noteEl = document.getElementById('service-modal-note');

  if (!modal) return;

  let lastTrigger = null;
  let currentServiceValue = '';

  const openModal = (serviceKey, triggerEl) => {
    const data = SERVICE_DETAILS[serviceKey];
    if (!data) return;

    lastTrigger = triggerEl;
    currentServiceValue = data.selectValue;

    categoryEl.textContent = data.category;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;
    noteEl.textContent = data.note;

    pointsEl.innerHTML = '';
    data.points.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      pointsEl.appendChild(li);
    });

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.classList.add('no-scroll');
    closeBtn.focus();
  };

  const closeModal = (restoreFocus = true) => {
    modal.classList.remove('is-open');
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (restoreFocus && lastTrigger) {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('[data-service-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-service-modal'), btn);
    });
  });

  closeBtn.addEventListener('click', () => closeModal(true));
  dismissBtn.addEventListener('click', () => closeModal(true));

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal(true);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal(true);
    }
  });

  ctaBtn.addEventListener('click', () => {
    closeModal(false);

    // Ensure appointment form is visible if success panel was active
    const form = document.getElementById('appointment-form');
    const successBox = document.getElementById('form-success');
    if (form && successBox) {
      form.hidden = false;
      successBox.hidden = true;
    }

    const serviceSelect = document.getElementById('preferred-service');
    if (serviceSelect && currentServiceValue) {
      serviceSelect.value = currentServiceValue;
      serviceSelect.dispatchEvent(new Event('change'));
    }

    const appointmentSection = document.getElementById('appointment');
    if (appointmentSection) {
      appointmentSection.scrollIntoView({ behavior: getScrollBehavior() });
    }

    const fullNameInput = document.getElementById('full-name');
    if (fullNameInput) {
      setTimeout(() => fullNameInput.focus({ preventScroll: true }), 420);
    }
  });
}

/* ==========================================================================
   6. Clinic Gallery Lightbox
   ========================================================================== */
function initGalleryLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const imgEl = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const descEl = document.getElementById('lightbox-desc');

  if (!lightbox) return;

  let lastTrigger = null;

  const openLightbox = (trigger) => {
    lastTrigger = trigger;
    const src = trigger.getAttribute('data-lightbox-src');
    const title = trigger.getAttribute('data-lightbox-title') || '';
    const desc = trigger.getAttribute('data-lightbox-desc') || '';
    const innerImg = trigger.querySelector('img');

    imgEl.src = src;
    imgEl.alt = innerImg ? innerImg.alt : title;
    titleEl.textContent = title;
    descEl.textContent = desc;

    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.classList.add('no-scroll');
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.hidden = true;
    imgEl.removeAttribute('src');
    document.body.classList.remove('no-scroll');
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   7. Appointment Inquiry Form Validation (Frontend Demo Only)
   ========================================================================== */
let lastSubmittedInquiry = null;

function initAppointmentForm() {
  const form = document.getElementById('appointment-form');
  const errorSummary = document.getElementById('form-error-summary');
  const successBox = document.getElementById('form-success');
  const resetBtn = document.getElementById('reset-form-btn');
  const dateInput = document.getElementById('preferred-date');

  if (!form || !successBox) return;

  // Set minimum selectable appointment date to today (local date)
  const todayStr = getTodayDateString();
  if (dateInput) {
    dateInput.setAttribute('min', todayStr);
  }

  const fields = {
    fullName: {
      input: document.getElementById('full-name'),
      error: document.getElementById('full-name-error'),
      validate: (value) => {
        if (!value.trim()) return 'Please enter your full name.';
        if (value.trim().length < 2) return 'Please enter at least 2 characters.';
        return '';
      },
    },
    contactNumber: {
      input: document.getElementById('contact-number'),
      error: document.getElementById('contact-number-error'),
      validate: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your contact number.';
        const digitsOnly = trimmed.replace(/\D/g, '');
        if (!/^[+\d\s\-()]+$/.test(trimmed) || digitsOnly.length < 7 || digitsOnly.length > 15) {
          return 'Please enter a valid contact number (e.g., 0917 000 0000).';
        }
        return '';
      },
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return 'Please enter a valid email address.';
        }
        return '';
      },
    },
    preferredService: {
      input: document.getElementById('preferred-service'),
      error: document.getElementById('preferred-service-error'),
      validate: (value) => {
        if (!value) return 'Please select a preferred dental service.';
        return '';
      },
    },
    preferredDate: {
      input: document.getElementById('preferred-date'),
      error: document.getElementById('preferred-date-error'),
      validate: (value) => {
        if (!value) return 'Please choose a preferred appointment date.';
        if (value < getTodayDateString()) {
          return 'Please select today or a future date.';
        }
        return '';
      },
    },
  };

  const setFieldError = (fieldObj, message) => {
    fieldObj.error.textContent = message;
    const hasError = Boolean(message);
    fieldObj.input.classList.toggle('is-invalid', hasError);
    fieldObj.input.setAttribute('aria-invalid', String(hasError));
  };

  // Validate individual fields when user edits after an error
  Object.values(fields).forEach((fieldObj) => {
    const eventType = fieldObj.input.tagName === 'SELECT' ? 'change' : 'input';
    fieldObj.input.addEventListener(eventType, () => {
      if (fieldObj.input.classList.contains('is-invalid')) {
        const msg = fieldObj.validate(fieldObj.input.value);
        setFieldError(fieldObj, msg);
      }
    });
    fieldObj.input.addEventListener('blur', () => {
      if (fieldObj.input.value.trim() !== '') {
        const msg = fieldObj.validate(fieldObj.input.value);
        setFieldError(fieldObj, msg);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const invalidInputs = [];

    Object.values(fields).forEach((fieldObj) => {
      const message = fieldObj.validate(fieldObj.input.value);
      setFieldError(fieldObj, message);
      if (message) {
        invalidInputs.push(fieldObj.input);
      }
    });

    if (invalidInputs.length > 0) {
      errorSummary.textContent = `Please review the ${invalidInputs.length} highlighted ${
        invalidInputs.length === 1 ? 'field' : 'fields'
      } below before submitting your demo inquiry.`;
      errorSummary.hidden = false;
      invalidInputs[0].focus();
      return;
    }

    errorSummary.hidden = true;
    errorSummary.textContent = '';

    // Capture data purely for local UI confirmation preview (no network request)
    const messageInput = document.getElementById('message');
    lastSubmittedInquiry = {
      fullName: fields.fullName.input.value.trim(),
      contactNumber: fields.contactNumber.input.value.trim(),
      email: fields.email.input.value.trim(),
      preferredService: fields.preferredService.input.value,
      preferredDate: fields.preferredDate.input.value,
      message: messageInput ? messageInput.value.trim() : '',
    };

    document.getElementById('summary-name').textContent = lastSubmittedInquiry.fullName;
    document.getElementById('summary-service').textContent = lastSubmittedInquiry.preferredService;
    document.getElementById('summary-date').textContent = formatDisplayDate(
      lastSubmittedInquiry.preferredDate
    );
    document.getElementById('summary-contact').textContent = `${lastSubmittedInquiry.contactNumber} · ${lastSubmittedInquiry.email}`;

    form.hidden = true;
    successBox.hidden = false;
    successBox.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      Object.values(fields).forEach((fieldObj) => setFieldError(fieldObj, ''));
      errorSummary.hidden = true;
      successBox.hidden = true;
      form.hidden = false;
      fields.fullName.input.focus();
    });
  }
}

/* ==========================================================================
   8. Configurable WhatsApp & Messenger Integration
   ========================================================================== */
function initWhatsAppAndMessenger() {
  const displayNumberEl = document.getElementById('whatsapp-display-number');
  if (displayNumberEl) {
    displayNumberEl.textContent = LUMINA_CONFIG.whatsappDisplay;
  }

  const whatsappBtn = document.getElementById('whatsapp-inquiry-btn');
  const successWhatsappBtn = document.getElementById('success-whatsapp-btn');
  const whatsappFeedback = document.getElementById('whatsapp-feedback');

  const buildWhatsAppLink = () => {
    const fullName =
      (document.getElementById('full-name')?.value || '').trim() ||
      lastSubmittedInquiry?.fullName ||
      '';
    const service =
      document.getElementById('preferred-service')?.value ||
      lastSubmittedInquiry?.preferredService ||
      'a dental consultation';
    const dateVal =
      document.getElementById('preferred-date')?.value ||
      lastSubmittedInquiry?.preferredDate ||
      '';

    const parts = [
      `Hello ${LUMINA_CONFIG.clinicName},`,
      fullName ? `My name is ${fullName}.` : 'I would like to make an appointment inquiry.',
      `I am interested in: ${service}.`,
    ];

    if (dateVal) {
      parts.push(`Preferred date: ${formatDisplayDate(dateVal)}.`);
    }

    const messageText = parts.join(' ');
    const cleanPhone = LUMINA_CONFIG.whatsappNumber.replace(/\D/g, '');
    return {
      url: `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`,
      messageText,
    };
  };

  const handleWhatsAppClick = () => {
    const { url, messageText } = buildWhatsAppLink();

    if (!LUMINA_CONFIG.isPlaceholderContact) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    if (whatsappFeedback) {
      whatsappFeedback.innerHTML = '';

      const noticeText = document.createTextNode(
        `Demo Mode: WhatsApp is currently pointed to placeholder number ${LUMINA_CONFIG.whatsappDisplay}. Prepared message: "${messageText}" — `
      );
      const previewLink = document.createElement('a');
      previewLink.href = url;
      previewLink.target = '_blank';
      previewLink.rel = 'noopener noreferrer';
      previewLink.textContent = 'Test wa.me link';

      whatsappFeedback.appendChild(noticeText);
      whatsappFeedback.appendChild(previewLink);
      whatsappFeedback.hidden = false;
      whatsappFeedback.scrollIntoView({ behavior: getScrollBehavior(), block: 'nearest' });
    }
  };

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', handleWhatsAppClick);
  }
  if (successWhatsappBtn) {
    successWhatsappBtn.addEventListener('click', handleWhatsAppClick);
  }

  // Messenger Button
  const messengerBtn = document.getElementById('messenger-contact-btn');
  const messengerFeedback = document.getElementById('messenger-feedback');

  if (messengerBtn) {
    messengerBtn.addEventListener('click', (event) => {
      if (!LUMINA_CONFIG.isPlaceholderContact) {
        messengerBtn.href = LUMINA_CONFIG.messengerUrl;
        messengerBtn.target = '_blank';
        messengerBtn.rel = 'noopener noreferrer';
        return;
      }

      event.preventDefault();
      if (messengerFeedback) {
        messengerFeedback.textContent = `Demo placeholder: update LUMINA_CONFIG.messengerUrl (${LUMINA_CONFIG.messengerUrl}) in js/script.js with the clinic's real Facebook Page Messenger link.`;
      }
    });
  }
}

/* ==========================================================================
   9. Compact Mobile Sticky Appointment CTA
   ========================================================================== */
function initMobileStickyCta() {
  const stickyBar = document.getElementById('mobile-sticky-cta');
  const heroActions = document.querySelector('.hero-actions');
  const appointmentSection = document.getElementById('appointment');
  const stickyLink = document.getElementById('mobile-sticky-link');

  if (!stickyBar || !heroActions || !appointmentSection) return;

  let ticking = false;

  const updateVisibility = () => {
    ticking = false;

    const isMobileViewport = window.innerWidth <= 960;
    const isOverlayOpen = document.body.classList.contains('no-scroll');
    const heroRect = heroActions.getBoundingClientRect();
    const apptRect = appointmentSection.getBoundingClientRect();

    // Show only once hero CTA has scrolled above the header and appointment section is not on screen
    const pastHeroCta = heroRect.bottom < 74;
    const appointmentInView =
      apptRect.top < window.innerHeight - 100 && apptRect.bottom > 120;

    const shouldShow = isMobileViewport && !isOverlayOpen && pastHeroCta && !appointmentInView;

    stickyBar.classList.toggle('is-visible', shouldShow);
    stickyBar.setAttribute('aria-hidden', String(!shouldShow));
    stickyBar.inert = !shouldShow;
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateVisibility);
    }
  };

  updateVisibility();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });

  // React immediately when mobile drawer or modals toggle body.no-scroll
  if ('MutationObserver' in window) {
    const bodyObserver = new MutationObserver(requestUpdate);
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  // Smoothly focus first form field if tapping the sticky CTA while form is visible
  if (stickyLink) {
    stickyLink.addEventListener('click', () => {
      const form = document.getElementById('appointment-form');
      const fullNameInput = document.getElementById('full-name');
      if (form && !form.hidden && fullNameInput) {
        setTimeout(() => fullNameInput.focus({ preventScroll: true }), 450);
      }
    });
  }
}

/* ==========================================================================
   10. Footer Social Media Placeholders & Year
   ========================================================================== */
function initSocialPlaceholders() {
  const statusEl = document.getElementById('social-status');
  document.querySelectorAll('[data-placeholder-social]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const platform = link.getAttribute('data-placeholder-social');
      if (statusEl) {
        statusEl.textContent = `${platform} link is a portfolio placeholder — replace with the clinic's live profile URL.`;
        statusEl.hidden = false;
      }
    });
  });
}

function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   Utilities
   ========================================================================== */
function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function getScrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}
