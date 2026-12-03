// Julepynt: nisse, julelys, snøfall og konfetti

export function nisseSVG(bredde = 56) {
  const h = Math.round(bredde * 230 / 200);
  return `<svg class="nisse" viewBox="0 0 200 230" width="${bredde}" height="${h}" aria-hidden="true">
  <g class="vink">
    <path d="M136 206 Q160 196 170 160" fill="none" stroke="#c8312b" stroke-width="24" stroke-linecap="round"/>
    <path d="M160 162 L182 168" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
    <circle cx="173" cy="150" r="12" fill="#1f5c3f"/>
    <ellipse cx="161" cy="152" rx="6" ry="5" transform="rotate(-30 161 152)" fill="#1f5c3f"/>
  </g>
  <path d="M42 230 Q44 180 100 174 Q156 180 158 230 Z" fill="#c8312b"/>
  <rect x="44" y="214" width="112" height="12" fill="#1d1a16"/>
  <rect x="91" y="210" width="18" height="20" rx="3" fill="none" stroke="#e4b04a" stroke-width="4"/>
  <circle cx="57" cy="110" r="9" fill="#f0b896"/><circle cx="143" cy="110" r="9" fill="#f0b896"/>
  <circle cx="100" cy="108" r="44" fill="#f6c7a8"/>
  <ellipse cx="74" cy="118" rx="10" ry="7" fill="#f29a8f" opacity=".7"/>
  <ellipse cx="126" cy="118" rx="10" ry="7" fill="#f29a8f" opacity=".7"/>
  <path d="M55 108 Q52 190 100 202 Q148 190 145 108 Q142 132 124 138 Q100 146 76 138 Q58 132 55 108 Z" fill="#fff"/>
  <path d="M58 150 Q62 186 100 198 Q138 186 142 150" fill="none" stroke="#e3e9ee" stroke-width="3" stroke-linecap="round"/>
  <path d="M94 146 Q100 154 106 146 Z" fill="#a32d2d"/>
  <path d="M100 136 Q86 126 70 134 Q78 146 100 142 Q122 146 130 134 Q114 126 100 136 Z" fill="#fff" stroke="#e3e9ee" stroke-width="1.5"/>
  <circle cx="100" cy="127" r="8" fill="#ee8a7c"/><circle cx="97" cy="124" r="2.5" fill="#fff" opacity=".6"/>
  <g class="oye"><path d="M77 102 Q83 95 89 102" fill="none" stroke="#2b1d16" stroke-width="4.5" stroke-linecap="round"/></g>
  <g class="oye"><path d="M111 102 Q117 95 123 102" fill="none" stroke="#2b1d16" stroke-width="4.5" stroke-linecap="round"/></g>
  <path d="M54 78 C56 34 92 16 118 20 C146 24 166 44 170 62 L158 76 C154 72 148 70 140 72 Z" fill="#c8312b"/>
  <path d="M110 24 C136 26 152 40 160 56" fill="none" stroke="#9e211c" stroke-width="3" opacity=".45" stroke-linecap="round"/>
  <g class="dusk"><circle cx="165" cy="68" r="12" fill="#fff"/></g>
  <rect x="48" y="68" width="104" height="22" rx="11" fill="#fff"/>
  <path d="M60 75 h80" stroke="#e3e9ee" stroke-width="2" stroke-linecap="round"/>
</svg>`;
}

export function tegnJulelys(el) {
  const farger = ['#e4b04a', '#c8312b', '#3fa36b', '#5aa9e6'];
  const antall = Math.max(8, Math.min(20, Math.round(el.clientWidth / 26)));
  el.innerHTML = Array.from({ length: antall }, (_, i) => {
    const f = farger[i % 4];
    return `<span style="background:${f};box-shadow:0 0 8px ${f};animation-delay:${(i % 4) * .6}s"></span>`;
  }).join('');
}

const roligst = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let konfetti = [];

export function startSnøfall(canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, fnugg = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  function størrelse() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const mål = Math.round(Math.min(140, W * H / 5500));
    while (fnugg.length < mål) fnugg.push(nyttFnugg(true));
    fnugg.length = mål;
  }
  function nyttFnugg(hvorSomHelst) {
    const z = Math.random();
    return { x: Math.random() * W, y: hvorSomHelst ? Math.random() * H : -5, r: .8 + z * 2.8,
             v: .3 + z * 1.1, a: .35 + z * .6, s: Math.random() * 6.28, w: .3 + Math.random() * .8 };
  }
  størrelse();
  window.addEventListener('resize', størrelse);
  if (roligst) { tegn(false); return; }
  (function loop() { tegn(true); requestAnimationFrame(loop); })();

  function tegn(flytt) {
    ctx.clearRect(0, 0, W, H);
    for (const p of fnugg) {
      if (flytt) { p.y += p.v; p.s += .015; p.x += Math.sin(p.s) * p.w * .5; }
      if (p.y > H + 5) Object.assign(p, nyttFnugg(false));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = `rgba(255,255,255,${p.a})`; ctx.fill();
    }
    konfetti = konfetti.filter(k => k.y < H + 20);
    for (const k of konfetti) {
      k.vy += .12; k.x += k.vx; k.y += k.vy; k.rot += k.vr; k.vx *= .99;
      ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(k.rot);
      ctx.fillStyle = k.f; ctx.fillRect(-k.s / 2, -k.s / 4, k.s, k.s / 2); ctx.restore();
    }
  }
}

export function skytKonfetti() {
  if (roligst) return;
  const farger = ['#c8312b', '#e4b04a', '#3fa36b', '#ffffff', '#5aa9e6'];
  const W = window.innerWidth;
  for (let i = 0; i < 140; i++) {
    konfetti.push({ x: W / 2 + (Math.random() - .5) * 80, y: window.innerHeight * .35,
      vx: (Math.random() - .5) * 12, vy: -Math.random() * 11 - 3, rot: Math.random() * 6, vr: (Math.random() - .5) * .3,
      s: 6 + Math.random() * 6, f: farger[i % farger.length] });
  }
}
