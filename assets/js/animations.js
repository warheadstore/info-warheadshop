/**
 * WARHEAD STORE V3 — Animation Engine
 * Scroll reveal, counter animation, marquee, hero entrance
 * Respects prefers-reduced-motion
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─── Scroll Reveal (Intersection Observer) ─── */
  function initScrollReveal() {
    const elements = document.querySelectorAll('[data-aos]');
    if (!elements.length) return;

    // If AOS library is loaded, use it; otherwise fall back to custom observer
    if (window.AOS) {
      AOS.init({
        duration: prefersReducedMotion ? 0 : 600,
        easing: 'ease-out',
        once: true,
        offset: 60,
        disable: prefersReducedMotion
      });
      return;
    }

    // Fallback: Custom Intersection Observer
    if (prefersReducedMotion) {
      elements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  /* ─── Counter Animation ─── */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    if (prefersReducedMotion) {
      counters.forEach(el => {
        const target = parseInt(el.dataset.countTo, 10);
        const suffix = el.dataset.countSuffix || '';
        el.textContent = target.toLocaleString('id-ID') + suffix;
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);

        const target = parseInt(el.dataset.countTo, 10);
        const suffix = el.dataset.countSuffix || '';
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          el.textContent = current.toLocaleString('id-ID') + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
      });
    }, { threshold: 0.3 });

    counters.forEach(el => observer.observe(el));
  }

  /* ─── Undulating Cyber Partner Ribbon with Elastic Cables & Collision Entrance ─── */
  function initMarquee() {
    const wrap = document.getElementById('marqueeWrap');
    const track = document.getElementById('marqueeTrack');
    const canvas = document.getElementById('marqueeCableCanvas');
    const ring = document.getElementById('clashRing');
    if (!wrap || !track) return;

    // 1. Duplicate children for seamless infinite scroll
    const children = [...track.children];
    children.forEach(child => {
      const clone = child.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    if (prefersReducedMotion) {
      track.style.animationPlayState = 'paused';
      return;
    }

    // 2. Scroll Collision & Shatter Entrance Trigger
    let clashTriggered = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !clashTriggered) {
          clashTriggered = true;
          wrap.classList.add('is-clashing');
          if (ring) ring.classList.add('active');

          setTimeout(() => {
            wrap.classList.remove('is-clashing');
            if (ring) ring.classList.remove('active');
          }, 1600);
        }
      });
    }, { threshold: 0.25 });

    observer.observe(wrap);

    // 3. High-Performance Elastic Glowing Cable Canvas Renderer (IntersectionObserver Controlled)
    const isMobileTouch = window.innerWidth < 768 || (('ontouchstart' in window || navigator.maxTouchPoints > 0) && window.innerWidth < 1024);
    if (!canvas || isMobileTouch) return;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      if (window.innerWidth < 768 || (('ontouchstart' in window || navigator.maxTouchPoints > 0) && window.innerWidth < 1024)) return;
      const rect = wrap.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Cache node colors once to avoid layout/style thrashing
    const allNodes = track.querySelectorAll('.marquee-node');
    const cachedNodeColors = Array.from(allNodes).map(node => 
      getComputedStyle(node).getPropertyValue('--node-color').trim() || '#22d3ee'
    );

    let isMarqueeInView = false;
    const viewObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isMarqueeInView = entry.isIntersecting;
        if (isMarqueeInView && window.innerWidth >= 768) {
          requestAnimationFrame(renderElasticCables);
        }
      });
    }, { threshold: 0.05 });
    viewObserver.observe(wrap);

    function renderElasticCables() {
      if (!ctx || !isMarqueeInView || prefersReducedMotion || window.innerWidth < 768) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const wrapRect = wrap.getBoundingClientRect();
      const nodes = track.children;

      for (let i = 0; i < nodes.length - 1; i++) {
        const itemA = nodes[i].firstElementChild;
        const itemB = nodes[i + 1].firstElementChild;
        if (!itemA || !itemB) continue;

        const rectA = itemA.getBoundingClientRect();
        const rectB = itemB.getBoundingClientRect();

        const x1 = rectA.right - wrapRect.left;
        const y1 = rectA.top + rectA.height / 2 - wrapRect.top;
        const x2 = rectB.left - wrapRect.left;
        const y2 = rectB.top + rectB.height / 2 - wrapRect.top;

        // Skip offscreen segments
        if (x2 < -40 || x1 > canvas.width + 40) continue;

        const nodeColor = cachedNodeColors[i % cachedNodeColors.length];
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2 + 8 + Math.sin(Date.now() * 0.003 + i * 0.8) * 6;

        // Draw curved neon elastic wire
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(midX, midY, x2, y2);
        ctx.strokeStyle = nodeColor;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Draw central energy bead
        ctx.beginPath();
        ctx.arc(midX, midY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      if (isMarqueeInView) {
        requestAnimationFrame(renderElasticCables);
      }
    }
  }

  /* ─── Accordion ─── */
  function initAccordions() {
    const items = document.querySelectorAll('.accordion-item');
    items.forEach(item => {
      const trigger = item.querySelector('.accordion-trigger');
      const content = item.querySelector('.accordion-content');
      if (!trigger || !content) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // Close all siblings (optional: remove this for multi-open)
        const parent = item.closest('.accordion');
        if (parent) {
          parent.querySelectorAll('.accordion-item.active').forEach(openItem => {
            if (openItem !== item) {
              openItem.classList.remove('active');
              const openContent = openItem.querySelector('.accordion-content');
              if (openContent) openContent.style.maxHeight = '0';
            }
          });
        }

        if (isOpen) {
          item.classList.remove('active');
          content.style.maxHeight = '0';
        } else {
          item.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }

  /* ─── Hero Entrance Animation ─── */
  function initHeroEntrance() {
    if (prefersReducedMotion) return;

    const heroElements = document.querySelectorAll('.hero [data-hero-anim]');
    heroElements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.transitionDelay = (i * 0.12) + 's';

      // Trigger after a small delay to let the page load
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100);
    });
  }

  /* ─── Category Filter (Catalog & FAQ) ─── */
  function initCategoryFilter() {
    const pills = document.querySelectorAll('.pill[data-category], .filter-pill[data-category]');
    const items = document.querySelectorAll('[data-filter-category]');
    if (!pills.length || !items.length) return;

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        // Update active pill
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const category = pill.dataset.category;

        items.forEach(item => {
          if (category === 'all' || item.dataset.filterCategory === category) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ─── FAQ Instant Search ─── */
  function initFaqSearch() {
    const input = document.getElementById('liveFaqSearch');
    const items = document.querySelectorAll('#faqAccordion .accordion-item');
    if (!input || !items.length) return;

    input.addEventListener('input', () => {
      const query = input.value.toLowerCase().trim();
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  /* ─── Partner Search ─── */
  function initPartnerSearch() {
    const input = document.getElementById('partnerSearch');
    const cards = document.querySelectorAll('.partner-card');
    if (!input || !cards.length) return;

    input.addEventListener('input', () => {
      const query = input.value.toLowerCase().trim();
      cards.forEach(card => {
        const text = (card.dataset.partnerName || card.textContent).toLowerCase();
        card.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  /* ─── Magnetic Buttons (Micro-interaction) ─── */
  function initMagneticButtons() {
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const btns = document.querySelectorAll('.btn, .nav-cta-btn, .nav-dropdown-trigger, .bottom-nav-item');
    btns.forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ─── Specular Light Glare & Directional Crystal Glass Reflections ─── */
  function initSpecularGlare() {
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const cards = document.querySelectorAll('.hero-holo-wrap, .hero-logo-card-3d, .eco-card, .eco-card-3d, .feature-card, .stat-card-v2, .iso-card, .cta-glow-card, .glass-liquid');
    cards.forEach(card => {
      let isUpdating = false;
      card.addEventListener('mousemove', e => {
        if (isUpdating) return;
        isUpdating = true;
        requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
          isUpdating = false;
        });
      }, { passive: true });
    });
  }

  /* ─── Isometric 3D Showcase Parallax ─── */
  function initIsometricParallax() {
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const stage = document.querySelector('.iso-showcase-stage');
    const isoWrap = document.querySelector('.iso-showcase-inner');
    if (!stage || !isoWrap) return;

    stage.addEventListener('mousemove', e => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      isoWrap.style.transform = `rotateX(${54 - y * 18}deg) rotateZ(${-34 + x * 18}deg) rotateY(${3 + x * 10}deg)`;
    }, { passive: true });

    stage.addEventListener('mouseleave', () => {
      isoWrap.style.transform = '';
    });
  }

  /* ─── Cinematic Liquid Cyber Loader Engine (First Visit 6s, Returning Visit <1s) ─── */
  function initLoaderProgress() {
    const percentEl = document.getElementById('loaderPercent');
    const barFill = document.getElementById('loaderBarFill');
    const loader = document.getElementById('loader');
    if (!loader) return;

    const isHome = loader.classList.contains('is-home-loader') || 
                   window.location.pathname.endsWith('index.html') || 
                   window.location.pathname === '/' || 
                   window.location.pathname.endsWith('/');
    
    // Check if user has already visited in this session
    const hasVisited = sessionStorage.getItem('yna_boot_visited');

    let totalDuration = 700; // Default fast <1s for subpages and returning visits
    if (isHome && !hasVisited) {
      totalDuration = 2200; // Fast & smooth 2.2-second boot for first-time visitor (2-3 detik)
      sessionStorage.setItem('yna_boot_visited', 'true');
    }

    const startTime = performance.now();

    function updateLoader(now) {
      const elapsed = now - startTime;
      let progress = Math.min(elapsed / totalDuration, 1);

      // Smooth custom cyber easing
      const easeProgress = progress < 0.85 
        ? Math.pow(progress / 0.85, 1.15) * 0.88 
        : 0.88 + Math.pow((progress - 0.85) / 0.15, 1.3) * 0.12;

      const currentPercent = Math.min(Math.floor(easeProgress * 100), 100);

      // Update text and bar
      if (percentEl) percentEl.textContent = `${currentPercent}%`;
      if (barFill) barFill.style.width = `${easeProgress * 100}%`;

      if (progress < 1) {
        requestAnimationFrame(updateLoader);
      } else {
        if (percentEl) percentEl.textContent = '100%';
        if (barFill) barFill.style.width = '100%';
        setTimeout(() => {
          loader.classList.add('hide');
        }, totalDuration > 1500 ? 400 : 150);
      }
    }

    requestAnimationFrame(updateLoader);
  }

  /* ─── Ripple Click Effect on Interactive Elements ─── */
  function initRippleClick() {
    document.addEventListener('click', e => {
      const target = e.target.closest('.btn, .nav-link, .drawer-link-item, .eco-card, .bottom-nav-item');
      if (!target) return;

      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple-effect';
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  }

  /* ─── Founder Card Biometric Scan Interactive Reaction ─── */
  function initFounderScan() {
    const card = document.querySelector('.founder-holo-card');
    if (!card) return;

    card.addEventListener('click', () => {
      card.classList.add('scanning');
      const tag = card.querySelector('.hud-status-tag');
      if (tag) {
        const originalHTML = tag.innerHTML;
        tag.innerHTML = '<span class="hud-pulse-dot" style="background:#22d3ee;box-shadow:0 0 10px #22d3ee;"></span>AUTHENTICATED 100%';
        tag.style.borderColor = '#22d3ee';
        tag.style.color = '#ffffff';

        setTimeout(() => {
          card.classList.remove('scanning');
          tag.innerHTML = originalHTML;
          tag.style.borderColor = '';
          tag.style.color = '';
        }, 2000);
      }
    });
  }

  /* ─── Hero 3D Hologram Logo Interactive Click Burst & Somersault ─── */
  function initHeroLogoInteraction() {
    const wrap = document.getElementById('heroHoloWrap');
    if (!wrap) return;

    wrap.addEventListener('click', () => {
      wrap.classList.remove('is-bursting');
      void wrap.offsetWidth; // Force CSS reflow to re-trigger
      wrap.classList.add('is-bursting');

      setTimeout(() => {
        wrap.classList.remove('is-bursting');
      }, 1100);
    });
  }

  /* ─── 3D Flying Isometric Card to Modal Expansion ─── */
  function initIsometricModal() {
    const cards = document.querySelectorAll('.iso-card');
    const modal = document.getElementById('isoHoloModal');
    if (!cards.length || !modal) return;

    const closeBtn = document.getElementById('isoModalClose');
    const closeBtnBottom = document.getElementById('isoModalCloseBtn');
    const logoEl = document.getElementById('isoModalLogo');
    const glowEl = document.getElementById('isoModalGlow');
    const titleEl = document.getElementById('isoModalTitle');
    const taglineEl = document.getElementById('isoModalTagline');
    const categoryEl = document.getElementById('isoModalCategory');
    const domainEl = document.getElementById('isoModalDomain');
    const descEl = document.getElementById('isoModalDesc');
    const featuresEl = document.getElementById('isoModalFeatures');
    const actionBtn = document.getElementById('isoModalActionBtn');
    const actionText = document.getElementById('isoModalActionText');
    const detailBtn = document.getElementById('isoModalDetailBtn');

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });

    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();

        const ecoId = card.dataset.ecoId;
        const S = window.YNA_SETTINGS;
        if (!S || !S.ecosystem) {
          window.location.href = card.getAttribute('href');
          return;
        }

        const data = S.ecosystem.find(item => item.id === ecoId);
        if (!data) {
          window.location.href = card.getAttribute('href');
          return;
        }

        // Populate Modal Details
        if (titleEl) titleEl.textContent = data.name;
        if (taglineEl) taglineEl.textContent = data.tagline;
        if (descEl) descEl.textContent = data.description;
        if (logoEl) logoEl.src = data.logoImg;
        if (glowEl) glowEl.style.background = `radial-gradient(circle, ${data.accent || '#c026d3'} 0%, transparent 70%)`;
        modal.style.setProperty('--modal-accent', data.accent || '#c026d3');
        modal.style.setProperty('--modal-accent-glow', `${data.accent || '#c026d3'}66`);

        if (categoryEl) categoryEl.textContent = (data.category || 'Platform').toUpperCase() + ' ECOSYSTEM';
        if (domainEl) {
          domainEl.textContent = data.url ? data.url.replace('https://', '') : data.page;
        }

        // Render features
        if (featuresEl && data.features) {
          featuresEl.innerHTML = data.features.map(f => `
            <div class="iso-modal-feat-item">
              <span class="feat-dot">✓</span>
              <div>
                <strong>${f.title}</strong>
                <div style="font-size:0.75rem;color:var(--muted);">${f.desc}</div>
              </div>
            </div>
          `).join('');
        }

        // Action Buttons
        if (actionBtn) {
          if (data.url && data.url.startsWith('http')) {
            actionBtn.href = data.url;
            if (actionText) actionText.textContent = data.url.includes('t.me') ? 'Buka Bot Telegram' : 'Buka Website Platform';
          } else {
            actionBtn.href = data.page || 'produk.html';
            if (actionText) actionText.textContent = 'Kunjungi Layanan';
          }
        }

        if (detailBtn) {
          detailBtn.href = data.page || 'produk.html';
        }

        // Open Modal with 3D Flying Spring
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  /* ─── Init All ─── */
  function init() {
    initScrollReveal();
    initCounters();
    initMarquee();
    initAccordions();
    initHeroEntrance();
    initCategoryFilter();
    initFaqSearch();
    initPartnerSearch();
    initMagneticButtons();
    initSpecularGlare();
    initIsometricParallax();
    initIsometricModal();
    initLoaderProgress();
    initRippleClick();
    initFounderScan();
    initHeroLogoInteraction();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

