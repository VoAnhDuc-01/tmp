(function () {
  'use strict';

  /* Đổi nền header khi cuộn */
  function initStickyHeader() {
    const header = document.getElementById('site-header') || document.querySelector('.site-header');
    if (!header) return;

    const SCROLL_THRESHOLD = 50;
    let ticking = false;

    function updateHeaderState() {
      const isScrolled = window.scrollY > SCROLL_THRESHOLD;
      header.classList.toggle('scrolled', isScrolled);
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(updateHeaderState);
        ticking = true;
      }
    }

    updateHeaderState();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Menu trên điện thoại */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const closeBtn = document.getElementById('mobile-drawer-close');

    if (!toggleBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      if (overlay) overlay.classList.add('is-open');
      toggleBtn.classList.add('is-active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      if (overlay) overlay.classList.remove('is-open');
      toggleBtn.classList.remove('is-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    if (overlay) {
      overlay.addEventListener('click', closeDrawer);
    }

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1120 && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* Menu chọn ngôn ngữ */
  function initLanguageDropdown() {
    const switchers = document.querySelectorAll('.lang-switcher');

    function closeAllDropdowns(except = null) {
      switchers.forEach((switcher) => {
        if (switcher !== except) {
          switcher.classList.remove('is-open');
          const trigger = switcher.querySelector('.lang-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    switchers.forEach((switcher) => {
      const trigger = switcher.querySelector('.lang-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const willOpen = !switcher.classList.contains('is-open');
        closeAllDropdowns(switcher);
        switcher.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    });

    document.querySelectorAll('.lang-option[data-lang]').forEach((optionBtn) => {
      optionBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        const selectedLang = optionBtn.dataset.lang;
        if (typeof window.setLanguage === 'function') {
          window.setLanguage(selectedLang);
        }
        closeAllDropdowns();
      });
    });

    document.addEventListener('click', () => closeAllDropdowns());
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeAllDropdowns();
    });
  }

  /* Thông báo góc màn hình */
  const TOAST_ICONS = {
    success:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  function getOrCreateToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'false');
      document.body.appendChild(container);
    }
    return container;
  }

  window.showToast = function (message, type = 'info', duration = 3400) {
    const safeType = TOAST_ICONS[type] ? type : 'info';
    const container = getOrCreateToastContainer();

    const toast = document.createElement('div');
    toast.className = `toast toast-${safeType}`;
    toast.setAttribute('role', 'status');

    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">${TOAST_ICONS[safeType]}</span>
      <span class="toast-message"></span>
      <button type="button" class="toast-close" aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    `;
    toast.querySelector('.toast-message').textContent = String(message || '');

    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    let dismissTimer = null;
    function dismiss() {
      if (toast.classList.contains('is-leaving')) return;
      clearTimeout(dismissTimer);
      toast.classList.remove('is-visible');
      toast.classList.add('is-leaving');
      setTimeout(() => {
        if (toast.parentElement) toast.parentElement.removeChild(toast);
      }, 380);
    }

    toast.querySelector('.toast-close').addEventListener('click', dismiss);

    if (duration > 0) {
      dismissTimer = setTimeout(dismiss, duration);
      toast.addEventListener('mouseenter', () => clearTimeout(dismissTimer));
      toast.addEventListener('mouseleave', () => {
        dismissTimer = setTimeout(dismiss, 1600);
      });
    }

    return toast;
  };

  /* Đánh dấu mục menu hiện tại */
  function initActiveNavLink() {
    const bodyPage = (document.body.dataset.page || '').trim().toLowerCase();
    const audioRegion = (document.body.dataset.audioTrack || '').trim().toLowerCase();
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach((link) => {
      const navKey = (link.dataset.nav || '').trim().toLowerCase();
      const hrefFile = ((link.getAttribute('href') || '').split('/').pop() || '').toLowerCase();

      let isMatch = false;

      if (navKey && bodyPage && navKey === bodyPage) {
        isMatch = true;
      }
      else if (navKey && bodyPage === 'tour-detail' && audioRegion && navKey === audioRegion) {
        isMatch = true;
      }
      else if (hrefFile && hrefFile === currentFile) {
        isMatch = true;
      }

      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  /* Cập nhật giỏ hàng và tài khoản */

  window.updateCartBadge = function (count) {
    const badge = document.getElementById('cart-count');
    if (!badge) return;

    const safeCount = Math.max(0, parseInt(count, 10) || 0);
    badge.textContent = safeCount > 99 ? '99+' : String(safeCount);
    badge.classList.remove('is-bumped');
    void badge.offsetWidth;
    badge.classList.add('is-bumped');
    setTimeout(() => badge.classList.remove('is-bumped'), 260);
  };

  function initFooterNewsletter() {
    const form = document.getElementById('footer-newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const value = input ? input.value.trim() : '';
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      if (!isEmail) {
        const msg =
          typeof window.t === 'function'
            ? window.t('toast.newsletterInvalid')
            : 'Vui lòng nhập email hợp lệ.';
        window.showToast(msg, 'warning');
        if (input) input.focus();
        return;
      }

      const msg =
        typeof window.t === 'function'
          ? window.t('toast.newsletterSuccess')
          : 'Cảm ơn bạn đã đăng ký bản tin!';
      window.showToast(msg, 'success');
      form.reset();
    });
  }

  function hienTenDangNhap() {
    var ten = sessionStorage.getItem('tenDangNhap');
    if (!ten) {
      localStorage.removeItem('azure_vietnam_cart');
      localStorage.removeItem('azure_vietnam_voucher');
      localStorage.removeItem('azure_vietnam_wishlist');
      localStorage.removeItem('azure_vietnam_saved_vouchers');
      if (typeof window.updateCartBadge === 'function') window.updateCartBadge(0);
      return;
    }

    if (ten.length > 10) {
      ten = ten.slice(0, 6) + '...';
    }

    var fallbackCopy = {
      vi: {
        title: 'Xác nhận đăng xuất',
        message: 'Bạn có muốn đăng xuất không?',
        cancel: 'Hủy',
        confirm: 'Đăng xuất',
        toastSuccess: 'Đã đăng xuất thành công.'
      },
      en: {
        title: 'Confirm Sign Out',
        message: 'Are you sure you want to sign out of your account?',
        cancel: 'Cancel',
        confirm: 'Sign Out',
        toastSuccess: 'Signed out successfully.'
      },
      zh: {
        title: '确认退出登录',
        message: '您确定要退出当前账号吗？',
        cancel: '取消',
        confirm: '退出登录',
        toastSuccess: '已成功退出登录。'
      }
    };

    function getActiveLangCode() {
      var raw = '';
      if (typeof window.getCurrentLanguage === 'function') {
        raw = window.getCurrentLanguage();
      }
      if (!raw) {
        try {
          raw = localStorage.getItem('site_lang') || '';
        } catch (err) {
          raw = '';
        }
      }
      if (!raw) raw = document.documentElement.lang || 'vi';
      raw = String(raw).toLowerCase();
      if (raw.indexOf('zh') === 0) return 'zh';
      if (raw.indexOf('en') === 0) return 'en';
      return 'vi';
    }

    function getLogoutText(key, field) {
      var lang = getActiveLangCode();
      var fb = (fallbackCopy[lang] && fallbackCopy[lang][field]) || fallbackCopy.vi[field];
      if (typeof window.t === 'function') {
        var translated = window.t(key, fb);
        if (translated && translated !== key) return translated;
      }
      return fb;
    }

    var btns = document.querySelectorAll('#header-login-btn, .mobile-drawer a[href$="login.html"]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].innerText = ten;
      btns[i].removeAttribute('data-i18n');
      btns[i].onclick = function (e) {
        e.preventDefault();
        var old = document.getElementById('logout-box');
        if (old) old.remove();

        var titleText = getLogoutText('logout.title', 'title');
        var msgText = getLogoutText('logout.message', 'message');
        var cancelText = getLogoutText('logout.cancel', 'cancel');
        var confirmText = getLogoutText('logout.confirm', 'confirm');
        var toastText = getLogoutText('logout.toastSuccess', 'toastSuccess');

        var box = document.createElement('div');
        box.id = 'logout-box';
        box.className = 'logout-modal-overlay';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-labelledby', 'logout-modal-title');
        box.innerHTML =
          '<div class="logout-modal-card">' +
            '<h3 id="logout-modal-title" class="logout-modal-title">' + titleText + '</h3>' +
            '<p class="logout-modal-msg">' + msgText + '</p>' +
            '<div class="logout-modal-actions">' +
              '<button type="button" id="no-out" class="logout-btn-cancel">' + cancelText + '</button>' +
              '<button type="button" id="ok-out" class="logout-btn-confirm">' + confirmText + '</button>' +
            '</div>' +
          '</div>';

        function closeModal() {
          document.removeEventListener('keydown', onKeyDown);
          if (box && box.parentNode) box.remove();
        }

        function onKeyDown(evt) {
          if (evt.key === 'Escape') closeModal();
        }

        box.addEventListener('click', function (evt) {
          if (evt.target === box) closeModal();
        });
        document.addEventListener('keydown', onKeyDown);

        document.body.appendChild(box);
        document.getElementById('no-out').onclick = closeModal;
        document.getElementById('ok-out').onclick = function () {
          sessionStorage.removeItem('tenDangNhap');
          localStorage.removeItem('azure_vietnam_cart');
          localStorage.removeItem('azure_vietnam_voucher');
          localStorage.removeItem('azure_vietnam_wishlist');
          localStorage.removeItem('azure_vietnam_saved_vouchers');
          if (typeof window.updateCartBadge === 'function') window.updateCartBadge(0);
          closeModal();
          if (typeof window.showToast === 'function') {
            window.showToast(toastText, 'success');
          }
          setTimeout(function () {
            location.reload();
          }, 700);
        };
      };
    }
  }

  /* Gắn logo và biểu tượng trang */
  function initBrandLogoAndFavicon() {
    const root = document.body.dataset.root || '';
    const logoSrc = `${root}assets/images/logo.png`;

    let favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.rel = 'icon';
      favicon.type = 'image/png';
      document.head.appendChild(favicon);
    }
    favicon.href = logoSrc;

    document.querySelectorAll('.brand-mark').forEach((mark) => {
      mark.innerHTML = `<img src="${logoSrc}" alt="AZURE VIETNAM" class="brand-logo-img" />`;
    });
  }

  function bootstrap() {
    initBrandLogoAndFavicon();
    initStickyHeader();
    initMobileMenu();
    initLanguageDropdown();
    initActiveNavLink();
    initFooterNewsletter();
    hienTenDangNhap();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();

(function () {
  function syncDurationBadges() {
    const lang =
      (typeof window.getCurrentLanguage === 'function' ? window.getCurrentLanguage() : '') ||
      document.documentElement.lang ||
      localStorage.getItem('azure_lang') ||
      'vi';

    document.querySelectorAll('.tour-badge-duration').forEach((el) => {
      if (el.hasAttribute('data-i18n') || el.querySelector('[data-i18n]')) return;

      if (!el.dataset.durDays) {
        const match = el.textContent
          .trim()
          .match(/^(\d+)\s*(?:Ngày|Days?|N|D|天)\s*(\d+)\s*(?:Đêm|Nights?|Đ|N|晚)$/i);
        if (!match) return;
        el.dataset.durDays = match[1];
        el.dataset.durNights = match[2];
      }

      const d = Number(el.dataset.durDays);
      const n = Number(el.dataset.durNights);

      if (lang === 'en') {
        el.textContent = `${d} ${d === 1 ? 'Day' : 'Days'} ${n} ${n === 1 ? 'Night' : 'Nights'}`;
      } else if (lang === 'zh') {
        el.textContent = `${d}天${n}晚`;
      } else {
        el.textContent = `${d} Ngày ${n} Đêm`;
      }
    });
  }

  window.addEventListener('languageChanged', syncDurationBadges);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(syncDurationBadges, 0));
  } else {
    setTimeout(syncDurationBadges, 0);
  }
})();

(function () {
  'use strict';

  const REDUCED_MOTION =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let motionEngineActivated = false;
  let heroPrepared = false;
  let heroReleased = false;
  let preloaderEl = null;
  let isNavigatingAway = false;
  let heroQueuedItems = [];

  function createPreloaderDom() {
    if (preloaderEl && preloaderEl.isConnected) return preloaderEl;
    const existing = document.getElementById('az-preloader');
    if (existing) {
      preloaderEl = existing;
      return existing;
    }
    const mountTarget = document.body || document.documentElement;
    if (!mountTarget) return null;

    const root = (document.body && document.body.dataset && document.body.dataset.root) || '';
    const el = document.createElement('div');
    el.id = 'az-preloader';
    el.className = 'az-preloader';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <div class="az-preloader-inner">
        <span class="az-preloader-logo-wrap">
          <span class="az-preloader-spinner" aria-hidden="true"></span>
          <img src="${root}assets/images/logo.png" alt="AZURE VIETNAM" class="az-preloader-logo" loading="eager" decoding="async" />
          <span class="az-preloader-logo-fallback" aria-hidden="true">AV</span>
        </span>
        <span class="az-preloader-brand">AZURE VIETNAM</span>
        <span class="az-preloader-sub">CURATED JOURNEYS</span>
      </div>
    `;
    mountTarget.appendChild(el);
    preloaderEl = el;
    return el;
  }

  if (!REDUCED_MOTION) {
    createPreloaderDom();
  } else {
    document.documentElement.classList.add('az-page-ready');
  }

  document.addEventListener(
    'mousemove',
    (event) => {
      if (event.target && event.target.closest && event.target.closest('#regional-tours-section .tour-card')) {
        event.stopPropagation();
      }
    },
    true
  );

  const HERO_CHOREO_SELECTOR = [
    '.hero-eyebrow',
    '.hero-title',
    '.hero-subtitle',
    '.hero-actions',
    '.concierge-search-shell',
    '.region-hero-title',
    '.region-hero-quote',
    '.td-hero-title',
    '.td-hero-tagline',
    '.td-hero-frame'
  ].join(', ');

  const PARENT_WRAPPER_SELECTOR =
    '.editorial-block, .editorial-section .editorial-media, .editorial-section .editorial-text, .soul-heritage-strip, .culture-editorial-row, .td-sanc-split, .td-soul-story-grid, .brand-story-grid, .tour-grid';

  const SPLIT_ROW_SELECTOR =
    '.culture-editorial-row, .td-sanc-split, .td-soul-story-grid, .brand-story-grid';

  const CURTAIN_MEDIA_SELECTOR = [
    '.culture-media',
    '.td-hero-frame',
    '.scenic-stage',
    '.td-sanc-photo-main',
    '.td-sanc-photo-sub',
    '.td-soul-frame',
    '.brand-collage-main',
    '.brand-collage-sub'
  ].join(', ');

  function isUserLoggedIn() {
    try {
      return Boolean(sessionStorage.getItem('tenDangNhap'));
    } catch (e) {
      return false;
    }
  }

  /* Hiệu ứng mở đầu trang */
  function prepareHeroChoreography() {
    if (REDUCED_MOTION || heroPrepared || heroReleased) return;
    heroPrepared = true;
    const nodes = Array.from(document.querySelectorAll(HERO_CHOREO_SELECTOR)).filter(
      (el) => !el.closest('[hidden]') && el.dataset.azHeroDone !== '1'
    );
    heroQueuedItems = [];
    nodes.forEach((el, idx) => {
      const delay = Math.min(idx, 5) * 150;
      el.dataset.azMotionInit = '1';
      el.dataset.luxDelayMs = String(delay);
      el.style.setProperty('--lux-delay', `${delay}ms`);
      if (el.matches('.td-hero-frame')) {
        el.setAttribute('data-lux-motion', 'curtain');
      } else {
        el.setAttribute('data-lux-motion', 'hero');
      }
      heroQueuedItems.push(el);
    });
  }

  if (!REDUCED_MOTION && document.body) {
    prepareHeroChoreography();
  }

  function releaseHeroChoreography() {
    if (heroReleased) return;
    heroReleased = true;
    if (!heroQueuedItems.length) return;
    heroQueuedItems.forEach((el) => {
      const delay = parseInt(el.dataset.luxDelayMs || '0', 10) || 0;
      el.dataset.azHeroDone = '1';
      const runReveal = () => {
        requestAnimationFrame(() => {
          el.classList.add('is-visible');
          clearLuxAfterSettle(el, delay, el.getAttribute('data-lux-motion') === 'curtain' ? 1680 : 1320);
        });
      };

      if (el.getAttribute('data-lux-motion') === 'curtain') {
        waitForInnerImageThenReveal(el, runReveal);
      } else {
        runReveal();
      }
    });
    heroQueuedItems = [];
  }

  function forceShowAllHero() {
    heroReleased = true;
    document.querySelectorAll('[data-lux-motion="hero"], .td-hero-frame[data-lux-motion]').forEach((el) => {
      el.dataset.azHeroDone = '1';
      el.classList.add('is-visible');
      el.removeAttribute('data-lux-motion');
      el.style.removeProperty('--lux-delay');
    });
  }

  /* Màn hình chờ tải trang */
  function getSavedSiteLang() {
    try {
      const saved = (
        localStorage.getItem('site_lang') ||
        localStorage.getItem('azure_lang') ||
        'vi'
      ).toLowerCase();
      return saved === 'en' || saved === 'zh' ? saved : 'vi';
    } catch (e) {
      return 'vi';
    }
  }

  function createI18nReadyPromise() {
    const savedLang = getSavedSiteLang();
    if (savedLang === 'vi') return Promise.resolve();

    return new Promise((resolve) => {
      const finishAfterPaint = () => {
        requestAnimationFrame(() => resolve());
      };

      if (window.__azureI18nReady === true) {
        finishAfterPaint();
        return;
      }

      document.addEventListener('azure:i18n-ready', finishAfterPaint, { once: true });
    });
  }

  function isHomeEditorialPage() {
    return Boolean(
      (document.body && document.body.dataset && document.body.dataset.page === 'home') ||
      document.querySelector('.editorial-section')
    );
  }

  function createImagesReadyPromise() {
    const windowLoadPromise =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener('load', () => resolve(), { once: true });
          });

    const isHome = isHomeEditorialPage();
    const vh = window.innerHeight || 900;
    const imgSet = new Set();

    if (isHome) {
      document
        .querySelectorAll('.editorial-section img, .soul-trio-collage img, .regions-bento img, .tour-grid img')
        .forEach((img) => {
          if (!img.closest('#az-preloader') && !img.closest('[hidden]')) {
            imgSet.add(img);
          }
        });
    }

    document
      .querySelectorAll('.hero img, .region-hero img, .td-hero-frame img, .scenic-stage img, img')
      .forEach((img) => {
        if (imgSet.has(img)) return;
        if (img.closest('#az-preloader') || img.closest('[hidden]')) return;
        const rect = img.getBoundingClientRect();
        if (rect.top < vh * 3 && rect.bottom > -40) {
          imgSet.add(img);
        }
      });

    const priorityImgs = Array.from(imgSet);

    const imgDecodePromises = priorityImgs.map((img) => {
      if (img.loading === 'lazy' || img.getAttribute('loading') === 'lazy') {
        img.loading = 'eager';
        img.setAttribute('loading', 'eager');
      }
      img.decoding = 'async';

      return new Promise((resolve) => {
        let doneFlag = false;
        const finish = () => {
          if (doneFlag) return;
          doneFlag = true;
          resolve();
        };

        const decodeImg = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).then(finish);
          } else {
            finish();
          }
        };

        if (img.complete) {
          if (img.naturalWidth > 0) {
            decodeImg();
          } else {
            finish();
          }
          return;
        }

        img.addEventListener('load', decodeImg, { once: true });
        img.addEventListener('error', finish, { once: true });
      });
    });

    return Promise.all([windowLoadPromise, Promise.all(imgDecodePromises)]);
  }

  function createLogoReadyPromise() {
    const el = preloaderEl || document.getElementById('az-preloader');
    const img = el ? el.querySelector('.az-preloader-logo') : null;
    const wrap = el ? el.querySelector('.az-preloader-logo-wrap') : null;
    if (!img) return Promise.resolve();

    return new Promise((resolve) => {
      let settled = false;
      let timer = null;

      const finish = () => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        resolve();
      };

      const decodeAndFinish = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).then(finish);
        } else {
          finish();
        }
      };

      const showFallbackAndFinish = () => {
        if (wrap) wrap.classList.add('is-logo-error');
        finish();
      };

      timer = setTimeout(() => {
        if (!img.complete || img.naturalWidth === 0) {
          if (wrap) wrap.classList.add('is-logo-error');
        }
        finish();
      }, 2500);

      if (img.complete) {
        if (img.naturalWidth > 0) {
          decodeAndFinish();
        } else {
          showFallbackAndFinish();
        }
        return;
      }

      img.addEventListener('load', decodeAndFinish, { once: true });
      img.addEventListener('error', showFallbackAndFinish, { once: true });
    });
  }

  function removePreloaderDom() {
    if (preloaderEl && preloaderEl.parentElement) {
      preloaderEl.parentElement.removeChild(preloaderEl);
    }
    preloaderEl = null;
  }

  function initCurtainPreloaderAndNav(onCurtainLift) {
    if (REDUCED_MOTION) {
      document.documentElement.classList.add('az-page-ready');
      removePreloaderDom();
      onCurtainLift();
      return;
    }

    createPreloaderDom();

    let dismissed = false;

    function dissolvePreloader() {
      if (dismissed || isNavigatingAway) return;
      dismissed = true;

      document.documentElement.classList.add('az-page-ready');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (isNavigatingAway) return;
          const el = preloaderEl;
          if (!el) {
            onCurtainLift();
            return;
          }

          el.classList.add('is-content-out');

          setTimeout(() => {
            if (isNavigatingAway) return;
            el.classList.add('is-fading-out');
            onCurtainLift();

            let cleaned = false;
            const cleanup = () => {
              if (cleaned) return;
              cleaned = true;
              if (preloaderEl === el) {
                removePreloaderDom();
              } else if (el.parentElement) {
                el.parentElement.removeChild(el);
              }
            };

            el.addEventListener(
              'transitionend',
              (ev) => {
                if (ev.target === el && ev.propertyName === 'opacity') cleanup();
              },
              { once: true }
            );
            setTimeout(cleanup, 920);
          }, 140);
        });
      });
    }

    const isHome = isHomeEditorialPage();
    const minTimePromise = new Promise((resolve) => setTimeout(resolve, isHome ? 700 : 550));
    const maxTimeoutPromise = new Promise((resolve) => setTimeout(resolve, isHome ? 6000 : 4800));
    const logoReadyPromise = createLogoReadyPromise();
    const i18nReadyPromise = createI18nReadyPromise();
    const imagesReadyPromise = createImagesReadyPromise();

    Promise.race([
      Promise.all([logoReadyPromise, i18nReadyPromise, imagesReadyPromise, minTimePromise]),
      maxTimeoutPromise
    ]).then(dissolvePreloader);

    document.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download') || link.getAttribute('target') === '_blank') return;

      const rawHref = (link.getAttribute('href') || '').trim();
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      if (!/\.html(?:[?#].*)?$/i.test(rawHref)) return;

      try {
        const destUrl = new URL(rawHref, window.location.href);
        if (destUrl.origin !== window.location.origin) return;
        if (
          destUrl.pathname === window.location.pathname &&
          destUrl.search === window.location.search
        ) {
          return;
        }
      } catch (e) {
        return;
      }

      event.preventDefault();
      if (isNavigatingAway) return;
      isNavigatingAway = true;

      if (document.body) {
        document.body.style.transition = 'opacity 120ms ease';
        document.body.style.opacity = '0';
      }

      setTimeout(() => {
        window.location.href = rawHref;
      }, 120);
    });

    window.addEventListener('pageshow', (event) => {
      if (event.persisted || isNavigatingAway) {
        isNavigatingAway = false;
        document.documentElement.classList.add('az-page-ready');
        if (document.body) {
          document.body.style.transition = '';
          document.body.style.opacity = '1';
        }
        removePreloaderDom();
        forceShowAllHero();
        if (!motionEngineActivated) onCurtainLift();
      }
    });
  }

  /* Thanh tiến độ cuộn và nút lên đầu trang */
  function initScrollChromeAndParallax() {
    const progressWrap = document.createElement('div');
    progressWrap.id = 'azure-scroll-progress';
    progressWrap.className = 'azure-scroll-progress';
    progressWrap.setAttribute('aria-hidden', 'true');
    progressWrap.innerHTML = '<span class="azure-scroll-progress-bar"></span>';
    document.body.appendChild(progressWrap);
    const progressBar = progressWrap.querySelector('.azure-scroll-progress-bar');

    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const bttBtn = document.createElement('button');
    bttBtn.type = 'button';
    bttBtn.id = 'azure-back-to-top';
    bttBtn.className = 'azure-back-to-top';
    bttBtn.setAttribute('aria-label', 'Back to top');
    bttBtn.innerHTML = `
      <svg class="azure-btt-ring" viewBox="0 0 46 46" aria-hidden="true">
        <circle class="azure-btt-track" cx="23" cy="23" r="${radius}"></circle>
        <circle
          class="azure-btt-progress"
          cx="23"
          cy="23"
          r="${radius}"
          stroke-dasharray="${circumference.toFixed(2)}"
          stroke-dashoffset="${circumference.toFixed(2)}"
        ></circle>
      </svg>
      <svg class="azure-btt-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    `;
    document.body.appendChild(bttBtn);
    const bttCircle = bttBtn.querySelector('.azure-btt-progress');

    bttBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: REDUCED_MOTION ? 'auto' : 'smooth'
      });
    });

    const parallaxTargets = REDUCED_MOTION
      ? []
      : Array.from(document.querySelectorAll('.region-hero-img'));

    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (bttCircle) {
        const offset = circumference * (1 - ratio);
        bttCircle.style.strokeDashoffset = offset.toFixed(2);
      }

      bttBtn.classList.toggle('is-visible', scrollY > 320);

      if (parallaxTargets.length) {
        if (window.innerWidth >= 1024) {
          parallaxTargets.forEach((media) => {
            const parent = media.parentElement;
            const limit = parent ? parent.offsetHeight + 140 : 900;
            if (scrollY <= limit) {
              const shiftY = (scrollY * 0.15).toFixed(1);
              media.style.transform = `translate3d(0, ${shiftY}px, 0) scale(1.06)`;
            }
          });
        } else {
          parallaxTargets.forEach((media) => {
            if (media.style.transform) media.style.transform = '';
          });
        }
      }
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    updateOnScroll();
  }

  /* Hiệu ứng xuất hiện khi cuộn */
  let luxuryMotionObserver = null;
  let selfDrawLineObserver = null;

  function isExcludedMotionScope(el) {
    return Boolean(
      el.closest('[hidden]') ||
      el.closest('#az-preloader') ||
      el.closest('.lightbox-modal') ||
      el.closest('.site-header') ||
      el.closest('.mobile-drawer')
    );
  }

  function isAlreadyInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.height > 0 && rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
  }

  function clearLuxAfterSettle(el, delayMs, baseDurationMs) {
    let cleaned = false;
    const waitMs = Math.min(3400, (baseDurationMs || 1520) + (Number(delayMs) || 0) + 140);

    const finalize = () => {
      if (cleaned) return;
      cleaned = true;
      el.removeAttribute('data-lux-motion');
      el.removeAttribute('data-lux-curtain');
      el.classList.remove('is-visible');
      el.style.removeProperty('--lux-delay');
      el.style.willChange = 'auto';
    };

    const onEnd = (ev) => {
      if (ev.target !== el) return;
      if (ev.propertyName === 'transform' || ev.propertyName === 'opacity') {
        el.removeEventListener('transitionend', onEnd);
        finalize();
      }
    };

    el.addEventListener('transitionend', onEnd);
    setTimeout(() => {
      el.removeEventListener('transitionend', onEnd);
      finalize();
    }, waitMs);
  }

  function waitForInnerImageThenReveal(el, revealFn) {
    const img = el.querySelector('img');
    if (!img || (img.complete && img.naturalWidth > 0)) {
      revealFn();
      return;
    }

    let fired = false;
    function done() {
      if (fired) return;
      fired = true;
      revealFn();
    }

    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    setTimeout(done, 400);
  }

  function revealLuxElement(el) {
    const delayMs = parseInt(el.dataset.luxDelayMs || '0', 10) || 0;
    const motionType = el.getAttribute('data-lux-motion') || '';
    const isCurtain =
      motionType === 'curtain' ||
      motionType === 'trio-main' ||
      el.getAttribute('data-lux-curtain') === '1';
    const baseMs = isCurtain
      ? 1680
      : motionType === 'trio-float' || motionType === 'trio-sub-left' || motionType === 'trio-sub-right'
        ? 1560
        : motionType === 'soul-quote'
          ? 1460
          : 1420;

    const trigger = () => {
      el.classList.add('is-visible');
      clearLuxAfterSettle(el, delayMs, baseMs);
    };

    if (isCurtain) {
      waitForInnerImageThenReveal(el, trigger);
    } else {
      trigger();
    }
  }

  function ensureLuxuryObserver() {
    if (luxuryMotionObserver || !('IntersectionObserver' in window)) return luxuryMotionObserver;
    luxuryMotionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          revealLuxElement(el);
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -75px 0px',
        threshold: 0.14
      }
    );
    return luxuryMotionObserver;
  }

  function registerLuxItem(el, type, delayMs, withCurtain, forceAnimate) {
    if (!el || el.dataset.azMotionInit === '1') return;
    if (el.matches(PARENT_WRAPPER_SELECTOR)) return;
    if (isExcludedMotionScope(el)) return;

    el.dataset.azMotionInit = '1';

    if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
      return;
    }

    const safeDelay = Math.max(0, Number(delayMs) || 0);
    if (safeDelay > 0) {
      el.style.setProperty('--lux-delay', `${safeDelay}ms`);
      el.dataset.luxDelayMs = String(safeDelay);
    }

    el.setAttribute('data-lux-motion', type || 'card');
    if (withCurtain && type !== 'curtain') {
      el.setAttribute('data-lux-curtain', '1');
    }

    if (forceAnimate || isAlreadyInViewport(el)) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          revealLuxElement(el);
        });
      });
      return;
    }

    const obs = ensureLuxuryObserver();
    if (obs) obs.observe(el);
  }

  function assignRowCascade(nodes, motionType, forceAnimate) {
    const byParent = new Map();
    nodes.forEach((node) => {
      if (!node || node.dataset.azMotionInit === '1' || isExcludedMotionScope(node)) return;
      const parent = node.parentElement || document.body;
      if (!byParent.has(parent)) byParent.set(parent, []);
      byParent.get(parent).push(node);
    });

    byParent.forEach((items, parent) => {
      const section = parent.closest('section');
      const hasHeading = Boolean(
        section && section.querySelector('.section-header[data-lux-motion="heading"], .td-block-heading[data-lux-motion="heading"]')
      );

      const rows = [];
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        let targetRow = rows.find((r) => Math.abs(r.top - rect.top) < 44);
        if (!targetRow) {
          targetRow = { top: rect.top, els: [] };
          rows.push(targetRow);
        }
        targetRow.els.push({ el, left: rect.left });
      });

      rows.forEach((row, rowIdx) => {
        row.els.sort((a, b) => a.left - b.left);
        const headingLead = rowIdx === 0 && hasHeading ? 170 : 0;
        row.els.forEach((entry, colIdx) => {
          const delay = headingLead + Math.min(colIdx, 4) * 195;
          const isCurtain = entry.el.matches(CURTAIN_MEDIA_SELECTOR);
          const resolvedType = isCurtain ? 'curtain' : (motionType || 'card');
          registerLuxItem(entry.el, resolvedType, delay, isCurtain, forceAnimate);
        });
      });
    });
  }

  function initSelfDrawingLines() {
    if (REDUCED_MOTION || !('IntersectionObserver' in window)) return;
    const lineEls = document.querySelectorAll(
      '.section-eyebrow, .editorial-tag, .culture-kicker, .td-timeline'
    );
    if (!lineEls.length) return;

    if (!selfDrawLineObserver) {
      selfDrawLineObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('az-line-drawn');
            observer.unobserve(entry.target);
          });
        },
        { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.12 }
      );
    }

    lineEls.forEach((el) => {
      if (el.dataset.azLineInit === '1' || isExcludedMotionScope(el)) return;
      el.dataset.azLineInit = '1';
      el.classList.add('az-line-draw');
      if (isAlreadyInViewport(el)) {
        requestAnimationFrame(() => el.classList.add('az-line-drawn'));
      } else {
        selfDrawLineObserver.observe(el);
      }
    });
  }

  function initHeroVideoAutoPause() {
    const heroSection = document.querySelector('.hero-section');
    const video = heroSection
      ? heroSection.querySelector('.hero-video')
      : document.querySelector('.hero-video');
    if (!heroSection || !video || !('IntersectionObserver' in window)) return;

    const videoObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.05 }
    );

    videoObs.observe(heroSection);
  }

  function initHonVietMotion() {
    const soulSection = document.querySelector('.editorial-section');

    document.querySelectorAll('.editorial-quote').forEach((quote) => {
      if (quote.dataset.azMotionInit === '1' || isExcludedMotionScope(quote)) return;
      registerLuxItem(quote, 'soul-quote', 0, false, false);
    });

    if (!soulSection || REDUCED_MOTION || !('IntersectionObserver' in window)) return;

    const statsStrip = soulSection.querySelector('.soul-heritage-strip');
    if (statsStrip && statsStrip.dataset.azStripInit !== '1') {
      statsStrip.dataset.azStripInit = '1';
      const metrics = Array.from(statsStrip.querySelectorAll('.soul-metric-item')).filter(
        (m) => m.dataset.azMotionInit !== '1'
      );
      if (metrics.length) {
        metrics.forEach((metric, idx) => {
          const delay = idx * 165;
          metric.dataset.azMotionInit = '1';
          metric.dataset.luxDelayMs = String(delay);
          if (delay > 0) metric.style.setProperty('--lux-delay', `${delay}ms`);
          metric.setAttribute('data-lux-motion', 'card');
        });

        const revealStrip = () => {
          metrics.forEach((metric) => revealLuxElement(metric));
        };

        if (isAlreadyInViewport(statsStrip)) {
          requestAnimationFrame(() => requestAnimationFrame(revealStrip));
        } else {
          const stripObs = new IntersectionObserver(
            (entries, obs) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                obs.unobserve(entry.target);
                revealStrip();
              });
            },
            { threshold: 0.14, rootMargin: '0px 0px -50px 0px' }
          );
          stripObs.observe(statsStrip);
        }
      }
    }

    soulSection.querySelectorAll('.editorial-block').forEach((block) => {
      const isReverse = block.classList.contains('editorial-block-reverse');
      const collage = block.querySelector('.soul-trio-collage');

      if (collage && collage.dataset.azCollageInit !== '1') {
        collage.dataset.azCollageInit = '1';
        const isTrioReverse = collage.classList.contains('soul-trio-reverse');
        const mainFrame = collage.querySelector('.trio-frame-main');
        const subFrame = collage.querySelector('.trio-frame-sub');
        const floatFrame = collage.querySelector('.trio-frame-float');
        const trioItems = [];

        if (mainFrame && mainFrame.dataset.azMotionInit !== '1') {
          mainFrame.dataset.azMotionInit = '1';
          mainFrame.dataset.luxDelayMs = '0';
          mainFrame.setAttribute('data-lux-motion', 'trio-main');
          trioItems.push(mainFrame);
        }

        if (subFrame && subFrame.dataset.azMotionInit !== '1') {
          subFrame.dataset.azMotionInit = '1';
          subFrame.dataset.luxDelayMs = '220';
          subFrame.style.setProperty('--lux-delay', '220ms');
          subFrame.setAttribute('data-lux-motion', isTrioReverse ? 'trio-sub-left' : 'trio-sub-right');
          trioItems.push(subFrame);
        }

        if (floatFrame && floatFrame.dataset.azMotionInit !== '1') {
          floatFrame.dataset.azMotionInit = '1';
          floatFrame.dataset.luxDelayMs = '440';
          floatFrame.style.setProperty('--lux-delay', '440ms');
          floatFrame.setAttribute('data-lux-motion', 'trio-float');
          trioItems.push(floatFrame);
        }

        const revealCollage = () => {
          trioItems.forEach((frame) => revealLuxElement(frame));
        };

        if (trioItems.length) {
          if (isAlreadyInViewport(collage)) {
            requestAnimationFrame(() => requestAnimationFrame(revealCollage));
          } else {
            const trioObs = new IntersectionObserver(
              (entries, obs) => {
                entries.forEach((entry) => {
                  if (!entry.isIntersecting) return;
                  obs.unobserve(entry.target);
                  revealCollage();
                });
              },
              { threshold: 0.14, rootMargin: '0px 0px -65px 0px' }
            );
            trioObs.observe(collage);
          }
        }
      }

      const textCol = block.querySelector('.editorial-text');
      if (textCol) {
        const heading = textCol.querySelector('.editorial-heading');
        const body = textCol.querySelector('.editorial-body');
        if (heading) registerLuxItem(heading, 'soul-copy', 80, false, false);
        if (body) registerLuxItem(body, 'soul-copy', 180, false, false);

        const pillarList = textCol.querySelector('.soul-pillar-list');
        if (pillarList && pillarList.dataset.azPillarInit !== '1') {
          pillarList.dataset.azPillarInit = '1';
          const pillarType = isReverse ? 'soul-pillar-left' : 'soul-pillar-right';
          const pillars = Array.from(pillarList.querySelectorAll('.soul-pillar-item')).filter(
            (p) => p.dataset.azMotionInit !== '1'
          );

          if (pillars.length) {
            pillars.forEach((item, idx) => {
              const delay = idx * 180;
              item.dataset.azMotionInit = '1';
              item.dataset.luxDelayMs = String(delay);
              if (delay > 0) item.style.setProperty('--lux-delay', `${delay}ms`);
              item.setAttribute('data-lux-motion', pillarType);
            });

            const revealPillars = () => {
              pillars.forEach((item) => revealLuxElement(item));
            };

            if (isAlreadyInViewport(pillarList)) {
              requestAnimationFrame(() => requestAnimationFrame(revealPillars));
            } else {
              const pillarObs = new IntersectionObserver(
                (entries, obs) => {
                  entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    obs.unobserve(entry.target);
                    revealPillars();
                  });
                },
                { threshold: 0.14, rootMargin: '0px 0px -55px 0px' }
              );
              pillarObs.observe(pillarList);
            }
          }
        }
      }
    });
  }

  function initLuxuryMotion() {
    document.querySelectorAll(PARENT_WRAPPER_SELECTOR).forEach((wrapper) => {
      wrapper.style.opacity = '1';
      wrapper.style.transform = 'none';
    });

    initHonVietMotion();

    document.querySelectorAll('.section-header, .td-block-heading').forEach((heading) => {
      registerLuxItem(heading, 'heading', 0, false, false);
    });

    document.querySelectorAll(SPLIT_ROW_SELECTOR).forEach((row) => {
      if (isExcludedMotionScope(row)) return;
      const children = Array.from(row.children).filter(
        (c) => c.nodeType === 1 && !c.hasAttribute('hidden')
      );
      if (children.length < 2) return;

      const sorted = children
        .slice(0, 2)
        .map((el) => ({ el, left: el.getBoundingClientRect().left }))
        .sort((a, b) => a.left - b.left);

      sorted.forEach((item, sideIdx) => {
        const el = item.el;
        if (el.querySelector(CURTAIN_MEDIA_SELECTOR) && !el.matches(CURTAIN_MEDIA_SELECTOR)) {
          return;
        }
        const splitType = sideIdx === 0 ? 'split-left' : 'split-right';
        const hasCurtain = el.matches(CURTAIN_MEDIA_SELECTOR);
        registerLuxItem(el, splitType, sideIdx * 140, hasCurtain, false);
      });
    });

    const curtainNodes = Array.from(document.querySelectorAll(CURTAIN_MEDIA_SELECTOR));
    if (curtainNodes.length) {
      assignRowCascade(curtainNodes, 'curtain', false);
    }

    const cascadeSelectors = [
      '.regions-bento .bento-card',
      '.tour-grid .tour-card',
      '.soul-heritage-strip .soul-metric-item',
      '.soul-pillar-list .soul-pillar-item',
      '.editorial-quote',
      '.voucher-cta-card',
      '.culinary-grid .culinary-card',
      '.festival-grid .festival-card',
      '.lookbook-grid .lookbook-item',
      '.td-specs-grid .td-spec-card',
      '.td-overview-text',
      '.td-highlights-list .td-highlight-item',
      '.td-timeline .td-day-card',
      '.td-tabs-wrap',
      '.td-booking-card',
      '.td-amenity-grid .td-amenity-item',
      '.td-soul-heading',
      '.td-soul-para',
      '.td-soul-2x2-grid .td-compact-card',
      '.td-soul-culinary-grid .td-dish-card',
      '.td-touchpoints-grid .td-touchpoint-card',
      '.td-review-list .td-review-card',
      '.voucher-grid .voucher-ticket',
      '.mystery-gift-card',
      '.heritage-timeline .milestone-card',
      '.credentials-grid .credential-crest',
      '.leader-grid .leader-card',
      '.values-grid .value-card',
      '.contact-info-card',
      '.contact-form-card',
      '.cart-item-card',
      '.cart-summary-card',
      '.checkout-panel',
      '.faq-item',
      '.footer-grid > *'
    ];

    cascadeSelectors.forEach((selector) => {
      const nodes = Array.from(document.querySelectorAll(selector));
      if (nodes.length) assignRowCascade(nodes, 'card', false);
    });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      if (el.matches(PARENT_WRAPPER_SELECTOR)) return;
      if (el.querySelector('[data-az-motion-init="1"]')) return;
      registerLuxItem(el, 'card', 0, false, false);
    });

    initSelfDrawingLines();
  }

  function initDynamicGridCascade() {
    if (REDUCED_MOTION || typeof MutationObserver === 'undefined') return;
    ['search-results-grid', 'wishlist-items-grid'].forEach((gridId) => {
      const grid = document.getElementById(gridId);
      if (!grid) return;

      const mo = new MutationObserver(() => {
        const cards = Array.from(grid.querySelectorAll('.tour-card')).filter(
          (c) => c.dataset.azMotionInit !== '1'
        );
        if (!cards.length) return;
        cards.forEach((c) => {
          c.classList.remove('search-card-enter');
          c.style.removeProperty('animation-delay');
        });
        assignRowCascade(cards, 'card', true);
      });
      mo.observe(grid, { childList: true });
    });
  }

  /* Hiệu ứng thêm giỏ hàng và yêu thích */
  const CART_TRIGGER_SELECTOR =
    '.tour-add-cart-btn, .btn-add-to-cart, .btn-add-cart-quick, button[data-add-cart], #btn-add-to-cart, #btn-book-now, .js-wishlist-add-cart';

  let lastCartTriggerBtn = null;
  let lastCartTriggerAt = 0;
  let lastWishPending = null;
  let cartMotionBound = false;
  let wishlistMotionBound = false;

  function recordCartTrigger(event) {
    if (!isUserLoggedIn()) return;
    const btn = event.target && event.target.closest ? event.target.closest(CART_TRIGGER_SELECTOR) : null;
    if (!btn) return;
    lastCartTriggerBtn = btn;
    lastCartTriggerAt = Date.now();
  }

  function recordWishlistTrigger(event) {
    if (!isUserLoggedIn()) {
      lastWishPending = null;
      return;
    }
    const btn =
      event.target && event.target.closest
        ? event.target.closest('.tour-wishlist-btn, .btn-wishlist')
        : null;
    if (!btn) return;
    lastWishPending = {
      btn,
      wasActive: btn.classList.contains('is-active'),
      at: Date.now(),
      bursted: false
    };
  }

  function resolveFlyingTourImageSrc(sourceBtn, detailImage) {
    const rootPrefix = (document.body && document.body.dataset.root) || '';

    if (sourceBtn) {
      const cardImg = sourceBtn.closest('.tour-card, .wishlist-card')?.querySelector('img');
      if (cardImg) {
        const src = cardImg.currentSrc || cardImg.getAttribute('src') || '';
        if (src) return src;
      }
    }

    const heroImg = document.querySelector('.td-hero-frame img');
    if (heroImg) {
      const src = heroImg.currentSrc || heroImg.getAttribute('src') || '';
      if (src) return src;
    }

    if (detailImage) {
      const raw = String(detailImage).replace(/^(\.\.\/)+/, '');
      if (raw) {
        return /^https?:\/\//i.test(raw) ? raw : rootPrefix + raw;
      }
    }

    return '';
  }

  function initAddToCartMotion() {
    if (cartMotionBound) return;
    cartMotionBound = true;

    function pulseHeaderCart(cartBtn, count) {
      if (!cartBtn) return;
      cartBtn.classList.remove('az-cart-hit');
      void cartBtn.offsetWidth;
      cartBtn.classList.add('az-cart-hit');
      setTimeout(() => cartBtn.classList.remove('az-cart-hit'), 500);

      const rect = cartBtn.getBoundingClientRect();
      if (!rect.width) return;

      const plus = document.createElement('span');
      plus.className = 'az-cart-plus';
      plus.textContent = `+${Math.max(1, Number(count) || 1)}`;
      plus.style.left = `${(rect.left + rect.width / 2).toFixed(1)}px`;
      plus.style.top = `${Math.max(8, rect.top - 6).toFixed(1)}px`;
      document.body.appendChild(plus);
      setTimeout(() => {
        if (plus.parentElement) plus.parentElement.removeChild(plus);
      }, 820);
    }

    function triggerButtonRipple(btn) {
      if (!btn) return;
      btn.classList.remove('az-cart-added-btn');
      void btn.offsetWidth;
      btn.classList.add('az-cart-added-btn');
      const ripple = document.createElement('span');
      ripple.className = 'az-btn-ripple';
      ripple.setAttribute('aria-hidden', 'true');
      btn.appendChild(ripple);
      setTimeout(() => {
        btn.classList.remove('az-cart-added-btn');
        if (ripple.parentElement) ripple.parentElement.removeChild(ripple);
      }, 460);
    }

    window.addEventListener('azureCartAdded', (event) => {
      if (!isUserLoggedIn()) return;

      const detail = (event && event.detail) || {};
      const cartBtn = document.querySelector('.header-cart-btn');
      const sourceBtn = Date.now() - lastCartTriggerAt < 1200 ? lastCartTriggerBtn : null;

      if (sourceBtn) {
        triggerButtonRipple(sourceBtn);
      }

      if (REDUCED_MOTION || !cartBtn) {
        pulseHeaderCart(cartBtn, detail.count);
        return;
      }

      const endRect = cartBtn.getBoundingClientRect();
      const startRect = sourceBtn ? sourceBtn.getBoundingClientRect() : null;
      if (!endRect.width || !startRect || !startRect.width) {
        pulseHeaderCart(cartBtn, detail.count);
        return;
      }

      const startX = startRect.left + startRect.width / 2;
      const startY = startRect.top + startRect.height / 2;
      const endX = endRect.left + endRect.width / 2;
      const endY = endRect.top + endRect.height / 2;

      const peakLift = Math.min(130, Math.max(90, Math.abs(endX - startX) * 0.22 + 80));
      const ctrlX = (startX + endX) / 2;
      const ctrlY = Math.max(-40, Math.min(startY, endY) - peakLift);

      const imgSrc = resolveFlyingTourImageSrc(sourceBtn, detail.image);
      const flyer = document.createElement('div');
      flyer.className = 'az-fly-tour';
      flyer.setAttribute('aria-hidden', 'true');

      const fallbackSvg =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';

      if (imgSrc) {
        const thumb = document.createElement('img');
        thumb.src = imgSrc;
        thumb.alt = '';
        thumb.onerror = () => {
          flyer.innerHTML = fallbackSvg;
        };
        flyer.appendChild(thumb);
      } else {
        flyer.innerHTML = fallbackSvg;
      }

      document.body.appendChild(flyer);

      const steps = 16;
      const keyframes = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const inv = 1 - t;
        const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
        const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;

        let scale = 0.85;
        if (t <= 0.24) {
          scale = 0.85 + 0.33 * (t / 0.24);
        } else {
          scale = 1.18 - 0.93 * ((t - 0.24) / 0.76);
        }
        const opacity = t < 0.76 ? 1 : Math.max(0.12, 1 - ((t - 0.76) / 0.24) * 0.88);

        keyframes.push({
          transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
          opacity: Number(opacity.toFixed(2)),
          offset: Number(t.toFixed(3))
        });
      }

      const finishFly = () => {
        if (flyer.parentElement) flyer.parentElement.removeChild(flyer);
        pulseHeaderCart(cartBtn, detail.count);
      };

      if (typeof flyer.animate === 'function') {
        const anim = flyer.animate(keyframes, {
          duration: 750,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        });
        anim.onfinish = finishFly;
        anim.oncancel = finishFly;
      } else {
        flyer.style.transform = keyframes[keyframes.length - 1].transform;
        setTimeout(finishFly, 750);
      }
    });
  }

  function spawnWishlistBurst(btn) {
    const rect = btn.getBoundingClientRect();
    if (!rect.width) return;

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const container = document.createElement('div');
    container.className = 'az-wish-burst';
    container.setAttribute('aria-hidden', 'true');
    container.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;

    const ringRed = document.createElement('span');
    ringRed.className = 'az-wish-ring';
    container.appendChild(ringRed);

    const ringGold = document.createElement('span');
    ringGold.className = 'az-wish-ring az-wish-ring-gold';
    container.appendChild(ringGold);

    if (typeof ringRed.animate === 'function') {
      ringRed.animate(
        [
          { transform: 'scale(0.35)', opacity: 0.92 },
          { transform: 'scale(2.05)', opacity: 0 }
        ],
        { duration: 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
      ringGold.animate(
        [
          { transform: 'scale(0.35)', opacity: 0.88 },
          { transform: 'scale(2.4)', opacity: 0 }
        ],
        { duration: 560, delay: 80, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
    }

    const sparkColors = ['#E11D48', '#FB7185', 'var(--color-gold)'];
    for (let i = 0; i < 12; i++) {
      const spark = document.createElement('span');
      const isStar = i % 2 === 1;
      spark.className = isStar ? 'az-wish-spark az-wish-spark-star' : 'az-wish-spark';
      const size = isStar ? (i % 4 === 1 ? 10 : 8) : (i % 4 === 0 ? 6 : 5);
      const dist = isStar ? 46 + (i % 3) * 3 : 34 + (i % 3) * 4;
      const angleRad = ((i * 30 + 6) * Math.PI) / 180;
      const dx = Math.cos(angleRad) * dist;
      const dy = Math.sin(angleRad) * dist;
      const spin = isStar ? (i % 4 === 1 ? 95 : -95) : 45;

      spark.style.width = `${size}px`;
      spark.style.height = `${size}px`;
      spark.style.marginLeft = `${(-size / 2).toFixed(1)}px`;
      spark.style.marginTop = `${(-size / 2).toFixed(1)}px`;
      spark.style.backgroundColor = sparkColors[i % sparkColors.length];
      container.appendChild(spark);

      if (typeof spark.animate === 'function') {
        spark.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(0.35) rotate(0deg)', opacity: 1 },
            {
              transform: `translate3d(${(dx * 0.72).toFixed(1)}px, ${(dy * 0.72).toFixed(1)}px, 0) scale(1.18) rotate(${(spin * 0.6).toFixed(0)}deg)`,
              opacity: 1,
              offset: 0.5
            },
            {
              transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(0) rotate(${spin}deg)`,
              opacity: 0
            }
          ],
          { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
        );
      }
    }

    const floatHeart = document.createElement('span');
    floatHeart.className = 'az-wish-float-heart';
    floatHeart.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
    container.appendChild(floatHeart);

    if (typeof floatHeart.animate === 'function') {
      floatHeart.animate(
        [
          { transform: 'translate3d(0, -6px, 0) scale(0.9)', opacity: 1 },
          { transform: 'translate3d(0, -24px, 0) scale(1)', opacity: 1, offset: 0.45 },
          { transform: 'translate3d(0, -32px, 0) scale(0)', opacity: 0 }
        ],
        { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
    }

    document.body.appendChild(container);
    setTimeout(() => {
      if (container.parentElement) container.parentElement.removeChild(container);
    }, 700);
  }

  function tryFireWishlistBurst() {
    if (REDUCED_MOTION || !isUserLoggedIn() || !lastWishPending || lastWishPending.bursted) return;
    if (Date.now() - lastWishPending.at > 900) return;

    const btn = lastWishPending.btn;
    if (!lastWishPending.wasActive && btn && btn.isConnected && btn.classList.contains('is-active')) {
      lastWishPending.bursted = true;
      btn.classList.remove('az-heart-pop');
      void btn.offsetWidth;
      btn.classList.add('az-heart-pop');
      spawnWishlistBurst(btn);
      setTimeout(() => btn.classList.remove('az-heart-pop'), 580);
    }
  }

  function initWishlistHeartPop() {
    if (wishlistMotionBound) return;
    wishlistMotionBound = true;
    window.addEventListener('wishlistChanged', () => {
      tryFireWishlistBurst();
    });
  }

  document.addEventListener('pointerdown', recordCartTrigger, true);
  document.addEventListener('click', recordCartTrigger, true);
  document.addEventListener('pointerdown', recordWishlistTrigger, true);
  document.addEventListener(
    'click',
    (event) => {
      recordWishlistTrigger(event);
      setTimeout(tryFireWishlistBurst, 30);
    },
    true
  );
  initAddToCartMotion();
  initWishlistHeartPop();

  /* Hiệu ứng đếm số */
  function parseCounterText(rawText) {
    const trimmed = String(rawText || '').trim();
    const match = trimmed.match(/^([^\d]*)(\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) return null;

    const prefix = match[1];
    const numStr = match[2];
    const suffix = match[3];

    let sepChar = '';
    let decimals = 0;
    let target = 0;
    let padLen = 0;

    if (/^\d{1,3}([.,]\d{3})+$/.test(numStr)) {
      sepChar = numStr.includes('.') ? '.' : ',';
      target = parseInt(numStr.replace(/[.,]/g, ''), 10);
    } else if (/[.,]/.test(numStr)) {
      const decSep = numStr.includes('.') ? '.' : ',';
      decimals = numStr.split(decSep)[1].length;
      target = parseFloat(numStr.replace(',', '.'));
      sepChar = decSep === ',' ? ',' : '';
    } else {
      target = parseInt(numStr, 10);
      if (numStr.length > 1 && numStr.startsWith('0')) {
        padLen = numStr.length;
      }
    }

    if (Number.isNaN(target)) return null;
    return { prefix, target, suffix, decimals, sepChar, padLen };
  }

  function formatCounterValue(val, cfg) {
    let body = '';
    if (cfg.decimals > 0) {
      body = val.toFixed(cfg.decimals);
      if (cfg.sepChar === ',') body = body.replace('.', ',');
    } else {
      const intVal = Math.round(val);
      if (cfg.sepChar) {
        body = String(intVal).replace(/\B(?=(\d{3})+(?!\d))/g, cfg.sepChar);
      } else if (cfg.padLen > 0) {
        body = String(intVal).padStart(cfg.padLen, '0');
      } else {
        body = String(intVal);
      }
    }
    return cfg.prefix + body + cfg.suffix;
  }

  function initLuxuryCounters() {
    if (REDUCED_MOTION || !('IntersectionObserver' in window)) return;
    const nodes = document.querySelectorAll('.soul-metric-value, .metric-num, .td-soul-stat-num');
    if (!nodes.length) return;

    const counterObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);

          const cfg = parseCounterText(el.dataset.azCounterRaw || el.textContent);
          if (!cfg || cfg.target <= 0) return;

          const duration = 1400;
          const start = performance.now();

          function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = formatCounterValue(cfg.target * eased, cfg);
            if (p < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = formatCounterValue(cfg.target, cfg);
              el.dataset.azCounted = '1';
            }
          }

          requestAnimationFrame(step);
        });
      },
      { threshold: 0.25 }
    );

    nodes.forEach((el) => {
      if (
        el.classList.contains('js-counter') ||
        el.querySelector('.js-counter') ||
        el.dataset.azCounted === '1'
      ) {
        return;
      }
      const cfg = parseCounterText(el.textContent);
      if (!cfg) return;
      el.dataset.azCounterRaw = el.textContent.trim();
      counterObs.observe(el);
    });
  }

  window.refreshRevealObserver = initLuxuryMotion;

  function startLuxuryMotion() {
    prepareHeroChoreography();
    initScrollChromeAndParallax();
    initHeroVideoAutoPause();
    initDynamicGridCascade();

    initCurtainPreloaderAndNav(() => {
      if (motionEngineActivated) return;
      motionEngineActivated = true;
      releaseHeroChoreography();
      initLuxuryMotion();
      initLuxuryCounters();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startLuxuryMotion);
  } else {
    startLuxuryMotion();
  }
})();
