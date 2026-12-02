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
    this.currentIndex = -1;
    this.slideTimeout = null;
    this.displayDuration = 3000; // 3 segundos por imagem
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
      </div>
      <div id="bg-layer-b" class="bg-cinematic-layer">
        <div class="bg-ambient-fill"></div>
        <img class="bg-main-image" alt="" decoding="async" />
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
      const response = await fetch('assets/data/backgrounds.json?v=3.1');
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
    this.currentIndex = -1;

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
      this.nextSlide();
    }, delayMs);
  }

  updatePauseUI() {
    const btn = document.getElementById('bg-pause-toggle-btn');
    const status = document.getElementById('bg-pause-status');
    const pill = document.getElementById('bg-slide-controls');
    const ctrlPause = document.getElementById('bg-ctrl-pause');

    if (btn) {
      btn.textContent = this.isPaused ? 'Retomar Slides' : 'Pausar Slides';
    }
    if (status) {
      status.textContent = this.isPaused ? 'Pausado' : 'Reproduzindo';
    }
    if (pill) {
      pill.classList.toggle('is-paused', this.isPaused);
    }
    if (ctrlPause) {
      ctrlPause.setAttribute('aria-pressed', String(this.isPaused));
      ctrlPause.setAttribute('aria-label', this.isPaused ? 'Retomar Slides' : 'Pausar Slides');
      ctrlPause.title = this.isPaused ? 'Retomar Slides (Espaço)' : 'Pausar Slides (Espaço)';
    }
  }

  startSlideshow() {
    this.clearSlideTimer();
    this.isPaused = false;
    this.updatePauseUI();
    this.nextSlide();
  }

  pauseSlideshow() {
    this.isPaused = true;
    this.clearSlideTimer();
    this.updatePauseUI();
  }

  resumeSlideshow() {
    if (!this.isPaused && this.slideTimeout) return;
    this.isPaused = false;
    this.updatePauseUI();
    this.scheduleNext(this.displayDuration);
  }

  togglePause() {
    if (this.isPaused) {
      this.resumeSlideshow();
    } else {
      this.pauseSlideshow();
    }
  }

  nextSlide() {
    if (!this.currentImages || !this.currentImages.length) return;
    this.clearSlideTimer();

    if (this.currentIndex + 1 >= this.currentImages.length) {
      this.currentImages = this.shuffleArray(this.currentImages);
      this.currentIndex = 0;
    } else {
      this.currentIndex += 1;
    }

    this.renderSlideAt(this.currentIndex);
  }

  prevSlide() {
    if (!this.currentImages || !this.currentImages.length) return;
    this.clearSlideTimer();

    if (this.currentIndex <= 0) {
      this.currentIndex = this.currentImages.length - 1;
    } else {
      this.currentIndex -= 1;
    }

    this.renderSlideAt(this.currentIndex);
  }

  showNextImage() {
    this.nextSlide();
  }

  applyAdaptiveFit(imgEl) {
    if (!imgEl || !imgEl.naturalWidth || !imgEl.naturalHeight) return;
    const imgRatio = imgEl.naturalWidth / imgEl.naturalHeight;
    const viewRatio = window.innerWidth / Math.max(1, window.innerHeight);
    const mismatch = Math.max(imgRatio / viewRatio, viewRatio / imgRatio);

    if (mismatch <= 1.45) {
      imgEl.style.objectFit = 'cover';
      imgEl.style.objectPosition = imgRatio < 1 ? 'center 25%' : 'center center';
    } else {
      imgEl.style.objectFit = 'contain';
      imgEl.style.objectPosition = 'center center';
    }
  }

  renderSlideAt(index) {
    if (!this.currentImages || !this.currentImages.length) return;
    const imgUrl = this.currentImages[index];
    if (!imgUrl) return;

    const nextLayer = this.activeLayer === 'A' ? this.layerB : this.layerA;
    const prevLayer = this.activeLayer === 'A' ? this.layerA : this.layerB;
    const nextSide = this.activeLayer === 'A' ? 'B' : 'A';

    const ambient = nextLayer.querySelector('.bg-ambient-fill');
    const imgEl = nextLayer.querySelector('.bg-main-image');
    if (!imgEl) return;

    if (ambient) {
      ambient.style.backgroundImage = `url('${imgUrl}')`;
    }
    imgEl.style.filter = `blur(${this.blurAmount}px)`;

    const reveal = () => {
      this.applyAdaptiveFit(imgEl);
      nextLayer.style.opacity = '1';
      prevLayer.style.opacity = '0';
      this.activeLayer = nextSide;
      if (!this.isPaused) {
        this.scheduleNext(this.displayDuration);
      }
    };

    imgEl.onload = reveal;
    imgEl.onerror = () => {
      if (!this.isPaused) {
        this.scheduleNext(400);
      }
    };
    imgEl.src = imgUrl;
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      reveal();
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
      if (img) img.style.filter = `blur(${this.blurAmount}px)`;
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
      'dreamboard-unificado': 'Dreamboard Unificado (Models · Uno · Motinha · Tattoo)'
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
        if (img) this.applyAdaptiveFit(img);
      });
    });

    const prevBtn = document.getElementById('bg-ctrl-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.prevSlide());
    }

    const pauseCtrlBtn = document.getElementById('bg-ctrl-pause');
    if (pauseCtrlBtn) {
      pauseCtrlBtn.addEventListener('click', () => this.togglePause());
    }

    const nextBtn = document.getElementById('bg-ctrl-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.nextSlide());
    }

    const pauseModalBtn = document.getElementById('bg-pause-toggle-btn');
    if (pauseModalBtn) {
      pauseModalBtn.addEventListener('click', () => this.togglePause());
    }

    document.addEventListener('keydown', (e) => {
      if (document.body.classList.contains('is-energizing')) return;
      const modalActive = document.querySelector('.glass-modal-backdrop.active');
      if (modalActive) return;
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea' || tag === 'button') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.prevSlide();
      } else if (e.code === 'Space') {
        e.preventDefault();
        this.togglePause();
      }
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

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.clearSlideTimer();
      } else if (!this.isPaused && this.currentImages && this.currentImages.length > 0) {
        this.scheduleNext(this.displayDuration);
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
