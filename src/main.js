import './style.css';

const scenesMeta = [
  { id: 'intro', label: 'Boot Sequence' },
  { id: 'xp', label: 'Stress Test 95' },
  { id: 'swift', label: 'Mama Motivation' },
  { id: 'dinner', label: 'House of Migo' },
  { id: 'garden', label: 'Garden Finale' },
];

const rewardScenes = scenesMeta.filter((scene) => !['intro', 'garden'].includes(scene.id));
const totalWaterTargets = rewardScenes.length;

const state = {
  sceneIndex: 0,
  water: 0,
  wateredScenes: scenesMeta.map(() => false),
};

const appRoot = document.querySelector('#app');

appRoot.innerHTML = `
  <div class="experience">
    <div class="jug-shell" data-jug-shell hidden>
      <div class="jug-water" data-water-fill></div>
      <div class="jug-glow"></div>
      <span class="jug-label" data-progress-label>0 / ${totalWaterTargets} gulps</span>
    </div>
    <main id="scene-root" class="scene-root"></main>
    <div class="particle-layer" data-particles></div>
    <div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
    <dialog id="letter-dialog">
      <article>
        <p class="section-title">Lashiya</p>
        <p>
          you are so freakin smart. the way you think, the way you handle things, it blows my mind. 
          you motivate me to become better, to think sharper, to be more like you in all the best ways. 
          you are incredible, and I hope you know that.
        </p>
        <p>
          your gaze, your eyes, when they find me, they spark something reckless in me. they makes me want to 
          fight every space monster, steal their souls, wash away their blood (because I know blood makes you faint) 
          and pluck every star from the sky just to weave them into the finest necklace for you to wear. how ironic, 
          a star adorned with constellations
        </p>
        <p>
          and how desperately I would surrender my existence just to be one of them, to dangle close to you, close 
          to your heart. oh, to be as blessed as the stars that rest against your skin
        </p>
        <p>
          you look at me with this glint in your eyes, you touch me with this unbearable tenderness, that I have 
          aligned the stars in the sky for you. but no matter how much I try, no matter how much time passes, 
          I will never get over it
        </p>
        <p>
          not even if I am killed fighting space monsters for you
        </p>
        <p>Forever your fan,<br />Shaunak ❤️</p>
        <button class="primary" data-close-letter>Keep glowing</button>
      </article>
    </dialog>
  </div>
`;

const sceneRoot = document.querySelector('#scene-root');
const toast = document.querySelector('#toast');
const letterDialog = document.querySelector('#letter-dialog');
const letterCloseBtn = letterDialog.querySelector('[data-close-letter]');
const jugShell = document.querySelector('[data-jug-shell]');
const jugFill = document.querySelector('[data-water-fill]');
const progressLabel = document.querySelector('[data-progress-label]');
const particleLayer = document.querySelector('[data-particles]');

let toastTimeout;
let audioCtx;
let onLetterClose = null;

const showToast = (message) => {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 3800);
};

const ensureJugVisible = () => {
  if (jugShell.hidden) {
    jugShell.hidden = false;
    requestAnimationFrame(() => {
      jugShell.classList.add('visible');
    });
  }
};

const spawnParticles = () => {
  for (let i = 0; i < 10; i += 1) {
    const spark = document.createElement('span');
    spark.className = 'water-spark';
    spark.style.left = `${70 + Math.random() * 60}px`;
    spark.style.top = `${Math.random() * 40}px`;
    spark.style.setProperty('--tx', `${-20 + Math.random() * 40}px`);
    particleLayer.appendChild(spark);
    setTimeout(() => spark.remove(), 1200);
  }
};

const playChime = () => {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 540;
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
  } catch (error) {
    // Audio not critical; ignore failures.
  }
};

const playWoosh = () => {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.6);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const decay = Math.exp(-i / (audioCtx.sampleRate * 0.22));
      data[i] = (Math.random() * 2 - 1) * decay;
    }
    const noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 380;
    filter.Q.value = 0.9;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.28, audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.65);
    noiseSource.connect(filter).connect(gain).connect(audioCtx.destination);
    noiseSource.start();
    noiseSource.stop(audioCtx.currentTime + 0.7);
  } catch (error) {
    // silently fail if audio cannot initialize
  }
};

