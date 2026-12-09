const CONFIG = { whatsapp: "213551837779", qrSize: 150 };

const ICONS = {
  perfume: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="38" y="15" width="24" height="12" rx="2" fill="#d4af37"/><rect x="42" y="8" width="16" height="8" rx="1" fill="#8b6914"/><rect x="30" y="27" width="40" height="55" rx="6" fill="#1a1a2e" stroke="#d4af37" stroke-width="2"/><rect x="35" y="35" width="30" height="20" rx="2" fill="#d4af37" opacity="0.2"/><text x="50" y="48" font-family="serif" font-size="8" fill="#d4af37" text-anchor="middle">LUXE</text><circle cx="50" cy="65" r="8" fill="none" stroke="#d4af37" stroke-width="1.5"/></svg>`,
  coffee: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="85" rx="30" ry="5" fill="#3e2723" opacity="0.3"/><path d="M 25 40 Q 25 80 50 80 Q 75 80 75 40 Z" fill="#8b6f47"/><ellipse cx="50" cy="40" rx="25" ry="8" fill="#5d4037"/><ellipse cx="50" cy="38" rx="20" ry="6" fill="#d4a574"/><path d="M 75 50 Q 90 50 90 62 Q 90 75 75 75" fill="none" stroke="#8b6f47" stroke-width="4"/><path d="M 42 28 Q 45 20 48 28 M 52 28 Q 55 20 58 28" stroke="#d4a574" stroke-width="2" opacity="0.6" fill="none"/></svg>`,
  burger: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M 20 40 Q 20 20 50 20 Q 80 20 80 40 Z" fill="#f4a460"/><rect x="20" y="40" width="60" height="6" rx="2" fill="#8b4513"/><rect x="20" y="46" width="60" height="5" rx="2" fill="#ff6347"/><rect x="20" y="51" width="60" height="6" rx="2" fill="#228b22"/><rect x="20" y="57" width="60" height="8" rx="2" fill="#654321"/><path d="M 20 65 Q 20 80 50 80 Q 80 80 80 65 Z" fill="#f4a460"/><circle cx="35" cy="30" r="2" fill="#fff8dc"/><circle cx="50" cy="28" r="2" fill="#fff8dc"/><circle cx="65" cy="30" r="2" fill="#fff8dc"/></svg>`,
  butterfly: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="35" cy="45" rx="18" ry="22" fill="#ff69b4" opacity="0.8" transform="rotate(-20 35 45)"/><ellipse cx="65" cy="45" rx="18" ry="22" fill="#d4a574" opacity="0.8" transform="rotate(20 65 45)"/><ellipse cx="35" cy="65" rx="13" ry="18" fill="#ff69b4" opacity="0.6" transform="rotate(-30 35 65)"/><ellipse cx="65" cy="65" rx="13" ry="18" fill="#d4a574" opacity="0.6" transform="rotate(30 65 65)"/><ellipse cx="50" cy="55" rx="3" ry="22" fill="#2d1b2e"/><circle cx="50" cy="33" r="4" fill="#2d1b2e"/><path d="M 48 30 Q 45 22 42 18 M 52 30 Q 55 22 58 18" stroke="#2d1b2e" stroke-width="1.5" fill="none"/></svg>`,
  razor: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="35" y="25" width="30" height="50" rx="4" fill="#c0c0c0"/><rect x="40" y="30" width="20" height="18" rx="2" fill="#424242"/><line x1="43" y1="35" x2="57" y2="35" stroke="#c0c0c0" stroke-width="1"/><line x1="43" y1="40" x2="57" y2="40" stroke="#c0c0c0" stroke-width="1"/><line x1="43" y1="45" x2="57" y2="45" stroke="#c0c0c0" stroke-width="1"/><rect x="42" y="55" width="16" height="18" rx="2" fill="#212121"/><path d="M 25 20 L 30 25 L 25 30 M 75 20 L 70 25 L 75 30" stroke="#c0c0c0" stroke-width="2" fill="none"/></svg>`,
  brush: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="45" y="20" width="10" height="45" rx="3" fill="#f8bbd0"/><ellipse cx="50" cy="20" rx="13" ry="7" fill="#f48fb1"/><path d="M 37 20 Q 50 5 63 20" fill="#f48fb1" opacity="0.8"/><rect x="42" y="65" width="16" height="25" rx="2" fill="#e1bee7"/><circle cx="50" cy="78" r="6" fill="none" stroke="#ce93d8" stroke-width="2"/><circle cx="30" cy="35" r="3" fill="#f8bbd0" opacity="0.6"/><circle cx="70" cy="45" r="2" fill="#f8bbd0" opacity="0.6"/></svg>`,
  design: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="40" height="40" rx="4" stroke="#d4a574" stroke-width="2"/><circle cx="20" cy="20" r="3" fill="#ff6b6b"/><circle cx="30" cy="20" r="3" fill="#4ecdc4"/><circle cx="40" cy="20" r="3" fill="#d4a574"/><path d="M 15 45 L 25 30 L 35 40 L 45 25" stroke="#d4a574" stroke-width="2" fill="none"/></svg>`,
  mobile: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="5" width="24" height="50" rx="4" stroke="#d4a574" stroke-width="2"/><line x1="26" y1="12" x2="34" y2="12" stroke="#d4a574" stroke-width="1.5"/><circle cx="30" cy="48" r="2" fill="#d4a574"/><rect x="22" y="18" width="16" height="24" fill="#d4a574" opacity="0.2"/></svg>`,
  performance: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 L 35 25 L 55 30 L 35 35 L 30 55 L 25 35 L 5 30 L 25 25 Z" fill="#d4a574"/><circle cx="30" cy="30" r="5" fill="#0a0a0a"/></svg>`,
  rocket: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 Q 40 20 40 35 L 30 45 L 20 35 Q 20 20 30 5 Z" fill="#d4a574"/><circle cx="30" cy="25" r="4" fill="#0a0a0a"/><path d="M 20 35 L 15 45 L 22 42 M 40 35 L 45 45 L 38 42" fill="#ff6b6b"/><path d="M 25 48 L 30 55 L 35 48" stroke="#4ecdc4" stroke-width="2" fill="none"/></svg>`,
  whatsapp: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="22" stroke="#25D366" stroke-width="2"/><path d="M 20 40 Q 18 45 22 44 L 28 42 Q 38 48 45 38 Q 48 30 42 22 Q 35 15 25 20 Q 18 25 20 35 Z" fill="#25D366"/></svg>`,
  email: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="18" width="44" height="28" rx="3" stroke="#d4a574" stroke-width="2"/><path d="M 8 20 L 30 35 L 52 20" stroke="#d4a574" stroke-width="2" fill="none"/></svg>`,
  location: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M 30 5 Q 45 5 45 22 Q 45 35 30 55 Q 15 35 15 22 Q 15 5 30 5 Z" fill="#d4a574"/><circle cx="30" cy="22" r="6" fill="#0a0a0a"/></svg>`,
  clock: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="22" stroke="#d4a574" stroke-width="2"/><line x1="30" y1="30" x2="30" y2="15" stroke="#d4a574" stroke-width="2"/><line x1="30" y1="30" x2="40" y2="30" stroke="#d4a574" stroke-width="2"/><circle cx="30" cy="30" r="2" fill="#d4a574"/></svg>`
};

const PROJECTS = [
  { icon: ICONS.perfume, gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", category: "LUXE E-COMMERCE", title: "LAMSA DZ", desc: "Luxury perfume boutique — 6 products, black & gold design, direct WhatsApp order, QR Code.", tech: ["HTML5", "CSS3", "JS", "Mobile-First"], features: ["6 products", "WhatsApp Order", "QR Code", "Luxury Design"], live: "https://khalfaouifarouuk-cmyk.github.io/lamsa-dz-/", code: "https://github.com/khalfaouifarouuk-cmyk/lamsa-dz-" },
  { icon: ICONS.coffee, gradient: "linear-gradient(135deg, #3e2723 0%, #5d4037 50%, #8d6e63 100%)", category: "COFFEE SHOP", title: "Café Nour", desc: "Artisanal coffee shop — interactive menu with filters, ambiance gallery, customer testimonials.", tech: ["HTML5", "CSS3", "JS", "Tabs"], features: ["Filtered Menu", "Gallery", "Reviews", "Timeline"], live: "https://khalfaouifarouuk-cmyk.github.io/cafe-nour/", code: "https://github.com/khalfaouifarouuk-cmyk/cafe-nour" },
  { icon: ICONS.burger, gradient: "linear-gradient(135deg, #1a0000 0%, #b71c1c 50%, #ff6f00 100%)", category: "FAST FOOD", title: "Flame Burger", desc: "Flame-grilled burgers — black & orange design, menu by categories, animated promo bar, gallery.", tech: ["HTML5", "CSS3", "JS", "Animations"], features: ["Menu tabs", "Promo bar", "Reviews", "Gallery"], live: "https://khalfaouifarouuk-cmyk.github.io/flame-burger/", code: "https://github.com/khalfaouifarouuk-cmyk/flame-burger" },
  { icon: ICONS.butterfly, gradient: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #d4a574 100%)", category: "FEMININE E-COMMERCE", title: "Mariposa Parfums", desc: "Zara Dupes boutique — 26 perfumes, 3 categories (Women/Men/Unisex), crossed prices, badges, reviews.", tech: ["HTML5", "CSS3", "JS", "Filters"], features: ["26 products", "3 categories", "Badges & Promos", "Reviews"], live: "https://khalfaouifarouuk-cmyk.github.io/Mariposa-parfums/", code: "https://github.com/khalfaouifarouuk-cmyk/Mariposa-parfums" },
  { icon: ICONS.razor, gradient: "linear-gradient(135deg, #212121 0%, #424242 50%, #757575 100%)", category: "MEN'S SALON", title: "Barber Shop", desc: "Men's hair salon — WhatsApp booking, services, haircut gallery, opening hours.", tech: ["HTML5", "CSS3", "JS", "Booking"], features: ["Booking", "Services", "Gallery", "Hours"], live: "https://khalfaouifarouuk-cmyk.github.io/barber-shop/", code: "https://github.com/khalfaouifarouuk-cmyk/barber-shop" },
  { icon: ICONS.brush, gradient: "linear-gradient(135deg, #f3e5f5 0%, #e1bee7 50%, #ce93d8 100%)", category: "WOMEN'S SALON", title: "Beauty Salon", desc: "Women's beauty salon — pink & gold design, bridal packages, booking, gallery.", tech: ["HTML5", "CSS3", "JS", "Booking"], features: ["Bridal packages", "Booking", "Gallery", "Feminine design"], live: "https://khalfaouifarouuk-cmyk.github.io/beauty-salon/", code: "https://github.com/khalfaouifarouuk-cmyk/beauty-salon" }
];

function generateQR(url) { return `https://api.qrserver.com/v1/create-qr-code/?size=${CONFIG.qrSize}x${CONFIG.qrSize}&data=${encodeURIComponent(url)}`; }

function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <div class="project-image" style="background: ${project.gradient}">
      <div class="project-icon">${project.icon}</div>
      <div class="project-overlay"><a href="${project.live}" target="_blank" class="btn-view">View Live</a></div>
    </div>
    <div class="project-info">
      <div class="project-category">${project.category}</div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.desc}</p>
      <div class="project-tech">${project.tech.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="project-features">${project.features.map(f => `<span>${f}</span>`).join('')}</div>
      <div class="project-links">
        <a href="${project.live}" target="_blank" class="btn-live">Live Demo</a>
        <a href="${project.code}" target="_blank" class="btn-code">Source Code</a>
      </div>
      <div class="project-qr">
        <img src="${generateQR(project.live)}" alt="QR Code" loading="lazy">
        <div class="project-qr-text">Scan to visit<br><strong>${project.title}</strong></div>
      </div>
    </div>`;
  return card;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  PROJECTS.forEach(project => grid.appendChild(createProjectCard(project)));
}

function renderSkills() {
  const skillsData = [
    { icon: ICONS.design, title: "UI/UX Design", desc: "Modern and elegant interfaces that convert visitors into customers" },
    { icon: ICONS.mobile, title: "Mobile-First", desc: "100% responsive on all screens — phone, tablet, desktop" },
    { icon: ICONS.performance, title: "Performance", desc: "Fast loading, optimized code, SEO-friendly structure" },
    { icon: ICONS.rocket, title: "24h Delivery", desc: "Professional site ready in one day — no delays" }
  ];
  const grid = document.querySelector('.skills-grid');
  if (!grid) return;
  grid.innerHTML = skillsData.map(s => `<div class="skill-card"><div class="skill-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p></div>`).join('');
}

function renderContactIcons() {
  const items = document.querySelectorAll('.contact-item');
  const icons = [ICONS.whatsapp, ICONS.email, ICONS.location, ICONS.clock];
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
  renderProjects(); renderSkills(); renderContactIcons(); handleNavbarScroll();
  initMobileMenu(); initContactForm(); initSmoothScroll(); initScrollAnimations();
});
