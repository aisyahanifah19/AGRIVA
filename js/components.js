const header = `
<header class="site-header">
  <a class="brand" href="index.html" aria-label="AGRIVA Home">
    <span class="brand-leaf">❧</span><span>AGRIVA</span>
  </a>
  <nav class="main-nav" id="main-nav">
    <a href="index.html" data-link="home">Home</a>
    <a href="about.html" data-link="about">About Us</a>
    <a href="catalog.html" data-link="catalog">Catalog</a>
    <a href="articles.html" data-link="articles">Articles</a>
    <a href="contact.html" data-link="contact">Contact</a>
  </nav>
  <div class="header-actions">
    <a class="header-search" href="catalog.html" aria-label="Cari produk">⌕</a>
    <button class="header-cart" id="header-cart" aria-label="Buka katalog">🛒</button>
    <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu">☰</button>
  </div>
</header>`;

const footer = `
<footer class="site-footer">
  <div class="footer-main">
    <div class="footer-brand">
      <a class="brand brand-footer" href="index.html">
        <span class="brand-leaf">❧</span><span>AGRIVA</span>
      </a>
      <p>Modern Agricultural Store</p>
      <p>Bringing modern agricultural products closer to everyone.</p>
      <div class="social-links">
        <a href="https://instagram.com/agriva.official" target="_blank" rel="noopener">◎</a>
        <a href="https://wa.me/6288210152228" target="_blank" rel="noopener">◉</a>
      </div>
    </div>

    <div class="footer-col">
      <h4>Explore</h4>
      <a href="index.html">Home</a>
      <a href="about.html">About Us</a>
      <a href="catalog.html">Catalog</a>
      <a href="articles.html">Articles</a>
      <a href="contact.html">Contact</a>
    </div>

    <div class="footer-col">
      <h4>Get in Touch</h4>
      <a href="https://wa.me/6288210152228">☎ &nbsp;0882 1015 2228</a>
      <a href="https://instagram.com/agriva.official">◎ &nbsp;@agriva.official</a>
      <span>⌖ &nbsp;Purwantoro, Wonogiri,<br>&nbsp;&nbsp;&nbsp;&nbsp;Jawa Tengah</span>
    </div>

    <div class="footer-news">
      <h4>Stay Connected</h4>
      <p>Get the latest updates and tips.</p>
      <form id="newsletter-form">
        <input type="email" required placeholder="Your Email Address">
        <button aria-label="Subscribe">→</button>
      </form>
      <small id="newsletter-feedback"></small>
    </div>
  </div>

  <div class="footer-bottom">
    <span>© 2026 AGRIVA. All Rights Reserved.</span>
    <span>Grow better, live greener.</span>
  </div>
</footer>`;

document.getElementById("site-header").innerHTML = header;
document.getElementById("site-footer").innerHTML = footer;