const triggerJugCelebration = () => {
  ensureJugVisible();
  jugShell.classList.add('celebrate');
  spawnParticles();
  setTimeout(() => jugShell.classList.remove('celebrate'), 1000);
};

const playFart = () => {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.8);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const t = i / bufferSize;
      const decay = Math.exp(-4 * t);
      const wobble = Math.sin(t * 8 * Math.PI) * 0.4 + 0.6;
      data[i] = (Math.random() * 2 - 1) * decay * wobble;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 160;
    filter.Q.value = 3;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
    source.connect(filter).connect(gain).connect(audioCtx.destination);
    source.start();
    source.stop(audioCtx.currentTime + 0.8);
  } catch (error) {
    // audio optional
  }
};

const prepareJugForFinale = () => {
  ensureJugVisible();
  jugShell.classList.add('final-ready');
  if (state.water >= totalWaterTargets) {
    jugFill.style.height = 'calc(100% - 6px)';
    progressLabel.textContent = `${totalWaterTargets} / ${totalWaterTargets} gulps`;
  } else {
    updateJug();
  }
};

const retireJugAfterFinalPour = () => {
  jugShell.classList.remove('final-ready');
  jugShell.classList.remove('visible');
  jugShell.classList.add('vanishing');
  setTimeout(() => {
    jugShell.hidden = true;
    jugShell.classList.remove('vanishing');
    jugFill.style.height = '0';
  }, 700);
};

const updateJug = () => {
  const ratio = Math.max(0, Math.min(1, state.water / totalWaterTargets));
  jugFill.style.height = ratio === 0 ? '0%' : `calc(${ratio * 100}% - 6px)`;
  progressLabel.textContent = `${state.water} / ${totalWaterTargets} gulps`;
};

const awardWater = (message, options = {}) => {
  if (state.wateredScenes[state.sceneIndex]) return;
  state.wateredScenes[state.sceneIndex] = true;
  state.water = Math.min(totalWaterTargets, state.water + 1);
  updateJug();
  showToast(message);
  playChime();
  triggerJugCelebration();
  if (options.autoNext) {
    setTimeout(() => {
      if (options.onBeforeNext) options.onBeforeNext();
      goToNextScene();
    }, options.delay ?? 1500);
  }
};

const goToScene = (index) => {
  state.sceneIndex = Math.max(0, Math.min(index, scenesMeta.length - 1));
  renderScene();
};

const goToNextScene = () => {
  if (state.sceneIndex >= scenesMeta.length - 1) return;
  state.sceneIndex += 1;
  renderScene();
};

const renderIntroScene = () => ({
  html: `
    <section class="scene intro-scene">
      <div class="intro-card">
        <p class="eyebrow">Level up the jug</p>
        <h1>Game</h1>
        <p class="subtitle">
          Click through ridiculous mini-scenes, earn water, bloom the plant, open the love letter.
        </p>
        <button class="primary" data-start>Ready? My pretty Lashiya baby?</button>
      </div>
    </section>
  `,
  bind() {
    sceneRoot.querySelector('[data-start]').addEventListener('click', () => {
      goToScene(1);
    });
  },
});

