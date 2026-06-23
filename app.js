/* ==========================================================================
   PATEK PHILIPPE - GRANDMASTER CHIME SHOWCASE INTERACTION LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------
     1. PRELOADER CONTROLLER
     ------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  
  // Smoothly increment preloader bar width
  setTimeout(() => {
    if (preloaderBar) preloaderBar.style.width = '100%';
  }, 100);

  // Fade out preloader when loaded
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add('fade-out');
        document.body.style.overflowY = 'auto'; // Enable scroll
      }
      triggerEntranceAnimations();
    }, 2400); // Allow loading bar animation to complete
  });

  // Fallback in case window load event is delayed
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
      document.body.style.overflowY = 'auto';
      triggerEntranceAnimations();
    }
  }, 5000);

  function triggerEntranceAnimations() {
    // Reveal main header and hero elements sequentially
    const mainHeader = document.getElementById('mainHeader');
    if (mainHeader) {
      mainHeader.style.opacity = '1';
      mainHeader.style.transform = 'translateY(0)';
    }
  }


  /* -------------------------------------------------------------
     2. CUSTOM CURSOR & CURSOR FOLLOWER
     ------------------------------------------------------------- */
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('customCursorFollower');
  
  let mouseX = 0, mouseY = 0;
  let posX = 0, posY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (cursor) {
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    }
  });

  // Smooth lerped animation for the outer follower circle
  function animateFollower() {
    const ease = 0.15;
    posX += (mouseX - posX) * ease;
    posY += (mouseY - posY) * ease;
    
    if (follower) {
      follower.style.left = `${posX}px`;
      follower.style.top = `${posY}px`;
    }
    
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Handle hover and click effects for cursor
  const hoverableElements = document.querySelectorAll('a, button, input[type="range"], .hotspot-dot, .slider-dot');
  
  hoverableElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });

  document.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-click');
  });
  document.addEventListener('mouseup', () => {
    document.body.classList.remove('cursor-click');
  });


  /* -------------------------------------------------------------
     3. HEADER SCROLL EFFECT & NAV TRACKING
     ------------------------------------------------------------- */
  const header = document.getElementById('mainHeader');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    trackNavigationScroll();
  });

  // Track active section and update nav highlight
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  function trackNavigationScroll() {
    let currentSectionId = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 120) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // Handle Header CTA "Hear the Chime" clicks correctly: smooth scroll and auto-chime
  const headerCta = document.getElementById('headerCta');
  if (headerCta) {
    headerCta.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetSection = document.getElementById('chime');
      if (targetSection) {
        // Smooth scroll to the chime section
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        // Wait for the scrolling animation to finish, then strike!
        setTimeout(() => {
          if (chimeSection && !chimeSection.classList.contains('chime-active')) {
            const hour = parseInt(timeSelector.value || 3);
            startChiming(hour);
          }
        }, 1000); // 1s matches the smooth scroll timing beautifully
      }
    });
  }


  /* -------------------------------------------------------------
     4. HERO WATCH MOTION PARALLAX
     ------------------------------------------------------------- */
  const heroReveal = document.getElementById('heroWatchReveal');
  const heroWatchImg = document.getElementById('heroWatchImg');

  if (heroReveal && heroWatchImg) {
    document.addEventListener('mousemove', (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Calculate normalized mouse offset from screen center (-1 to 1)
      const moveX = (e.clientX - width / 2) / (width / 2);
      const moveY = (e.clientY - height / 2) / (height / 2);
      
      // Max displacement angles
      const rotateX = -moveY * 12; // tilt up/down
      const rotateY = moveX * 12;  // tilt left/right
      const translateX = moveX * 15;
      const translateY = moveY * 15;
      
      heroWatchImg.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${translateX}px, ${translateY}px, 0)`;
    });
  }


  /* -------------------------------------------------------------
     5. 3D WATCH FLIP CASE CONTROLLER
     ------------------------------------------------------------- */
  const flipTriggerBtn = document.getElementById('flipTriggerBtn');
  const watch3dCard = document.getElementById('watch3dCard');
  const featFront = document.getElementById('featFront');
  const featBack = document.getElementById('featBack');

  if (flipTriggerBtn && watch3dCard) {
    flipTriggerBtn.addEventListener('click', () => {
      const isFlipped = watch3dCard.classList.toggle('flipped');
      
      // Toggle side-feature text opacity triggers
      if (isFlipped) {
        if (featFront) featFront.classList.remove('active');
        if (featBack) featBack.classList.add('active');
      } else {
        if (featFront) featFront.classList.add('active');
        if (featBack) featBack.classList.remove('active');
      }
    });
  }


  /* -------------------------------------------------------------
     6. COMPLICATIONS EXPLORER HOTSPOTS
     ------------------------------------------------------------- */
  const hotspots = document.querySelectorAll('.hotspot-dot');
  const slides = document.querySelectorAll('.comp-slide');
  const sliderDots = document.querySelectorAll('.slider-dots .slider-dot');
  const prevBtn = document.getElementById('compPrev');
  const nextBtn = document.getElementById('compNext');
  
  let currentSlideIndex = 0;

  function goToSlide(index) {
    // Normalize slide index boundary
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    
    currentSlideIndex = index;

    // Update active slide
    slides.forEach((slide, idx) => {
      slide.classList.remove('active');
      if (idx === index) slide.classList.add('active');
    });

    // Update active hotspot
    hotspots.forEach((hotspot, idx) => {
      hotspot.classList.remove('active');
      if (idx === index) hotspot.classList.add('active');
    });

    // Update active navigation dot
    sliderDots.forEach((dot, idx) => {
      dot.classList.remove('active');
      if (idx === index) dot.classList.add('active');
    });
  }

  // Hotspot clicks
  hotspots.forEach((hotspot, idx) => {
    hotspot.addEventListener('click', () => {
      goToSlide(idx);
    });
  });

  // Slider dot clicks
  sliderDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
    });
  });

  // Arrow button clicks
  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlideIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlideIndex + 1));


  /* -------------------------------------------------------------
     7. CATHEDRAL GONG CHIME SYNTHESIZER (WEB AUDIO API)
     ------------------------------------------------------------- */
  const timeSelector = document.getElementById('timeSelector');
  const timeDisplay = document.getElementById('timeDisplay');
  const chimeBtn = document.getElementById('chimeBtn');
  const chimeSection = document.getElementById('chime');
  const chimeStatusText = document.getElementById('chimeStatusText');

  // Handle range input scroll time changes
  if (timeSelector && timeDisplay) {
    timeSelector.addEventListener('input', (e) => {
      const selectedHour = String(e.target.value).padStart(2, '0');
      timeDisplay.textContent = `${selectedHour}:00`;
    });
  }

  // Cathedral Gong Web Audio Synth
  let audioCtx = null;

  function initAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume context if suspended (browser security)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  /*
     Synthesise a physical Cathedral Gong.
     - f0: Fundamental pitch (176 Hz - F3 for Hour strikes)
     - Partials: Inharmonic ratios simulating a hollow metal tube chime
     - Envelopes: Exponential decay of overall volume, and highpass/lowpass filters
  */
  function synthesiseChime(freq, startTime, duration) {
    if (!audioCtx) return;

    // Create primary master gain for strike
    const strikeGain = audioCtx.createGain();
    strikeGain.gain.setValueAtTime(0, startTime);
    strikeGain.gain.linearRampToValueAtTime(0.7, startTime + 0.005); // Rapid impact attack
    strikeGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration); // Long trailing ring

    // Bandpass filter to sculpt the central bell resonance
    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(freq, startTime);
    bandpass.Q.setValueAtTime(8, startTime);

    // Inharmonic partial ratios for metallic texture
    const partialRatios = [1.0, 1.49, 2.17, 2.76, 3.44, 4.12];
    const partialGains = [1.0, 0.45, 0.25, 0.15, 0.08, 0.04];
    const partialDecays = [1.0, 0.7, 0.45, 0.3, 0.15, 0.08]; // Higher partials decay faster

    partialRatios.forEach((ratio, index) => {
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      
      osc.type = index === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * ratio, startTime);
      
      oscGain.gain.setValueAtTime(partialGains[index], startTime);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, startTime + (duration * partialDecays[index]));
      
      osc.connect(oscGain);
      oscGain.connect(bandpass);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    });

    // Synthesize subtle "striking hammer" snap
    const clickOsc = audioCtx.createOscillator();
    const clickGain = audioCtx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(1200, startTime);
    clickGain.gain.setValueAtTime(0.12, startTime);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.03);

    clickOsc.connect(clickGain);
    clickGain.connect(bandpass);
    clickOsc.start(startTime);
    clickOsc.stop(startTime + 0.1);

    // Dynamic Lowpass Filter
    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(8000, startTime);
    lowpass.frequency.exponentialRampToValueAtTime(250, startTime + duration * 0.6);

    // Reverb simulator via delay
    const delay = audioCtx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.12, startTime);
    const delayGain = audioCtx.createGain();
    delayGain.gain.setValueAtTime(0.15, startTime);

    bandpass.connect(lowpass);
    lowpass.connect(strikeGain);
    strikeGain.connect(audioCtx.destination);
    
    // Echo routing
    strikeGain.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(audioCtx.destination);
  }

  let chimeInterval = null;

  function startChiming(hour) {
    initAudioContext();
    
    if (chimeSection) chimeSection.classList.add('chime-active');
    if (chimeStatusText) chimeStatusText.textContent = `Striking ${hour} o'clock...`;
    
    const strikeIntervalMs = 950;
    let strikesLeft = hour;
    let strikeIndex = 0;
    
    triggerWaveImpact();

    function triggerSingleStrike() {
      if (strikesLeft <= 0) {
        clearInterval(chimeInterval);
        setTimeout(() => {
          if (chimeSection) chimeSection.classList.remove('chime-active');
          if (chimeStatusText) chimeStatusText.textContent = "Tap to chime cathedral gongs";
          resetWaveVisuals();
        }, 3000);
        return;
      }

      const now = audioCtx.currentTime;
      synthesiseChime(176, now, 4.0);
      triggerWaveImpact();

      strikesLeft--;
      strikeIndex++;
    }

    triggerSingleStrike();
    
    if (strikesLeft > 0) {
      chimeInterval = setInterval(triggerSingleStrike, strikeIntervalMs);
    }
  }

  if (chimeBtn && timeSelector) {
    chimeBtn.addEventListener('click', () => {
      if (chimeSection && chimeSection.classList.contains('chime-active')) return;
      const hour = parseInt(timeSelector.value);
      startChiming(hour);
    });
  }


  /* -------------------------------------------------------------
     8. SVG WAVEFORM ANIMATIONS
     ------------------------------------------------------------- */
  const wavePath1 = document.getElementById('wavePath1');
  const wavePath2 = document.getElementById('wavePath2');
  const wavePath3 = document.getElementById('wavePath3');

  function triggerWaveImpact() {
    let cycle = 0;
    
    function animateWaves() {
      if (!chimeSection || !chimeSection.classList.contains('chime-active')) return;
      
      cycle += 0.12;
      const amplitude = Math.sin(cycle) * 35 + 25;
      
      const p1 = `M 0 75 Q 100 ${75 + amplitude * Math.sin(cycle)}, 200 75 T 400 ${75 - amplitude * Math.cos(cycle)} T 600 ${75 + amplitude * Math.sin(cycle * 0.5)} T 800 75`;
      const p2 = `M 0 75 Q 150 ${75 - amplitude * Math.cos(cycle * 0.8)}, 300 75 T 500 ${75 + amplitude * Math.sin(cycle * 1.2)} T 650 ${75 - amplitude * Math.sin(cycle)} T 800 75`;
      const p3 = `M 0 75 Q 200 ${75 + amplitude * Math.sin(cycle * 1.5)}, 400 75 T 600 ${75 - amplitude * Math.cos(cycle * 0.7)} T 800 75`;
      
      if (wavePath1) wavePath1.setAttribute('d', p1);
      if (wavePath2) wavePath2.setAttribute('d', p2);
      if (wavePath3) wavePath3.setAttribute('d', p3);
      
      requestAnimationFrame(animateWaves);
    }
    
    animateWaves();
  }

  function resetWaveVisuals() {
    const flatD = "M 0 75 Q 200 75, 400 75 T 800 75";
    if (wavePath1) wavePath1.setAttribute('d', flatD);
    if (wavePath2) wavePath2.setAttribute('d', flatD);
    if (wavePath3) wavePath3.setAttribute('d', flatD);
  }


  /* -------------------------------------------------------------
     9. SCROLL REVEAL VIEWPORT OBSERVER
     ------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.scroll-reveal-up, .scroll-reveal-fade, .crafts-stat-card');

  const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    el.style.opacity = '0';
    if (!el.classList.contains('scroll-reveal-fade')) {
      el.style.transform = 'translateY(40px)';
    }
    el.style.transition = 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });


  /* -------------------------------------------------------------
     10. WATCH CURATOR & DYNAMIC PALETTE CUSTOMIZER
     ------------------------------------------------------------- */
  
  const watchData = {
    chime: {
      ref: 'REF. 6300G',
      name: 'Grandmaster Chime',
      complications: '20',
      parts: '1,366',
      casing: '18k White Gold',
      imgId: 'showcaseImgChime'
    },
    nautilus: {
      ref: 'REF. 5711/1A',
      name: 'Nautilus Steel Blue',
      complications: '3',
      parts: '213',
      casing: 'Stainless Steel',
      imgId: 'showcaseImgNautilus'
    },
    calatrava: {
      ref: 'REF. 5212A',
      name: 'Calatrava Weekly Calendar',
      complications: '5',
      parts: '304',
      casing: 'Polished Steel',
      imgId: 'showcaseImgCalatrava'
    }
  };

  const watchTabs = document.querySelectorAll('.watch-tab');
  const showcaseImgs = document.querySelectorAll('.showcase-watch-img');

  watchTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const selectedWatch = tab.getAttribute('data-watch');
      const activeData = watchData[selectedWatch];

      watchTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      showcaseImgs.forEach(img => {
        img.classList.remove('active');
        if (img.getAttribute('id') === activeData.imgId) {
          img.classList.add('active');
        }
      });

      const cVals = document.querySelectorAll('#showcaseDetailsCard .c-val, #curatorRefLabel, #curatorNameLabel');
      cVals.forEach(v => v.style.opacity = '0');
      
      setTimeout(() => {
        const refLabel = document.getElementById('curatorRefLabel');
        const nameLabel = document.getElementById('curatorNameLabel');
        const complicationsLabel = document.getElementById('statComplications');
        const partsLabel = document.getElementById('statParts');
        const casingLabel = document.getElementById('statCasing');

        if (refLabel) refLabel.textContent = activeData.ref;
        if (nameLabel) nameLabel.textContent = activeData.name;
        if (complicationsLabel) complicationsLabel.textContent = activeData.complications;
        if (partsLabel) partsLabel.textContent = activeData.parts;
        if (casingLabel) casingLabel.textContent = activeData.casing;
        
        cVals.forEach(v => v.style.opacity = '1');
      }, 300);
    });
  });

  // Dynamic Theme Palettes
  const themePalettes = {
    obsidian: {
      '--color-gold': '#D4AF37',
      '--color-gold-hover': '#F3D062',
      '--color-gold-muted': 'rgba(212, 175, 55, 0.2)',
      '--color-gold-glow': 'rgba(212, 175, 55, 0.4)',
      '--color-dark-bg': '#0B0B0C',
      '--color-dark-surface': '#121214',
      '--color-dark-card': '#18181C'
    },
    platinum: {
      '--color-gold': '#8BB0C3',
      '--color-gold-hover': '#A8C9DB',
      '--color-gold-muted': 'rgba(139, 176, 195, 0.2)',
      '--color-gold-glow': 'rgba(139, 176, 195, 0.4)',
      '--color-dark-bg': '#0D1013',
      '--color-dark-surface': '#14181E',
      '--color-dark-card': '#1C212A'
    },
    rose: {
      '--color-gold': '#C5A059',
      '--color-gold-hover': '#DFBE82',
      '--color-gold-muted': 'rgba(197, 160, 89, 0.2)',
      '--color-gold-glow': 'rgba(197, 160, 89, 0.4)',
      '--color-dark-bg': '#14100E',
      '--color-dark-surface': '#1E1916',
      '--color-dark-card': '#28211E'
    }
  };

  const swatchBtns = document.querySelectorAll('.swatch-btn');

  swatchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedTheme = btn.getAttribute('data-theme');
      
      swatchBtns.forEach(s => s.classList.remove('active'));
      btn.classList.add('active');

      const variables = themePalettes[selectedTheme];
      if (variables) {
        Object.keys(variables).forEach(key => {
          document.documentElement.style.setProperty(key, variables[key]);
        });
      }
    });
  });

  // Showcase Parallax Mouse tilt effect
  const showcaseFrame = document.getElementById('showcaseFrame');
  if (showcaseFrame) {
    showcaseFrame.addEventListener('mousemove', (e) => {
      const rect = showcaseFrame.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const rotateX = -y / 12;
      const rotateY = x / 12;
      
      const activeImg = showcaseFrame.querySelector('.showcase-watch-img.active');
      if (activeImg) {
        activeImg.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
      }
    });
    
    showcaseFrame.addEventListener('mouseleave', () => {
      const activeImg = showcaseFrame.querySelector('.showcase-watch-img.active');
      if (activeImg) {
        activeImg.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
      }
    });
  }

  // Handle footer link click handlers to trigger Curator tabs or smooth scrolls
  const footerTabLinks = [
    { id: 'footLinkGrandComp', watch: 'chime' },
    { id: 'footLinkComp', watch: 'calatrava' },
    { id: 'footLinkNautilus', watch: 'nautilus' },
    { id: 'footLinkCalatrava', watch: 'calatrava' }
  ];

  footerTabLinks.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const targetSec = document.getElementById('curator');
        if (targetSec) {
          targetSec.scrollIntoView({ behavior: 'smooth' });
          
          const tabId = item.watch === 'chime' ? 'tabChime' : (item.watch === 'nautilus' ? 'tabNautilus' : 'tabCalatrava');
          const tab = document.getElementById(tabId);
          if (tab) {
            setTimeout(() => {
              tab.click();
            }, 600);
          }
        }
      });
    }
  });

  const footerExploreLinks = [
    { id: 'footLinkDoubleFace', targetId: 'reversible' },
    { id: 'footLinkComplications', targetId: 'complications' },
    { id: 'footLinkRepeater', targetId: 'chime' },
    { id: 'footLinkCraftsmanship', targetId: 'craftsmanship' }
  ];

  footerExploreLinks.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const targetSec = document.getElementById(item.targetId);
        if (targetSec) {
          targetSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  });

});