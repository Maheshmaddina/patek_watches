/* ==========================================================================
   CO-LAB NOTE: 3D gamified Student Notebook - JavaScript Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- Cinematic Preloader Controller ---
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderQuote = document.getElementById('preloaderQuote');
  
  const quotes = [
    '"Organizing your thoughts, scrawled in dimensions."',
    '"A dream written down with a date becomes a goal."',
    '"Your brain is for having ideas, not holding them."',
    '"Creativity is intelligence having fun in 3D."'
  ];
  preloaderQuote.textContent = quotes[Math.floor(Math.random() * quotes.length)];

  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      setTimeout(() => {
        preloader.classList.add('fade-out');
      }, 500);
    }
    preloaderBar.style.width = `${progress}%`;
  }, 80);

  // --- Particles Background Simulation ---
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particlesArray = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.color = Math.random() > 0.5 ? 'rgba(99, 102, 241, 0.15)' : 'rgba(236, 72, 153, 0.15)';
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particlesArray = [];
    const numberOfParticles = Math.floor((canvas.width * canvas.height) / 15000);
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }
  initParticles();
  window.addEventListener('resize', initParticles);

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // --- Dynamic Cursor Effects ---
  const cursor = document.getElementById('customCursor');
  const cursorFollower = document.getElementById('customCursorFollower');

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    
    // Follower smooth lag
    cursorFollower.animate({
      left: `${e.clientX}px`,
      top: `${e.clientY}px`
    }, { duration: 500, fill: 'forwards' });
  });

  document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.3)';
    cursorFollower.style.borderColor = 'var(--neon-pink)';
  });

  document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.borderColor = 'var(--neon-indigo)';
  });

  // Hover target cursor scaling
  const clickables = document.querySelectorAll('button, a, input, select, textarea, .swatch, .texture-card');
  clickables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.6)';
      cursorFollower.style.backgroundColor = 'rgba(99, 102, 241, 0.05)';
      cursorFollower.style.borderColor = 'var(--neon-teal)';
    });
    item.addEventListener('mouseleave', () => {
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorFollower.style.backgroundColor = 'transparent';
      cursorFollower.style.borderColor = 'var(--neon-indigo)';
    });
  });


  // ==========================================================================
  // PROCEDURAL WEB AUDIO SYNTHESIZER
  // ==========================================================================
  let audioCtx = null;
  let soundEnabled = true;

  const soundToggleBtn = document.getElementById('soundToggleBtn');
  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      soundToggleBtn.classList.remove('muted');
      soundToggleBtn.querySelector('.audio-icon').classList.add('playing');
      soundToggleBtn.querySelector('.btn-audio-text').textContent = 'Audio Synth: ON';
      playChime(600, 'triangle', 0.1); // test chime
    } else {
      soundToggleBtn.classList.add('muted');
      soundToggleBtn.querySelector('.audio-icon').classList.remove('playing');
      soundToggleBtn.querySelector('.btn-audio-text').textContent = 'Audio Synth: OFF';
    }
  });

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Sound 1: Simple UI click sound
  function playClick() {
    if (!soundEnabled) return;
    initAudio();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.08);
    
    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  }

  // Sound 2:Snappy sticker placement slap
  function playSlap() {
    if (!soundEnabled) return;
    initAudio();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(200, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.12);
    
    gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  }

  // Sound 3: Paper page flutter whoosh sound
  function playPageFlip() {
    if (!soundEnabled) return;
    initAudio();
    
    // Create white noise buffer procedurally
    const bufferSize = audioCtx.sampleRate * 0.45; // 450ms
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buffer;
    
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(200, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2200, audioCtx.currentTime + 0.25);
    filter.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.45);
    filter.Q.value = 3.0;
    
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);
    
    noiseNode.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    noiseNode.start();
    noiseNode.stop(audioCtx.currentTime + 0.45);
  }

  // Sound 4: Chime helper
  function playChime(freq, type = 'sine', duration = 0.15, gainVal = 0.08) {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  // Sound 5: Coin transaction / Quest Complete Chimes (Arpeggio)
  function playCoinChime() {
    if (!soundEnabled) return;
    initAudio();
    
    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio
    
    notes.forEach((freq, index) => {
      const time = now + index * 0.07;
      setTimeout(() => {
        playChime(freq, 'triangle', 0.25, 0.06);
      }, (time - now) * 1000);
    });
  }

  // Sound 6: Melodic Major Level-Up synth chords
  function playLevelUpChords() {
    if (!soundEnabled) return;
    initAudio();
    
    const chords = [
      [261.63, 329.63, 392.00], // C major (C4, E4, G4)
      [349.23, 440.00, 523.25], // F major (F4, A4, C5)
      [392.00, 493.88, 587.33], // G major (G4, B4, D5)
      [523.25, 659.25, 783.99, 1046.50] // C major chord arpeggio sweeping up
    ];
    
    const now = audioCtx.currentTime;
    
    chords.forEach((notesArr, chordIndex) => {
      const onset = now + chordIndex * 0.25;
      notesArr.forEach(freq => {
        setTimeout(() => {
          playChime(freq, 'sine', 0.5, 0.05);
        }, (onset - now) * 1000);
      });
    });
  }


  // ==========================================================================
  // STATE MANAGEMENT SYSTEM (LocalStorage Saved Profile)
  // ==========================================================================
  
  let state = {
    level: 1,
    xp: 0,
    credits: 150,
    placedStickersCount: 0,
    dailyQuests: {
      stickers: { complete: false, progress: 0, goal: 2 },
      notesWritten: { complete: false }
    },
    ownedStickers: ['kawaii-cat', 'cosmic-planet', 'hot-coffee', 'coding-badge', 'creative-spark', 'science-molecule'],
    ownedTextures: ['carbon-holo', 'retro-kraft', 'royal-velvet'],
    currentTexture: 'carbon-holo',
    currentColor: '#6366f1',
    embossText: 'CREATIVE NOTES',
    embossFoil: 'gold',
    embossFont: "'Space Grotesk'",
    bindingStyle: 'classic-spiral',
    bindingAccent: 'gold',
    notesTitle: 'Biology 101 - Cell Structures',
    notesBody: `Biology 101 - Cell Notes\n\n- Organelles perform specific metabolic functions within the cell.\n- The Nucleus contains eukaryotic genomic DNA.\n- Mitochondria generates ATP power via the Krebs Cycle.\n- Lysosomes clean molecular debris.`,
    checklist: [
      { id: 1, text: 'Design cover page', done: true, rewardClaimed: true },
      { id: 2, text: 'Focus study 25 mins', done: false, rewardClaimed: false },
      { id: 3, text: 'Log mood state', done: false, rewardClaimed: false }
    ],
    placedStickers: [] // array of { id, emoji, x, y, scale, rotate }
  };

  // Load state from local storage if existing
  function loadStateFromStorage() {
    const saved = localStorage.getItem('colabnote_profile_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with default state structure in case of schema updates
        state = { ...state, ...parsed };
      } catch (err) {
        console.error('Failed to parse saved state:', err);
      }
    }
  }

  function saveStateToStorage() {
    localStorage.setItem('colabnote_profile_state', JSON.stringify(state));
  }

  loadStateFromStorage();


  // ==========================================================================
  // RENDER DYNAMIC UI COMPONENT STATES
  // ==========================================================================
  
  // Header Hub elements
  const userLevel = document.getElementById('userLevel');
  const currentXp = document.getElementById('currentXp');
  const maxXp = document.getElementById('maxXp');
  const xpFillBar = document.getElementById('xpFillBar');
  const userCredits = document.getElementById('userCredits');
  const shopCredits = document.getElementById('shopCreditsDisplay');

  // Quests Panel
  const questProgressStickers = document.getElementById('questProgressStickers');
  const qCheckStickers = document.getElementById('qCheckStickers');
  const questItemStickers = document.getElementById('questItemStickers');
  
  const questProgressNotes = document.getElementById('questProgressNotes');
  const qCheckNotes = document.getElementById('qCheckNotes');
  const questItemNotes = document.getElementById('questItemNotes');
  const headerQuestDesc = document.getElementById('headerQuestDesc');

  function updateHeaderDashboard() {
    const xpGoal = state.level * 100;
    userLevel.textContent = state.level;
    currentXp.textContent = state.xp;
    maxXp.textContent = xpGoal;
    xpFillBar.style.width = `${(state.xp / xpGoal) * 100}%`;
    userCredits.textContent = state.credits;
    shopCredits.textContent = state.credits;

    // Quest UI Updates
    questProgressStickers.textContent = `${state.dailyQuests.stickers.progress} / ${state.dailyQuests.stickers.goal} stickers placed`;
    if (state.dailyQuests.stickers.complete) {
      questItemStickers.classList.add('complete');
    } else {
      questItemStickers.classList.remove('complete');
    }

    if (state.dailyQuests.notesWritten.complete) {
      questProgressNotes.textContent = 'Journal Scrawled!';
      questItemNotes.classList.add('complete');
    } else {
      questProgressNotes.textContent = 'Not yet written';
      questItemNotes.classList.remove('complete');
    }

    // Dynamic Top Header Quest Pill Text
    if (!state.dailyQuests.stickers.complete) {
      headerQuestDesc.textContent = `Slap ${state.dailyQuests.stickers.goal - state.dailyQuests.stickers.progress} more stickers on your cover!`;
    } else if (!state.dailyQuests.notesWritten.complete) {
      headerQuestDesc.textContent = 'Write study logs in your notebook!';
    } else {
      headerQuestDesc.textContent = 'All quests finished today!';
    }
  }

  // XP Gains and Level up mechanisms
  function earnXp(amount) {
    const xpGoal = state.level * 100;
    state.xp += amount;
    
    if (state.xp >= xpGoal) {
      // Level Up!
      state.xp -= xpGoal;
      state.level += 1;
      state.credits += 100; // Gift Credits!
      
      saveStateToStorage();
      updateHeaderDashboard();
      triggerLevelUpCelebration();
    } else {
      saveStateToStorage();
      updateHeaderDashboard();
    }
  }

  function earnCredits(amount) {
    state.credits += amount;
    saveStateToStorage();
    updateHeaderDashboard();
    playCoinChime();
  }

  // Level Up celebrate modal trigger
  const levelUpOverlay = document.getElementById('levelUpOverlay');
  const luLevelOld = document.getElementById('luLevelOld');
  const luLevelNew = document.getElementById('luLevelNew');
  const btnLevelUpClose = document.getElementById('btnLevelUpClose');

  function triggerLevelUpCelebration() {
    luLevelOld.textContent = state.level - 1;
    luLevelNew.textContent = state.level;
    levelUpOverlay.classList.add('active');
    playLevelUpChords();
  }

  btnLevelUpClose.addEventListener('click', () => {
    levelUpOverlay.classList.remove('active');
    playClick();
  });


  // ==========================================================================
  // CONFIGURATOR TAB NAVIGATION CONTROL
  // ==========================================================================
  const configTabs = document.querySelectorAll('.config-tab');
  const tabPanes = document.querySelectorAll('.tab-pane');

  configTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPanel = tab.dataset.panel;
      playClick();

      configTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tabPanes.forEach(pane => pane.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(`pane${targetPanel.charAt(0).toUpperCase() + targetPanel.slice(1)}`).classList.add('active');
    });
  });


  // ==========================================================================
  // 3D VIEWPOT ORBIT ROTATE MOUSE INTERACTION
  // ==========================================================================
  const viewportBox = document.getElementById('viewportBox');
  const notebook3d = document.getElementById('notebook3d');
  
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };
  let currentRotation = { x: 15, y: -25 }; // Starting pitch/yaw
  const rotationThreshold = 0.55; // sensitivity

  // Dynamic light tracking
  viewportBox.addEventListener('mousemove', (e) => {
    const rect = viewportBox.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    document.getElementById('viewportLight').style.setProperty('--mouse-x', `${x}%`);
    document.getElementById('viewportLight').style.setProperty('--mouse-y', `${y}%`);
  });

  // Mouse Orbit Drag events
  viewportBox.addEventListener('mousedown', (e) => {
    // Only drag if we're not interacting with dynamic sticker components
    if (e.target.closest('.placed-sticker')) return;
    
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
    viewportBox.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const deltaMove = {
      x: e.clientX - previousMousePosition.x,
      y: e.clientY - previousMousePosition.y
    };

    // Yaw continuous, pitch restricted to avoid upside down flips
    currentRotation.y += deltaMove.x * rotationThreshold;
    currentRotation.x = Math.max(-60, Math.min(60, currentRotation.x - deltaMove.y * rotationThreshold));

    // Update CSS 3D Custom variables
    notebook3d.style.setProperty('--rot-y', `${currentRotation.y}deg`);
    notebook3d.style.setProperty('--rot-x', `${currentRotation.x}deg`);

    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      viewportBox.style.cursor = 'default';
    }
  });

  // Touch Orbit drag events for mobiles
  viewportBox.addEventListener('touchstart', (e) => {
    if (e.target.closest('.placed-sticker')) return;
    isDragging = true;
    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  });

  document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;

    const deltaMove = {
      x: e.touches[0].clientX - previousMousePosition.x,
      y: e.touches[0].clientY - previousMousePosition.y
    };

    currentRotation.y += deltaMove.x * rotationThreshold;
    currentRotation.x = Math.max(-60, Math.min(60, currentRotation.x - deltaMove.y * rotationThreshold));

    notebook3d.style.setProperty('--rot-y', `${currentRotation.y}deg`);
    notebook3d.style.setProperty('--rot-x', `${currentRotation.x}deg`);

    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  });

  document.addEventListener('touchend', () => {
    isDragging = false;
  });


  // ==========================================================================
  // NOTEBOOK OPEN / CLOSE FLIP ANIMATION CONTROL
  // ==========================================================================
  const btnOpenNotebook = document.getElementById('btnOpenNotebook');
  const openBtnLabel = document.getElementById('openBtnLabel');
  let notebookOpen = false;

  btnOpenNotebook.addEventListener('click', () => {
    notebookOpen = !notebookOpen;
    playPageFlip();

    if (notebookOpen) {
      // Transition to open
      notebook3d.classList.remove('closed');
      notebook3d.classList.add('opened');
      openBtnLabel.textContent = '📕 CLOSE STUDY COVER';
      
      // Pivot rotation to lay flat and look straightforward for easy editing
      currentRotation = { x: 5, y: 0 };
      notebook3d.style.setProperty('--rot-x', '5deg');
      notebook3d.style.setProperty('--rot-y', '0deg');
      notebook3d.style.setProperty('--scale', '1.1');
      
      // Small XP grant for opening desk
      earnXp(5);
    } else {
      // Transition to closed
      notebook3d.classList.remove('opened');
      notebook3d.classList.add('closed');
      openBtnLabel.textContent = '📖 OPEN JOURNAL DESK';
      
      // Return to original oblique orbit visual angles
      currentRotation = { x: 15, y: -25 };
      notebook3d.style.setProperty('--rot-x', '15deg');
      notebook3d.style.setProperty('--rot-y', '-25deg');
      notebook3d.style.setProperty('--scale', '1');
    }
  });

  // Reset Orbit button
  document.getElementById('btnResetView').addEventListener('click', () => {
    playClick();
    if (notebookOpen) {
      currentRotation = { x: 5, y: 0 };
      notebook3d.style.setProperty('--rot-x', '5deg');
      notebook3d.style.setProperty('--rot-y', '0deg');
    } else {
      currentRotation = { x: 15, y: -25 };
      notebook3d.style.setProperty('--rot-x', '15deg');
      notebook3d.style.setProperty('--rot-y', '-25deg');
    }
  });


  // ==========================================================================
  // TEXTURE, COVER COLOR & EMBOSSED TEXT CUSTOMIZER INTERACTIVE MANAGER
  // ==========================================================================
  
  const coverFront = document.getElementById('coverFront');
  const coverBack = document.getElementById('coverBack');
  const spiralRig = document.getElementById('spiralRig');
  const elasticStrap = document.getElementById('elasticStrap');

  // 1. Cover Textures Loader
  const textureCards = document.querySelectorAll('.texture-card');
  textureCards.forEach(card => {
    card.addEventListener('click', () => {
      // Check if locked
      if (card.classList.contains('locked')) {
        // Handled in shop purchase tab instead
        const targetTab = document.getElementById('tabBtnShop');
        targetTab.click();
        
        // Highlight corresponding shop card
        const shopCardGlass = document.getElementById('shopCardGlass');
        shopCardGlass.scrollIntoView({ behavior: 'smooth' });
        shopCardGlass.animate([
          { borderColor: 'var(--panel-border)' },
          { borderColor: 'var(--accent-gold)' },
          { borderColor: 'var(--panel-border)' }
        ], { duration: 1500 });
        return;
      }

      playClick();
      const textType = card.dataset.texture;
      
      textureCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      notebook3d.setAttribute('data-texture', textType);
      state.currentTexture = textType;
      saveStateToStorage();
    });
  });

  // Set loaded texture on init
  notebook3d.setAttribute('data-texture', state.currentTexture);
  textureCards.forEach(card => {
    if (card.dataset.texture === state.currentTexture) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });

  // 2. Swatch Colors Applier
  const swatches = document.querySelectorAll('.swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      playClick();
      const colorVal = swatch.dataset.color;

      swatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');

      // Set CSS variable
      notebook3d.style.setProperty('--cover-color', colorVal);
      coverFront.classList.add('colored-base');
      coverBack.classList.add('colored-base');
      
      state.currentColor = colorVal;
      saveStateToStorage();
    });
  });

  // Set loaded color on init
  notebook3d.style.setProperty('--cover-color', state.currentColor);
  coverFront.classList.add('colored-base');
  coverBack.classList.add('colored-base');
  swatches.forEach(swatch => {
    if (swatch.dataset.color === state.currentColor) {
      swatch.classList.add('active');
    } else {
      swatch.classList.remove('active');
    }
  });

  // 3. Embossed Title Title Text Applier
  const coverTitleInput = document.getElementById('coverTitleInput');
  const coverEmbossedTitle = document.getElementById('coverEmbossedTitle');
  const titleFoilColor = document.getElementById('titleFoilColor');
  const titleFont = document.getElementById('titleFont');

  function updateEmbossedTitleText() {
    const text = coverTitleInput.value.toUpperCase() || 'NOTEBOOK';
    coverEmbossedTitle.textContent = text;
    state.embossText = text;
    saveStateToStorage();
  }

  coverTitleInput.addEventListener('input', updateEmbossedTitleText);

  // Foil selector changes
  titleFoilColor.addEventListener('change', () => {
    playClick();
    const foil = titleFoilColor.value;
    
    // Clear old classes
    coverEmbossedTitle.className = 'cover-embossed-text';
    coverEmbossedTitle.classList.add(`foil-${foil}`);
    
    // Maintain font family class
    const selectedFontClass = fontClassMap[titleFont.value];
    coverEmbossedTitle.classList.add(selectedFontClass);

    state.embossFoil = foil;
    saveStateToStorage();
  });

  // Font selector changes
  const fontClassMap = {
    "'Space Grotesk'": 'font-space',
    "'Syne'": 'font-syne',
    "serif": 'font-serif',
    "monospace": 'font-monospace'
  };

  titleFont.addEventListener('change', () => {
    playClick();
    const font = titleFont.value;
    
    coverEmbossedTitle.className = 'cover-embossed-text';
    coverEmbossedTitle.classList.add(`foil-${titleFoilColor.value}`);
    coverEmbossedTitle.classList.add(fontClassMap[font]);

    state.embossFont = font;
    saveStateToStorage();
  });

  // Initialize embossed title settings
  coverTitleInput.value = state.embossText;
  coverEmbossedTitle.textContent = state.embossText;
  titleFoilColor.value = state.embossFoil;
  titleFont.value = state.embossFont;
  
  coverEmbossedTitle.className = 'cover-embossed-text';
  coverEmbossedTitle.classList.add(`foil-${state.embossFoil}`);
  coverEmbossedTitle.classList.add(fontClassMap[state.embossFont]);

  // 4. Binding Style & Spirals Builder
  const spineCards = document.querySelectorAll('.spine-card');
  const bindingColorRow = document.getElementById('bindingColorRow');

  function buildSpiralSpineWireRings(colorClass = 'gold') {
    spiralRig.innerHTML = '';
    const ringsCount = 18;
    for (let i = 0; i < ringsCount; i++) {
      const ring = document.createElement('div');
      ring.className = `spiral-ring ${colorClass}`;
      spiralRig.appendChild(ring);
    }
  }

  spineCards.forEach(card => {
    card.addEventListener('click', () => {
      playClick();
      const type = card.dataset.spine;

      spineCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      state.bindingStyle = type;
      saveStateToStorage();
      applySpineStyle();
    });
  });

  function applySpineStyle() {
    if (state.bindingStyle === 'classic-spiral') {
      spiralRig.style.display = 'flex';
      elasticStrap.style.display = 'none';
      bindingColorRow.style.opacity = '1';
      bindingColorRow.style.pointerEvents = 'auto';
      buildSpiralSpineWireRings(state.bindingAccent);
    } else if (state.bindingStyle === 'hardcover-stitch') {
      spiralRig.style.display = 'none';
      elasticStrap.style.display = 'block';
      bindingColorRow.style.opacity = '0.3';
      bindingColorRow.style.pointerEvents = 'none';
    } else {
      // vintage strap
      spiralRig.style.display = 'none';
      elasticStrap.style.display = 'none';
      bindingColorRow.style.opacity = '0.3';
      bindingColorRow.style.pointerEvents = 'none';
    }
  }

  // Accent Colors on Spine Rings
  const bindingAccents = document.querySelectorAll('.binding-accent');
  bindingAccents.forEach(acc => {
    acc.addEventListener('click', () => {
      playClick();
      const accent = acc.dataset.accent;
      
      bindingAccents.forEach(a => a.classList.remove('active'));
      acc.classList.add('active');

      state.bindingAccent = accent;
      saveStateToStorage();
      buildSpiralSpineWireRings(accent);
    });
  });

  // Spine Ring setup on load
  applySpineStyle();
  spineCards.forEach(c => {
    if (c.dataset.spine === state.bindingStyle) c.classList.add('active');
    else c.classList.remove('active');
  });
  bindingAccents.forEach(a => {
    if (a.dataset.accent === state.bindingAccent) a.classList.add('active');
    else a.classList.remove('active');
  });


  // ==========================================================================
  // DRAGGABLE & SCALABLE COVER STICKERS SYSTEM
  // ==========================================================================
  const placedStickersContainer = document.getElementById('placedStickersContainer');
  const unlockedStickersGrid = document.getElementById('unlockedStickersGrid');
  let selectedStickerElement = null;

  const emojiStickersMap = {
    'kawaii-cat': '🐱',
    'cosmic-planet': '🪐',
    'hot-coffee': '☕',
    'coding-badge': '💻',
    'creative-spark': '🔥',
    'science-molecule': '⚛️',
    'sticker-dino': '🦖',
    'sticker-pizza': '🍕',
    'sticker-rocket': '🚀'
  };

  // Re-draw stickers loaded from save state
  function drawPlacedStickersOnCover() {
    placedStickersContainer.innerHTML = '';
    state.placedStickers.forEach((st, idx) => {
      createPlacedStickerEl(st.id, st.emoji, st.x, st.y, st.scale, st.rotate, idx);
    });
  }

  function createPlacedStickerEl(id, emoji, x, y, scale = 1.0, rotate = 0, arrayIndex) {
    const el = document.createElement('div');
    el.className = 'placed-sticker';
    el.innerHTML = emoji;
    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
    el.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${rotate}deg)`;
    el.dataset.index = arrayIndex;

    // Draggable functionality (Touch/Mouse)
    el.addEventListener('mousedown', startStickerDrag);
    el.addEventListener('touchstart', startStickerDrag, { passive: true });

    // Focus / Scroll Wheel to scale & Double tap to rotate
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      playClick();
      
      // Clear other focuses
      document.querySelectorAll('.placed-sticker').forEach(s => s.classList.remove('sticker-halo-selected'));
      el.classList.add('sticker-halo-selected');
      selectedStickerElement = el;
    });

    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      const index = parseInt(el.dataset.index);
      const st = state.placedStickers[index];
      
      // Update scale
      st.scale = Math.max(0.5, Math.min(2.5, st.scale + (e.deltaY < 0 ? 0.05 : -0.05)));
      el.style.transform = `translate(-50%, -50%) scale(${st.scale}) rotate(${st.rotate}deg)`;
      saveStateToStorage();
    });

    placedStickersContainer.appendChild(el);
  }

  // Double click cover clears sticker focus
  viewportBox.addEventListener('click', () => {
    document.querySelectorAll('.placed-sticker').forEach(s => s.classList.remove('sticker-halo-selected'));
    selectedStickerElement = null;
  });

  // Click unlocked sticker button -> slap it onto front cover!
  function setupUnlockedStickerButtons() {
    unlockedStickersGrid.innerHTML = '';
    state.ownedStickers.forEach(stickerId => {
      const btn = document.createElement('button');
      btn.className = 'sticker-item-btn';
      btn.dataset.sticker = stickerId;
      btn.setAttribute('aria-label', `Slap ${stickerId} Sticker`);
      
      const emoji = emojiStickersMap[stickerId] || '✨';
      btn.innerHTML = `<div class="st-img">${emoji}</div><span class="st-name">${stickerId.replace('sticker-', '').replace('-', ' ')}</span>`;
      
      btn.addEventListener('click', () => {
        // Place sticker at center cover
        playSlap();
        
        const newSt = {
          id: stickerId,
          emoji: emoji,
          x: 40 + Math.random() * 20, // slightly offset center
          y: 40 + Math.random() * 20,
          scale: 1.0,
          rotate: Math.floor(Math.random() * 30) - 15
        };

        state.placedStickers.push(newSt);
        saveStateToStorage();
        drawPlacedStickersOnCover();

        // Increment daily quest progress
        if (!state.dailyQuests.stickers.complete) {
          state.dailyQuests.stickers.progress += 1;
          if (state.dailyQuests.stickers.progress >= state.dailyQuests.stickers.goal) {
            state.dailyQuests.stickers.complete = true;
            state.dailyQuests.stickers.progress = state.dailyQuests.stickers.goal;
            earnCredits(50); // Daily Quest reward!
            earnXp(40);
          }
          saveStateToStorage();
          updateHeaderDashboard();
        }

        // Add small XP for layout creativity
        earnXp(10);
      });

      unlockedStickersGrid.appendChild(btn);
    });
  }

  // Sticker dragging logic
  let activeDragSticker = null;
  let dragOffset = { x: 0, y: 0 };

  function startStickerDrag(e) {
    e.stopPropagation();
    const touch = e.type === 'touchstart';
    const event = touch ? e.touches[0] : e;
    
    activeDragSticker = e.currentTarget;
    document.querySelectorAll('.placed-sticker').forEach(s => s.classList.remove('sticker-halo-selected'));
    activeDragSticker.classList.add('sticker-halo-selected');
    selectedStickerElement = activeDragSticker;

    const bounds = placedStickersContainer.getBoundingClientRect();
    const stickerIndex = parseInt(activeDragSticker.dataset.index);
    const st = state.placedStickers[stickerIndex];

    // Track offset
    const currentX = (st.x / 100) * bounds.width;
    const currentY = (st.y / 100) * bounds.height;
    dragOffset = {
      x: event.clientX - bounds.left - currentX,
      y: event.clientY - bounds.top - currentY
    };

    if (!touch) {
      document.addEventListener('mousemove', moveStickerDrag);
      document.addEventListener('mouseup', stopStickerDrag);
    } else {
      document.addEventListener('touchmove', moveStickerDrag, { passive: false });
      document.addEventListener('touchend', stopStickerDrag);
    }
  }

  function moveStickerDrag(e) {
    if (!activeDragSticker) return;
    
    // Prevent scrolling on mobile while dragging stickers
    if (e.cancelable) e.preventDefault();
    
    const touch = e.type === 'touchmove';
    const event = touch ? e.touches[0] : e;
    
    const bounds = placedStickersContainer.getBoundingClientRect();
    const rawX = event.clientX - bounds.left - dragOffset.x;
    const rawY = event.clientY - bounds.top - dragOffset.y;

    // Convert to cover container relative percentages
    let pctX = (rawX / bounds.width) * 100;
    let pctY = (rawY / bounds.height) * 100;

    // Keep stickers inside boundaries of front cover canvas
    pctX = Math.max(5, Math.min(95, pctX));
    pctY = Math.max(5, Math.min(95, pctY));

    const index = parseInt(activeDragSticker.dataset.index);
    const st = state.placedStickers[index];
    st.x = pctX;
    st.y = pctY;

    activeDragSticker.style.left = `${pctX}%`;
    activeDragSticker.style.top = `${pctY}%`;
  }

  function stopStickerDrag(e) {
    if (activeDragSticker) {
      saveStateToStorage();
      activeDragSticker = null;
    }
    
    const touch = e.type === 'touchend';
    if (!touch) {
      document.removeEventListener('mousemove', moveStickerDrag);
      document.removeEventListener('mouseup', stopStickerDrag);
    } else {
      document.removeEventListener('touchmove', moveStickerDrag);
      document.removeEventListener('touchend', stopStickerDrag);
    }
  }

  // Delete Sticker with Backspace/Delete key if selected
  document.addEventListener('keydown', (e) => {
    if (selectedStickerElement && (e.key === 'Backspace' || e.key === 'Delete')) {
      e.preventDefault();
      playClick();
      
      const index = parseInt(selectedStickerElement.dataset.index);
      state.placedStickers.splice(index, 1);
      
      selectedStickerElement = null;
      saveStateToStorage();
      drawPlacedStickersOnCover();
    }
  });

  // Drag-and-pinch scale support for double click rotate
  placedStickersContainer.addEventListener('dblclick', (e) => {
    const el = e.target.closest('.placed-sticker');
    if (el) {
      const index = parseInt(el.dataset.index);
      const st = state.placedStickers[index];
      
      // Rotate 45 deg on double click
      st.rotate = (st.rotate + 45) % 360;
      el.style.transform = `translate(-50%, -50%) scale(${st.scale}) rotate(${st.rotate}deg)`;
      playClick();
      saveStateToStorage();
    }
  });

  // Init stickers drawer & board cover
  setupUnlockedStickerButtons();
  drawPlacedStickersOnCover();


  // ==========================================================================
  // VIRTUAL INCENTIVE SHOP ACTIONS
  // ==========================================================================
  
  const shopStickersList = document.getElementById('shopStickersList');
  const buyGlassCover = document.getElementById('buyGlassCover');
  const shopCardGlass = document.getElementById('shopCardGlass');

  // Redraw shop unlock states
  function checkShopItemsOwnedState() {
    // Stickers
    const shopCards = document.querySelectorAll('.shop-card');
    shopCards.forEach(card => {
      const itemId = card.dataset.shopItem;
      if (itemId === 'texture-glass') {
        if (state.ownedTextures.includes('cosmic-glass')) {
          card.classList.add('purchased');
        }
      } else {
        if (state.ownedStickers.includes(itemId)) {
          card.classList.add('purchased');
        }
      }
    });
  }

  function buyShopStickerItem(stickerId, cost) {
    if (state.credits < cost) {
      alert("⚠️ Not enough Credits! Focus study or complete checklist tasks to earn more coin credits!");
      return;
    }

    state.credits -= cost;
    state.ownedStickers.push(stickerId);
    saveStateToStorage();
    
    playCoinChime();
    setupUnlockedStickerButtons();
    checkShopItemsOwnedState();
    updateHeaderDashboard();
    
    // Gain XP for shop investment
    earnXp(30);
  }

  // Setup click handlers for shop sticker items
  document.getElementById('buyDino').addEventListener('click', (e) => {
    e.stopPropagation();
    buyShopStickerItem('sticker-dino', 40);
  });
  document.getElementById('buyPizza').addEventListener('click', (e) => {
    e.stopPropagation();
    buyShopStickerItem('sticker-pizza', 30);
  });
  document.getElementById('buyRocket').addEventListener('click', (e) => {
    e.stopPropagation();
    buyShopStickerItem('sticker-rocket', 60);
  });

  // Buy glass texture cover
  buyGlassCover.addEventListener('click', (e) => {
    e.stopPropagation();
    const cost = 80;
    if (state.credits < cost) {
      alert("⚠️ Not enough Credits! Fill out your planners and study to get coins!");
      return;
    }

    state.credits -= cost;
    state.ownedTextures.push('cosmic-glass');
    saveStateToStorage();
    
    playCoinChime();
    
    // Unlock cover card in Tab 1 Cover Design
    const texGlass = document.getElementById('texGlass');
    texGlass.classList.remove('locked');
    texGlass.querySelector('.lock-overlay').style.display = 'none';
    texGlass.querySelector('.tex-price').textContent = 'Unlocked';

    checkShopItemsOwnedState();
    updateHeaderDashboard();
    earnXp(50);
  });

  // Init Shop checks on load
  if (state.ownedTextures.includes('cosmic-glass')) {
    const texGlass = document.getElementById('texGlass');
    texGlass.classList.remove('locked');
    texGlass.querySelector('.lock-overlay').style.display = 'none';
    texGlass.querySelector('.tex-price').textContent = 'Unlocked';
  }
  checkShopItemsOwnedState();


  // ==========================================================================
  // STUDENT NOTE-TAKING & JOURNAL Persistent SHEETS
  // ==========================================================================
  const journalTitle = document.getElementById('journalTitle');
  const journalTextarea = document.getElementById('journalTextarea');
  const saveStatus = document.getElementById('saveStatus');

  const styleDot = document.getElementById('styleDot');
  const styleRule = document.getElementById('styleRule');
  const styleGrid = document.getElementById('styleGrid');
  const styleBlank = document.getElementById('styleBlank');
  
  const leftPageSheet = document.getElementById('leftPageSheet');
  const rightPageSheet = document.getElementById('rightPageSheet');

  // Page background style swapper
  const styleBtns = [styleDot, styleRule, styleGrid, styleBlank];
  styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playClick();
      const style = btn.dataset.style;

      styleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Clear styles and apply new style grid
      leftPageSheet.className = `page-content-wrapper ${style}`;
      rightPageSheet.className = `page-content-wrapper ${style}`;
    });
  });

  // Auto-Save note writing contents (LocalStorage + status indicators)
  let saveTimeout;
  function handleNotesInput() {
    saveStatus.textContent = 'Typing...';
    saveStatus.style.background = 'rgba(236,72,153,0.1)';
    saveStatus.style.color = 'var(--neon-pink)';

    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      state.notesTitle = journalTitle.value;
      state.notesBody = journalTextarea.value;
      saveStateToStorage();
      
      saveStatus.textContent = 'Saved';
      saveStatus.style.background = 'rgba(20, 184, 166, 0.1)';
      saveStatus.style.color = 'var(--neon-teal)';

      // Trigger daily journal complete quest!
      if (!state.dailyQuests.notesWritten.complete && state.notesBody.trim().length > 30) {
        state.dailyQuests.notesWritten.complete = true;
        saveStateToStorage();
        earnCredits(70);
        earnXp(60);
      }
    }, 1000);
  }

  journalTitle.addEventListener('input', handleNotesInput);
  journalTextarea.addEventListener('input', handleNotesInput);

  // Initialize saved journal notes on load
  journalTitle.value = state.notesTitle;
  journalTextarea.value = state.notesBody;


  // ==========================================================================
  // STUDENT WORKSPACE STUDY WIDGETS ACTIONS
  // ==========================================================================

  // WIDGET 1: Pomodoro countdown timer
  const pomoTime = document.getElementById('pomoTime');
  const btnPomoStart = document.getElementById('btnPomoStart');
  const btnPomoReset = document.getElementById('btnPomoReset');
  const pmWork = document.getElementById('pmWork');
  const pmBreak = document.getElementById('pmBreak');
  
  let pomoTimer = null;
  let pomoSecondsLeft = 1500; // 25 mins
  let pomoRunning = false;

  function updatePomoTimerDisplay() {
    const minutes = Math.floor(pomoSecondsLeft / 60).toString().padStart(2, '0');
    const seconds = (pomoSecondsLeft % 60).toString().padStart(2, '0');
    pomoTime.textContent = `${minutes}:${seconds}`;
  }

  function startPomoTimer() {
    playClick();
    if (pomoRunning) {
      // Pause timer
      clearInterval(pomoTimer);
      pomoRunning = false;
      btnPomoStart.textContent = 'START';
    } else {
      // Resume/Start timer
      pomoRunning = true;
      btnPomoStart.textContent = 'PAUSE';
      
      pomoTimer = setInterval(() => {
        pomoSecondsLeft--;
        updatePomoTimerDisplay();
        
        if (pomoSecondsLeft <= 0) {
          // Timer finished!
          clearInterval(pomoTimer);
          pomoRunning = false;
          btnPomoStart.textContent = 'START';
          playCoinChime(); // Play major success bell!
          
          alert("⏱️ Study session complete! Outstanding focus. You earned +25 Coins!");
          earnCredits(25);
          earnXp(50);
          
          // Reset session
          pomoSecondsLeft = 1500;
          updatePomoTimerDisplay();

          // Check off study quest checklist task!
          const todoTask2 = state.checklist.find(t => t.id === 2);
          if (todoTask2 && !todoTask2.done) {
            todoTask2.done = true;
            saveStateToStorage();
            renderChecklistTodos();
            checkAndAwardTodoCredits(todoTask2);
          }
        }
      }, 1000);
    }
  }

  btnPomoStart.addEventListener('click', startPomoTimer);

  btnPomoReset.addEventListener('click', () => {
    playClick();
    clearInterval(pomoTimer);
    pomoRunning = false;
    btnPomoStart.textContent = 'START';
    
    // Reset to mode seconds
    const activeMode = document.querySelector('.pomo-mode-btn.active');
    pomoSecondsLeft = parseInt(activeMode.dataset.time);
    updatePomoTimerDisplay();
  });

  const pomoModeBtns = [pmWork, pmBreak];
  pomoModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playClick();
      pomoModeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      clearInterval(pomoTimer);
      pomoRunning = false;
      btnPomoStart.textContent = 'START';

      pomoSecondsLeft = parseInt(btn.dataset.time);
      updatePomoTimerDisplay();
    });
  });

  // WIDGET 2: Study checklist todos
  const todoList = document.getElementById('todoList');
  const newTodoInput = document.getElementById('newTodoInput');
  const btnTodoAdd = document.getElementById('btnTodoAdd');

  function renderChecklistTodos() {
    todoList.innerHTML = '';
    state.checklist.forEach(todo => {
      const li = document.createElement('li');
      li.className = `todo-item ${todo.done ? 'done' : ''}`;
      
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.className = 'todo-chk';
      chk.checked = todo.done;
      
      // Check event
      chk.addEventListener('change', () => {
        playClick();
        todo.done = chk.checked;
        saveStateToStorage();
        
        if (todo.done) {
          li.classList.add('done');
          checkAndAwardTodoCredits(todo);
        } else {
          li.classList.remove('done');
          todo.rewardClaimed = false;
          saveStateToStorage();
        }
      });

      const span = document.createElement('span');
      span.className = 'todo-txt';
      span.textContent = todo.text;

      // Custom rewards indicators based on item
      let rewardStr = '+10 ¢';
      if (todo.text.includes('25 mins')) rewardStr = '+30 ¢';
      else if (todo.text.includes('mood')) rewardStr = '+10 ¢';
      
      const badge = document.createElement('span');
      badge.className = 'todo-reward';
      badge.textContent = rewardStr;

      li.appendChild(chk);
      li.appendChild(span);
      li.appendChild(badge);
      
      // Include delete button for custom student entries
      if (todo.id > 3) {
        const delBtn = document.createElement('button');
        delBtn.innerHTML = '×';
        delBtn.className = 'todo-del-btn';
        delBtn.style.cssText = 'background:none; border:none; color:red; margin-left:8px; cursor:pointer; font-weight:bold; font-size:1.1rem;';
        delBtn.addEventListener('click', () => {
          playClick();
          state.checklist = state.checklist.filter(t => t.id !== todo.id);
          saveStateToStorage();
          renderChecklistTodos();
        });
        li.appendChild(delBtn);
      }

      todoList.appendChild(li);
    });
  }

  function checkAndAwardTodoCredits(todo) {
    if (todo.done && !todo.rewardClaimed) {
      let coinsVal = 10;
      if (todo.text.includes('25 mins')) coinsVal = 30;
      
      todo.rewardClaimed = true;
      saveStateToStorage();
      earnCredits(coinsVal);
      earnXp(20);
    }
  }

  // Add custom student daily checklists
  btnTodoAdd.addEventListener('click', () => {
    const txt = newTodoInput.value.trim();
    if (!txt) return;
    
    playClick();
    const newTodo = {
      id: Date.now(),
      text: txt,
      done: false,
      rewardClaimed: false
    };

    state.checklist.push(newTodo);
    saveStateToStorage();
    
    newTodoInput.value = '';
    renderChecklistTodos();
    earnXp(5);
  });

  // Allow enter key submission
  newTodoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnTodoAdd.click();
  });

  // WIDGET 3: Mood logging
  const btnMoods = document.querySelectorAll('.btn-mood');
  const moodStatusText = document.getElementById('moodStatusText');

  btnMoods.forEach(btn => {
    btn.addEventListener('click', () => {
      const mood = btn.dataset.mood;
      playClick();

      btnMoods.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      moodStatusText.innerHTML = `🧠 Logged mood state: <strong style="color:var(--neon-indigo);">${mood.toUpperCase()}</strong> (+10 ¢ / +20 XP awarded!)`;
      
      // Auto complete third checklist item if incomplete
      const todoTask3 = state.checklist.find(t => t.id === 3);
      if (todoTask3 && !todoTask3.done) {
        todoTask3.done = true;
        saveStateToStorage();
        renderChecklistTodos();
        checkAndAwardTodoCredits(todoTask3);
      }

      earnXp(20);
      earnCredits(10);
    });
  });

  // Initialize widgets state on load
  updatePomoTimerDisplay();
  renderChecklistTodos();


  // ==========================================================================
  // INCENTIVES CONSOLE TRIGGERS (Rewards Panel Claiming)
  // ==========================================================================
  const btnClaimRewards = document.getElementById('btnClaimRewards');

  btnClaimRewards.addEventListener('click', () => {
    playClick();
    
    let totalCompletedQuestsCount = 0;
    if (state.dailyQuests.stickers.complete) totalCompletedQuestsCount++;
    if (state.dailyQuests.notesWritten.complete) totalCompletedQuestsCount++;
    
    if (totalCompletedQuestsCount === 2) {
      earnCredits(100); // Massive overall day prize!
      earnXp(80);
      
      state.dailyQuests.stickers.complete = false;
      state.dailyQuests.stickers.progress = 0;
      state.dailyQuests.notesWritten.complete = false;
      saveStateToStorage();
      
      alert("🏆 Stellar job, Co-Lab student! You completed all daily quests. 100 Credits & 80 XP claimed. Quests reset for your next creative study session!");
      updateHeaderDashboard();
    } else {
      alert(`🎒 Keep going! You've completed ${totalCompletedQuestsCount} of 2 daily quests. Slap 2 stickers and scrawl study notes to claim your 100 Credits incentive reward!`);
    }
  });


  // ==========================================================================
  // STUDY ARCADE ENGINE (Mini-Games Hub)
  // ==========================================================================
  
  // 1. Desk vs Arcade Mode Toggling
  const togglesDesk = [document.getElementById('btnToggleDeskL'), document.getElementById('btnToggleDeskR')];
  const togglesArcade = [document.getElementById('btnToggleArcadeL'), document.getElementById('btnToggleArcadeR')];
  
  const zoneNoteDeskLeft = document.getElementById('zoneNoteDeskLeft');
  const zoneArcadeLeft = document.getElementById('zoneArcadeLeft');
  const zoneNoteDeskRight = document.getElementById('zoneNoteDeskRight');
  const zoneArcadeRight = document.getElementById('zoneArcadeRight');
  
  function switchNotebookMode(mode) {
    playClick();
    if (mode === 'arcade') {
      togglesDesk.forEach(b => b.classList.remove('active'));
      togglesArcade.forEach(b => b.classList.add('active'));
      
      zoneNoteDeskLeft.style.display = 'none';
      zoneArcadeLeft.style.display = 'flex';
      zoneNoteDeskRight.style.display = 'none';
      zoneArcadeRight.style.display = 'flex';
      
      // Load scrambler and quiz if not done yet
      if (!currentScrambleWord) loadNewVocabScramble();
      if (currentTriviaIndex === -1) loadTriviaQuestion();
      
      resizeFlightCanvas();
    } else {
      togglesDesk.forEach(b => b.classList.add('active'));
      togglesArcade.forEach(b => b.classList.remove('active'));
      
      zoneNoteDeskLeft.style.display = 'flex';
      zoneArcadeLeft.style.display = 'none';
      zoneNoteDeskRight.style.display = 'flex';
      zoneArcadeRight.style.display = 'none';
      
      if (flightGameRunning) endFlightGame();
    }
  }
  
  togglesDesk.forEach(btn => btn.addEventListener('click', () => switchNotebookMode('desk')));
  togglesArcade.forEach(btn => btn.addEventListener('click', () => switchNotebookMode('arcade')));


  // 2. FOCUS FLIGHT (Paper Plane Dodger) Game Loop
  const flightCanvas = document.getElementById('flightCanvas');
  const fCtx = flightCanvas.getContext('2d');
  const btnStartFlight = document.getElementById('btnStartFlight');
  const flightOverlay = document.getElementById('flightOverlay');
  const foTitle = document.getElementById('foTitle');
  const foSubtitle = document.getElementById('foSubtitle');
  const gameScoreVal = document.getElementById('gameScoreVal');
  const gameBestVal = document.getElementById('gameBestVal');
  
  let flightGameRunning = false;
  let flightAnimationId = null;
  let flightScore = 0;
  let flightBestScore = parseInt(localStorage.getItem('colabnote_flight_best') || '0');
  gameBestVal.textContent = flightBestScore;
  
  let plane = { x: 50, y: 100, vy: 0, gravity: 0.22, jump: -4.2, width: 22, height: 12 };
  let obstacles = [];
  let obstacleSpawnCounter = 0;
  let obstacleSpeed = 1.6;
  const obstacleGap = 80;
  
  function resizeFlightCanvas() {
    flightCanvas.width = 280;
    flightCanvas.height = 230;
  }
  resizeFlightCanvas();

  function startFlightGame() {
    playClick();
    initAudio();
    
    flightGameRunning = true;
    flightScore = 0;
    gameScoreVal.textContent = flightScore;
    
    plane = { x: 50, y: 100, vy: 0, gravity: 0.22, jump: -4.2, width: 22, height: 12 };
    obstacles = [];
    obstacleSpawnCounter = 0;
    obstacleSpeed = 1.6;
    
    flightOverlay.style.opacity = '0';
    flightOverlay.style.pointerEvents = 'none';
    
    if (flightAnimationId) cancelAnimationFrame(flightAnimationId);
    flightAnimationId = requestAnimationFrame(flightGameLoop);
  }
  
  btnStartFlight.addEventListener('click', startFlightGame);
  
  function triggerPlaneJump(e) {
    if (!flightGameRunning) return;
    if (e.type === 'keydown' && e.key !== ' ' && e.key !== 'ArrowUp') return;
    
    e.preventDefault();
    plane.vy = plane.jump;
    
    if (soundEnabled && audioCtx) {
      playChime(440, 'sine', 0.08, 0.04);
    }
  }
  
  flightCanvas.addEventListener('mousedown', triggerPlaneJump);
  flightCanvas.addEventListener('touchstart', triggerPlaneJump, { passive: false });
  document.addEventListener('keydown', triggerPlaneJump);

  function flightGameLoop() {
    if (!flightGameRunning) return;
    
    updateFlightPhysics();
    drawFlightScene();
    
    flightAnimationId = requestAnimationFrame(flightGameLoop);
  }

  function updateFlightPhysics() {
    plane.vy += plane.gravity;
    plane.y += plane.vy;
    
    if (plane.y < 0) {
      plane.y = 0;
      plane.vy = 0;
    }
    if (plane.y + plane.height > flightCanvas.height) {
      endFlightGame();
      return;
    }
    
    obstacleSpawnCounter++;
    if (obstacleSpawnCounter >= 110) {
      obstacleSpawnCounter = 0;
      
      const minHeight = 25;
      const maxHeight = flightCanvas.height - obstacleGap - minHeight;
      const topHeight = Math.floor(Math.random() * (maxHeight - minHeight)) + minHeight;
      const bottomHeight = flightCanvas.height - obstacleGap - topHeight;
      
      obstacles.push({
        x: flightCanvas.width,
        topHeight: topHeight,
        bottomHeight: bottomHeight,
        passed: false
      });
    }
    
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= obstacleSpeed;
      
      if (obs.x < -30) {
        obstacles.splice(i, 1);
        continue;
      }
      
      if (!obs.passed && obs.x + 20 < plane.x) {
        obs.passed = true;
        flightScore++;
        gameScoreVal.textContent = flightScore;
        
        earnCredits(2);
        earnXp(5);
        
        if (flightScore % 5 === 0) {
          obstacleSpeed += 0.2;
        }
        
        if (soundEnabled && audioCtx) {
          playChime(880, 'sine', 0.1, 0.05);
        }
      }
      
      if (plane.x + plane.width > obs.x && plane.x < obs.x + 20) {
        if (plane.y < obs.topHeight || plane.y + plane.height > flightCanvas.height - obs.bottomHeight) {
          endFlightGame();
          return;
        }
      }
    }
  }

  function drawFlightScene() {
    fCtx.clearRect(0, 0, flightCanvas.width, flightCanvas.height);
    
    fCtx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
    fCtx.lineWidth = 1;
    for (let x = 15; x < flightCanvas.width; x += 15) {
      fCtx.beginPath();
      fCtx.moveTo(x, 0);
      fCtx.lineTo(x, flightCanvas.height);
      fCtx.stroke();
    }
    fCtx.strokeStyle = 'rgba(99, 102, 241, 0.08)';
    for (let y = 12; y < flightCanvas.height; y += 12) {
      fCtx.beginPath();
      fCtx.moveTo(0, y);
      fCtx.lineTo(flightCanvas.width, y);
      fCtx.stroke();
    }
    
    obstacles.forEach(obs => {
      fCtx.fillStyle = '#fbbf24'; 
      fCtx.fillRect(obs.x, 0, 16, obs.topHeight - 12);
      
      fCtx.fillStyle = '#e2e8f0'; 
      fCtx.beginPath();
      fCtx.moveTo(obs.x, obs.topHeight - 12);
      fCtx.lineTo(obs.x + 16, obs.topHeight - 12);
      fCtx.lineTo(obs.x + 8, obs.topHeight);
      fCtx.closePath();
      fCtx.fill();
      
      fCtx.fillStyle = '#1e293b'; 
      fCtx.beginPath();
      fCtx.moveTo(obs.x + 5, obs.topHeight - 4);
      fCtx.lineTo(obs.x + 11, obs.topHeight - 4);
      fCtx.lineTo(obs.x + 8, obs.topHeight);
      fCtx.closePath();
      fCtx.fill();
      
      const bY = flightCanvas.height - obs.bottomHeight;
      fCtx.fillStyle = '#ec4899'; 
      fCtx.fillRect(obs.x, bY, 16, 12);
      fCtx.fillStyle = '#94a3b8'; 
      fCtx.fillRect(obs.x, bY + 12, 16, 4);
      fCtx.fillStyle = '#fbbf24'; 
      fCtx.fillRect(obs.x, bY + 16, 16, obs.bottomHeight - 16);
      
      fCtx.strokeStyle = '#1e293b';
      fCtx.lineWidth = 1.5;
      fCtx.strokeRect(obs.x, 0, 16, obs.topHeight - 12);
      fCtx.strokeRect(obs.x, bY + 16, 16, obs.bottomHeight - 16);
    });
    
    fCtx.save();
    fCtx.translate(plane.x + plane.width / 2, plane.y + plane.height / 2);
    const angle = Math.max(-0.4, Math.min(0.6, plane.vy * 0.08));
    fCtx.rotate(angle);
    
    fCtx.fillStyle = 'white';
    fCtx.strokeStyle = '#1e293b';
    fCtx.lineWidth = 1.5;
    
    fCtx.beginPath();
    fCtx.moveTo(10, 0); 
    fCtx.lineTo(-10, -6); 
    fCtx.lineTo(-6, 0); 
    fCtx.closePath();
    fCtx.fill();
    fCtx.stroke();
    
    fCtx.beginPath();
    fCtx.moveTo(10, 0);
    fCtx.lineTo(-10, 6); 
    fCtx.lineTo(-6, 0);
    fCtx.closePath();
    fCtx.fill();
    fCtx.stroke();
    
    fCtx.restore();
  }

  function endFlightGame() {
    flightGameRunning = false;
    if (flightAnimationId) cancelAnimationFrame(flightAnimationId);
    
    if (soundEnabled && audioCtx) {
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.35);
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    }
    
    if (flightScore > flightBestScore) {
      flightBestScore = flightScore;
      localStorage.setItem('colabnote_flight_best', flightBestScore);
      gameBestVal.textContent = flightBestScore;
      foSubtitle.textContent = `🎉 NEW HIGH SCORE! Credit Bonus +30!`;
      
      earnCredits(30);
      earnXp(50);
    } else {
      foSubtitle.textContent = `You dodged past ${flightScore} obstacles! Try again!`;
    }
    
    foTitle.textContent = `GAME OVER: ${flightScore}`;
    btnStartFlight.textContent = 'RETRY FLIGHT';
    
    flightOverlay.style.opacity = '1';
    flightOverlay.style.pointerEvents = 'auto';
  }


  // 3. STUDY VOCAB ANAGRAM SCRAMBLER GAME
  const scrambledWordText = document.getElementById('scrambledWordText');
  const scrambleGuessInput = document.getElementById('scrambleGuessInput');
  const btnSubmitScramble = document.getElementById('btnSubmitScramble');
  const scrambleFeedbackText = document.getElementById('scrambleFeedbackText');
  
  const vocabWords = [
    { answer: 'ALGORITHM', clue: 'Step-by-step logic rules kids study in coding class.' },
    { answer: 'MITOCHONDRIA', clue: 'Organelle powerhouse cell that produces ATP energy.' },
    { answer: 'PHOTOSYNTHESIS', clue: 'Sunlight converting food process plants do.' },
    { answer: 'GRAVITY', clue: 'Attractive force drawing items to centers.' },
    { answer: 'VELOCITY', clue: 'Speed indicating direction rate of travel.' },
    { answer: 'ASTEROID', clue: 'Space rock orbit circles around our sun.' },
    { answer: 'MUTATION', clue: 'Cell DNA sequence codes structural changes.' },
    { answer: 'NUCLEUS', clue: 'Core cellular center holding genetic genomes.' },
    { answer: 'ELECTRON', clue: 'Orbit negative particles in atom cores.' }
  ];
  
  let currentScrambleWord = '';
  let currentScrambleAnswer = '';
  let currentScrambleClue = '';
  
  function scrambleTextCharacters(str) {
    const chars = str.split('');
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    const scrambled = chars.join('');
    if (scrambled === str) return scrambleTextCharacters(str);
    return scrambled;
  }
  
  function loadNewVocabScramble() {
    const item = vocabWords[Math.floor(Math.random() * vocabWords.length)];
    currentScrambleAnswer = item.answer;
    currentScrambleClue = item.clue;
    currentScrambleWord = scrambleTextCharacters(item.answer);
    
    scrambledWordText.textContent = currentScrambleWord;
    scrambleFeedbackText.innerHTML = `Clue: <span style="font-weight:normal;color:#64748b;">${item.clue}</span>`;
    scrambleFeedbackText.style.color = '#475569';
    scrambleGuessInput.value = '';
  }
  
  function verifyScrambleGuess() {
    const guess = scrambleGuessInput.value.trim().toUpperCase();
    if (!guess) return;
    
    if (guess === currentScrambleAnswer) {
      scrambleFeedbackText.innerHTML = '🎉 CORRECT! **+20 Credits / +30 XP** earned!';
      scrambleFeedbackText.style.color = 'var(--neon-teal)';
      
      playCoinChime();
      earnCredits(20);
      earnXp(30);
      
      setTimeout(() => {
        loadNewVocabScramble();
      }, 2500);
    } else {
      scrambleFeedbackText.textContent = '❌ Incorrect! Try rearranging letters again!';
      scrambleFeedbackText.style.color = 'var(--neon-pink)';
      
      if (soundEnabled && audioCtx) {
        playChime(150, 'sawtooth', 0.2, 0.05);
      }
    }
  }
  
  btnSubmitScramble.addEventListener('click', verifyScrambleGuess);
  scrambleGuessInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') verifyScrambleGuess();
  });


  // 4. BRAIN TRIVIA MULTIPLE CHOICE FLASHCARD
  const triviaQuestionText = document.getElementById('triviaQuestionText');
  const triviaOptionsGrid = document.getElementById('triviaOptionsGrid');
  const triviaStreakVal = document.getElementById('triviaStreakVal');
  const btnNextTrivia = document.getElementById('btnNextTrivia');
  
  const triviaQuestions = [
    {
      q: "Which cell organelle acts as the powerhouse of cell metabolisms?",
      opts: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
      ans: 1
    },
    {
      q: "Which astronomical planet sits closest orbiting the sun?",
      opts: ["Venus", "Mercury", "Earth", "Mars"],
      ans: 1
    },
    {
      q: "What is the speed of light traveling in empty outer space?",
      opts: ["300,000 km/s", "150,000 km/s", "3,000 km/s", "30,000 km/s"],
      ans: 0
    },
    {
      q: "What programming styling language defines structural layouts on websites?",
      opts: ["Python", "HTML", "CSS", "SQL"],
      ans: 2
    },
    {
      q: "Which facial-horned dinosaur species lived in North America?",
      opts: ["T-Rex", "Triceratops", "Velociraptor", "Stegosaurus"],
      ans: 1
    },
    {
      q: "What cell structure controls all internal genomic functions?",
      opts: ["Nucleus", "Cytoplasm", "Vacuole", "Ribosome"],
      ans: 0
    }
  ];
  
  let currentTriviaIndex = -1;
  let triviaStreak = 0;
  
  function loadTriviaQuestion() {
    let newIdx = Math.floor(Math.random() * triviaQuestions.length);
    while (newIdx === currentTriviaIndex) {
      newIdx = Math.floor(Math.random() * triviaQuestions.length);
    }
    
    currentTriviaIndex = newIdx;
    const item = triviaQuestions[newIdx];
    
    triviaQuestionText.textContent = item.q;
    btnNextTrivia.style.display = 'none';
    
    triviaOptionsGrid.innerHTML = '';
    item.opts.forEach((optText, index) => {
      const btn = document.createElement('button');
      btn.className = 'btn-trivia-opt';
      btn.textContent = optText;
      btn.dataset.idx = index;
      
      btn.addEventListener('click', () => {
        handleTriviaAnswerSelect(btn, index, item.ans);
      });
      
      triviaOptionsGrid.appendChild(btn);
    });
  }
  
  function handleTriviaAnswerSelect(selectedBtn, selectedIdx, correctIdx) {
    const optionBtns = triviaOptionsGrid.querySelectorAll('.btn-trivia-opt');
    
    optionBtns.forEach(btn => {
      btn.classList.add('disabled');
    });
    
    if (selectedIdx === correctIdx) {
      selectedBtn.classList.add('correct');
      playCoinChime();
      
      triviaStreak++;
      triviaStreakVal.textContent = triviaStreak;
      
      earnCredits(10);
      earnXp(15);
      
      const todoTask3 = state.checklist.find(t => t.id === 3);
      if (todoTask3 && !todoTask3.done) {
        todoTask3.done = true;
        saveStateToStorage();
        renderChecklistTodos();
        checkAndAwardTodoCredits(todoTask3);
      }
    } else {
      selectedBtn.classList.add('incorrect');
      
      optionBtns.forEach(btn => {
        if (parseInt(btn.dataset.idx) === correctIdx) {
          btn.classList.add('correct');
        }
      });
      
      if (soundEnabled && audioCtx) {
        playChime(150, 'sawtooth', 0.2, 0.05);
      }
      
      triviaStreak = 0;
      triviaStreakVal.textContent = triviaStreak;
    }
    
    btnNextTrivia.style.display = 'block';
  }
  
  btnNextTrivia.addEventListener('click', () => {
    playClick();
    loadTriviaQuestion();
  });


  // --- Initialize Hub State ---
  updateHeaderDashboard();

});