const renderXpScene = () => ({
  html: `
    <section class="scene xp-scene">
      <div class="xp-horizon"></div>
      <div class="xp-popup-shell">
        <div class="xp-popup visible" data-pane="ask">
          <h2>Are you stressed bozo?</h2>
          <div class="button-row">
            <button class="primary" data-ans="yes">Yes</button>
            <button class="ghost" data-ans="no">No</button>
          </div>
        </div>
        <div class="xp-popup" data-pane="flowers">
          <h2>Haw your self-doubt killed this plant.</h2>
          <div class="wilted-flower" aria-hidden="true">
            <div class="pot"></div>
            <div class="stem"></div>
            <div class="leaf leaf-left"></div>
            <div class="leaf leaf-right"></div>
            <div class="bloom"></div>
          </div>
          <button class="primary" data-retry>Revive it?</button>
        </div>
        <div class="xp-popup" data-pane="confirm">
          <h2>Are you sure you don’t feel like stress farting rn? Because I heard one.</h2>
          <button class="primary" data-action="fart">Yes I farted bwahahah</button>
        </div>
      </div>
    </section>
  `,
  bind() {
    const panes = sceneRoot.querySelectorAll('[data-pane]');
    const showPane = (name) => {
      panes.forEach((pane) => {
        pane.classList.toggle('visible', pane.dataset.pane === name);
      });
    };

    sceneRoot.querySelector('[data-ans="yes"]').addEventListener('click', () => {
      showPane('flowers');
    });

    sceneRoot.querySelector('[data-ans="no"]').addEventListener('click', () => {
      showPane('confirm');
    });

    sceneRoot.querySelector('[data-retry]').addEventListener('click', () => {
      showPane('ask');
    });

    sceneRoot.querySelector('[data-action="fart"]').addEventListener('click', () => {
      playFart();
      awardWater('Stress-free swagger unlocked.', { autoNext: true });
    });
  },
});

const renderSwiftScene = () => ({
  html: `
    <section class="scene swift-scene">
      <div class="starfield"></div>
      <div class="swift-card">
        <p class="eyebrow">Words from mama</p>
        <h2 class="swift-title">Mama didn’t raise a quitter</h2>
        <button class="primary" data-action="play-quote">Play the pep talk</button>
        <p class="quote-line" data-quote-line tabindex="-1">
          “And you’ve got no reason to be afraid. You’re on your own, kid, yeah, you can face this.”
        </p>
        <audio
          preload="none"
          data-voice-note
          hidden
          controls
          src="/audio/pep-talk.mp3"
        >
          Drop your voice note in <code>public/audio/pep-talk.mp3</code>.
        </audio>
        <button class="primary" data-action="collect">Collect the water</button>
      </div>
    </section>
  `,
  bind() {
    const playBtn = sceneRoot.querySelector('[data-action="play-quote"]');
    const quoteLine = sceneRoot.querySelector('[data-quote-line]');
    const audio = sceneRoot.querySelector('[data-voice-note]');

    if (audio) {
      audio.addEventListener('error', () => {
        showToast('Could not load the pep talk audio. Double-check the link.');
      });
    }

    playBtn.addEventListener('click', () => {
      playBtn.disabled = true;
      playBtn.textContent = 'Pep talk playing…';
      quoteLine.classList.add('visible');
      quoteLine.focus({ preventScroll: true });
      if (audio) {
        audio.hidden = false;
        audio.currentTime = 0;
        audio.load();
        audio.play().catch(() => {
          // autoplay might be blocked; user can use controls once revealed
        });
      }
    });

    sceneRoot.querySelector('[data-action="collect"]').addEventListener('click', () => {
      awardWater('Taylor mommys blessing acquired.', { autoNext: true });
    });
  },
});

