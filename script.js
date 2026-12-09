(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ============================================================
     CONFIG
  ============================================================ */
  const CONFIG = { whatsapp: "213551837779", qrSize: 150 };

  /* ============================================================
     ICONS (Skills & Contact)
  ============================================================ */
  const ICONS = {
    design: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="40" height="40" rx="4" stroke="#d4a574" stroke-width="2" fill="none"/><circle cx="20" cy="20" r="3" fill="#ff6b6b"/><circle cx="30" cy="20" r="3" fill="#4ecdc4"/><circle cx="40" cy="20" r="3" fill="#d4a574"/><path d="M 15 45 L 25 30 L 35 40 L 45 25" stroke="#d4a574" stroke-width="2" fill="none"/></svg>`,
    mobile: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="5" width="24" height="50" rx="4" stroke="#d4a574" stroke-width="2" fill="none"/><line x1="26" y1="12" x2="34" y2="12" stroke="#d4a574" stroke-width="1.5"/><circle cx="30" cy="48" r="2" fill="#d4a574"/><rect x="22" y="18" width="16" height="24" fill="#d4a574" opacity="0.2"/></svg>`,
    performance: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 L 35 25 L 55 30 L 35 35 L 30 55 L 25 35 L 5 30 L 25 25 Z" fill="#d4a574"/><circle cx="30" cy="30" r="5" fill="#0a0a0a"/></svg>`,
    rocket: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 Q 40 20 40 35 L 30 45 L 20 35 Q 20 20 30 5 Z" fill="#d4a574"/><circle cx="30" cy="25" r="4" fill="#0a0a0a"/><path d="M 20 35 L 15 45 L 22 42 M 40 35 L 45 45 L 38 42" fill="#ff6b6b"/><path d="M 25 48 L 30 55 L 35 48" stroke="#4ecdc4" stroke-width="2" fill="none"/></svg>`,
    whatsapp: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="22" stroke="#25D366" stroke-width="2" fill="none"/><path d="M 20 40 Q 18 45 22 44 L 28 42 Q 38 48 45 38 Q 48 30 42 22 Q 35 15 25 20 Q 18 25 20 35 Z" fill="#25D366"/></svg>`,
    email: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="18" width="44" height="28" rx="3" stroke="#d4a574" stroke-width="2" fill="none"/><path d="M 8 20 L 30 35 L 52 20" stroke="#d4a574" stroke-width="2" fill="none"/></svg>`,
    location: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 Q 45 5 45 22 Q 45 35 30 55 Q 15 35 15 22 Q 15 5 30 5 Z" fill="#d4a574"/><circle cx="30" cy="22" r="6" fill="#0a0a0a"/></svg>`,
    clock: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="22" stroke="#d4a574" stroke-width="2" fill="none"/><line x1="30" y1="30" x2="30" y2="15" stroke="#d4a574" stroke-width="2"/><line x1="30" y1="30" x2="40" y2="30" stroke="#d4a574" stroke-width="2"/><circle cx="30" cy="30" r="2" fill="#d4a574"/></svg>`
  };

  /* ============================================================
     DATA: PROJECTS (Real Images)
  ============================================================ */
  const PROJECTS = [
    { 
      img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop", 
      category: "LUXE E-COMMERCE", title: "LAMSA DZ", 
      desc: "Luxury perfume boutique — 6 products, black & gold design, direct WhatsApp order, QR Code.", 
      tech: ["HTML5","CSS3","JS","Mobile-First"], 
      features: ["6 products","WhatsApp Order","QR Code","Luxury Design"], 
      live: "https://khalfaouifarouuk-cmyk.github.io/lamsa-dz-/", 
      code: "https://github.com/khalfaouifarouuk-cmyk/lamsa-dz-" 
    },
    { 
      img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop", 
      category: "COFFEE SHOP", title: "Café Nour", 
      desc: "Artisanal coffee shop — interactive menu with filters, ambiance gallery, customer testimonials.", 
      tech: ["HTML5","CSS3","JS","Tabs"], 
      features: ["Filtered Menu","Gallery","Reviews","Timeline"], 
      live: "https://khalfaouifarouuk-cmyk.github.io/cafe-nour/", 
      code: "https://github.com/khalfaouifarouuk-cmyk/cafe-nour" 
    },
    { 
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop", 
      category: "FAST FOOD", title: "Flame Burger", 
      desc: "Flame-grilled burgers — black & orange design, menu by categories, animated promo bar, gallery.", 
      tech: ["HTML5","CSS3","JS","Animations"], 
      features: ["Menu tabs","Promo bar","Reviews","Gallery"], 
      live: "https://khalfaouifarouuk-cmyk.github.io/flame-burger/", 
      code: "https://github.com/khalfaouifarouuk-cmyk/flame-burger" 
    },
    { 
      img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop", 
      category: "FEMININE E-COMMERCE", title: "Mariposa Parfums", 
      desc: "Zara Dupes boutique — 26 perfumes, 3 categories (Women/Men/Unisex), crossed prices, badges, reviews.", 
      tech: ["HTML5","CSS3","JS","Filters"], 
      features: ["26 products","3 categories","Badges & Promos","Reviews"], 
      live: "https://khalfaouifarouuk-cmyk.github.io/Mariposa-parfums/", 
      code: "https://github.com/khalfaouifarouuk-cmyk/Mariposa-parfums" 
    },
    { 
      img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop", 
      category: "MEN'S SALON", title: "Barber Shop", 
      desc: "Men's hair salon — WhatsApp booking, services, haircut gallery, opening hours.", 
      tech: ["HTML5","CSS3","JS","Booking"], 
      features: ["Booking","Services","Gallery","Hours"], 
      live: "https://khalfaouifarouuk-cmyk.github.io/barber-shop/", 
      code: "https://github.com/khalfaouifarouuk-cmyk/barber-shop" 
    },
    { 
      img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop", 
      category: "WOMEN'S SALON", title: "Beauty Salon", 
      desc: "Women's beauty salon — pink & gold design, bridal packages, booking, gallery.", 
      tech: ["HTML5","CSS3","JS","Booking"], 
      features: ["Bridal packages","Booking","Gallery","Feminine design"], 
      live: "https://khalfaouifarouuk-cmyk.github.io/beauty-salon/", 
      code: "https://github.com/khalfaouifarouuk-cmyk/beauty-salon" 
    }
  ];

  const SKILLS = [
    { icon: ICONS.design,      title: "UI/UX Design",  desc: "Modern and elegant interfaces that convert visitors into customers" },
    { icon: ICONS.mobile,      title: "Mobile-First",  desc: "100% responsive on all screens — phone, tablet, desktop" },
    { icon: ICONS.performance, title: "Performance",   desc: "Fast loading, optimized code, SEO-friendly structure" },
    { icon: ICONS.rocket,      title: "24h Delivery",  desc: "Professional site ready in one day — no delays" }
  ];

  const CONTACTS = [
    { icon: ICONS.whatsapp, label: "WhatsApp",     value: "0551 83 77 79" },
    { icon: ICONS.email,    label: "Email",        value: "contact@farouk.dz" },
    { icon: ICONS.location, label: "Location",     value: "Algeria — Remote Worldwide" },
    { icon: ICONS.clock,    label: "Availability", value: "Mon–Sun: 9am–10pm" }
  ];

  const generateQR = url =>
    `https://api.qrserver.com/v1/create-qr-code/?size=${CONFIG.qrSize}x${CONFIG.qrSize}&data=${encodeURIComponent(url)}`;

  /* ============================================================
     PRELOADER
  ============================================================ */
  (function preloader() {
    const el = $('#preloader'); const fill = $('#preloaderFill'); const count = $('#preloaderCount');
    if (!el || !fill) return;
    let progress = 0, done = false;
    const tick = setInterval(() => {
      if (done) return;
      progress = Math.min(progress + Math.random() * 18, 92);
      fill.style.width = progress + '%';
      if (count) count.textContent = String(Math.floor(progress)).padStart(2, '0');
    }, 120);
    const finish = () => {
      if (done) return;
      done = true; clearInterval(tick);
      fill.style.width = '100%';
      if (count) count.textContent = '100';
      setTimeout(() => { el.classList.add('done'); document.body.classList.add('ready'); }, 450);
    };
    window.addEventListener('load', finish);
    setTimeout(finish, 2600);
  })();

  /* ============================================================
     CUSTOM CURSOR
  ============================================================ */
  (function cursor() {
    if (!isDesktop || prefersReduced) return;
    const dot = $('#cursor'); const ring = $('#cursorRing');
    if (!dot || !ring) return;
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    document.addEventListener('mousedown', () => ring.classList.add('down'));
    document.addEventListener('mouseup',   () => ring.classList.remove('down'));
    document.addEventListener('mouseover', e => {
      if (e.target.closest('a, button, input, textarea, select, .project-card, .skill-card, [data-magnetic]')) ring.classList.add('hover');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a, button, input, textarea, select, .project-card, .skill-card, [data-magnetic]')) ring.classList.remove('hover');
    });
    const loop = () => {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      dot.style.transform  = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  })();

  /* ============================================================
     MAGNETIC
  ============================================================ */
  function initMagnetic() {
    if (!isDesktop || prefersReduced) return;
    $$('[data-magnetic]').forEach(el => {
      if (el.dataset.magneticBound) return;
      el.dataset.magneticBound = '1';
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top  - r.height / 2;
        el.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ============================================================
     PARALLAX ORBS
  ============================================================ */
  (function orbsParallax() {
    if (!isDesktop || prefersReduced) return;
    const orbs = $$('[data-parallax]');
    if (!orbs.length) return;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => {
      tx = (e.clientX / window.innerWidth  - 0.5) * 60;
      ty = (e.clientY / window.innerHeight - 0.5) * 60;
    }, { passive: true });
    const loop = () => {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      orbs.forEach(orb => {
        const f = parseFloat(orb.dataset.parallax) || 1;
        orb.style.transform = `translate3d(${cx * f}px, ${cy * f}px, 0)`;
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  })();

  /* ============================================================
     NAVBAR & SCROLL
  ============================================================ */
  (function navAndScroll() {
    const nav  = $('#navbar'); const root = document.documentElement;
    const onScroll = () => {
      const y = window.scrollY;
      if (nav) nav.classList.toggle('scrolled', y > 50);
      const h = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--scroll', h > 0 ? (y / h).toFixed(4) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const sections = $$('section[id]'); const links = $$('.nav-links a');
    if (!sections.length || !links.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => obs.observe(s));
  })();

  /* ============================================================
     MOBILE MENU
  ============================================================ */
  (function mobileMenu() {
    const burger = $('#hamburger'); const menu = $('#mobileMenu'); const close = $('#closeMenu');
    if (!burger || !menu || !close) return;
    const open = () => { menu.classList.add('active'); menu.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
    const shut = () => { menu.classList.remove('active'); menu.setAttribute('aria-hidden', 'true'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
    burger.addEventListener('click', open);
    close.addEventListener('click', shut);
    $$('a', menu).forEach(a => a.addEventListener('click', shut));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('active')) shut(); });
  })();

  /* ============================================================
     RENDER PROJECTS
  ============================================================ */
  (function renderProjects() {
    const grid = $('#projects-grid');
    if (!grid) return;

    grid.innerHTML = PROJECTS.map((p, i) => `
      <article class="project-card" data-reveal data-tilt style="transition-delay:${Math.min(i*70,420)}ms">
        <div class="project-image">
          <img src="${p.img}" alt="${p.title} - ${p.category}" class="project-img" loading="lazy">
          <div class="project-overlay">
            <a href="${p.live}" class="btn-view" target="_blank" rel="noopener">View Live</a>
          </div>
        </div>
        <div class="project-info">
          <div class="project-category">${p.category}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.desc}</p>
          <div class="project-tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="project-features">${p.features.map(f => `<span>${f}</span>`).join('')}</div>
          <div class="project-links">
            <a href="${p.live}" target="_blank" rel="noopener" class="btn-live">Live Demo</a>
            <a href="${p.code}" target="_blank" rel="noopener" class="btn-code">Source Code</a>
          </div>
          <div class="project-qr">
            <img src="${generateQR(p.live)}" alt="QR Code ${p.title}" loading="lazy" width="80" height="80">
            <div class="project-qr-text">Scan to visit<br><strong>${p.title}</strong></div>
          </div>
        </div>
      </article>
    `).join('');

    if (!isDesktop || prefersReduced) return;

    $$('[data-tilt]').forEach(card => {
      let raf = null, latest = null;
      card.addEventListener('mousemove', e => {
        latest = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          if (!latest) { raf = null; return; }
          const r = card.getBoundingClientRect();
          const x = (latest.clientX - r.left) / r.width  - 0.5;
          const y = (latest.clientY - r.top)  / r.height - 0.5;
          const max = 6;
          card.style.transform =
            `perspective(1200px) rotateX(${(-y*max).toFixed(2)}deg) rotateY(${(x*max).toFixed(2)}deg) translateZ(6px)`;
          raf = null;
        });
      });
      card.addEventListener('mouseleave', () => {
        if (raf) cancelAnimationFrame(raf);
        raf = null; latest = null; card.style.transform = '';
      });
    });
  })();

  /* ============================================================
     RENDER SKILLS
  ============================================================ */
  (function renderSkills() {
    const grid = $('#skills-grid');
    if (!grid) return;
    grid.innerHTML = SKILLS.map((s, i) => `
      <div class="skill-card" data-reveal style="transition-delay:${Math.min(i*70,280)}ms">
        <div class="skill-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    `).join('');
  })();

  /* ============================================================
     RENDER CONTACT
  ============================================================ */
  (function renderContacts() {
    const wrap = $('#contactInfo');
    if (!wrap) return;
    wrap.innerHTML = CONTACTS.map(c => `
      <div class="contact-item">
        <div class="contact-icon-svg">${c.icon}</div>
        <div>
          <strong>${c.label}</strong>
          <span>${c.value}</span>
        </div>
      </div>
    `).join('');
  })();

  /* ============================================================
     REVEAL ON SCROLL
  ============================================================ */
  (function reveal() {
    const items = $$('[data-reveal]');
    if (!items.length) return;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    items.forEach(el => obs.observe(el));
  })();

  /* ============================================================
     COUNTERS
  ============================================================ */
  (function counters() {
    const els = $$('[data-counter]');
    if (!els.length) return;
    const animate = el => {
      const target = parseInt(el.dataset.counter, 10) || 0;
      const suffix = el.dataset.suffix || '';
      const dur = 1600;
      const start = performance.now();
      const frame = now => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (t < 1) requestAnimationFrame(frame);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(frame);
    };
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach(el => { el.textContent = (parseInt(el.dataset.counter, 10) || 0) + (el.dataset.suffix || ''); });
      return;
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animate(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(el => obs.observe(el));
  })();

  /* ============================================================
     CONTACT FORM
  ============================================================ */
  (function contactForm() {
    const form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();
      if (!name || !phone || !message) { form.reportValidity(); return; }
      const text = `Hello Farouk! 👋\n\nName: ${name}\nPhone: ${phone}\n\nProject:\n${message}`;
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Opening WhatsApp…'; btn.disabled = true;
      setTimeout(() => { btn.textContent = original; btn.disabled = false; form.reset(); }, 1600);
    });
  })();

  /* ============================================================
     INIT
  ============================================================ */
  initMagnetic();
  (function year() { const el = $('#year'); if (el) el.textContent = new Date().getFullYear(); })();

})();
