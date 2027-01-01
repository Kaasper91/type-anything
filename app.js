import { TYPES, UNKNOWN_TYPE, identify, cleanLabel } from './catalog.js';
import { renderArt } from './art.js';

/* ------------------------------------------------------------------ */
/* Elements and constants                                              */
/* ------------------------------------------------------------------ */

const worldEl = document.getElementById('world');
const fxCanvas = document.getElementById('fx');
const ctx = fxCanvas.getContext('2d');
const composer = document.getElementById('composer');
const input = document.getElementById('type-input');
const clearBtn = document.getElementById('clear');

const GRAVITY = 2300;
const STEP = 1 / 120;
const WALL = 8;
const MAX_OBJECTS = 80;
const TILE_W = 158;
const TILE_H = 88;
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

const ACTION_TEXT = {
  fire: 'fire', slash: 'slash', swing: 'swing', launch: 'launch', explode: 'explode',
  drive: 'drive', fly: 'fly', hover: 'hover', sail: 'sail', wheelie: 'do a wheelie',
  walk: 'walk and wave', spin: 'spin', stomp: 'stomp', roar: 'roar', bark: 'bark',
  pounce: 'pounce', jump: 'jump', eat: 'take a bite', shake: 'shake apples loose',
  pound: 'ground pound', twinkle: 'twinkle', moon: 'lower gravity', flare: 'flare',
  rain: 'make it rain', burn: 'burn', flip: 'backflip', tableflip: 'flip',
  door: 'open or close', bounce: 'bounce', roll: 'roll', chest: 'open or close',
};

const PRIZES = ['lego', 'robot', 'bear', 'dog', 'cat', 'bird', 'monkey', 'sword', 'pistol', 'ball', 'dice', 'pizza', 'banana', 'apple', 'icecream', 'star', 'rocket', 'car'];

const CRUMBS = {
  pizza: ['#edb44c', '#f3c257', '#bf3a2c', '#bd7b37', '#4d8d4b'],
  banana: ['#f2c63a', '#ffe07a', '#d6a72c', '#6b4a28'],
  cake: ['#ef8fa2', '#e8b56d', '#fff0d4', '#d83f3a', '#d9a13a'],
  apple: ['#d8433f', '#f58d84', '#f2d8a6', '#4f924f'],
  burger: ['#d99a4f', '#6b3f2a', '#62a548', '#f2c230'],
  icecream: ['#ef9aa8', '#8ed0b4', '#d9a05b', '#d8403c'],
};

const PALETTES = {
  sniper: ['#56634a', '#a1aab3', '#343c30', '#3f88a8', '#c9d0d7'],
  rifle: ['#9c5a34', '#343a40', '#a1aab3', '#62523f', '#c9d0d7'],
  pistol: ['#b4bdc6', '#343b43', '#3d434a', '#5d6873'],
  knife: ['#c9d1d9', '#343a40', '#eef2f5', '#8e99a4'],
  sword: ['#cbd3db', '#d3a13d', '#5b3a29', '#eef2f6'],
  bazooka: ['#5b6a4e', '#3d4836', '#d9a936', '#839575'],
  rocket: ['#ece8de', '#e05043', '#d8483c', '#343a40', '#63accb'],
  bomb: ['#1e2125', '#505a64', '#f3b33b', '#3b4148'],
  tank: ['#5c6a48', '#697750', '#202428', '#e8c35a', '#8b987c'],
  car: ['#dfa735', '#f0c45d', '#203542', '#111316', '#b7c0c8'],
  plane: ['#e7ebef', '#d94a3f', '#b5bfc9', '#2f6f9e', '#3d4853'],
  helicopter: ['#d6a435', '#c7992f', '#224052', '#aab3bc', '#8f6c24'],
  boat: ['#b33a2f', '#f0f0e9', '#7a5736', '#d5c5a6', '#d6a23d'],
  bike: ['#de5039', '#30363c', '#7f8b96', '#b9c2ca'],
  lego: ['#d63c32', '#f2c230', '#2b5fa8', '#f4f0e6'],
  doll: ['#3f918c', '#f0c3a2', '#6b402b', '#f2d27a', '#f7f3e9'],
  robot: ['#7f8c99', '#a1adb9', '#69d3e3', '#ef6b4a', '#f2c230'],
  bear: ['#8a5632', '#d7a575', '#7b4b2c', '#b68054'],
  dog: ['#c28a4a', '#eac18d', '#7a4c27', '#c53c33'],
  cat: ['#3c424b', '#ecd35c', '#646d79', '#d98c8b'],
  bird: ['#3fa7b8', '#2a7d8f', '#86d6da', '#f0a22e', '#f5f1e7'],
  monkey: ['#85552f', '#dfb58e', '#d2a074', '#c89666'],
  tree: ['#43854f', '#336b40', '#8a5a36', '#d9483e'],
  rock: ['#68707a', '#89929d', '#535b65', '#4b535d'],
  star: ['#f2c33e', '#e0a92e', '#ffd766', '#ffe9a8'],
  moon: ['#ecd68d', '#d4bb72', '#cdb46a', '#e7eadf'],
  sun: ['#f4bd3c', '#eeae2c', '#ffd35f', '#ffe6a0'],
  cloud: ['#dfe5eb', '#aab6c2', '#8f9cab', '#ffffff'],
  fire: ['#e95e2c', '#f5a92f', '#ffe08a'],
  chair: ['#c08049', '#9a6036', '#7e4d2a', '#b47442'],
  table: ['#bd7c47', '#8c562f', '#a4683b', '#6b3e22'],
  door: ['#b27c47', '#996638', '#76502e', '#e8c15a'],
  ball: ['#2e9a99', '#d94c43', '#e3ad3d', '#f5f1e6'],
  dice: ['#efede6', '#cfcabd', '#1c2025', '#b9b4a8'],
  chest: ['#9a6637', '#b47b44', '#d3a43f', '#7a4d29', '#e2b650'],
};
const DEFAULT_PALETTE = ['#bcbcb6', '#777772', '#e5e2d8', '#4e4e4a'];

/* ------------------------------------------------------------------ */
/* State                                                               */
/* ------------------------------------------------------------------ */

let W = window.innerWidth;
let H = window.innerHeight;
let DPR = 1;
let SCALE = 1;
let floorY = H - 20;

let objects = [];
let nextId = 1;
let zTop = 10;
let moonUntil = 0;

let bullets = [];
let particles = [];
let rings = [];
let slashes = [];
let flash = 0;

let lastFrame = performance.now();
let accumulator = 0;

const drag = {
  body: null,
  pointerId: null,
  offX: 0,
  offY: 0,
  startX: 0,
  startY: 0,
  moved: false,
  samples: [],
};

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const rand = (lo, hi) => lo + Math.random() * (hi - lo);
const pick = (list) => list[(Math.random() * list.length) | 0];
const aliveBodies = () => objects.filter((b) => b.alive);

function hasObjects() {
  return objects.some((b) => b.alive);
}

function computeScale() {
  return clamp(Math.min(W / 1100, H / 820), 0.66, 1);
}

function computeFloor() {
  if (hasObjects()) floorY = H - (W <= 520 ? 112 : 124);
  else floorY = H - 20;
}

function syncEmptyState() {
  const has = hasObjects();
  document.body.dataset.hasObjects = has ? 'true' : 'false';
  if (!has) moonUntil = 0;
  computeFloor();
}

function resizeCanvas() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  fxCanvas.width = Math.max(1, Math.round(W * DPR));
  fxCanvas.height = Math.max(1, Math.round(H * DPR));
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}

function extentsOf(b) {
  const c = Math.abs(Math.cos(b.angle));
  const s = Math.abs(Math.sin(b.angle));
  return {
    ex: c * b.w * 0.5 + s * b.h * 0.5,
    ey: s * b.w * 0.5 + c * b.h * 0.5,
  };
}

function wake(b) {
  if (!b) return;
  b.sleeping = false;
  b.calm = 0;
}

function later(b, delay, fn, key) {
  if (!b || !b.alive) return;
  const timerKey = key ?? `auto_${Math.random()}`;
  cancelLater(b, timerKey);
  const id = window.setTimeout(() => {
    b.timers.delete(timerKey);
    if (b.alive) fn();
  }, delay);
  b.timers.set(timerKey, id);
}

function cancelLater(b, key) {
  const id = b.timers.get(key);
  if (id !== undefined) {
    window.clearTimeout(id);
    b.timers.delete(key);
  }
}

function scheduleClass(b, cls, ms, key = cls) {
  cancelLater(b, `class:${key}`);
  b.rotor.classList.remove(cls);
  // Restart the CSS animation from the beginning.
  void b.rotor.offsetWidth;
  b.rotor.classList.add(cls);
  later(b, ms, () => b.rotor.classList.remove(cls), `class:${key}`);
}

function lockUpright(b, afterMs = 0, durationMs = 600) {
  const now = performance.now();
  b.uprightFrom = now + afterMs;
  b.uprightUntil = now + afterMs + durationMs;
}

function tileFont(label, width, height) {
  const total = label.length;
  const longest = Math.max(1, ...label.split(/\s+/).map((part) => part.length));
  const innerW = Math.max(30, width - 26);
  const innerH = Math.max(24, height - 22);
  const base = total <= 7 ? 26 : total <= 11 ? 22 : total <= 17 ? 18 : total <= 27 ? 14 : total <= 40 ? 11 : 9.5;
  // Never break a single word in the middle, and keep the whole label inside the tile.
  let size = Math.min(base, innerW / (longest * 0.58));
  while (size > 7 && Math.ceil((total * size * 0.56) / innerW) * size * 1.06 > innerH) size -= 0.5;
  return Math.max(7, size);
}

/* ------------------------------------------------------------------ */
/* Objects                                                             */
/* ------------------------------------------------------------------ */

function buildObjectElement(b) {
  const el = document.createElement('div');
  el.className = 'object';
  el.dataset.id = String(b.id);
  el.dataset.type = b.type;
  el.dataset.use = b.def.action;
  el.dataset.uses = '0';
  el.dataset.hp = String(b.hp);
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-label', `${b.label}: click to ${ACTION_TEXT[b.def.action] || 'use'}`);
  el.title = `${b.label} - click to ${ACTION_TEXT[b.def.action] || 'use'}. Drag to move, flick to throw.`;
  el.style.width = `${b.w}px`;
  el.style.height = `${b.h}px`;

  const rotor = document.createElement('div');
  rotor.className = 'rotor';
  el.appendChild(rotor);

  const label = document.createElement('div');
  label.className = 'obj-label';
  label.textContent = b.label;
  label.title = b.label;
  el.appendChild(label);

  b.element = el;
  b.rotor = rotor;
  b.labelEl = label;
  renderBodyArt(b);
  return el;
}

function renderBodyArt(b) {
  if (b.type === 'tile') {
    const tile = document.createElement('div');
    tile.className = 'tile-art';
    tile.style.fontSize = `${tileFont(b.label, b.w, b.h)}px`;
    const span = document.createElement('span');
    span.textContent = b.label;
    tile.appendChild(span);
    b.rotor.replaceChildren(tile);
    return;
  }
  const parts = renderArt(b.type, {
    uid: `o${b.id}`,
    bites: b.bites || 0,
    face: b.face || 5,
  });
  b.rotor.innerHTML = `<svg viewBox="0 0 ${b.def.w} ${b.def.h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${parts}</svg>`;
}

