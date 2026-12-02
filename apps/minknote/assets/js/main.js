/* ============================================================
   MinkNote — main.js
   ① Nav: frosted-glass on scroll
   ② Mobile menu toggle
   ============================================================ */

(function () {
  'use strict';

  const nav     = document.getElementById('site-nav');
  const menuBtn = document.getElementById('menu-btn');
  const links   = document.getElementById('nav-links');

  /* ── ① Scroll-shrink / frosted glass ── */
  function handleScroll() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 36);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once immediately on load

  /* ── ② Mobile menu toggle ── */
  if (menuBtn && links) {

    menuBtn.addEventListener('click', function () {
      const isOpen = links.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));

      // Animate hamburger → X
      const spans = menuBtn.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu when a link is clicked
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.querySelectorAll('span').forEach(function (s) {
          s.style.transform = '';
          s.style.opacity   = '';
        });
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) {
        links.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.querySelectorAll('span').forEach(function (s) {
          s.style.transform = '';
          s.style.opacity   = '';
        });
      }
    });
  }

  /* ── ③ Feature detail keyboard navigation (← / →) ── */
  (function () {
    var prevLink = document.querySelector('.fd-nav-prev');
    var nextLink = document.querySelector('.fd-nav-next');
    if (!prevLink && !nextLink) return;

    function flash(el) {
      if (!el) return;
      el.classList.add('is-pressed');
      setTimeout(function () { el.classList.remove('is-pressed'); }, 180);
    }

    document.addEventListener('keydown', function (e) {
      // Don't fire when typing in an input or textarea
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('.fd-lightbox.is-open')) return;

      if (e.key === 'ArrowLeft' && prevLink) {
        flash(prevLink);
        setTimeout(function () { window.location.href = prevLink.href; }, 160);
      } else if (e.key === 'ArrowRight' && nextLink) {
        flash(nextLink);
        setTimeout(function () { window.location.href = nextLink.href; }, 160);
      }
    });
  }());

  /* ── ④ Active nav link (highlight current page) ── */
  (function () {
    const path = location.pathname.replace(/\/+$/, '');
    const page = path.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      const href = a.getAttribute('href') || '';
      const hrefPage = href.split('/').filter(Boolean).pop();
      const isDocs = href.indexOf('/docs') !== -1 && path.indexOf('/docs') !== -1;
      const isBlog = href.indexOf('/blog') !== -1 && path.indexOf('/blog') !== -1;
      if (isDocs || isBlog || hrefPage === page) {
        a.style.color      = 'var(--text)';
        a.style.fontWeight = '700';
      }
    });
  }());

  /* ── ⑤ Feature screenshot lightbox ── */
  (function () {
    var screenshots = document.querySelectorAll('.fd-screen-image');
    if (!screenshots.length) return;

    var prevLink = document.querySelector('.fd-nav-prev');
    var nextLink = document.querySelector('.fd-nav-next');

    var overlay = document.createElement('div');
    overlay.className = 'fd-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Screenshot preview');
    overlay.innerHTML = [
      '<button class="fd-lightbox-close" type="button" aria-label="Close screenshot preview">&times;</button>',
      '<a class="fd-lightbox-nav fd-lightbox-prev" aria-label="Previous feature screenshot" hidden>',
      '  <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>',
      '</a>',
      '<img class="fd-lightbox-image" alt="" />',
      '<a class="fd-lightbox-nav fd-lightbox-next" aria-label="Next feature screenshot" hidden>',
      '  <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>',
      '</a>'
    ].join('');
    document.body.appendChild(overlay);

    var closeBtn = overlay.querySelector('.fd-lightbox-close');
    var image = overlay.querySelector('.fd-lightbox-image');
    var prev = overlay.querySelector('.fd-lightbox-prev');
    var next = overlay.querySelector('.fd-lightbox-next');

    function setLightboxNav(previousHref, nextHref) {
      if (previousHref) {
        prev.href = previousHref;
        prev.hidden = false;
      } else {
        prev.removeAttribute('href');
        prev.hidden = true;
      }

      if (nextHref) {
        next.href = nextHref;
        next.hidden = false;
      } else {
        next.removeAttribute('href');
        next.hidden = true;
      }
    }

    setLightboxNav(prevLink && prevLink.href, nextLink && nextLink.href);

    function updateLightboxImage(src, alt, previousHref, nextHref) {
      image.src = src;
      image.alt = alt || '';
      setLightboxNav(previousHref, nextHref);
    }

    function navigateLightbox(url) {
      if (!url) return;

      fetch(url)
        .then(function (response) {
          if (!response.ok) throw new Error('Unable to load screenshot page');
          return response.text();
        })
        .then(function (html) {
          var parser = new DOMParser();
          var doc = parser.parseFromString(html, 'text/html');
          var screenshot = doc.querySelector('.fd-screen-image');
          if (!screenshot) throw new Error('No screenshot found');

          var pageUrl = new URL(url, window.location.href);
          var screenshotSrc = new URL(screenshot.getAttribute('src'), pageUrl).href;
          var previous = doc.querySelector('.fd-nav-prev');
          var following = doc.querySelector('.fd-nav-next');

          updateLightboxImage(
            screenshotSrc,
            screenshot.getAttribute('alt') || '',
            previous ? new URL(previous.getAttribute('href'), pageUrl).href : '',
            following ? new URL(following.getAttribute('href'), pageUrl).href : ''
          );
        })
        .catch(function () {
          // Stay in the lightbox if a neighbouring page cannot be loaded.
        });
    }

    function closeLightbox() {
      overlay.classList.remove('is-open');
      document.body.classList.remove('fd-lightbox-open');
      image.removeAttribute('src');
    }

    screenshots.forEach(function (screenshot) {
      screenshot.setAttribute('tabindex', '0');
      screenshot.setAttribute('role', 'button');
      screenshot.setAttribute('aria-label', 'Open screenshot full size');

      function openLightbox() {
        updateLightboxImage(
          screenshot.currentSrc || screenshot.src,
          screenshot.alt || '',
          prevLink && prevLink.href,
          nextLink && nextLink.href
        );
        overlay.classList.add('is-open');
        document.body.classList.add('fd-lightbox-open');
        closeBtn.focus();
      }

      screenshot.addEventListener('click', openLightbox);
      screenshot.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox();
        }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prev.addEventListener('click', function (event) {
      event.preventDefault();
      navigateLightbox(prev.href);
    });
    next.addEventListener('click', function (event) {
      event.preventDefault();
      navigateLightbox(next.href);
    });
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) closeLightbox();
    });
    document.addEventListener('keydown', function (event) {
      if (!overlay.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft' && prev.href) {
        event.preventDefault();
        navigateLightbox(prev.href);
      } else if (event.key === 'ArrowRight' && next.href) {
        event.preventDefault();
        navigateLightbox(next.href);
      }
    });
  }());

  /* ── ⑥ Demo video modal ── */
  (function () {
    var trigger = document.querySelector('.watch-demo-trigger');
    if (!trigger) return;

    var youtubeUrl = trigger.href;
    var videoId = '9tzgwwZOvaE';
    var embedUrl = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0';

    var overlay = document.createElement('div');
    overlay.className = 'demo-video-modal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'MinkNote demo video');
    overlay.innerHTML = [
      '<div class="demo-video-dialog">',
      '  <button type="button" class="demo-video-close" aria-label="Close demo video">&times;</button>',
      '  <div class="demo-video-wrap">',
      '    <iframe title="MinkNote demo on YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>',
      '  </div>',
      '  <div class="demo-video-actions">',
      '    <a href="' + youtubeUrl + '" class="btn btn-primary demo-video-youtube" target="_blank" rel="noopener">Watch on YouTube</a>',
      '  </div>',
      '</div>'
    ].join('');
    document.body.appendChild(overlay);

    var closeBtn = overlay.querySelector('.demo-video-close');
    var iframe = overlay.querySelector('iframe');

    function openModal() {
      iframe.src = embedUrl;
      overlay.classList.add('is-open');
      document.body.classList.add('demo-video-open');
      closeBtn.focus();
    }

    function closeModal() {
      overlay.classList.remove('is-open');
      document.body.classList.remove('demo-video-open');
      iframe.removeAttribute('src');
    }

    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      openModal();
    });

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) closeModal();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
    });
  }());

  /* ── Hero device switcher (Mac / iPhone / iPad) ── */
  (function initDeviceSwitch() {
    const tablist = document.querySelector('.device-switch');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('.device-tab'));

    function selectTab(selected, moveFocus) {
      tabs.forEach(function (tab) {
        const isSelected = tab === selected;
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        tab.classList.toggle('is-active', isSelected);
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.tabIndex = isSelected ? 0 : -1;
        if (panel) panel.classList.toggle('is-active', isSelected);
      });
      if (moveFocus) selected.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        selectTab(tab, false);
      });
      tab.addEventListener('keydown', function (event) {
        let next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === 'Home') next = tabs[0];
        else if (event.key === 'End') next = tabs[tabs.length - 1];
        if (!next) return;
        event.preventDefault();
        selectTab(next, true);
      });
    });
  }());

})();
