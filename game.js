import { audio } from './audio.js';

// ============================================================================
// CONSTANTS & CHARACTER ROSTER (exact match to reference P1-P6 layout)
// ============================================================================
const VIEW_W = 1344;
const VIEW_H = 756;
const STAGE_W = 1008;
const STAGE_H = 756;

// Measured directly from stage_empty_bg.jpg (1344x756)
const CAGE = {
  innerLeft: 225,
  innerRight: 776,
  topBeamY: 242,
  botBeamY: 624,
  barXs: [278, 349, 420, 491, 562, 633, 704],
  padlockX: 776,
  padlockY: 454,
  // 2.5D Walkable floor trapezoid inside the iron cage
  floorBackY: 540,
  floorFrontY: 616,
  backMinX: 312,
  backMaxX: 692,
  frontMinX: 266,
  frontMaxX: 738,
};

const ANIM_FRAME_KEYS = [
  'walk0', 'walk1', 'walk2', 'walk3',
  'idle_alt', 'talk', 'escape1', 'escape2',
  'rps', 'hurt_walk0', 'hurt_walk1', 'ko',
];

const ROSTER = [
  {
    id: 0,
    tag: 'P1',
    color: '#5ecbff',
    skin: '#f2c1a0',
    startX: 306,
    startY: 610,
    baseH: 258,
    normalSrc: './assets/p1_normal.png',
    injuredSrc: './assets/p1_injured.png',
    portraitSrc: './assets/p1_portrait.png',
    portraitInjuredSrc: './assets/p1_portrait_injured.png',
  },
  {
    id: 1,
    tag: 'P2',
    color: '#ff5d6c',
    skin: '#e8b38f',
    startX: 386,
    startY: 552,
    baseH: 268,
    normalSrc: './assets/p2_normal.png',
    injuredSrc: './assets/p2_injured.png',
    portraitSrc: './assets/p2_portrait.png',
    portraitInjuredSrc: './assets/p2_portrait_injured.png',
  },
  {
    id: 2,
    tag: 'P3',
    color: '#ffd94a',
    skin: '#e2a87b',
    startX: 448,
    startY: 608,
    baseH: 264,
    normalSrc: './assets/p3_normal.png',
    injuredSrc: './assets/p3_injured.png',
    portraitSrc: './assets/p3_portrait.png',
    portraitInjuredSrc: './assets/p3_portrait_injured.png',
  },
  {
    id: 3,
    tag: 'P4',
    color: '#4de37e',
    skin: '#f0bfa0',
    startX: 554,
    startY: 606,
    baseH: 254,
    normalSrc: './assets/p4_normal.png',
    injuredSrc: './assets/p4_injured.png',
    portraitSrc: './assets/p4_portrait.png',
    portraitInjuredSrc: './assets/p4_portrait_injured.png',
  },
  {
    id: 4,
    tag: 'P5',
    color: '#b87cff',
    skin: '#ebb591',
    startX: 606,
    startY: 550,
    baseH: 270,
    normalSrc: './assets/p5_normal.png',
    injuredSrc: './assets/p5_injured.png',
    portraitSrc: './assets/p5_portrait.png',
    portraitInjuredSrc: './assets/p5_portrait_injured.png',
  },
  {
    id: 5,
    tag: 'P6',
    color: '#4de8ff',
    skin: '#e3ad87',
    startX: 682,
    startY: 610,
    baseH: 266,
    normalSrc: './assets/p6_normal.png',
    injuredSrc: './assets/p6_injured.png',
    portraitSrc: './assets/p6_portrait.png',
    portraitInjuredSrc: './assets/p6_portrait_injured.png',
  },
];

// Dialogue banks (Vietnamese witty retro arcade banter)
const TALK_SCRIPTS = [
  ['Ai có kế hoạch chưa?', 'Cưa song sắt thử xem!'],
  ['Trưa nay ăn gì nhỉ?', 'Thoát ra trước đã!'],
  ['Ổ khóa cứng quá trời...', 'Dùng kẹp tóc cạy coi!'],
  ['Orion đang ở đâu rồi?', 'Chắc sắp tới cứu đó!'],
  ['Coi chừng lính canh!', 'Suỵt... nói nhỏ thôi!'],
  ['Ở đây hơi chật ghê...', 'Đi vòng vòng cho đỡ mỏi!'],
  ['Ai cầm chìa khóa vậy?', 'Hỏi ông gác cổng ấy!'],
  ['Bẻ song sắt nổi không?', 'Qua kia lắc mạnh lên!'],
];

const INJURED_TALK_SCRIPTS = [
  ['Á đau quá ông ơi...', 'Ráng chịu chút đi!'],
  ['Ai cứ bấm mặt tụi mình!', 'Chạy trốn thôi má ơi!'],
  ['Bầm hết mặt rồi nè...', 'Cố cầm cự nha bro!'],
];

const ESCAPE_LINES = {
  rattle: ['Mở raaa!', 'Hự... cứng quá!', 'Lắc mạnh lên!', 'Sắp bung rồi!'],
  saw: ['Két... két...', 'Cưa nhanh nào!', 'Sắp đứt rồi!'],
  lockpick: ['Cạch... cạch...', 'Sắp mở khóa rồi!', 'Chút nữa thôi!'],
};

const HURT_LINES = [
  'Á! Ai đánh tui?!',
  'Đau quá trời ơi!',
  'Ê đừng bấm nữa!',
  'Ối! Nhẹ tay thôi!',
  'Bị trừ máu rồi!',
];

const CRITICAL_LINES = [
  'Còn 1 máu thôi...',
  'Choáng quá trời...',
  'Sắp xỉu rồi...',
  'Cứu tui với...',
];

const KO_LINES = ['K.O...', 'Xỉu ngang...', 'Đầu hàng...'];

const RPS_MOVES = ['rock', 'paper', 'scissors'];
const RPS_LABELS = { rock: 'BÚA', paper: 'BAO', scissors: 'KÉO' };

// ============================================================================
// FLOOR GEOMETRY HELPERS (2.5D TRAPEZOID CAGE INTERIOR)
// ============================================================================
function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function getFloorXBounds(y) {
  const t = clamp((y - CAGE.floorBackY) / (CAGE.floorFrontY - CAGE.floorBackY), 0, 1);
  return {
    minX: lerp(CAGE.backMinX, CAGE.frontMinX, t),
    maxX: lerp(CAGE.backMaxX, CAGE.frontMaxX, t),
  };
}

function clampToCageFloor(x, y) {
  const cy = clamp(y, CAGE.floorBackY, CAGE.floorFrontY);
  const { minX, maxX } = getFloorXBounds(cy);
  const cx = clamp(x, minX, maxX);
  return { x: cx, y: cy };
}

function getDepthScale(y) {
  const t = clamp((y - CAGE.floorBackY) / (CAGE.floorFrontY - CAGE.floorBackY), 0, 1);
  return lerp(0.92, 1.03, t);
}

// ============================================================================
// GLOBAL STATE & ASSETS
// ============================================================================
const state = {
  screen: 'menu', // 'menu' | 'chapters' | 'chapter1'
  time: 0,
  hoveredCharId: -1,
  screenShake: 0,
  padlockSwing: 0,
  padlockVel: 0,
  wipe: { active: false, progress: 0, phase: 'in', onMid: null },
  bars: CAGE.barXs.map((x) => ({ x, shake: 0, phase: 0 })),
  chars: [],
  menuWalkers: [],
  stageParticles: [],
  floatingTexts: [],
  steamPuffs: [],
  waterDrops: [],
  fxParticles: [],
  menuStars: [],
  menuFireflies: [],
  rpsCooldown: 1.2,
  talkCooldown: 2.0,
  escapeCooldown: 0.4,
};

const assets = {
  menuBg: null,
  stageBg: null,
  sprites: {}, // sprites[id] = { normal, injured, walk0..ko }
  meta: {},    // meta[id][frameKey] = { w, h, anchorX, hRatio }
};

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadAllAssets() {
  const [menuBg, stageBg, metaResp] = await Promise.all([
    loadImage('./assets/menu_bg.jpg'),
    loadImage('./assets/stage_empty_bg.jpg'),
    fetch('./assets/anims/meta.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
  ]);
  assets.menuBg = menuBg;
  assets.stageBg = stageBg;
  assets.meta = metaResp || {};

  await Promise.all(
    ROSTER.map(async (r) => {
      const pack = {};
      const entries = [
        ['normal', r.normalSrc],
        ['injured', r.injuredSrc],
        ...ANIM_FRAME_KEYS.map((k) => [k, `./assets/anims/p${r.id + 1}/${k}.png`]),
      ];
      await Promise.all(
        entries.map(async ([k, src]) => {
          pack[k] = await loadImage(src);
        })
      );
      assets.sprites[r.id] = pack;
    })
  );
}

// ============================================================================
// VIEWPORT SCALING
// ============================================================================
const viewportEl = document.getElementById('game-viewport');
function fitViewport() {
  const pad = 16;
  const scale = Math.min(
    (window.innerWidth - pad) / VIEW_W,
    (window.innerHeight - pad) / VIEW_H
  );
  viewportEl.style.transform = `scale(${Math.max(0.25, scale)})`;
}
window.addEventListener('resize', fitViewport);
fitViewport();

function getElementViewportCenter(el) {
  const vRect = viewportEl.getBoundingClientRect();
  const eRect = el.getBoundingClientRect();
  const scaleX = VIEW_W / vRect.width;
  const scaleY = VIEW_H / vRect.height;
  return {
    x: (eRect.left + eRect.width / 2 - vRect.left) * scaleX,
    y: (eRect.top + eRect.height / 2 - vRect.top) * scaleY,
  };
}

// ============================================================================
// GLOBAL UI PARTICLE BURSTS & SCREEN TRANSITIONS (FX CANVAS)
// ============================================================================
const fxCanvas = document.getElementById('fx-canvas');
const fxCtx = fxCanvas.getContext('2d');
fxCtx.imageSmoothingEnabled = false;

function spawnUiBurst(x, y, colors = ['#fff59d', '#ffb72b', '#ff477e', '#2cf6ff'], count = 26) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const spd = 120 + Math.random() * 280;
    state.fxParticles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 45,
      size: 5 + Math.floor(Math.random() * 6),
      color: colors[i % colors.length],
      life: 0.42 + Math.random() * 0.28,
      maxLife: 0.7,
      gravity: 480,
    });
  }
}

function triggerButtonFX(el, colors) {
  el.classList.remove('btn-pressed');
  void el.offsetWidth;
  el.classList.add('btn-pressed');
  setTimeout(() => el.classList.remove('btn-pressed'), 140);
  const pos = getElementViewportCenter(el);
  spawnUiBurst(pos.x, pos.y, colors);
}

