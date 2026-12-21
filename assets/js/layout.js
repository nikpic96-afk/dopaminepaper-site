/**
 * DopaminePaper — Shared Layout Component
 * Injects unified Header, Promo Banner, and Footer across all site pages.
 */
(function () {
  function initLayout() {
    const headerContainer = document.getElementById('site-header');
    const footerContainer = document.getElementById('site-footer');
    const path = window.location.pathname.replace(/\/index\.html$/, '/');

    // 1. Render Header
    if (headerContainer) {
      const isBlog = path.startsWith('/blog/') || path.startsWith('/adhd/blog/');
      const isAdhd = !isBlog && path.startsWith('/adhd/');
      const isChristmas = path.startsWith('/christmas/') || path.startsWith('/host/');
      const isSeasonal = path.startsWith('/seasonal/');
      const isFreebies = path.startsWith('/freebies/');

      headerContainer.innerHTML = `
        <!-- Top Announcement Bar -->
        <div class="top-banner">
          🎄 <strong>All 6 Printable Collections Live:</strong> Party Games, Kids Santa Pack, Cozy Host, Gift Vouchers, ADHD &amp; 2027 Reset &bull; Instant PDF
        </div>

        <!-- Main Header -->
        <header class="site-header">
          <div class="container nav-wrap">
            <a href="/" class="logo">
              <span class="logo-badge">✦</span>
              <span>DopaminePaper</span>
            </a>

            <nav class="nav-links" id="main-nav-links">
              <a href="/#catalog">All Products</a>
              <a href="/christmas/" class="${isChristmas ? 'active' : ''}">Christmas</a>
              <a href="/adhd/" class="${isAdhd ? 'active' : ''}">ADHD Systems</a>
              <a href="/blog/" class="${isBlog ? 'active' : ''}">Blog</a>
              <a href="/freebies/" class="${isFreebies ? 'active' : ''}">Freebies</a>
              <a href="/#faq">FAQ</a>
            </nav>

            <div class="nav-actions">
              <a href="/#catalog" class="btn-primary" style="padding:8px 16px;font-size:0.85rem;text-decoration:none;">
                Shop All Kits &darr;
              </a>
            </div>

            <button class="nav-toggle" id="nav-toggle-btn" aria-label="Toggle navigation menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </header>
      `;

      // Burger toggle handler
      const toggleBtn = document.getElementById('nav-toggle-btn');
      const navLinks = document.getElementById('main-nav-links');
      if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', function () {
          navLinks.classList.toggle('open');
        });
        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', function () {
            navLinks.classList.remove('open');
          });
        });
      }
    }

    // Pinterest Conversion Events (ViewCategory, InitiateCheckout, Lead)
    if (typeof window.pintrk === 'function') {
      if (path === '/christmas/') {
        window.pintrk('track', 'viewcategory', { product_category: 'Christmas Party Games & Holiday Planners' });
      } else if (path === '/seasonal/') {
        window.pintrk('track', 'viewcategory', { product_category: 'Seasonal ADHD Kits' });
      } else if (path === '/adhd/') {
        window.pintrk('track', 'viewcategory', { product_category: 'ADHD Planners & Systems' });
      }
    }

    document.addEventListener('click', function (e) {
      if (typeof window.pintrk !== 'function') return;
      const anchor = e.target && e.target.closest ? e.target.closest('a') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.includes('app.lava.top/')) {
        let val = 14.00;
        let name = 'DopaminePaper ADHD System';
        if (href.includes('dfb40db1-1c6e-45b6-8ffc-2bd3330f9c06')) {
          val = 9.00;
          name = 'Cozy Christmas Party Games & Trivia Pack';
        } else if (href.includes('65418cb1-6e2c-474e-bcb0-4291ff9318f6')) {
          val = 12.00;
          name = 'The Cozy Christmas Host & Feast Planner';
        } else if (href.includes('23aae698-82af-49cd-8e6c-8f3ea5f1d143')) {
          val = 22.00;
          name = 'Ultimate Christmas Mega Bundle';
        } else if (href.includes('75886a52-ac8b-483a-973c-70fa19b44863')) {
          val = 12.00;
          name = 'Holiday Calm ADHD Survival Kit';
        } else if (href.includes('1df69115-aca1-42ce-8df9-7d4c593bbeec')) {
          val = 22.00;
          name = 'The Complete ADHD Master Bundle';
        } else if (href.includes('8b62deaf-9116-4a97-9086-5152a6818fb2')) {
          val = 15.00;
          name = 'NeuroPlanner ADHD Life System';
        } else if (href.includes('42b94dd4-4300-4831-aa43-298809c866a6')) {
          val = 14.00;
          name = 'FocusFlow ADHD Planner';
        } else if (href.includes('56002a9c-2b53-40e6-b366-80f1aa5e330c')) {
          val = 9.00;
          name = 'Kids Christmas Coloring & Santa Pack';
        } else if (href.includes('81374e19-432b-4ff3-9f1a-fba7b5cad2cd')) {
          val = 9.00;
          name = 'Minimalist Wall Art, Vouchers & Gift Tags Kit';
        } else if (href.includes('ee0efcbf-b9db-40ce-8f1e-77788c8f1d86')) {
          val = 12.00;
          name = '2027 NYE & No-Spend Reset Kit';
        } else if (href.includes('2e68ab41-d457-4764-9f9e-e6a31b03af35')) {
          val = 9.00;
          name = 'Cozy Christmas Paper Dolls & Quiet Book';
        }
        window.pintrk('track', 'initiatecheckout', {
          value: val,
          currency: 'USD',
          order_quantity: 1,
          line_items: [{ product_name: name, product_price: val, product_quantity: 1 }]
        });
      } else if (href.includes('/assets/freebies/')) {
        window.pintrk('track', 'lead', { lead_type: 'Free PDF Download' });
      }
    });

    // 2. Render Footer
    if (footerContainer) {
      footerContainer.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="/" class="logo" style="margin-bottom:12px;">
                  <span class="logo-badge">✦</span>
                  <span>DopaminePaper</span>
                </a>
                <p style="margin-top:10px;color:var(--text-muted);font-size:0.9rem;line-height:1.6;">
                  Aesthetic, neurodivergent-friendly printable systems designed for ADHD focus, calm routines, and zero-guilt productivity.
                </p>
                <p style="margin-top:14px;font-size:0.85rem;color:var(--text-muted);">
                  Questions or customer support?<br>
                  <a href="mailto:help@dopaminepaper.store" style="color:var(--primary);text-decoration:none;font-weight:600;">
                    help@dopaminepaper.store
                  </a>
                </p>
              </div>

              <div class="footer-col">
                <h4>All 6 Collections</h4>
                <ul>
                  <li><a href="https://kids.dopaminepaper.store/">Kids Coloring &amp; Santa ($9)</a></li>
                  <li><a href="https://party.dopaminepaper.store/">Christmas Party Games ($9)</a></li>
                  <li><a href="/host/">Cozy Feast Host Planner ($12)</a></li>
                  <li><a href="https://gifts.dopaminepaper.store/">Wall Art &amp; Gift Vouchers ($9)</a></li>
                  <li><a href="https://reset.dopaminepaper.store/">2027 NYE &amp; No-Spend Reset ($12)</a></li>
                  <li><a href="/adhd/">ADHD Systems &amp; Bundles ($12–$22)</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Guides &amp; Freebies</h4>
                <ul>
                  <li><a href="/blog/">All Holiday, 2027 &amp; ADHD Guides</a></li>
                  <li><a href="/freebies/">Free Printable Downloads</a></li>
                  <li><a href="/christmas/">Christmas Games &amp; Mega Bundle</a></li>
                  <li><a href="/adhd/blog/">ADHD Focus Articles</a></li>
                  <li><a href="/#faq">Frequently Asked Questions</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Our Guarantee</h4>
                <ul class="footer-plain-list">
                  <li><span class="bullet">✓</span> Instant PDF &amp; GoodNotes</li>
                  <li><span class="bullet">✓</span> US Letter &amp; A4 Formats</li>
                  <li><span class="bullet">✓</span> 5 Signature Color Themes</li>
                  <li><span class="bullet">✓</span> 100% Satisfaction Guarantee</li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <p>&copy; 2026 DopaminePaper. All rights reserved.</p>
              <div class="footer-links">
                <a href="/legal/privacy/">Privacy Policy</a>
                <a href="/legal/terms/">Terms of Service</a>
                <a href="/legal/refund/">Refund Policy</a>
              </div>
            </div>
          </div>
        </footer>
      `;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }
})();
