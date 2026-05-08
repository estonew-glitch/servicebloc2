/* ServiceBloc — interactive scripts */

/* ---------- Mega menu ---------- */
(function megaMenu() {
  const items = document.querySelectorAll('.nav-item.has-mega');
  const megas = document.querySelectorAll('.mega');
  let openKey = null;
  let closeTimer;

  function openMega(key) {
    clearTimeout(closeTimer);
    if (openKey && openKey !== key) {
      document.getElementById('mega-' + openKey)?.classList.remove('show');
      document.querySelector(`.nav-item[data-mega="${openKey}"]`)?.classList.remove('open');
    }
    document.getElementById('mega-' + key)?.classList.add('show');
    document.querySelector(`.nav-item[data-mega="${key}"]`)?.classList.add('open');
    openKey = key;
  }
  function closeMega() {
    closeTimer = setTimeout(() => {
      megas.forEach(m => m.classList.remove('show'));
      items.forEach(i => i.classList.remove('open'));
      openKey = null;
    }, 140);
  }

  items.forEach(item => {
    const key = item.dataset.mega;
    item.addEventListener('mouseenter', () => openMega(key));
    item.addEventListener('mouseleave', closeMega);
    item.addEventListener('focusin', () => openMega(key));
    item.addEventListener('click', e => {
      if (window.innerWidth < 1100) {
        e.preventDefault();
        if (openKey === key) closeMega(); else openMega(key);
      }
    });
  });
  megas.forEach(m => {
    m.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    m.addEventListener('mouseleave', closeMega);
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMega(); });
})();

/* ---------- Guarantees tabs ---------- */
(function guarantees() {
  const tabs = document.querySelectorAll('.g-tab');
  const panels = document.querySelectorAll('.g-panel');
  let auto;
  let idx = 0;

  function activate(i) {
    idx = i;
    tabs.forEach((t, n) => t.classList.toggle('active', n === i));
    panels.forEach(p => p.classList.toggle('active', p.dataset.g === tabs[i].dataset.g));
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      activate(i);
      restartAuto();
    });
    t.addEventListener('mouseenter', () => clearInterval(auto));
    t.addEventListener('mouseleave', restartAuto);
  });

  function restartAuto() {
    clearInterval(auto);
    auto = setInterval(() => activate((idx + 1) % tabs.length), 6500);
  }
  restartAuto();
})();

/* ---------- Pricing billing toggle ---------- */
(function pricingToggle() {
  const opts = document.querySelectorAll('.bt-opt');
  const amts = document.querySelectorAll('.amt');

  opts.forEach(o => {
    o.addEventListener('click', () => {
      opts.forEach(x => x.classList.remove('active'));
      o.classList.add('active');
      const mode = o.dataset.billing;
      amts.forEach(el => {
        const target = mode === 'annual' ? el.dataset.annual : el.dataset.monthly;
        animateNumber(el, parseInt(el.textContent.replace(/,/g, ''), 10), parseInt(target, 10), 500);
      });
    });
  });

  function animateNumber(el, from, to, dur) {
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(from + (to - from) * eased);
      el.textContent = val.toLocaleString();
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();

/* ---------- Compare-table dropdown ---------- */
(function compareToggle() {
  const wrap = document.querySelector('.compare-wrap');
  const btn = document.getElementById('compareToggle');
  if (!wrap || !btn) return;
  btn.addEventListener('click', () => wrap.classList.toggle('open'));
})();

/* ---------- Mobile hamburger (simple) ---------- */
(function mobileNav() {
  const ham = document.getElementById('hamburger');
  if (!ham) return;
  ham.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    const open = links.style.display === 'flex';
    links.style.display = open ? '' : 'flex';
    if (!open) {
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.right = '0';
      links.style.background = 'rgba(7,9,15,.98)';
      links.style.borderBottom = '1px solid rgba(255,255,255,.08)';
      links.style.flexDirection = 'column';
      links.style.padding = '12px';
    }
  });
})();

/* ---------- Reveal-on-scroll (subtle) ---------- */
(function reveal() {
  const els = document.querySelectorAll('.t-card, .ind-card, .price-card, .stat-card, .g-tab');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = e.target.style.transform.replace(/translateY\([^)]+\)/, 'translateY(0)') || 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = `opacity .55s ${0.04 * (i % 8)}s ease, transform .6s ${0.04 * (i % 8)}s cubic-bezier(.22,.61,.36,1)`;
    io.observe(el);
  });
})();
