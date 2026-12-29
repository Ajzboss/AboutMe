// Calling Card. The whole site is one big poster, and a camera travels across it.
// MAP says where each screen sits on the poster (in screen widths and heights) and how far it is tilted.
{
const MAP = { menu: [0, 0, 0], experience: [1.15, -.55, 14], projects: [1.15, .55, -12], skills: [0, 1.1, 11], education: [-1.15, .55, -14], about: [-1.15, -.55, 12], contact: [0, -1.1, -10] };
const FLY = 860, DEEP = .9, NEAR = 1.75;   // travel time, and how fast the ground and the front slashes move next to you
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const root = document.documentElement, store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let calm = store.get('motion') ? store.get('motion') === 'off' : self.matchMedia('(prefers-reduced-motion:reduce)').matches;
const OUT = 'cubic-bezier(.16,1,.3,1)', SNAP = 'cubic-bezier(.2,1.35,.4,1)', clock = () => performance.now();
const an = (el, kf, o) => { if (!calm && el?.animate) return el.animate(kf, { duration: 420, easing: OUT, fill: 'backwards', ...o }); };
const KIND = ['k1', 'k2', 'k3', 'k4', 'k2', 'k5', 'k1', 'k6'];
const cut = (w, n = 0) => `<span class="cut" aria-hidden="true" style="--n:${w.length}">${[...w.toUpperCase()].map((l, i) => `<b class="${KIND[(i * 3 + n * 2 + w.length) % 8]}" style="transform:rotate(${((i * 47 + n * 31) % 15) - 7}deg) translateY(${((i * 29 + n * 13) % 9) - 4}px)">${l}</b>`).join('')}</span>`;
$$('.cut[data-w]').forEach(e => { e.outerHTML = cut(e.dataset.w, 3); });
const li = a => a.map(x => `<li>${x}</li>`).join('');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ---------- Screens ---------- */
const detail = (s, i, k) => `${i.n ? `<p class="num">${i.n}</p>` : ''}${i.l ? `<p class="lab">${i.l}</p>` : ''}${i.d ? `<p class="when">${i.d}</p>` : ''}${i.p ? `<p class="para">${i.p}</p>` : ''}${i.b ? `<ul class="pts">${li(i.b)}</ul>` : ''}${i.chips ? `<ul class="chips">${li(i.chips)}</ul>` : ''}${i.see ? `${s.id === 'skills' ? '<p class="lab sm">Where I used them</p>' : ''}<div class="see">${i.see.map(([t, id, n]) => `<button data-see="${id}" data-n="${n}">${t}</button>`).join('')}</div>` : ''}${i.links ? `<div class="see">${i.links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div>` : ''}${s.items[k + 1] ? `<button class="nx" data-k="${k + 1}">Next: ${s.items[k + 1].t}</button>` : ''}`;
$('#screens').innerHTML = `<section class="scr" id="s-menu" hidden><h1 tabindex="-1" aria-label="${ME.name}">${ME.name.split(' ').map((w, i) => cut(w, i)).join('')}</h1><p class="role">${ME.role}</p><p class="proof">${ME.proof[0]}<b>${ME.proof[1]}</b>${ME.proof[2]}<b>${ME.proof[3]}</b></p>
<div class="list"><i class="hl"><i></i></i><ul>${SECTIONS.map((s, i) => `<li><a class="it" href="#${s.id}" data-i="${i}"><span>${s.t}</span><small>${s.m}</small></a></li>`).join('')}</ul></div>
<div class="foot"><a href="#resume">Plain resume</a><button id="motion"></button></div></section>` +
SECTIONS.map((s, n) => `<section class="scr sub" id="s-${s.id}" hidden><h2 tabindex="-1" aria-label="${s.t}">${cut(s.t, n)}</h2><p class="hint">${s.hint}</p>${s.contact ?
  `<div class="big">${ME.links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div><button class="copy" id="copy">Copy my email</button><p id="said" role="status"></p>` :
  `<ol class="rows">${s.items.map((i, k) => `<li><button class="ro" data-k="${k}" aria-expanded="false"><span>${i.t}</span><small>${i.m}</small></button><div class="panel" hidden><div class="in">${detail(s, i, k)}</div></div></li>`).join('')}</ol>`}</section>`).join('');
const scr = id => document.getElementById('s-' + id), IDS = ['menu', ...SECTIONS.map(s => s.id)], sec = id => SECTIONS.find(s => s.id === id);
const items = $$('.it'), openAt = {}; let cur = '', sel = 0, want = null;

/* ---------- The camera ---------- */
const stage = $('.stage'), layers = [[$('.w1'), DEEP], [$('.w3'), NEAR]]; let W = 390, H = 844, cam = { x: 0, y: 0, r: 0 }, trip = null;
const spot = id => ({ x: MAP[id][0] * W, y: MAP[id][1] * H, r: MAP[id][2] });
const f2 = n => n.toFixed(2), see = (c, k = 1, p = { x: 0, y: 0, r: 0 }) => `scale(${(c.s ?? 1).toFixed(4)}) rotate(${f2(-c.r)}deg) translate(${f2(p.x - c.x * k)}px,${f2(p.y - c.y * k)}px) rotate(${f2(p.r)}deg)`;
const ease = t => 1 - Math.pow(1 - Math.pow(t, 1.7), 4);
const along = (a, b, t, dip) => { const e = ease(t); return { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, r: a.r + (b.r - a.r) * e, s: 1 - dip * Math.sin(Math.PI * e) }; };
const here = () => { if (!trip) return cam; const t = (clock() - trip.t0) / trip.ms; return t >= 1 ? cam : along(trip.a, trip.b, t, trip.dip); };
// The ground, the front slashes and the text all follow the same camera path, so it reads as one picture.
const fly = (to, ms, dip, extra = []) => {
  const a = here(), all = [...layers.map(([el, k]) => [el, k]), ...extra]; cam = to; layers.forEach(([el, k]) => { el.style.transform = see(to, k); });
  if (calm) { trip = null; return; } trip = { a, b: to, ms, dip, t0: clock() }; const N = Math.round(ms / 28);
  const path = Array.from({ length: N + 1 }, (_, i) => along(a, to, i / N, dip));
  all.forEach(([el, k, p]) => { el.fly?.cancel(); el.fly = an(el, { transform: path.map(c => see(c, k, p)) }, { duration: ms, easing: 'linear' }); });
};

/* ---------- The ground: one poster painted once, from the MAP ---------- */
const star = (R, r, rot, n = 11) => Array.from({ length: n * 2 }, (_, i) => { const a = rot + i * Math.PI / n, q = (i % 2 ? r : R) * (1 + .22 * Math.sin(i * 2.7)); return [Math.cos(a) * q, Math.sin(a) * q]; });
const paint = (g, W, H) => {
  const wide = W >= 760 || (W >= 560 && W > H);   // same rule as the wide layout in phantom.css
  const INK = '#0c0a0b', RED = '#d90416', big = Math.max(W, H * .62), fill = (p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  const at = (id, fn) => { const [x, y, r] = MAP[id]; g.save(); g.translate(x * W * DEEP, y * H * DEEP); g.rotate(r * Math.PI / 180); fn(IDS.indexOf(id)); g.restore(); };
  const blade = (a, b, w, c) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * w, ny = (b[0] - a[0]) / d * w; fill([a, [a[0] + (b[0] - a[0]) * .42 + nx, a[1] + (b[1] - a[1]) * .42 + ny], b, [a[0] + (b[0] - a[0]) * .58 - nx, a[1] + (b[1] - a[1]) * .58 - ny]], c); };
  const P = IDS.map(id => [MAP[id][0] * W * DEEP, MAP[id][1] * H * DEEP]);
  g.fillStyle = RED; g.fillRect(-4 * W, -4 * H, 8 * W, 8 * H);
  IDS.forEach(id => at(id, () => { g.fillStyle = INK; g.globalAlpha = .3; g.beginPath(); for (let y = 0; y < H * .62; y += 13) for (let x = 0; x < W * .8; x += 13) { const q = 4.6 * Math.min(1, 1.25 - x / W - Math.abs(y / H - .34) * 1.5); if (q > .7) { g.moveTo(x - W * .5 + q, y - H * .5); g.arc(x - W * .5, y - H * .5, q, 0, 7); } } g.fill(); g.globalAlpha = 1; }));
  for (let i = 1; i <= 6; i++) { const q = P[i % 6 + 1], ex = 1.12; blade(P[0], P[i].map(n => n * ex), big * .035, INK); blade(P[i].map(n => n * .94), q.map(n => n * .94), big * .022, i % 2 ? '#fff' : INK); }   // slashes that lead from screen to screen
  IDS.forEach(id => at(id, i => { const y = H * (i ? .03 : .17), t = H * .05 * (i % 2 ? 1 : -1), d = H * (i ? .17 : .37);   // a jagged black band under him
    fill([[-W * .72, y + t * 1.4 - 8], [W * .74, y - t * 1.4 - 8], [W * .6, y + d * .5], [W * .34, y + d + 14], [W * .06, y + d * .72 + 12], [-W * .28, y + d * 1.12 + 14], [-W * .6, y + d * .6]], '#fff');
    fill([[-W * .68, y + t * 1.35], [W * .7, y - t * 1.35], [W * .57, y + d * .5], [W * .33, y + d], [W * .06, y + d * .72], [-W * .28, y + d * 1.12], [-W * .57, y + d * .6]], INK); }));
  IDS.forEach(id => at(id, i => { g.translate(W * (wide ? .24 : .2), H * (wide ? -.08 : -.27)); fill(star(big * .5, big * .21, i * .5), '#fff'); fill(star(big * .465, big * .2, i * .5), INK); fill(star(big * .32, big * .14, i * .5 + .3, 9), RED); }));
};
const ground = () => {
  const c = $('#ground'), m = Math.hypot(W, H) * .52, gw = 2 * (1.15 * W * DEEP + m), gh = 2 * (1.1 * H * DEEP + m), k = Math.min(self.devicePixelRatio || 1, Math.sqrt((W < 760 ? 9e6 : 14e6) / (gw * gh)));
  c.width = gw * k; c.height = gh * k; c.style.cssText = `width:${gw}px;height:${gh}px;margin:${-gh / 2}px 0 0 ${-gw / 2}px`; const g = c.getContext?.('2d'); if (!g) return; g.setTransform(k, 0, 0, k, c.width / 2, c.height / 2); paint(g, W, H);
};
const layout = () => {
  W = stage.offsetWidth || innerWidth; H = stage.offsetHeight || innerHeight; ground();
  // Front slashes stand across every route, so they whip past while you travel and are out of sight when you stop.
  const P = IDS.map(spot), routes = P.slice(1).flatMap((p, i) => [[P[0], p], [p, P[(i + 1) % 6 + 1]]]);
  $('.w3').innerHTML = routes.map(([a, b], i) => { const x = (a.x + b.x) / 2 * NEAR, y = (a.y + b.y) / 2 * NEAR; return `<i class="s${i % 3}" style="height:${Math.hypot(W, H) * 1.25}px;transform:translate(-50%,-50%) translate(${x}px,${y}px) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + (i % 2 ? 5 : -5)}deg)"></i>`; }).join('');
  if (cur) { trip = null; layers.forEach(([el]) => el.fly?.cancel()); cam = lean(cur); layers.forEach(([el, k]) => { el.style.transform = see(cam, k); }); }
};
// On the menu the camera leans toward the row you are on.
const lean = id => { const p = spot(id); if (id !== 'menu' || calm) return p; const q = spot(IDS[sel + 1]); return { x: q.x * .045, y: q.y * .03, r: q.r * .1 }; };

/* ---------- Him: one figure who travels with you and spins into the next pose ---------- */
const [away, looking] = $$('.turn > div'); let moves = [];
const pose = (from, to, v) => {   // v is the way the ground rushes past, as a unit vector
  moves.forEach(m => m?.cancel()); moves = []; $$('.st').forEach(s => { s.classList.toggle('now', s.dataset.at === to); s.style.visibility = ''; }); if (calm || !from) return;
  const A = $(`.st[data-at=${from}]`), B = $(`.st[data-at=${to}]`), side = v.x > 0 ? -1 : 1, push = (k, more = '') => `translate(${f2(v.x * k)}vw,${f2(v.y * k)}vh) ${more}`;
  const hold = (el, t, ms, p, q) => moves.push(an(el, { transform: [p, q], opacity: [1, 1] }, { duration: ms, delay: t, easing: 'linear', fill: 'none' }));
  // He leans into the move, spins with his back to you, looks over his shoulder, then lands. Few frames, held hard, like key poses.
  A.style.visibility = 'visible'; clearTimeout(pose.t); pose.t = setTimeout(() => { A.style.visibility = ''; }, 165);
  moves.push(an(A, [{ transform: push(0, 'rotate(0deg)') }, { transform: push(-3, `rotate(${-3 * side}deg)`), offset: .4 }, { transform: push(9, `rotate(${5 * side}deg)`) }], { duration: 175, easing: 'linear' }));
  const s = `scaleX(${side})`; hold(away, 165, 110, push(7, `${s} skewX(-9deg) scale(1.06)`), push(3, `${s} skewX(-4deg) scale(1.1)`));
  if (to === 'contact') hold(away, 275, 95, push(-2, 'scale(1.1)'), push(-3, 'scale(1.04)')); else hold(looking, 275, 95, push(-1, `${s} skewX(4deg) scale(1.1)`), push(-4, `${s} skewX(7deg) scale(1.04)`));
  const lands = [[0, 0, -9, -6, 1.1], [.46, 0, -9, -6, 1.1], [.4601, 1, -9, -6, 1.1], [.7, 1, 2.2, 2.4, .985], [.85, 1, -.7, -.8, 1.005], [1, 1, 0, 0, 1]];
  moves.push(an(B, lands.map(([offset, opacity, k, r, z]) => ({ offset, opacity, transform: push(k, `rotate(${r * side}deg) scale(${z})`) })), { duration: 800, easing: 'linear' }));
};
// A small shift of weight when you move along the menu.
const nudge = d => { const i = $('.st.now'); if (i) moves.push(an(i, [{ transform: 'translate(0px,0px) rotate(0deg)' }, { transform: `translate(${-d * 5}px,${d * 4}px) rotate(${d * 1.6}deg)`, offset: .35 }, { transform: 'translate(0px,0px) rotate(0deg)' }], { duration: 300 })); };

/* ---------- Menu highlight: one shape that glides ---------- */
const point = (i, quiet) => {
  const was = sel; sel = (i + items.length) % items.length; items.forEach((a, k) => a.classList.toggle('on', k === sel)); const a = items[sel], h = $('.hl');
  if (quiet) h.style.transition = 'none'; h.style.transform = `translate(${a.offsetLeft - 6}px,${a.offsetTop}px) scale(${(a.offsetWidth + 40) / 300},${a.offsetHeight / 56})`; if (quiet) { h.offsetWidth; h.style.transition = ''; }
  else if (cur === 'menu') { fly(lean('menu'), 420, 0); nudge(i < was ? -1 : 1); }
};

/* ---------- Strips: the row you tap slides open, and its neighbours make room ---------- */
const open = (id, k, o = {}) => {
  const S = scr(id), rows = $$('.ro', S); if (!rows.length) return; const was = openAt[id] ?? -1; if (k === was && !o.keep) k = -1; if (k === was) return;
  const lis = rows.map(r => r.parentElement), before = lis.map(l => l.getBoundingClientRect().top), dir = k >= was ? 1 : -1; openAt[id] = k;
  rows.forEach((r, i) => { r.setAttribute('aria-expanded', i === k); r.nextElementSibling.hidden = i !== k; });
  if (o.quiet) return; const row = rows[Math.max(k, 0)], ref = Math.max(k < 0 ? was : k, 0), now = lis[ref].getBoundingClientRect().top;
  scrollBy(0, o.top ? now - 14 : now - before[ref]);
  lis.forEach((l, i) => { const d = before[i] - l.getBoundingClientRect().top; if (Math.abs(d) > 1 && Math.abs(d) < 3000) an(l, { transform: [`translateY(${d}px)`, 'none'] }, { duration: 460 }); });
  if (k >= 0) { reveal(rows[k].nextElementSibling, dir); if (o.top) row.focus({ preventScroll: true }); }
};
const reveal = (p, dir, delay = 0) => {   // a wipe made of two opposite slides, so nothing repaints
  const x = -101 * dir; an(p, { transform: [`translateX(${x}%)`, 'none'] }, { duration: 460, delay }); an(p.firstElementChild, { transform: [`translateX(${-x}%)`, 'none'] }, { duration: 460, delay });
  an($('.num', p), [{ transform: 'rotate(-14deg) scale(1.9)', opacity: 0 }, { transform: 'rotate(-3deg)', opacity: 1 }], { duration: 360, delay: delay + 110, easing: SNAP });
  $$('.pts li,.chips li,.see > *,.nx', p).forEach((e, i) => an(e, { transform: [`translateX(${28 * dir}px)`, 'none'], opacity: [0, 1] }, { duration: 340, delay: delay + 130 + i * 32 }));
};

/* ---------- Moving between screens ---------- */
const hide = e => { e.hidden = true; e.classList.remove('out'); e.style.cssText = ''; e.inert = false; e.fly?.cancel(); };
const clip = (e, y) => { e.style.transformOrigin = `${W / 2}px ${y + H / 2}px`; e.style.clipPath = `inset(${y - 40}px -30vw ${Math.max(-40, e.offsetHeight - y - H - 40)}px -30vw)`; };
let land = 0;
const go = id => {
  if (id === cur) { if (want != null) open(id, want, { keep: 1, top: 1 }); want = null; return; }
  const first = !cur, old = cur, a = first ? null : scr(old), b = scr(id), back = id === 'menu', y = scrollY;
  $$('.scr').forEach(s => { if (s !== a) hide(s); }); b.hidden = false; cur = id; root.dataset.at = back ? 'menu' : 'sub';
  if (a) { clip(a, y); a.classList.add('out'); a.style.top = -y + 'px'; a.inert = true; } scrollTo(0, 0);
  const n = IDS.indexOf(id), next = IDS[n + 1]; $('#tonext').href = '#' + (next || 'menu'); $('#tonext').textContent = next ? 'Next: ' + sec(next).t : 'Back to start';
  if (!back) { sel = n - 1; if (sec(id).items.length) { const k = want ?? openAt[id] ?? -1; if (k >= 0) { openAt[id] = -1; open(id, k, { quiet: 1 }); } } }
  point(sel, 1); document.title = (back ? '' : sec(id).t + ' | ') + 'Aryan Janolkar | Data/ML Engineer';
  if (want > 0) { const r = $$('.ro', b)[want]; if (r) scrollTo(0, Math.max(0, r.getBoundingClientRect().top - 90)); }
  load($(`.st[data-at=${id}]`)); clearTimeout(land); const p0 = here(), p1 = spot(id), far = Math.hypot(p1.x - p0.x, p1.y - p0.y) || 1; pose(first ? '' : old, id, { x: (p0.x - p1.x) / far, y: (p0.y - p1.y) / far });
  if (first) { cam = lean(id); layers.forEach(([el, k]) => { el.style.transform = see(cam, k); }); if (back) enterMenu(); }
  else {
    clip(b, scrollY); fly(lean(id), FLY, .2, [[a, 1, spot(old)], [b, 1, spot(id)]]);
    const done = () => { hide(a); b.style.cssText = ''; }; calm ? done() : land = setTimeout(done, FLY + 20);
    if (!back) $$('h2 b', b).forEach((e, i) => { const t = e.style.transform; an(e, [{ transform: 'translateY(-130px) rotate(60deg)', opacity: 0 }, { transform: t, opacity: 1 }], { duration: 440, delay: 230 + i * 24, easing: SNAP }); });
    $$('.rows > li,.big a,.copy', b).slice(0, 12).forEach((e, i) => an(e, { transform: ['translateX(-70vw)', 'none'] }, { duration: 460, delay: 250 + i * 36 }));
    if (back) items.forEach((e, i) => an(e, { transform: ['translateX(-60vw)', 'none'] }, { duration: 420, delay: 230 + i * 32 }));
    (back ? items[sel] : $('h2', b)).focus({ preventScroll: true });
  }
  want = null;
};
const enterMenu = () => {
  $$('h1 b', scr('menu')).forEach((e, i) => { const t = e.style.transform; an(e, [{ transform: 'translateY(-60vh) rotate(80deg)', opacity: 0 }, { transform: t, opacity: 1 }], { duration: 560, delay: i * 26 }); });
  $$('.role,.proof', scr('menu')).forEach((e, i) => an(e, { opacity: [0, 1] }, { duration: 260, delay: 300 + i * 50 }));
  items.forEach((e, i) => an(e, { transform: ['translateX(-90vw)', 'none'] }, { duration: 460, delay: 220 + i * 34 }));
};
const load = s => $$('img[data-src]', s).forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); i.decode?.().catch(() => {}); });
const burst = e => { if (calm) return; const s = document.createElement('i'); s.className = 'pop'; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; $('#game').append(s); const x = an(s, [{ transform: 'translate(-50%,-50%) scale(.1) rotate(-40deg)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1) rotate(12deg)', opacity: 1, offset: .55 }, { transform: 'translate(-50%,-50%) scale(1.25) rotate(20deg)', opacity: 0 }], { duration: 300 }); if (x) x.onfinish = () => s.remove(); else s.remove(); };

