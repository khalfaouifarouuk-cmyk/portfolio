const CONFIG = { whatsapp: "213551837779", qrSize: 150 };

const SITES = {
  lamsa: "https://khalfaouifarouuk-cmyk.github.io/lamsa-dz-/",
  cafe: "https://khalfaouifarouuk-cmyk.github.io/cafe-nour/",
  burger: "https://khalfaouifarouuk-cmyk.github.io/flame-burger/",
  mariposa: "https://khalfaouifarouuk-cmyk.github.io/Mariposa-parfums/",
  barber: "https://khalfaouifarouuk-cmyk.github.io/barber-shop/",
  beauty: "https://khalfaouifarouuk-cmyk.github.io/beauty-salon/"
};

function screenshot(url) {
  return `https://image.thum.io/get/width/600/crop/400/noanimate/${url}`;
}

const PROJECTS = [
  { img: screenshot(SITES.lamsa), category: "LUXE E-COMMERCE", title: "LAMSA DZ", desc: "Luxury perfume boutique — 6 products, black & gold design, direct WhatsApp order, QR Code.", tech: ["HTML5", "CSS3", "JS", "Mobile-First"], features: ["6 products", "WhatsApp Order", "QR Code", "Luxury Design"], live: SITES.lamsa, code: "https://github.com/khalfaouifarouuk-cmyk/lamsa-dz-" },
  { img: screenshot(SITES.cafe), category: "COFFEE SHOP", title: "Café Nour", desc: "Artisanal coffee shop — interactive menu with filters, ambiance gallery, customer testimonials.", tech: ["HTML5", "CSS3", "JS", "Tabs"], features: ["Filtered Menu", "Gallery", "Reviews", "Timeline"], live: SITES.cafe, code: "https://github.com/khalfaouifarouuk-cmyk/cafe-nour" },
  { img: screenshot(SITES.burger), category: "FAST FOOD", title: "Flame Burger", desc: "Flame-grilled burgers — black & orange design, menu by categories, animated promo bar, gallery.", tech: ["HTML5", "CSS3", "JS", "Animations"], features: ["Menu tabs", "Promo bar", "Reviews", "Gallery"], live: SITES.burger, code: "https://github.com/khalfaouifarouuk-cmyk/flame-burger" },
  { img: screenshot(SITES.mariposa), category: "FEMININE E-COMMERCE", title: "Mariposa Parfums", desc: "Zara Dupes boutique — 26 perfumes, 3 categories (Women/Men/Unisex), crossed prices, badges, reviews.", tech: ["HTML5", "CSS3", "JS", "Filters"], features: ["26 products", "3 categories", "Badges & Promos", "Reviews"], live: SITES.mariposa, code: "https://github.com/khalfaouifarouuk-cmyk/Mariposa-parfums" },
  { img: screenshot(SITES.barber), category: "MEN'S SALON", title: "Barber Shop", desc: "Men's hair salon — WhatsApp booking, services, haircut gallery, opening hours.", tech: ["HTML5", "CSS3", "JS", "Booking"], features: ["Booking", "Services", "Gallery", "Hours"], live: SITES.barber, code: "https://github.com/khalfaouifarouuk-cmyk/barber-shop" },
  { img: screenshot(SITES.beauty), category: "WOMEN'S SALON", title: "Beauty Salon", desc: "Women's beauty salon — pink & gold design, bridal packages, booking, gallery.", tech: ["HTML5", "CSS3", "JS", "Booking"], features: ["Bridal packages", "Booking", "Gallery", "Feminine design"], live: SITES.beauty, code: "https://github.com/khalfaouifarouuk-cmyk/beauty-salon" }
];

const SKILLS_ICONS = {
  design: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="40" height="40" rx="4" stroke="#d4a574" stroke-width="2"/><circle cx="20" cy="20" r="3" fill="#ff6b6b"/><circle cx="30" cy="20" r="3" fill="#4ecdc4"/><circle cx="40" cy="20" r="3" fill="#d4a574"/><path d="M 15 45 L 25 30 L 35 40 L 45 25" stroke="#d4a574" stroke-width="2" fill="none"/></svg>`,
  mobile: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="5" width="24" height="50" rx="4" stroke="#d4a574" stroke-width="2"/><line x1="26" y1="12" x2="34" y2="12" stroke="#d4a574" stroke-width="1.5"/><circle cx="30" cy="48" r="2" fill="#d4a574"/><rect x="22" y="18" width="16" height="24" fill="#d4a574" opacity="0.2"/></svg>`,
  performance: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 L 35 25 L 55 30 L 35 35 L 30 55 L 25 35 L 5 30 L 25 25 Z" fill="#d4a574"/><circle cx="30" cy="30" r="5" fill="#0a0a0a"/></svg>`,
  rocket: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 Q 40 20 40 35 L 30 45 L 20 35 Q 20 20 30 5 Z" fill="#d4a574"/><circle cx="30" cy="25" r="4" fill="#0a0a0a"/><path d="M 20 35 L 15 45 L 22 42 M 40 35 L 45 45 L 38 42" fill="#ff6b6b"/><path d="M 25 48 L 30 55 L 35 48" stroke="#4ecdc4" stroke-width="2" fill="none"/></svg>`
};

