/* EZ Cleanouts — interactive scripts */

/* ---------- Mobile nav ---------- */
(function mobileNav() {
  const ham = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!ham || !links) return;
  ham.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    links.style.display = open ? 'flex' : '';
    if (open) {
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.right = '0';
      links.style.background = '#fff';
      links.style.borderBottom = '1px solid rgba(15,42,36,.09)';
      links.style.flexDirection = 'column';
      links.style.padding = '12px';
    }
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      links.style.display = '';
    });
  });
})();

/* ---------- FAQ accordion ---------- */
(function faq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    q.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
})();

/* ---------- Quote form ---------- */
(function quoteForm() {
  const form = document.getElementById('quoteForm');
  const note = document.getElementById('formNote');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.textContent = "Thanks! We'll reach out shortly to confirm your free quote.";
    form.reset();
  });
})();

/* ---------- Reveal-on-scroll ---------- */
(function reveal() {
  const els = document.querySelectorAll('.svc-card, .how-step, .rev-card, .hero-card');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = `opacity .5s ${0.04 * (i % 8)}s ease, transform .55s ${0.04 * (i % 8)}s cubic-bezier(.22,.61,.36,1)`;
    io.observe(el);
  });
})();
