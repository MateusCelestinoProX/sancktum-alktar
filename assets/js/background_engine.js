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
    this.slideshowInterval = null;
    this.displayDuration = 3000; // 3 segundos por imagem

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
    this.currentImages = this.categories[categoryName];
    this.currentIndex = 0;

    const select = document.getElementById('bg-category-select');
    if (select && select.value !== categoryName) {
      select.value = categoryName;
    }

    this.startSlideshow();
  }

  startSlideshow() {
    if (this.slideshowInterval) {
      clearInterval(this.slideshowInterval);
    }

    this.showNextImage();

    this.slideshowInterval = setInterval(() => {
      this.showNextImage();
    }, this.displayDuration);
  }

  pauseSlideshow() {
    if (this.slideshowInterval) {
      clearInterval(this.slideshowInterval);
      this.slideshowInterval = null;
    }
  }

  resumeSlideshow() {
    if (!this.slideshowInterval) {
      this.startSlideshow();
    }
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

  showNextImage() {
    if (!this.currentImages || !this.currentImages.length) return;

    const imgUrl = this.currentImages[this.currentIndex];
    this.currentIndex = (this.currentIndex + 1) % this.currentImages.length;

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
    };

    imgEl.onload = reveal;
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
    const imgA = this.layerA?.querySelector('.bg-main-image');
    const imgB = this.layerB?.querySelector('.bg-main-image');
    if (imgA) imgA.style.filter = `blur(${this.blurAmount}px)`;
    if (imgB) imgB.style.filter = `blur(${this.blurAmount}px)`;
  }

  populateCategoryOptions(catNames) {
    const select = document.getElementById('bg-category-select');
    if (!select) return;

    const labels = {
      caosphere: 'Caosfera',
      celestial: 'Celestial',
      horror: 'Abissal',
      satanic: 'Arcano',
      audio: 'Áudio (Dreamboard)',
      blades: 'Blades (Dreamboard)',
      energy: 'Energy (Dreamboard)',
      'fiat-uno': 'Fiat Uno (Dreamboard)',
      fit: 'Fit (Dreamboard)',
      'hair-cut': 'Hair Cut (Dreamboard)',
      model: 'Model (Dreamboard)',
      'model-ii': 'Model II (Dreamboard)',
      'model-iii': 'Model III (Dreamboard)',
      'monitor-portatil': 'Monitor Portátil (Dreamboard)',
      motinha: 'Motinha (Dreamboard)',
      mystic: 'Mystic (Dreamboard)',
      'pc-grow': 'PC Grow (Dreamboard)',
      'photo-videos': 'Photo & Videos (Dreamboard)',
      'sex-toys': 'Sex Toys (Dreamboard)',
      smartwatch: 'Smartwatch (Dreamboard)',
      tattoo: 'Tattoo (Dreamboard)',
      'various-models': 'Various Models (Dreamboard)',
      whey: 'Whey (Dreamboard)'
    };

    select.innerHTML = '';
    catNames.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = labels[cat] || cat.toUpperCase();
      if (cat === this.currentCategory) opt.selected = true;
      select.appendChild(opt);
    });
  }

  initEvents() {
    window.addEventListener('resize', () => {
      this.applyAdaptiveFit(this.layerA?.querySelector('.bg-main-image'));
      this.applyAdaptiveFit(this.layerB?.querySelector('.bg-main-image'));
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
        if (this.slideshowInterval) {
          clearInterval(this.slideshowInterval);
          this.slideshowInterval = null;
        }
      } else {
        if (!this.slideshowInterval && this.currentImages && this.currentImages.length > 0) {
          this.startSlideshow();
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