function spawnObject(typeKey, rawLabel, opts = {}) {
  if (aliveBodies().length >= MAX_OBJECTS) return null;

  const key = typeKey === 'tile' || !TYPES[typeKey] ? 'tile' : typeKey;
  const def = key === 'tile' ? UNKNOWN_TYPE : TYPES[key];
  const label = cleanLabel(rawLabel) || def.defaultLabel;
  SCALE = computeScale();

  const w = (key === 'tile' ? TILE_W : def.w) * SCALE;
  const h = (key === 'tile' ? TILE_H : def.h) * SCALE;
  const spread = Math.min(230, W * 0.3);
  const x = clamp(opts.x ?? W / 2 + rand(-spread, spread), w * 0.5 + 4, W - w * 0.5 - 4);
  const y = opts.y ?? -h * 0.5 - 24;
  const angle = opts.angle ?? rand(-0.065, 0.065);
  const mass = Math.max(0.7, Math.sqrt(w * h) / 95);

  const b = {
    id: nextId++,
    type: key,
    def,
    label,
    x,
    y,
    w,
    h,
    r: Math.sqrt(w * h) * 0.4,
    mass,
    vx: opts.vx ?? rand(-90, 90),
    vy: opts.vy ?? 60,
    angle,
    omega: opts.omega ?? rand(-0.5, 0.5),
    restitution: def.bounce ?? 0.36,
    hp: def.hp ?? 2,
    maxHp: def.hp ?? 2,
    sleeping: false,
    calm: 0,
    alive: true,
    dragging: false,
    uses: 0,
    facing: opts.facing ?? 1,
    bites: 0,
    face: key === 'dice' ? 5 : 0,
    open: false,
    timers: new Map(),

    uprightFrom: 0,
    uprightUntil: 0,
    noGravityUntil: 0,
    hoverUntil: 0,
    hoverY: y,
    hoverDir: 1,
    hoverSpeed: 170,
    driveUntil: 0,
    driveDir: 1,
    driveSpeed: 420,
    sailUntil: 0,
    sailDir: 1,
    sailSpeed: 320,
    walkUntil: 0,
    walkDir: 1,
    walkSpeed: 230,
    burningUntil: 0,
    fireSource: false,
    nextBurnTick: 0,
    flameAcc: 0,
    rainingUntil: 0,
    rainAcc: 0,
    exhaustUntil: 0,
    exhaustAcc: 0,
    foamAcc: 0,
    sparkleUntil: 0,
    sparkleAcc: 0,
    fuseArmed: false,
    lastUseAt: 0,
  };
  if (key === 'tile') b.r = Math.sqrt(w * h) * 0.4;

  const el = buildObjectElement(b);
  b.z = ++zTop;
  el.style.zIndex = String(10 + b.z);
  worldEl.appendChild(el);
  objects.push(b);
  syncEmptyState();
  renderAllObjects();
  return b;
}

function rerenderBody(b) {
  renderBodyArt(b);
  if (b.open) b.rotor.classList.add('is-open');
}

function removeBody(b) {
  if (!b || !b.alive) return;
  b.alive = false;
  for (const id of b.timers.values()) window.clearTimeout(id);
  b.timers.clear();

  if (drag.body === b) {
    const pointerId = drag.pointerId;
    drag.body = null;
    drag.pointerId = null;
    b.dragging = false;
    try { worldEl.releasePointerCapture?.(pointerId); } catch (_) { /* ignore */ }
  }

  objects = objects.filter((item) => item !== b);
  b.element.classList.remove('dragging');
  b.element.classList.add('leaving');
  b.element.style.pointerEvents = 'none';
  window.setTimeout(() => b.element.remove(), 240);
  syncEmptyState();
}

function renderAllObjects() {
  for (const b of objects) {
    if (!b.alive) continue;
    b.element.style.transform = `translate3d(${(b.x - b.w * 0.5).toFixed(2)}px, ${(b.y - b.h * 0.5).toFixed(2)}px, 0)`;
    b.rotor.style.transform = `rotate(${b.angle.toFixed(4)}rad) scaleX(${b.facing})`;
    // A label under a stacked object would cover the object below it.
    const lifted = b.y + extentsOf(b).ey < floorY - 10;
    b.labelEl.style.opacity = lifted ? '0' : '1';
  }
}

/* ------------------------------------------------------------------ */
/* Effects                                                             */
/* ------------------------------------------------------------------ */

function addParticle(p) {
  if (particles.length > 1400) particles.shift();
  p.x = p.x ?? 0;
  p.y = p.y ?? 0;
  p.vx = p.vx ?? 0;
  p.vy = p.vy ?? 0;
  p.life = p.life ?? 0.5;
  p.maxLife = p.life;
  p.gravity = p.gravity ?? 0;
  p.drag = p.drag ?? 0;
  p.size = p.size ?? 4;
  p.color = p.color ?? '#ffffff';
  p.shape = p.shape ?? 'circle';
  p.alpha = p.alpha ?? 1;
  p.grow = p.grow ?? 0;
  p.rot = Math.random() * Math.PI * 2;
  p.vr = p.vr ?? 0;
  p.floorAt = p.floorAt ?? null;
  particles.push(p);
}

function burst(x, y, o = {}) {
  const count = o.count ?? 8;
  const colors = o.colors ?? ['#ffffff'];
  const angle = o.angle ?? 0;
  const spread = o.spread ?? Math.PI * 2;
  const [sp0, sp1] = o.speed ?? [80, 300];
  const [sz0, sz1] = o.size ?? [2, 5];
  const [li0, li1] = o.life ?? [0.3, 0.6];
  for (let i = 0; i < count; i++) {
    const a = angle + (Math.random() - 0.5) * spread;
    const sp = rand(sp0, sp1);
    addParticle({
      x: x + rand(-1, 1) * (o.jitter ?? 4),
      y: y + rand(-1, 1) * (o.jitter ?? 4),
      vx: Math.cos(a) * sp + (o.driftX ?? 0),
      vy: Math.sin(a) * sp + (o.driftY ?? 0),
      gravity: o.gravity ?? 600,
      drag: o.drag ?? 0.8,
      size: rand(sz0, sz1),
      color: pick(colors),
      life: rand(li0, li1),
      shape: o.shape ?? 'circle',
      alpha: o.alpha ?? 1,
      grow: o.grow ?? 0,
      vr: rand(-1, 1) * (o.spin ?? 6),
      floorAt: o.floor ? floorY - 3 : null,
    });
  }
}

function addRing(x, y, o = {}) {
  if (rings.length > 90) rings.shift();
  const r0 = o.r0 ?? 6;
  rings.push({
    x,
    y,
    r: r0,
    r0,
    r1: o.r1 ?? 120,
    life: o.life ?? 0.45,
    maxLife: o.life ?? 0.45,
    color: o.color ?? [255, 255, 255],
    alpha: o.alpha ?? 0.7,
    width: o.width ?? 3,
    squash: o.squash ?? 1,
  });
}

function addSlash(x, y, radius, dir, sweep, o = {}) {
  const a0 = dir >= 0 ? -sweep : Math.PI - sweep;
  const a1 = dir >= 0 ? sweep : Math.PI + sweep;
  slashes.push({
    x,
    y,
    r: radius,
    a0,
    a1,
    life: o.life ?? 0.24,
    maxLife: o.life ?? 0.24,
    width: o.width ?? 11,
    color: o.color ?? [236, 243, 250],
  });
}

function spawnDust(x, y, amount = 1) {
  burst(x, y, {
    count: Math.round(5 * amount),
    colors: ['#8e8e88', '#6f6f6a', '#a3a39c'],
    speed: [25, 150 * amount],
    angle: -Math.PI / 2,
    spread: Math.PI * 0.95,
    size: [5, 12],
    life: [0.28, 0.55],
    shape: 'smoke',
    alpha: 0.22,
    grow: 14,
    gravity: -22,
    drag: 2.4,
    jitter: 8,
  });
}

function muzzleFlash(x, y, dx, dy, size = 1) {
  const angle = Math.atan2(dy, dx);
  burst(x, y, {
    count: Math.round(7 * size),
    colors: ['#ffe3a3', '#ffb347', '#ff7a2e'],
    speed: [160, 560],
    angle,
    spread: 0.55,
    size: [1.5, 3.5],
    life: [0.1, 0.24],
    shape: 'spark',
    gravity: 160,
    drag: 2.2,
    jitter: 2,
  });
  addParticle({ x, y, vx: dx * 80, vy: dy * 80, size: 8 + 4 * size, color: '#ffd27a', life: 0.09, alpha: 0.9 });
  addRing(x, y, { r0: 3, r1: 24 * size, life: 0.15, color: [255, 206, 132], alpha: 0.8, width: 3 });
}

function shakeScreen(amount = 5) {
  if (REDUCED_MOTION.matches) return;
  try {
    worldEl.animate([
      { transform: 'translate(0, 0)' },
      { transform: `translate(${amount}px, ${-amount * 0.6}px)` },
      { transform: `translate(${-amount * 0.7}px, ${amount * 0.45}px)` },
      { transform: `translate(${amount * 0.35}px, ${amount * 0.2}px)` },
      { transform: 'translate(0, 0)' },
    ], { duration: 270, easing: 'ease-out' });
  } catch (_) { /* Web Animations is optional */ }
}

