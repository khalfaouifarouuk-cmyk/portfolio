// ============ CONFIGURATION ============
const CONFIG = {
  whatsapp: "213551837779",
  qrSize: 150
};

// ============ SVG ILLUSTRATIONS ============
const SVG_ILLUSTRATIONS = {
  lamsa: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bottleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#d4af37"/>
        <stop offset="100%" style="stop-color:#8b6914"/>
      </linearGradient>
    </defs>
    <rect x="45" y="20" width="30" height="15" rx="3" fill="url(#bottleGrad)"/>
    <rect x="40" y="35" width="40" height="60" rx="5" fill="url(#bottleGrad)" opacity="0.9"/>
    <rect x="45" y="40" width="30" height="20" rx="2" fill="#1a1a2e"/>
    <text x="60" y="53" font-family="serif" font-size="8" fill="#d4af37" text-anchor="middle">LUXE</text>
    <circle cx="60" cy="75" r="8" fill="none" stroke="#d4af37" stroke-width="1.5"/>
  </svg>`,
  
  cafe: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="coffeeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#8b6f47"/>
        <stop offset="100%" style="stop-color:#5d4037"/>
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="95" rx="35" ry="8" fill="#3e2723" opacity="0.3"/>
    <path d="M 30 50 Q 30 90 60 90 Q 90 90 90 50 Z" fill="url(#coffeeGrad)"/>
    <ellipse cx="60" cy="50" rx="30" ry="10" fill="#6f4e37"/>
    <ellipse cx="60" cy="48" rx="25" ry="7" fill="#8b6f47"/>
    <path d="M 90 60 Q 105 60 105 75 Q 105 90 90 90" fill="none" stroke="url(#coffeeGrad)" stroke-width="4"/>
    <path d="M 50 35 Q 55 25 60 35 Q 65 25 70 35" fill="none" stroke="#d4a574" stroke-width="2" opacity="0.6"/>
  </svg>`,
  
  burger: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bunGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#f4a460"/>
        <stop offset="100%" style="stop-color:#d2691e"/>
      </linearGradient>
    </defs>
    <path d="M 25 50 Q 25 30 60 30 Q 95 30 95 50 Z" fill="url(#bunGrad)"/>
    <rect x="25" y="50" width="70" height="8" rx="2" fill="#8b4513"/>
    <rect x="25" y="58" width="70" height="6" rx="2" fill="#ff6347"/>
    <rect x="25" y="64" width="70" height="8" rx="2" fill="#228b22"/>
    <path d="M 25 72 Q 25 90 60 90 Q 95 90 95 72 Z" fill="url(#bunGrad)"/>
    <circle cx="45" cy="40" r="2" fill="#fff8dc"/>
    <circle cx="60" cy="38" r="2" fill="#fff8dc"/>
    <circle cx="75" cy="40" r="2" fill="#fff8dc"/>
    <path d="M 55 20 Q 60 10 65 20 Q 70 10 75 20" fill="none" stroke="#ff4500" stroke-width="2" opacity="0.8"/>
  </svg>`,
  
  mariposa: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#ff69b4"/>
        <stop offset="100%" style="stop-color:#d4a574"/>
      </linearGradient>
    </defs>
    <ellipse cx="45" cy="50" rx="20" ry="25" fill="url(#wingGrad)" transform="rotate(-20 45 50)"/>
    <ellipse cx="75" cy="50" rx="20" ry="25" fill="url(#wingGrad)" transform="rotate(20 75 50)"/>
    <ellipse cx="45" cy="70" rx="15" ry="20" fill="url(#wingGrad)" transform="rotate(-30 45 70)" opacity="0.8"/>
    <ellipse cx="75" cy="70" rx="15" ry="20" fill="url(#wingGrad)" transform="rotate(30 75 70)" opacity="0.8"/>
    <ellipse cx="60" cy="60" rx="3" ry="25" fill="#2d1b2e"/>
    <circle cx="60" cy="35" r="4" fill="#2d1b2e"/>
    <path d="M 58 32 Q 55 25 52 22" fill="none" stroke="#2d1b2e" stroke-width="1.5"/>
    <path d="M 62 32 Q 65 25 68 22" fill="none" stroke="#2d1b2e" stroke-width="1.5"/>
    <circle cx="52" cy="22" r="2" fill="#d4a574"/>
    <circle cx="68" cy="22" r="2" fill="#d4a574"/>
  </svg>`,
  
  barber: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="razorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#c0c0c0"/>
        <stop offset="100%" style="stop-color:#808080"/>
      </linearGradient>
    </defs>
    <rect x="35" y="30" width="50" height="60" rx="5" fill="url(#razorGrad)"/>
    <rect x="40" y="35" width="40" height="20" rx="2" fill="#424242"/>
    <line x1="45" y1="40" x2="75" y2="40" stroke="#c0c0c0" stroke-width="1"/>
    <line x1="45" y1="45" x2="75" y2="45" stroke="#c0c0c0" stroke-width="1"/>
    <line x1="45" y1="50" x2="75" y2="50" stroke="#c0c0c0" stroke-width="1"/>
    <rect x="50" y="60" width="20" height="25" rx="2" fill="#212121"/>
    <circle cx="60" cy="72" r="5" fill="none" stroke="#c0c0c0" stroke-width="1.5"/>
    <path d="M 30 25 L 35 30 L 30 35" fill="none" stroke="#c0c0c0" stroke-width="2"/>
    <path d="M 90 25 L 85 30 L 90 35" fill="none" stroke="#c0c0c0" stroke-width="2"/>
  </svg>`,
  
  beauty: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="brushGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#f8bbd0"/>
        <stop offset="100%" style="stop-color:#ce93d8"/>
      </linearGradient>
    </defs>
    <rect x="55" y="20" width="10" height="50" rx="3" fill="url(#brushGrad)"/>
    <ellipse cx="60" cy="20" rx="15" ry="8" fill="#f48fb1"/>
    <path d="M 45 20 Q 60 5 75 20" fill="#f48fb1" opacity="0.8"/>
    <rect x="50" y="70" width="20" height="30" rx="2" fill="#e1bee7"/>
    <circle cx="60" cy="85" r="8" fill="none" stroke="#ce93d8" stroke-width="2"/>
    <path d="M 55 85 Q 60 80 65 85" fill="none" stroke="#ce93d8" stroke-width="1.5"/>
    <circle cx="40" cy="40" r="3" fill="#f8bbd0" opacity="0.6"/>
    <circle cx="80" cy="50" r="2" fill="#f8bbd0" opacity="0.6"/>
    <circle cx="75" cy="35" r="2.5" fill="#f8bbd0" opacity="0.6"/>
  </svg>`
};

