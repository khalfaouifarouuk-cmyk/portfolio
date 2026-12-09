// ============ CONFIGURATION ============
const CONFIG = {
  whatsapp: "213551837779",
  qrSize: 150
};

// ============ PROJECTS DATA ============
const PROJECTS = [
  {
    icon: "🌟",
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
    icon: "☕",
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
    icon: "🔥",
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
    icon: "🦋",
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
    icon: "💈",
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
    icon: "💅",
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
      <div class="project-emoji">${project.icon}</div>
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
  
  // Close menu when clicking a link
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

// ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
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

// ============ INTERSECTION OBSERVER FOR ANIMATIONS ============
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