function rgb(color, alpha) {
  return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

/* ------------------------------------------------------------------ */
/* Fighting, breaking and blasts                                       */
/* ------------------------------------------------------------------ */

function roomDir(b) {
  return b.x <= W / 2 ? 1 : -1;
}

function nearestOther(b) {
  let best = null;
  let bestDist = Infinity;
  for (const t of objects) {
    if (!t.alive || t === b) continue;
    const d = Math.hypot(t.x - b.x, t.y - b.y);
    if (d < bestDist) {
      bestDist = d;
      best = t;
    }
  }
  return best;
}

function aimAt(b) {
  const target = nearestOther(b);
  let facing = b.facing || 1;
  let angle = 0;
  if (target) {
    const dx = target.x - b.x;
    const dy = target.y - b.y;
    facing = dx >= 0 ? 1 : -1;
    angle = clamp(Math.atan2(dy, Math.max(Math.abs(dx), 30)), -1.35, 1.35);
  }
  return { target, facing, angle };
}

function muzzlePoint(b, facing, angle) {
  const frac = b.def.muzzle || [0.44, -0.05];
  const lx = frac[0] * b.w;
  const ly = frac[1] * b.h;
  return {
    x: b.x + facing * lx * Math.cos(angle) - ly * Math.sin(angle),
    y: b.y + facing * lx * Math.sin(angle) + ly * Math.cos(angle),
  };
}

function shoot(b, cfg) {
  const now = performance.now();
  const aim = aimAt(b);
  b.facing = aim.facing;
  b.angle = aim.angle;
  b.omega = 0;
  lockUpright(b, 680, 650);
  wake(b);

  const m = muzzlePoint(b, aim.facing, aim.angle);
  let dirX;
  let dirY;
  if (aim.target) {
    const dx = aim.target.x - m.x;
    const dy = aim.target.y - m.y;
    const d = Math.hypot(dx, dy) || 1;
    dirX = dx / d;
    dirY = dy / d;
  } else {
    dirX = aim.facing * Math.cos(aim.angle);
    dirY = Math.sin(aim.angle);
  }
  if (cfg.spread) {
    const a = Math.atan2(dirY, dirX) + rand(-0.5, 0.5) * cfg.spread;
    dirX = Math.cos(a);
    dirY = Math.sin(a);
  }

  bullets.push({
    x: m.x,
    y: m.y,
    vx: dirX * cfg.speed,
    vy: dirY * cfg.speed,
    kind: b.type,
    ownerId: b.id,
    damage: cfg.damage,
    force: cfg.force,
    life: cfg.life ?? 2.2,
    explosive: !!cfg.explosive,
    radius: cfg.radius ?? 0,
    smoke: !!cfg.smoke,
    gravity: cfg.gravity ?? 0,
    color: cfg.color ?? '#ffe08a',
    size: cfg.size ?? 1,
    trailAcc: 0,
  });

  const recoil = cfg.recoil ?? 80;
  b.vx -= dirX * recoil / b.mass;
  b.vy -= dirY * recoil * 0.3 / b.mass;
  b.omega -= aim.facing * 0.4;
  muzzleFlash(m.x, m.y, dirX, dirY, cfg.flash ?? 1);
  b.lastShotAt = now;
}

function onBulletImpact(bl, x, y, target) {
  if (bl.explosive) {
    explode(x, y, {
      radius: bl.radius || 130,
      force: bl.force || 1000,
      damage: bl.damage || 2,
      skipId: bl.ownerId,
    });
    return;
  }

  const speed = Math.hypot(bl.vx, bl.vy) || 1;
  const dx = bl.vx / speed;
  const dy = bl.vy / speed;
  if (target) {
    hitBody(target, dx, dy, bl.force, bl.damage, x, y, bl.kind);
    burst(x, y, {
      count: 9,
      colors: ['#ffe3a3', '#ffb347', '#ffffff'],
      speed: [120, 520],
      size: [1.5, 3.5],
      life: [0.16, 0.4],
      shape: 'spark',
      gravity: 500,
      drag: 1.8,
      jitter: 2,
    });
    addRing(x, y, { r0: 4, r1: 36, life: 0.22, color: [255, 226, 170], alpha: 0.75, width: 3 });
    return;
  }

  // Wall, ceiling or floor hit.
  burst(x, y, {
    count: 7,
    colors: ['#d7d2c6', '#9a958b', '#ffe0a0'],
    speed: [80, 330],
    angle: Math.atan2(-dy, -dx),
    spread: 1.5,
    size: [1.5, 3.2],
    life: [0.15, 0.36],
    shape: 'spark',
    gravity: 520,
    drag: 1.5,
    jitter: 2,
  });
  addParticle({ x, y, size: 4, color: '#161616', life: 0.5, alpha: 0.55 });
  if (Math.abs(y - floorY) < 10) spawnDust(x, floorY - 2, 0.5);
}

function hitBody(target, dx, dy, force, damage, hitX, hitY, source) {
  if (!target || !target.alive) return;
  wake(target);
  target.vx += dx * force / target.mass;
  target.vy += (dy * force - 95) / target.mass;
  target.omega += dx * 1.6 + rand(-1.2, 1.2);
  target.calm = 0;
  target.element.dataset.lastHit = String(Math.round(performance.now()));
  damageBody(target, damage, { dirX: dx, dirY: dy, source, hitX, hitY });
}

function damageBody(b, amount, opts = {}) {
  if (!b || !b.alive) return;
  b.hp -= amount;
  b.element.dataset.hp = String(Math.max(0, b.hp));
  scheduleClass(b, 'is-hit', 230, 'hit');
  if (b.hp <= 0) {
    breakBody(b, opts);
    return;
  }
  const palette = PALETTES[b.type] || DEFAULT_PALETTE;
  burst(b.x, b.y, {
    count: 7,
    colors: palette,
    speed: [70, 300],
    size: [2, 5],
    life: [0.25, 0.5],
    shape: 'rect',
    gravity: 900,
    drag: 0.5,
    floor: true,
  });
  addRing(b.x, b.y, { r0: b.r * 0.4, r1: b.r * 1.35, life: 0.22, color: [255, 240, 210], alpha: 0.45, width: 2 });
}

function breakBody(b, opts = {}) {
  if (!b || !b.alive) return;
  const palette = PALETTES[b.type] || DEFAULT_PALETTE;
  const angle = (opts.dirX !== undefined && opts.dirY !== undefined) ? Math.atan2(opts.dirY, opts.dirX) : null;
  const cx = b.x;
  const cy = b.y;
  const size = Math.max(5, Math.min(11, b.r * 0.18));

  // A bright pop and real pieces in the object's own colours.
  burst(cx, cy, {
    count: 18,
    colors: palette,
    speed: [140, 640],
    angle: angle ?? 0,
    spread: angle === null ? Math.PI * 2 : 2.2,
    size: [size * 0.6, size],
    life: [0.55, 1.0],
    shape: 'rect',
    gravity: 1400,
    drag: 0.25,
    spin: 14,
    floor: true,
    jitter: b.w * 0.22,
  });
  burst(cx, cy, {
    count: 10,
    colors: ['#ffffff', '#ffe2a8', ...palette.slice(0, 2)],
    speed: [160, 560],
    size: [2, 4.5],
    life: [0.18, 0.42],
    shape: 'spark',
    gravity: 420,
    drag: 1.9,
    jitter: b.w * 0.16,
  });
  burst(cx, cy, {
    count: 5,
    colors: ['#7d7d78', '#5f5f5b'],
    speed: [20, 110],
    size: [9, 18],
    life: [0.45, 0.8],
    shape: 'smoke',
    alpha: 0.22,
    grow: 26,
    gravity: -35,
    drag: 2,
  });
  addRing(cx, cy, { r0: 8, r1: b.r * 2.1 + 26, life: 0.32, color: [255, 236, 205], alpha: 0.65, width: 3 });
  shakeScreen(3.5);
  removeBody(b);
}

function explode(x, y, opts = {}) {
  const radius = opts.radius ?? 160;
  const force = opts.force ?? 1000;
  const damage = opts.damage ?? 2;
  const skipId = opts.skipId ?? null;

  flash = Math.max(flash, 0.8);
  shakeScreen(9);
  addRing(x, y, { r0: 10, r1: radius * 0.95, life: 0.4, color: [255, 186, 98], alpha: 0.9, width: 7 });
  addRing(x, y, { r0: 4, r1: radius * 1.22, life: 0.58, color: [255, 246, 228], alpha: 0.45, width: 2.5 });
  addRing(x, y, { r0: 2, r1: radius * 0.55, life: 0.22, color: [255, 253, 242], alpha: 0.95, width: 9 });

  burst(x, y, {
    count: 34,
    colors: ['#ffe4a6', '#ffb347', '#f0762e', '#ffd27a'],
    speed: [180, 980],
    size: [2, 5],
    life: [0.3, 0.7],
    shape: 'spark',
    gravity: 780,
    drag: 1.4,
    jitter: 8,
  });
  burst(x, y, {
    count: 16,
    colors: ['#5f5f5b', '#787873', '#484844'],
    speed: [30, 190],
    size: [12, 24],
    life: [0.6, 1.15],
    shape: 'smoke',
    alpha: 0.28,
    grow: 34,
    gravity: -45,
    drag: 2.2,
    jitter: 12,
  });
  burst(x, y, {
    count: 14,
    colors: ['#ffb347', '#e95e2c', '#2f2f2c', '#ffe4a6'],
    speed: [160, 680],
    size: [3, 7],
    life: [0.5, 0.95],
    shape: 'rect',
    gravity: 1300,
    drag: 0.4,
    spin: 14,
    floor: true,
  });
  addParticle({ x, y, size: 34, color: '#fff3d4', life: 0.12, alpha: 0.95, grow: 60 });

  const snapshot = [...objects];
  for (const t of snapshot) {
    if (!t.alive || t.id === skipId) continue;
    const dx = t.x - x;
    const dy = t.y - y - 8;
    const dist = Math.hypot(dx, dy);
    const reach = radius + t.r * 0.65;
    if (dist > reach) continue;
    const nx = dist > 0.01 ? dx / dist : rand(-1, 1);
    const ny = dist > 0.01 ? dy / dist : -1;
    const falloff = clamp(1 - dist / reach, 0, 1);
    wake(t);
    const kick = force * (0.35 + 0.65 * falloff);
    t.vx += nx * kick / t.mass;
    t.vy += (ny * kick * 0.55 - rand(170, 300) * falloff) / t.mass;
    t.omega += nx * 3.5 * falloff + rand(-3, 3) * falloff;
    const dmg = Math.max(1, Math.round(damage * (0.55 + 0.45 * falloff)));
    damageBody(t, dmg, { dirX: nx, dirY: ny });
  }
}

/* ------------------------------------------------------------------ */
/* Action helpers                                                      */
/* ------------------------------------------------------------------ */

function pushNearby(body, radius, force, lift = 110, originY = null, opts = {}) {
  const ox = body.x;
  const oy = originY ?? body.y;
  const snapshot = [...objects];
  for (const t of snapshot) {
    if (!t.alive || t === body) continue;
    const dx = t.x - ox;
    const dy = t.y - oy;
    const dist = Math.hypot(dx, dy);
    const reach = radius + t.r * 0.35;
    if (dist > reach) continue;
    const nx = dist > 0.01 ? dx / dist : rand(-1, 1);
    const ny = dist > 0.01 ? dy / dist : -1;
    const falloff = clamp(1 - dist / reach, 0, 1);
    const strength = force * (0.3 + 0.7 * falloff);
    wake(t);
    t.vx += nx * strength / t.mass;
    t.vy += (ny * strength * 0.35 - lift * falloff) / t.mass;
    t.omega += nx * 2 * falloff + rand(-2.5, 2.5) * falloff;
    if (opts.damage) damageBody(t, opts.damage, { dirX: nx, dirY: ny });
  }
}

function groundPound(body, radius, force, lift = 100) {
  if (!body.alive) return;
  const cx = body.x;
  const fy = floorY - 2;
  addRing(cx, fy, { r0: 12, r1: radius * 1.18, life: 0.45, color: [232, 232, 224], alpha: 0.8, width: 5, squash: 0.3 });
  addRing(cx, fy, { r0: 4, r1: radius * 0.72, life: 0.3, color: [255, 255, 255], alpha: 0.55, width: 2.5, squash: 0.3 });
  for (let i = -1; i <= 1; i++) {
    spawnDust(cx + i * radius * 0.32, fy, 1.2);
  }
  burst(cx, fy - 4, {
    count: 10,
    colors: ['#9a9a93', '#7a7a75', '#b5b5ad'],
    speed: [90, 380],
    angle: -Math.PI / 2,
    spread: 2.4,
    size: [2, 5],
    life: [0.25, 0.5],
    shape: 'rect',
    gravity: 1100,
    drag: 0.5,
    floor: true,
  });
  shakeScreen(7);
  pushNearby(body, radius, force, lift, fy);
}

function meleeSwing(b, extra, force, sweep, width) {
  const target = nearestOther(b);
  const facing = target ? (target.x >= b.x ? 1 : -1) : roomDir(b);
  b.facing = facing;
  wake(b);
  const radius = b.r + extra * SCALE;
  addSlash(b.x, b.y, radius, facing, sweep, { width, life: 0.26 });
  addSlash(b.x, b.y, radius * 0.86, facing, sweep * 0.82, { width: width * 0.35, life: 0.2, color: [255, 255, 255] });

  // bright edge sparks along the arc
  for (let i = 0; i < 8; i++) {
    const a = (facing >= 0 ? 0 : Math.PI) + rand(-0.8, 0.8) * sweep;
    addParticle({
      x: b.x + Math.cos(a) * radius * 0.92,
      y: b.y + Math.sin(a) * radius * 0.92,
      vx: Math.cos(a) * rand(60, 200),
      vy: Math.sin(a) * rand(60, 200),
      size: rand(1.2, 2.6),
      color: pick(['#ffffff', '#d9ecff', '#ffe8b0']),
      life: rand(0.15, 0.32),
      shape: 'spark',
      gravity: 260,
      drag: 1.5,
    });
  }

  const snapshot = [...objects];
  let hits = 0;
  for (const t of snapshot) {
    if (!t.alive || t === b) continue;
    const dx = t.x - b.x;
    const dy = t.y - b.y;
    const dist = Math.hypot(dx, dy);
    if (dist > b.r + t.r + extra * SCALE) continue;
    const nx = dist > 0.01 ? dx / dist : facing;
    const ny = dist > 0.01 ? dy / dist : -0.2;
    hitBody(t, nx, ny, force, 1, t.x, t.y, b.type);
    hits++;
  }

  // A small lunge. The arm swings, the object stays in the fight.
  b.vx += facing * (hits ? 95 : 55) / b.mass;
  b.vy -= 65 / b.mass;
  b.omega += facing * 1.2;
  lockUpright(b, 420, 450);
  b.element.dataset.lastHits = String(hits);
}

function eatBody(b) {
  const max = b.def.bites || 3;
  wake(b);
  b.bites = (b.bites || 0) + 1;
  b.element.dataset.bites = String(b.bites);
  const crumbs = CRUMBS[b.type] || DEFAULT_PALETTE;
  burst(b.x, b.y - b.h * 0.05, {
    count: b.bites >= max ? 13 : 6,
    colors: crumbs,
    speed: [40, b.bites >= max ? 300 : 180],
    angle: -Math.PI / 2,
    spread: 2.8,
    size: [2, 5],
    life: [0.3, 0.65],
    shape: 'circle',
    gravity: 850,
    drag: 0.5,
    floor: true,
    jitter: b.w * 0.2,
  });
  addRing(b.x, b.y, { r0: b.r * 0.5, r1: b.r * 1.3, life: 0.2, color: [255, 244, 220], alpha: 0.35, width: 2 });

  if (b.bites >= max) {
    removeBody(b);
    return;
  }
  rerenderBody(b);
  scheduleClass(b, 'chomp', 270);
  b.vy -= 95 / b.mass;
  b.vx += rand(-45, 45) / b.mass;
  b.omega += rand(-1.2, 1.2);
}

function toggleChest(b) {
  b.element.dataset.open = String(!b.open);
  if (!b.open) {
    b.open = true;
    b.rotor.classList.add('is-open');
    b.element.dataset.open = 'true';
    wake(b);
    b.vy -= 35;
    const topY = b.y - b.h * 0.16;
    addRing(b.x, topY, { r0: 8, r1: 104 * SCALE + 20, life: 0.5, color: [245, 208, 126], alpha: 0.8, width: 3 });
    burst(b.x, topY, {
      count: 18,
      colors: ['#ffe08a', '#f5c451', '#fff6d8'],
      speed: [70, 360],
      angle: -Math.PI / 2,
      spread: 2.2,
      size: [2, 4.5],
      life: [0.35, 0.8],
      shape: 'sparkle',
      gravity: 280,
      drag: 1.2,
      jitter: b.w * 0.22,
    });
    later(b, 300, () => {
      if (!b.alive || !b.open) return;
      if (aliveBodies().length >= 45) return;
      const prize = pick(PRIZES);
      const def = TYPES[prize];
      spawnObject(prize, def.defaultLabel, {
        x: b.x,
        y: Math.max(b.y - b.h * 0.38, -def.h * SCALE),
        vx: rand(-190, 190),
        vy: rand(-590, -470),
        angle: rand(-0.2, 0.2),
        omega: rand(-2.4, 2.4),
      });
    }, 'chestSpawn');
  } else {
    b.open = false;
    b.rotor.classList.remove('is-open');
    b.element.dataset.open = 'false';
    cancelLater(b, 'chestSpawn');
    addRing(b.x, b.y - b.h * 0.1, { r0: 8, r1: 42, life: 0.25, color: [220, 220, 214], alpha: 0.4, width: 2 });
  }
}

function launchRocket(b) {
  const dir = roomDir(b);
  b.facing = dir;
  b.angle = 0;
  b.omega = -dir * 2.4;
  b.vy -= 520 / b.mass;
  b.vx -= dir * 170 / b.mass;
  lockUpright(b, 980, 520);
  wake(b);

  const target = nearestOther(b);
  const sx = b.x + dir * 8 * SCALE;
  const sy = b.y - b.h * 0.24;
  let dx;
  let dy;
  if (target) {
    dx = target.x - sx;
    dy = target.y - sy;
    const d = Math.hypot(dx, dy) || 1;
    dx /= d;
    dy /= d;
  } else {
    dx = dir * 0.5;
    dy = -0.866;
  }
  bullets.push({
    x: sx,
    y: sy,
    vx: dx * 900,
    vy: dy * 900,
    kind: 'rocket',
    ownerId: b.id,
    damage: 3,
    force: 1150,
    life: 1.25,
    explosive: true,
    radius: 150,
    smoke: true,
    gravity: target ? 0 : 420,
    color: '#ffb347',
    size: 2.2,
    trailAcc: 0,
  });
  burst(sx, sy, {
    count: 14,
    colors: ['#ffb347', '#ffe08a', '#e95e2c', '#ffffff'],
    speed: [100, 460],
    angle: Math.PI / 2 + dir * 0.25,
    spread: 1.5,
    size: [1.8, 4],
    life: [0.18, 0.45],
    shape: 'spark',
    gravity: 420,
    drag: 1.6,
    jitter: 4,
  });
  addParticle({ x: sx, y: sy, size: 12, color: '#ffd27a', life: 0.12, alpha: 0.9, grow: 20 });
  addRing(sx, sy, { r0: 4, r1: 42, life: 0.22, color: [255, 200, 120], alpha: 0.75, width: 3 });
}

/* ------------------------------------------------------------------ */
/* Click actions                                                       */
/* ------------------------------------------------------------------ */

function triggerAction(b) {
  if (!b || !b.alive) return;
  const now = performance.now();
  b.uses += 1;
  b.lastUseAt = now;
  b.element.dataset.uses = String(b.uses);
  wake(b);
  const dir = roomDir(b);

  switch (b.type) {
    /* ---------- Weapons ---------- */
    case 'sniper':
      shoot(b, { speed: 2500, force: 1250, damage: 2, recoil: 175, life: 2.2, color: '#ffe08a', flash: 1.3 });
      break;

    case 'rifle':
      for (let i = 0; i < 3; i++) {
        later(b, i * 95, () => {
          shoot(b, { speed: 2100, force: 440, damage: 1, recoil: 48, spread: 0.05, life: 1.8, color: '#ffe3a3', flash: 0.8, size: 0.82 });
        }, `burst${i}`);
      }
      break;

    case 'pistol':
      shoot(b, { speed: 1900, force: 540, damage: 1, recoil: 50, life: 1.6, color: '#ffe3a3', flash: 0.85, size: 0.82 });
      break;

    case 'knife':
      meleeSwing(b, 46, 520, 1.35, 9);
      break;

    case 'sword':
      meleeSwing(b, 68, 680, 1.5, 12);
      break;

    case 'bazooka':
      shoot(b, { speed: 1280, force: 1120, damage: 3, recoil: 215, explosive: true, radius: 158, smoke: true, life: 1.9, color: '#ffc266', size: 1.9, flash: 1.45 });
      break;

    case 'rocket':
      launchRocket(b);
      break;

    case 'bomb':
      if (!b.fuseArmed) {
        b.fuseArmed = true;
        scheduleClass(b, 'is-fuse', 520);
        wake(b);
        b.vy -= 130 / b.mass;
        b.omega += rand(-2, 2);
        burst(b.x, b.y - b.h * 0.36, {
          count: 12,
          colors: ['#ffe08a', '#ffb347', '#ffffff'],
          speed: [90, 330],
          size: [1.5, 3.5],
          life: [0.2, 0.48],
          shape: 'spark',
          gravity: 300,
          drag: 1.4,
        });
        addRing(b.x, b.y, { r0: 8, r1: 46, life: 0.25, color: [255, 205, 130], alpha: 0.6, width: 2.5 });
        later(b, 470, () => {
          if (!b.alive) return;
          const x = b.x;
          const y = b.y;
          const id = b.id;
          removeBody(b);
          explode(x, y, { radius: 208, force: 1220, damage: 3, skipId: id });
        }, 'fuse');
      }
      break;

    case 'tank':
      b.facing = dir;
      b.angle = 0;
      b.omega = 0;
      lockUpright(b, 0, 1450);
      b.driveUntil = now + 1100;
      b.driveDir = dir;
      b.driveSpeed = 300 * SCALE + 30;
      b.exhaustUntil = now + 1080;
      b.exhaustAcc = 0;
      scheduleClass(b, 'doing-drive', 1150);
      b.vx = dir * 170;
      later(b, 330, () => {
        shoot(b, { speed: 1180, force: 1050, damage: 2, recoil: 75, explosive: true, radius: 112, smoke: true, life: 1.8, color: '#ffc266', size: 1.8, flash: 1.4 });
      }, 'cannon');
      break;

    /* ---------- Vehicles ---------- */
    case 'car':
      b.facing = dir;
      b.angle = 0;
      b.omega = 0;
      lockUpright(b, 0, 1250);
      b.driveUntil = now + 900;
      b.driveDir = dir;
      b.driveSpeed = 520 * SCALE;
      b.exhaustUntil = now + 880;
      b.exhaustAcc = 0;
      scheduleClass(b, 'doing-drive', 930);
      b.vx = dir * 260;
      addRing(b.x, floorY - 2, { r0: 10, r1: 70, life: 0.25, color: [210, 210, 204], alpha: 0.35, width: 2, squash: 0.3 });
      break;

    case 'plane':
      b.facing = dir;
      b.angle = 0;
      b.omega = 0;
      lockUpright(b, 0, 1540);
      b.noGravityUntil = now + 1500;
      b.vx = dir * 540 * SCALE;
      b.vy = -300;
      scheduleClass(b, 'doing-fly', 1520);
      burst(b.x - dir * b.w * 0.3, b.y + b.h * 0.1, {
        count: 8,
        colors: ['#d9d9d2', '#a9b3bd'],
        speed: [50, 200],
        angle: Math.PI / 2,
        spread: 1.6,
        size: [6, 12],
        life: [0.3, 0.55],
        shape: 'smoke',
        alpha: 0.22,
        grow: 18,
        gravity: -20,
        drag: 2,
      });
      break;

    case 'helicopter':
      b.facing = dir;
      b.angle = 0;
      b.omega = 0;
      lockUpright(b, 0, 3000);
      b.hoverUntil = now + 2700;
      b.noGravityUntil = Math.max(b.noGravityUntil, b.hoverUntil);
      b.hoverY = Math.max(b.h * 0.62 + 22, Math.min(b.y - 145, floorY - 230));
      b.hoverDir = dir;
      b.hoverSpeed = 165 * SCALE;
      scheduleClass(b, 'doing-hover', 2720);
      b.vx = dir * 90;
      b.vy = -120;
      break;

    case 'boat':
      b.facing = dir;
      b.angle = 0;
      b.omega = 0;
      lockUpright(b, 0, 1650);
      b.sailUntil = now + 1300;
      b.sailDir = dir;
      b.sailSpeed = 370 * SCALE;
      scheduleClass(b, 'doing-sail', 1320);
      b.vx = dir * 190;
      break;

    case 'bike':
      b.facing = dir;
      b.vy -= 410 / Math.sqrt(b.mass);
      b.vx += dir * 270 / b.mass;
      b.omega = -dir * 8.2;
      lockUpright(b, 760, 650);
      scheduleClass(b, 'doing-wheelie', 800);
      addRing(b.x, b.y - b.h * 0.22, { r0: 5, r1: 36, life: 0.42, color: [225, 230, 236], alpha: 0.65, width: 2 });
      later(b, 140, () => addRing(b.x, b.y - b.h * 0.22, { r0: 5, r1: 46, life: 0.42, color: [225, 230, 236], alpha: 0.45, width: 2 }), 'bell2');
      break;

    /* ---------- Toys and figures ---------- */
    case 'lego':
      b.facing = dir;
      b.angle = 0;
      b.omega = 0;
      lockUpright(b, 0, 1400);
      b.walkUntil = now + 1050;
      b.walkDir = dir;
      b.walkSpeed = 235 * SCALE;
      scheduleClass(b, 'doing-walk', 1080);
      b.vx = dir * 130;
      b.vy -= 150;
      spawnDust(b.x - dir * b.w * 0.2, floorY - 2, 0.6);
      break;

    case 'doll':
      b.vy -= 320 / Math.sqrt(b.mass);
      b.vx += dir * 75 / b.mass;
      b.omega = dir * 12.5;
      lockUpright(b, 650, 750);
      wake(b);
      b.sparkleUntil = now + 780;
      b.sparkleAcc = 0;
      addRing(b.x, b.y, { r0: 10, r1: 96, life: 0.45, color: [255, 185, 205], alpha: 0.65, width: 3 });
      burst(b.x, b.y, {
        count: 16,
        colors: ['#ffd9e2', '#ffffff', '#7fd0ca', '#ffe08a'],
        speed: [90, 380],
        size: [2.5, 5],
        life: [0.35, 0.75],
        shape: 'sparkle',
        gravity: 160,
        drag: 1.5,
      });
      break;

    case 'robot':
      b.omega = 0;
      b.angle = 0;
      lockUpright(b, 0, 1080);
      b.vy -= 450 / Math.sqrt(b.mass);
      b.vx += dir * 55;
      scheduleClass(b, 'doing-stomp', 470);
      spawnDust(b.x, floorY - 2, 0.8);
      later(b, 385, () => groundPound(b, Math.max(132, 154 * SCALE), 640, 125), 'stomp');
      break;

    case 'bear':
      {
        const target = nearestOther(b);
        const facing = target ? (target.x >= b.x ? 1 : -1) : dir;
        b.facing = facing;
        b.vy -= 225;
        b.vx += facing * 45;
        b.omega = facing * 0.5;
        scheduleClass(b, 'doing-roar', 660);
        const mouthX = b.x + facing * b.w * 0.24;
        const mouthY = b.y - b.h * 0.08;
        for (let i = 0; i < 3; i++) {
          later(b, i * 90, () => {
            addRing(mouthX, mouthY, { r0: 10, r1: 66 + i * 24, life: 0.42, color: [240, 225, 200], alpha: 0.62 - i * 0.1, width: 3.5 - i * 0.5 });
          }, `roar${i}`);
        }
        burst(b.x, b.y - b.h * 0.42, {
          count: 8,
          colors: ['#e8c8a2', '#c99b70'],
          speed: [40, 180],
          angle: -Math.PI / 2,
          spread: 2.2,
          size: [2, 4],
          life: [0.25, 0.45],
          shape: 'spark',
          gravity: 500,
          drag: 1.4,
        });
        pushNearby(b, Math.max(140, 172 * SCALE), 560, 140);
      }
      break;

    case 'dog':
      b.facing = dir;
      b.angle *= 0.4;
      lockUpright(b, 0, 900);
      b.vy -= 255;
      b.vx -= dir * 60;
      b.omega += -dir * 0.6;
      scheduleClass(b, 'doing-wag', 650);
      {
        const mouthX = b.x + dir * b.w * 0.3;
        const mouthY = b.y - b.h * 0.08;
        for (let i = 0; i < 3; i++) {
          later(b, i * 95, () => {
            addRing(mouthX, mouthY, { r0: 8, r1: 52 + i * 20, life: 0.4, color: [235, 225, 208], alpha: 0.58 - i * 0.12, width: 3 });
          }, `bark${i}`);
        }
      }
      break;

    case 'cat':
      b.facing = dir;
      lockUpright(b, 660, 520);
      b.vx += dir * 500 / Math.sqrt(b.mass);
      b.vy -= 420;
      b.omega += dir * 3.1;
      spawnDust(b.x - dir * b.w * 0.2, floorY - 2, 1);
      addRing(b.x, floorY - 2, { r0: 8, r1: 70, life: 0.28, color: [210, 210, 205], alpha: 0.45, width: 2.5, squash: 0.3 });
      break;

    case 'bird':
      b.facing = dir;
      b.angle = 0;
      b.omega = 0;
      lockUpright(b, 0, 1950);
      b.hoverUntil = now + 1900;
      b.noGravityUntil = Math.max(b.noGravityUntil, b.hoverUntil);
      b.hoverY = Math.max(b.h * 0.62 + 22, Math.min(b.y - 155, floorY - 230));
      b.hoverDir = dir;
      b.hoverSpeed = 235 * SCALE;
      scheduleClass(b, 'doing-fly', 1920);
      b.vx = dir * 165;
      b.vy = -130;
      burst(b.x - dir * b.w * 0.25, b.y + b.h * 0.2, {
        count: 5,
        colors: ['#86d6da', '#3fa7b8', '#d9f2f4'],
        speed: [30, 150],
        angle: Math.PI / 2 + dir * 0.4,
        spread: 1.3,
        size: [2, 4],
        life: [0.35, 0.6],
        shape: 'circle',
        gravity: 260,
        drag: 1.8,
      });
      break;

    case 'monkey':
      b.facing = dir;
      lockUpright(b, 850, 520);
      b.vy -= 665 / Math.sqrt(b.mass);
      b.vx += dir * 175 / b.mass;
      b.omega += dir * 2.2;
      scheduleClass(b, 'doing-stomp', 430);
      spawnDust(b.x, floorY - 2, 1);
      addRing(b.x, floorY - 2, { r0: 8, r1: 76, life: 0.3, color: [210, 205, 198], alpha: 0.45, width: 2.5, squash: 0.3 });
      break;

    /* ---------- Food ---------- */
    case 'pizza':
    case 'banana':
    case 'cake':
    case 'apple':
    case 'burger':
    case 'icecream':
      eatBody(b);
      break;

    /* ---------- Nature ---------- */
    case 'tree':
      scheduleClass(b, 'doing-shake', 680);
      b.omega += dir * 0.9;
      b.vy -= 30;
      burst(b.x, b.y - b.h * 0.3, {
        count: 12,
        colors: ['#4b9057', '#63a36d', '#336b40', '#7dbb79'],
        speed: [50, 290],
        angle: -Math.PI / 2,
        spread: 2.5,
        size: [3, 6],
        life: [0.5, 0.95],
        shape: 'rect',
        gravity: 360,
        drag: 1.6,
        spin: 9,
        floor: true,
        jitter: b.w * 0.3,
      });
      [170, 360].forEach((delay, i) => {
        const side = i === 0 ? -1 : 1;
        later(b, delay, () => {
          if (!b.alive || aliveBodies().length >= 60) return;
          spawnObject('apple', 'appel', {
            x: b.x + side * b.w * 0.24,
            y: Math.max(b.y - b.h * 0.22, b.h * 0.2),
            vx: side * rand(95, 165),
            vy: rand(-300, -220),
            angle: rand(-0.35, 0.35),
            omega: rand(-2.2, 2.2),
          });
          b.element.dataset.apples = String(Number(b.element.dataset.apples || 0) + 1);
        }, `apple${i}`);
      });
      break;

    case 'rock':
      b.omega = 0;
      b.angle = 0;
      lockUpright(b, 0, 860);
      b.vy -= 430 / Math.sqrt(b.mass);
      b.vx += dir * 40;
      scheduleClass(b, 'doing-stomp', 470);
      spawnDust(b.x, floorY - 2, 0.8);
      later(b, 370, () => groundPound(b, Math.max(132, 158 * SCALE), 610, 108), 'pound');
      break;

    case 'star':
      b.vy -= 395 / Math.sqrt(b.mass);
      b.vx += dir * 95 / b.mass;
      b.omega = dir * 11;
      lockUpright(b, 790, 680);
      wake(b);
      b.sparkleUntil = now + 880;
      b.sparkleAcc = 0;
      addRing(b.x, b.y, { r0: 8, r1: 98, life: 0.5, color: [255, 215, 110], alpha: 0.75, width: 3 });
      burst(b.x, b.y, {
        count: 18,
        colors: ['#ffe08a', '#fff3c4', '#ffd35f', '#ffffff'],
        speed: [90, 400],
        size: [3, 6],
        life: [0.4, 0.85],
        shape: 'sparkle',
        gravity: 120,
        drag: 1.4,
      });
      break;

    case 'moon':
      moonUntil = now + 5200;
      scheduleClass(b, 'is-moon', 5240);
      wake(b);
      b.vy -= 165;
      b.omega += rand(-1.5, 1.5);
      addRing(b.x, b.y, { r0: 14, r1: 250, life: 0.7, color: [170, 205, 240], alpha: 0.6, width: 4 });
      addRing(b.x, b.y, { r0: 6, r1: 150, life: 0.5, color: [235, 225, 185], alpha: 0.55, width: 2.5 });
      burst(b.x, b.y, {
        count: 26,
        colors: ['#dfe9f6', '#b7cfe8', '#f0e1ad', '#ffffff'],
        speed: [70, 440],
        size: [2.5, 5.5],
        life: [0.45, 0.95],
        shape: 'sparkle',
        gravity: -40,
        drag: 1.2,
      });
      for (const t of objects) {
        if (!t.alive || t === b || t.dragging) continue;
        wake(t);
        t.vy -= rand(160, 240) / Math.sqrt(t.mass);
        t.omega += rand(-0.9, 0.9);
      }
      break;

    case 'sun':
      {
        const reach = Math.max(200, 282 * SCALE);
        addRing(b.x, b.y, { r0: 24, r1: reach, life: 0.56, color: [255, 199, 86], alpha: 0.85, width: 6 });
        addRing(b.x, b.y, { r0: 10, r1: reach * 0.7, life: 0.42, color: [255, 243, 200], alpha: 0.65, width: 3 });
        burst(b.x, b.y, {
          count: 32,
          colors: ['#ffe08a', '#ffd35f', '#ffb347', '#fff3c4'],
          speed: [170, 650],
          size: [2.5, 5],
          life: [0.4, 0.85],
          shape: 'spark',
          gravity: -30,
          drag: 1.3,
          jitter: 8,
        });
        addParticle({ x: b.x, y: b.y, size: 26, color: '#fff1bf', life: 0.22, alpha: 0.75, grow: 40 });
        flash = Math.max(flash, 0.12);
        pushNearby(b, reach, 395, 155);
        b.vy -= 85;
        b.omega += dir * 1.5;
      }
      break;

    case 'cloud':
      b.rainingUntil = now + 2200;
      b.rainAcc = 0;
      lockUpright(b, 0, 2380);
      b.hoverUntil = now + 2220;
      b.noGravityUntil = Math.max(b.noGravityUntil, b.hoverUntil);
      b.hoverDir = 0;
      b.hoverSpeed = 0;
      b.hoverY = Math.max(b.h * 0.72 + 26, Math.min(b.y - 190, floorY - 300));
      b.vy = Math.min(b.vy, -155);
      b.vx *= 0.3;
      addRing(b.x, b.y + b.h * 0.25, { r0: 8, r1: 76, life: 0.36, color: [175, 202, 224], alpha: 0.5, width: 2.5 });
      break;

    case 'fire':
      b.burningUntil = now + 3200;
      b.fireSource = true;
      b.nextBurnTick = now + 360;
      b.flameAcc = 0;
      b.vy -= 55;
      b.omega += rand(-0.8, 0.8);
      burst(b.x, b.y - b.h * 0.12, {
        count: 14,
        colors: ['#ffb347', '#ffe08a', '#e95e2c'],
        speed: [80, 330],
        angle: -Math.PI / 2,
        spread: 1.9,
        size: [2, 4.5],
        life: [0.25, 0.55],
        shape: 'spark',
        gravity: -90,
        drag: 1.3,
        jitter: b.w * 0.2,
      });
      addRing(b.x, b.y, { r0: 8, r1: 80, life: 0.4, color: [255, 155, 70], alpha: 0.65, width: 3 });
      break;

    /* ---------- Things ---------- */
    case 'chair':
      b.vy -= 565 / Math.sqrt(b.mass);
      b.vx += dir * 108 / b.mass;
      b.omega = dir * 9.8;
      wake(b);
      spawnDust(b.x, floorY - 2, 0.7);
      addRing(b.x, floorY - 2, { r0: 8, r1: 66, life: 0.25, color: [215, 210, 202], alpha: 0.4, width: 2, squash: 0.3 });
      break;

    case 'table':
      b.vy -= 525 / Math.sqrt(b.mass);
      b.vx += dir * 158 / b.mass;
      b.omega = dir * 9.2;
      wake(b);
      spawnDust(b.x, floorY - 2, 0.9);
      b.element.dataset.flipped = 'true';
      later(b, 450, () => groundPound(b, Math.max(142, 174 * SCALE), 630, 100), 'tablepound');
      break;

    case 'door':
      b.open = !b.open;
      b.rotor.classList.toggle('is-open', b.open);
      b.element.dataset.open = String(b.open);
      lockUpright(b, 0, 520);
      b.vy -= 22;
      if (b.open) {
        addRing(b.x, b.y, { r0: 10, r1: 88, life: 0.4, color: [245, 208, 126], alpha: 0.55, width: 2.5 });
        burst(b.x - b.facing * b.w * 0.1, b.y, {
          count: 12,
          colors: ['#ffe08a', '#fff3c4', '#e8c15a'],
          speed: [50, 240],
          angle: 0,
          spread: 2.6,
          size: [2, 4],
          life: [0.3, 0.65],
          shape: 'sparkle',
          gravity: 140,
          drag: 1.4,
        });
      } else {
        addRing(b.x, b.y, { r0: 8, r1: 44, life: 0.24, color: [215, 215, 210], alpha: 0.4, width: 2 });
      }
      break;

    case 'ball':
      b.vx += dir * rand(440, 530);
      b.vy -= rand(625, 665);
      b.omega = dir * 8.3;
      wake(b);
      spawnDust(b.x, floorY - 2, 0.6);
      break;

    case 'dice':
      b.face = 1 + Math.floor(Math.random() * 6);
      b.element.dataset.face = String(b.face);
      rerenderBody(b);
      wake(b);
      b.vx += dir * 238;
      b.vy -= 545;
      b.omega = dir * rand(9.5, 12.5);
      lockUpright(b, 760, 720);
      scheduleClass(b, 'chomp', 270);
      spawnDust(b.x, floorY - 2, 0.7);
      break;

    case 'chest':
      toggleChest(b);
      break;

    // __MORE_CASES__

    default:
      // Unknown things still wobble and spin.
      b.vy -= 190;
      b.vx += dir * 95;
      b.omega += dir * 5.2;
      scheduleClass(b, 'doing-wobble', 640);
      burst(b.x, b.y, {
        count: 8,
        colors: ['#f2f2f0', '#8a8a86', '#c7c7c2'],
        speed: [70, 260],
        size: [1.5, 3.5],
        life: [0.2, 0.4],
        shape: 'spark',
        gravity: 260,
        drag: 1.5,
      });
      addRing(b.x, b.y, { r0: 8, r1: b.r * 1.6, life: 0.28, color: [240, 240, 235], alpha: 0.5, width: 2 });
      break;
  }
}

/* ------------------------------------------------------------------ */
/* Physics                                                             */
/* ------------------------------------------------------------------ */

function stepPhysics(dt, now) {
  const gravityScale = now < moonUntil ? 0.3 : 1;

  for (const b of objects) {
    if (!b.alive || b.dragging || b.sleeping) continue;

    const hovering = now < b.hoverUntil;

    if (now < b.driveUntil) {
      b.sleeping = false;
      const k = Math.min(1, 7 * dt);
      b.vx += (b.driveDir * b.driveSpeed - b.vx) * k;
    }
    if (now < b.sailUntil) {
      b.sleeping = false;
      const k = Math.min(1, 4.2 * dt);
      b.vx += (b.sailDir * b.sailSpeed - b.vx) * k;
    }
    if (hovering) {
      b.sleeping = false;
      b.calm = 0;
      const k = Math.min(1, 3 * dt);
      b.vx += ((b.hoverDir || 0) * (b.hoverSpeed || 0) - b.vx) * k;
      const targetY = b.hoverY ?? Math.max(80, b.y - 140);
      b.vy += ((targetY - b.y) * 7.5 - b.vy * 4.4) * dt;
      b.vy = clamp(b.vy, -330, 330);
    }

    const locked = now >= b.uprightFrom && now < b.uprightUntil;
    if (locked) {
      const delta = Math.atan2(Math.sin(-b.angle), Math.cos(-b.angle));
      b.angle += delta * Math.min(1, 11 * dt);
      b.omega *= Math.exp(-13 * dt);
    }

    if (!(now < b.noGravityUntil) && !hovering) {
      b.vy += GRAVITY * gravityScale * dt;
    }

    const air = Math.exp(-0.06 * dt);
    b.vx *= air;
    if (!hovering) b.vy *= air;
    b.omega *= Math.exp(-0.5 * dt);

    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.angle += b.omega * dt;

    let { ex, ey } = extentsOf(b);

    // Walls and ceiling.
    if (b.x - ex < WALL) {
      b.x = WALL + ex;
      if (b.vx < 0) {
        b.vx = -b.vx * 0.46;
        b.omega += clamp(-b.vx * 0.002, -1.6, 1.6);
      }
    }
    if (b.x + ex > W - WALL) {
      b.x = W - WALL - ex;
      if (b.vx > 0) {
        b.vx = -b.vx * 0.46;
        b.omega -= clamp(b.vx * 0.002, -1.6, 1.6);
      }
    }
    if (b.y - ey < WALL) {
      b.y = WALL + ey;
      if (b.vy < 0) b.vy = -b.vy * 0.4;
    }

    // Floor.
    if (b.y + ey > floorY) {
      b.y = floorY - ey;
      if (b.vy > 0) {
        const impact = b.vy;
        if (impact > 300) {
          spawnDust(b.x, floorY - 2, clamp(impact / 700, 0.5, 1.8));
          if (impact > 800) shakeScreen(2.5);
        }
        b.vy = -impact * b.restitution;
        if (Math.abs(b.vy) < 85) b.vy = 0;
        b.omega += clamp(b.vx * 0.0035, -2.4, 2.4) * 0.35;
      }

      const driven = now < b.driveUntil || now < b.sailUntil || hovering || locked;
      if (!driven) {
        b.vx *= Math.exp(-(b.type === 'ball' ? 0.9 : 5.0) * dt);
        b.omega *= Math.exp(-(b.type === 'ball' ? 0.6 : 4.5) * dt);
        if (Math.abs(b.vx) < 7) b.vx = 0;
        if (Math.abs(b.omega) < 0.08) b.omega = 0;
      }
    }

  }
}

// Sleep checks use real displacement, not raw velocity. In a resting pile gravity
// and contact cancel each other every step, so velocity alone would never settle.
function settleBodies() {
  const now = performance.now();
  for (const b of objects) {
    if (!b.alive || b.dragging || b.sleeping) continue;
    const driven = now < b.driveUntil || now < b.sailUntil || now < b.hoverUntil || now < b.noGravityUntil || (now >= b.uprightFrom && now < b.uprightUntil);
    const px = b.settleX ?? b.x;
    const py = b.settleY ?? b.y;
    const pa = b.settleA ?? b.angle;
    const moved = Math.hypot(b.x - px, b.y - py);
    const turned = Math.abs(b.angle - pa);
    if (!driven && moved < 0.5 && turned < 0.012) {
      b.calm += STEP;
      if (b.calm > 0.5) {
        b.sleeping = true;
        b.vx = 0;
        b.vy = 0;
        b.omega = 0;
        b.calm = 0;
      }
    } else {
      b.calm = 0;
    }
    b.settleX = b.x;
    b.settleY = b.y;
    b.settleA = b.angle;
  }
}

function resolveCollisions() {
  for (let i = 0; i < objects.length; i++) {
    const a = objects[i];
    if (!a.alive) continue;
    for (let j = i + 1; j < objects.length; j++) {
      const b = objects[j];
      if (!b.alive) continue;
      if (a.dragging && b.dragging) continue;
      if (a.sleeping && b.sleeping) continue;

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const min = a.r + b.r;
      const d2 = dx * dx + dy * dy;
      if (d2 >= min * min) continue;

      const dist = Math.sqrt(d2);
      const nx = dist > 0.001 ? dx / dist : 1;
      const ny = dist > 0.001 ? dy / dist : 0;
      const overlap = min - Math.max(dist, 0.001);
      const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;

      // A dragged object is heavy: it pushes everything else out of the way.
      if (a.dragging || b.dragging) {
        const moving = a.dragging ? b : a;
        const sign = a.dragging ? 1 : -1;
        moving.x += nx * sign * overlap;
        moving.y += ny * sign * overlap;
        wake(moving);
        const kick = Math.max(70, -rel * 0.7);
        moving.vx += nx * sign * kick * 0.55;
        moving.vy += ny * sign * kick * 0.28;
        moving.omega += rand(-2.2, 2.2);
        continue;
      }

      const imA = 1 / a.mass;
      const imB = 1 / b.mass;
      const sum = imA + imB;

      a.x -= nx * (overlap * imA) / sum;
      a.y -= ny * (overlap * imA) / sum;
      b.x += nx * (overlap * imB) / sum;
      b.y += ny * (overlap * imB) / sum;

      if (rel < 0) {
        const e = 0.06;
        const jImp = (-(1 + e) * rel) / sum;
        a.vx -= nx * jImp * imA;
        a.vy -= ny * jImp * imA;
        b.vx += nx * jImp * imB;
        b.vy += ny * jImp * imB;

        // Coulomb friction. It is strong enough for objects to rest on each other.
        const tx = -ny;
        const ty = nx;
        const vt = (b.vx - a.vx) * tx + (b.vy - a.vy) * ty;
        const jt = clamp(-vt / sum, -Math.abs(jImp) * 0.72, Math.abs(jImp) * 0.72);
        a.vx -= tx * jt * imA;
        a.vy -= ty * jt * imA;
        b.vx += tx * jt * imB;
        b.vy += ty * jt * imB;

        // A body sitting on another one loses its slide and spin quickly, so
        // small offsets settle into a pile instead of rolling off.
        if (ny > 0.3 && Math.abs(rel) < 85) {
          b.vx *= 0.975;
          b.omega *= 0.94;
        }
        if (ny < -0.3 && Math.abs(rel) < 85) {
          a.vx *= 0.975;
          a.omega *= 0.94;
        }
      }

      if (overlap > 0.6 || Math.abs(rel) > 24) {
        if (a.sleeping) wake(a);
        if (b.sleeping) wake(b);
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Runtime effects                                                     */
/* ------------------------------------------------------------------ */

function updateBullets(dt, now) {
  for (let i = bullets.length - 1; i >= 0; i--) {
    const bl = bullets[i];
    bl.life -= dt;
    if (bl.gravity) bl.vy += bl.gravity * dt;

    if (bl.smoke) {
      bl.trailAcc += dt * 58;
      let guard = 0;
      while (bl.trailAcc >= 1 && guard < 4) {
        bl.trailAcc -= 1;
        guard++;
        const sp = Math.hypot(bl.vx, bl.vy) || 1;
        addParticle({
          x: bl.x - (bl.vx / sp) * 12,
          y: bl.y - (bl.vy / sp) * 12,
          vx: rand(-28, 28),
          vy: rand(-32, 8),
          size: rand(3, 5.5),
          grow: 26,
          life: rand(0.28, 0.5),
          shape: 'smoke',
          color: pick(['#b3b3ac', '#8a8a84', '#d0d0c9']),
          alpha: 0.24,
          drag: 2,
        });
      }
    }

    const speed = Math.hypot(bl.vx, bl.vy) || 1;
    const steps = Math.max(1, Math.min(24, Math.ceil((speed * dt) / 6)));
    const sdt = dt / steps;
    let hit = false;

    for (let s = 0; s < steps && !hit; s++) {
      bl.x += bl.vx * sdt;
      bl.y += bl.vy * sdt;

      if (bl.x < 3 || bl.x > W - 3 || bl.y < 3) {
        onBulletImpact(bl, clamp(bl.x, 2, W - 2), clamp(bl.y, 2, floorY - 2), null);
        hit = true;
        break;
      }
      if (bl.y >= floorY - 1) {
        onBulletImpact(bl, clamp(bl.x, 2, W - 2), floorY - 2, null);
        hit = true;
        break;
      }

      for (const t of objects) {
        if (!t.alive || t.id === bl.ownerId) continue;
        const dx = t.x - bl.x;
        const dy = t.y - bl.y;
        const rad = t.r * 0.92 + 2;
        if (dx * dx + dy * dy <= rad * rad) {
          onBulletImpact(bl, bl.x, bl.y, t);
          hit = true;
          break;
        }
      }
    }

    if (hit) {
      bullets.splice(i, 1);
    } else if (bl.life <= 0) {
      if (bl.explosive) explode(bl.x, bl.y, { radius: bl.radius || 130, force: bl.force || 1000, damage: bl.damage || 2, skipId: bl.ownerId });
      bullets.splice(i, 1);
    }
  }
}

function updateWorldEffects(dt, now) {
  for (const b of objects) {
    if (!b.alive) continue;

    // Fire: the source keeps burning and sets nearby things alight.
    if (b.burningUntil > now) {
      b.flameAcc += dt * (b.fireSource ? 36 : 15);
      let guard = 0;
      while (b.flameAcc >= 1 && guard < 5) {
        b.flameAcc -= 1;
        guard++;
        const fs = b.type === 'fire' ? 1 : clamp(b.h / 108, 0.55, 1);
        addParticle({
          x: b.x + rand(-0.28, 0.28) * b.w,
          y: b.y + rand(-0.26, 0.16) * b.h,
          vx: rand(-28, 28),
          vy: rand(-175, -70),
          gravity: -130,
          drag: 1.1,
          size: rand(4, 9) * fs,
          color: pick(['#ffb347', '#ff8a2e', '#ffe08a', '#f06a2c']),
          life: rand(0.3, 0.62),
          shape: 'flame',
          alpha: 0.9,
          grow: -4,
        });
        if (Math.random() < 0.22) {
          addParticle({
            x: b.x + rand(-0.3, 0.3) * b.w,
            y: b.y + rand(-0.1, 0.12) * b.h,
            vx: rand(-28, 28),
            vy: rand(-140, -60),
            gravity: -90,
            drag: 0.8,
            size: rand(1.4, 3),
            color: '#ffd27a',
            life: rand(0.4, 0.8),
            shape: 'spark',
            alpha: 0.8,
          });
        }
      }

      if (b.fireSource && now >= b.nextBurnTick) {
        b.nextBurnTick = now + 540;
        const reach = b.r + 26;
        for (const t of [...objects]) {
          if (!t.alive || t === b) continue;
          const dx = t.x - b.x;
          const dy = t.y - b.y - 8;
          const dist = Math.hypot(dx, dy);
          const lim = reach + t.r;
          if (dist > lim) continue;
          const nx = dist > 0.01 ? dx / dist : rand(-1, 1);
          const ny = dist > 0.01 ? dy / dist : -1;
          const falloff = clamp(1 - dist / lim, 0.35, 1);
          wake(t);
          t.vx += (nx * 255 * falloff) / t.mass;
          t.vy -= (115 * falloff) / t.mass;
          t.omega += rand(-2.2, 2.2) * falloff;
          t.burningUntil = Math.max(t.burningUntil, now + 1350);
          t.rotor.classList.add('is-burning');
          damageBody(t, 1, { dirX: nx, dirY: ny, source: 'fire' });
        }
      }
    }

    if (b.rotor.classList.contains('is-burning') && b.burningUntil <= now) {
      b.rotor.classList.remove('is-burning');
    }

    // Cloud rain.
    if (b.rainingUntil > now) {
      b.rainAcc += dt * 52;
      let guard = 0;
      while (b.rainAcc >= 1 && guard < 6) {
        b.rainAcc -= 1;
        guard++;
        addParticle({
          x: b.x + rand(-0.42, 0.42) * b.w,
          y: b.y + b.h * 0.2,
          vx: rand(-42, -16),
          vy: rand(560, 770),
          gravity: 160,
          drag: 0,
          size: 1,
          color: '#a7c8de',
          life: 2.3,
          shape: 'rain',
          alpha: 0.75,
        });
      }
    }

    // Exhaust puffs for cars and tanks.
    if (b.exhaustUntil > now) {
      b.exhaustAcc += dt * 40;
      let guard = 0;
      while (b.exhaustAcc >= 1 && guard < 3) {
        b.exhaustAcc -= 1;
        guard++;
        addParticle({
          x: b.x - b.facing * b.w * 0.36 + rand(-4, 4),
          y: b.y + b.h * 0.16 + rand(-4, 4),
          vx: -b.facing * rand(25, 70) + rand(-15, 15),
          vy: rand(-34, -8),
          gravity: -26,
          drag: 1.8,
          size: rand(4, 7),
          grow: 22,
          life: rand(0.3, 0.55),
          shape: 'smoke',
          color: pick(['#b8b8b2', '#898984', '#d6d6d0']),
          alpha: 0.2,
        });
      }
    }

    // Foam wake behind a sailing boat.
    if (b.sailUntil > now) {
      b.foamAcc += dt * 34;
      let guard = 0;
      while (b.foamAcc >= 1 && guard < 4) {
        b.foamAcc -= 1;
        guard++;
        addParticle({
          x: b.x - b.sailDir * b.w * 0.34 + rand(-6, 6),
          y: floorY - rand(1, 7),
          vx: -b.sailDir * rand(45, 135),
          vy: rand(-85, -20),
          gravity: 190,
          drag: 1.4,
          size: rand(2, 5),
          color: pick(['#e8f1f5', '#c7dde8', '#ffffff']),
          life: rand(0.3, 0.55),
          shape: 'circle',
          alpha: 0.65,
        });
      }
    }

    // Twinkles for dolls and stars.
    if (b.sparkleUntil > now) {
      b.sparkleAcc += dt * 26;
      let guard = 0;
      while (b.sparkleAcc >= 1 && guard < 4) {
        b.sparkleAcc -= 1;
        guard++;
        const a = rand(0, Math.PI * 2);
        addParticle({
          x: b.x + Math.cos(a) * b.w * rand(0.28, 0.6),
          y: b.y + Math.sin(a) * b.h * rand(0.24, 0.55),
          vx: rand(-24, 24),
          vy: rand(-90, -25),
          gravity: 70,
          drag: 1.1,
          size: rand(3, 6),
          color: pick(['#ffe08a', '#ffffff', '#ffd0dc', '#8fd8d2']),
          life: rand(0.4, 0.8),
          shape: 'sparkle',
          alpha: 0.95,
        });
      }
    }
  }
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    if (p.drag) {
      const f = Math.exp(-p.drag * dt);
      p.vx *= f;
      p.vy *= f;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    if (p.grow) p.size = Math.max(0.5, p.size + p.grow * dt);

    if (p.floorAt !== null && p.y > p.floorAt && p.vy > 0) {
      p.y = p.floorAt;
      p.vy *= -0.34;
      p.vx *= 0.7;
      p.vr *= 0.6;
      if (Math.abs(p.vy) < 35) p.vy = 0;
    }

    if (p.shape === 'rain' && p.y >= floorY - 2) {
      for (let k = 0; k < 2; k++) {
        addParticle({
          x: p.x + rand(-3, 3),
          y: floorY - 2,
          vx: rand(-70, 70),
          vy: rand(-90, -35),
          gravity: 520,
          size: rand(1.2, 2.4),
          color: '#b6d2e3',
          life: rand(0.14, 0.24),
          alpha: 0.65,
          shape: 'circle',
        });
      }
      particles.splice(i, 1);
    }
  }
}

function updateRings(dt) {
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.life -= dt;
    if (r.life <= 0) {
      rings.splice(i, 1);
      continue;
    }
    const t = 1 - r.life / r.maxLife;
    r.r = r.r0 + (r.r1 - r.r0) * (1 - (1 - t) * (1 - t));
  }
}

function updateSlashes(dt) {
  for (let i = slashes.length - 1; i >= 0; i--) {
    slashes[i].life -= dt;
    if (slashes[i].life <= 0) slashes.splice(i, 1);
  }
}

/* ------------------------------------------------------------------ */
/* Drawing effects                                                     */
/* ------------------------------------------------------------------ */

function drawFX() {
  ctx.clearRect(0, 0, W, H);

  for (const r of rings) {
    const t = r.life / r.maxLife;
    ctx.globalAlpha = 1;
    ctx.strokeStyle = rgb(r.color, r.alpha * Math.pow(t, 0.8));
    ctx.lineWidth = Math.max(0.8, r.width * (0.45 + 0.55 * t));
    const radius = Math.max(0.5, r.r);
    ctx.beginPath();
    if (r.squash === 1) ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
    else ctx.ellipse(r.x, r.y, radius, Math.max(0.5, radius * r.squash), 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.lineCap = 'round';
  for (const p of particles) {
    const t = p.life / p.maxLife;
    const alpha = clamp(p.alpha * Math.min(1, t * 2.4), 0, 1);
    if (alpha <= 0.003) continue;
    ctx.globalAlpha = alpha;

    if (p.shape === 'circle' || p.shape === 'flame' || p.shape === 'smoke') {
      const radius = Math.max(0.3, p.size);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      if (p.shape === 'flame' && radius > 3) {
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillStyle = '#fff3c4';
        ctx.beginPath();
        ctx.arc(p.x, p.y + radius * 0.18, radius * 0.46, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.shape === 'spark') {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1, p.size);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 0.04, p.y - p.vy * 0.04);
      ctx.stroke();
    } else if (p.shape === 'rain') {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * 0.018, p.y - p.vy * 0.034);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else if (p.shape === 'sparkle') {
      const s = p.size;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p.x - s, p.y);
      ctx.lineTo(p.x + s, p.y);
      ctx.moveTo(p.x, p.y - s);
      ctx.lineTo(p.x, p.y + s);
      ctx.moveTo(p.x - s * 0.45, p.y - s * 0.45);
      ctx.lineTo(p.x + s * 0.45, p.y + s * 0.45);
      ctx.moveTo(p.x + s * 0.45, p.y - s * 0.45);
      ctx.lineTo(p.x - s * 0.45, p.y + s * 0.45);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, s * 0.24), 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'rect') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.36, p.size, p.size * 0.72);
      ctx.restore();
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Sword and knife arcs.
  for (const s of slashes) {
    const t = s.life / s.maxLife;
    const k = 1 - t;
    const pad = 0.22 * k;
    const radius = s.r + s.width * 0.22 * k;
    ctx.globalAlpha = clamp(t * 1.25, 0, 1);
    ctx.lineCap = 'round';
    ctx.strokeStyle = rgb(s.color, 0.22 * t);
    ctx.lineWidth = s.width * (0.5 + 0.9 * t);
    ctx.beginPath();
    ctx.arc(s.x, s.y, radius, s.a0 + pad, s.a1 - pad);
    ctx.stroke();
    ctx.strokeStyle = rgb([255, 255, 255], 0.92 * t);
    ctx.lineWidth = Math.max(1.2, s.width * 0.26 * t);
    ctx.beginPath();
    ctx.arc(s.x, s.y, radius, s.a0 + pad, s.a1 - pad);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Bullets, shells and rockets.
  for (const bl of bullets) {
    const trail = bl.size > 1.4 ? 0.02 : 0.03;
    ctx.globalAlpha = 1;
    ctx.strokeStyle = bl.color;
    ctx.lineWidth = Math.max(2, 2.4 * bl.size);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bl.x - bl.vx * trail, bl.y - bl.vy * trail);
    ctx.lineTo(bl.x, bl.y);
    ctx.stroke();
    ctx.fillStyle = '#fff8e4';
    ctx.beginPath();
    ctx.arc(bl.x, bl.y, 1.6 * bl.size, 0, Math.PI * 2);
    ctx.fill();
    if (bl.explosive) {
      ctx.fillStyle = bl.color;
      ctx.beginPath();
      ctx.arc(bl.x, bl.y, 3.1 * bl.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (flash > 0.001) {
    ctx.globalAlpha = 1;
    ctx.fillStyle = `rgba(255, 190, 120, ${(flash * 0.2).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.globalAlpha = 1;
}

/* ------------------------------------------------------------------ */
/* Main loop                                                           */
/* ------------------------------------------------------------------ */

function frame(now) {
  const dt = clamp((now - lastFrame) / 1000, 0, 0.05);
  lastFrame = now;

  accumulator += dt;
  let steps = 0;
  while (accumulator >= STEP && steps < 6) {
    stepPhysics(STEP, now);
    resolveCollisions();
    settleBodies();
    accumulator -= STEP;
    steps++;
  }
  if (steps === 6) accumulator = 0;

  updateBullets(dt, now);
  updateWorldEffects(dt, now);
  updateParticles(dt);
  updateRings(dt);
  updateSlashes(dt);
  flash = Math.max(0, flash - dt * 2.8);

  renderAllObjects();
  drawFX();
  window.requestAnimationFrame(frame);
}

/* ------------------------------------------------------------------ */
/* Pointer, keyboard and input handling                                */
/* ------------------------------------------------------------------ */

function objectFromEvent(e) {
  const el = e.target?.closest?.('.object');
  if (!el) return null;
  const id = Number(el.dataset.id);
  return objects.find((b) => b.id === id && b.alive) || null;
}

function bringToFront(b) {
  b.z = ++zTop;
  b.element.style.zIndex = String(10 + b.z);
}

function cancelDrag() {
  const b = drag.body;
  if (b) {
    b.dragging = false;
    b.element.classList.remove('dragging');
    wake(b);
  }
  drag.body = null;
  drag.pointerId = null;
  drag.moved = false;
  drag.samples = [];
}

function onPointerDown(e) {
  if (drag.body) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const b = objectFromEvent(e);
  if (!b) return;

  e.preventDefault();
  drag.body = b;
  drag.pointerId = e.pointerId;
  drag.offX = e.clientX - b.x;
  drag.offY = e.clientY - b.y;
  drag.startX = e.clientX;
  drag.startY = e.clientY;
  drag.moved = false;
  drag.samples = [{ x: b.x, y: b.y, t: performance.now() }];

  b.dragging = true;
  wake(b);
  b.vx = 0;
  b.vy = 0;
  b.omega = 0;
  b.element.classList.add('dragging');
  bringToFront(b);
  try { worldEl.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
}

function onPointerMove(e) {
  if (!drag.body || e.pointerId !== drag.pointerId) return;
  const dx = e.clientX - drag.startX;
  const dy = e.clientY - drag.startY;
  if (!drag.moved && Math.hypot(dx, dy) > 5) drag.moved = true;
  if (!drag.moved) return;

  const b = drag.body;
  const { ex, ey } = extentsOf(b);
  const nx = clamp(e.clientX - drag.offX, ex + 2, Math.max(ex + 2, W - ex - 2));
  const ny = clamp(e.clientY - drag.offY, ey + 2, Math.max(ey + 2, floorY - ey - 1));
  b.x = nx;
  b.y = ny;
  drag.samples.push({ x: b.x, y: b.y, t: performance.now() });
  if (drag.samples.length > 8) drag.samples.shift();
}

function onPointerUp(e) {
  if (!drag.body || e.pointerId !== drag.pointerId) return;
  const b = drag.body;
  const moved = drag.moved;
  const samples = drag.samples;
  drag.body = null;
  drag.pointerId = null;
  drag.moved = false;
  drag.samples = [];

  b.dragging = false;
  b.element.classList.remove('dragging');
  try { worldEl.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }

  if (moved) {
    const now = performance.now();
    const last = samples[samples.length - 1];
    let first = last;
    for (let i = samples.length - 2; i >= 0; i--) {
      first = samples[i];
      if (last.t - first.t >= 90) break;
    }
    const dt = Math.max(0.016, (last.t - first.t) / 1000);
    let vx = (last.x - first.x) / dt;
    let vy = (last.y - first.y) / dt;
    if (now - last.t > 80) {
      vx = 0;
      vy = 0;
    }
    const speed = Math.hypot(vx, vy);
    if (speed > 1900) {
      vx = (vx / speed) * 1900;
      vy = (vy / speed) * 1900;
    }
    b.vx = vx;
    b.vy = vy;
    b.omega = clamp(vx * 0.004 + rand(-1.2, 1.2), -9, 9);
    b.lastThrowAt = now;
    wake(b);
  } else {
    triggerAction(b);
  }
}

function onPointerCancel(e) {
  if (!drag.body || e.pointerId !== drag.pointerId) return;
  cancelDrag();
}

worldEl.addEventListener('pointerdown', onPointerDown);
worldEl.addEventListener('pointermove', onPointerMove);
worldEl.addEventListener('pointerup', onPointerUp);
worldEl.addEventListener('pointercancel', onPointerCancel);
worldEl.addEventListener('lostpointercapture', (e) => {
  if (drag.body && e.pointerId === drag.pointerId) cancelDrag();
});

worldEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const b = objectFromEvent(e);
    if (!b) return;
    e.preventDefault();
    triggerAction(b);
  } else if (e.key === 'Escape') {
    const el = e.target?.closest?.('.object');
    if (el) {
      el.blur();
      input.focus({ preventScroll: true });
    }
  }
});

function spawnFromInput() {
  const raw = input.value;
  const label = cleanLabel(raw);
  if (!label) {
    input.value = '';
    return;
  }
  const type = identify(raw);
  const b = spawnObject(type, label);
  input.value = '';
  if (!b) input.blur();
}

composer.addEventListener('submit', (e) => {
  e.preventDefault();
  spawnFromInput();
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (input.value) input.value = '';
    else input.blur();
  }
});

function clearAll() {
  cancelDrag();
  for (const b of [...objects]) {
    b.alive = false;
    for (const id of b.timers.values()) window.clearTimeout(id);
    b.timers.clear();
    b.element.remove();
  }
  objects = [];
  bullets = [];
  particles = [];
  rings = [];
  slashes = [];
  flash = 0;
  moonUntil = 0;
  accumulator = 0;
  lastFrame = performance.now();
  input.value = '';
  syncEmptyState();
  renderAllObjects();
  drawFX();
  input.focus({ preventScroll: true });
}

clearBtn.addEventListener('click', clearAll);

/* ------------------------------------------------------------------ */
/* Window size and startup                                             */
/* ------------------------------------------------------------------ */

function handleResize() {
  cancelDrag();
  W = Math.max(1, window.innerWidth);
  H = Math.max(1, window.innerHeight);
  SCALE = computeScale();
  resizeCanvas();

  if (hasObjects()) {
    floorY = H - (W <= 520 ? 112 : 124);
    for (const b of objects) {
      if (!b.alive) continue;
      wake(b);
      const { ex, ey } = extentsOf(b);
      b.x = clamp(b.x, ex + WALL, Math.max(ex + WALL, W - WALL - ex));
      b.y = clamp(b.y, ey + WALL, Math.max(ey + WALL, floorY - ey));
    }
    if (moonUntil > 0) moonUntil = performance.now() + 2500;
  } else {
    floorY = H - 20;
  }
  renderAllObjects();
}

window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', () => window.setTimeout(handleResize, 120));

SCALE = computeScale();
resizeCanvas();
computeFloor();
syncEmptyState();
lastFrame = performance.now();
window.requestAnimationFrame(frame);

input.focus({ preventScroll: true });
window.setTimeout(() => {
  if (document.activeElement === document.body) input.focus({ preventScroll: true });
}, 80);

// Small read-only state hook used by the browser checks. It is not part of the UI.
window.__typeWorld = {
  identify,
  spawn(word, opts = null) {
    const label = cleanLabel(word);
    const type = identify(word);
    const b = spawnObject(type, label, opts || {});
    return b ? { id: b.id, type: b.type, label: b.label } : null;
  },
  use(id) {
    const b = objects.find((x) => x.id === Number(id) && x.alive);
    if (!b) return false;
    triggerAction(b);
    return true;
  },
  clear: clearAll,
  state() {
    return {
      objects: objects.filter((b) => b.alive).map((b) => ({
        id: b.id,
        type: b.type,
        label: b.label,
        x: +b.x.toFixed(1),
        y: +b.y.toFixed(1),
        w: +b.w.toFixed(1),
        h: +b.h.toFixed(1),
        r: +b.r.toFixed(1),
        vx: +b.vx.toFixed(1),
        vy: +b.vy.toFixed(1),
        omega: +b.omega.toFixed(2),
        angle: +b.angle.toFixed(3),
        uses: b.uses,
        hp: b.hp,
        sleeping: b.sleeping,
        bites: b.bites,
        face: b.face,
        open: b.open,
        fuseArmed: b.fuseArmed,
        facing: b.facing,
        lastUseAt: b.lastUseAt,
        burningUntil: b.burningUntil,
        rainingUntil: b.rainingUntil,
        hoverUntil: b.hoverUntil,
        driveUntil: b.driveUntil,
        sailUntil: b.sailUntil,
        walkUntil: b.walkUntil,
        sparkleUntil: b.sparkleUntil,
      })),
      moonUntil,
      bullets: bullets.length,
      particles: particles.length,
      rings: rings.length,
      flash,
      floorY,
      W,
      H,
      scale: SCALE,
      empty: document.body.dataset.hasObjects === 'false',
    };
  },
};
