/* ============================================
   JARED'S MOTORSPORTS — main.js
   ============================================ */

// ─── Cursor ───────────────────────────────────
(function initCursor() {
  const cursor = document.querySelector('.cursor');
  const ring   = document.querySelector('.cursor-ring');
  if (!cursor || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animateCursor() {
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, .car-card, .category-item, .viewer-thumb, .angle-btn').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hovered'); ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hovered'); ring.classList.remove('hovered'); });
  });
})();

// ─── Page Loader ──────────────────────────────
(function initLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 2200);
  });
})();

// ─── Navigation scroll ────────────────────────
(function initNav() {
  const nav = document.querySelector('.nav, .back-nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 80);
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ─── Scroll reveal ────────────────────────────
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ─── Hero Scroll Indicator ────────────────────
(function heroScroll() {
  const indicator = document.querySelector('.hero-scroll');
  if (!indicator) return;
  window.addEventListener('scroll', () => {
    indicator.style.opacity = window.scrollY > 200 ? '0' : '1';
  }, { passive: true });
})();

// ─── Counter Animation ────────────────────────
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = (Number.isInteger(target) ? Math.round(target * ease) : (target * ease).toFixed(1)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => io.observe(c));
})();

// ─── Parallax on hero ─────────────────────────
(function initParallax() {
  const heroVideo = document.querySelector('.hero-video-wrap video, .hero-video-wrap img');
  if (!heroVideo) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroVideo.style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
})();

// ─── Car Viewer (detail pages) ────────────────
window.initViewer = function() {
  const mainImg  = document.getElementById('viewerMain');
  const thumbs   = document.querySelectorAll('.viewer-thumb');
  const angleBtns = document.querySelectorAll('.angle-btn');
  if (!mainImg) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      mainImg.style.opacity = '0';
      setTimeout(() => {
        mainImg.src = thumb.dataset.full || thumb.src;
        mainImg.style.opacity = '1';
      }, 300);
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  angleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const angle = btn.dataset.angle;
      const target = document.querySelector(`.viewer-thumb[data-angle="${angle}"]`);
      if (target) target.click();
      angleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
};

// ─── Smooth link transitions (CORREGIDO) ──────────────────
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('transitionOverlay');
  
  // 1. Desvanecer la pantalla negra inmediatamente al cargar la página
  if (overlay) {
    // Un pequeño delay para que se aprecie el efecto smooth de entrada
    setTimeout(() => {
      overlay.style.opacity = '0';
      overlay.style.pointerEvents = 'none';
    }, 100);
  }

  // 2. Manejar los clics en los enlaces para que vuelva a ponerse negro al salir
  const links = document.querySelectorAll('a[href$=".html"]');
  links.forEach(link => {
    link.addEventListener('click', e => {
      if (link.hostname !== window.location.hostname) return;
      e.preventDefault();
      if (overlay) {
        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'all';
        setTimeout(() => window.location.href = link.href, 450);
      } else {
        window.location.href = link.href;
      }
    });
  });
});

// ─── WhatsApp & Instagram helpers ─────────────
window.JM = {
  whatsapp: function(carName, price) {
    const msg = encodeURIComponent(
      `Hola Jared's Motorsports! 👋\n\nEstoy interesado/a en obtener más información y cotización sobre:\n\n🚗 *${carName}*\nPrecio base: ${price}\n\nPor favor, ¿podrían contactarme?`
    );
    const phone = '529222123811'; // ← REEMPLAZAR con número real
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  },
  instagram: function() {
    window.open('https://www.instagram.com/Jaredsmotorsports/', '_blank'); // ← REEMPLAZAR con perfil real
  },
  cotizar: function(carName, price) {
    const modal = document.getElementById('cotizacionModal');
    if (modal) {
      document.getElementById('modal-car-name').textContent = carName;
      document.getElementById('modal-car-price').textContent = price;
      modal.classList.add('open');
    }
  },
  closeModal: function() {
    const modal = document.getElementById('cotizacionModal');
    if (modal) modal.classList.remove('open');
  }
};

// Close modal on backdrop click
document.addEventListener('click', e => {
  if (e.target.id === 'cotizacionModal') JM.closeModal();
});
