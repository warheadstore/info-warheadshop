/**
 * WARHEAD STORE V3 — Cyber Constellation & Motion Starfield Canvas Engine
 * - Dense network of 180+ glowing cyber dots & digital nodes
 * - Smooth interactive mouse magnetic vortex & constellation mesh
 * - Flowing cyber wave grid lines (Animated motion background)
 * - Click starburst supernova & trailing stardust
 */
(function () {
  'use strict';

  const canvas = document.getElementById('liquidCanvas');
  if (!canvas) return;

  // ═══ MOBILE & TOUCH DEVICE SAFEGUARD ═══
  // Disable heavy canvas engine completely on mobile (<768px / touch)
  // Eliminates 100% of WebKit GPU texture reallocations, memory spikes & Android stutter
  const isMobileDevice = window.innerWidth < 768 || 
                         window.matchMedia('(max-width: 768px)').matches || 
                         (('ontouchstart' in window || navigator.maxTouchPoints > 0) && window.innerWidth < 1024);

  if (isMobileDevice) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let mouse = {
    x: width / 2,
    y: height / 2,
    targetX: width / 2,
    targetY: height / 2,
    radius: 220,
    active: false,
    speed: 0,
    lastX: width / 2,
    lastY: height / 2
  };

  let lastWidth = window.innerWidth;
  let resizeTimer = null;
  function resize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth < 768) {
        canvas.style.display = 'none';
        return;
      }
      canvas.style.display = 'block';
      // Only recalculate if width actually changes (ignoring mobile address bar vertical-only scroll resize)
      if (Math.abs(window.innerWidth - lastWidth) > 30) {
        lastWidth = window.innerWidth;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initDots();
      }
    }, 250);
  }
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener('mousemove', e => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
    const dx = e.clientX - mouse.lastX;
    const dy = e.clientY - mouse.lastY;
    mouse.speed = Math.min(Math.sqrt(dx * dx + dy * dy), 40);
    mouse.lastX = e.clientX;
    mouse.lastY = e.clientY;
    mouse.active = true;

    // Spawn micro stardust on fast cursor movement
    if (mouse.speed > 5 && Math.random() < 0.75) {
      for (let i = 0; i < 2; i++) {
        stardust.push(new Stardust(mouse.x + (Math.random() - 0.5) * 20, mouse.y + (Math.random() - 0.5) * 20));
      }
    }
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  // Click Starburst Shockwave
  let ripples = [];
  let stardust = [];
  window.addEventListener('click', e => {
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 5,
      maxRadius: 240,
      opacity: 0.9,
      speed: 7
    });

    // Spawn starburst particles
    for (let i = 0; i < 18; i++) {
      stardust.push(new Stardust(e.clientX, e.clientY, true));
    }
  });

  /* ─── 1. Glowing Cyber Dots (Titik-Titik Bercahaya) ─── */
  const COLORS = [
    { fill: '#22d3ee', glow: 'rgba(34, 211, 238, 0.6)', line: 'rgba(34, 211, 238, ' },
    { fill: '#e879f9', glow: 'rgba(232, 121, 249, 0.6)', line: 'rgba(192, 38, 211, ' },
    { fill: '#818cf8', glow: 'rgba(129, 140, 248, 0.6)', line: 'rgba(129, 140, 248, ' },
    { fill: '#34d399', glow: 'rgba(52, 211, 153, 0.5)', line: 'rgba(52, 211, 153, ' },
    { fill: '#f472b6', glow: 'rgba(244, 114, 182, 0.5)', line: 'rgba(244, 114, 182, ' }
  ];

  class CyberDot {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : (Math.random() < 0.5 ? -10 : height + 10);
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.baseRadius = Math.random() * 2.5 + 1.2; // 1.2px - 3.7px
      this.radius = this.baseRadius;
      this.palette = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.alpha = Math.random() * 0.6 + 0.35;
      this.pulseSpeed = Math.random() * 0.03 + 0.015;
      this.pulse = Math.random() * Math.PI * 2;
      this.isNode = Math.random() < 0.15; // 15% are larger pulsing digital nodes
      if (this.isNode) {
        this.baseRadius = Math.random() * 2.2 + 3.2;
        this.radius = this.baseRadius;
      }
    }

    update() {
      this.pulse += this.pulseSpeed;
      const pulseFactor = Math.sin(this.pulse) * 0.25;

      // Mouse Gravitational Attraction & Vortex
      if (mouse.active) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius);
          // Attract towards mouse
          this.vx += (dx / dist) * force * 0.45;
          this.vy += (dy / dist) * force * 0.45;

          // Gentle vortex swirl around mouse
          const angle = Math.atan2(dy, dx) + Math.PI / 2;
          this.vx += Math.cos(angle) * force * 0.25;
          this.vy += Math.sin(angle) * force * 0.25;

          this.radius = this.baseRadius * (1 + force * 1.2);
        } else {
          this.radius = this.baseRadius * (1 + pulseFactor);
        }
      } else {
        this.radius = this.baseRadius * (1 + pulseFactor);
      }

      // Ripple force
      ripples.forEach(r => {
        const dx = this.x - r.x;
        const dy = this.y - r.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (Math.abs(dist - r.radius) < 35) {
          const push = (1 - Math.abs(dist - r.radius) / 35) * 8;
          const angle = Math.atan2(dy, dx);
          this.vx += Math.cos(angle) * push;
          this.vy += Math.sin(angle) * push;
        }
      });

      this.x += this.vx;
      this.y += this.vy;

      // Friction & damping
      this.vx *= 0.965;
      this.vy *= 0.965;

      // Wrap around edges
      if (this.x < -20) this.x = width + 20;
      if (this.x > width + 20) this.x = -20;
      if (this.y < -20) this.y = height + 20;
      if (this.y > height + 20) this.y = -20;
    }

    draw() {
      const isMobile = width < 768;
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.palette.fill;
      if (!isMobile) {
        ctx.shadowColor = this.palette.glow;
        ctx.shadowBlur = this.isNode ? 14 : 8;
      }
      ctx.globalAlpha = this.alpha;
      ctx.fill();

      // Pulsing radar ring on special nodes
      if (this.isNode) {
        ctx.beginPath();
        const ringRadius = this.radius * (1.8 + Math.sin(this.pulse) * 0.6);
        ctx.arc(this.x, this.y, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = this.palette.fill;
        ctx.lineWidth = 0.8;
        ctx.globalAlpha = Math.max(0.1, 0.4 - Math.sin(this.pulse) * 0.2);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  /* ─── 2. Micro Stardust Sparkles ─── */
  class Stardust {
    constructor(x, y, burst = false) {
      this.x = x;
      this.y = y;
      const speed = burst ? Math.random() * 6 + 2 : Math.random() * 2.5 + 0.8;
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - (burst ? 1 : 1.2);
      this.size = Math.random() * 3.5 + 1.2;
      this.life = 1.0;
      this.decay = Math.random() * 0.025 + 0.015;
      this.color = Math.random() > 0.5 ? '#22d3ee' : '#e879f9';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy -= 0.02;
      this.life -= this.decay;
    }

    draw() {
      if (this.life <= 0) return;
      const isMobile = width < 768;
      ctx.save();
      ctx.globalAlpha = Math.max(this.life, 0) * 0.9;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      if (!isMobile) {
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
      }
      ctx.fill();
      ctx.restore();
    }
  }

  let dots = [];
  function initDots() {
    // Ultra-optimized particle count: 18 on mobile, 48 on desktop
    const count = window.innerWidth < 768 ? 18 : 48;
    dots = Array.from({ length: count }, () => new CyberDot());
  }
  initDots();

  /* ─── 3. Flowing Cyber Energy Wave Background ─── */
  let waveTime = 0;
  function drawMotionWaves() {
    waveTime += 0.012;
    ctx.save();
    ctx.lineWidth = 1;

    const waveLines = [
      { yRatio: 0.35, amp: 22, freq: 0.002, color: 'rgba(192, 38, 211, 0.06)' },
      { yRatio: 0.65, amp: 26, freq: 0.0025, color: 'rgba(34, 211, 238, 0.06)' }
    ];

    waveLines.forEach(w => {
      ctx.beginPath();
      const baseY = height * w.yRatio;
      for (let x = 0; x <= width; x += 30) {
        const y = baseY + Math.sin(x * w.freq + waveTime) * w.amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = w.color;
      ctx.stroke();
    });

    ctx.restore();
  }

  /* ─── Real-Time Animation Loop (60-120 FPS Optimized) ─── */
  let isTabVisible = true;
  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
  });

  function animate() {
    if (!isTabVisible || window.innerWidth < 768) {
      requestAnimationFrame(animate);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Smooth mouse lerp
    mouse.x += (mouse.targetX - mouse.x) * 0.12;
    mouse.y += (mouse.targetY - mouse.y) * 0.12;

    // 1. Draw flowing animated motion waves
    if (!prefersReducedMotion) {
      drawMotionWaves();
    }

    // 2. Draw Constellation Network Mesh
    const MAX_DIST = window.innerWidth < 768 ? 85 : 120;
    const MAX_DIST_SQ = MAX_DIST * MAX_DIST;

    for (let i = 0; i < dots.length; i++) {
      const dotA = dots[i];
      for (let j = i + 1; j < dots.length; j++) {
        const dotB = dots[j];
        const dx = dotA.x - dotB.x;
        const dy = dotA.y - dotB.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < MAX_DIST_SQ) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / MAX_DIST) * 0.2;
          ctx.beginPath();
          ctx.moveTo(dotA.x, dotA.y);
          ctx.lineTo(dotB.x, dotB.y);
          ctx.strokeStyle = dotA.palette.line + alpha + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    // Connect dots to mouse pointer
    if (mouse.active) {
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = mouse.x - d.x;
        const dy = mouse.y - d.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < 22500) { // 150px squared
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / 150) * 0.4;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = 'rgba(34, 211, 238, ' + alpha + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // 3. Update & Draw Cyber Dots
    dots.forEach(d => {
      d.update();
      d.draw();
    });

    // 4. Update & Draw Stardust
    if (stardust.length > 0) {
      stardust = stardust.filter(s => s.life > 0);
      stardust.forEach(s => {
        s.update();
        s.draw();
      });
    }

    // 5. Update & Draw Shockwave Ripples
    if (ripples.length > 0) {
      ripples = ripples.filter(r => r.opacity > 0);
      ripples.forEach(r => {
        r.radius += r.speed;
        r.opacity -= 0.025;
        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(34, 211, 238, ' + Math.max(r.opacity, 0) + ')';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      });
    }

    requestAnimationFrame(animate);
  }

  animate();
})();
