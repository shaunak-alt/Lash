(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))d(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&d(r)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function d(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const w=[{id:"intro",label:"Boot Sequence"},{id:"xp",label:"Stress Test 95"},{id:"swift",label:"Mama Motivation"},{id:"dinner",label:"House of Migo"},{id:"garden",label:"Garden Finale"}],P=w.filter(s=>!["intro","garden"].includes(s.id)),u=P.length,n={sceneIndex:0,water:0,wateredScenes:w.map(()=>!1)},N=document.querySelector("#app");N.innerHTML=`
  <div class="experience">
    <div class="jug-shell" data-jug-shell hidden>
      <div class="jug-water" data-water-fill></div>
      <div class="jug-glow"></div>
      <span class="jug-label" data-progress-label>0 / ${u} gulps</span>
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
`;const o=document.querySelector("#scene-root"),b=document.querySelector("#toast"),y=document.querySelector("#letter-dialog"),F=y.querySelector("[data-close-letter]"),f=document.querySelector("[data-jug-shell]"),L=document.querySelector("[data-water-fill]"),C=document.querySelector("[data-progress-label]"),z=document.querySelector("[data-particles]");let M,a,p=null;const v=s=>{b.textContent=s,b.hidden=!1,clearTimeout(M),M=setTimeout(()=>{b.hidden=!0},3800)},E=()=>{f.hidden&&(f.hidden=!1,requestAnimationFrame(()=>{f.classList.add("visible")}))},V=()=>{for(let s=0;s<10;s+=1){const l=document.createElement("span");l.className="water-spark",l.style.left=`${70+Math.random()*60}px`,l.style.top=`${Math.random()*40}px`,l.style.setProperty("--tx",`${-20+Math.random()*40}px`),z.appendChild(l),setTimeout(()=>l.remove(),1200)}},D=()=>{try{a=a||new(window.AudioContext||window.webkitAudioContext),a.state==="suspended"&&a.resume();const s=a.createOscillator(),l=a.createGain();s.type="triangle",s.frequency.value=540,l.gain.setValueAtTime(.001,a.currentTime),l.gain.exponentialRampToValueAtTime(.2,a.currentTime+.01),l.gain.exponentialRampToValueAtTime(.001,a.currentTime+.6),s.connect(l).connect(a.destination),s.start(),s.stop(a.currentTime+.6)}catch{}},O=()=>{try{a=a||new(window.AudioContext||window.webkitAudioContext),a.state==="suspended"&&a.resume();const s=Math.floor(a.sampleRate*.6),l=a.createBuffer(1,s,a.sampleRate),i=l.getChannelData(0);for(let r=0;r<s;r+=1){const _=Math.exp(-r/(a.sampleRate*.22));i[r]=(Math.random()*2-1)*_}const d=a.createBufferSource();d.buffer=l;const e=a.createBiquadFilter();e.type="bandpass",e.frequency.value=380,e.Q.value=.9;const t=a.createGain();t.gain.setValueAtTime(.001,a.currentTime),t.gain.linearRampToValueAtTime(.28,a.currentTime+.02),t.gain.exponentialRampToValueAtTime(.001,a.currentTime+.65),d.connect(e).connect(t).connect(a.destination),d.start(),d.stop(a.currentTime+.7)}catch{}},$=()=>{E(),f.classList.add("celebrate"),V(),setTimeout(()=>f.classList.remove("celebrate"),1e3)},Y=()=>{try{a=a||new(window.AudioContext||window.webkitAudioContext),a.state==="suspended"&&a.resume();const s=Math.floor(a.sampleRate*.8),l=a.createBuffer(1,s,a.sampleRate),i=l.getChannelData(0);for(let r=0;r<s;r+=1){const _=r/s,c=Math.exp(-4*_),m=Math.sin(_*8*Math.PI)*.4+.6;i[r]=(Math.random()*2-1)*c*m}const d=a.createBufferSource();d.buffer=l;const e=a.createBiquadFilter();e.type="bandpass",e.frequency.value=160,e.Q.value=3;const t=a.createGain();t.gain.setValueAtTime(.001,a.currentTime),t.gain.linearRampToValueAtTime(.3,a.currentTime+.04),t.gain.exponentialRampToValueAtTime(.001,a.currentTime+.8),d.connect(e).connect(t).connect(a.destination),d.start(),d.stop(a.currentTime+.8)}catch{}},G=()=>{E(),f.classList.add("final-ready"),n.water>=u?(L.style.height="calc(100% - 6px)",C.textContent=`${u} / ${u} gulps`):S()},W=()=>{f.classList.remove("final-ready"),f.classList.remove("visible"),f.classList.add("vanishing"),setTimeout(()=>{f.hidden=!0,f.classList.remove("vanishing"),L.style.height="0"},700)},S=()=>{const s=Math.max(0,Math.min(1,n.water/u));L.style.height=s===0?"0%":`calc(${s*100}% - 6px)`,C.textContent=`${n.water} / ${u} gulps`},h=(s,l={})=>{n.wateredScenes[n.sceneIndex]||(n.wateredScenes[n.sceneIndex]=!0,n.water=Math.min(u,n.water+1),S(),v(s),D(),$(),l.autoNext&&setTimeout(()=>{l.onBeforeNext&&l.onBeforeNext(),J()},l.delay??1500))},H=s=>{n.sceneIndex=Math.max(0,Math.min(s,w.length-1)),k()},J=()=>{n.sceneIndex>=w.length-1||(n.sceneIndex+=1,k())},K=()=>({html:`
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
  `,bind(){o.querySelector("[data-start]").addEventListener("click",()=>{H(1)})}}),Q=()=>({html:`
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
  `,bind(){const s=o.querySelectorAll("[data-pane]"),l=i=>{s.forEach(d=>{d.classList.toggle("visible",d.dataset.pane===i)})};o.querySelector('[data-ans="yes"]').addEventListener("click",()=>{l("flowers")}),o.querySelector('[data-ans="no"]').addEventListener("click",()=>{l("confirm")}),o.querySelector("[data-retry]").addEventListener("click",()=>{l("ask")}),o.querySelector('[data-action="fart"]').addEventListener("click",()=>{Y(),h("Stress-free swagger unlocked.",{autoNext:!0})})}}),X=()=>({html:`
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
  `,bind(){const s=o.querySelector('[data-action="play-quote"]'),l=o.querySelector("[data-quote-line]"),i=o.querySelector("[data-voice-note]");i&&i.addEventListener("error",()=>{v("Could not load the pep talk audio. Double-check the link.")}),s.addEventListener("click",()=>{s.disabled=!0,s.textContent="Pep talk playing…",l.classList.add("visible"),l.focus({preventScroll:!0}),i&&(i.hidden=!1,i.currentTime=0,i.load(),i.play().catch(()=>{}))}),o.querySelector('[data-action="collect"]').addEventListener("click",()=>{h("Taylor mommys blessing acquired.",{autoNext:!0})})}}),U=()=>({html:`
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
  `,bind(){const s=o.querySelector("[data-dinner-message]"),l=o.querySelectorAll(".candle"),i=o.querySelector("[data-angry]"),d=o.querySelector("[data-choice-row]"),e={date:o.querySelector('[data-choice="date"]'),study:o.querySelector('[data-choice="study"]'),order:o.querySelector('[data-choice="order"]'),apologize:o.querySelector('[data-choice="apologize"]')},t=()=>{Object.values(e).forEach(c=>{c.disabled=!0})},r=c=>{s.textContent=c??"",s.classList.toggle("visible",!!c)},_=()=>{i.classList.add("visible"),setTimeout(()=>i.classList.remove("visible"),3600)};e.study.addEventListener("click",()=>{e.study.disabled||(l.forEach(c=>{c.classList.remove("out"),c.classList.add("blowing"),setTimeout(()=>c.classList.add("out"),480),setTimeout(()=>c.classList.remove("blowing"),1200)}),O(),r("Whoooosh — candles out. Study glow unlocked."),t(),h("Discipline bonus added to jug.",{autoNext:!0}))}),e.date.addEventListener("click",()=>{e.date.classList.add("hidden"),e.order.classList.remove("hidden"),r("Cute. Study and excel first, then I’m all yours.")}),e.order.addEventListener("click",()=>{e.order.disabled=!0,e.study.classList.add("hidden"),e.apologize.classList.remove("hidden"),d.classList.add("stacked"),_(),r("No ma’am. Close the menu, apologize, and open those notes.")}),e.apologize.addEventListener("click",()=>{t(),r("Apology accepted. Back to the books!"),h("Date-night discipline +1.",{autoNext:!0})})}}),Z=()=>({html:`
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
  `,bind(){G();const s=o.querySelector(".plant-stage"),l=o.querySelector("[data-plant]"),i=o.querySelector("[data-magical-bloom]"),d=o.querySelector("[data-water-plant]"),e=o.querySelector("[data-letter-cta]"),t=o.querySelector("[data-envelope]"),r=o.querySelector("[data-open-envelope]"),_=o.querySelector("[data-door-hint]"),c=o.querySelector("[data-door]"),m=o.querySelector("[data-door-knob]");let g=!1,x=!1,q=!1,T=!1;const I=()=>{s&&t.parentElement!==s&&s.appendChild(t),t.hidden=!1,t.classList.add("centered"),requestAnimationFrame(()=>t.classList.add("visible"))},B=()=>{i.hidden=!1,i.setAttribute("aria-hidden","false"),requestAnimationFrame(()=>{i.classList.add("active"),i.classList.remove("not-loaded")})},R=()=>{e.hidden=!1,e.classList.add("revealed"),e.focus({preventScroll:!0})},j=A=>{T||i.hidden||(T=!0,i.classList.remove("active"),i.classList.add("fading"),setTimeout(()=>{i.hidden=!0,i.setAttribute("aria-hidden","true"),i.classList.remove("fading"),typeof A=="function"&&A()},600))};d.addEventListener("click",()=>{if(n.water<u){v("More water from past pages first!");return}if(g){v("Roots already soaked—open the envelope!");return}g=!0,n.wateredScenes[n.sceneIndex]=!0,d.disabled=!0,d.textContent="Roots soaking…",W(),l.classList.add("blooming"),v("Plant bloomed! Letter inbound."),setTimeout(()=>{l.classList.add("vanish")},1500),setTimeout(()=>{d.classList.add("hidden"),B()},1900),setTimeout(()=>{R()},5200)}),e.addEventListener("click",()=>{if(!g){v("Pour the jug first!");return}!e.hidden&&!e.disabled&&(e.disabled=!0,e.textContent="Letter on the way…",j(I),setTimeout(()=>{e.hidden=!0},400))}),r.addEventListener("click",()=>{if(!g){v("Pour the jug first!");return}t.classList.add("opened"),r.disabled=!0,p=()=>{_.hidden=!1,_.classList.remove("hidden"),c.hidden=!1,t.classList.add("vanish"),setTimeout(()=>{t.hidden=!0},500),x=!0},y.showModal()}),m.addEventListener("click",()=>{if(!x){v("Open your letter first!");return}q||(q=!0,o.innerHTML=`
        <section class="scene pastel-finale" aria-live="polite">
          <div class="finale-backdrop" aria-hidden="true"></div>
          <div class="finale-card">
            <p class="finale-eyebrow">Pastel send-off</p>
            <h2>All the best for tomorrow baby!!!! You got this my smarty poopy.</h2>
          </div>
        </section>
      `)})}}),ee={intro:K,xp:Q,swift:X,dinner:U,garden:Z},k=()=>{const s=w[n.sceneIndex];document.body.dataset.scene=s.id;const l=ee[s.id],{html:i,bind:d}=l();o.innerHTML=i,d()};F.addEventListener("click",()=>{y.close()});y.addEventListener("close",()=>{typeof p=="function"&&(p(),p=null)});S();k();