function switchScreenWithWipe(targetScreen, onReady = null) {
  if (state.wipe.active) return;
  state.wipe.active = true;
  state.wipe.phase = 'in';
  state.wipe.progress = 0;
  state.wipe.onMid = () => {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('screen-active'));
    document.getElementById(`screen-${targetScreen}`).classList.add('screen-active');
    state.screen = targetScreen;
    if (onReady) onReady();
  };
}

function updateAndDrawFx(dt) {
  fxCtx.clearRect(0, 0, VIEW_W, VIEW_H);

  for (let i = state.fxParticles.length - 1; i >= 0; i--) {
    const p = state.fxParticles[i];
    p.life -= dt;
    if (p.life <= 0) {
      state.fxParticles.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const alpha = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.6)));
    fxCtx.globalAlpha = alpha;
    fxCtx.fillStyle = '#090612';
    fxCtx.fillRect(Math.round(p.x - 1), Math.round(p.y - 1), p.size + 2, p.size + 2);
    fxCtx.fillStyle = p.color;
    fxCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  fxCtx.globalAlpha = 1;

  if (state.wipe.active) {
    const speed = 3.8;
    state.wipe.progress += dt * speed;
    const strips = 12;
    const stripH = Math.ceil(VIEW_H / strips);

    if (state.wipe.phase === 'in') {
      const t = Math.min(1, state.wipe.progress);
      for (let i = 0; i < strips; i++) {
        const localT = Math.max(0, Math.min(1, t * 1.35 - (i % 4) * 0.09));
        const w = Math.ceil(VIEW_W * localT);
        const fromLeft = i % 2 === 0;
        fxCtx.fillStyle = '#090714';
        fxCtx.fillRect(fromLeft ? 0 : VIEW_W - w, i * stripH, w, stripH + 1);
        if (w > 8 && w < VIEW_W) {
          fxCtx.fillStyle = i % 2 === 0 ? '#ffd54f' : '#2cf6ff';
          fxCtx.fillRect(fromLeft ? w - 8 : VIEW_W - w, i * stripH, 8, stripH + 1);
        }
      }
      if (state.wipe.progress >= 1.05) {
        if (state.wipe.onMid) state.wipe.onMid();
        state.wipe.phase = 'out';
        state.wipe.progress = 0;
      }
    } else {
      const t = Math.min(1, state.wipe.progress);
      for (let i = 0; i < strips; i++) {
        const localT = Math.max(0, Math.min(1, 1 - (t * 1.35 - (i % 4) * 0.09)));
        const w = Math.ceil(VIEW_W * localT);
        const fromRight = i % 2 === 0;
        fxCtx.fillStyle = '#090714';
        fxCtx.fillRect(fromRight ? VIEW_W - w : 0, i * stripH, w, stripH + 1);
      }
      if (state.wipe.progress >= 1.05) {
        state.wipe.active = false;
      }
    }
  }
}

// ============================================================================
// MAIN MENU & CHAPTER SELECT AMBIENT CANVAS RENDERING
// ============================================================================
const menuCanvas = document.getElementById('menu-canvas');
const menuCtx = menuCanvas.getContext('2d');
menuCtx.imageSmoothingEnabled = false;

const chaptersCanvas = document.getElementById('chapters-canvas');
const chaptersCtx = chaptersCanvas.getContext('2d');
chaptersCtx.imageSmoothingEnabled = false;

function initMenuAmbience() {
  state.menuStars = [];
  for (let i = 0; i < 42; i++) {
    state.menuStars.push({
      x: 220 + Math.random() * 900,
      y: 20 + Math.random() * 260,
      phase: Math.random() * Math.PI * 2,
      speed: 2 + Math.random() * 3.5,
      size: Math.random() < 0.28 ? 4 : 2,
    });
  }
  state.menuFireflies = [];
  for (let i = 0; i < 20; i++) {
    state.menuFireflies.push({
      x: Math.random() * VIEW_W,
      y: 120 + Math.random() * 540,
      vx: -14 + Math.random() * 28,
      vy: -12 - Math.random() * 18,
      color: i % 2 === 0 ? '#2cf6ff' : '#ffde59',
      phase: Math.random() * Math.PI * 2,
    });
  }

  // Animated walking rooftop heroes on left & right wings (clear of center Start button!)
  const zones = [
    { minX: 165, maxX: 430, x: 215, y: 696 },
    { minX: 165, maxX: 430, x: 305, y: 706 },
    { minX: 165, maxX: 430, x: 392, y: 698 },
    { minX: 915, maxX: 1180, x: 950, y: 698 },
    { minX: 915, maxX: 1180, x: 1038, y: 706 },
    { minX: 915, maxX: 1180, x: 1126, y: 696 },
  ];
  state.menuWalkers = ROSTER.map((r, i) => ({
    id: r.id,
    ...zones[i],
    targetX: zones[i].x,
    facing: i < 3 ? 1 : -1,
    walking: i % 2 === 0,
    timer: 0.6 + i * 0.4,
    animT: i * 0.5,
  }));
}

function drawSpriteFrame(ctx, charId, frameKey, footX, footY, targetH, facing = 1, extraScaleX = 1, extraScaleY = 1) {
  const pack = assets.sprites[charId];
  const img = pack?.[frameKey] || pack?.normal;
  if (!img) return { drawW: 80, drawH: targetH };

  const meta = assets.meta?.[charId]?.[frameKey];
  const anchorX = meta ? meta.anchorX : 0.5;
  let hRatio = meta ? meta.hRatio : 1.0;
  // Keep standing/walking frames super consistent while letting K.O. & bent-knee crouches show real height change
  if (frameKey !== 'ko' && frameKey !== 'escape2') {
    hRatio = clamp(hRatio, 0.94, 1.04);
  } else if (frameKey === 'ko') {
    hRatio = clamp(hRatio, 0.72, 0.84);
  }

  const drawH = Math.round(targetH * hRatio);
  const drawW = Math.round((img.width / img.height) * drawH);

  ctx.save();
  ctx.translate(Math.round(footX), Math.round(footY));
  ctx.scale(facing * extraScaleX, extraScaleY);
  ctx.drawImage(img, Math.round(-drawW * anchorX), -drawH, drawW, drawH);
  ctx.restore();

  return { drawW, drawH };
}

function drawMenuScene(dt) {
  menuCtx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (assets.menuBg) {
    menuCtx.drawImage(assets.menuBg, 0, 0, VIEW_W, VIEW_H);
  } else {
    menuCtx.fillStyle = '#140f26';
    menuCtx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  const grad = menuCtx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, 'rgba(9, 6, 22, 0.45)');
  grad.addColorStop(0.55, 'rgba(12, 8, 28, 0.16)');
  grad.addColorStop(1, 'rgba(8, 5, 16, 0.48)');
  menuCtx.fillStyle = grad;
  menuCtx.fillRect(0, 0, VIEW_W, VIEW_H);

  // Twinkling pixel stars
  for (const s of state.menuStars) {
    const a = 0.25 + 0.75 * Math.abs(Math.sin(state.time * s.speed + s.phase));
    menuCtx.fillStyle = `rgba(255, 250, 210, ${a.toFixed(2)})`;
    menuCtx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
  }

  // Spinning AC fan shadow blades on right brick wall
  menuCtx.save();
  menuCtx.translate(1268, 318);
  menuCtx.rotate(state.time * 5.2);
  menuCtx.fillStyle = 'rgba(20, 18, 32, 0.55)';
  for (let b = 0; b < 4; b++) {
    menuCtx.rotate(Math.PI / 2);
    menuCtx.fillRect(-5, 4, 10, 34);
  }
  menuCtx.restore();

  // Animated rooftop heroes walking & posing on left and right sides!
  for (const w of state.menuWalkers) {
    w.animT += dt;
    w.timer -= dt;
    if (w.walking) {
      const dx = w.targetX - w.x;
      if (Math.abs(dx) < 6 || w.timer <= 0) {
        w.walking = false;
        w.timer = 1.4 + Math.random() * 1.8;
      } else {
        const dir = Math.sign(dx);
        w.facing = dir;
        w.x += dir * 68 * dt;
      }
    } else if (w.timer <= 0) {
      w.walking = true;
      w.targetX = w.minX + Math.random() * (w.maxX - w.minX);
      w.timer = 3.2;
    }
  }

  const sortedWalkers = [...state.menuWalkers].sort((a, b) => a.y - b.y);
  for (const w of sortedWalkers) {
    let frameKey = 'normal';
    if (w.walking) {
      const idx = Math.floor(w.animT * 8) % 4;
      frameKey = `walk${idx}`;
    } else {
      frameKey = Math.floor(w.animT * 1.6) % 2 === 0 ? 'idle_alt' : 'normal';
    }
    menuCtx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    menuCtx.beginPath();
    menuCtx.ellipse(w.x, w.y - 2, 26, 7, 0, 0, Math.PI * 2);
    menuCtx.fill();
    drawSpriteFrame(menuCtx, w.id, frameKey, w.x, w.y, 128, w.facing);
  }

  // Floating neon sparks / fireflies
  for (const f of state.menuFireflies) {
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    if (f.y < 60) {
      f.y = 700;
      f.x = 120 + Math.random() * 1100;
    }
    if (f.x < 0) f.x = VIEW_W;
    if (f.x > VIEW_W) f.x = 0;
    const a = 0.3 + 0.65 * Math.abs(Math.sin(state.time * 3 + f.phase));
    menuCtx.globalAlpha = a;
    menuCtx.fillStyle = f.color;
    menuCtx.fillRect(Math.round(f.x), Math.round(f.y), 4, 4);
  }
  menuCtx.globalAlpha = 1;
}

function drawChaptersScene(dt) {
  chaptersCtx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (assets.menuBg) {
    chaptersCtx.drawImage(assets.menuBg, 0, 0, VIEW_W, VIEW_H);
  }
  chaptersCtx.fillStyle = 'rgba(10, 7, 22, 0.72)';
  chaptersCtx.fillRect(0, 0, VIEW_W, VIEW_H);

  for (const f of state.menuFireflies) {
    f.y -= 10 * dt;
    if (f.y < 0) f.y = VIEW_H;
    chaptersCtx.fillStyle = f.color;
    chaptersCtx.globalAlpha = 0.45;
    chaptersCtx.fillRect(Math.round(f.x), Math.round(f.y), 4, 4);
  }
  chaptersCtx.globalAlpha = 1;
}

// ============================================================================
// CHAPTER 1 — FULL ANIMATED 2.5D PRISONER AI & INTERACTIVE STAGE
// ============================================================================
const stageCanvas = document.getElementById('stage-canvas');
const stageCtx = stageCanvas.getContext('2d');
stageCtx.imageSmoothingEnabled = false;