// ============ PROJECTS DATA ============
const PROJECTS = [
  {
    svg: SVG_ILLUSTRATIONS.lamsa,
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    category: "LUXE E-COMMERCE",
    title: "LAMSA DZ",
    desc: "Luxury perfume boutique — 6 products, black & gold design, direct WhatsApp order, QR Code.",
    tech: ["HTML5", "CSS3", "JS", "Mobile-First"],
    features: ["✅ 6 products", "✅ WhatsApp Order", "✅ QR Code", "✅ Luxury Design"],
    live: "https://khalfaouifarouuk-cmyk.github.io/lamsa-dz-/",
    code: "https://github.com/khalfaouifarouuk-cmyk/lamsa-dz-"
  },
  {
    svg: SVG_ILLUSTRATIONS.cafe,
    gradient: "linear-gradient(135deg, #3e2723 0%, #5d4037 50%, #8d6e63 100%)",
    category: "COFFEE SHOP",
    title: "Café Nour",
    desc: "Artisanal coffee shop — interactive menu with filters, ambiance gallery, customer testimonials.",
    tech: ["HTML5", "CSS3", "JS", "Tabs"],
    features: ["✅ Filtered Menu", "✅ Gallery", "✅ Reviews", "✅ Timeline"],
    live: "https://khalfaouifarouuk-cmyk.github.io/cafe-nour/",
    code: "https://github.com/khalfaouifarouuk-cmyk/cafe-nour"
  },
  {
    svg: SVG_ILLUSTRATIONS.burger,
    gradient: "linear-gradient(135deg, #1a0000 0%, #b71c1c 50%, #ff6f00 100%)",
    category: "FAST FOOD",
    title: "Flame Burger",
    desc: "Flame-grilled burgers — black & orange design, menu by categories, animated promo bar, gallery.",
    tech: ["HTML5", "CSS3", "JS", "Animations"],
    features: ["✅ Menu tabs", "✅ Promo bar", "✅ Reviews", "✅ Gallery"],
    live: "https://khalfaouifarouuk-cmyk.github.io/flame-burger/",
    code: "https://github.com/khalfaouifarouuk-cmyk/flame-burger"
  },
  {
    svg: SVG_ILLUSTRATIONS.mariposa,
    gradient: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #d4a574 100%)",
    category: "FEMININE E-COMMERCE",
    title: "Mariposa Parfums",
    desc: "Zara Dupes boutique — 26 perfumes, 3 categories (Women/Men/Unisex), crossed prices, badges, reviews.",
    tech: ["HTML5", "CSS3", "JS", "Filters"],
    features: ["✅ 26 products", "✅ 3 categories", "✅ Badges & Promos", "✅ Reviews"],
    live: "https://khalfaouifarouuk-cmyk.github.io/Mariposa-parfums/",
    code: "https://github.com/khalfaouifarouuk-cmyk/Mariposa-parfums"
  },
  {
    svg: SVG_ILLUSTRATIONS.barber,
    gradient: "linear-gradient(135deg, #212121 0%, #424242 50%, #757575 100%)",
    category: "MEN'S SALON",
    title: "Barber Shop",
    desc: "Men's hair salon — WhatsApp booking, services, haircut gallery, opening hours.",
    tech: ["HTML5", "CSS3", "JS", "Booking"],
    features: ["✅ Booking", "✅ Services", "✅ Gallery", "✅ Hours"],
    live: "https://khalfaouifarouuk-cmyk.github.io/barber-shop/",
    code: "https://github.com/khalfaouifarouuk-cmyk/barber-shop"
  },
  {
    svg: SVG_ILLUSTRATIONS.beauty,
    gradient: "linear-gradient(135deg, #f3e5f5 0%, #e1bee7 50%, #ce93d8 100%)",
    category: "WOMEN'S SALON",
    title: "Beauty Salon",
    desc: "Women's beauty salon — pink & gold design, bridal packages, booking, gallery.",
    tech: ["HTML5", "CSS3", "JS", "Booking"],
    features: ["✅ Bridal packages", "✅ Booking", "✅ Gallery", "✅ Feminine design"],
    live: "https://khalfaouifarouuk-cmyk.github.io/beauty-salon/",
    code: "https://github.com/khalfaouifarouuk-cmyk/beauty-salon"
  }
];

