(function () {
  'use strict';

  const KEY_IS_PLAYING = 'azure_audio_playing';
  const KEY_VOLUME = 'azure_audio_volume';
  const DEFAULT_VOLUME = 0.45;

  /* Đọc và lưu trạng thái nhạc */
  function readStorage(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch (e) {
    }
  }

  function clampVolume(val) {
    const num = Number(val);
    if (Number.isNaN(num)) return DEFAULT_VOLUME;
    return Math.min(1, Math.max(0, num));
  }

  /* Trình phát nhạc nền */
  function initAudioEngine() {
    const body = document.body;
    const pill = document.getElementById('music-pill');
    if (!body || !pill) return;

    const playBtn = document.getElementById('music-toggle-btn');
    const volumeSlider = document.getElementById('music-volume-slider');
    const trackTitleEl = document.getElementById('music-track-title');
    const statusLabelEl = document.getElementById('music-status-label');

    const rawRoot = (body.dataset.root || '').trim();
    const rootPrefix = rawRoot && !rawRoot.endsWith('/') ? rawRoot + '/' : rawRoot;

    const pageType = (body.dataset.page || '').trim().toLowerCase();
    const explicitTrack = (body.dataset.audioTrack || '').trim().toLowerCase();
    const regionTracks = ['home', 'bac', 'trung', 'nam'];

    let activeTrackKey = '';
    if (regionTracks.includes(pageType)) {
      activeTrackKey = pageType;
    } else if (regionTracks.includes(explicitTrack)) {
      activeTrackKey = explicitTrack;
    }

    if (!activeTrackKey) {
      pill.classList.add('is-hidden');
      pill.setAttribute('aria-hidden', 'true');
      return;
    }

    let targetVolume = clampVolume(readStorage(KEY_VOLUME, DEFAULT_VOLUME));
    const savedPlayState = readStorage(KEY_IS_PLAYING, null);
    let wantsPlaying = savedPlayState === null ? true : savedPlayState === 'true';

    let isTransitioning = false;
    let fadeRafId = null;
    let unlockBound = false;

    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    if (volumeSlider) {
      volumeSlider.value = String(targetVolume);
    }

    function getCurrentLangSafe() {
      if (typeof window.getCurrentLanguage === 'function') {
        return window.getCurrentLanguage();
      }
      return readStorage('site_lang', 'vi');
    }

    function resolveTrackSrc(trackKey, lang) {
      if (trackKey === 'home') {
        const safeLang = ['vi', 'en', 'zh'].includes(lang) ? lang : 'vi';
        return `${rootPrefix}assets/audio/hello-${safeLang}.mp3`;
      }
      return `${rootPrefix}assets/audio/${trackKey}.mp3`;
    }

    function updateTrackInfoUI() {
      const keyMap = {
        home: 'music.track.home',
        bac: 'music.track.bac',
        trung: 'music.track.trung',
        nam: 'music.track.nam'
      };
      const titleKey = keyMap[activeTrackKey] || 'music.track.home';
      const translatedTitle =
        typeof window.t === 'function' ? window.t(titleKey) : 'Azure Vietnam';

      if (trackTitleEl) {
        trackTitleEl.setAttribute('data-i18n', titleKey);
        trackTitleEl.textContent = translatedTitle;

        trackTitleEl.classList.remove('is-scrolling');
        requestAnimationFrame(() => {
          const viewport = trackTitleEl.parentElement;
          if (viewport && trackTitleEl.scrollWidth > viewport.clientWidth + 4) {
            trackTitleEl.classList.add('is-scrolling');
          }
        });
      }
    }

    function updatePlayerVisualState(state) {
      pill.classList.toggle('is-playing', state === 'playing');
      pill.classList.toggle('needs-interaction', state === 'blocked');

      if (playBtn) {
        playBtn.setAttribute('aria-pressed', String(state === 'playing'));
      }

      if (statusLabelEl) {
        const statusKey =
          state === 'playing'
            ? 'music.playing'
            : state === 'blocked'
            ? 'music.tapToPlay'
            : 'music.paused';
        statusLabelEl.setAttribute('data-i18n', statusKey);
        if (typeof window.t === 'function') {
          statusLabelEl.textContent = window.t(statusKey);
        }
      }
    }

    /* Tăng giảm âm lượng mượt */
    function cancelActiveFade() {
      if (fadeRafId !== null) {
        cancelAnimationFrame(fadeRafId);
        fadeRafId = null;
      }
    }

    function fadeVolumeTo(destination, durationMs) {
      cancelActiveFade();

      const startVol = audio.volume;
      const endVol = clampVolume(destination);

      if (durationMs <= 0 || Math.abs(endVol - startVol) < 0.002) {
        audio.volume = endVol;
        return Promise.resolve();
      }

      return new Promise((resolve) => {
        const startTime = performance.now();

        function step(now) {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          audio.volume = clampVolume(startVol + (endVol - startVol) * eased);

          if (progress < 1) {
            fadeRafId = requestAnimationFrame(step);
          } else {
            audio.volume = endVol;
            fadeRafId = null;
            resolve();
          }
        }

        fadeRafId = requestAnimationFrame(step);
      });
    }

    /* Điều khiển phát và tạm dừng */
    function unbindAutoplayUnlock() {
      if (!unlockBound) return;
      unlockBound = false;
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
      window.removeEventListener('scroll', handleScrollUnlock, { passive: true });
    }

    function handleFirstInteraction(event) {
      if (playBtn && playBtn.contains(event.target)) {
        unbindAutoplayUnlock();
        return;
      }
      if (!wantsPlaying || !audio.paused) {
        unbindAutoplayUnlock();
        return;
      }
      attemptPlay(1200, false).then((ok) => {
        if (ok) unbindAutoplayUnlock();
      });
    }

    function handleScrollUnlock() {
      if (!wantsPlaying || !audio.paused) {
        unbindAutoplayUnlock();
        return;
      }
      attemptPlay(1200, false).then((ok) => {
        if (ok) unbindAutoplayUnlock();
      });
    }

    function bindAutoplayUnlock() {
      if (unlockBound) return;
      unlockBound = true;
      window.addEventListener('click', handleFirstInteraction, true);
      window.addEventListener('touchstart', handleFirstInteraction, true);
      window.addEventListener('keydown', handleFirstInteraction, true);
      window.addEventListener('scroll', handleScrollUnlock, { passive: true });
    }

    async function attemptPlay(fadeInMs = 1500, persist = true) {
      if (persist) {
        wantsPlaying = true;
        writeStorage(KEY_IS_PLAYING, 'true');
      }

      try {
        audio.volume = 0;
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          await playPromise;
        }
        unbindAutoplayUnlock();
        updatePlayerVisualState('playing');
        await fadeVolumeTo(targetVolume, fadeInMs);
        return true;
      } catch (err) {
        audio.pause();
        updatePlayerVisualState('blocked');
        bindAutoplayUnlock();
        return false;
      }
    }

    async function pauseAudio(fadeOutMs = 300, persist = true) {
      if (persist) {
        wantsPlaying = false;
        writeStorage(KEY_IS_PLAYING, 'false');
      }
      unbindAutoplayUnlock();

      if (!audio.paused) {
        await fadeVolumeTo(0, fadeOutMs);
        audio.pause();
      }
      updatePlayerVisualState('paused');
    }

    async function togglePlayPause() {
      if (isTransitioning) return;
      if (audio.paused) {
        await attemptPlay(900, true);
      } else {
        await pauseAudio(320, true);
      }
    }

    /* Đổi nhạc theo ngôn ngữ ở trang chủ */
    async function handleLanguageChanged(event) {
      const nextLang = (event && event.detail && event.detail.lang) || getCurrentLangSafe();
      updateTrackInfoUI();

      if (activeTrackKey !== 'home') return;

      const nextSrc = resolveTrackSrc('home', nextLang);
      const currentFullUrl = audio.src;
      const resolvedNextUrl = new URL(nextSrc, window.location.href).href;
      if (currentFullUrl === resolvedNextUrl) return;

      const wasPlaying = !audio.paused;
      isTransitioning = true;

      if (wasPlaying) {
        await fadeVolumeTo(0, 400);
        const previousTime = audio.currentTime;
        audio.pause();
        audio.src = nextSrc;
        audio.load();

        await new Promise((resolve) => {
          let settled = false;
          const done = () => {
            if (settled) return;
            settled = true;
            resolve();
          };
          audio.addEventListener(
            'loadedmetadata',
            () => {
              if (
                Number.isFinite(audio.duration) &&
                previousTime > 0 &&
                previousTime < audio.duration - 2
              ) {
                try {
                  audio.currentTime = previousTime;
                } catch (e) {
                }
              }
              done();
            },
            { once: true }
          );
          audio.addEventListener('error', done, { once: true });
          setTimeout(done, 500);
        });

        isTransitioning = false;
        await attemptPlay(800, false);
      } else {
        audio.src = nextSrc;
        audio.load();
        isTransitioning = false;
      }
    }

    function bindInternalNavigationFade() {
      document.addEventListener('click', (event) => {
        if (event.defaultPrevented) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }

        const anchor = event.target.closest('a[href]');
        if (!anchor) return;

        const rawHref = anchor.getAttribute('href');
        if (
          !rawHref ||
          rawHref.startsWith('#') ||
          rawHref.startsWith('mailto:') ||
          rawHref.startsWith('tel:') ||
          rawHref.startsWith('javascript:') ||
          anchor.hasAttribute('download') ||
          anchor.target === '_blank'
        ) {
          return;
        }

        let targetUrl;
        try {
          targetUrl = new URL(anchor.href, window.location.href);
        } catch (e) {
          return;
        }

        if (targetUrl.origin !== window.location.origin) return;
        if (
          targetUrl.pathname === window.location.pathname &&
          targetUrl.search === window.location.search &&
          targetUrl.hash
        ) {
          return;
        }

        if (!audio.paused && audio.volume > 0.01) {
          event.preventDefault();
          fadeVolumeTo(0, 250).finally(() => {
            window.location.href = targetUrl.href;
          });
        }
      });
    }

    /* Gắn sự kiện nút điều khiển nhạc */
    if (playBtn) {
      playBtn.addEventListener('click', togglePlayPause);
    }

    if (volumeSlider) {
      volumeSlider.addEventListener('input', (event) => {
        targetVolume = clampVolume(event.target.value);
        writeStorage(KEY_VOLUME, targetVolume);
        cancelActiveFade();
        if (!audio.paused) {
          audio.volume = targetVolume;
        }
      });
    }

    audio.addEventListener('error', () => {
      updatePlayerVisualState('paused');
    });

    window.addEventListener('languageChanged', handleLanguageChanged);
    bindInternalNavigationFade();

    const initialLang = getCurrentLangSafe();
    audio.src = resolveTrackSrc(activeTrackKey, initialLang);
    updateTrackInfoUI();

    if (wantsPlaying) {
      attemptPlay(1500, false);
    } else {
      updatePlayerVisualState('paused');
    }

    window.AudioEngine = {
      play: (fadeMs = 1000) => attemptPlay(fadeMs, true),
      pause: (fadeMs = 300) => pauseAudio(fadeMs, true),
      toggle: togglePlayPause,
      setVolume: (vol) => {
        targetVolume = clampVolume(vol);
        writeStorage(KEY_VOLUME, targetVolume);
        if (volumeSlider) volumeSlider.value = String(targetVolume);
        if (!audio.paused) audio.volume = targetVolume;
      },
      getState: () => ({
        isPlaying: !audio.paused,
        volume: targetVolume,
        track: activeTrackKey,
        src: audio.src
      })
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAudioEngine);
  } else {
    initAudioEngine();
  }
})();
