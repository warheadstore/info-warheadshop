/**
 * WARHEAD STORE V3 — Main Runtime
 * Core utilities, navigation, footer, WhatsApp integration
 */
(function () {
  'use strict';

  /* ─── Helpers ─── */
  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => [...(p || document).querySelectorAll(s)];

  function titleCase(str) {
    return String(str || '').replace(/\b\w/g, c => c.toUpperCase());
  }

  function phoneForWa(phone) {
    const clean = String(phone || '').replace(/[^\d]/g, '');
    if (clean.startsWith('60') || clean.startsWith('62')) return clean;
    if (clean.startsWith('0')) return '62' + clean.slice(1);
    return clean;
  }

  function waLink(phone, text) {
    return 'https://wa.me/' + phoneForWa(phone) + '?text=' + encodeURIComponent(text || '');
  }

  function openWa(phone, text) {
    window.open(waLink(phone, text), '_blank');
  }

  /* ─── SVG Icon Library ─── */
  const ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
    externalLink: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    trendingUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    shoppingBag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    creditCard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>',
    clipboardList: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M9 12h6M9 16h6"/></svg>',
    helpCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    messageCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  /* ─── Toast Notification ─── */
  let toastTimer;
  function showToast(message) {
    let el = $('#yna-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'yna-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* ─── Clipboard Copy ─── */
  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg || 'Tersalin!');
    } catch {
      showToast('Gagal menyalin');
    }
  }

  /* ─── Build Navigation ─── */
  function buildNav() {
    const navLinks = $('#navLinks');
    const drawerNav = $('#drawerNav');
    if (!navLinks || !drawerNav) return;

    const currentPage = location.pathname.split('/').pop() || 'index.html';
    const S = window.setting || window.YNA_SETTINGS;
    if (!S) return;

    const navList = Array.isArray(S.nav) && S.nav.length > 0 ? S.nav : [
      { label: 'Beranda', href: 'index.html' },
      { label: 'Produk', href: 'produk.html' },
      { label: 'Ekosistem', href: 'index.html#ekosistem', isDropdown: true },
      { label: 'Partner', href: 'partner.html' },
      { label: 'Cara Order', href: 'order.html' },
      { label: 'Pembayaran', href: 'payment.html' },
      { label: 'FAQ', href: 'faq.html' },
      { label: 'Kontak', href: 'kontak.html' },
      { label: 'Tentang', href: 'tentang.html' }
    ];

    let desktopHTML = '';

    // 1. Desktop Nav Bar with Dropdown
    navList.forEach(item => {
      if (item.isDropdown) {
        const ecoList = Array.isArray(S.ecosystem) ? S.ecosystem : [];
        desktopHTML += '<div class="nav-dropdown">' +
          '<a href="' + item.href + '" class="nav-dropdown-trigger">' +
            item.label + ' ' + icon('chevronDown') +
          '</a>' +
          '<div class="dropdown-menu" style="max-height:450px;overflow-y:auto;min-width:360px;">' +
            '<div class="dropdown-header-title">Ekosistem ' + ecoList.length + ' Platform WARHEAD SHOP</div>' +
            '<div class="dropdown-grid" style="grid-template-columns:repeat(2,1fr);gap:8px;">' +
              ecoList.map(sub => {
                const subTitle = sub.judul || sub.title || sub.name || '';
                const subUrl = sub.link || sub.url || '#';
                const subDesc = sub.badge || (subUrl.includes('t.me') ? 'Bot Telegram' : 'Website');
                const subImg = sub.gambar || sub.image || sub.logoImg || 'assets/img/logo-utama.png';
                return '<a href="' + subUrl + '" target="_blank" rel="noopener" class="dropdown-item">' +
                  '<img src="' + subImg + '" alt="' + subTitle + '" onerror="this.src=\'assets/img/logo.png\'" style="width:26px;height:26px;border-radius:6px;object-fit:contain;">' +
                  '<div>' +
                    '<span class="dropdown-item-title">' + subTitle + '</span>' +
                    '<span class="dropdown-item-desc">' + subDesc + '</span>' +
                  '</div>' +
                '</a>';
              }).join('') +
            '</div>' +
            '<div class="dropdown-footer-links">' +
              '<a href="order.html" class="dropdown-quick-link">' + icon('clipboardList') + ' Cara Order</a>' +
              '<a href="payment.html" class="dropdown-quick-link">' + icon('creditCard') + ' Metode Pembayaran</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      } else {
        const isActive = currentPage === item.href ? ' active' : '';
        desktopHTML += '<a href="' + item.href + '" class="nav-link' + isActive + '">' + item.label + '</a>';
      }
    });

    // Add Desktop Quick CTA Button
    const waNum = (S.contacts && S.contacts.whatsappPrimary) || '6285156766859';
    desktopHTML += '<a href="https://wa.me/' + waNum + '?text=Halo%20Admin%20WARHEAD%20SHOP,%20saya%20mau%20tanya" target="_blank" rel="noopener" class="nav-cta-btn">' +
      icon('whatsapp') + ' <span>Chat Admin</span>' +
    '</a>';

    navLinks.innerHTML = desktopHTML;

    // 2. Structured Rich Mobile Drawer
    let drawerHTML = '';

    // Section: Menu Utama
    drawerHTML += '<div class="drawer-section">' +
      '<div class="drawer-section-title">' + icon('grid') + ' Menu Utama</div>' +
      '<div class="drawer-list">' +
        '<a href="index.html" class="drawer-link-item' + (currentPage === 'index.html' || currentPage === '' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('home') + '</span>' +
          '<span>Beranda</span>' +
        '</a>' +
        '<a href="produk.html" class="drawer-link-item' + (currentPage === 'produk.html' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('shoppingBag') + '</span>' +
          '<span>Produk & Jasa</span>' +
          '<span class="drawer-link-badge">Katalog</span>' +
        '</a>' +
        '<a href="partner.html" class="drawer-link-item' + (currentPage === 'partner.html' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('users') + '</span>' +
          '<span>Program Partner</span>' +
          '<span class="drawer-link-badge" style="color:var(--warning)">VIP</span>' +
        '</a>' +
        '<a href="faq.html" class="drawer-link-item' + (currentPage === 'faq.html' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('helpCircle') + '</span>' +
          '<span>FAQ & Informasi</span>' +
        '</a>' +
        '<a href="kontak.html" class="drawer-link-item' + (currentPage === 'kontak.html' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('messageCircle') + '</span>' +
          '<span>Kontak Admin</span>' +
        '</a>' +
        '<a href="tentang.html" class="drawer-link-item' + (currentPage === 'tentang.html' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('info') + '</span>' +
          '<span>Tentang WARHEAD SHOP</span>' +
        '</a>' +
      '</div>' +
    '</div>';

    // Section: Ekosistem Digital (Dynamic dari S.ecosystem)
    if (Array.isArray(S.ecosystem) && S.ecosystem.length > 0) {
      drawerHTML += '<div class="drawer-section">' +
        '<div class="drawer-section-title">' + icon('zap') + ' Ekosistem Digital (' + S.ecosystem.length + ')</div>' +
        '<div class="drawer-list" style="max-height:280px;overflow-y:auto;">';
      S.ecosystem.forEach(item => {
        const title = item.judul || item.title || item.name || '';
        const url = item.link || item.url || '#';
        const img = item.gambar || item.image || item.logoImg || 'assets/img/logo-utama.png';
        const badge = item.badge || (url.includes('t.me') ? 'Bot' : 'Web');
        drawerHTML += '<a href="' + url + '" target="_blank" rel="noopener" class="drawer-link-item">' +
          '<span class="drawer-link-icon"><img src="' + img + '" alt="' + title + '" onerror="this.src=\'assets/img/logo.png\'" style="width:20px;height:20px;border-radius:4px;object-fit:contain;"></span>' +
          '<span>' + title + '</span>' +
          '<span class="drawer-link-badge">' + badge + '</span>' +
        '</a>';
      });
      drawerHTML += '</div></div>';
    }

    // Section: Panduan & Order
    drawerHTML += '<div class="drawer-section">' +
      '<div class="drawer-section-title">' + icon('clipboardList') + ' Panduan & Pembayaran</div>' +
      '<div class="drawer-list">' +
        '<a href="order.html" class="drawer-link-item' + (currentPage === 'order.html' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('clipboardList') + '</span>' +
          '<span>Cara Order</span>' +
        '</a>' +
        '<a href="payment.html" class="drawer-link-item' + (currentPage === 'payment.html' ? ' active' : '') + '">' +
          '<span class="drawer-link-icon">' + icon('creditCard') + '</span>' +
          '<span>Metode Pembayaran</span>' +
        '</a>' +
      '</div>' +
    '</div>';

    drawerNav.innerHTML = drawerHTML;

    // Build drawer social
    const drawerSocial = $('#drawerSocial');
    if (drawerSocial) {
      drawerSocial.innerHTML =
        '<div style="width:100%;font-size:0.75rem;font-weight:700;color:var(--muted);margin-bottom:8px">Media Sosial Resmi</div>' +
        '<a href="https://wa.me/' + S.contacts.whatsappPrimary + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('whatsapp') + '</a>' +
        '<a href="' + S.contacts.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + icon('instagram') + '</a>' +
        '<a href="' + S.contacts.telegram + '" target="_blank" rel="noopener" aria-label="Telegram">' + icon('telegram') + '</a>' +
        '<a href="' + S.contacts.youtube + '" target="_blank" rel="noopener" aria-label="YouTube">' + icon('youtube') + '</a>' +
        '<a href="' + S.contacts.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok">' + icon('tiktok') + '</a>';
    }
  }

  /* ─── Build Footer ─── */
  function buildFooter() {
    const footer = $('#mainFooter');
    if (!footer) return;

    const S = window.setting || window.YNA_SETTINGS;
    if (!S) return;

    const year = new Date().getFullYear();
    const navList = Array.isArray(S.nav) && S.nav.length > 0 ? S.nav : [
      { label: 'Beranda', href: 'index.html' },
      { label: 'Produk', href: 'produk.html' },
      { label: 'Ekosistem', href: 'index.html#ekosistem' },
      { label: 'Partner', href: 'partner.html' },
      { label: 'Cara Order', href: 'order.html' },
      { label: 'Pembayaran', href: 'payment.html' },
      { label: 'FAQ', href: 'faq.html' },
      { label: 'Kontak', href: 'kontak.html' }
    ];

    footer.innerHTML = '<div class="container">' +
      '<div class="footer-grid">' +
        '<div class="footer-brand">' +
          '<a href="index.html" class="header-brand">' +
            '<img src="assets/img/logo-utama.png" onerror="this.src=\'assets/img/logo.png\'" alt="' + S.brand.name + '" class="header-logo">' +
            '<span class="header-title">' + S.brand.name + '</span>' +
          '</a>' +
          '<p>' + S.brand.description + '</p>' +
          '<div style="margin-top:12px;display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;background:rgba(192,38,211,0.15);border:1px solid rgba(192,38,211,0.3);font-size:0.75rem;font-weight:700;color:var(--primary-light)">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Digital Store Platform' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h4 class="footer-title">Navigasi</h4>' +
          '<div class="footer-links">' +
            navList.map(n => '<a href="' + n.href + '">' + n.label + '</a>').join('') +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h4 class="footer-title">Web & Layanan</h4>' +
          '<div class="footer-links">' +
            (Array.isArray(S.ecosystem) ? S.ecosystem.slice(0, 8).map(e => {
              const eTitle = e.judul || e.title || e.name || '';
              const eUrl = e.link || e.url || '#';
              return '<a href="' + eUrl + '" target="_blank" rel="noopener">' + eTitle + '</a>';
            }).join('') : '') +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h4 class="footer-title">Kontak Admin</h4>' +
          '<div class="footer-links">' +
            '<a href="https://wa.me/' + S.contacts.whatsappPrimary + '" target="_blank" rel="noopener">WhatsApp Utama</a>' +
            '<a href="https://wa.me/' + S.contacts.whatsappBackup + '" target="_blank" rel="noopener">WhatsApp Kedua</a>' +
            '<a href="' + S.contacts.telegram + '" target="_blank" rel="noopener">Telegram Admin</a>' +
            '<a href="' + S.contacts.instagram + '" target="_blank" rel="noopener">Instagram</a>' +
            '<a href="mailto:' + S.contacts.email + '">Email</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<span>&copy; ' + year + ' ' + S.brand.name + ' — Developed & Powered by ' + (S.brand.founder || 'Ramadani Muhammad') + '. All rights reserved.</span>' +
        '<div class="footer-social">' +
          '<a href="https://wa.me/' + S.contacts.whatsappPrimary + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('whatsapp') + '</a>' +
          '<a href="' + S.contacts.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + icon('instagram') + '</a>' +
          '<a href="' + S.contacts.telegram + '" target="_blank" rel="noopener" aria-label="Telegram">' + icon('telegram') + '</a>' +
          '<a href="' + S.contacts.youtube + '" target="_blank" rel="noopener" aria-label="YouTube">' + icon('youtube') + '</a>' +
          '<a href="' + S.contacts.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok">' + icon('tiktok') + '</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ─── Sticky Header ─── */
  function initStickyHeader() {
    const header = $('#mainHeader');
    if (!header) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          header.classList.toggle('scrolled', window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Initial check
    header.classList.toggle('scrolled', window.scrollY > 60);
  }

  /* ─── Mobile Drawer ─── */
  function initDrawer() {
    const toggle = $('#menuToggle');
    const drawer = $('#mobileDrawer');
    const close = $('#drawerClose');
    const backdrop = $('#drawerBackdrop');
    if (!toggle || !drawer) return;

    function openDrawer() {
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      if (backdrop) backdrop.classList.add('show');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      if (backdrop) backdrop.classList.remove('show');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });

    if (close) close.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    // Auto-close drawer when a link inside it is clicked
    drawer.addEventListener('click', e => {
      if (e.target.closest('a')) closeDrawer();
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
    });
  }

  /* ─── Loader ─── */
  function initLoader() {
    // Controlled exclusively by animations.js initLoaderProgress() for synchronized 6s boot
  }

  /* ─── Floating WA FAB ─── */
  function buildFab() {
    const S = window.YNA_SETTINGS;
    if (!S) return;

    const fab = document.createElement('a');
    fab.href = 'https://wa.me/' + S.contacts.whatsappPrimary;
    fab.target = '_blank';
    fab.rel = 'noopener';
    fab.className = 'fab-wa';
    fab.setAttribute('aria-label', 'Chat WhatsApp');
    fab.innerHTML = icon('whatsapp');
    document.body.appendChild(fab);
  }

  /* ─── Mobile Bottom Navigation Bar ─── */
  function buildBottomNav() {
    if ($('.mobile-bottom-nav')) return;

    const S = window.YNA_SETTINGS;
    if (!S) return;

    const currentPage = location.pathname.split('/').pop() || 'index.html';
    const isHome = currentPage === 'index.html' || currentPage === '';
    const isProduk = currentPage === 'produk.html';

    const bNav = document.createElement('nav');
    bNav.className = 'mobile-bottom-nav';
    bNav.setAttribute('aria-label', 'Navigasi Cepat Mobile');

    bNav.innerHTML =
      '<a href="index.html" class="bottom-nav-item' + (isHome ? ' active' : '') + '">' +
        icon('home') +
        '<span>Beranda</span>' +
      '</a>' +
      '<a href="produk.html" class="bottom-nav-item' + (isProduk ? ' active' : '') + '">' +
        icon('shoppingBag') +
        '<span>Produk</span>' +
      '</a>' +
      '<a href="' + (isHome ? '#ekosistem' : 'produk.html#ekosistem') + '" class="bottom-nav-item highlight">' +
        icon('grid') +
        '<span>Ekosistem</span>' +
      '</a>' +
      '<button type="button" class="bottom-nav-item" id="bottomNavMenuBtn" aria-label="Buka Semua Menu">' +
        icon('menu') +
        '<span>Menu</span>' +
      '</button>' +
      '<a href="https://wa.me/' + S.contacts.whatsappPrimary + '?text=Halo%20Admin%20WARHEAD%20SHOP,%20saya%20mau%20order" target="_blank" rel="noopener" class="bottom-nav-item" style="color:var(--success)">' +
        icon('whatsapp') +
        '<span>WhatsApp</span>' +
      '</a>';

    document.body.appendChild(bNav);

    // Bind menu button to toggle mobile drawer
    const menuBtn = $('#bottomNavMenuBtn');
    const toggle = $('#menuToggle');
    if (menuBtn && toggle) {
      menuBtn.addEventListener('click', () => toggle.click());
    }
  }

  /* ─── Mobile Push-Style Community Announcement Popup ─── */
  function initCommunityAnnouncementPopup() {
    // If user already dismissed in this session, don't show again
    if (sessionStorage.getItem('yna_popup_closed')) return;

    const S = window.YNA_SETTINGS;
    const mainGroupLink = (S && S.contacts && (S.contacts.waGroup1 || S.contacts.waGroupMain)) ?
      (S.contacts.waGroup1 || S.contacts.waGroupMain) :
      'https://whatsapp.com/channel/0029VbBojZB7DAWzCz6RGD1k';

    // Create Blurred Backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'announcement-backdrop';
    backdrop.id = 'announcementBackdrop';
    document.body.appendChild(backdrop);

    // Create Notification Card
    const card = document.createElement('div');
    card.className = 'announcement-notification-card';
    card.id = 'announcementNotification';
    card.setAttribute('role', 'alertdialog');
    card.setAttribute('aria-modal', 'true');

    card.innerHTML = 
      '<div class="announcement-top-bar">' +
        '<div class="announcement-app-info">' +
          '<div class="announcement-app-icon">' +
            '<img src="assets/img/logo-utama.png" onerror="this.src=\'assets/img/logo.png\'" alt="WARHEAD SHOP">' +
            '<span class="announcement-online-dot"></span>' +
          '</div>' +
          '<div class="announcement-meta">' +
            '<div class="announcement-app-name">' +
              '<span>WARHEAD SHOP Official</span>' +
              '<span class="announcement-badge">PENGUMUMAN WARHEAD SHOP</span>' +
            '</div>' +
            '<span class="announcement-time">Baru saja</span>' +
          '</div>' +
        '</div>' +
        '<button class="announcement-close-btn" id="announcementCloseIcon" aria-label="Tutup Notifikasi">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="announcement-body">' +
        '<h4 class="announcement-title">Gabung Komunitas WhatsApp Resmi WARHEAD SHOP!</h4>' +
        '<p class="announcement-text">Dapatkan informasi terbaru seputar produk, promo, layanan, update sistem, serta berbagai informasi menarik dari WARHEAD SHOP.</p>' +
      '</div>' +
      '<div class="announcement-actions">' +
        '<a href="' + mainGroupLink + '" target="_blank" rel="noopener" class="btn-join-group" id="announcementJoinBtn">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>' +
          '<span>Gabung Grub Sekarang</span>' +
        '</a>' +
        '<button class="btn-dismiss" id="announcementDismissBtn">Nanti Saja</button>' +
      '</div>';

    document.body.appendChild(card);

    function closePopup() {
      card.classList.remove('active');
      backdrop.classList.remove('active');
      sessionStorage.setItem('yna_popup_closed', 'true');
      setTimeout(() => {
        card.remove();
        backdrop.remove();
      }, 550);
    }

    const closeIcon = card.querySelector('#announcementCloseIcon');
    const dismissBtn = card.querySelector('#announcementDismissBtn');
    const joinBtn = card.querySelector('#announcementJoinBtn');

    if (closeIcon) closeIcon.addEventListener('click', closePopup);
    if (dismissBtn) dismissBtn.addEventListener('click', closePopup);
    if (joinBtn) joinBtn.addEventListener('click', () => {
      setTimeout(closePopup, 350);
    });
    backdrop.addEventListener('click', closePopup);

    // Trigger popup smoothly after loader is dismissed (synchronized with 2.2s boot)
    const isHome = document.querySelector('.is-home-loader') || 
                   window.location.pathname.endsWith('index.html') || 
                   window.location.pathname === '/' || 
                   window.location.pathname.endsWith('/');
    const isFirstTime = !sessionStorage.getItem('yna_boot_visited_pop');
    sessionStorage.setItem('yna_boot_visited_pop', 'true');
    const delay = (isHome && isFirstTime) ? 2800 : 1200;

    setTimeout(() => {
      if (document.body.contains(backdrop) && document.body.contains(card)) {
        backdrop.classList.add('active');
        card.classList.add('active');
      }
    }, delay);
  }

  /* ─── Render Partners Dynamic (Single Source of Truth from settings.js) ─── */
  function renderPartners() {
    const grid = $('#partnerGrid');
    const S = window.YNA_SETTINGS;
    if (!grid || !S || !Array.isArray(S.partners) || S.partners.length === 0) return;

    const colors = [
      { bg: 'rgba(192,38,211,0.2)', text: '#e879f9', border: 'rgba(192,38,211,0.4)' },
      { bg: 'rgba(34,211,238,0.2)', text: '#22d3ee', border: 'rgba(34,211,238,0.4)' },
      { bg: 'rgba(129,140,248,0.2)', text: '#818cf8', border: 'rgba(129,140,248,0.4)' },
      { bg: 'rgba(52,211,153,0.2)', text: '#34d399', border: 'rgba(52,211,153,0.4)' },
      { bg: 'rgba(251,191,36,0.2)', text: '#fbbf24', border: 'rgba(251,191,36,0.4)' }
    ];

    grid.innerHTML = S.partners.map((p, idx) => {
      const initial = p.store.charAt(0).toUpperCase();
      const color = colors[idx % colors.length];
      const rawDigits = p.phone.replace(/\D/g, '');
      const waNumber = rawDigits.startsWith('0') ? '62' + rawDigits.slice(1) : rawDigits;
      const cleanPhone = rawDigits;
      const searchKey = (p.store + ' ' + cleanPhone + ' ' + p.phone).toLowerCase();

      return '<div class="partner-item-row partner-card" data-partner-name="' + searchKey + '">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          '<div style="width:40px;height:40px;border-radius:12px;background:' + color.bg + ';color:' + color.text + ';display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;border:1px solid ' + color.border + ';">' + initial + '</div>' +
          '<div>' +
            '<div style="font-weight:700;color:#fff;font-size:0.95rem;">' + p.store + ' <span style="font-size:0.65rem;background:rgba(16,185,129,0.15);color:#34d399;border:1px solid rgba(16,185,129,0.3);padding:1px 6px;border-radius:var(--radius-full);font-weight:700;">Verified</span></div>' +
            '<div style="font-size:0.8rem;color:var(--muted);margin-top:1px;">' + p.phone + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:6px;align-items:center;">' +
          '<button class="partner-btn-copy" onclick="YNA.copyText(\'' + cleanPhone + '\', \'Nomor ' + p.store + ' tersalin!\')">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Salin' +
          '</button>' +
          '<a href="https://wa.me/' + waNumber + '?text=Halo%20' + encodeURIComponent(p.store) + ',%20saya%20mau%20tanya%20produk%20WARHEAD" target="_blank" rel="noopener" class="partner-btn-chat">' +
            '<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> Chat' +
        '</a>' +
      '</div>' +
    '</div>';
    }).join('');
  }

  /* ─── Render Ecosystem Dynamic (Single Source of Truth from setting.js / settings.js) ─── */
  function renderEcosystem() {
    const list = window.WARHEAD_ECOSYSTEM ||
                 (window.setting && window.setting.ecosystem) ||
                 (window.YNA_SETTINGS && window.YNA_SETTINGS.ecosystem);

    const sections = $$('#ekosistem');
    if (sections.length === 0) return;

    sections.forEach(sec => {
      const grid = sec.querySelector('.grid-ecosystem');
      const toolbar = sec.querySelector('.ecosystem-toolbar');
      if (!grid) return;

      // If dynamic ecosystem data is available, render cards dynamically so edits in setting.js are immediately live!
      if (Array.isArray(list) && list.length > 0) {
        let allCount = list.length;
        let webCount = 0;
        let teleCount = 0;

        grid.innerHTML = list.map((item, idx) => {
          const img = item.gambar || item.image || item.logoImg || 'assets/img/logo-utama.png';
          const title = item.judul || item.title || item.name || '';
          const desc = item.deskripsi || item.description || item.tagline || '';
          const url = item.link || item.url || '#';
          const isTele = (item.kategori === 'telegram' || item.category === 'telegram' || url.includes('t.me'));
          const cat = isTele ? 'telegram' : 'website';
          if (isTele) teleCount++; else webCount++;

          const badge = item.badge || (isTele ? 'BOT TELEGRAM' : 'WEBSITE RESMI');
          const accent = isTele ? '#818cf8' : '#22d3ee';
          const accentGlow = isTele ? 'rgba(129,140,248,0.4)' : 'rgba(34,211,238,0.4)';
          const cleanDomain = item.displayDomain || url.replace(/^https?:\/\//i, '').replace(/\/$/, '');

          const actionBtn = (Array.isArray(item.actions) && item.actions.length)
            ? item.actions.map(action => `<a href="${action.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="width:100%;box-sizing:border-box;justify-content:center;${action.style || 'background:linear-gradient(135deg,#0284c7,#22d3ee);border-color:#22d3ee;'}">${action.label}</a>`).join('')
            : isTele
            ? `<a href="${url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="flex:1;justify-content:center;background:linear-gradient(135deg, #0088cc, #229ED9);border-color:#229ED9;box-shadow:0 4px 14px rgba(0,136,204,0.35);">
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" style="margin-right:6px;"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Buka Bot
              </a>`
            : `<a href="${url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="flex:1;justify-content:center;background:linear-gradient(135deg, #0284c7, #22d3ee);border-color:#22d3ee;box-shadow:0 4px 14px rgba(34,211,238,0.35);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" style="margin-right:6px;"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Kunjungi Web
              </a>`;

          return `<div class="eco-card-3d" data-tilt style="--product-accent:${accent};--product-accent-glow:${accentGlow};" data-cat="${cat}">
            <div class="eco-card-top-row">
              <div class="eco-logo-3d-wrap" style="position:relative;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.04);border-radius:16px;">
                <img src="${img}" alt="${title}" class="${img.includes('warhead-pay-logo') ? 'warhead-pay-logo' : ''}" loading="lazy" decoding="async" width="76" height="76" onerror="this.src='assets/img/logo-utama.png'" style="width:100%;height:100%;object-fit:contain;border-radius:14px;">
              </div>
              <span class="eco-hud-badge" style="border:1px solid ${accentGlow};background:rgba(255,255,255,0.03);">
                <span class="eco-hud-dot" style="background:${accent};box-shadow:0 0 8px ${accent};"></span>
                ${badge}
              </span>
            </div>
            <div class="eco-card-content-3d">
              <h3 class="eco-card-name-3d">${title}</h3>
              <p class="eco-card-tagline-3d">${desc}</p>
              <span class="eco-domain-pill-3d" title="${url}">${cleanDomain}</span>
            </div>
            <div class="eco-actions-3d" style="display:flex;flex-direction:column;gap:10px;margin-top:auto;">
              ${actionBtn}
            </div>
          </div>`;
        }).join('\n');

        if (toolbar) {
          const btnAll = toolbar.querySelector('.eco-tab-btn[data-cat="all"] .eco-tab-count');
          const btnWeb = toolbar.querySelector('.eco-tab-btn[data-cat="website"] .eco-tab-count');
          const btnTele = toolbar.querySelector('.eco-tab-btn[data-cat="telegram"] .eco-tab-count');
          if (btnAll) btnAll.textContent = allCount;
          if (btnWeb) btnWeb.textContent = webCount;
          if (btnTele) btnTele.textContent = teleCount;
        }
      }

      const tabBtns = toolbar ? toolbar.querySelectorAll('.eco-tab-btn') : [];
      const searchInput = toolbar ? toolbar.querySelector('.eco-search-input') : null;
      let cards = grid.querySelectorAll('.eco-card-3d');

      let activeCategory = 'all';
      let searchQuery = '';

      function filterCards() {
        cards = grid.querySelectorAll('.eco-card-3d');
        let visibleCount = 0;
        cards.forEach(card => {
          const cat = card.getAttribute('data-cat') || 'website';
          const matchCat = (activeCategory === 'all' || cat === activeCategory);
          const txt = (card.textContent || '').toLowerCase();
          const matchSearch = (!searchQuery || txt.includes(searchQuery));

          if (matchCat && matchSearch) {
            card.style.display = '';
            visibleCount++;
          } else {
            card.style.display = 'none';
          }
        });

        let emptyMsg = grid.querySelector('.eco-empty-msg');
        if (visibleCount === 0) {
          if (!emptyMsg) {
            emptyMsg = document.createElement('div');
            emptyMsg.className = 'eco-empty-msg';
            emptyMsg.style.cssText = 'grid-column: 1 / -1; text-align:center; padding: 48px 20px; background: rgba(255,255,255,0.02); border-radius: 20px; border: 1px dashed rgba(255,255,255,0.1);';
            grid.appendChild(emptyMsg);
          }
          emptyMsg.innerHTML = '<h4 style="color:#fff;margin-bottom:6px;">Tidak ada hasil ditemukan</h4><p style="color:var(--muted);font-size:0.9rem;">Tidak ada ekosistem yang cocok dengan pencarian.</p>';
          emptyMsg.style.display = '';
        } else if (emptyMsg) {
          emptyMsg.style.display = 'none';
        }
      }

      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          tabBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          activeCategory = btn.getAttribute('data-cat') || 'all';
          filterCards();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchQuery = (e.target.value || '').trim().toLowerCase();
          filterCards();
        });
      }
    });
  }

  /* ─── Expose Global API ─── */
  window.YNA = {
    $, $$,
    titleCase,
    phoneForWa,
    waLink,
    openWa,
    icon,
    showToast,
    copyText,
    renderPartners,
    renderEcosystem,
    ICONS
  };

  /* ─── Init ─── */
  function init() {
    initLoader();
    buildNav();
    buildFooter();
    renderEcosystem();
    renderPartners();
    initStickyHeader();
    initDrawer();
    buildFab();
    buildBottomNav();
    initCommunityAnnouncementPopup();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
