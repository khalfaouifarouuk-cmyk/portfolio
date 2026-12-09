<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Farouk Khalfaoui — Web developer building luxury websites for restaurants, salons & boutiques. 24h delivery, WhatsApp orders.">
  <meta name="theme-color" content="#0a0a0a">
  <title>Farouk Khalfaoui — Web Developer</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,700&family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  
  <!-- ربط ملف CSS -->
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <a class="skip-link" href="#main">Skip to content</a>

  <!-- Preloader -->
  <div class="preloader" id="preloader" aria-hidden="true">
    <div class="preloader-inner">
      <div class="preloader-logo">Farouk K.</div>
      <div class="preloader-bar"><div class="preloader-fill" id="preloaderFill"></div></div>
      <div class="preloader-count" id="preloaderCount">00</div>
    </div>
  </div>

  <!-- Custom Cursor -->
  <div class="cursor" id="cursor" aria-hidden="true"></div>
  <div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>

  <!-- Scroll Progress -->
  <div class="scroll-progress" aria-hidden="true"></div>

  <!-- Navbar -->
  <nav class="navbar" id="navbar" aria-label="Main navigation">
    <div class="container nav-container">
      <a href="#home" class="logo" aria-label="Farouk Khalfaoui — home">
        <span class="logo-icon" aria-hidden="true">F</span>
        <span class="logo-text">FAROUK <span>K.</span></span>
      </a>

      <ul class="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button class="hamburger" id="hamburger" aria-label="Open menu" aria-controls="mobileMenu" aria-expanded="false">☰</button>
    </div>
  </nav>

  <!-- Mobile Menu -->
  <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
    <button class="close-menu" id="closeMenu" aria-label="Close menu">✕</button>
    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </div>

  <main id="main">
    <!-- Hero Section -->
    <section class="hero" id="home">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="orb orb-1" data-parallax="0.8" aria-hidden="true"></div>
      <div class="orb orb-2" data-parallax="0.5" aria-hidden="true"></div>
      <div class="orb orb-3" data-parallax="1.2" aria-hidden="true"></div>

      <div class="container hero-content">
        <span class="hero-badge">WEB DEVELOPER</span>

        <h1 id="heroTitle">
          <span class="hero-line"><span>I build sites</span></span>
          <span class="hero-line"><span>that <em>sell</em></span></span>
        </h1>

        <p class="hero-subtitle">
          Professional websites for restaurants, salons &amp; boutiques — luxury design,
          24h delivery, direct WhatsApp orders.
        </p>

        <div class="hero-cta">
          <a href="#projects" class="btn-primary" data-magnetic>View my work</a>
          <a href="#contact" class="btn-outline" data-magnetic>Contact me</a>
        </div>

        <div class="hero-stats">
          <div class="stat">
            <div class="stat-num" data-counter="6" data-suffix="+">0+</div>
            <div class="stat-label">Projects</div>
          </div>
          <div class="stat-divider" aria-hidden="true"></div>
          <div class="stat">
            <div class="stat-num" data-counter="24" data-suffix="h">0h</div>
            <div class="stat-label">Delivery</div>
          </div>
          <div class="stat-divider" aria-hidden="true"></div>
          <div class="stat">
            <div class="stat-num" data-counter="100" data-suffix="%">0%</div>
            <div class="stat-label">Responsive</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Marquee -->
    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <span>WEB DESIGN</span><span>✦</span>
        <span>DEVELOPMENT</span><span>✦</span>
        <span>BRANDING</span><span>✦</span>
        <span>RESPONSIVE</span><span>✦</span>
        <span>SEO</span><span>✦</span>
        <span>24H DELIVERY</span><span>✦</span>
        <span>WEB DESIGN</span><span>✦</span>
        <span>DEVELOPMENT</span><span>✦</span>
        <span>BRANDING</span><span>✦</span>
        <span>RESPONSIVE</span><span>✦</span>
        <span>SEO</span><span>✦</span>
        <span>24H DELIVERY</span><span>✦</span>
      </div>
    </div>

    <!-- Projects Section -->
    <section class="projects" id="projects">
      <div class="container">
        <header class="section-header" data-reveal>
          <span class="section-tag">PORTFOLIO</span>
          <h2>My <em>projects</em></h2>
          <p>Real projects, tested and approved by clients</p>
        </header>
        <div class="projects-grid" id="projects-grid"></div>
      </div>
    </section>

    <!-- Skills Section -->
    <section class="skills" id="skills">
      <div class="container">
        <header class="section-header" data-reveal>
          <span class="section-tag">SKILLS</span>
          <h2>What I <em>master</em></h2>
          <p>Tools and technologies I use to ship polished websites</p>
        </header>
        <div class="skills-grid" id="skills-grid"></div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact" id="contact">
      <div class="container">
        <header class="section-header" data-reveal>
          <span class="section-tag">CONTACT</span>
          <h2>Let's work <em>together</em></h2>
          <p>Your professional site in 24h</p>
        </header>

        <div class="contact-grid">
          <div class="contact-info" id="contactInfo" data-reveal></div>

          <form class="contact-form" id="contactForm" data-reveal novalidate>
            <label for="contactName" class="sr-only">Your name</label>
            <input type="text" id="contactName" name="name" placeholder="Your name" required autocomplete="name">

            <label for="contactPhone" class="sr-only">Your phone</label>
            <input type="tel" id="contactPhone" name="phone" placeholder="Your phone" required autocomplete="tel" inputmode="tel">

            <label for="contactMessage" class="sr-only">Tell me about your project</label>
            <textarea id="contactMessage" name="message" placeholder="Tell me about your project..." rows="4" required></textarea>

            <button type="submit">Send via WhatsApp</button>
          </form>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <p>© <span id="year">2024</span> Farouk Khalfaoui — Web Developer</p>
    </div>
  </footer>

  <!-- Floating WhatsApp Button -->
  <a href="https://wa.me/213551837779" class="fab-wa" aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer" data-magnetic>
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  </a>

  <!-- ربط ملف JavaScript -->
  <script src="script.js"></script>
</body>
</html>
