/* ==========================================================================
   SANCKTUM ALKTAR - CINEMATIC BACKGROUND ENGINE
   Pure Liquid Glass & Dark Magic (No Emojis, No Neon Colors)
   ========================================================================== */

class BackgroundEngine {
  constructor() {
    this.mode1Categories = {};
    this.mode2Categories = {};
    this.categories = {};
    this.currentMode = localStorage.getItem('sancktum_bg_mode') || 'mode1';
    this.currentCategory = '';
    this.currentImages = [];
    this.currentIndex = 0;
    this.slideTimeout = null;
    this.cleanupTimeout = null;
    this.displayDuration = 3000; // 3 segundos por imagem
    this.maxVideoDuration = 10000; // Máximo de 10 segundos por vídeo
    this.isPaused = false;

    this.dimOpacity = 0.52; // Escurecimento padrão para contraste sagrado
    this.blurAmount = 0; // Blur padrão

    this.container = null;
    this.layerA = null;
    this.layerB = null;
    this.dimOverlay = null;
    this.activeLayer = 'A';

    this.initDOM();
    this.loadBackgroundsData();
    this.initEvents();
  }

  initDOM() {
    this.container = document.getElementById('cinematic-bg-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'cinematic-bg-container';
      document.body.prepend(this.container);
    }

    this.container.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 0;
      overflow: hidden;
      pointer-events: none;
    `;

    this.container.innerHTML = `
      <div id="bg-layer-a" class="bg-cinematic-layer">
        <div class="bg-ambient-fill"></div>
        <img class="bg-main-image" alt="" decoding="async" />
        <video class="bg-main-video" muted playsinline preload="auto"></video>
      </div>
      <div id="bg-layer-b" class="bg-cinematic-layer">
        <div class="bg-ambient-fill"></div>
        <img class="bg-main-image" alt="" decoding="async" />
        <video class="bg-main-video" muted playsinline preload="auto"></video>
      </div>
      <div id="bg-dim-overlay"></div>
    `;

    this.layerA = document.getElementById('bg-layer-a');
    this.layerB = document.getElementById('bg-layer-b');
    this.dimOverlay = document.getElementById('bg-dim-overlay');
    this.updateDimOverlay();
  }

  updateDimOverlay() {
    if (this.dimOverlay) {
      const alpha = this.dimOpacity;
      const alphaEdge = Math.min(0.98, alpha + 0.35);
      this.dimOverlay.style.background = `radial-gradient(circle at center, rgba(4, 4, 6, ${alpha * 0.7}) 0%, rgba(4, 4, 6, ${alpha}) 65%, rgba(2, 2, 4, ${alphaEdge}) 100%)`;
    }
  }

  async loadBackgroundsData() {
    try {
      const response = await fetch('assets/data/backgrounds.json');
      const data = await response.json();
      this.mode1Categories = data.categories || {};
      this.mode2Categories = data.imagekitGalleries || {};

      if (this.currentMode === 'mode2' && Object.keys(this.mode2Categories).length === 0) {
        this.currentMode = 'mode1';
      }

      this.setMode(this.currentMode, { initial: true });
    } catch (e) {
      console.warn('Carregamento de backgrounds:', e);
    }
  }

  shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  isVideoUrl(url) {
    return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url || '');
  }

  setMode(mode, options = {}) {
    const targetMode = mode === 'mode2' && Object.keys(this.mode2Categories).length > 0 ? 'mode2' : 'mode1';
    this.currentMode = targetMode;
    localStorage.setItem('sancktum_bg_mode', targetMode);

    this.categories = targetMode === 'mode2' ? this.mode2Categories : this.mode1Categories;

    const modeSelect = document.getElementById('bg-mode-select');
    if (modeSelect && modeSelect.value !== targetMode) {
      modeSelect.value = targetMode;
    }
    const modeVal = document.getElementById('bg-mode-val');
    if (modeVal) {
      modeVal.textContent = targetMode === 'mode2' ? 'Mode 2' : 'Mode 1';
    }

    const catNames = Object.keys(this.categories);
    if (catNames.length === 0) return;

    const savedCat = localStorage.getItem(`sancktum_bg_cat_${targetMode}`);
    const chosenCat = savedCat && this.categories[savedCat]?.length
      ? savedCat
      : (options.initial && targetMode === 'mode1'
        ? catNames[Math.floor(Math.random() * catNames.length)]
        : catNames[0]);

    this.setCategory(chosenCat);
    this.populateCategoryOptions(catNames);
  }

  setCategory(categoryName) {
    if (!this.categories[categoryName] || this.categories[categoryName].length === 0) return;

    this.currentCategory = categoryName;
    localStorage.setItem(`sancktum_bg_cat_${this.currentMode}`, categoryName);
    this.currentImages = this.shuffleArray(this.categories[categoryName]);
    this.currentIndex = 0;

    const select = document.getElementById('bg-category-select');
    if (select && select.value !== categoryName) {
      select.value = categoryName;
    }

    this.startSlideshow();
  }

  clearSlideTimer() {
    if (this.slideTimeout) {
      clearTimeout(this.slideTimeout);
      this.slideTimeout = null;
    }
  }

  scheduleNext(delayMs) {
    this.clearSlideTimer();
    if (this.isPaused) return;
    this.slideTimeout = setTimeout(() => {
      this.showNextImage();
    }, delayMs);
  }

  updatePauseUI() {
    const btn = document.getElementById('bg-pause-toggle-btn');
    const status = document.getElementById('bg-pause-status');
    if (btn) {
      btn.textContent = this.isPaused ? 'Retomar Slides' : 'Pausar Slides';
    }
    if (status) {
      status.textContent = this.isPaused ? 'Pausado' : 'Reproduzindo';
    }
  }

  startSlideshow() {
    this.clearSlideTimer();
    this.isPaused = false;
    this.updatePauseUI();
    this.showNextImage();
  }

  pauseSlideshow() {
    this.isPaused = true;
    this.clearSlideTimer();
    [this.layerA, this.layerB].forEach((layer) => {
      const vid = layer?.querySelector('.bg-main-video');
      if (vid && !vid.paused) {
        vid.pause();
      }
    });
    this.updatePauseUI();
  }

  resumeSlideshow() {
    if (!this.isPaused && this.slideTimeout) return;
    this.isPaused = false;
    this.updatePauseUI();

    const activeEl = this.activeLayer === 'A' ? this.layerA : this.layerB;
    const activeVid = activeEl?.querySelector('.bg-main-video.is-active');
    if (activeVid && activeVid.src) {
      const elapsedMs = (activeVid.currentTime || 0) * 1000;
      const vidDurationMs = Number.isFinite(activeVid.duration) && activeVid.duration > 0
        ? Math.min(activeVid.duration * 1000, this.maxVideoDuration)
        : this.maxVideoDuration;
      const remainingMs = Math.max(400, vidDurationMs - elapsedMs);
      activeVid.play().catch(() => {});
      this.scheduleNext(remainingMs);
    } else {
      this.scheduleNext(this.displayDuration);
    }
  }

  togglePause() {
    if (this.isPaused) {
      this.resumeSlideshow();
    } else {
      this.pauseSlideshow();
    }
  }

  applyAdaptiveFit(mediaEl, mediaW, mediaH) {
    if (!mediaEl || !mediaW || !mediaH) return;
    const mediaRatio = mediaW / mediaH;
    const viewRatio = window.innerWidth / Math.max(1, window.innerHeight);
    const mismatch = Math.max(mediaRatio / viewRatio, viewRatio / mediaRatio);

    if (mismatch <= 1.45) {
      mediaEl.style.objectFit = 'cover';
      mediaEl.style.objectPosition = mediaRatio < 1 ? 'center 25%' : 'center center';
    } else {
      mediaEl.style.objectFit = 'contain';
      mediaEl.style.objectPosition = 'center center';
    }
  }

  resetVideoElement(videoEl) {
    if (!videoEl) return;
    videoEl.onloadedmetadata = null;
    videoEl.onended = null;
    videoEl.onerror = null;
    videoEl.pause();
    videoEl.classList.remove('is-active');
    videoEl.removeAttribute('src');
    videoEl.load();
  }

  showNextImage() {
    if (!this.currentImages || !this.currentImages.length) return;
    this.clearSlideTimer();

    if (this.currentIndex >= this.currentImages.length) {
      this.currentImages = this.shuffleArray(this.currentImages);
      this.currentIndex = 0;
    }

    const mediaUrl = this.currentImages[this.currentIndex];
    this.currentIndex += 1;

    const nextLayer = this.activeLayer === 'A' ? this.layerB : this.layerA;
    const prevLayer = this.activeLayer === 'A' ? this.layerA : this.layerB;
    const nextSide = this.activeLayer === 'A' ? 'B' : 'A';

    const ambient = nextLayer.querySelector('.bg-ambient-fill');
    const imgEl = nextLayer.querySelector('.bg-main-image');
    const vidEl = nextLayer.querySelector('.bg-main-video');
    if (!imgEl || !vidEl) return;

    const crossfadeToNext = () => {
      nextLayer.style.opacity = '1';
      prevLayer.style.opacity = '0';
      this.activeLayer = nextSide;

      if (this.cleanupTimeout) clearTimeout(this.cleanupTimeout);
      this.cleanupTimeout = setTimeout(() => {
        this.resetVideoElement(prevLayer.querySelector('.bg-main-video'));
      }, 1300);
    };

    if (this.isVideoUrl(mediaUrl)) {
      imgEl.onload = null;
      imgEl.classList.add('is-hidden');
      if (ambient) {
        ambient.style.backgroundImage = 'none';
        ambient.style.backgroundColor = '#040406';
      }

      this.resetVideoElement(vidEl);
      vidEl.classList.add('is-active');
      vidEl.style.filter = `blur(${this.blurAmount}px)`;
      vidEl.muted = true;
      vidEl.playsInline = true;
      vidEl.loop = false;

      let started = false;
      const startVideoPlayback = () => {
        if (started) return;
        started = true;
        this.applyAdaptiveFit(vidEl, vidEl.videoWidth, vidEl.videoHeight);
        crossfadeToNext();

        if (!this.isPaused) {
          vidEl.play().catch(() => {
            this.scheduleNext(1500);
          });
          const durSec = vidEl.duration;
          if (Number.isFinite(durSec) && durSec > 0 && durSec <= 10) {
            this.scheduleNext((durSec + 0.5) * 1000);
          } else {
            this.scheduleNext(this.maxVideoDuration);
          }
        }
      };

      vidEl.onloadedmetadata = startVideoPlayback;
      vidEl.onended = () => {
        if (!this.isPaused) {
          this.showNextImage();
        }
      };
      vidEl.onerror = () => {
        if (!this.isPaused) {
          this.scheduleNext(500);
        }
      };

      vidEl.src = mediaUrl;
      vidEl.load();
      if (vidEl.readyState >= 1) {
        startVideoPlayback();
      }
      return;
    }

    // Imagem estática
    this.resetVideoElement(vidEl);
    imgEl.classList.remove('is-hidden');
    if (ambient) {
      ambient.style.backgroundColor = 'transparent';
      ambient.style.backgroundImage = `url('${mediaUrl}')`;
    }
    imgEl.style.filter = `blur(${this.blurAmount}px)`;

    const revealImage = () => {
      this.applyAdaptiveFit(imgEl, imgEl.naturalWidth, imgEl.naturalHeight);
      crossfadeToNext();
      this.scheduleNext(this.displayDuration);
    };

    imgEl.onload = revealImage;
    imgEl.onerror = () => {
      if (!this.isPaused) {
        this.scheduleNext(500);
      }
    };
    imgEl.src = mediaUrl;
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      revealImage();
    }
  }

  setDimOpacity(val) {
    this.dimOpacity = parseFloat(val);
    this.updateDimOverlay();
  }

  setBlurAmount(val) {
    this.blurAmount = parseFloat(val);
    [this.layerA, this.layerB].forEach((layer) => {
      const img = layer?.querySelector('.bg-main-image');
      const vid = layer?.querySelector('.bg-main-video');
      if (img) img.style.filter = `blur(${this.blurAmount}px)`;
      if (vid) vid.style.filter = `blur(${this.blurAmount}px)`;
    });
  }

  populateCategoryOptions(catNames) {
    const select = document.getElementById('bg-category-select');
    if (!select) return;

    const labels = {
      caosphere: 'Caosfera',
      celestial: 'Celestial',
      horror: 'Abissal',
      satanic: 'Arcano',
      'all-models': 'All Models (Dreamboard)',
      'fiat-uno': 'Fiat Uno (Dreamboard)',
      motinha: 'Motinha (Dreamboard)',
      tattoo: 'Tattoo (Dreamboard)'
    };

    select.innerHTML = '';
    catNames.forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = labels[cat] || cat.toUpperCase();
      if (cat === this.currentCategory) opt.selected = true;
      select.appendChild(opt);
    });
  }

  initEvents() {
    window.addEventListener('resize', () => {
      [this.layerA, this.layerB].forEach((layer) => {
        const img = layer?.querySelector('.bg-main-image');
        const vid = layer?.querySelector('.bg-main-video');
        if (img && !img.classList.contains('is-hidden')) {
          this.applyAdaptiveFit(img, img.naturalWidth, img.naturalHeight);
        }
        if (vid && vid.classList.contains('is-active')) {
          this.applyAdaptiveFit(vid, vid.videoWidth, vid.videoHeight);
        }
      });
    });

    const modeSelect = document.getElementById('bg-mode-select');
    if (modeSelect) {
      modeSelect.addEventListener('change', (e) => {
        this.setMode(e.target.value);
      });
    }

    const catSelect = document.getElementById('bg-category-select');
    if (catSelect) {
      catSelect.addEventListener('change', (e) => {
        this.setCategory(e.target.value);
      });
    }

    const pauseBtn = document.getElementById('bg-pause-toggle-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        this.togglePause();
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.clearSlideTimer();
        [this.layerA, this.layerB].forEach((layer) => {
          const vid = layer?.querySelector('.bg-main-video.is-active');
          if (vid && !vid.paused) vid.pause();
        });
      } else if (!this.isPaused && this.currentImages && this.currentImages.length > 0) {
        const activeEl = this.activeLayer === 'A' ? this.layerA : this.layerB;
        const activeVid = activeEl?.querySelector('.bg-main-video.is-active');
        if (activeVid && activeVid.src) {
          activeVid.play().catch(() => {});
          const elapsedMs = (activeVid.currentTime || 0) * 1000;
          const vidDurationMs = Number.isFinite(activeVid.duration) && activeVid.duration > 0
            ? Math.min(activeVid.duration * 1000, this.maxVideoDuration)
            : this.maxVideoDuration;
          this.scheduleNext(Math.max(400, vidDurationMs - elapsedMs));
        } else {
          this.scheduleNext(this.displayDuration);
        }
      }
    });

    const dimSlider = document.getElementById('bg-dim-slider');
    const dimValText = document.getElementById('bg-dim-val');
    if (dimSlider) {
      dimSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.setDimOpacity(val);
        if (dimValText) dimValText.textContent = `${Math.round(val * 100)}%`;
      });
    }

    const blurSlider = document.getElementById('bg-blur-slider');
    const blurValText = document.getElementById('bg-blur-val');
    if (blurSlider) {
      blurSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.setBlurAmount(val);
        if (blurValText) blurValText.textContent = `${val}px`;
      });
    }
  }
}

window.BackgroundEngine = BackgroundEngine;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.backgroundEngine = new BackgroundEngine();
  });
} else {
  window.backgroundEngine = new BackgroundEngine();
}