const CONTACT_ICONS = {
  whatsapp: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="22" stroke="#25D366" stroke-width="2"/><path d="M 20 40 Q 18 45 22 44 L 28 42 Q 38 48 45 38 Q 48 30 42 22 Q 35 15 25 20 Q 18 25 20 35 Z" fill="#25D366"/></svg>`,
  email: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="18" width="44" height="28" rx="3" stroke="#d4a574" stroke-width="2"/><path d="M 8 20 L 30 35 L 52 20" stroke="#d4a574" stroke-width="2" fill="none"/></svg>`,
  location: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 Q 45 5 45 22 Q 45 35 30 55 Q 15 35 15 22 Q 15 5 30 5 Z" fill="#d4a574"/><circle cx="30" cy="22" r="6" fill="#0a0a0a"/></svg>`,
  clock: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="22" stroke="#d4a574" stroke-width="2"/><line x1="30" y1="30" x2="30" y2="15" stroke="#d4a574" stroke-width="2"/><line x1="30" y1="30" x2="40" y2="30" stroke="#d4a574" stroke-width="2"/><circle cx="30" cy="30" r="2" fill="#d4a574"/></svg>`
};

const SKILLS = [
  { icon: SKILLS_ICONS.design, title: "UI/UX Design", desc: "Modern and elegant interfaces that convert visitors into customers" },
  { icon: SKILLS_ICONS.mobile, title: "Mobile-First", desc: "100% responsive on all screens — phone, tablet, desktop" },
  { icon: SKILLS_ICONS.performance, title: "Performance", desc: "Fast loading, optimized code, SEO-friendly structure" },
  { icon: SKILLS_ICONS.rocket, title: "24h Delivery", desc: "Professional site ready in one day — no delays" }
];

function generateQR(url) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${CONFIG.qrSize}x${CONFIG.qrSize}&data=${encodeURIComponent(url)}`;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(p => `
    <div class="project-card">
      <div class="project-image">
        <img src="${p.img}" alt="${p.title}" class="project-screenshot" loading="lazy">
        <div class="project-overlay"><a href="${p.live}" target="_blank" class="btn-view">View Live</a></div>
      </div>
      <div class="project-info">
        <div class="project-category">${p.category}</div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="project-features">${p.features.map(f => `<span>${f}</span>`).join('')}</div>
        <div class="project-links">
          <a href="${p.live}" target="_blank" class="btn-live">Live Demo</a>
          <a href="${p.code}" target="_blank" class="btn-code">Source Code</a>
        </div>
        <div class="project-qr">
          <img src="${generateQR(p.live)}" alt="QR Code" loading="lazy">
          <div class="project-qr-text">Scan to visit<br><strong>${p.title}</strong></div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  grid.innerHTML = SKILLS.map(s => `
    <div class="skill-card">
      <div class="skill-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join('');
}

function renderContactIcons() {
  const items = document.querySelectorAll('.contact-item');
  const icons = [CONTACT_ICONS.whatsapp, CONTACT_ICONS.email, CONTACT_ICONS.location, CONTACT_ICONS.clock];
  items.forEach((item, i) => {
    if (icons[i]) {
      const iconDiv = document.createElement('div');
      iconDiv.className = 'contact-icon-svg';
      iconDiv.innerHTML = icons[i];
      item.insertBefore(iconDiv, item.firstChild);
    }
  });
}

function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));
}

function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenu = document.getElementById('closeMenu');
  if (!hamburger || !mobileMenu || !closeMenu) return;
  hamburger.addEventListener('click', () => mobileMenu.classList.add('active'));
  closeMenu.addEventListener('click', () => mobileMenu.classList.remove('active'));
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mobileMenu.classList.remove('active')));
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;
    const message = document.getElementById('contactMessage').value;
    const msg = `Hello Farouk!\n\nName: ${name}\nPhone: ${phone}\nProject: ${message}`;
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    form.reset();
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.project-card, .skill-card').forEach(el => {
    el.style.opacity = '0'; el.style.transform = 'translateY(30px)'; el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderSkills();
  renderContactIcons();
  handleNavbarScroll();
  initMobileMenu();
  initContactForm();
  initSmoothScroll();
  initScrollAnimations();
});