function resetChapter1State() {
  state.screenShake = 0;
  state.padlockSwing = 0;
  state.padlockVel = 0;
  state.stageParticles = [];
  state.floatingTexts = [];
  state.steamPuffs = [];
  state.waterDrops = [];
  state.bars.forEach((b) => {
    b.shake = 0;
    b.phase = 0;
  });

  state.chars = ROSTER.map((r, idx) => ({
    ...r,
    hp: 3,
    maxHp: 3,
    x: r.startX,
    y: r.startY,
    targetX: r.startX,
    targetY: r.startY,
    vx: 0,
    vy: 0,
    facing: idx < 3 ? 1 : -1,
    // Actions:
    // 'walk_roam' | 'idle_pose' | 'walk_to_escape' | 'escape_rattle' | 'escape_saw' | 'escape_lockpick'
    // 'walk_to_talk' | 'talk' | 'walk_to_rps' | 'rps' | 'hit' | 'ko'
    action: 'idle_pose',
    pendingEscapeType: 'rattle',
    actionTimer: 0.3 + idx * 0.25,
    animTime: idx * 0.45,
    hitFlash: 0,
    hitShake: 0,
    knockVx: 0,
    partnerId: -1,
    activeBar: clamp(idx, 0, CAGE.barXs.length - 1),
    arrivedAtMeet: false,
    bubble: null,
    rps: null,
    talkRole: 0,
    talkStep: 0,
    talkLines: null,
    sweatTimer: 0.8 + Math.random() * 1.4,
    dustTimer: 0.2,
  }));

  // Immediately kick off lively movement + actions so the cage is buzzing right away!
  assignRoamTarget(state.chars[1]); // P2 starts walking across the cage right away
  assignRoamTarget(state.chars[4]); // P5 starts pacing around the cage
  assignEscapeMission(state.chars[5], 'lockpick'); // P6 walks over to pick the padlock!

  state.rpsCooldown = 0.6;
  state.talkCooldown = 2.6;
  state.escapeCooldown = 1.6;

  buildHudDom();
  updateTeamKoBanner();
  setActivityPill('CHAPTER 1 • 6 TÙ NHÂN ĐANG ĐI LẠI & TÌM CÁCH THOÁT!');
}

function setActivityPill(text) {
  const el = document.getElementById('stage-activity-text');
  if (el) el.textContent = text;
}

