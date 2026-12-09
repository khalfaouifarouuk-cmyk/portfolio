const CONFIG = {
  whatsapp: "213551837779",
  qrSize: 150
};

const PROJECTS = [
  {
    img: "https://picsum.photos/seed/lamsa/600/400",
    category: "LUXE E-COMMERCE",
    title: "LAMSA DZ",
    desc: "Luxury perfume boutique — 6 products, black & gold design, direct WhatsApp order, QR Code.",
    tech: ["HTML5", "CSS3", "JS", "Mobile-First"],
    features: ["✅ 6 products", "✅ WhatsApp Order", "✅ QR Code", "✅ Luxury Design"],
    live: "https://khalfaouifarouuk-cmyk.github.io/lamsa-dz-/",
    code: "https://github.com/khalfaouifarouuk-cmyk/lamsa-dz-"
  },
  {
    img: "https://picsum.photos/seed/coffee/600/400",
    category: "COFFEE SHOP",
    title: "Café Nour",
    desc: "Artisanal coffee shop — interactive menu with filters, ambiance gallery, customer testimonials.",
    tech: ["HTML5", "CSS3", "JS", "Tabs"],
    features: ["✅ Filtered Menu", "✅ Gallery", "✅ Reviews", "✅ Timeline"],
    live: "https://khalfaouifarouuk-cmyk.github.io/cafe-nour/",
    code: "https://github.com/khalfaouifarouuk-cmyk/cafe-nour"
  },
  {
    img: "https://picsum.photos/seed/burger/600/400",
    category: "FAST FOOD",
    title: "Flame Burger",
    desc: "Flame-grilled burgers — black & orange design, menu by categories, animated promo bar, gallery.",
    tech: ["HTML5", "CSS3", "JS", "Animations"],
    features: ["✅ Menu tabs", "✅ Promo bar", "✅ Reviews", "✅ Gallery"],
    live: "https://khalfaouifarouuk-cmyk.github.io/flame-burger/",
    code: "https://github.com/khalfaouifarouuk-cmyk/flame-burger"
  },
  {
    img: "https://picsum.photos/seed/mariposa/600/400",
    category: "FEMININE E-COMMERCE",
    title: "Mariposa Parfums",
    desc: "Zara Dupes boutique — 26 perfumes, 3 categories (Women/Men/Unisex), crossed prices, badges, reviews.",
    tech: ["HTML5", "CSS3", "JS", "Filters"],
    features: ["✅ 26 products", "✅ 3 categories", "✅ Badges & Promos", "✅ Reviews"],
    live: "https://khalfaouifarouuk-cmyk.github.io/Mariposa-parfums/",
    code: "https://github.com/khalfaouifarouuk-cmyk/Mariposa-parfums"
  },
  {
    img: "https://picsum.photos/seed/barber/600/400",
    category: "MEN'S SALON",
    title: "Barber Shop",
    desc: "Men's hair salon — WhatsApp booking, services, haircut gallery, opening hours.",
    tech: ["HTML5", "CSS3", "JS", "Booking"],
    features: ["✅ Booking", "✅ Services", "✅ Gallery", "✅ Hours"],
    live: "https://khalfaouifarouuk-cmyk.github.io/barber-shop/",
    code: "https://github.com/khalfaouifarouuk-cmyk/barber-shop"
  },
  {
    img: "https://picsum.photos/seed/beauty/600/400",
    category: "WOMEN'S SALON",
    title: "Beauty Salon",
    desc: "Women's beauty salon — pink & gold design, bridal packages, booking, gallery.",
    tech: ["HTML5", "CSS3", "JS", "Booking"],
    features: ["✅ Bridal packages", "✅ Booking", "✅ Gallery", "✅ Feminine design"],
    live: "https://khalfaouifarouuk-cmyk.github.io/beauty-salon/",
    code: "https://github.com/khalfaouifarouuk-cmyk/beauty-salon"
  }
];

function generateQR(url) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${CONFIG.qrSize}x${CONFIG.qrSize}&data=${encodeURIComponent(url)}`;
}

function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <div class="project-image">
      <img src="${project.img}" alt="${project.title}" class="project-real-img" loading="lazy">
      <div class="project-overlay">
        <a href="${project.live}" target="_blank" class="btn-view">View Live</a>
      </div>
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
    </div>
  `;
  return card;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  PROJECTS.forEach(project => grid.appendChild(createProjectCard(project)));
}

function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenu = document.getElementById('closeMenu');
  if (!hamburger || !mobileMenu || !closeMenu) return;
  hamburger.addEventListener('click', () => mobileMenu.classList.add('active'));
  closeMenu.addEventListener('click', () => mobileMenu.classList.remove('active'));
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('active'));
  });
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
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  document.querySelectorAll('.project-card, .skill-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  handleNavbarScroll();
  initMobileMenu();
  initContactForm();
  initSmoothScroll();
  initScrollAnimations();
});