const renderDinnerScene = () => ({
  html: `
    <section class="scene dinner-scene">
      <div class="restaurant-sign">House of Migo</div>
      <div class="tableau">
        <div class="table-cloth"></div>
        <div class="candle left"></div>
        <div class="candle right"></div>
      </div>
      <p class="dialogue" data-dinner-message aria-live="polite"></p>
      <div class="button-column dinner-actions" data-choice-row>
        <button class="primary" data-choice="date">Yes, I want a date with my handsome and sexy man!!</button>
        <button class="secondary" data-choice="study">Nah, I'll study bitch</button>
        <button class="destructive hidden" data-choice="order">Let’s order pasta + mango shake</button>
        <button class="ghost hidden" data-choice="apologize">Soie, I didn't mean to</button>
      </div>
      <div class="angry-popup" data-angry>
        Didn’t I Ask You To Study Lashiya? Are you trying to be a bad girl?
      </div>
    </section>
  `,
  bind() {
    const message = sceneRoot.querySelector('[data-dinner-message]');
    const candles = sceneRoot.querySelectorAll('.candle');
    const anger = sceneRoot.querySelector('[data-angry]');
    const choiceRow = sceneRoot.querySelector('[data-choice-row]');
    const buttons = {
      date: sceneRoot.querySelector('[data-choice="date"]'),
      study: sceneRoot.querySelector('[data-choice="study"]'),
      order: sceneRoot.querySelector('[data-choice="order"]'),
      apologize: sceneRoot.querySelector('[data-choice="apologize"]'),
    };

    const disableAll = () => {
      Object.values(buttons).forEach((btn) => {
        btn.disabled = true;
      });
    };

    const setMessage = (copy) => {
      message.textContent = copy ?? '';
      message.classList.toggle('visible', Boolean(copy));
    };

    const flashAnger = () => {
      anger.classList.add('visible');
      setTimeout(() => anger.classList.remove('visible'), 3600);
    };

    buttons.study.addEventListener('click', () => {
      if (buttons.study.disabled) return;
      candles.forEach((candle) => {
        candle.classList.remove('out');
        candle.classList.add('blowing');
        setTimeout(() => candle.classList.add('out'), 480);
        setTimeout(() => candle.classList.remove('blowing'), 1200);
      });
      playWoosh();
      setMessage('Whoooosh — candles out. Study glow unlocked.');
      disableAll();
      awardWater('Discipline bonus added to jug.', { autoNext: true });
    });

    buttons.date.addEventListener('click', () => {
      buttons.date.classList.add('hidden');
      buttons.order.classList.remove('hidden');
      setMessage('Cute. Study and excel first, then I’m all yours.');
    });

    buttons.order.addEventListener('click', () => {
      buttons.order.disabled = true;
      buttons.study.classList.add('hidden');
      buttons.apologize.classList.remove('hidden');
      choiceRow.classList.add('stacked');
      flashAnger();
      setMessage('No ma’am. Close the menu, apologize, and open those notes.');
    });

    buttons.apologize.addEventListener('click', () => {
      disableAll();
      setMessage('Apology accepted. Back to the books!');
      awardWater('Date-night discipline +1.', { autoNext: true });
    });
  },
});

