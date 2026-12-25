/**
 * Azimut Tour — Shared Bilingual Content Engine & Interactive Controller
 * Loads data/site-content.json (Netlify/GitHub Pages), falls back to default-content.js (local file://),
 * and merges live preview edits saved from admin.html (localStorage).
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'azimut_cms_override_v1';
  const LANG_KEY = 'azimut_lang_pref_v1';

  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
    spa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4-3 7-7 7-11a7 7 0 0 0-14 0c0 4 3 8 7 11Z"/><path d="M12 22V10"/><path d="M12 14c-2-1-3.5-2.5-4-4"/><path d="M12 12c2-1 3.5-2 4-3.5"/></svg>`,
    hotel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9h.01M9 13h.01M9 17h.01M15 15h.01M15 18h.01"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    passport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.7v3h2.5V21h3.3z"/></svg>`
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cleanTel(phone) {
    return String(phone || '').replace(/[^\d+]/g, '');
  }

  function createLogoSVG(variant, companyName) {
    const isDark = variant === 'variant-3';
    const primary = isDark ? '#F5F1E8' : (variant === 'variant-2' ? '#0F2A3D' : '#164E48');
    const accent = isDark ? '#D9B372' : (variant === 'variant-2' ? '#0EA5A4' : '#E4642E');
    const subColor = isDark ? 'rgba(245,241,232,0.68)' : 'rgba(24,36,35,0.58)';
    return `
      <span class="brand-logo" aria-label="${escapeHtml(companyName)}">
        <svg class="brand-mark" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="21" cy="23" r="14" stroke="${primary}" stroke-width="1.8"/>
          <ellipse cx="21" cy="23" rx="6.5" ry="14" stroke="${primary}" stroke-width="1.4" opacity="0.72"/>
          <path d="M7.5 23h27" stroke="${primary}" stroke-width="1.4" opacity="0.65"/>
          <path d="M10 16.5c4.5 1.8 17.5 1.8 22 0" stroke="${primary}" stroke-width="1.2" opacity="0.45"/>
          <path d="M10 29.5c4.5-1.8 17.5-1.8 22 0" stroke="${primary}" stroke-width="1.2" opacity="0.45"/>
          <path d="M7 31C13 20 23 12 36 8" stroke="${accent}" stroke-width="2" stroke-dasharray="3 2.5" stroke-linecap="round"/>
          <path d="M39.5 6.5 32.5 8.2l2.6 1.8-1 3.1 5.4-6.6Z" fill="${accent}"/>
        </svg>
        <span class="brand-wordmark">
          <strong style="color:${primary}">${escapeHtml(companyName)}</strong>
          <small style="color:${subColor}">TRAVEL AGENCY • RĪGA</small>
        </span>
      </span>
    `;
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== 'object') return target;
    const out = Array.isArray(target) ? target.slice() : Object.assign({}, target);
    Object.keys(source).forEach((key) => {
      const sv = source[key];
      const tv = out[key];
      if (Array.isArray(sv)) {
        out[key] = sv.slice();
      } else if (sv && typeof sv === 'object' && tv && typeof tv === 'object' && !Array.isArray(tv)) {
        out[key] = deepMerge(tv, sv);
      } else if (sv !== undefined) {
        out[key] = sv;
      }
    });
    return out;
  }

  function getInstantBaseContent() {
    if (global.AZIMUT_DEFAULT_CONTENT) {
      return JSON.parse(JSON.stringify(global.AZIMUT_DEFAULT_CONTENT));
    }
    return null;
  }

  async function fetchLiveContent() {
    try {
      const res = await fetch('data/site-content.json', { cache: 'no-cache' });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      // file:// or offline fallback
    }
    return null;
  }

  async function loadBaseContent() {
    const live = await fetchLiveContent();
    if (live) return live;
    const instant = getInstantBaseContent();
    if (instant) return instant;
    throw new Error('Could not load site content');
  }

  function getStoredOverride() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function loadContentSync() {
    const base = getInstantBaseContent();
    if (!base) return null;
    const override = getStoredOverride();
    return {
      data: override ? deepMerge(base, override) : base,
      base,
      hasOverride: Boolean(override)
    };
  }

  async function loadContent() {
    const base = await loadBaseContent();
    const override = getStoredOverride();
    return {
      data: override ? deepMerge(base, override) : base,
      base,
      hasOverride: Boolean(override)
    };
  }

  function getCurrentLang(data) {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'lv' || paramLang === 'ru') {
      try { localStorage.setItem(LANG_KEY, paramLang); } catch (e) {}
      return paramLang;
    }
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'lv' || saved === 'ru') return saved;
    } catch (e) {}
    return (data.settings && data.settings.defaultLang) || 'lv';
  }

  function setCurrentLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  function mountDemoBar(activePage, data, hasOverride) {
    const params = new URLSearchParams(window.location.search);
    if (params.get('clean') === '1') return;
    if (data.settings && data.settings.showDemoBar === false) return;

    const existing = document.getElementById('demo-proposal-bar');
    if (existing) existing.remove();
    const existingBtn = document.getElementById('demo-reopen-btn');
    if (existingBtn) existingBtn.remove();

    const bar = document.createElement('div');
    bar.id = 'demo-proposal-bar';
    bar.className = 'demo-bar';
    bar.innerHTML = `
      <div class="demo-bar-inner">
        <a href="index.html" class="demo-bar-brand">
          <span class="demo-bar-pill">Piedāvājums</span>
          <span>Azimut Tour Redesign</span>
        </a>
        <nav class="demo-bar-nav" aria-label="Dizaina varianti">
          <a href="index.html" class="demo-bar-link ${activePage === 'hub' ? 'active' : ''}">Pārskats</a>
          <a href="variant-1.html" class="demo-bar-link ${activePage === 'variant-1' ? 'active' : ''}">1. Vidusjūras Saule</a>
          <a href="variant-2.html" class="demo-bar-link ${activePage === 'variant-2' ? 'active' : ''}">2. Ziemeļu Minimālisms</a>
          <a href="variant-3.html" class="demo-bar-link ${activePage === 'variant-3' ? 'active' : ''}">3. Boutique Luxury</a>
          <a href="admin.html" class="demo-bar-link demo-admin ${activePage === 'admin' ? 'active' : ''}">⚙ Admin Panelis</a>
        </nav>
        <div class="demo-bar-actions">
          <span class="demo-edited-badge ${hasOverride ? 'visible' : ''}" title="Skatāt savas veiktās izmaiņas no Admin paneļa">● Demo izmaiņas aktīvas</span>
          <button type="button" class="demo-close-btn" id="demo-bar-close" title="Paslēpt priekšskatījuma joslu">✕</button>
        </div>
      </div>
    `;
    document.body.prepend(bar);

    function syncDemoOffset() {
      const h = bar.style.display === 'none' ? 0 : Math.ceil(bar.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--demo-offset', h + 'px');
    }
    syncDemoOffset();
    requestAnimationFrame(syncDemoOffset);
    window.addEventListener('resize', syncDemoOffset);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(syncDemoOffset).observe(bar);
    }

    const reopenBtn = document.createElement('button');
    reopenBtn.id = 'demo-reopen-btn';
    reopenBtn.type = 'button';
    reopenBtn.className = 'demo-reopen-btn';
    reopenBtn.innerHTML = '☰ Mainīt dizaina variantu';
    document.body.appendChild(reopenBtn);

    bar.querySelector('#demo-bar-close').addEventListener('click', () => {
      bar.style.display = 'none';
      reopenBtn.classList.add('visible');
      syncDemoOffset();
    });
    reopenBtn.addEventListener('click', () => {
      bar.style.display = '';
      reopenBtn.classList.remove('visible');
      syncDemoOffset();
    });
  }

  function setupInquiryForm(formEl, langData, settings) {
    if (!formEl || formEl.dataset.bound === '1') return;
    formEl.dataset.bound = '1';

    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = formEl.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '...';
      }

      const formData = new FormData(formEl);
      const name = formData.get('name') || '';
      const phone = formData.get('phone') || '';
      const email = formData.get('email') || '';
      const service = formData.get('service') || '';
      const message = formData.get('message') || '';

      // Try real Netlify Forms submission when hosted on Netlify
      try {
        if (window.location.protocol.startsWith('http')) {
          await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
          });
        }
      } catch (err) {
        // On GitHub Pages or local preview, proceed with confirmation state
      }

      const waMsg = encodeURIComponent(
        `Sveiki, Azimut Tour! Esmu ${name}. Interesē: ${service}. ${message}${phone ? ' Tel: ' + phone : ''}${email ? ' E-pasts: ' + email : ''}`
      );
      const waLink = settings.whatsappNumber
        ? `https://wa.me/${cleanTel(settings.whatsappNumber)}?text=${waMsg}`
        : '';

      const feedback = formEl.querySelector('.form-feedback');
      if (feedback) {
        feedback.hidden = false;
        feedback.innerHTML = `
          <div class="form-success-box">
            <strong>${escapeHtml(langData.contactSection.form.successTitle)}</strong>
            <p>${escapeHtml(langData.contactSection.form.successBody)}</p>
            ${waLink ? `<a class="wa-instant-link" href="${waLink}" target="_blank" rel="noopener">${ICONS.whatsapp} ${escapeHtml(langData.contactSection.whatsappCta)}</a>` : ''}
          </div>
        `;
      }

      formEl.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  function prefillInquiry(topicText) {
    const serviceInput = document.getElementById('inquiry-service');
    const nameInput = document.getElementById('inquiry-name');
    const contactSection = document.getElementById('contacts');

    if (serviceInput) {
      serviceInput.value = topicText;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      if (nameInput) nameInput.focus();
    }, 550);
  }

  async function initVariant(variantId, renderFn) {
    // 1. Instant 0ms render from bundled default-content.js (+ localStorage Admin override)
    let stateBundle = loadContentSync();
    if (!stateBundle) {
      stateBundle = await loadContent();
    }
    let data = stateBundle.data;
    let hasOverride = stateBundle.hasOverride;
    let currentLang = getCurrentLang(data);
    let lastRenderedJson = JSON.stringify(data);

    mountDemoBar(variantId, data, hasOverride);

    function applyRender() {
      const t = data[currentLang] || data.lv;
      const s = data.settings;

      document.documentElement.lang = currentLang;
      if (t.meta) {
        document.title = t.meta.title;
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.name = 'description';
          document.head.appendChild(metaDesc);
        }
        metaDesc.content = t.meta.description;
      }

      renderFn({
        variantId,
        lang: currentLang,
        t,
        s,
        partners: data.partners || [],
        ICONS,
        escapeHtml,
        cleanTel,
        logoHtml: createLogoSVG(variantId, s.companyName),
        prefillInquiry
      });

      // Bind language switchers
      document.querySelectorAll('[data-set-lang]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.setLang === currentLang);
        btn.addEventListener('click', () => {
          const next = btn.dataset.setLang;
          if (next && next !== currentLang) {
            currentLang = next;
            setCurrentLang(next);
            applyRender();
          }
        });
      });

      // Bind mobile nav menu
      const menuBtn = document.querySelector('[data-menu-toggle]');
      const mobileNav = document.querySelector('[data-mobile-nav]');
      if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', () => {
          const open = mobileNav.classList.toggle('open');
          menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        mobileNav.querySelectorAll('a').forEach((link) => {
          link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
          });
        });
      }

      // Bind prefill triggers
      document.querySelectorAll('[data-inquire]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          prefillInquiry(btn.dataset.inquire);
        });
      });

      // Bind quick search strip if present
      const quickForm = document.getElementById('hero-quick-form');
      if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const dest = (quickForm.querySelector('[name="q_dest"]')?.value || '').trim();
          const type = (quickForm.querySelector('[name="q_type"]')?.value || '').trim();
          const combined = [type, dest].filter(Boolean).join(' — ');
          prefillInquiry(combined || t.nav.cta);
        });
      }

      // Bind main inquiry form
      const inquiryForm = document.getElementById('azimut-inquiry-form');
      setupInquiryForm(inquiryForm, t, s);
    }

    applyRender();

    // 2. Silently check data/site-content.json in background (picks up Netlify Decap CMS edits with zero flash)
    fetchLiveContent().then((liveBase) => {
      if (!liveBase) return;
      const override = getStoredOverride();
      const merged = override ? deepMerge(liveBase, override) : liveBase;
      const nextJson = JSON.stringify(merged);
      if (nextJson !== lastRenderedJson) {
        data = merged;
        hasOverride = Boolean(override);
        lastRenderedJson = nextJson;
        mountDemoBar(variantId, data, hasOverride);
        applyRender();
      }
    });

    // Listen to live changes if Admin Panel is open in another browser tab!
    window.addEventListener('storage', async (e) => {
      if (e.key === STORAGE_KEY) {
        const reloaded = await loadContent();
        data = reloaded.data;
        hasOverride = reloaded.hasOverride;
        lastRenderedJson = JSON.stringify(data);
        mountDemoBar(variantId, data, hasOverride);
        applyRender();
      }
    });
  }

  global.AzimutEngine = {
    STORAGE_KEY,
    ICONS,
    escapeHtml,
    cleanTel,
    createLogoSVG,
    loadBaseContent,
    loadContentSync,
    loadContent,
    getStoredOverride,
    mountDemoBar,
    initVariant,
    prefillInquiry
  };
})(window);