function heartSvg(filled) {
  if (filled) {
    return `<svg viewBox="0 0 13 12" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1V0z" fill="#16070d"/>
      <path d="M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1V1z" fill="#e6223c"/>
      <path d="M2 2h2v1H2V2zm0 1h1v2H2V3z" fill="#ff94a8"/>
      <path d="M9 6h2v1H9V6zm-1 1h2v1H8V7zm-1 1h2v1H7V8zm-1 1h1v1H6V9z" fill="#a80f27"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 13 12" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1V0z" fill="#3a2f3d"/>
    <path d="M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1V1z" fill="#17121c"/>
  </svg>`;
}

function buildHudDom() {
  const list = document.getElementById('prisoner-list');
  list.innerHTML = '';

  state.chars.forEach((ch) => {
    const row = document.createElement('div');
    row.className = 'prisoner-row';
    row.id = `hud-row-${ch.id}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'portrait-btn';
    btn.id = `hud-portrait-${ch.id}`;
    btn.title = `Ấn vào mặt ${ch.tag} để trừ 1 máu!`;
    btn.innerHTML = `
      <img id="hud-img-${ch.id}" src="${ch.portraitSrc}" alt="${ch.tag}" />
      <div class="portrait-hit-cue">💥 -1</div>
      <div class="portrait-flash"></div>
      <div class="portrait-ko-stamp">K.O.</div>
    `;

    btn.addEventListener('mouseenter', () => {
      state.hoveredCharId = ch.id;
      audio.playHover();
    });
    btn.addEventListener('mouseleave', () => {
      if (state.hoveredCharId === ch.id) state.hoveredCharId = -1;
    });
    btn.addEventListener('click', () => {
      damagePrisoner(ch.id, btn);
    });

    const meta = document.createElement('div');
    meta.className = 'prisoner-meta';
    meta.innerHTML = `
      <div class="prisoner-top-line">
        <span class="prisoner-tag" style="color:${ch.color}">${ch.tag}</span>
        <span class="prisoner-state-text" id="hud-state-${ch.id}">KHỎE</span>
      </div>
      <div class="hearts-line" id="hud-hearts-${ch.id}"></div>
    `;

    row.appendChild(btn);
    row.appendChild(meta);
    list.appendChild(row);
    refreshHudRow(ch.id, false);
  });
}

function refreshHudRow(id, popLostHeart = false) {
  const ch = state.chars[id];
  const img = document.getElementById(`hud-img-${id}`);
  const btn = document.getElementById(`hud-portrait-${id}`);
  const stateTxt = document.getElementById(`hud-state-${id}`);
  const heartsWrap = document.getElementById(`hud-hearts-${id}`);
  if (!img || !btn || !heartsWrap) return;

  img.src = ch.hp < 3 ? ch.portraitInjuredSrc : ch.portraitSrc;
  btn.classList.toggle('state-critical', ch.hp === 1);
  btn.classList.toggle('state-ko', ch.hp === 0);

  if (ch.hp === 3) {
    stateTxt.textContent = 'KHỎE';
    stateTxt.className = 'prisoner-state-text';
  } else if (ch.hp === 2) {
    stateTxt.textContent = 'BỊ THƯƠNG';
    stateTxt.className = 'prisoner-state-text injured';
  } else if (ch.hp === 1) {
    stateTxt.textContent = 'NGUY KỊCH!';
    stateTxt.className = 'prisoner-state-text critical';
  } else {
    stateTxt.textContent = 'GỤC (K.O.)';
    stateTxt.className = 'prisoner-state-text ko';
  }

  let html = '';
  for (let i = 0; i < ch.maxHp; i++) {
    const filled = i < ch.hp;
    const isCriticalLast = ch.hp === 1 && i === 0;
    const isJustLost = popLostHeart && i === ch.hp;
    const cls = [
      'heart-slot',
      filled ? 'heart-full' : 'heart-lost',
      isCriticalLast ? 'heart-critical' : '',
      isJustLost ? 'heart-pop' : '',
    ]
      .filter(Boolean)
      .join(' ');
    html += `<span class="${cls}">${heartSvg(filled)}</span>`;
  }
  const fracCls = ch.hp === 0 ? 'hp-fraction zero' : ch.hp === 1 ? 'hp-fraction low' : 'hp-fraction';
  html += `<span class="${fracCls}">${ch.hp}/${ch.maxHp}</span>`;
  heartsWrap.innerHTML = html;
}

function updateTeamKoBanner() {
  const allKo = state.chars.length > 0 && state.chars.every((c) => c.hp === 0);
  const banner = document.getElementById('team-ko-banner');
  if (banner) banner.classList.toggle('hidden', !allKo);
}

// ============================================================================
// DAMAGE & HEAL INTERACTIONS
// ============================================================================
function releasePartner(ch) {
  if (ch.partnerId !== -1) {
    const partner = state.chars[ch.partnerId];
    if (partner && partner.partnerId === ch.id) {
      partner.partnerId = -1;
      partner.rps = null;
      partner.arrivedAtMeet = false;
      if (partner.hp > 0) {
        partner.action = 'idle_pose';
        partner.actionTimer = 1.2;
        partner.bubble = { text: 'Ơ?! Ai đánh vậy!', timer: 1.7, style: 'shock' };
      }
    }
    ch.partnerId = -1;
    ch.rps = null;
    ch.arrivedAtMeet = false;
  }
}

function damagePrisoner(id, portraitBtnEl = null) {
  const ch = state.chars[id];
  if (!ch) return;

  releasePartner(ch);

  const rowEl = document.getElementById(`hud-row-${id}`);
  const btnEl = portraitBtnEl || document.getElementById(`hud-portrait-${id}`);
  if (rowEl) {
    rowEl.classList.remove('row-hit');
    void rowEl.offsetWidth;
    rowEl.classList.add('row-hit');
    clearTimeout(rowEl._hitTimer);
    rowEl._hitTimer = setTimeout(() => rowEl.classList.remove('row-hit'), 300);
  }
  if (btnEl) {
    btnEl.classList.remove('is-flashing');
    void btnEl.offsetWidth;
    btnEl.classList.add('is-flashing');
    const pos = getElementViewportCenter(btnEl);
    spawnUiBurst(
      pos.x + 58,
      pos.y,
      ch.hp > 0 ? ['#ff2e4d', '#ff8da1', '#ffffff', '#ffd54f'] : ['#888', '#ff4769'],
      ch.hp > 0 ? 18 : 8
    );
  }

  if (ch.hp <= 0) {
    audio.playLocked();
    ch.hitShake = 0.25;
    ch.hitFlash = 0.14;
    ch.bubble = { text: 'Xỉu rồi mà...', timer: 1.4, style: 'hurt' };
    return;
  }

  ch.hp = Math.max(0, ch.hp - 1);
  audio.playHit(ch.hp);
  refreshHudRow(id, true);

  ch.hitFlash = 0.34;
  ch.hitShake = 0.45;
  ch.knockVx = (ch.x > 500 ? -1 : 1) * (ch.hp === 0 ? 120 : 80);
  state.screenShake = ch.hp === 0 ? 12 : 7;

  const headY = ch.y - ch.baseH * getDepthScale(ch.y) * 0.72;
  spawnStageHitBurst(ch.x, headY, ch.hp === 0);
  state.floatingTexts.push({
    x: ch.x + (Math.random() - 0.5) * 16,
    y: headY - 12,
    vy: -68,
    text: ch.hp === 0 ? 'K.O.!' : '-1 HP',
    color: ch.hp === 0 ? '#ffd54f' : '#ff3859',
    scale: ch.hp === 0 ? 1.35 : 1.1,
    life: 1.05,
    maxLife: 1.05,
  });

  if (ch.hp === 0) {
    ch.action = 'ko';
    ch.actionTimer = 999;
    ch.bubble = { text: pickRandom(KO_LINES), timer: 2.5, style: 'hurt' };
    setActivityPill(`${ch.tag} ĐÃ GỤC NGÃ (0/3 MÁU)!`);
  } else {
    ch.action = 'hit';
    ch.actionTimer = 0.52;
    const pool = ch.hp === 1 ? CRITICAL_LINES : HURT_LINES;
    ch.bubble = { text: pickRandom(pool), timer: 2.2, style: 'hurt' };
    setActivityPill(
      ch.hp === 1
        ? `${ch.tag} NGUY KỊCH — ĐANG LẾT TẬP TỄNH (1/3 MÁU)!`
        : `${ch.tag} BỊ THƯƠNG — ĐI TẬP TỄNH (2/3 MÁU)!`
    );
  }

  updateTeamKoBanner();
}

function healAllPrisoners(triggerBtnEl = null) {
  audio.playHeal();
  if (triggerBtnEl) {
    triggerButtonFX(triggerBtnEl, ['#4de37e', '#b8ffd0', '#fff59d', '#ffffff']);
  }

  state.chars.forEach((ch) => {
    ch.hp = ch.maxHp;
    ch.partnerId = -1;
    ch.rps = null;
    ch.arrivedAtMeet = false;
    ch.hitFlash = 0;
    ch.hitShake = 0;
    ch.knockVx = 0;
    ch.bubble = { text: 'Khỏe lại rồi!', timer: 1.6, style: 'happy' };
    assignRoamTarget(ch);
    refreshHudRow(ch.id, false);

    for (let i = 0; i < 12; i++) {
      state.stageParticles.push({
        x: ch.x + (Math.random() - 0.5) * 70,
        y: ch.y - 40 - Math.random() * 180,
        vx: (Math.random() - 0.5) * 35,
        vy: -55 - Math.random() * 65,
        size: 6,
        color: i % 2 === 0 ? '#56ff94' : '#fff59d',
        life: 0.75 + Math.random() * 0.35,
        maxLife: 1.1,
        gravity: -20,
      });
    }
  });
  setActivityPill('ĐÃ HỒI ĐẦY 3/3 MÁU CHO CẢ 6 THÀNH VIÊN!');
  updateTeamKoBanner();
}

function spawnStageHitBurst(x, y, isKo) {
  const colors = isKo
    ? ['#ffd54f', '#ff3859', '#ffffff', '#ff9800']
    : ['#ffffff', '#ff3859', '#ffd54f'];
  const count = isKo ? 26 : 16;
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const spd = 90 + Math.random() * 210;
    state.stageParticles.push({
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd - 40,
      size: 5 + Math.floor(Math.random() * 5),
      color: colors[i % colors.length],
      life: 0.35 + Math.random() * 0.25,
      maxLife: 0.6,
      gravity: 420,
    });
  }
}

function spawnMetalSparks(x, y, count = 5) {
  for (let i = 0; i < count; i++) {
    state.stageParticles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 140,
      vy: -60 - Math.random() * 110,
      size: 4,
      color: i % 2 === 0 ? '#fff59d' : '#ff9f1c',
      life: 0.28 + Math.random() * 0.22,
      maxLife: 0.5,
      gravity: 460,
    });
  }
}

function spawnFootDust(x, y, dir) {
  state.stageParticles.push({
    x: x - dir * 10 + (Math.random() - 0.5) * 8,
    y: y - 4,
    vx: -dir * (18 + Math.random() * 22),
    vy: -14 - Math.random() * 16,
    size: 5,
    color: '#c7b8a8',
    life: 0.28,
    maxLife: 0.28,
    gravity: 20,
  });
}

function spawnSweatDrop(x, y) {
  state.stageParticles.push({
    x,
    y,
    vx: (Math.random() - 0.5) * 44,
    vy: -55 - Math.random() * 35,
    size: 5,
    color: '#7ce8ff',
    life: 0.55,
    maxLife: 0.55,
    gravity: 340,
  });
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ============================================================================
// 2.5D NAVIGATION & MISSION ASSIGNMENT (ROAM / ESCAPE / TALK / RPS)
// ============================================================================
function pickOpenFloorPoint(excludeId = -1, preferFront = false) {
  let best = { x: 500, y: 580 };
  let bestScore = -1;
  for (let attempt = 0; attempt < 16; attempt++) {
    const y = preferFront
      ? lerp(586, CAGE.floorFrontY - 2, Math.random())
      : lerp(CAGE.floorBackY + 4, CAGE.floorFrontY - 4, Math.random());
    const { minX, maxX } = getFloorXBounds(y);
    const x = lerp(minX + 18, maxX - 18, Math.random());

    let minDist = 999;
    for (const o of state.chars) {
      if (o.id === excludeId) continue;
      const d = Math.hypot((o.x - x) * 0.75, (o.y - y) * 2.2);
      if (d < minDist) minDist = d;
    }
    if (minDist > bestScore) {
      bestScore = minDist;
      best = { x, y };
    }
  }
  return best;
}

function assignRoamTarget(ch) {
  if (ch.hp <= 0) return;
  const pt = pickOpenFloorPoint(ch.id, false);
  ch.action = 'walk_roam';
  ch.targetX = pt.x;
  ch.targetY = pt.y;
  ch.actionTimer = 4.5 + Math.random() * 2.5;
}

function assignEscapeMission(ch, forceType = null) {
  if (ch.hp <= 0) return;
  const type = forceType || pickRandom(['rattle', 'saw', 'lockpick']);
  ch.action = 'walk_to_escape';
  ch.pendingEscapeType = type;

  if (type === 'lockpick') {
    ch.activeBar = CAGE.barXs.length - 1;
    ch.targetX = 696;
    ch.targetY = 608;
  } else {
    // Pick a front bar not currently occupied by another escaping character
    const usedBars = new Set(
      state.chars
        .filter((o) => o.id !== ch.id && (o.action.startsWith('escape_') || o.action === 'walk_to_escape'))
        .map((o) => o.activeBar)
    );
    const candidates = [0, 1, 2, 3, 4, 5, 6].filter((i) => !usedBars.has(i));
    const barIdx = candidates.length > 0 ? pickRandom(candidates) : Math.floor(Math.random() * 7);
    ch.activeBar = barIdx;
    ch.targetX = clamp(CAGE.barXs[barIdx], CAGE.frontMinX + 8, CAGE.frontMaxX - 8);
    ch.targetY = CAGE.floorFrontY - 2;
  }
  ch.actionTimer = 6.0;
}

function isAvailableForSocial(ch, minHp) {
  return (
    ch.hp >= minHp &&
    ch.partnerId === -1 &&
    (ch.action === 'idle_pose' || ch.action === 'walk_roam')
  );
}

function schedulePairSocial(mode) {
  const minHp = mode === 'rps' ? 2 : 1;
  const pool = state.chars.filter((c) => isAvailableForSocial(c, minHp));
  if (pool.length < 2) return false;

  // Pick 2 characters cleanly
  const a = pickRandom(pool);
  const others = pool.filter((c) => c.id !== a.id);
  const b = pickRandom(others);

  // Pick a meeting spot inside the cage with comfortable horizontal spacing (~128px apart!)
  const meetY = lerp(CAGE.floorBackY + 14, CAGE.floorFrontY - 12, Math.random());
  const { minX, maxX } = getFloorXBounds(meetY);
  const halfGap = mode === 'rps' ? 68 : 62;
  const centerX = clamp((a.x + b.x) / 2, minX + halfGap + 14, maxX - halfGap - 14);

  const leftChar = a.x <= b.x ? a : b;
  const rightChar = a.x <= b.x ? b : a;

  leftChar.partnerId = rightChar.id;
  rightChar.partnerId = leftChar.id;
  leftChar.arrivedAtMeet = false;
  rightChar.arrivedAtMeet = false;

  leftChar.targetX = centerX - halfGap;
  leftChar.targetY = meetY;
  rightChar.targetX = centerX + halfGap;
  rightChar.targetY = meetY + 2;

  leftChar.action = mode === 'rps' ? 'walk_to_rps' : 'walk_to_talk';
  rightChar.action = mode === 'rps' ? 'walk_to_rps' : 'walk_to_talk';
  leftChar.actionTimer = 6.0;
  rightChar.actionTimer = 6.0;
  return true;
}

function beginTalkTogether(a, b) {
  const injuredTalk = a.hp < 3 || b.hp < 3;
  const script = pickRandom(injuredTalk ? INJURED_TALK_SCRIPTS : TALK_SCRIPTS);
  a.action = 'talk';
  b.action = 'talk';
  a.facing = a.x <= b.x ? 1 : -1;
  b.facing = b.x <= a.x ? 1 : -1;
  a.talkRole = 0;
  b.talkRole = 1;
  a.talkStep = 0;
  b.talkStep = 0;
  a.talkLines = script;
  b.talkLines = script;
  a.actionTimer = 4.2;
  b.actionTimer = 4.2;
  a.bubble = { text: script[0], timer: 2.0, style: injuredTalk ? 'hurt' : 'talk' };
  b.bubble = null;
  setActivityPill(`${a.tag} & ${b.tag} ĐANG NÓI CHUYỆN VỚI NHAU!`);
}

function beginRpsTogether(a, b) {
  a.action = 'rps';
  b.action = 'rps';
  a.facing = a.x <= b.x ? 1 : -1;
  b.facing = b.x <= a.x ? 1 : -1;

  const moveA = pickRandom(RPS_MOVES);
  const moveB = pickRandom(RPS_MOVES);
  let outA = 'tie';
  let outB = 'tie';
  if (moveA !== moveB) {
    const aWins =
      (moveA === 'rock' && moveB === 'scissors') ||
      (moveA === 'scissors' && moveB === 'paper') ||
      (moveA === 'paper' && moveB === 'rock');
    outA = aWins ? 'win' : 'lose';
    outB = aWins ? 'lose' : 'win';
  }

  a.rps = { phase: 'windup', timer: 0, beat: 0, move: moveA, outcome: outA };
  b.rps = { phase: 'windup', timer: 0, beat: 0, move: moveB, outcome: outB };
  a.bubble = { text: 'Oẳn tù tì nào!', timer: 0.85, style: 'rps' };
  b.bubble = { text: 'Chơi luôn!', timer: 0.85, style: 'rps' };
  setActivityPill(`${a.tag} & ${b.tag} ĐANG OẲN TÙ TÌ!`);
}

function moveTowardsTarget(ch, dt) {
  const dx = ch.targetX - ch.x;
  const dy = ch.targetY - ch.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 7) {
    ch.x = ch.targetX;
    ch.y = ch.targetY;
    ch.vx = 0;
    ch.vy = 0;
    return true;
  }

  const baseSpeed = ch.hp === 3 ? 112 : ch.hp === 2 ? 62 : 36;
  let vx = (dx / dist) * baseSpeed;
  let vy = (dy / dist) * baseSpeed * 0.65;

  // Soft steering separation from other characters so everyone spreads across the entire cage!
  for (const o of state.chars) {
    if (o.id === ch.id || o.id === ch.partnerId) continue;
    const ox = ch.x - o.x;
    const oy = (ch.y - o.y) * 2.1;
    const od = Math.hypot(ox, oy);
    const minSep = o.hp === 0 ? 78 : 70;
    if (od > 0.1 && od < minSep) {
      const push = ((minSep - od) / minSep) * 86;
      vx += (ox / od) * push;
      vy += (oy / od) * push * 0.48;
    }
  }

  if (Math.abs(vx) > 6) ch.facing = vx >= 0 ? 1 : -1;

  const next = clampToCageFloor(ch.x + vx * dt, ch.y + vy * dt);
  ch.x = next.x;
  ch.y = next.y;
  ch.vx = vx;
  ch.vy = vy;

  // Little footstep dust puffs while walking!
  ch.dustTimer -= dt;
  if (ch.dustTimer <= 0) {
    ch.dustTimer = ch.hp === 3 ? 0.24 : 0.45;
    spawnFootDust(ch.x, ch.y, ch.facing);
  }
  return false;
}

// ============================================================================
// CHAPTER 1 UPDATE LOOP
// ============================================================================
function updateChapter1(dt) {
  if (state.screenShake > 0) {
    state.screenShake = Math.max(0, state.screenShake - dt * 32);
  }

  for (const b of state.bars) {
    b.phase += dt * 42;
    b.shake = Math.max(0, b.shake - dt * 9);
  }

  // Padlock pendulum spring
  state.padlockVel += (-42 * state.padlockSwing - 5.5 * state.padlockVel) * dt;
  state.padlockSwing += state.padlockVel * dt;

  // Ambient Steam Puffs
  if (Math.random() < dt * 3.8) {
    state.steamPuffs.push({
      x: 892 + (Math.random() - 0.5) * 16,
      y: 122,
      vx: (Math.random() - 0.5) * 18,
      vy: -26 - Math.random() * 18,
      r: 8 + Math.random() * 10,
      life: 1.5,
      maxLife: 1.5,
    });
  }
  for (let i = state.steamPuffs.length - 1; i >= 0; i--) {
    const s = state.steamPuffs[i];
    s.life -= dt;
    if (s.life <= 0) {
      state.steamPuffs.splice(i, 1);
      continue;
    }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.r += dt * 7;
  }

  // Ambient Faucet Water Drip
  if (Math.random() < dt * 1.1) {
    state.waterDrops.push({ x: 138, y: 432, vy: 50, landed: false, ripple: 0 });
  }
  for (let i = state.waterDrops.length - 1; i >= 0; i--) {
    const d = state.waterDrops[i];
    if (!d.landed) {
      d.vy += 420 * dt;
      d.y += d.vy * dt;
      if (d.y >= 510) {
        d.y = 510;
        d.landed = true;
        d.ripple = 1;
      }
    } else {
      d.ripple += dt * 42;
      if (d.ripple > 22) state.waterDrops.splice(i, 1);
    }
  }

  // Stage Director: keep RPS, Talking, and Escaping flowing organically!
  state.rpsCooldown -= dt;
  state.talkCooldown -= dt;
  state.escapeCooldown -= dt;

  const anyRps = state.chars.some((c) => c.action === 'rps' || c.action === 'walk_to_rps');
  const anyTalk = state.chars.some((c) => c.action === 'talk' || c.action === 'walk_to_talk');
  const escapeCount = state.chars.filter(
    (c) => c.action.startsWith('escape_') || c.action === 'walk_to_escape'
  ).length;

  if (!anyRps && state.rpsCooldown <= 0) {
    if (schedulePairSocial('rps')) {
      state.rpsCooldown = 6.8 + Math.random() * 3.5;
    } else {
      state.rpsCooldown = 1.6;
    }
  }

  if (!anyTalk && state.talkCooldown <= 0) {
    if (schedulePairSocial('talk')) {
      state.talkCooldown = 5.2 + Math.random() * 3.2;
    } else {
      state.talkCooldown = 1.6;
    }
  }

  if (escapeCount < 2 && state.escapeCooldown <= 0) {
    const candidates = state.chars.filter((c) => isAvailableForSocial(c, 1));
    if (candidates.length > 0) {
      assignEscapeMission(pickRandom(candidates));
      state.escapeCooldown = 3.2 + Math.random() * 2.2;
    } else {
      state.escapeCooldown = 1.5;
    }
  }

  // Update each prisoner
  for (const ch of state.chars) {
    ch.animTime += dt;
    if (ch.hitFlash > 0) ch.hitFlash = Math.max(0, ch.hitFlash - dt);
    if (ch.hitShake > 0) ch.hitShake = Math.max(0, ch.hitShake - dt);
    if (Math.abs(ch.knockVx) > 2) {
      const next = clampToCageFloor(ch.x + ch.knockVx * dt, ch.y);
      ch.x = next.x;
      ch.y = next.y;
      ch.knockVx *= Math.pow(0.05, dt);
    } else {
      ch.knockVx = 0;
    }

    if (ch.bubble) {
      ch.bubble.timer -= dt;
      if (ch.bubble.timer <= 0) ch.bubble = null;
    }

    // Injured ambient sweat & groans
    if (ch.hp > 0 && ch.hp < 3) {
      ch.sweatTimer -= dt;
      if (ch.sweatTimer <= 0) {
        ch.sweatTimer = ch.hp === 1 ? 0.7 + Math.random() * 0.6 : 1.5 + Math.random() * 1.2;
        spawnSweatDrop(ch.x + (Math.random() < 0.5 ? -20 : 20), ch.y - ch.baseH * 0.8);
        if (ch.hp === 1 && !ch.bubble && Math.random() < 0.35) {
          ch.bubble = { text: pickRandom(CRITICAL_LINES), timer: 1.7, style: 'hurt' };
        }
      }
    }

    if (ch.action === 'ko') continue;

    if (ch.action === 'hit') {
      ch.actionTimer -= dt;
      if (ch.actionTimer <= 0) {
        assignRoamTarget(ch);
      }
      continue;
    }

    if (ch.action === 'walk_roam') {
      ch.actionTimer -= dt;
      const arrived = moveTowardsTarget(ch, dt);
      if (arrived || ch.actionTimer <= 0) {
        ch.action = 'idle_pose';
        ch.actionTimer = ch.hp === 1 ? 1.8 + Math.random() * 1.4 : 1.0 + Math.random() * 1.4;
      }
    } else if (ch.action === 'idle_pose') {
      ch.actionTimer -= dt;
      if (ch.actionTimer <= 0) {
        // Keep characters moving around the cage constantly!
        assignRoamTarget(ch);
      }
    } else if (ch.action === 'walk_to_escape') {
      ch.actionTimer -= dt;
      const arrived = moveTowardsTarget(ch, dt);
      if (arrived || ch.actionTimer <= 0) {
        const type = ch.pendingEscapeType || 'rattle';
        ch.action = `escape_${type}`;
        ch.actionTimer = 2.6 + Math.random() * 1.5;
        ch.facing = type === 'lockpick' ? 1 : ch.facing;
        if (ch.hp === 3) {
          ch.bubble = { text: pickRandom(ESCAPE_LINES[type]), timer: 1.9, style: 'escape' };
        } else if (ch.hp === 2) {
          ch.bubble = { text: 'Đau tay quá... cố lên!', timer: 1.8, style: 'hurt' };
        } else {
          ch.bubble = { text: pickRandom(CRITICAL_LINES), timer: 1.8, style: 'hurt' };
        }
        setActivityPill(`${ch.tag} ĐANG TÌM CÁCH THOÁT KHỎI CŨI!`);
      }
    } else if (ch.action === 'escape_rattle') {
      ch.actionTimer -= dt;
      const bar = state.bars[ch.activeBar];
      if (bar) {
        const power = ch.hp === 3 ? 4.4 : ch.hp === 2 ? 2.5 : 1.2;
        bar.shake = Math.max(bar.shake, power);
        if (Math.random() < dt * 5.8) {
          spawnMetalSparks(bar.x, ch.y - ch.baseH * 0.5, 2);
          if (Math.random() < 0.3) audio.playBarRattle();
        }
      }
      if (ch.actionTimer <= 0) assignRoamTarget(ch);
    } else if (ch.action === 'escape_saw') {
      ch.actionTimer -= dt;
      const bar = state.bars[ch.activeBar];
      if (bar) {
        bar.shake = Math.max(bar.shake, 1.8);
        if (Math.random() < dt * 11) {
          spawnMetalSparks(bar.x, ch.y - ch.baseH * 0.45, 3);
        }
      }
      if (ch.actionTimer <= 0) assignRoamTarget(ch);
    } else if (ch.action === 'escape_lockpick') {
      ch.actionTimer -= dt;
      ch.facing = 1;
      if (Math.random() < dt * 4.8) {
        state.padlockVel += (Math.random() - 0.5) * 5.0;
        spawnMetalSparks(CAGE.padlockX + 12, CAGE.padlockY + 26, 2);
      }
      if (ch.actionTimer <= 0) assignRoamTarget(ch);
    } else if (ch.action === 'walk_to_talk' || ch.action === 'walk_to_rps') {
      const partner = state.chars[ch.partnerId];
      if (!partner || partner.partnerId !== ch.id || partner.hp <= 0) {
        releasePartner(ch);
        assignRoamTarget(ch);
        continue;
      }
      ch.actionTimer -= dt;
      if (!ch.arrivedAtMeet) {
        if (moveTowardsTarget(ch, dt) || ch.actionTimer <= 0) {
          ch.arrivedAtMeet = true;
          ch.facing = ch.x <= partner.x ? 1 : -1;
        }
      }
      if (ch.arrivedAtMeet && partner.arrivedAtMeet && ch.id < partner.id) {
        if (ch.action === 'walk_to_rps') {
          beginRpsTogether(ch, partner);
        } else {
          beginTalkTogether(ch, partner);
        }
      }
    } else if (ch.action === 'talk') {
      ch.actionTimer -= dt;
      if (ch.talkRole === 1 && ch.talkStep === 0 && ch.actionTimer < 2.2) {
        ch.talkStep = 1;
        const partner = state.chars[ch.partnerId];
        const injuredStyle = ch.hp < 3 || (partner && partner.hp < 3);
        ch.bubble = { text: ch.talkLines[1], timer: 2.0, style: injuredStyle ? 'hurt' : 'talk' };
      }
      if (ch.actionTimer <= 0) {
        ch.partnerId = -1;
        ch.arrivedAtMeet = false;
        assignRoamTarget(ch);
      }
    } else if (ch.action === 'rps' && ch.rps) {
      const rps = ch.rps;
      rps.timer += dt;
      if (rps.phase === 'windup') {
        const beatIdx = Math.floor(rps.timer / 0.52);
        if (beatIdx > rps.beat && beatIdx <= 3) {
          rps.beat = beatIdx;
          const calls = ['', 'Oẳn...', 'Tù...', 'Tì!'];
          if (ch.id < ch.partnerId) audio.playRpsBeat();
          ch.bubble = { text: calls[beatIdx], timer: 0.48, style: 'rps' };
        }
        if (rps.timer >= 1.65) {
          rps.phase = 'reveal';
          rps.timer = 0;
          ch.bubble = null;
          if (ch.id < ch.partnerId) audio.playRpsReveal();
        }
      } else if (rps.phase === 'reveal') {
        if (rps.timer >= 1.75) {
          rps.phase = 'result';
          rps.timer = 0;
          if (rps.outcome === 'win') {
            ch.bubble = { text: 'Thắng rồi! ★', timer: 1.5, style: 'happy' };
            spawnMetalSparks(ch.x, ch.y - ch.baseH * 0.85, 8);
          } else if (rps.outcome === 'lose') {
            ch.bubble = { text: 'Á thua rồi!', timer: 1.5, style: 'hurt' };
            spawnSweatDrop(ch.x + 20, ch.y - ch.baseH * 0.8);
          } else {
            ch.bubble = { text: 'Hòa nha!', timer: 1.4, style: 'rps' };
          }
        }
      } else if (rps.phase === 'result') {
        if (rps.timer >= 1.65) {
          ch.partnerId = -1;
          ch.arrivedAtMeet = false;
          ch.rps = null;
          assignRoamTarget(ch);
        }
      }
    }
  }

  // Update stage particles
  for (let i = state.stageParticles.length - 1; i >= 0; i--) {
    const p = state.stageParticles[i];
    p.life -= dt;
    if (p.life <= 0) {
      state.stageParticles.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }

  // Update floating combat texts
  for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
    const f = state.floatingTexts[i];
    f.life -= dt;
    if (f.life <= 0) {
      state.floatingTexts.splice(i, 1);
      continue;
    }
    f.y += f.vy * dt;
    f.vy *= 0.94;
  }
}

// ============================================================================
// FRAME SELECTOR (CHOOSES TRUE ANIMATION FRAME FOR EACH STATE & HP LEVEL)
// ============================================================================
function selectAnimationFrame(ch) {
  const t = ch.animTime;
  const isWalking =
    ch.action === 'walk_roam' ||
    ch.action === 'walk_to_escape' ||
    ((ch.action === 'walk_to_talk' || ch.action === 'walk_to_rps') && !ch.arrivedAtMeet);

  if (ch.action === 'ko' || ch.hp === 0) {
    return { frame: 'ko', facing: ch.facing, dy: 0, dx: 0 };
  }

  if (ch.action === 'hit') {
    return {
      frame: 'injured',
      facing: ch.facing,
      dx: Math.sin(state.time * 68) * 9,
      dy: -8 * Math.sin(ch.actionTimer * Math.PI * 2),
    };
  }

  if (isWalking) {
    if (ch.hp === 3) {
      const idx = Math.floor(t * 9.5) % 4;
      const bounce = idx % 2 === 1 ? -4 : 0;
      return { frame: `walk${idx}`, facing: ch.facing, dx: 0, dy: bounce };
    }
    // Injured limp walk!
    const fps = ch.hp === 2 ? 5.8 : 3.8;
    const seq = ['hurt_walk0', 'injured', 'hurt_walk1', 'injured'];
    const idx = Math.floor(t * fps) % seq.length;
    const limpDip = idx === 0 ? 3 : idx === 2 ? -2 : 0;
    const shiver = ch.hp === 1 ? Math.sin(state.time * 40 + ch.id) * 2 : 0;
    return { frame: seq[idx], facing: ch.facing, dx: shiver, dy: limpDip };
  }

  if (ch.action === 'escape_rattle' || ch.action === 'escape_saw') {
    if (ch.hp <= 1) {
      // Weak painful bar tap when critically injured
      const frame = Math.floor(t * 3.5) % 2 === 0 ? 'injured' : 'hurt_walk0';
      return { frame, facing: 1, dx: Math.sin(state.time * 36) * 2, dy: 0 };
    }
    const fps = ch.hp === 3 ? 7.5 : 4.8;
    const frame = Math.floor(t * fps) % 2 === 0 ? 'escape1' : 'escape2';
    const shakeAmp = ch.action === 'escape_rattle' ? (ch.hp === 3 ? 4 : 2) : 2;
    return { frame, facing: 1, dx: Math.sin(state.time * 34) * shakeAmp, dy: 0 };
  }

  if (ch.action === 'escape_lockpick') {
    const frame = Math.floor(t * 5.2) % 2 === 0 ? 'escape2' : 'rps';
    return { frame, facing: 1, dx: Math.sin(state.time * 18) * 2, dy: 0 };
  }

  if (ch.action === 'talk') {
    if (ch.hp < 3) {
      const frame = ch.bubble && Math.floor(t * 4.5) % 2 === 0 ? 'hurt_walk0' : 'injured';
      return { frame, facing: ch.facing, dx: 0, dy: 0 };
    }
    if (ch.bubble) {
      // Actively talking -> animate open mouth & gestures!
      const frame = Math.floor(t * 5.8) % 2 === 0 ? 'talk' : 'idle_alt';
      return { frame, facing: ch.facing, dx: 0, dy: Math.floor(t * 5.8) % 2 === 0 ? -2 : 0 };
    }
    // Listening attentively
    const frame = Math.floor(t * 1.6) % 2 === 0 ? 'normal' : 'idle_alt';
    return { frame, facing: ch.facing, dx: 0, dy: 0 };
  }

  if (ch.action === 'rps' && ch.rps) {
    if (ch.rps.phase === 'windup') {
      // Energetic 3-beat pump!
      const beatCycle = Math.floor(ch.rps.timer * 4.2) % 2;
      return {
        frame: beatCycle === 0 ? 'rps' : 'idle_alt',
        facing: ch.facing,
        dx: 0,
        dy: beatCycle === 0 ? -5 : 0,
      };
    }
    if (ch.rps.phase === 'reveal') {
      return { frame: 'rps', facing: ch.facing, dx: 0, dy: -3 };
    }
    // Result reaction!
    if (ch.rps.outcome === 'win') {
      const hop = Math.abs(Math.sin(state.time * 13)) * 12;
      return { frame: Math.floor(t * 6) % 2 === 0 ? 'idle_alt' : 'rps', facing: ch.facing, dx: 0, dy: -hop };
    }
    if (ch.rps.outcome === 'lose') {
      return { frame: 'injured', facing: ch.facing, dx: Math.sin(state.time * 24) * 2, dy: 2 };
    }
    return { frame: 'talk', facing: ch.facing, dx: 0, dy: 0 };
  }

  // Default lively idle_pose (never frozen!)
  if (ch.hp === 3) {
    const seq = ['normal', 'idle_alt', 'normal', 'idle_alt'];
    const idx = Math.floor(t * 1.9) % seq.length;
    return { frame: seq[idx], facing: ch.facing, dx: 0, dy: 0 };
  }
  if (ch.hp === 2) {
    const frame = Math.floor(t * 2.2) % 2 === 0 ? 'injured' : 'hurt_walk0';
    return { frame, facing: ch.facing, dx: Math.sin(state.time * 24) * (Math.sin(t * 3) > 0.6 ? 2 : 0), dy: 0 };
  }
  // Critical hp === 1 trembling stagger idle
  const frame = Math.floor(t * 2.6) % 2 === 0 ? 'injured' : 'hurt_walk1';
  return { frame, facing: ch.facing, dx: Math.sin(state.time * 42 + ch.id) * 2.4, dy: 2 };
}

// ============================================================================
// CHAPTER 1 — PIXEL ART STAGE RENDERER
// ============================================================================
function drawChapter1Stage() {
  const ctx = stageCtx;
  ctx.save();
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);

  if (state.screenShake > 0.2) {
    const sx = Math.round((Math.random() - 0.5) * state.screenShake * 1.6);
    const sy = Math.round((Math.random() - 0.5) * state.screenShake * 1.4);
    ctx.translate(sx, sy);
  }

  // LAYER 1: Empty Stage & Open-Front Cage Background
  if (assets.stageBg) {
    ctx.drawImage(assets.stageBg, 0, 0, STAGE_W, STAGE_H, 0, 0, STAGE_W, STAGE_H);
  } else {
    ctx.fillStyle = '#261a18';
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }

  // Ambient Steam Puffs
  for (const s of state.steamPuffs) {
    const a = (s.life / s.maxLife) * 0.34;
    ctx.fillStyle = `rgba(225, 222, 232, ${a.toFixed(2)})`;
    const r = Math.round(s.r);
    ctx.fillRect(Math.round(s.x - r), Math.round(s.y - r * 0.7), r * 2, Math.round(r * 1.4));
  }

  // Ambient Water Drip
  for (const d of state.waterDrops) {
    if (!d.landed) {
      ctx.fillStyle = '#89d4e8';
      ctx.fillRect(Math.round(d.x - 2), Math.round(d.y - 4), 4, 8);
    } else {
      const a = Math.max(0, 1 - d.ripple / 22) * 0.55;
      ctx.strokeStyle = `rgba(175, 215, 230, ${a.toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.ripple, d.ripple * 0.32, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // LAYER 2: Y-Sorted Animated Prisoners walking freely across the 2.5D cage floor!
  const sortedChars = [...state.chars].sort((a, b) => a.y - b.y);
  for (const ch of sortedChars) {
    drawPrisoner(ctx, ch);
  }

  // LAYER 3: Animated Foreground Vertical Iron Bars + Swinging Padlock
  drawForegroundCageBars(ctx);

  // LAYER 4: Gripping Hands & Escape Tools IN FRONT of bars (only when actively at the front bars!)
  for (const ch of sortedChars) {
    drawForegroundEscapeTools(ctx, ch);
  }

  // LAYER 5: Stage Particles
  for (const p of state.stageParticles) {
    const alpha = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.65)));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#120d16';
    ctx.fillRect(Math.round(p.x - 1), Math.round(p.y - 1), p.size + 2, p.size + 2);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // LAYER 6: Dizzy Stars, K.O. Surrender Flags, RPS Cards (pass 1), Speech Bubbles (collision-staggered pass 2) & Floating Damage
  for (const ch of sortedChars) drawCharacterStatusAndRps(ctx, ch);
  drawAllCharacterBubbles(ctx, sortedChars);
  drawFloatingTexts(ctx);

  ctx.restore();
}

function drawPrisoner(ctx, ch) {
  const depthScale = getDepthScale(ch.y);
  const targetH = ch.baseH * depthScale;
  const pose = selectAnimationFrame(ch);

  let dx = pose.dx;
  const dy = pose.dy;
  if (ch.hitShake > 0) {
    dx += Math.sin(state.time * 75) * 8 * (ch.hitShake / 0.45);
  }

  const drawX = ch.x + dx;
  const drawY = ch.y + dy;

  // Hover spotlight ring under character when hovering their right-side portrait!
  if (state.hoveredCharId === ch.id) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 70, 102, 0.34)';
    ctx.beginPath();
    ctx.ellipse(ch.x, ch.y - 2, 46 * depthScale, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffde59';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  // Ground contact shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.beginPath();
  ctx.ellipse(
    drawX,
    ch.y - 2,
    (pose.frame === 'ko' ? 54 : 36) * depthScale,
    pose.frame === 'ko' ? 12 : 9,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.save();
  if (ch.action === 'ko') {
    ctx.filter = 'brightness(0.84) saturate(0.86)';
  } else if (ch.hitFlash > 0.16) {
    ctx.filter = 'brightness(2.4) contrast(1.4)';
  } else if (ch.hitFlash > 0) {
    ctx.filter = 'sepia(1) hue-rotate(-50deg) saturate(5) brightness(1.15)';
  } else if (ch.hp === 1 && Math.sin(state.time * 8) > 0.45) {
    ctx.filter = 'brightness(1.08) sepia(0.26) hue-rotate(-40deg) saturate(1.8)';
  }

  drawSpriteFrame(ctx, ch.id, pose.frame, drawX, drawY, targetH, pose.facing);
  ctx.filter = 'none';
  ctx.restore();
}

function drawForegroundCageBars(ctx) {
  const topY = CAGE.topBeamY;
  const botY = CAGE.botBeamY;
  const barW = 14;

  for (let i = 0; i < state.bars.length; i++) {
    const b = state.bars[i];
    const vib = b.shake > 0.05 ? Math.sin(b.phase) * b.shake : 0;

    const segs = 10;
    const segH = (botY - topY) / segs;

    for (let s = 0; s < segs; s++) {
      const t = (s + 0.5) / segs;
      const bow = Math.sin(t * Math.PI) * vib;
      const bx = Math.round(b.x + bow - barW / 2);
      const by = Math.round(topY + s * segH);
      const bh = Math.ceil(segH) + 1;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.fillRect(bx + barW, by, 4, bh);

      ctx.fillStyle = '#18141c';
      ctx.fillRect(bx, by, barW, bh);

      ctx.fillStyle = '#535866';
      ctx.fillRect(bx + 2, by, barW - 4, bh);

      ctx.fillStyle = '#8b93a6';
      ctx.fillRect(bx + 3, by, 3, bh);

      ctx.fillStyle = '#363a47';
      ctx.fillRect(bx + barW - 4, by, 2, bh);

      if ((i + s) % 4 === 1) {
        ctx.fillStyle = '#7d442b';
        ctx.fillRect(bx + 4, by + 6, 6, 8);
        ctx.fillStyle = '#9c5a37';
        ctx.fillRect(bx + 5, by + 7, 3, 4);
      }
    }

    const capX = Math.round(b.x - barW / 2 - 2);
    ctx.fillStyle = '#18141c';
    ctx.fillRect(capX, topY - 2, barW + 4, 8);
    ctx.fillStyle = '#6f778a';
    ctx.fillRect(capX + 2, topY, barW, 4);

    ctx.fillStyle = '#18141c';
    ctx.fillRect(capX, botY - 6, barW + 4, 8);
    ctx.fillStyle = '#6f778a';
    ctx.fillRect(capX + 2, botY - 4, barW, 4);
  }

  // Heavy Pixel Iron Latch & Swinging Padlock on right front post
  const lx = CAGE.padlockX;
  const ly = CAGE.padlockY;

  ctx.fillStyle = '#18141c';
  ctx.fillRect(lx - 14, ly - 16, 42, 34);
  ctx.fillStyle = '#735847';
  ctx.fillRect(lx - 11, ly - 13, 36, 28);
  ctx.fillStyle = '#99775e';
  ctx.fillRect(lx - 9, ly - 11, 32, 6);
  ctx.fillStyle = '#241c24';
  ctx.fillRect(lx - 7, ly - 7, 4, 4);
  ctx.fillRect(lx - 7, ly + 4, 4, 4);

  ctx.save();
  ctx.translate(lx + 18, ly + 4);
  ctx.rotate(state.padlockSwing);

  ctx.fillStyle = '#18141c';
  ctx.fillRect(-13, -18, 26, 24);
  ctx.fillStyle = '#9ea6b8';
  ctx.fillRect(-10, -15, 20, 20);
  ctx.fillStyle = '#18141c';
  ctx.fillRect(-6, -10, 12, 14);

  ctx.fillStyle = '#18141c';
  ctx.fillRect(-20, 4, 40, 42);
  ctx.fillStyle = '#7c8496';
  ctx.fillRect(-17, 7, 34, 36);
  ctx.fillStyle = '#aeb6c9';
  ctx.fillRect(-15, 9, 10, 32);
  ctx.fillStyle = '#525866';
  ctx.fillRect(9, 9, 8, 32);

  ctx.fillStyle = '#14101a';
  ctx.fillRect(-4, 17, 8, 8);
  ctx.fillRect(-3, 24, 6, 10);

  ctx.restore();
}

function drawForegroundEscapeTools(ctx, ch) {
  if (ch.hp <= 0) return;

  const drawGripHand = (barIdx, yPos, offsetX = 0) => {
    const bar = state.bars[barIdx];
    if (!bar) return;
    const vib = bar.shake > 0.05 ? Math.sin(bar.phase) * bar.shake * 0.8 : 0;
    const hx = Math.round(bar.x + vib + offsetX);
    const hy = Math.round(yPos);

    ctx.fillStyle = '#18111a';
    ctx.fillRect(hx - 10, hy - 10, 20, 22);
    ctx.fillStyle = ch.skin;
    ctx.fillRect(hx - 8, hy - 8, 16, 18);
    ctx.fillStyle = '#9c6c52';
    ctx.fillRect(hx - 6, hy - 3, 12, 2);
    ctx.fillRect(hx - 6, hy + 3, 12, 2);
    ctx.fillStyle = '#ffdfc8';
    ctx.fillRect(hx - 6, hy - 7, 5, 3);
  };

  const handY = ch.y - ch.baseH * 0.44;

  if (ch.action === 'escape_rattle' && ch.y >= 596) {
    const jitterY = Math.sin(state.time * 32) * 3;
    drawGripHand(ch.activeBar, handY + jitterY);
  } else if (ch.action === 'escape_saw' && ch.y >= 596) {
    const bar = state.bars[ch.activeBar];
    if (bar) {
      const sawX = bar.x + Math.sin(state.time * 28) * 14;
      const sawY = handY + 4;
      ctx.fillStyle = '#18141c';
      ctx.fillRect(Math.round(sawX - 24), Math.round(sawY - 5), 48, 11);
      ctx.fillStyle = '#d4dce8';
      ctx.fillRect(Math.round(sawX - 21), Math.round(sawY - 3), 30, 6);
      ctx.fillStyle = '#e04f26';
      ctx.fillRect(Math.round(sawX + 9), Math.round(sawY - 3), 13, 7);
      drawGripHand(ch.activeBar, sawY + 2, 16);
    }
  } else if (ch.action === 'escape_lockpick') {
    const poke = Math.sin(state.time * 22) * 5;
    const px = CAGE.padlockX - 8 + poke;
    const py = CAGE.padlockY + 24;
    ctx.fillStyle = '#18141c';
    ctx.fillRect(Math.round(px - 28), Math.round(py - 3), 40, 6);
    ctx.fillStyle = '#e6f0ff';
    ctx.fillRect(Math.round(px - 26), Math.round(py - 1), 36, 2);
    ctx.fillStyle = '#18111a';
    ctx.fillRect(Math.round(px - 40), Math.round(py - 9), 18, 18);
    ctx.fillStyle = ch.skin;
    ctx.fillRect(Math.round(px - 38), Math.round(py - 7), 14, 14);
  }
}

function drawCharacterStatusAndRps(ctx, ch) {
  const depthScale = getDepthScale(ch.y);
  const headTopY = ch.y - ch.baseH * depthScale * (ch.hp === 0 ? 0.78 : 1.0);

  // 1) Orbiting golden dizzy stars (1 HP = 1 star; 0 HP K.O. = 3 stars + white surrender flag!)
  if (ch.hp === 1 || ch.hp === 0) {
    const starCount = ch.hp === 0 ? 3 : 1;
    const orbitY = headTopY - 4;
    const rx = ch.hp === 0 ? 38 : 24;
    for (let s = 0; s < starCount; s++) {
      const ang = state.time * 4.4 + (s * Math.PI * 2) / starCount;
      const sx = Math.round(ch.x + Math.cos(ang) * rx);
      const sy = Math.round(orbitY + Math.sin(ang) * 9);
      drawPixelStar(ctx, sx, sy, ch.hp === 0 ? 6 : 4, '#ffe14d');
    }

    if (ch.hp === 0) {
      const fx = Math.round(ch.x + (ch.id % 2 === 0 ? 44 : -44));
      const fy = Math.round(ch.y - 68);
      const wave = Math.sin(state.time * 7 + ch.id) * 0.18;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(wave);
      ctx.fillStyle = '#18141c';
      ctx.fillRect(-3, -44, 6, 46);
      ctx.fillStyle = '#b58d63';
      ctx.fillRect(-1, -42, 2, 42);
      ctx.fillStyle = '#18141c';
      ctx.fillRect(2, -44, 28, 20);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(4, -42, 24, 16);
      ctx.fillStyle = '#d6dbe8';
      ctx.fillRect(14, -38, 12, 10);
      ctx.restore();
    }
  }

  // 2) RPS Pixel-Art Sign Reveal Card (BÚA / KÉO / BAO)
  if (ch.action === 'rps' && ch.rps && (ch.rps.phase === 'reveal' || ch.rps.phase === 'result')) {
    const bounce = ch.rps.phase === 'reveal' ? Math.abs(Math.sin(ch.rps.timer * 8)) * 5 : 0;
    const cx = Math.round(ch.x - ch.facing * 12);
    const cy = Math.round(headTopY - 36 - bounce);
    drawRpsCard(ctx, cx, cy, ch.rps.move, ch.rps.phase === 'result' ? ch.rps.outcome : null);
  }
}

function drawAllCharacterBubbles(ctx, chars) {
  const placed = [];
  for (const ch of chars) {
    if (!ch.bubble || !ch.bubble.text) continue;
    const depthScale = getDepthScale(ch.y);
    const headTopY = ch.y - ch.baseH * depthScale * (ch.hp === 0 ? 0.78 : 1.0);
    const isRpsCardShown =
      ch.action === 'rps' && ch.rps && (ch.rps.phase === 'reveal' || ch.rps.phase === 'result');
    let by = headTopY - (isRpsCardShown ? 82 : 20);

    // Avoid overlapping any already-placed nearby speech bubble
    for (let tries = 0; tries < 3; tries++) {
      const conflict = placed.some(
        (p) => Math.abs(p.x - ch.x) < 118 && Math.abs(p.y - by) < 36
      );
      if (!conflict) break;
      by = Math.max(88, by - 36);
    }
    placed.push({ x: ch.x, y: by });
    drawPixelSpeechBubble(ctx, ch.x, by, ch.bubble.text, ch.bubble.style);
  }
}

function drawPixelStar(ctx, x, y, r, color) {
  ctx.fillStyle = '#18141c';
  ctx.fillRect(x - r - 1, y - 2, r * 2 + 2, 5);
  ctx.fillRect(x - 2, y - r - 1, 5, r * 2 + 2);
  ctx.fillStyle = color;
  ctx.fillRect(x - r, y - 1, r * 2, 3);
  ctx.fillRect(x - 1, y - r, 3, r * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 1, y - 1, 2, 2);
}

function drawRpsCard(ctx, cx, cy, move, outcome) {
  const w = 78;
  const h = 58;
  const x = Math.max(16, Math.min(STAGE_W - w - 16, cx - w / 2));
  const y = Math.max(66, cy - h / 2);

  const borderColor =
    outcome === 'win' ? '#3bff7f' : outcome === 'lose' ? '#ff4769' : '#ffd54f';

  ctx.fillStyle = '#0e0a1a';
  ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
  ctx.fillStyle = borderColor;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#1b1533';
  ctx.fillRect(x + 3, y + 3, w - 6, h - 6);

  const ix = x + w / 2;
  const iy = y + 22;
  if (move === 'rock') {
    ctx.fillStyle = '#140c18';
    ctx.fillRect(ix - 13, iy - 10, 26, 20);
    ctx.fillStyle = '#ffcf9e';
    ctx.fillRect(ix - 10, iy - 7, 20, 14);
    ctx.fillStyle = '#c48358';
    ctx.fillRect(ix - 6, iy - 7, 2, 7);
    ctx.fillRect(ix - 1, iy - 7, 2, 7);
    ctx.fillRect(ix + 4, iy - 7, 2, 7);
    ctx.fillRect(ix - 8, iy + 2, 14, 2);
  } else if (move === 'paper') {
    ctx.fillStyle = '#140c18';
    ctx.fillRect(ix - 14, iy - 12, 28, 24);
    ctx.fillStyle = '#ffcf9e';
    ctx.fillRect(ix - 11, iy - 2, 22, 11);
    ctx.fillRect(ix - 11, iy - 10, 4, 9);
    ctx.fillRect(ix - 5, iy - 11, 4, 10);
    ctx.fillRect(ix + 1, iy - 11, 4, 10);
    ctx.fillRect(ix + 7, iy - 9, 4, 8);
  } else {
    ctx.fillStyle = '#140c18';
    ctx.fillRect(ix - 11, iy - 12, 9, 14);
    ctx.fillRect(ix + 2, iy - 12, 9, 14);
    ctx.fillRect(ix - 11, iy - 1, 22, 12);
    ctx.fillStyle = '#ffcf9e';
    ctx.fillRect(ix - 9, iy - 10, 5, 11);
    ctx.fillRect(ix + 4, iy - 10, 5, 11);
    ctx.fillRect(ix - 9, iy + 1, 18, 8);
  }

  ctx.font = 'bold 14px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = borderColor;
  ctx.fillText(RPS_LABELS[move], x + w / 2, y + h - 11);
}

function drawPixelSpeechBubble(ctx, anchorX, anchorY, text, style = 'talk') {
  ctx.save();
  ctx.font = '22px "VT323", monospace';
  const metrics = ctx.measureText(text);
  const padX = 12;
  const bw = Math.max(66, Math.ceil(metrics.width) + padX * 2);
  const bh = 30;

  let bx = Math.round(anchorX - bw / 2);
  bx = Math.max(14, Math.min(STAGE_W - bw - 14, bx));
  let by = Math.round(anchorY - bh);
  by = Math.max(58, by);

  let bg = '#fffdf2';
  let border = '#161124';
  let fg = '#161124';
  if (style === 'hurt') {
    bg = '#ff2e4d';
    border = '#ffffff';
    fg = '#ffffff';
  } else if (style === 'rps') {
    bg = '#ffe259';
    border = '#180f26';
    fg = '#180f26';
  } else if (style === 'happy') {
    bg = '#42eb83';
    border = '#0f2918';
    fg = '#0b2113';
  } else if (style === 'escape') {
    bg = '#e8f7ff';
    border = '#152538';
    fg = '#101f33';
  } else if (style === 'shock') {
    bg = '#ff9f1c';
    border = '#1c0f08';
    fg = '#1c0f08';
  }

  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(bx + 4, by + 4, bw, bh);

  ctx.fillStyle = border;
  ctx.fillRect(bx - 3, by, bw + 6, bh);
  ctx.fillRect(bx, by - 3, bw, bh + 6);

  ctx.fillStyle = bg;
  ctx.fillRect(bx, by, bw, bh);

  const tx = Math.max(bx + 10, Math.min(bx + bw - 14, Math.round(anchorX)));
  ctx.fillStyle = border;
  ctx.fillRect(tx - 4, by + bh, 10, 6);
  ctx.fillRect(tx - 2, by + bh + 5, 6, 4);
  ctx.fillStyle = bg;
  ctx.fillRect(tx - 2, by + bh - 1, 6, 5);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + bw / 2, by + bh / 2 + 1);
  ctx.restore();
}

function drawFloatingTexts(ctx) {
  ctx.save();
  for (const f of state.floatingTexts) {
    const a = Math.max(0, Math.min(1, f.life / (f.maxLife * 0.5)));
    ctx.globalAlpha = a;
    ctx.font = `bold ${Math.round(22 * f.scale)}px "Press Start 2P", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#09040e';
    ctx.strokeText(f.text, Math.round(f.x), Math.round(f.y));
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, Math.round(f.x), Math.round(f.y));
  }
  ctx.restore();
}

// ============================================================================
// UI EVENT WIRING
// ============================================================================
function syncSoundButtons() {
  document.querySelectorAll('.sound-toggle-btn').forEach((btn) => {
    const icon = btn.querySelector('.sound-icon');
    const label = btn.querySelector('.sound-label');
    if (icon) icon.textContent = audio.enabled ? '🔊' : '🔇';
    if (label) {
      label.textContent = btn.id === 'btn-ch1-sound'
        ? (audio.enabled ? 'SFX' : 'TẮT')
        : (audio.enabled ? 'SFX: BẬT' : 'SFX: TẮT');
    }
  });
}

function openChapterModal(chapterNum) {
  const modal = document.getElementById('chapter-modal');
  const badge = document.getElementById('modal-badge');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  if (chapterNum === 2) {
    badge.textContent = 'CHAPTER 2 • ĐANG PHÁT TRIỂN';
    title.textContent = 'ĐƯỜNG HẦM CỐNG NGẦM';
    body.textContent = 'Đội giải cứu cần vượt qua Chapter 1 trước khi mở khóa màn chơi cống ngầm đầy cạm bẫy này!';
  } else {
    badge.textContent = 'CHAPTER 3 • TRÙM CUỐI';
    title.textContent = 'PHÁO ĐÀI ORION';
    body.textContent = 'Trận quyết chiến trên sân thượng neon đang được chuẩn bị. Hãy quay lại Chapter 1 để tương tác với 6 đồng đội nhé!';
  }
  modal.classList.remove('hidden');
}

function wireEvents() {
  document.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('mouseenter', () => audio.playHover());
  });

  document.querySelectorAll('.sound-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.toggle();
      triggerButtonFX(btn, ['#2cf6ff', '#ffffff', '#ffd54f']);
      syncSoundButtons();
    });
  });

  const btnStart = document.getElementById('btn-start');
  const goChapters = () => {
    audio.ensureContext();
    audio.playStart();
    audio.startBgm('menu');
    triggerButtonFX(btnStart, ['#fff59d', '#ffb72b', '#ff3b5c', '#2cf6ff']);
    setTimeout(() => switchScreenWithWipe('chapters'), 170);
  };
  btnStart.addEventListener('click', goChapters);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && state.screen === 'menu' && !state.wipe.active) {
      goChapters();
    } else if (e.key === 'Escape') {
      const modal = document.getElementById('chapter-modal');
      if (!modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        audio.playClick();
      }
    }
  });

  const btnBackMenu = document.getElementById('btn-back-menu');
  btnBackMenu.addEventListener('click', () => {
    audio.playClick();
    triggerButtonFX(btnBackMenu, ['#a79be0', '#ffffff', '#2cf6ff']);
    setTimeout(() => switchScreenWithWipe('menu'), 140);
  });

  document.querySelectorAll('.chapter-card').forEach((card) => {
    card.addEventListener('click', () => {
      const chNum = Number(card.dataset.chapter);
      if (chNum === 1) {
        audio.playChapterEnter();
        triggerButtonFX(card, ['#fff59d', '#4de37e', '#ff9800', '#ffffff']);
        setTimeout(() => {
          switchScreenWithWipe('chapter1', () => {
            resetChapter1State();
            audio.startBgm('chapter1');
          });
        }, 180);
      } else {
        audio.playLocked();
        card.classList.remove('card-shake');
        void card.offsetWidth;
        card.classList.add('card-shake');
        triggerButtonFX(
          card,
          chNum === 3 ? ['#ff3b5c', '#ff9e00', '#ffffff'] : ['#9c8ce6', '#2cf6ff', '#ffffff']
        );
        setTimeout(() => openChapterModal(chNum), 210);
      }
    });
  });

  const modal = document.getElementById('chapter-modal');
  const btnModalClose = document.getElementById('btn-modal-close');
  const btnModalPlay1 = document.getElementById('btn-modal-play1');

  btnModalClose.addEventListener('click', () => {
    audio.playClick();
    triggerButtonFX(btnModalClose, ['#ffffff', '#9c8ce6']);
    setTimeout(() => modal.classList.add('hidden'), 110);
  });

  btnModalPlay1.addEventListener('click', () => {
    audio.playChapterEnter();
    triggerButtonFX(btnModalPlay1, ['#fff59d', '#ff9800', '#4de37e']);
    setTimeout(() => {
      modal.classList.add('hidden');
      switchScreenWithWipe('chapter1', () => {
        resetChapter1State();
        audio.startBgm('chapter1');
      });
    }, 150);
  });

  const btnCh1Back = document.getElementById('btn-ch1-back');
  btnCh1Back.addEventListener('click', () => {
    audio.playClick();
    triggerButtonFX(btnCh1Back, ['#ffe37d', '#ffffff']);
    setTimeout(() => {
      switchScreenWithWipe('chapters', () => audio.startBgm('menu'));
    }, 140);
  });

  const btnHealAll = document.getElementById('btn-heal-all');
  btnHealAll.addEventListener('click', () => healAllPrisoners(btnHealAll));

  const btnKoRevive = document.getElementById('btn-ko-revive');
  btnKoRevive.addEventListener('click', () => healAllPrisoners(btnKoRevive));

  stageCanvas.addEventListener('click', (e) => {
    const rect = stageCanvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * STAGE_W;
    const sy = ((e.clientY - rect.top) / rect.height) * STAGE_H;
    if (Math.hypot(sx - (CAGE.padlockX + 18), sy - (CAGE.padlockY + 24)) < 44) {
      state.padlockVel += (Math.random() < 0.5 ? -1 : 1) * 7;
      audio.playBarRattle();
      spawnMetalSparks(CAGE.padlockX + 18, CAGE.padlockY + 24, 7);
    }
  });
}

// ============================================================================
// MAIN ANIMATION LOOP
// ============================================================================
let lastTs = performance.now();

function gameLoop(ts) {
  const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
  lastTs = ts;
  state.time += dt;

  if (state.screen === 'menu') {
    drawMenuScene(dt);
  } else if (state.screen === 'chapters') {
    drawChaptersScene(dt);
  } else if (state.screen === 'chapter1') {
    updateChapter1(dt);
    drawChapter1Stage();
  }

  updateAndDrawFx(dt);
  requestAnimationFrame(gameLoop);
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
async function init() {
  initMenuAmbience();
  wireEvents();
  syncSoundButtons();
  await loadAllAssets();
  resetChapter1State();
  requestAnimationFrame(gameLoop);
}

init();