const renderGardenScene = () => ({
  html: `
    <section class="scene garden-scene">
      <div class="garden-grid">
        <div class="plant-stage">
          <div class="plant" data-plant>
            <div class="pot"></div>
            <div class="stem"></div>
            <div class="leaf leaf-left"></div>
            <div class="leaf leaf-right"></div>
            <div class="bloom" aria-hidden="true">
              <span class="petal petal-1"></span>
              <span class="petal petal-2"></span>
              <span class="petal petal-3"></span>
              <span class="petal petal-4"></span>
              <span class="petal petal-5"></span>
              <span class="petal petal-6"></span>
              <span class="petal petal-7"></span>
              <span class="petal petal-8"></span>
              <span class="flower-core"></span>
            </div>
          </div>
          <div class="magical-bloom not-loaded" data-magical-bloom hidden aria-hidden="true">
            <div class="night"></div>
            <div class="flowers">
              <div class="flower flower--1">
                <div class="flower__leafs flower__leafs--1">
                  <div class="flower__leaf flower__leaf--1"></div>
                  <div class="flower__leaf flower__leaf--2"></div>
                  <div class="flower__leaf flower__leaf--3"></div>
                  <div class="flower__leaf flower__leaf--4"></div>
                  <div class="flower__white-circle"></div>
                  <div class="flower__light flower__light--1"></div>
                  <div class="flower__light flower__light--2"></div>
                  <div class="flower__light flower__light--3"></div>
                  <div class="flower__light flower__light--4"></div>
                  <div class="flower__light flower__light--5"></div>
                  <div class="flower__light flower__light--6"></div>
                  <div class="flower__light flower__light--7"></div>
                  <div class="flower__light flower__light--8"></div>
                </div>
                <div class="flower__line">
                  <div class="flower__line__leaf flower__line__leaf--1"></div>
                  <div class="flower__line__leaf flower__line__leaf--2"></div>
                  <div class="flower__line__leaf flower__line__leaf--3"></div>
                  <div class="flower__line__leaf flower__line__leaf--4"></div>
                  <div class="flower__line__leaf flower__line__leaf--5"></div>
                  <div class="flower__line__leaf flower__line__leaf--6"></div>
                </div>
              </div>
              <div class="flower flower--2">
                <div class="flower__leafs flower__leafs--2">
                  <div class="flower__leaf flower__leaf--1"></div>
                  <div class="flower__leaf flower__leaf--2"></div>
                  <div class="flower__leaf flower__leaf--3"></div>
                  <div class="flower__leaf flower__leaf--4"></div>
                  <div class="flower__white-circle"></div>
                  <div class="flower__light flower__light--1"></div>
                  <div class="flower__light flower__light--2"></div>
                  <div class="flower__light flower__light--3"></div>
                  <div class="flower__light flower__light--4"></div>
                  <div class="flower__light flower__light--5"></div>
                  <div class="flower__light flower__light--6"></div>
                  <div class="flower__light flower__light--7"></div>
                  <div class="flower__light flower__light--8"></div>
                </div>
                <div class="flower__line">
                  <div class="flower__line__leaf flower__line__leaf--1"></div>
                  <div class="flower__line__leaf flower__line__leaf--2"></div>
                  <div class="flower__line__leaf flower__line__leaf--3"></div>
                  <div class="flower__line__leaf flower__line__leaf--4"></div>
                </div>
              </div>
              <div class="flower flower--3">
                <div class="flower__leafs flower__leafs--3">
                  <div class="flower__leaf flower__leaf--1"></div>
                  <div class="flower__leaf flower__leaf--2"></div>
                  <div class="flower__leaf flower__leaf--3"></div>
                  <div class="flower__leaf flower__leaf--4"></div>
                  <div class="flower__white-circle"></div>
                  <div class="flower__light flower__light--1"></div>
                  <div class="flower__light flower__light--2"></div>
                  <div class="flower__light flower__light--3"></div>
                  <div class="flower__light flower__light--4"></div>
                  <div class="flower__light flower__light--5"></div>
                  <div class="flower__light flower__light--6"></div>
                  <div class="flower__light flower__light--7"></div>
                  <div class="flower__light flower__light--8"></div>
                </div>
                <div class="flower__line">
                  <div class="flower__line__leaf flower__line__leaf--1"></div>
                  <div class="flower__line__leaf flower__line__leaf--2"></div>
                  <div class="flower__line__leaf flower__line__leaf--3"></div>
                  <div class="flower__line__leaf flower__line__leaf--4"></div>
                </div>
              </div>
              <div class="grow-ans" style="--d:1.2s">
                <div class="flower__g-long">
                  <div class="flower__g-long__top"></div>
                  <div class="flower__g-long__bottom"></div>
                </div>
              </div>
              <div class="growing-grass">
                <div class="flower__grass flower__grass--1">
                  <div class="flower__grass--top"></div>
                  <div class="flower__grass--bottom"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--1"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--2"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--3"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--4"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--5"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--6"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--7"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--8"></div>
                  <div class="flower__grass__overlay"></div>
                </div>
              </div>
              <div class="growing-grass">
                <div class="flower__grass flower__grass--2">
                  <div class="flower__grass--top"></div>
                  <div class="flower__grass--bottom"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--1"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--2"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--3"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--4"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--5"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--6"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--7"></div>
                  <div class="flower__grass__leaf flower__grass__leaf--8"></div>
                  <div class="flower__grass__overlay"></div>
                </div>
              </div>
              <div class="grow-ans" style="--d:2.4s">
                <div class="flower__g-right flower__g-right--1">
                  <div class="leaf"></div>
                </div>
              </div>
              <div class="grow-ans" style="--d:2.8s">
                <div class="flower__g-right flower__g-right--2">
                  <div class="leaf"></div>
                </div>
              </div>
              <div class="grow-ans" style="--d:2.8s">
                <div class="flower__g-front">
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--1">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--2">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--3">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--4">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--5">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--6">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--7">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--8">
                    <div class="flower__g-front__leaf"></div>
                  </div>
                  <div class="flower__g-front__line"></div>
                </div>
              </div>
              <div class="grow-ans" style="--d:3.2s">
                <div class="flower__g-fr">
                  <div class="leaf"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--1"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--2"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--3"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--4"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--5"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--6"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--7"></div>
                  <div class="flower__g-fr__leaf flower__g-fr__leaf--8"></div>
                </div>
              </div>
              <div class="long-g long-g--0">
                <div class="grow-ans" style="--d:3s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:2.2s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:3.4s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:3.6s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
              <div class="long-g long-g--1">
                <div class="grow-ans" style="--d:3.6s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:3.8s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:4s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:4.2s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
              <div class="long-g long-g--2">
                <div class="grow-ans" style="--d:4s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:4.2s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:4.4s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:4.6s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
              <div class="long-g long-g--3">
                <div class="grow-ans" style="--d:4s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:4.2s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:3s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:3.6s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
              <div class="long-g long-g--4">
                <div class="grow-ans" style="--d:4s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:4.2s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:3s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:3.6s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
              <div class="long-g long-g--5">
                <div class="grow-ans" style="--d:4s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:4.2s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:3s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:3.6s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
              <div class="long-g long-g--6">
                <div class="grow-ans" style="--d:4.2s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:4.4s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:4.6s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:4.8s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
              <div class="long-g long-g--7">
                <div class="grow-ans" style="--d:3s">
                  <div class="leaf leaf--0"></div>
                </div>
                <div class="grow-ans" style="--d:3.2s">
                  <div class="leaf leaf--1"></div>
                </div>
                <div class="grow-ans" style="--d:3.5s">
                  <div class="leaf leaf--2"></div>
                </div>
                <div class="grow-ans" style="--d:3.6s">
                  <div class="leaf leaf--3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button class="primary" data-water-plant>Pour jug into roots</button>
        <button class="primary letter-cta" data-letter-cta hidden>You&apos;ve got a letter</button>
        <div class="envelope" data-envelope hidden>
          <div class="envelope-body">
            <div class="envelope-flap"></div>
            <div class="envelope-letter"></div>
            <div class="envelope-heart" aria-hidden="true"></div>
          </div>
          <button class="ghost" data-open-envelope>Open</button>
        </div>
      </div>
      <div class="door" data-door hidden>
        <div class="door-window"></div>
        <button class="knob" data-door-knob aria-label="door knob"></button>
      </div>
      <p class="door-hint" data-door-hint hidden>Click on the door knob to exit.</p>
    </section>
  `,
  bind() {
    prepareJugForFinale();
    const plantStage = sceneRoot.querySelector('.plant-stage');
    const plant = sceneRoot.querySelector('[data-plant]');
    const magicalBloom = sceneRoot.querySelector('[data-magical-bloom]');
    const waterBtn = sceneRoot.querySelector('[data-water-plant]');
    const letterCta = sceneRoot.querySelector('[data-letter-cta]');
    const envelope = sceneRoot.querySelector('[data-envelope]');
    const envelopeBtn = sceneRoot.querySelector('[data-open-envelope]');
    const hint = sceneRoot.querySelector('[data-door-hint]');
    const door = sceneRoot.querySelector('[data-door]');
    const doorKnob = sceneRoot.querySelector('[data-door-knob]');
    let plantWatered = false;
    let letterViewed = false;
    let finaleComplete = false;
    let bloomDismissed = false;

    const stageEnvelope = () => {
      if (plantStage && envelope.parentElement !== plantStage) {
        plantStage.appendChild(envelope);
      }
      envelope.hidden = false;
      envelope.classList.add('centered');
      requestAnimationFrame(() => envelope.classList.add('visible'));
    };

    const startMagicalBloom = () => {
      magicalBloom.hidden = false;
      magicalBloom.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => {
        magicalBloom.classList.add('active');
        magicalBloom.classList.remove('not-loaded');
      });
    };

    const revealLetterCta = () => {
      letterCta.hidden = false;
      letterCta.classList.add('revealed');
      letterCta.focus({ preventScroll: true });
    };

    const hideMagicalBloom = (afterHide) => {
      if (bloomDismissed || magicalBloom.hidden) return;
      bloomDismissed = true;
      magicalBloom.classList.remove('active');
      magicalBloom.classList.add('fading');
      setTimeout(() => {
        magicalBloom.hidden = true;
        magicalBloom.setAttribute('aria-hidden', 'true');
        magicalBloom.classList.remove('fading');
        if (typeof afterHide === 'function') afterHide();
      }, 600);
    };

    waterBtn.addEventListener('click', () => {
      if (state.water < totalWaterTargets) {
        showToast('More water from past pages first!');
        return;
      }
      if (plantWatered) {
        showToast('Roots already soaked—open the envelope!');
        return;
      }
      plantWatered = true;
      state.wateredScenes[state.sceneIndex] = true;
      waterBtn.disabled = true;
      waterBtn.textContent = 'Roots soaking…';
      retireJugAfterFinalPour();
      plant.classList.add('blooming');
      showToast('Plant bloomed! Letter inbound.');
      setTimeout(() => {
        plant.classList.add('vanish');
      }, 1500);
      setTimeout(() => {
        waterBtn.classList.add('hidden');
        startMagicalBloom();
      }, 1900);
      setTimeout(() => {
        revealLetterCta();
      }, 5200);
    });

    letterCta.addEventListener('click', () => {
      if (!plantWatered) {
        showToast('Pour the jug first!');
        return;
      }
      if (!letterCta.hidden && !letterCta.disabled) {
        letterCta.disabled = true;
        letterCta.textContent = 'Letter on the way…';
        hideMagicalBloom(stageEnvelope);
        setTimeout(() => {
          letterCta.hidden = true;
        }, 400);
      }
    });

    envelopeBtn.addEventListener('click', () => {
      if (!plantWatered) {
        showToast('Pour the jug first!');
        return;
      }
      envelope.classList.add('opened');
      envelopeBtn.disabled = true;
      onLetterClose = () => {
        hint.hidden = false;
        hint.classList.remove('hidden');
        door.hidden = false;
        envelope.classList.add('vanish');
        setTimeout(() => {
          envelope.hidden = true;
        }, 500);
        letterViewed = true;
      };
      letterDialog.showModal();
    });

    doorKnob.addEventListener('click', () => {
      if (!letterViewed) {
        showToast('Open your letter first!');
        return;
      }
      if (finaleComplete) return;
      finaleComplete = true;
      sceneRoot.innerHTML = `
        <section class="scene pastel-finale" aria-live="polite">
          <div class="finale-backdrop" aria-hidden="true"></div>
          <div class="finale-card">
            <p class="finale-eyebrow">Pastel send-off</p>
            <h2>All the best for tomorrow baby!!!! You got this my smarty poopy.</h2>
          </div>
        </section>
      `;
    });
  },
});

const sceneFactories = {
  intro: renderIntroScene,
  xp: renderXpScene,
  swift: renderSwiftScene,
  dinner: renderDinnerScene,
  garden: renderGardenScene,
};

const renderScene = () => {
  const scene = scenesMeta[state.sceneIndex];
  document.body.dataset.scene = scene.id;
  const factory = sceneFactories[scene.id];
  const { html, bind } = factory();
  sceneRoot.innerHTML = html;
  bind();
};

letterCloseBtn.addEventListener('click', () => {
  letterDialog.close();
});

letterDialog.addEventListener('close', () => {
  if (typeof onLetterClose === 'function') {
    onLetterClose();
    onLetterClose = null;
  }
});

updateJug();
renderScene();
