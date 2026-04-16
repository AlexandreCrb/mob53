/* ═══════════════════════════════════════════════════════════
   BALADES VINTAGE MAYENNE — SCRIPT.JS
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── NAV : burger menu ───────────────────────────────────
   * Approche corrigée : on ne met plus position:fixed sur <nav>
   * Le panneau nav-links et l'overlay sont positionnés indépendamment.
   ────────────────────────────────────────────────────────── */
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');
  const overlay  = document.getElementById('nav-overlay');

  function openMenu() {
    navLinks.classList.add('open');
    overlay.classList.add('open');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Fermer le menu');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    overlay.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu de navigation');
    document.body.style.overflow = '';
  }

  if (burger && navLinks && overlay) {
    burger.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    // Fermer en cliquant sur un lien de nav
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Fermer en cliquant sur l'overlay
    overlay.addEventListener('click', closeMenu);

    // Fermer avec la touche Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
        burger.focus();
      }
    });
  }

  /* ─── NAV : ombre au scroll ───────────────────────────── */
  const nav = document.querySelector('.site-nav');
  if (nav) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.style.boxShadow = y > 20
        ? '0 4px 24px rgba(0,0,0,0.12)'
        : '0 2px 12px rgba(0,0,0,0.07)';
      lastScroll = y;
    }, { passive: true });
  }

  /* ─── FAQ : accordéon accessible ─────────────────────── */
  const faqButtons = document.querySelectorAll('.faq-question');

  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded  = btn.getAttribute('aria-expanded') === 'true';
      const answerId  = btn.getAttribute('aria-controls');
      const answer    = document.getElementById(answerId);

      // Fermer les autres
      faqButtons.forEach(other => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const id  = other.getAttribute('aria-controls');
          const ans = document.getElementById(id);
          if (ans) ans.hidden = true;
        }
      });

      // Toggler celui cliqué
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });

  /* ─── ONGLETS TARIFS ──────────────────────────────────── */
  const tabBtns   = document.querySelectorAll('.pricing-tab-btn');
  const tabPanels = document.querySelectorAll('.pricing-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById('panel-' + target);
      if (panel) panel.classList.add('active');
    });

    // Navigation clavier dans les onglets (← →)
    btn.addEventListener('keydown', (e) => {
      const btnsArr = [...tabBtns];
      const idx     = btnsArr.indexOf(btn);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        btnsArr[(idx + 1) % btnsArr.length].focus();
        btnsArr[(idx + 1) % btnsArr.length].click();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        btnsArr[(idx - 1 + btnsArr.length) % btnsArr.length].focus();
        btnsArr[(idx - 1 + btnsArr.length) % btnsArr.length].click();
      }
    });
  });

  /* ─── DATE : min = aujourd'hui ────────────────────────── */
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  /* ─── FORMULAIRE ──────────────────────────────────────── */
  const form        = document.getElementById('contact-form');
  const submitBtn   = document.getElementById('submit-btn');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.focus();
        form.reportValidity();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Envoi en cours…';

      // ▸ Remplacer par : fetch('https://formspree.io/f/VOTRE_ID', { method:'POST', body: new FormData(form) })
      setTimeout(() => {
        submitBtn.style.display = 'none';
        formSuccess.hidden      = false;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        form.reset();
      }, 1400);
    });
  }

  /* ─── ANIMATIONS D'ENTRÉE AU SCROLL ──────────────────── */
  if ('IntersectionObserver' in window &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {

    const revealStyle = document.createElement('style');
    revealStyle.textContent = `
      .reveal {
        opacity: 0;
        transform: translateY(40px) scale(0.97);
        transition: opacity 0.9s cubic-bezier(0.25, 1, 0.5, 1),
                    transform 0.9s cubic-bezier(0.25, 1, 0.5, 1);
      }
      .reveal.visible { opacity: 1; transform: translateY(0) scale(1); }
    `;
    document.head.appendChild(revealStyle);

    const revealTargets = document.querySelectorAll(
      '.card, .equip-item, .fleet-card, .pricing-card, .review-card, ' +
      '.faq-item, .vente-card, .equip-reassurance, ' +
      '.gift-card-section, .reviews-stats, .vente-cta-banner, .vente-intro-banner'
    );

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 3) * 75}ms`;
      io.observe(el);
    });
  }

  /* ─── NAV ACTIVE au scroll ────────────────────────────── */
  const sections   = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navLinkEls.length) {
    const sio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinkEls.forEach(link => {
            const isActive = link.getAttribute('href') === `#${entry.target.id}`;
            link.style.color = isActive ? 'var(--clr-mustard)' : '';
            link.style.fontWeight = isActive ? '700' : '';
          });
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });

    sections.forEach(s => sio.observe(s));
  }

  /* ─── LIGHTBOX GALERIE ────────────────────────────────── */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxOverlay = document.getElementById('lightbox-overlay');

  if (lightbox && galleryItems.length > 0) {
    function openLightbox(item) {
      const img = item.querySelector('.gallery-img');
      const caption = item.querySelector('.gallery-caption');
      
      if (img && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
      }
      if (caption && lightboxCaption) {
        lightboxCaption.textContent = caption.textContent;
      }
      
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      // Gestion de l'accessibilité
      if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      
      // Efface la source après la transition pour éviter des clignotements
      setTimeout(() => {
        if (lightboxImg && !lightbox.classList.contains('active')) {
          lightboxImg.src = '';
        }
      }, 300);
    }

    galleryItems.forEach(item => {
      item.addEventListener('click', () => openLightbox(item));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') openLightbox(item);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

})();