/* ---------- Taps, keys and settings ---------- */
// Links to the old page's sections still open the matching screen.
const route = () => { const old = { 'about-block': 'about', 'achievements-block': 'experience', 'blog-block': 'about', 'projects-block': 'projects', 'contact-block': 'contact' }, raw = location.hash.slice(1), h = old[raw] || raw, plain = h === 'resume'; root.classList.toggle('plain', plain); if (plain) { scrollTo(0, 0); document.title = 'Resume | Aryan Janolkar'; return; } if (W !== (stage.offsetWidth || W)) layout(); go(IDS.includes(h) ? h : 'menu'); };
const jump = (id, k) => { want = k; if (cur === id) go(id); else location.hash = id; };
$('#screens').addEventListener('pointerdown', e => { if (e.target.closest('.it,.nx,.see > *,.big a')) burst(e); });
$('#screens').addEventListener('click', e => { const q = s => e.target.closest(s); let b;
  if ((b = q('.ro'))) open(cur, +b.dataset.k); else if ((b = q('.nx'))) open(cur, +b.dataset.k, { keep: 1, top: 1 }); else if ((b = q('[data-see]'))) jump(b.dataset.see, +b.dataset.n); });
items.forEach((a, i) => { a.onfocus = a.onpointerenter = () => { if (cur === 'menu' && sel !== i) point(i); }; });
const egg = on => { const e = $('#egg'); if (on === e.hidden) { e.hidden = !on; if (on) { an(e, [{ transform: 'translate(-50%,-50%) translateX(-120vw) rotate(-320deg)' }, { transform: 'translate(-50%,-50%) rotate(-6deg)' }], { duration: 700 }); e.focus({ preventScroll: true }); } } };
$('#egg').onclick = () => egg(false); $('#screens').addEventListener('dblclick', e => { if (cur === 'menu' && !e.target.closest('a,button')) egg(true); });
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || root.classList.contains('plain')) return; const k = e.key;
  if (k === 'Escape') { if (!$('#egg').hidden) egg(false); else if (cur !== 'menu') location.hash = 'menu'; }
  else if (k === 'p' || k === 'P') egg($('#egg').hidden);
  else if (cur === 'menu' && (k === 'ArrowDown' || k === 'ArrowUp')) { e.preventDefault(); point(sel + (k === 'ArrowDown' ? 1 : -1)); items[sel].focus({ preventScroll: false }); }
  else if (cur !== 'menu' && (k === 'ArrowRight' || k === 'ArrowLeft')) { open(cur, Math.min(Math.max((openAt[cur] ?? -1) + (k === 'ArrowRight' ? 1 : -1), 0), sec(cur).items.length - 1), { keep: 1, top: 1 }); } });
const mode = () => { root.classList.toggle('calm', calm); $('#motion').textContent = calm ? 'Turn motion on' : 'Turn motion off'; };
$('#motion').onclick = () => { calm = !calm; store.set('motion', calm ? 'off' : 'on'); mode(); if (cur) fly(lean(cur), 300, 0); };
$('#copy').onclick = () => { const m = ME.links.find(l => l[1].startsWith('mailto:'))[0], said = $('#said'); Promise.resolve().then(() => navigator.clipboard.writeText(m)).then(() => { said.textContent = 'Copied ' + m; }, () => { said.textContent = 'Press and hold to copy: ' + m; }); };
let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (root.classList.contains('plain')) return; if (W !== stage.offsetWidth || Math.abs(H - stage.offsetHeight) > 40) layout(); if (cur) point(sel, 1); }, 120); });
addEventListener('hashchange', route); mode(); if (location.hash !== '#resume') layout(); route(); document.fonts?.ready.then(() => { if (cur === 'menu') point(sel, 1); });
const rest = () => $$('.w2 > *').forEach(load); document.readyState === 'complete' ? rest() : addEventListener('load', rest);
}