// ============ UTILITY FUNCTIONS ============
function generateQR(url) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${CONFIG.qrSize}x${CONFIG.qrSize}&data=${encodeURIComponent(url)}`;
}

function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <div class="project-image" style="background: ${project.gradient}">
      ${project.svg}
      <div class="project-overlay">
        <a href="${project.live}" target="_blank" class="btn-view">👁️ View Live</a>
      </div>
    </div>
    <div class="project-info">
      <div class="project-category">${project.category}</div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.desc}</p>
      <div class="project-tech">
        ${project.tech.map(t => `<span>${t}</span>`).join('')}
      </div>
      <div class="project-features">
        ${project.features.map(f => `<span>${f}</span>`).join('')}
      </div>
      <div class="project-links">
        <a href="${project.live}" target="_blank" class="btn-live">🌐 Live Demo</a>
        <a href="${project.code}" target="_blank" class="btn-code">💻 Source Code</a>
      </div>
      <div class="project-qr">
        <img src="${generateQR(project.live)}" alt="QR Code for ${project.title}" loading="lazy">
        <div class="project-qr-text">
          Scan to visit<br>
          <strong>${project.title}</strong>
        </div>
      </div>
    </div>
  `;
  return card;
}

// ============ RENDER PROJECTS ============
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  
  PROJECTS.forEach(project => {
    const card = createProjectCard(project);
    grid.appendChild(card);
  });
}

// ============ NAVBAR SCROLL EFFECT ============
function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ============ MOBILE MENU ============
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenu = document.getElementById('closeMenu');
  
  if (!hamburger || !mobileMenu || !closeMenu) return;
  
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
  });
  
  closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });
  
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  });
}

// ============ CONTACT FORM ============
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;
    const message = document.getElementById('contactMessage').value;
    
    const msg = `Hello Farouk!\n\nName: ${name}\nPhone: ${phone}\nProject: ${message}`;
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    
    window.open(url, '_blank');
    form.reset();
  });
}

// ============ SMOOTH SCROLL ============
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ============ SCROLL ANIMATIONS ============
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.project-card, .skill-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ============ INITIALIZE ============
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  handleNavbarScroll();
  initMobileMenu();
  initContactForm();
  initSmoothScroll();
  initScrollAnimations();
});
