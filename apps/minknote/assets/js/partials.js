/* ============================================================
   MinkNote — partials.js
   Defines <mn-nav> and <mn-footer> custom elements.
   Edit here once; every page updates automatically.
   ============================================================ */

(function () {
  'use strict';

  /* Detect path prefix for nested MinkNote pages */
  var path = window.location.pathname.replace(/\/+$/, '');
  var nest = 0;
  if (/\/features\//.test(path)) nest = 1;
  if (/\/blog(\/|$)/.test(path)) {
    nest = path.replace(/^.*\/apps\/minknote\/blog/, '').split('/').filter(Boolean).length + 1;
  }
  if (/\/apps\/minknote\/docs\//.test(path + '/')) {
    nest = path.replace(/^.*\/apps\/minknote\/docs/, '').split('/').filter(Boolean).length + 1;
  }
  var R = nest ? new Array(nest + 1).join('../') : '';
  var HOME_HREF = '/apps/minknote/';
  var page = path.split('/').filter(Boolean).pop() || 'index.html';

  function navAttrs(href) {
    var hrefPath = href.replace(/\/+$/, '');
    var hrefPage = hrefPath.split('/').filter(Boolean).pop();
    var current = false;
    if (hrefPath.indexOf('/docs') !== -1) current = path.indexOf('/docs') !== -1;
    else if (hrefPath.indexOf('/blog') !== -1) current = /\/blog(\/|$)/.test(path);
    else current = hrefPage === page;
    return current
      ? ' class="is-current" aria-current="page" style="color:var(--text);font-weight:700"'
      : '';
  }

  var SITE_BANNER = {
    enabled: true,
    startsAt: '2026-07-27T00:00:00+01:00',
    endsAt: '2026-07-30T17:27:00+01:00',
    href: 'https://indieappsales.com#app-45EF1B39-0B84-4E7D-9C1D-3F4092B8ED5A',
    label: 'Indie App Sales 2026: Save 50% for 3 months if you subscribe today'
  };

  function isBannerEnabled(config) {
    if (!config || !config.enabled) return false;

    var now = Date.now();
    var start = config.startsAt ? Date.parse(config.startsAt) : null;
    var end = config.endsAt ? Date.parse(config.endsAt) : null;

    if (start && now < start) return false;
    if (end && now > end) return false;

    return true;
  }

  function syncBannerHeight() {
    var banner = document.getElementById('site-banner');
    var root = document.documentElement;
    var navBase = parseFloat(getComputedStyle(root).getPropertyValue('--nav-base-h')) || 64;
    var bannerHeight = banner ? Math.ceil(banner.getBoundingClientRect().height) : 0;

    root.style.setProperty('--site-banner-h', bannerHeight + 'px');
    root.style.setProperty('--nav-h', (navBase + bannerHeight) + 'px');
    if (document.body) {
      document.body.classList.toggle('has-site-banner', bannerHeight > 0);
    }
  }

  var BANNER_HTML = isBannerEnabled(SITE_BANNER) ? [
    '<a class="site-banner" id="site-banner" href="' + SITE_BANNER.href + '" target="_blank" rel="noopener" aria-label="' + SITE_BANNER.label + '">',
    '  <span class="site-banner-title">Indie App Sales 2026 <span aria-hidden="true">🎁</span></span>',
    '  <span class="site-banner-copy">Save 50% for 3 months if you subscribe today&nbsp;&rarr;</span>',
    '</a>'
  ].join('\n') : '';

  /* ── Nav ─────────────────────────────────────────────────── */
  var NAV_HTML = [
    BANNER_HTML,
    '<nav class="site-nav" id="site-nav">',
    '  <div class="nav-inner">',
    '    <a href="' + HOME_HREF + '" class="nav-logo" aria-label="MinkNote home">',
    '      <img src="' + R + 'images/mink-small.png" height="36" alt="MinkNote" style="width:auto;display:block;">',
    '      MinkNote',
    '    </a>',
    '    <ul class="nav-links" id="nav-links" role="list">',
    '      <li><a href="' + R + 'features.html"' + navAttrs(R + 'features.html') + '>Features</a></li>',
    '      <li><a href="' + R + 'pricing.html"' + navAttrs(R + 'pricing.html') + '>Pricing</a></li>',
    '      <li><a href="' + HOME_HREF + 'blog/"' + navAttrs(HOME_HREF + 'blog/') + '>Blog</a></li>',
    '      <li><a href="' + HOME_HREF + 'docs/"' + navAttrs(HOME_HREF + 'docs/') + '>Docs</a></li>',
    '      <li><a href="' + R + 'changelog.html"' + navAttrs(R + 'changelog.html') + '>Changelog</a></li>',
    '      <li><a href="' + R + 'roadmap.html"' + navAttrs(R + 'roadmap.html') + '>Roadmap</a></li>',
    '    </ul>',
    '    <button class="nav-menu-btn" id="menu-btn" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav-links">',
    '      <span></span><span></span><span></span>',
    '    </button>',
    '  </div>',
    '</nav>'
  ].join('\n');

  /* ── Footer ──────────────────────────────────────────────── */
  var FOOTER_HTML = [
    '<footer class="site-footer">',
    '  <div class="container">',
    '    <div class="footer-inner">',
    '      <div class="footer-brand">',
    '        <a href="' + HOME_HREF + '" class="footer-logo" aria-label="MinkNote home">',
    '          <img src="' + R + 'images/mink-small.png" height="28" alt="MinkNote" style="width:auto;display:block;">',
    '          MinkNote',
    '        </a>',
    '        <p class="footer-tagline">Privacy focused notes app for Mac, iPhone and iPad.</p>',
    '        <div class="footer-badges">',
    '          <a href="https://www.producthunt.com/products/minknote?embed=true&amp;utm_source=badge-featured&amp;utm_medium=badge&amp;utm_campaign=badge-minknote" class="footer-badge" target="_blank" rel="noopener noreferrer">',
    '            <img alt="MinkNote - Private Markdown notes and journal for Mac | Product Hunt" width="250" height="54" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1192860&amp;theme=dark&amp;t=1789048448106">',
    '          </a>',
    '          <a href="https://buildlist.io/?ref=a556a4d3-d811-4c5e-8066-26d8d457e3c6" class="footer-badge" target="_blank" rel="noopener">',
    '            <img src="https://buildlist.io/badge-dark.svg" alt="Featured on Buildlist" height="40" style="height:40px;width:auto;">',
    '          </a>',
    '          <a href="https://softwareindex.org/software/minknote" class="footer-badge" target="_blank" rel="noopener">',
    '            <img src="https://softwareindex.org/badges/minknote/listed.svg" alt="Software Index" width="220" height="64">',
    '          </a>',
    '        </div>',
    '      </div>',
    '      <nav class="footer-link-groups" aria-label="Footer navigation">',
    '        <div class="footer-link-group">',
    '          <h2>Product</h2>',
    '          <a href="' + HOME_HREF + '">Home</a>',
    '          <a href="' + R + 'features.html">Features</a>',
    '          <a href="' + R + 'pricing.html">Pricing</a>',
    '          <a href="' + HOME_HREF + 'blog/">Blog</a>',
    '          <a href="' + HOME_HREF + 'docs/">Docs</a>',
    '          <a href="' + HOME_HREF + '#faq">FAQ</a>',
    '          <a href="' + R + 'accessibility.html">Accessibility</a>',
    '          <a href="' + R + 'roadmap.html">Roadmap</a>',
    '          <a href="' + R + 'changelog.html">Changelog</a>',
    '          <a href="https://minknote.featurebase.app/?sortBy=upvotes%3Adesc" target="_blank" rel="noopener">Vote for Features</a>',
    '        </div>',
    '        <div class="footer-link-group">',
    '          <h2>Company</h2>',
    '          <a href="/about/">About</a>',
    '          <a href="mailto:minknote@muse23.com">Contact</a>',
    '          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Terms of Service</a>',
    '        </div>',
    '        <div class="footer-link-group">',
    '          <h2>Values</h2>',
    '          <a href="' + R + 'manifesto.html">Manifesto</a>',
    '          <a href="' + R + 'privacy.html">Privacy</a>',
    '          <a href="' + R + 'security.html">Security</a>',
    '        </div>',
    '        <div class="footer-link-group">',
    '          <h2>Socials</h2>',
    '          <a href="https://x.com/MinkNoteApp" target="_blank" rel="noopener">Twitter</a>',
    '          <a href="https://www.tiktok.com/@minknote.app" target="_blank" rel="noopener">TikTok</a>',
    '          <a href="https://www.instagram.com/minknote/" target="_blank" rel="noopener">Instagram</a>',
    '          <a href="https://www.linkedin.com/showcase/minknote/" target="_blank" rel="noopener">LinkedIn</a>',
    '          <a href="https://www.youtube.com/playlist?list=PLbhGu9UZPKBo" target="_blank" rel="noopener">YouTube</a>',
    '        </div>',
    '      </nav>',
    '    </div>',
    '    <div class="footer-bottom">',
    '      <p class="footer-copy">&copy; 2026 MinkNote. Built natively for Mac, iPhone and iPad.</p>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join('\n');

  /* ── Helper: replace custom element with real HTML ────────── */
  function replaceWith(el, html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var fragment = document.createDocumentFragment();
    while (tmp.firstChild) {
      fragment.appendChild(tmp.firstChild);
    }
    el.parentNode.insertBefore(fragment, el);
    el.parentNode.removeChild(el);
  }

  /* ── Register custom elements ─────────────────────────────── */
  if (window.customElements) {
    customElements.define('mn-nav', /** @type {any} */ (class extends HTMLElement {
      connectedCallback() {
        replaceWith(this, NAV_HTML);
        syncBannerHeight();
      }
    }));

    // A page can put static badge markup inside <mn-footer> (a .footer-badges div) so
    // crawlers that don't run JavaScript, such as link-exchange verifiers, can see it.
    // That markup then replaces the default badges below.
    customElements.define('mn-footer', /** @type {any} */ (class extends HTMLElement {
      connectedCallback() {
        var el = this;
        function render() {
          var badges = el.querySelector('.footer-badges');
          var html = FOOTER_HTML;
          if (badges) {
            html = html.replace(/<div class="footer-badges">[\s\S]*?<\/a>\s*<\/div>/, badges.outerHTML);
          }
          replaceWith(el, html);
        }
        // Children aren't parsed yet when the element connects during page load.
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', render, { once: true });
        } else {
          render();
        }
      }
    }));
  }

  window.addEventListener('resize', syncBannerHeight, { passive: true });
  window.addEventListener('load', syncBannerHeight, { once: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncBannerHeight);
  }

}());
