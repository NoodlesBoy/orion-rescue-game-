import { audio } from './audio.js?v=12';

// ============================================================================
// CONSTANTS & CHARACTER ROSTER (9 Orion heroes in matching black polo uniform)
// ============================================================================
const VIEW_W = 1344;
const VIEW_H = 756;
const STAGE_W = 1008;
const STAGE_H = 756;

// Full-screen American Precinct Holding Cell geometry (1008x756 stage_jail_bg.jpg)
const CAGE = {
  innerLeft: 48,
  innerRight: 960,
  topBeamY: 50,
  botBeamY: 660,
  // 11 evenly-spaced parallel full-screen vertical steel jail bars across all 1008px!
  barXs: [84, 168, 252, 336, 420, 504, 588, 672, 756, 840, 924],
  // Heavy American precinct sliding cell door mechanical lock box on left door jamb
  padlockX: 630,
  padlockY: 422,
  // 2.5D Walkable concrete holding cell floor (in front of bench/toilet, behind full-screen bars)
  floorBackY: 530,
  floorFrontY: 648,
  backMinX: 110,
  backMaxX: 856,
  frontMinX: 68,
  frontMaxX: 938,
  // American sliding barred cell gate (carries bars 7, 8, 9 & slides smoothly left along overhead track!)
  doorLeftX: 630,
  doorRightX: 882,
  doorSlideDist: 238,
  doorBarIndices: [7, 8, 9],
};

// Bottom-right foreground precinct corridor wooden evidence crate + 5-card challenge deck
const CRATE_DECK = {
  x: 942,
  y: 650,
  hitX0: 874,
  hitY0: 590,
  hitX1: 1008,
  hitY1: 756,
};

const CHALLENGE_CARDS = [
  { id: 1, num: '#01', emoji: '💪', text: 'Chống đẩy 10 cái', foot: 'THỂ LỰC R1' },
  { id: 2, num: '#02', emoji: '🏋️', text: 'Đứng lên ngồi xuống 10 cái', foot: 'BỀN BỈ R1' },
  { id: 3, num: '#03', emoji: '🤸', text: 'Chồng cây chuối', foot: 'THĂNG BẰNG' },
  { id: 4, num: '#04', emoji: '💘', text: 'Tỏ tình với Teamlead', foot: 'CAN ĐẢM CẤP S' },
  { id: 5, num: '#05', emoji: '📢', text: 'Hô thật to: "Anh Kiên đẹp dzai nhất R1"', foot: 'TRÙM CUỐI R1' },
];

const ANIM_FRAME_KEYS = [
  'walk0', 'walk1', 'walk2', 'walk3',
  'idle_alt', 'talk', 'escape1', 'escape2',
  'rps', 'hurt_walk0', 'hurt_walk1', 'ko',
];

const ROSTER = [
  {
    id: 0,
    slug: 'quoc',
    tag: 'Quốc',
    role: 'KÍNH RÂM BẤT BẠI',
    color: '#5ecbff',
    skin: '#e7b690',
    startX: 136,
    startY: 626,
    baseH: 228,
    portraitSrc: './assets/quoc_portrait.png?v=8',
    portraitInjuredSrc: './assets/quoc_portrait_injured.png?v=8',
  },
  {
    id: 1,
    slug: 'tu',
    tag: 'Tú',
    role: 'GỌNG KÍNH CẤP S',
    color: '#ff6b8b',
    skin: '#f1c2a0',
    startX: 224,
    startY: 548,
    baseH: 228,
    portraitSrc: './assets/tu_portrait.png?v=8',
    portraitInjuredSrc: './assets/tu_portrait_injured.png?v=8',
  },
  {
    id: 2,
    slug: 'tan',
    tag: 'Tân',
    role: 'ÁNH SÁNG R1',
    color: '#ffd94a',
    skin: '#ebb893',
    startX: 318,
    startY: 632,
    baseH: 226,
    portraitSrc: './assets/tan_portrait.png?v=8',
    portraitInjuredSrc: './assets/tan_portrait_injured.png?v=8',
  },
  {
    id: 3,
    slug: 'tung',
    tag: 'Tùng',
    role: 'CHIẾN BINH POLO',
    color: '#4de37e',
    skin: '#e8b38c',
    startX: 416,
    startY: 544,
    baseH: 228,
    portraitSrc: './assets/tung_portrait.png?v=8',
    portraitInjuredSrc: './assets/tung_portrait_injured.png?v=8',
  },
  {
    id: 4,
    slug: 'chung',
    tag: 'Chung',
    role: 'BÌNH TĨNH CẤP S',
    color: '#c084ff',
    skin: '#ecc09e',
    startX: 506,
    startY: 626,
    baseH: 230,
    portraitSrc: './assets/chung_portrait.png?v=8',
    portraitInjuredSrc: './assets/chung_portrait_injured.png?v=8',
  },
  {
    id: 5,
    slug: 'hieu',
    tag: 'Hiếu',
    role: 'TỐC ĐỘ R1',
    color: '#4de8ff',
    skin: '#efbda0',
    startX: 604,
    startY: 548,
    baseH: 224,
    portraitSrc: './assets/hieu_portrait.png?v=8',
    portraitInjuredSrc: './assets/hieu_portrait_injured.png?v=8',
  },
  {
    id: 6,
    slug: 'hoa',
    tag: 'Hoà',
    role: 'NỤ CƯỜI SẮT ĐÁ',
    color: '#ff9654',
    skin: '#e6b18b',
    startX: 696,
    startY: 632,
    baseH: 230,
    portraitSrc: './assets/hoa_portrait.png?v=8',
    portraitInjuredSrc: './assets/hoa_portrait_injured.png?v=8',
  },
  {
    id: 7,
    slug: 'tuan',
    tag: 'Tuấn',
    role: 'HẬU PHƯƠNG VỮNG',
    color: '#7daeff',
    skin: '#e9b796',
    startX: 794,
    startY: 552,
    baseH: 226,
    portraitSrc: './assets/tuan_portrait.png?v=8',
    portraitInjuredSrc: './assets/tuan_portrait_injured.png?v=8',
  },
  {
    id: 8,
    slug: 'hoan',
    tag: 'Hoàn',
    role: 'CHIẾN LƯỢC GIA',
    color: '#ff85d8',
    skin: '#f0c09f',
    startX: 876,
    startY: 626,
    baseH: 226,
    portraitSrc: './assets/hoan_portrait.png?v=8',
    portraitInjuredSrc: './assets/hoan_portrait_injured.png?v=8',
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
  screen: 'menu', // 'menu' | 'select' | 'chapters' | 'chapter1'
  time: 0,
  selectedIds: new Set(), // Default: NO characters selected until the player picks!
  selectPreviewId: 0,
  orion: {
    lit: 0,             // 0, 1, 2, or 3 thirds of Orion currently illuminated
    pending: 0,         // Completed challenges waiting to ignite 1/3 each upon returning to Stage Select
    segGlow: [0, 0, 0], // Smooth 0..1 glow progress per third for sweeping light animation
    igniteTimers: [],
    toastTimer: null,
  },
  hoveredCharId: -1,
  hoveringDeck: false,
  rescueMode: false,
  door: { openAmt: 0, state: 'closed', padlockPop: 0 },
  challenge: { active: false, phase: 'idle', timers: [], slotToCard: [0, 1, 2, 3, 4], pickedCardIdx: -1 },
  screenShake: 0,
  padlockSwing: 0,
  padlockVel: 0,
  wipe: { active: false, progress: 0, phase: 'in', onMid: null },
  bars: CAGE.barXs.map((x) => ({ x, shake: 0, phase: 0 })),
  chars: [],
  intro: {
    active: true,
    t: 0,
    camY: 0,
    revealed: false,
    vortexClosedSounded: false,
    victims: [],
    vortexMotes: [],
    shockwaves: [],
  },
  stageParticles: [],
  floatingTexts: [],
  steamPuffs: [],
  waterDrops: [],
  fxParticles: [],
  menuStars: [],
  menuFireflies: [],
  rpsCooldown: 1.5,
  talkCooldown: 2.4,
  escapeCooldown: 0.6,
};

// Pre-packed 9-character sprite atlas metadata (embedded inline = zero extra fetch round-trip!)
const ATLAS_META = {"0":{"standH":229,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":229,"anchorX":0.493},"walk1":{"x":121,"y":0,"w":79,"h":232,"anchorX":0.509},"walk2":{"x":202,"y":0,"w":147,"h":224,"anchorX":0.497},"walk3":{"x":351,"y":0,"w":91,"h":232,"anchorX":0.498},"idle_alt":{"x":444,"y":0,"w":124,"h":226,"anchorX":0.491},"talk":{"x":570,"y":0,"w":128,"h":232,"anchorX":0.387},"escape1":{"x":700,"y":0,"w":138,"h":220,"anchorX":0.507},"escape2":{"x":840,"y":0,"w":149,"h":202,"anchorX":0.497},"rps":{"x":991,"y":0,"w":162,"h":221,"anchorX":0.443},"hurt_walk0":{"x":1155,"y":0,"w":90,"h":229,"anchorX":0.480},"hurt_walk1":{"x":1247,"y":0,"w":88,"h":234,"anchorX":0.481},"ko":{"x":1337,"y":0,"w":185,"h":175,"anchorX":0.455}}},"1":{"standH":232,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":235,"anchorX":0.494},"walk1":{"x":121,"y":0,"w":80,"h":239,"anchorX":0.506},"walk2":{"x":203,"y":0,"w":147,"h":231,"anchorX":0.497},"walk3":{"x":352,"y":0,"w":91,"h":238,"anchorX":0.499},"idle_alt":{"x":445,"y":0,"w":95,"h":232,"anchorX":0.539},"talk":{"x":542,"y":0,"w":128,"h":238,"anchorX":0.384},"escape1":{"x":672,"y":0,"w":146,"h":226,"anchorX":0.505},"escape2":{"x":820,"y":0,"w":147,"h":207,"anchorX":0.495},"rps":{"x":969,"y":0,"w":162,"h":228,"anchorX":0.445},"hurt_walk0":{"x":1133,"y":0,"w":114,"h":227,"anchorX":0.546},"hurt_walk1":{"x":1249,"y":0,"w":89,"h":237,"anchorX":0.511},"ko":{"x":1340,"y":0,"w":185,"h":180,"anchorX":0.456}}},"2":{"standH":229,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":229,"anchorX":0.493},"walk1":{"x":121,"y":0,"w":78,"h":232,"anchorX":0.514},"walk2":{"x":201,"y":0,"w":147,"h":225,"anchorX":0.496},"walk3":{"x":350,"y":0,"w":91,"h":232,"anchorX":0.497},"idle_alt":{"x":443,"y":0,"w":89,"h":231,"anchorX":0.503},"talk":{"x":534,"y":0,"w":128,"h":231,"anchorX":0.387},"escape1":{"x":664,"y":0,"w":138,"h":220,"anchorX":0.507},"escape2":{"x":804,"y":0,"w":149,"h":200,"anchorX":0.497},"rps":{"x":955,"y":0,"w":163,"h":220,"anchorX":0.446},"hurt_walk0":{"x":1120,"y":0,"w":116,"h":223,"anchorX":0.523},"hurt_walk1":{"x":1238,"y":0,"w":88,"h":234,"anchorX":0.487},"ko":{"x":1328,"y":0,"w":185,"h":174,"anchorX":0.455}}},"3":{"standH":229,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":232,"anchorX":0.494},"walk1":{"x":121,"y":0,"w":78,"h":235,"anchorX":0.517},"walk2":{"x":201,"y":0,"w":147,"h":228,"anchorX":0.497},"walk3":{"x":350,"y":0,"w":91,"h":235,"anchorX":0.499},"idle_alt":{"x":443,"y":0,"w":124,"h":229,"anchorX":0.492},"talk":{"x":569,"y":0,"w":128,"h":234,"anchorX":0.387},"escape1":{"x":699,"y":0,"w":138,"h":224,"anchorX":0.506},"escape2":{"x":839,"y":0,"w":149,"h":205,"anchorX":0.496},"rps":{"x":990,"y":0,"w":163,"h":224,"anchorX":0.447},"hurt_walk0":{"x":1155,"y":0,"w":124,"h":219,"anchorX":0.536},"hurt_walk1":{"x":1281,"y":0,"w":88,"h":237,"anchorX":0.487},"ko":{"x":1371,"y":0,"w":185,"h":178,"anchorX":0.456}}},"4":{"standH":229,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":232,"anchorX":0.493},"walk1":{"x":121,"y":0,"w":79,"h":235,"anchorX":0.510},"walk2":{"x":202,"y":0,"w":147,"h":229,"anchorX":0.497},"walk3":{"x":351,"y":0,"w":91,"h":235,"anchorX":0.499},"idle_alt":{"x":444,"y":0,"w":91,"h":229,"anchorX":0.510},"talk":{"x":537,"y":0,"w":128,"h":234,"anchorX":0.387},"escape1":{"x":667,"y":0,"w":138,"h":224,"anchorX":0.506},"escape2":{"x":807,"y":0,"w":149,"h":205,"anchorX":0.496},"rps":{"x":958,"y":0,"w":171,"h":224,"anchorX":0.430},"hurt_walk0":{"x":1131,"y":0,"w":120,"h":225,"anchorX":0.566},"hurt_walk1":{"x":1253,"y":0,"w":94,"h":231,"anchorX":0.474},"ko":{"x":1349,"y":0,"w":185,"h":177,"anchorX":0.455}}},"5":{"standH":231,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":234,"anchorX":0.495},"walk1":{"x":121,"y":0,"w":80,"h":237,"anchorX":0.505},"walk2":{"x":203,"y":0,"w":147,"h":230,"anchorX":0.498},"walk3":{"x":352,"y":0,"w":91,"h":237,"anchorX":0.499},"idle_alt":{"x":445,"y":0,"w":124,"h":231,"anchorX":0.493},"talk":{"x":571,"y":0,"w":128,"h":237,"anchorX":0.387},"escape1":{"x":701,"y":0,"w":138,"h":225,"anchorX":0.506},"escape2":{"x":841,"y":0,"w":149,"h":206,"anchorX":0.496},"rps":{"x":992,"y":0,"w":162,"h":226,"anchorX":0.445},"hurt_walk0":{"x":1156,"y":0,"w":121,"h":230,"anchorX":0.550},"hurt_walk1":{"x":1279,"y":0,"w":95,"h":233,"anchorX":0.462},"ko":{"x":1376,"y":0,"w":185,"h":179,"anchorX":0.456}}},"6":{"standH":230,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":232,"anchorX":0.494},"walk1":{"x":121,"y":0,"w":80,"h":235,"anchorX":0.502},"walk2":{"x":203,"y":0,"w":147,"h":228,"anchorX":0.496},"walk3":{"x":352,"y":0,"w":91,"h":235,"anchorX":0.498},"idle_alt":{"x":445,"y":0,"w":124,"h":230,"anchorX":0.490},"talk":{"x":571,"y":0,"w":128,"h":235,"anchorX":0.385},"escape1":{"x":701,"y":0,"w":138,"h":225,"anchorX":0.506},"escape2":{"x":841,"y":0,"w":149,"h":205,"anchorX":0.497},"rps":{"x":992,"y":0,"w":167,"h":224,"anchorX":0.442},"hurt_walk0":{"x":1161,"y":0,"w":121,"h":222,"anchorX":0.522},"hurt_walk1":{"x":1284,"y":0,"w":85,"h":235,"anchorX":0.479},"ko":{"x":1371,"y":0,"w":185,"h":177,"anchorX":0.456}}},"7":{"standH":228,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":232,"anchorX":0.493},"walk1":{"x":121,"y":0,"w":79,"h":235,"anchorX":0.510},"walk2":{"x":202,"y":0,"w":147,"h":227,"anchorX":0.496},"walk3":{"x":351,"y":0,"w":91,"h":235,"anchorX":0.498},"idle_alt":{"x":444,"y":0,"w":94,"h":228,"anchorX":0.504},"talk":{"x":540,"y":0,"w":128,"h":234,"anchorX":0.385},"escape1":{"x":670,"y":0,"w":138,"h":224,"anchorX":0.507},"escape2":{"x":810,"y":0,"w":150,"h":204,"anchorX":0.501},"rps":{"x":962,"y":0,"w":163,"h":224,"anchorX":0.448},"hurt_walk0":{"x":1127,"y":0,"w":116,"h":225,"anchorX":0.541},"hurt_walk1":{"x":1245,"y":0,"w":87,"h":234,"anchorX":0.477},"ko":{"x":1334,"y":0,"w":185,"h":177,"anchorX":0.454}}},"8":{"standH":231,"frames":{"walk0":{"x":0,"y":0,"w":119,"h":232,"anchorX":0.495},"walk1":{"x":121,"y":0,"w":80,"h":235,"anchorX":0.505},"walk2":{"x":203,"y":0,"w":147,"h":228,"anchorX":0.497},"walk3":{"x":352,"y":0,"w":91,"h":235,"anchorX":0.500},"idle_alt":{"x":445,"y":0,"w":90,"h":228,"anchorX":0.509},"talk":{"x":537,"y":0,"w":128,"h":233,"anchorX":0.388},"escape1":{"x":667,"y":0,"w":138,"h":224,"anchorX":0.506},"escape2":{"x":807,"y":0,"w":149,"h":204,"anchorX":0.496},"rps":{"x":958,"y":0,"w":162,"h":224,"anchorX":0.444},"hurt_walk0":{"x":1122,"y":0,"w":93,"h":231,"anchorX":0.476},"hurt_walk1":{"x":1217,"y":0,"w":87,"h":237,"anchorX":0.489},"ko":{"x":1306,"y":0,"w":185,"h":177,"anchorX":0.456}}}};

const assets = {
  menuBg: null,
  stageBg: null,
  atlases: {}, // atlases[id] = single HTMLImageElement holding all 12 frames for character id
};

function loadImagePersistent(src, onSuccess, attempt = 0) {
  let settled = false;
  const img = new Image();
  const retry = () => {
    if (attempt < 6) {
      setTimeout(() => loadImagePersistent(src, onSuccess, attempt + 1), 1200 * (attempt + 1));
    }
  };
  const timer = setTimeout(() => {
    if (settled) return;
    settled = true;
    retry();
  }, 12000);
  img.onload = () => {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    if (img.naturalWidth > 0) onSuccess(img);
    else retry();
  };
  img.onerror = () => {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    retry();
  };
  img.src = attempt === 0 ? src : `${src}?r=${attempt}`;
}

function loadAllAssets() {
  // ONLY 11 total independent parallel image loads — ZERO blocking, ZERO waterfall, ZERO meta fetch!
  loadImagePersistent('./assets/menu_bg.jpg?v=11', (img) => { assets.menuBg = img; });
  loadImagePersistent('./assets/stage_jail_bg.jpg?v=8', (img) => { assets.stageBg = img; });
  for (const r of ROSTER) {
    loadImagePersistent(`./assets/anims/${r.slug}_atlas.png?v=8`, (img) => {
      assets.atlases[r.id] = img;
    });
  }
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

let wipeFailsafeTimer = null;

function applyScreenSwitch(targetScreen, onReady = null) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('screen-active'));
  const el = document.getElementById(`screen-${targetScreen}`);
  if (el) el.classList.add('screen-active');
  state.screen = targetScreen;
  if (onReady) onReady();
}

function switchScreenWithWipe(targetScreen, onReady = null) {
  // Never deadlock if a previous wipe was interrupted or stuck!
  if (wipeFailsafeTimer) {
    clearTimeout(wipeFailsafeTimer);
    wipeFailsafeTimer = null;
  }
  let midDone = false;
  const runMidOnce = () => {
    if (midDone) return;
    midDone = true;
    applyScreenSwitch(targetScreen, onReady);
  };

  state.wipe.active = true;
  state.wipe.phase = 'in';
  state.wipe.progress = 0;
  state.wipe.onMid = runMidOnce;

  // Failsafe guarantees screen ALWAYS switches even if rAF is throttled/backgrounded
  wipeFailsafeTimer = setTimeout(() => {
    runMidOnce();
    state.wipe.active = false;
    wipeFailsafeTimer = null;
  }, 850);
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
        if (wipeFailsafeTimer) {
          clearTimeout(wipeFailsafeTimer);
          wipeFailsafeTimer = null;
        }
      }
    }
  }
}

// ============================================================================
// BLUE VORTEX INTRO + CAMERA PAN + MAIN MENU AMBIENT RENDERING (NO CHARS ON MENU)
// ============================================================================
const menuCanvas = document.getElementById('menu-canvas');
const menuCtx = menuCanvas.getContext('2d');
menuCtx.imageSmoothingEnabled = false;

const chaptersCanvas = document.getElementById('chapters-canvas');
const chaptersCtx = chaptersCanvas.getContext('2d');
chaptersCtx.imageSmoothingEnabled = false;

const selectCanvas = document.getElementById('select-canvas');
const selectCtx = selectCanvas ? selectCanvas.getContext('2d') : null;
if (selectCtx) selectCtx.imageSmoothingEnabled = false;

const selectPreviewCanvas = document.getElementById('select-preview-canvas');
const selectPreviewCtx = selectPreviewCanvas ? selectPreviewCanvas.getContext('2d') : null;
if (selectPreviewCtx) selectPreviewCtx.imageSmoothingEnabled = false;

function getActiveRoster() {
  const chosen = ROSTER.filter((r) => state.selectedIds.has(r.id));
  return chosen.length > 0 ? chosen : [ROSTER[0]];
}

function getCharById(id) {
  return state.chars.find((c) => c.id === id);
}

const INTRO_SKY_H = 560; // Seamless high night sky above menu_bg.jpg (camY: 0 -> 560)
const VORTEX_CX = VIEW_W / 2;
const VORTEX_CY = 355;
const INTRO_PAN_START = 3.95;
const INTRO_PAN_END = 5.55;
const INTRO_REVEAL_AT = 5.05;
const INTRO_CRY_LINES = ['Áaaa!', 'Xoáy gì vậy?!', 'Cứu với!', 'Khônggg!', 'Cuốn vào rồi!', 'Orionnn!', 'Giữ tui lại!', 'Rơi kính mất!', 'Áaa cứu team!'];

function easeInOutCubic(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function initMenuAmbience() {
  // Stars spanning BOTH the upper intro cosmos (y=0..560) and the vast Milky Way Main Menu!
  state.menuStars = [];
  for (let i = 0; i < 165; i++) {
    state.menuStars.push({
      x: 16 + Math.random() * (VIEW_W - 32),
      y: 12 + Math.random() * (INTRO_SKY_H + VIEW_H - 24),
      phase: Math.random() * Math.PI * 2,
      speed: 1.5 + Math.random() * 2.8,
      size: Math.random() < 0.22 ? 4 : 2,
      tint: Math.random() < 0.35 ? '#9eeeff' : Math.random() < 0.5 ? '#ffe6f7' : '#fff8d6',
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
}

function startIntroSequence() {
  const menuEl = document.getElementById('screen-menu');
  if (menuEl) {
    menuEl.classList.add('intro-playing');
    menuEl.classList.remove('intro-revealing');
  }

  // 9 Orion heroes starting in a dramatic ring around the giant blue vortex, pulled inward one by one!
  const victims = ROSTER.map((r, i) => ({
    id: r.id,
    tag: r.tag,
    cry: INTRO_CRY_LINES[i % INTRO_CRY_LINES.length],
    delay: 0.32 + i * 0.16,
    duration: 1.92,
    startAngle: -Math.PI * 0.88 + (i * Math.PI * 2) / ROSTER.length,
    startRadius: 485 + (i % 2) * 58,
    swallowed: false,
    trail: [],
  }));

  const motes = [];
  for (let i = 0; i < 92; i++) {
    motes.push({
      angle: Math.random() * Math.PI * 2,
      radius: 26 + Math.random() * 390,
      speedR: 110 + Math.random() * 170,
      size: Math.random() < 0.35 ? 6 : 4,
      color: ['#0e49e8', '#1d84ff', '#3cd6ff', '#a8f8ff', '#ffffff'][i % 5],
    });
  }

  state.intro = {
    active: true,
    t: 0,
    camY: 0,
    revealed: false,
    vortexClosedSounded: false,
    victims,
    vortexMotes: motes,
    shockwaves: [],
  };
}

function finishIntroImmediately() {
  state.intro.active = false;
  state.intro.t = INTRO_PAN_END + 1;
  state.intro.camY = INTRO_SKY_H;
  state.intro.revealed = true;
  const menuEl = document.getElementById('screen-menu');
  if (menuEl) {
    menuEl.classList.remove('intro-playing');
    menuEl.classList.add('intro-revealing');
  }
}

// Strict uniform native-sheet pixel scaling from single character atlas -> ZERO missing frames & ZERO head popping!
function drawSpriteFrame(ctx, charId, frameKey, footX, footY, targetH, facing = 1, extraScaleX = 1, extraScaleY = 1) {
  const atlas = assets.atlases[charId];
  const charMeta = ATLAS_META[charId];
  const frame = charMeta?.frames?.[frameKey] || charMeta?.frames?.walk1;
  if (!atlas || !atlas.naturalWidth || !frame) return { drawW: 80, drawH: targetH };

  const pxScale = targetH / (charMeta.standH || 234);
  const drawH = Math.round(frame.h * pxScale);
  const drawW = Math.round(frame.w * pxScale);

  ctx.save();
  ctx.translate(Math.round(footX), Math.round(footY));
  ctx.scale(facing * extraScaleX, extraScaleY);
  ctx.drawImage(
    atlas,
    frame.x,
    frame.y,
    frame.w,
    frame.h,
    Math.round(-drawW * frame.anchorX),
    -drawH,
    drawW,
    drawH
  );
  ctx.restore();

  return { drawW, drawH };
}

function drawBlueVortex(ctx, cx, cy, maxR, t, alpha = 1) {
  if (maxR <= 3 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // 1) Deep layered electric-blue pixel glow halo
  const haloGrad = ctx.createRadialGradient(cx, cy, maxR * 0.04, cx, cy, maxR * 1.45);
  haloGrad.addColorStop(0, 'rgba(215, 252, 255, 0.95)');
  haloGrad.addColorStop(0.16, 'rgba(32, 210, 255, 0.85)');
  haloGrad.addColorStop(0.45, 'rgba(18, 82, 230, 0.62)');
  haloGrad.addColorStop(0.78, 'rgba(7, 24, 96, 0.32)');
  haloGrad.addColorStop(1, 'rgba(6, 14, 52, 0)');
  ctx.fillStyle = haloGrad;
  ctx.fillRect(Math.round(cx - maxR * 1.5), Math.round(cy - maxR * 1.5), Math.round(maxR * 3), Math.round(maxR * 3));

  // 2) Concentric quantized pixel depth rings (outer bright -> deep funnel -> glowing inner rim -> dark abyss)
  const rings = [
    { frac: 1.0, col: '#0b2a7d' },
    { frac: 0.86, col: '#1144ba' },
    { frac: 0.72, col: '#1868e8' },
    { frac: 0.58, col: '#1e95ff' },
    { frac: 0.44, col: '#1250c4' },
    { frac: 0.31, col: '#09266e' },
    { frac: 0.2, col: '#04123b' },
    { frac: 0.11, col: '#02071c' },
  ];
  for (const r of rings) {
    const rad = Math.round(maxR * r.frac);
    const pulse = 1 + Math.sin(t * 7 - r.frac * 8) * 0.035;
    ctx.fillStyle = r.col;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rad * pulse, rad * 0.84 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3) 7 Twisting logarithmic pixel spiral arms plunging into the deep core!
  const arms = 7;
  const steps = 28;
  for (let a = 0; a < arms; a++) {
    const baseAng = (a * Math.PI * 2) / arms + t * 3.8;
    for (let s = 0; s < steps; s++) {
      const f = s / (steps - 1); // 0 = outer edge, 1 = deep core
      const r = maxR * (1.02 - f * 0.94);
      const twist = baseAng + f * 4.4;
      const px = cx + Math.cos(twist) * r;
      const py = cy + Math.sin(twist) * r * 0.84;
      const block = Math.max(4, Math.round((1 - f * 0.55) * 14));
      if (f < 0.25) ctx.fillStyle = '#196eff';
      else if (f < 0.55) ctx.fillStyle = '#33c3ff';
      else if (f < 0.82) ctx.fillStyle = '#8ef5ff';
      else ctx.fillStyle = '#e8ffff';
      ctx.fillRect(Math.round(px - block / 2), Math.round(py - block / 2), block, block);
    }
  }

  // 4) Deep abyssal pupil + blinding electric-cyan inner rim
  const coreR = Math.max(6, maxR * 0.14);
  ctx.strokeStyle = '#9cf8ff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(cx, cy, coreR * 1.35, coreR * 1.15, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.ellipse(cx, cy, coreR, coreR * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();

  // 5) Crisp pixel lightning crackles around the swirling vortex
  const boltCount = 3;
  ctx.strokeStyle = '#c8fbff';
  ctx.lineWidth = 3;
  for (let b = 0; b < boltCount; b++) {
    const ang = t * 5.2 + b * 2.1 + Math.floor(t * 10) * 0.4;
    const r0 = maxR * 0.35;
    const r1 = maxR * 1.05;
    ctx.beginPath();
    for (let k = 0; k <= 4; k++) {
      const f = k / 4;
      const rk = lerp(r0, r1, f);
      const jitter = k === 0 || k === 4 ? 0 : Math.sin(t * 40 + k * 7 + b) * 16;
      const bx = Math.round(cx + Math.cos(ang + f * 0.7) * rk + jitter);
      const by = Math.round(cy + Math.sin(ang + f * 0.7) * rk * 0.84 + jitter * 0.6);
      if (k === 0) ctx.moveTo(bx, by);
      else ctx.lineTo(bx, by);
    }
    ctx.stroke();
  }

  ctx.restore();
}

function drawMenuScene(dt) {
  const intro = state.intro;

  // Advance intro timeline
  if (intro.active) {
    intro.t += dt;
    const t = intro.t;

    // Update inward-spiraling blue vortex particles
    for (const m of intro.vortexMotes) {
      m.radius -= m.speedR * dt;
      m.angle += (2.4 + 260 / Math.max(30, m.radius)) * dt;
      if (m.radius < 12) {
        m.radius = 280 + Math.random() * 190;
        m.angle = Math.random() * Math.PI * 2;
      }
    }

    // Update shockwaves
    for (let i = intro.shockwaves.length - 1; i >= 0; i--) {
      const sw = intro.shockwaves[i];
      sw.life -= dt;
      sw.r += sw.speed * dt;
      if (sw.life <= 0) intro.shockwaves.splice(i, 1);
    }

    // Trigger collapse shockwave right after all 6 heroes get sucked in
    if (t >= 3.55 && !intro.vortexClosedSounded) {
      intro.vortexClosedSounded = true;
      audio.playVortexClose();
      intro.shockwaves.push({ r: 24, speed: 520, life: 0.55, maxLife: 0.55, color: '#8ef5ff' });
    }

    // Camera pans smoothly downward from upper night sky (0) to rooftop Main Menu (INTRO_SKY_H)
    if (t >= INTRO_PAN_START) {
      const panProg = (t - INTRO_PAN_START) / (INTRO_PAN_END - INTRO_PAN_START);
      intro.camY = INTRO_SKY_H * easeInOutCubic(panProg);
    } else {
      intro.camY = 0;
    }

    // Reveal Main Menu UI slowly as camera settles onto the rooftop
    if (t >= INTRO_REVEAL_AT && !intro.revealed) {
      intro.revealed = true;
      audio.playMenuReveal();
      const menuEl = document.getElementById('screen-menu');
      if (menuEl) {
        menuEl.classList.remove('intro-playing');
        menuEl.classList.add('intro-revealing');
      }
    }

    if (t >= INTRO_PAN_END + 0.9) {
      intro.active = false;
      intro.camY = INTRO_SKY_H;
    }
  } else {
    intro.camY = INTRO_SKY_H;
  }

  menuCtx.clearRect(0, 0, VIEW_W, VIEW_H);
  menuCtx.save();
  menuCtx.translate(0, -Math.round(intro.camY));

  // 1) Seamless deep-space upper cosmos above the Milky Way galaxy (worldY = 0..INTRO_SKY_H + 20)
  const skyGrad = menuCtx.createLinearGradient(0, 0, 0, INTRO_SKY_H + 20);
  skyGrad.addColorStop(0, '#040615');
  skyGrad.addColorStop(0.55, '#070c24');
  skyGrad.addColorStop(1, '#090e2b');
  menuCtx.fillStyle = skyGrad;
  menuCtx.fillRect(0, 0, VIEW_W, INTRO_SKY_H + 20);

  // 2) Vast Milky Way Galaxy Main Menu background below upper sky (worldY = INTRO_SKY_H..INTRO_SKY_H+756)
  if (assets.menuBg) {
    menuCtx.drawImage(assets.menuBg, 0, INTRO_SKY_H, VIEW_W, VIEW_H);
  } else {
    menuCtx.fillStyle = '#090e2b';
    menuCtx.fillRect(0, INTRO_SKY_H, VIEW_W, VIEW_H);
  }

  // Soft seamless cosmic horizon blend across the join at worldY = INTRO_SKY_H
  const seamGrad = menuCtx.createLinearGradient(0, INTRO_SKY_H - 50, 0, INTRO_SKY_H + 90);
  seamGrad.addColorStop(0, 'rgba(9, 14, 43, 0.72)');
  seamGrad.addColorStop(0.45, 'rgba(9, 14, 43, 0.38)');
  seamGrad.addColorStop(1, 'rgba(9, 14, 43, 0)');
  menuCtx.fillStyle = seamGrad;
  menuCtx.fillRect(0, INTRO_SKY_H - 50, VIEW_W, 140);

  // Gentle deep-space edge vignette so golden ORION title shines crisply
  const menuVignette = menuCtx.createLinearGradient(0, INTRO_SKY_H, 0, INTRO_SKY_H + VIEW_H);
  menuVignette.addColorStop(0, 'rgba(6, 7, 22, 0.28)');
  menuVignette.addColorStop(0.5, 'rgba(8, 6, 24, 0.10)');
  menuVignette.addColorStop(1, 'rgba(5, 4, 18, 0.32)');
  menuCtx.fillStyle = menuVignette;
  menuCtx.fillRect(0, INTRO_SKY_H, VIEW_W, VIEW_H);

  // 3) Twinkling pixel stars across both intro cosmos & Milky Way galaxy
  for (const s of state.menuStars) {
    const a = 0.2 + 0.8 * Math.abs(Math.sin(state.time * s.speed + s.phase));
    menuCtx.globalAlpha = a;
    menuCtx.fillStyle = s.tint;
    menuCtx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
  }
  menuCtx.globalAlpha = 1;

  // 4) Periodic crisp pixel shooting stars gliding diagonally across the vast galaxy!
  const meteorCycle = state.time % 5.4;
  if (meteorCycle < 0.72) {
    const p = meteorCycle / 0.72;
    const mx = 1080 - p * 460;
    const my = INTRO_SKY_H + 74 + p * 215;
    const alpha = Math.sin(p * Math.PI);
    menuCtx.save();
    menuCtx.globalAlpha = alpha * 0.9;
    for (let k = 0; k < 8; k++) {
      menuCtx.fillStyle = k < 2 ? '#ffffff' : k < 5 ? '#7cf2ff' : '#5e7bff';
      const sz = Math.max(2, 6 - Math.floor(k * 0.6));
      menuCtx.fillRect(Math.round(mx + k * 11), Math.round(my - k * 5), sz, sz);
    }
    menuCtx.restore();
  }

  // 5) Floating neon fireflies on the rooftop scene
  for (const f of state.menuFireflies) {
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    if (f.y < 60) {
      f.y = 700;
      f.x = 120 + Math.random() * 1100;
    }
    if (f.x < 0) f.x = VIEW_W;
    if (f.x > VIEW_W) f.x = 0;
    const a = 0.28 + 0.62 * Math.abs(Math.sin(state.time * 3 + f.phase));
    menuCtx.globalAlpha = a;
    menuCtx.fillStyle = f.color;
    menuCtx.fillRect(Math.round(f.x), Math.round(INTRO_SKY_H + f.y), 4, 4);
  }
  menuCtx.globalAlpha = 1;

  // 6) BLUE DEEP VORTEX & 6 HEROES GETTING SUCKED IN (visible while intro sky is in view!)
  if (intro.active && intro.t < 4.5) {
    const t = intro.t;
    let vortexRadius = 0;
    let vortexAlpha = 1;

    if (t < 0.95) {
      vortexRadius = 255 * easeInOutCubic(t / 0.95);
    } else if (t < 3.55) {
      vortexRadius = 255 + Math.sin(t * 7) * 10;
    } else if (t < 4.25) {
      const closeP = (t - 3.55) / 0.7;
      vortexRadius = 255 * Math.pow(1 - closeP, 2.2);
      vortexAlpha = 1 - closeP;
    }

    drawBlueVortex(menuCtx, VORTEX_CX, VORTEX_CY, vortexRadius, t, vortexAlpha);

    // Spiraling blue vortex debris motes
    if (vortexAlpha > 0.05) {
      menuCtx.globalAlpha = vortexAlpha * 0.85;
      for (const m of intro.vortexMotes) {
        const mx = Math.round(VORTEX_CX + Math.cos(m.angle) * m.radius);
        const my = Math.round(VORTEX_CY + Math.sin(m.angle) * m.radius * 0.84);
        menuCtx.fillStyle = m.color;
        menuCtx.fillRect(mx, my, m.size, m.size);
      }
      menuCtx.globalAlpha = 1;
    }

    // Draw the 6 heroes getting pulled & spun deep into the blue vortex!
    for (const v of intro.victims) {
      if (v.swallowed) continue;
      const localT = t - v.delay;
      if (localT < 0) {
        // Hovering alarmed near outer rim right before the pull grabs them!
        const r = v.startRadius;
        const x = VORTEX_CX + Math.cos(v.startAngle) * r;
        const y = VORTEX_CY + Math.sin(v.startAngle) * r * 0.62;
        const wobble = Math.sin(t * 14 + v.id) * 6;
        drawSpriteFrame(menuCtx, v.id, 'escape1', x, y + 80 + wobble, 170, x < VORTEX_CX ? 1 : -1);
        continue;
      }

      const p = clamp(localT / v.duration, 0, 1);
      if (p >= 1) {
        v.swallowed = true;
        audio.playVortexSuck(v.id);
        intro.shockwaves.push({ r: 10, speed: 320, life: 0.32, maxLife: 0.32, color: '#54f5ff' });
        continue;
      }

      // Accelerating inward spiral pull into the deep core!
      const pullEase = Math.pow(p, 1.55);
      const radius = v.startRadius * (1 - pullEase);
      const angle = v.startAngle + p * 6.8 + pullEase * 4.5;
      const x = VORTEX_CX + Math.cos(angle) * radius;
      const y = VORTEX_CY + Math.sin(angle) * radius * 0.78;
      const scale = Math.max(0.06, 1 - Math.pow(p, 1.25) * 0.94);
      const spinRot = p * 9.5 * (v.id % 2 === 0 ? 1 : -1);

      // Save cyan pixel trail behind hero being pulled in
      v.trail.push({ x, y, scale });
      if (v.trail.length > 7) v.trail.shift();

      for (let ti = 0; ti < v.trail.length; ti++) {
        const tp = v.trail[ti];
        const ta = ((ti + 1) / v.trail.length) * 0.38;
        const sz = Math.max(4, Math.round(14 * tp.scale));
        menuCtx.fillStyle = `rgba(64, 224, 255, ${ta.toFixed(2)})`;
        menuCtx.fillRect(Math.round(tp.x - sz / 2), Math.round(tp.y - sz / 2), sz, sz);
      }

      const frameKey = Math.floor(t * 4 + v.id) % 2 === 0 ? 'escape1' : 'hurt_walk0';
      menuCtx.save();
      menuCtx.translate(Math.round(x), Math.round(y));
      menuCtx.rotate(spinRot);
      menuCtx.globalAlpha = clamp((1 - p) * 2.4, 0, 1);
      // Slight cyan vortex glow tint as they get deep inside
      if (p > 0.55) {
        menuCtx.filter = `brightness(${(1 + (p - 0.55) * 1.6).toFixed(2)}) drop-shadow(0 0 8px #38f6ff)`;
      }
      const spriteH = Math.round(176 * scale);
      drawSpriteFrame(menuCtx, v.id, frameKey, 0, Math.round(spriteH * 0.5), spriteH, 1);
      menuCtx.filter = 'none';
      menuCtx.restore();

      // Panicked pixel cry bubble during first half of being pulled in!
      if (p > 0.05 && p < 0.52) {
        drawPixelSpeechBubble(menuCtx, x, y - 82 * scale, v.cry, 'escape', VIEW_W);
      }
    }

    // Expanding cyan shockwave rings when characters vanish & vortex shuts
    for (const sw of intro.shockwaves) {
      const a = Math.max(0, sw.life / sw.maxLife);
      menuCtx.save();
      menuCtx.globalAlpha = a;
      menuCtx.strokeStyle = sw.color;
      menuCtx.lineWidth = 6;
      menuCtx.beginPath();
      menuCtx.ellipse(VORTEX_CX, VORTEX_CY, sw.r, sw.r * 0.84, 0, 0, Math.PI * 2);
      menuCtx.stroke();
      menuCtx.restore();
    }
  }

  menuCtx.restore();
}

function drawSelectScene(dt) {
  if (selectCtx) {
    selectCtx.clearRect(0, 0, VIEW_W, VIEW_H);
    if (assets.menuBg) {
      selectCtx.drawImage(assets.menuBg, 0, 0, VIEW_W, VIEW_H);
    }
    selectCtx.fillStyle = 'rgba(10, 7, 24, 0.80)';
    selectCtx.fillRect(0, 0, VIEW_W, VIEW_H);

    // Subtle moving retro cyber grid lines in background
    selectCtx.strokeStyle = 'rgba(44, 246, 255, 0.08)';
    selectCtx.lineWidth = 2;
    const shift = (state.time * 24) % 48;
    for (let x = -48; x < VIEW_W + 48; x += 48) {
      selectCtx.beginPath();
      selectCtx.moveTo(x + shift, 0);
      selectCtx.lineTo(x + shift, VIEW_H);
      selectCtx.stroke();
    }
    for (let y = 0; y < VIEW_H; y += 48) {
      selectCtx.beginPath();
      selectCtx.moveTo(0, y);
      selectCtx.lineTo(VIEW_W, y);
      selectCtx.stroke();
    }

    for (const f of state.menuFireflies) {
      f.y -= 12 * dt;
      if (f.y < 0) f.y = VIEW_H;
      selectCtx.fillStyle = f.color;
      selectCtx.globalAlpha = 0.5;
      selectCtx.fillRect(Math.round(f.x), Math.round(f.y), 4, 4);
    }
    selectCtx.globalAlpha = 1;
  }

  // Live animated pixel character turntable preview on the right showcase panel!
  if (selectPreviewCtx) {
    const pw = selectPreviewCanvas.width;
    const ph = selectPreviewCanvas.height;
    const hero = ROSTER[state.selectPreviewId] || ROSTER[0];
    const isIn = state.selectedIds.has(hero.id);

    selectPreviewCtx.clearRect(0, 0, pw, ph);

    // Neon spotlight cone from top
    const spot = selectPreviewCtx.createLinearGradient(0, 0, 0, ph);
    spot.addColorStop(0, isIn ? 'rgba(94, 203, 255, 0.24)' : 'rgba(130, 120, 165, 0.10)');
    spot.addColorStop(1, 'rgba(12, 9, 26, 0)');
    selectPreviewCtx.fillStyle = spot;
    selectPreviewCtx.beginPath();
    selectPreviewCtx.moveTo(pw * 0.28, 0);
    selectPreviewCtx.lineTo(pw * 0.72, 0);
    selectPreviewCtx.lineTo(pw * 0.96, ph);
    selectPreviewCtx.lineTo(pw * 0.04, ph);
    selectPreviewCtx.closePath();
    selectPreviewCtx.fill();

    // Glowing 2.5D arcade pedestal ring under feet
    const pedY = 232;
    selectPreviewCtx.save();
    selectPreviewCtx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    selectPreviewCtx.beginPath();
    selectPreviewCtx.ellipse(pw / 2, pedY + 2, 74, 18, 0, 0, Math.PI * 2);
    selectPreviewCtx.fill();

    selectPreviewCtx.strokeStyle = isIn ? hero.color : '#59527a';
    selectPreviewCtx.lineWidth = 4;
    selectPreviewCtx.beginPath();
    selectPreviewCtx.ellipse(pw / 2, pedY, 70, 16, 0, 0, Math.PI * 2);
    selectPreviewCtx.stroke();

    selectPreviewCtx.strokeStyle = isIn ? '#fff6a8' : '#7b739c';
    selectPreviewCtx.lineWidth = 2;
    selectPreviewCtx.setLineDash([10, 8]);
    selectPreviewCtx.lineDashOffset = -state.time * 42;
    selectPreviewCtx.beginPath();
    selectPreviewCtx.ellipse(pw / 2, pedY, 86, 20, 0, 0, Math.PI * 2);
    selectPreviewCtx.stroke();
    selectPreviewCtx.restore();

    // Cycle smoothly between cheerful idle & brisk arcade walk stride!
    const cycle = state.time % 4.6;
    let frameKey = 'idle_alt';
    let bobY = 0;
    if (cycle < 1.6) {
      frameKey = 'idle_alt';
      bobY = Math.sin(state.time * 5) * 2;
    } else if (cycle < 3.6) {
      const idx = Math.floor(state.time * 4.75) % 4;
      frameKey = `walk${idx}`;
      bobY = idx % 2 === 1 ? -3 : 0;
    } else {
      frameKey = Math.floor(state.time * 3.2) % 2 === 0 ? 'rps' : 'talk';
      bobY = -Math.abs(Math.sin(state.time * 7)) * 6;
    }

    selectPreviewCtx.save();
    if (!isIn) selectPreviewCtx.filter = 'grayscale(0.75) brightness(0.72)';
    drawSpriteFrame(selectPreviewCtx, hero.id, frameKey, pw / 2, pedY - 2 + bobY, 188, 1);
    selectPreviewCtx.filter = 'none';
    selectPreviewCtx.restore();
  }
}

function buildPlayerSelectGrid() {
  const grid = document.getElementById('player-select-grid');
  if (!grid) return;
  grid.innerHTML = '';

  ROSTER.forEach((hero) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'select-hero-card';
    btn.id = `select-card-${hero.id}`;
    btn.style.setProperty('--hero-color', hero.color);
    btn.innerHTML = `
      <div class="select-hero-portrait">
        <img src="${hero.portraitSrc}" alt="${hero.tag}" />
        <span class="select-check-seal" id="select-seal-${hero.id}">✓</span>
      </div>
      <div class="select-hero-info">
        <div class="select-hero-name">${hero.tag}</div>
        <div class="select-hero-role">${hero.role}</div>
        <div class="select-hero-badge" id="select-badge-${hero.id}">✓ THAM GIA</div>
      </div>
    `;

    btn.addEventListener('mouseenter', () => {
      state.selectPreviewId = hero.id;
      audio.playHover();
      refreshPlayerSelectUi();
    });

    btn.addEventListener('click', () => {
      state.selectPreviewId = hero.id;
      if (state.selectedIds.has(hero.id)) {
        state.selectedIds.delete(hero.id);
        audio.playSelectToggle(false);
        triggerButtonFX(btn, ['#7f76a8', '#ffffff']);
      } else {
        state.selectedIds.add(hero.id);
        audio.playSelectToggle(true);
        triggerButtonFX(btn, [hero.color, '#5cff9a', '#fff59d', '#ffffff']);
      }
      refreshPlayerSelectUi();
      syncChapter1Preview();
    });

    grid.appendChild(btn);
  });

  refreshPlayerSelectUi();
}

function refreshPlayerSelectUi() {
  ROSTER.forEach((hero) => {
    const card = document.getElementById(`select-card-${hero.id}`);
    const seal = document.getElementById(`select-seal-${hero.id}`);
    const badge = document.getElementById(`select-badge-${hero.id}`);
    const isIn = state.selectedIds.has(hero.id);
    if (card) {
      card.classList.toggle('is-unselected', !isIn);
      card.classList.toggle('is-focused', state.selectPreviewId === hero.id);
    }
    if (seal) seal.textContent = isIn ? '✓' : '✕';
    if (badge) badge.textContent = isIn ? '✓ THAM GIA' : '✕ KHÔNG CHỌN';
  });

  const focused = ROSTER[state.selectPreviewId] || ROSTER[0];
  const focusedIn = state.selectedIds.has(focused.id);
  const nameEl = document.getElementById('select-preview-name');
  const roleEl = document.getElementById('select-preview-role');
  const statusEl = document.getElementById('select-preview-status');
  const countEl = document.getElementById('select-count-pill');
  const warnEl = document.getElementById('select-warning');
  const confirmBtn = document.getElementById('btn-select-confirm');

  if (nameEl) {
    nameEl.textContent = focused.tag;
    nameEl.style.color = focusedIn ? focused.color : '#a49ec4';
  }
  if (roleEl) roleEl.textContent = focused.role;
  if (statusEl) {
    statusEl.textContent = focusedIn ? '✓ ĐANG THAM GIA' : '○ KHÔNG THAM GIA';
    statusEl.classList.toggle('is-out', !focusedIn);
  }
  const n = state.selectedIds.size;
  if (countEl) countEl.textContent = `ĐÃ CHỌN: ${n} / ${ROSTER.length} THÀNH VIÊN`;
  if (warnEl && n > 0) warnEl.classList.add('hidden');
  if (confirmBtn) confirmBtn.classList.toggle('is-disabled', n === 0);
}

function syncChapter1Preview() {
  const active = getActiveRoster();
  const castEl = document.getElementById('chapter1-mini-cast');
  if (castEl) {
    castEl.innerHTML = active
      .map((r) => `<img src="${r.portraitSrc}" alt="${r.tag}" title="${r.tag}" />`)
      .join('');
  }
  const descEl = document.getElementById('chapter1-desc');
  if (descEl) {
    descEl.textContent = `${active.length} thành viên đang bị nhốt trong buồng tạm giam kiểu Mỹ. Quan sát họ tìm cách thoát, trò chuyện & tương tác!`;
  }
  const winSub = document.getElementById('team-win-sub');
  if (winSub) {
    winSub.textContent = `Cả ${active.length}/${active.length} thành viên đã thoát khỏi buồng tạm giam thành công!`;
  }
  const healBtn = document.getElementById('btn-heal-all');
  if (healBtn) {
    healBtn.title = `Hồi đầy 3/3 máu cho cả ${active.length} người`;
  }
}

// ============================================================================
// ORION CONSTELLATION MAP (3 THIRDS: BELT+LEGS -> TORSO+SHOULDERS -> CLUB+BOW)
// Exact astronomical geometry matching the Orion reference star chart!
// ============================================================================
const ORION_CX = 678;
const ORION_CY = 296;
const ORION_SX = 236;
const ORION_SY = 176;

const ORION_STARS = {
  // Part 1 (1/3): Belt, Sword M42 Nebula & Legs (Saiph + brilliant Rigel)
  alnitak:    { x: 0.12,  y: 0.48,  r: 5.0, part: 1, col: '#9ceeff' },
  alnilam:    { x: 0.18,  y: 0.39,  r: 5.5, part: 1, col: '#c7f7ff' },
  mintaka:    { x: 0.23,  y: 0.30,  r: 4.8, part: 1, col: '#9ceeff' },
  sword1:     { x: 0.24,  y: 0.56,  r: 3.4, part: 1, col: '#7bd8ff' },
  m42:        { x: 0.27,  y: 0.65,  r: 5.2, part: 1, col: '#7cf2ff', nebula: true },
  sword3:     { x: 0.29,  y: 0.74,  r: 3.4, part: 1, col: '#84dcff' },
  saiph:      { x: 0.24,  y: 1.05,  r: 4.5, part: 1, col: '#b8e8ff' },
  rigel:      { x: 0.69,  y: 0.74,  r: 8.2, part: 1, col: '#e8fbff', major: true },

  // Part 2 (2/3): Upper Torso, Shoulders (Betelgeuse & Bellatrix) & Head (Meissa)
  betelgeuse: { x: -0.34, y: -0.06, r: 8.0, part: 2, col: '#ffe8c2', major: true },
  bellatrix:  { x: 0.11,  y: -0.29, r: 6.2, part: 2, col: '#c2f0ff', major: true },
  meissa:     { x: -0.12, y: -0.45, r: 4.2, part: 2, col: '#d4f2ff' },

  // Part 3 (3/3): Raised Club Arm & Sweeping Bow / Shield Arc
  elbow:      { x: -0.62, y: -0.26, r: 3.2, part: 3, col: '#b9e3ff' },
  clubBotL:   { x: -0.75, y: -0.44, r: 3.0, part: 3, col: '#b9e3ff' },
  clubTopL:   { x: -0.80, y: -0.96, r: 3.2, part: 3, col: '#d2f0ff' },
  clubTopR:   { x: -0.66, y: -1.04, r: 3.2, part: 3, col: '#d2f0ff' },
  clubRight:  { x: -0.70, y: -0.49, r: 3.0, part: 3, col: '#b9e3ff' },
  bow0:       { x: 0.18,  y: -1.12, r: 3.0, part: 3, col: '#c4ecff' },
  bow1:       { x: 0.36,  y: -1.04, r: 3.2, part: 3, col: '#c4ecff' },
  bow2:       { x: 0.52,  y: -0.88, r: 3.4, part: 3, col: '#c4ecff' },
  bowGrip:    { x: 0.62,  y: -0.66, r: 4.0, part: 3, col: '#dcf6ff' },
  bow4:       { x: 0.67,  y: -0.42, r: 3.4, part: 3, col: '#c4ecff' },
  bow5:       { x: 0.69,  y: -0.26, r: 3.2, part: 3, col: '#c4ecff' },
  bow6:       { x: 0.64,  y: -0.14, r: 3.0, part: 3, col: '#c4ecff' },
};

const ORION_EDGES = [
  // Part 1 (1/3)
  { a: 'alnitak', b: 'alnilam', part: 1 },
  { a: 'alnilam', b: 'mintaka', part: 1 },
  { a: 'alnitak', b: 'saiph', part: 1 },
  { a: 'mintaka', b: 'rigel', part: 1 },
  { a: 'alnilam', b: 'sword1', part: 1 },
  { a: 'sword1', b: 'm42', part: 1 },
  { a: 'm42', b: 'sword3', part: 1 },
  // Part 2 (2/3)
  { a: 'betelgeuse', b: 'meissa', part: 2 },
  { a: 'meissa', b: 'bellatrix', part: 2 },
  { a: 'betelgeuse', b: 'bellatrix', part: 2 },
  { a: 'betelgeuse', b: 'alnitak', part: 2 },
  { a: 'bellatrix', b: 'mintaka', part: 2 },
  // Part 3 (3/3)
  { a: 'betelgeuse', b: 'elbow', part: 3 },
  { a: 'elbow', b: 'clubBotL', part: 3 },
  { a: 'clubBotL', b: 'clubTopL', part: 3 },
  { a: 'clubTopL', b: 'clubTopR', part: 3 },
  { a: 'clubTopR', b: 'clubRight', part: 3 },
  { a: 'clubRight', b: 'elbow', part: 3 },
  { a: 'bellatrix', b: 'bowGrip', part: 3 },
  { a: 'bow0', b: 'bow1', part: 3 },
  { a: 'bow1', b: 'bow2', part: 3 },
  { a: 'bow2', b: 'bowGrip', part: 3 },
  { a: 'bowGrip', b: 'bow4', part: 3 },
  { a: 'bow4', b: 'bow5', part: 3 },
  { a: 'bow5', b: 'bow6', part: 3 },
];

function getOrionPt(starKey) {
  const s = ORION_STARS[starKey];
  return { x: ORION_CX + s.x * ORION_SX, y: ORION_CY + s.y * ORION_SY };
}

function showOrionIgniteToast(level) {
  const toast = document.getElementById('orion-ignite-toast');
  if (!toast) return;
  clearTimeout(state.orion.toastTimer);
  toast.textContent =
    level >= 3
      ? '★★★ TOÀN BỘ CHÒM SAO ORION ĐÃ TỎA SÁNG RỰC RỠ (3/3)! ★★★'
      : `★ ĐÃ THẮP SÁNG ${level}/3 CHÒM SAO ORION! ★`;
  toast.classList.remove('hidden');
  state.orion.toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

function syncOrionProgressUi() {
  const lit = state.orion.lit;
  const fracEl = document.getElementById('orion-progress-frac');
  if (fracEl) fracEl.textContent = `${lit} / 3`;

  for (let i = 1; i <= 3; i++) {
    const seg = document.getElementById(`orion-seg-${i}`);
    if (!seg) continue;
    const isLit = lit >= i;
    seg.classList.toggle('is-lit', isLit);
    const starEl = seg.querySelector('.orion-seg-star');
    if (starEl) starEl.textContent = isLit ? '★' : '☆';
  }

  const noteEl = document.getElementById('orion-sky-note');
  if (noteEl) {
    noteEl.classList.toggle('is-complete', lit >= 3);
    if (lit === 0) {
      noteEl.textContent =
        'Chòm sao Orion đang mờ tắt... Hoàn thành thử thách trong màn chơi và quay lại đây để thắp sáng từng 1/3 chòm sao!';
    } else if (lit === 1) {
      noteEl.textContent =
        '★ Đã thắp sáng 1/3 chòm sao (Đai lưng & Rigel)! Stage 2 đã mở khóa — hoàn thành thêm thử thách để đánh thức tiếp!';
    } else if (lit === 2) {
      noteEl.textContent =
        '★★ Đã thắp sáng 2/3 chòm sao (Betelgeuse & Bellatrix)! Stage 3 đã mở khóa — chỉ còn 1/3 cuối cùng!';
    } else {
      noteEl.textContent =
        '★★★ CHÒM SAO ORION ĐÃ TỎA SÁNG TRỌN VẸN 3/3! Toàn bộ các Stage đã sẵn sàng cho đội hình của bạn!';
    }
  }

  const resetBtn = document.getElementById('btn-orion-reset');
  if (resetBtn) resetBtn.classList.toggle('hidden', lit === 0 && state.orion.pending === 0);

  // Dynamically reflect Stage 2 (1/3) and Stage 3 (2/3) unlock states!
  const card2 = document.getElementById('stage-card-2');
  const rib2 = document.getElementById('stage-ribbon-2');
  const icon2 = document.getElementById('stage-icon-2');
  const cta2 = document.getElementById('stage-cta-2');
  if (card2) {
    const open2 = lit >= 1;
    card2.classList.toggle('chapter-unlocked', open2);
    card2.classList.toggle('chapter-locked', !open2);
    if (rib2) {
      rib2.textContent = open2 ? 'ĐÃ MỞ KHÓA' : 'CẦN 1/3 ORION';
      rib2.classList.toggle('ribbon-locked', !open2);
    }
    if (icon2) icon2.textContent = open2 ? '🚇' : '🔒';
    if (cta2) {
      cta2.classList.toggle('cta-locked', !open2);
      cta2.innerHTML = open2 ? '<span class="cta-pulse">▶ XEM STAGE 2</span>' : '<span>★ MỞ KHI ĐẠT 1/3 ORION</span>';
    }
  }

  const card3 = document.getElementById('stage-card-3');
  const rib3 = document.getElementById('stage-ribbon-3');
  const icon3 = document.getElementById('stage-icon-3');
  const cta3 = document.getElementById('stage-cta-3');
  if (card3) {
    const open3 = lit >= 2;
    card3.classList.toggle('chapter-unlocked', open3);
    card3.classList.toggle('chapter-locked', !open3);
    if (rib3) {
      rib3.textContent = open3 ? 'BOSS MỞ KHÓA' : 'CẦN 2/3 ORION';
    }
    if (icon3) icon3.textContent = open3 ? '⚡' : '💀';
    if (cta3) {
      cta3.classList.toggle('cta-locked', !open3);
      cta3.innerHTML = open3 ? '<span class="cta-pulse">▶ XEM STAGE 3</span>' : '<span>★ MỞ KHI ĐẠT 2/3 ORION</span>';
    }
  }
}

function enterStageSelect() {
  for (const tid of state.orion.igniteTimers) clearTimeout(tid);
  state.orion.igniteTimers = [];

  syncChapter1Preview();
  syncOrionProgressUi();

  const toIgnite = Math.min(state.orion.pending, 3 - state.orion.lit);
  state.orion.pending = 0;
  if (toIgnite <= 0) return;

  for (let step = 0; step < toIgnite; step++) {
    const tid = setTimeout(() => {
      if (state.screen !== 'chapters') return;
      state.orion.lit = Math.min(3, state.orion.lit + 1);
      const level = state.orion.lit;
      audio.playConstellationIgnite(level);
      syncOrionProgressUi();
      showOrionIgniteToast(level);

      // Burst radiant pixel stardust from every key star inside the newly lit 1/3 of Orion!
      Object.entries(ORION_STARS).forEach(([k, s]) => {
        if (s.part !== level) return;
        const pt = getOrionPt(k);
        if (s.major || s.nebula || k === 'alnilam' || k === 'bowGrip' || k === 'clubTopL') {
          spawnUiBurst(pt.x, pt.y, ['#ffffff', '#7cf2ff', '#ffe26a', s.col], s.major ? 22 : 12);
        }
      });
    }, 420 + step * 1150);
    state.orion.igniteTimers.push(tid);
  }
}

function drawStarFlare(ctx, x, y, radius, color, brightness, isMajor) {
  ctx.save();
  const haloR = radius * (isMajor ? 5.2 : 3.2) * (0.6 + brightness * 0.6);
  const g = ctx.createRadialGradient(x, y, 0, x, y, haloR);
  g.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * brightness).toFixed(2)})`);
  g.addColorStop(0.28, color);
  g.addColorStop(1, 'rgba(20, 45, 110, 0)');
  ctx.globalAlpha = 0.25 + brightness * 0.75;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, haloR, 0, Math.PI * 2);
  ctx.fill();

  if (brightness > 0.25) {
    const spikeLen = radius * (isMajor ? 4.4 : 2.3) * brightness;
    ctx.globalAlpha = brightness * 0.92;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = isMajor ? 2.4 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x - spikeLen, y);
    ctx.lineTo(x + spikeLen, y);
    ctx.moveTo(x, y - spikeLen);
    ctx.lineTo(x, y + spikeLen);
    ctx.stroke();

    if (isMajor) {
      const diag = spikeLen * 0.56;
      ctx.globalAlpha = brightness * 0.65;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x - diag, y - diag);
      ctx.lineTo(x + diag, y + diag);
      ctx.moveTo(x - diag, y + diag);
      ctx.lineTo(x + diag, y - diag);
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 0.35 + brightness * 0.65;
  ctx.fillStyle = brightness > 0.4 ? '#ffffff' : '#96a8cf';
  ctx.beginPath();
  ctx.arc(x, y, Math.max(2, radius * (0.42 + brightness * 0.25)), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawOrionConstellation(ctx, dt) {
  for (let p = 0; p < 3; p++) {
    const target = state.orion.lit > p ? 1 : 0;
    const cur = state.orion.segGlow[p];
    if (cur < target) {
      state.orion.segGlow[p] = Math.min(1, cur + dt * 1.15);
    } else if (cur > target) {
      state.orion.segGlow[p] = Math.max(0, cur - dt * 2.4);
    }
  }

  ctx.save();

  // Soft cosmic contrast halo directly behind Orion so even dimmed stars read clearly!
  const aura = ctx.createRadialGradient(ORION_CX, ORION_CY, 30, ORION_CX, ORION_CY, 295);
  const totalLit = (state.orion.segGlow[0] + state.orion.segGlow[1] + state.orion.segGlow[2]) / 3;
  aura.addColorStop(0, `rgba(18, 48, 118, ${(0.22 + totalLit * 0.26).toFixed(2)})`);
  aura.addColorStop(0.6, `rgba(8, 14, 42, ${(0.34 + totalLit * 0.12).toFixed(2)})`);
  aura.addColorStop(1, 'rgba(6, 8, 24, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(ORION_CX - 310, ORION_CY - 230, 620, 460);

  // 1) Dotted constellation edges (dimmed ghostly silhouette -> glowing starlight beams!)
  for (const edge of ORION_EDGES) {
    const p1 = getOrionPt(edge.a);
    const p2 = getOrionPt(edge.b);
    const g = easeInOutCubic(state.orion.segGlow[edge.part - 1]);

    ctx.save();
    ctx.setLineDash([3, 5]);
    ctx.lineCap = 'round';
    ctx.strokeStyle = `rgba(165, 190, 238, ${(0.24 + g * 0.72).toFixed(2)})`;
    ctx.lineWidth = 2 + g * 1.4;
    if (g > 0.05) {
      ctx.shadowColor = '#4ee8ff';
      ctx.shadowBlur = 14 * g;
    }
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();

    if (g > 0.15) {
      ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(110, 240, 255, ${(g * 0.28).toFixed(2)})`;
      ctx.lineWidth = 5 * g;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 2) Iconic diagonal electric-blue chest flare matching the uploaded Orion reference!
  const chestGlow = easeInOutCubic(state.orion.segGlow[1]);
  const b1 = getOrionPt('betelgeuse');
  const b2 = getOrionPt('bellatrix');
  const mx = lerp(b1.x, b2.x, 0.56);
  const my = lerp(b1.y, b2.y, 0.56) + 12;
  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate(-0.42);
  const fAlpha = 0.16 + chestGlow * 0.84;
  const fGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 34);
  fGrad.addColorStop(0, `rgba(255, 255, 255, ${fAlpha.toFixed(2)})`);
  fGrad.addColorStop(0.28, `rgba(56, 224, 255, ${(fAlpha * 0.85).toFixed(2)})`);
  fGrad.addColorStop(1, 'rgba(20, 100, 255, 0)');
  ctx.fillStyle = fGrad;
  ctx.scale(0.32, 1.45);
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3) All Orion stars (dim pins -> blazing diffraction star flares!)
  Object.entries(ORION_STARS).forEach(([key, s], idx) => {
    const pt = getOrionPt(key);
    const g = easeInOutCubic(state.orion.segGlow[s.part - 1]);
    const twinkle = 0.86 + 0.14 * Math.sin(state.time * 4.2 + idx * 1.7);
    const brightness = g > 0.01 ? (0.12 + g * 0.88) * twinkle : 0.08 + 0.04 * twinkle;

    if (s.nebula) {
      ctx.save();
      const nebR = 18 + g * 18;
      const ng = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, nebR);
      ng.addColorStop(0, `rgba(140, 232, 255, ${(0.14 + g * 0.52).toFixed(2)})`);
      ng.addColorStop(0.55, `rgba(116, 134, 255, ${(0.08 + g * 0.25).toFixed(2)})`);
      ng.addColorStop(1, 'rgba(40, 60, 180, 0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, nebR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawStarFlare(ctx, pt.x, pt.y, s.r, s.col, brightness, Boolean(s.major));
  });

  // 4) Star labels for Rigel & Betelgeuse when lit!
  ctx.font = 'bold 12px "Chakra Petch", sans-serif';
  ctx.textAlign = 'left';
  if (state.orion.segGlow[0] > 0.45) {
    const rp = getOrionPt('rigel');
    ctx.fillStyle = `rgba(196, 244, 255, ${(state.orion.segGlow[0] * 0.88).toFixed(2)})`;
    ctx.fillText('RIGEL', rp.x + 14, rp.y + 4);
  }
  if (state.orion.segGlow[1] > 0.45) {
    const bp = getOrionPt('betelgeuse');
    ctx.textAlign = 'right';
    ctx.fillStyle = `rgba(255, 232, 184, ${(state.orion.segGlow[1] * 0.88).toFixed(2)})`;
    ctx.fillText('BETELGEUSE', bp.x - 14, bp.y + 4);
  }

  ctx.restore();
}

function drawChaptersScene(dt) {
  chaptersCtx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (assets.menuBg) {
    chaptersCtx.drawImage(assets.menuBg, 0, 0, VIEW_W, VIEW_H);
  }
  chaptersCtx.fillStyle = 'rgba(7, 9, 26, 0.62)';
  chaptersCtx.fillRect(0, 0, VIEW_W, VIEW_H);

  // Twinkling deep-space background stars
  for (const s of state.menuStars) {
    const sy = s.y % VIEW_H;
    const a = 0.16 + 0.58 * Math.abs(Math.sin(state.time * s.speed + s.phase));
    chaptersCtx.globalAlpha = a;
    chaptersCtx.fillStyle = s.tint;
    chaptersCtx.fillRect(Math.round(s.x), Math.round(sy), s.size, s.size);
  }
  chaptersCtx.globalAlpha = 1;

  // Giant prominent Orion Constellation right in the center sky (lights up 1/3 -> 2/3 -> 3/3!)
  drawOrionConstellation(chaptersCtx, dt);

  for (const f of state.menuFireflies) {
    f.y -= 10 * dt;
    if (f.y < 0) f.y = VIEW_H;
    chaptersCtx.fillStyle = f.color;
    chaptersCtx.globalAlpha = 0.42;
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
  state.rescueMode = false;
  state.hoveringDeck = false;
  state.door = { openAmt: 0, state: 'closed', padlockPop: 0 };
  closeChallengeOverlay(true);
  state.stageParticles = [];
  state.floatingTexts = [];
  state.steamPuffs = [];
  state.waterDrops = [];
  state.bars.forEach((b) => {
    b.shake = 0;
    b.phase = 0;
  });

  const activeRoster = getActiveRoster();
  const n = activeRoster.length;
  state.chars = activeRoster.map((r, idx) => {
    let sx = r.startX;
    let sy = r.startY;
    if (n < ROSTER.length) {
      sx = n === 1 ? 504 : Math.round(lerp(168, 840, idx / (n - 1)));
      sy = n >= 4 ? (idx % 2 === 1 ? 550 : 626) : 614;
    }
    return {
      ...r,
      hp: 3,
      maxHp: 3,
      rescued: false,
      x: sx,
      y: sy,
      targetX: sx,
      targetY: sy,
      vx: 0,
      vy: 0,
      facing: idx < Math.ceil(n / 2) ? 1 : -1,
      // Actions:
      // 'walk_roam' | 'idle_pose' | 'walk_to_escape' | 'escape_rattle' | 'escape_saw' | 'escape_lockpick'
      // 'walk_to_talk' | 'talk' | 'walk_to_rps' | 'rps' | 'hit' | 'ko'
      // 'rescue_to_door' | 'rescue_exit_door' | 'rescue_cheer' | 'rescue_run_free' | 'freed'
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
    };
  });

  // Immediately kick off lively movement + actions safely for any squad size (1..9)!
  if (n >= 1) assignEscapeMission(state.chars[0], 'rattle');
  if (n >= 2) assignRoamTarget(state.chars[1]);
  if (n >= 3) assignEscapeMission(state.chars[n - 1], 'lockpick');
  if (n >= 5) assignRoamTarget(state.chars[Math.floor(n / 2)]);
  if (n >= 7) assignRoamTarget(state.chars[n - 2]);

  state.rpsCooldown = 0.6;
  state.talkCooldown = 2.6;
  state.escapeCooldown = 1.6;

  syncChapter1Preview();
  buildHudDom();
  syncRescueModeUi();
  updateTeamBanners();
  setActivityPill(`CHAPTER 1 (${n} THÀNH VIÊN) • ẤN BỘ BÀI TRÊN THÙNG GỖ ĐỂ RÚT THỬ THÁCH GIẢI CỨU!`);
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
  list.classList.toggle('hud-spacious', state.chars.length <= 5);
  list.classList.toggle('hud-medium', state.chars.length >= 6 && state.chars.length <= 7);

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
      <div class="portrait-hit-cue" id="hud-cue-${ch.id}">💥 -1</div>
      <div class="portrait-flash"></div>
      <div class="portrait-ko-stamp">K.O.</div>
      <div class="portrait-freed-stamp">FREE!</div>
    `;

    btn.addEventListener('mouseenter', () => {
      state.hoveredCharId = ch.id;
      audio.playHover();
    });
    btn.addEventListener('mouseleave', () => {
      if (state.hoveredCharId === ch.id) state.hoveredCharId = -1;
    });
    btn.addEventListener('click', () => {
      if (state.rescueMode) {
        rescuePrisoner(ch.id, btn);
      } else {
        damagePrisoner(ch.id, btn);
      }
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
  const ch = getCharById(id);
  if (!ch) return;
  const img = document.getElementById(`hud-img-${id}`);
  const btn = document.getElementById(`hud-portrait-${id}`);
  const cue = document.getElementById(`hud-cue-${id}`);
  const stateTxt = document.getElementById(`hud-state-${id}`);
  const heartsWrap = document.getElementById(`hud-hearts-${id}`);
  if (!img || !btn || !heartsWrap) return;

  const isFreed = Boolean(ch.rescued);
  img.src = !isFreed && ch.hp < 3 ? ch.portraitInjuredSrc : ch.portraitSrc;
  btn.classList.toggle('state-critical', !isFreed && ch.hp === 1);
  btn.classList.toggle('state-ko', !isFreed && ch.hp === 0);
  btn.classList.toggle('state-freed', isFreed);
  btn.classList.toggle('rescue-target', !isFreed && state.rescueMode);

  if (cue) {
    cue.textContent = state.rescueMode ? '🔓 CỨU!' : '💥 -1';
  }
  btn.title = isFreed
    ? `${ch.tag} đã được giải thoát!`
    : state.rescueMode
      ? `Ấn để mở cửa buồng giam giải thoát ${ch.tag}!`
      : `Ấn vào mặt ${ch.tag} để trừ 1 máu!`;

  if (isFreed) {
    stateTxt.textContent = 'ĐÃ THOÁT ★';
    stateTxt.className = 'prisoner-state-text freed';
  } else if (ch.hp === 3) {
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
    const filled = isFreed ? true : i < ch.hp;
    const isCriticalLast = !isFreed && ch.hp === 1 && i === 0;
    const isJustLost = !isFreed && popLostHeart && i === ch.hp;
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
  const showHp = isFreed ? ch.maxHp : ch.hp;
  const fracCls = !isFreed && ch.hp === 0 ? 'hp-fraction zero' : !isFreed && ch.hp === 1 ? 'hp-fraction low' : 'hp-fraction';
  html += `<span class="${fracCls}">${showHp}/${ch.maxHp}</span>`;
  heartsWrap.innerHTML = html;
}

function syncRescueModeUi() {
  const tip = document.getElementById('hud-tip');
  if (tip) {
    if (state.rescueMode) {
      tip.textContent = '🔓 Chọn chân dung để giải cứu!';
      tip.classList.add('rescue-mode');
    } else {
      tip.textContent = '⚡ Ấn vào mặt nhân vật để trừ máu!';
      tip.classList.remove('rescue-mode');
    }
  }
  state.chars.forEach((ch) => refreshHudRow(ch.id, false));
}

function updateTeamBanners() {
  const trapped = state.chars.filter((c) => !c.rescued);
  const allKo = trapped.length > 0 && trapped.every((c) => c.hp === 0);
  const allFreed = state.chars.length > 0 && state.chars.every((c) => c.action === 'freed');

  const koBanner = document.getElementById('team-ko-banner');
  if (koBanner) koBanner.classList.toggle('hidden', !allKo);

  const winBanner = document.getElementById('team-win-banner');
  if (winBanner) {
    const wasHidden = winBanner.classList.contains('hidden');
    winBanner.classList.toggle('hidden', !allFreed);
    if (allFreed && wasHidden) {
      audio.playVictoryFanfare();
      spawnUiBurst(504, 340, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ff5978', '#ffffff'], 42);
    }
  }
}

// ============================================================================
// 5-CHALLENGE CARD DECK OVERLAY (FLY OUT -> SHOW 5 -> FLIP -> SHUFFLE -> PICK)
// ============================================================================
const CARD_SLOTS_X = [-468, -234, 0, 234, 468];

function clearChallengeTimers() {
  for (const tid of state.challenge.timers) clearTimeout(tid);
  state.challenge.timers = [];
}

function scheduleChallenge(fn, ms) {
  const tid = setTimeout(() => {
    if (!state.challenge.active) return;
    fn();
  }, ms);
  state.challenge.timers.push(tid);
}

function closeChallengeOverlay(silent = false) {
  clearChallengeTimers();
  state.challenge.active = false;
  state.challenge.phase = 'idle';
  state.challenge.pickedCardIdx = -1;
  const overlay = document.getElementById('challenge-overlay');
  if (overlay) overlay.classList.add('hidden');
  if (!silent) audio.playClick();
}

function setCardSlotTransform(cardEl, slotIdx, extraY = 0, scale = 1, rotDeg = 0) {
  const x = CARD_SLOTS_X[slotIdx] ?? 0;
  cardEl.style.transform = `translate(${x}px, ${extraY}px) scale(${scale}) rotate(${rotDeg}deg)`;
}

function openChallengeDeck() {
  if (state.challenge.active) return;
  const hasTrapped = state.chars.some((c) => !c.rescued);
  if (!hasTrapped) {
    audio.playClick();
    setActivityPill(`TẤT CẢ ${state.chars.length} THÀNH VIÊN ĐÃ ĐƯỢC GIẢI CỨU!`);
    return;
  }
  if (state.rescueMode) {
    audio.playClick();
    setActivityPill('🔓 BẠN ĐANG CÓ LƯỢT GIẢI CỨU — HÃY ẤN VÀO 1 CHÂN DUNG BÊN PHẢI!');
    spawnUiBurst(CRATE_DECK.x, CRATE_DECK.y, ['#5cff9a', '#ffe26a'], 14);
    return;
  }

  audio.ensureContext();
  audio.playCardDeal();
  spawnUiBurst(CRATE_DECK.x, CRATE_DECK.y, ['#ffe26a', '#ff9800', '#2cf6ff', '#ffffff'], 24);

  clearChallengeTimers();
  state.challenge.active = true;
  state.challenge.phase = 'deal';
  state.challenge.pickedCardIdx = -1;
  state.challenge.slotToCard = [0, 1, 2, 3, 4];

  const overlay = document.getElementById('challenge-overlay');
  const stage = document.getElementById('challenge-stage');
  const statusEl = document.getElementById('challenge-status');
  const titleEl = document.getElementById('challenge-title');
  const actionsEl = document.getElementById('challenge-actions');

  titleEl.textContent = '5 THỬ THÁCH GIẢI CỨU';
  statusEl.textContent = 'Xem kỹ 5 thử thách — bài sắp úp và tráo ngẫu nhiên!';
  statusEl.classList.remove('status-pick');
  actionsEl.classList.add('hidden');

  stage.innerHTML = '';
  const cardEls = [];

  CHALLENGE_CARDS.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'challenge-card';
    btn.dataset.cardIndex = String(idx);
    btn.style.zIndex = String(5 - idx);
    // Start stacked down at the wooden crate's coordinates so the deck flies out to center!
    btn.style.transform = `translate(310px, 235px) scale(0.24) rotate(${(idx - 2) * 4}deg)`;
    btn.style.opacity = '0.25';

    btn.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">
          <div class="card-front-top">
            <span class="card-num">${item.num}</span>
            <span class="card-tag">ORION</span>
          </div>
          <div class="card-emoji">${item.emoji}</div>
          <div class="card-challenge-text">${item.text}</div>
          <div class="card-front-foot">${item.foot}</div>
        </div>
        <div class="card-face card-back">
          <div class="card-back-inner">
            <div class="card-back-q">?</div>
            <div class="card-back-brand">ORION</div>
          </div>
        </div>
      </div>
    `;

    btn.addEventListener('mouseenter', () => {
      if (state.challenge.phase === 'pick') audio.playHover();
    });
    btn.addEventListener('click', () => {
      if (state.challenge.phase === 'pick') {
        pickChallengeCard(idx, btn);
      }
    });

    stage.appendChild(btn);
    cardEls.push(btn);
  });

  overlay.classList.remove('hidden');
  // Force reflow before flying cards out from crate to center fan
  void stage.offsetWidth;

  // Step 1: Fly all 5 cards smoothly out from the wooden crate to center screen (FACE-UP)
  cardEls.forEach((el, slotIdx) => {
    scheduleChallenge(() => {
      el.style.opacity = '1';
      setCardSlotTransform(el, slotIdx, 0, 1, (slotIdx - 2) * 1.4);
    }, 60 + slotIdx * 95);
  });

  // Step 2: After letting players read all 5 challenges, flip face-down & shuffle randomly!
  scheduleChallenge(() => {
    flipAndShuffleCards();
  }, 3100);
}

function flipAndShuffleCards() {
  const stage = document.getElementById('challenge-stage');
  const statusEl = document.getElementById('challenge-status');
  const titleEl = document.getElementById('challenge-title');
  const actionsEl = document.getElementById('challenge-actions');
  if (!stage) return;

  clearChallengeTimers();
  state.challenge.phase = 'flip';
  state.challenge.pickedCardIdx = -1;
  actionsEl.classList.add('hidden');
  titleEl.textContent = 'ĐANG ÚP & TRÁO BÀI...';
  statusEl.textContent = 'Các lá bài đang lật úp và tráo ngẫu nhiên!';
  statusEl.classList.remove('status-pick');

  const cardEls = Array.from(stage.querySelectorAll('.challenge-card'));

  // Flip all 5 cards face-down & restore full visibility
  cardEls.forEach((el, i) => {
    el.classList.remove('is-pickable', 'is-picked', 'is-dimmed');
    const curSlot = state.challenge.slotToCard.indexOf(i);
    setCardSlotTransform(el, curSlot >= 0 ? curSlot : i, 0, 1, 0);
    scheduleChallenge(() => {
      el.classList.add('is-flipped');
      if (i === 0) audio.playCardFlip();
    }, i * 55);
  });

  // Gather briefly toward center pile -> perform 5 random Fisher-Yates visual swaps -> fan out ready to pick!
  scheduleChallenge(() => {
    state.challenge.phase = 'shuffle';
    cardEls.forEach((el) => el.classList.add('is-shuffling'));

    // Quick gather toward center
    audio.playCardShuffle();
    cardEls.forEach((el, idx) => {
      el.style.transform = `translate(${(idx - 2) * 18}px, ${(idx % 2 === 0 ? -10 : 10)}px) scale(0.96) rotate(${(idx - 2) * 3}deg)`;
    });

    // 4 rapid random visual permutation passes
    const swapPasses = 4;
    for (let pass = 0; pass < swapPasses; pass++) {
      scheduleChallenge(() => {
        // Fisher-Yates random shuffle of slotToCard
        const arr = [...state.challenge.slotToCard];
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        state.challenge.slotToCard = arr;
        audio.playCardShuffle();

        arr.forEach((cardIdx, slotIdx) => {
          const el = cardEls[cardIdx];
          if (!el) return;
          el.style.zIndex = String(10 + ((slotIdx + pass) % 5));
          const arcY = (slotIdx + pass) % 2 === 0 ? -24 : 24;
          setCardSlotTransform(el, slotIdx, arcY, 0.98, (slotIdx - 2) * 3);
        });
      }, 280 + pass * 290);
    }

    // Settle neatly into 5 pickable face-down cards!
    scheduleChallenge(() => {
      state.challenge.phase = 'pick';
      state.challenge.slotToCard.forEach((cardIdx, slotIdx) => {
        const el = cardEls[cardIdx];
        if (!el) return;
        el.classList.remove('is-shuffling');
        el.classList.add('is-pickable');
        el.style.zIndex = String(slotIdx + 2);
        setCardSlotTransform(el, slotIdx, 0, 1, 0);
      });
      titleEl.textContent = 'CHỌN 1 LÁ BÀI THỬ THÁCH';
      statusEl.textContent = '⚡ HÃY ẤN VÀO 1 LÁ BÀI BẤT KỲ ĐỂ LẬT NỘI DUNG!';
      statusEl.classList.add('status-pick');
    }, 280 + swapPasses * 290 + 260);
  }, 620);
}

function pickChallengeCard(cardIdx, clickedEl) {
  if (state.challenge.phase !== 'pick') return;
  clearChallengeTimers();
  state.challenge.phase = 'revealed';
  state.challenge.pickedCardIdx = cardIdx;

  audio.playCardReveal();
  const stage = document.getElementById('challenge-stage');
  const titleEl = document.getElementById('challenge-title');
  const statusEl = document.getElementById('challenge-status');
  const actionsEl = document.getElementById('challenge-actions');

  const cardEls = Array.from(stage.querySelectorAll('.challenge-card'));
  cardEls.forEach((el) => {
    el.classList.remove('is-pickable');
    if (el === clickedEl) {
      el.classList.add('is-picked');
      el.style.transform = 'translate(0px, -6px) scale(1.22) rotate(0deg)';
      el.classList.remove('is-flipped'); // Flip FACE-UP!
    } else {
      el.classList.add('is-dimmed');
    }
  });

  spawnUiBurst(VIEW_W / 2, VIEW_H / 2 - 20, ['#ffe26a', '#5cff9a', '#2cf6ff', '#ff5978', '#ffffff'], 34);

  const chosen = CHALLENGE_CARDS[cardIdx];
  titleEl.textContent = `THỬ THÁCH ${chosen.num}`;
  statusEl.textContent = 'Thực hiện thử thách rồi bấm "Đã hoàn thành" để giải cứu 1 đồng đội!';
  statusEl.classList.remove('status-pick');

  scheduleChallenge(() => {
    actionsEl.classList.remove('hidden');
  }, 360);
}

function completeChallengeAndEnableRescue(triggerBtnEl) {
  if (state.challenge.phase !== 'revealed') return;
  state.challenge.phase = 'completing';
  audio.playStart();
  if (triggerBtnEl) {
    triggerButtonFX(triggerBtnEl, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
  }
  setTimeout(() => {
    closeChallengeOverlay(true);
    state.rescueMode = true;
    // Queue +1/3 Orion Constellation light-up when player returns to Stage Select!
    if (state.orion.lit + state.orion.pending < 3) {
      state.orion.pending += 1;
    }
    syncRescueModeUi();
    setActivityPill('🔓 HOÀN THÀNH THỬ THÁCH! CHỌN CHÂN DUNG GIẢI CỨU (VỀ STAGE SELECT ĐỂ THẮP SÁNG +1/3 ORION!)');
  }, 160);
}

function rescuePrisoner(id, portraitBtnEl = null) {
  const ch = getCharById(id);
  if (!ch) return;

  if (ch.rescued) {
    audio.playClick();
    setActivityPill(`${ch.tag} ĐÃ ĐƯỢC GIẢI THOÁT RỒI — HÃY CHỌN NGƯỜI KHÁC TRONG BUỒNG GIAM!`);
    return;
  }

  // Consume rescue mode
  state.rescueMode = false;
  releasePartner(ch, 'Chúc mừng nha! Cứu tui sớm!');

  // Heal/revive the rescued hero so they can run out happily!
  ch.rescued = true;
  ch.hp = ch.maxHp;
  ch.hitFlash = 0;
  ch.hitShake = 0;
  ch.knockVx = 0;
  ch.action = 'rescue_to_door';
  ch.targetX = 756;
  ch.targetY = 644;
  ch.actionTimer = 8.0;
  ch.bubble = { text: 'Được giải thoát rồi! ★', timer: 2.6, style: 'happy' };

  // Slide open the American holding cell barred door & pop mechanical bolt sparks!
  state.door.state = 'opening';
  state.door.padlockPop = 1.0;
  audio.playRescueOpen();
  spawnMetalSparks(CAGE.padlockX + 10, CAGE.padlockY + 18, 16);

  if (portraitBtnEl) {
    const pos = getElementViewportCenter(portraitBtnEl);
    spawnUiBurst(pos.x + 40, pos.y, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff'], 28);
  }
  for (let i = 0; i < 16; i++) {
    state.stageParticles.push({
      x: ch.x + (Math.random() - 0.5) * 65,
      y: ch.y - 40 - Math.random() * 170,
      vx: (Math.random() - 0.5) * 55,
      vy: -70 - Math.random() * 80,
      size: 6,
      color: i % 2 === 0 ? '#5cff9a' : '#ffe26a',
      life: 0.9,
      maxLife: 0.9,
      gravity: 40,
    });
  }

  state.floatingTexts.push({
    x: ch.x,
    y: ch.y - ch.baseH * 0.82,
    vy: -62,
    text: 'FREE!',
    color: '#5cff9a',
    scale: 1.25,
    life: 1.25,
    maxLife: 1.25,
  });

  syncRescueModeUi();
  updateTeamBanners();
  setActivityPill(`🔓 CỬA BUỒNG GIAM ĐANG MỞ — ${ch.tag} ĐANG CHẠY THOÁT RA NGOÀI!`);
}

// ============================================================================
// DAMAGE & HEAL INTERACTIONS
// ============================================================================
function releasePartner(ch, partnerNote = 'Ơ?! Ai đánh vậy!') {
  if (ch.partnerId !== -1) {
    const partner = getCharById(ch.partnerId);
    if (partner && partner.partnerId === ch.id) {
      partner.partnerId = -1;
      partner.rps = null;
      partner.arrivedAtMeet = false;
      if (partner.hp > 0 && !partner.rescued) {
        partner.action = 'idle_pose';
        partner.actionTimer = 1.2;
        partner.bubble = { text: partnerNote, timer: 1.9, style: 'shock' };
      }
    }
    ch.partnerId = -1;
    ch.rps = null;
    ch.arrivedAtMeet = false;
  }
}

function damagePrisoner(id, portraitBtnEl = null) {
  const ch = getCharById(id);
  if (!ch || ch.rescued) return;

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

  updateTeamBanners();
}

function healAllPrisoners(triggerBtnEl = null) {
  audio.playHeal();
  if (triggerBtnEl) {
    triggerButtonFX(triggerBtnEl, ['#4de37e', '#b8ffd0', '#fff59d', '#ffffff']);
  }

  let healedCount = 0;
  state.chars.forEach((ch) => {
    if (ch.rescued) return;
    healedCount++;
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
  setActivityPill(
    healedCount > 0
      ? `ĐÃ HỒI ĐẦY 3/3 MÁU CHO ${healedCount} THÀNH VIÊN TRONG BUỒNG GIAM!`
      : 'TẤT CẢ THÀNH VIÊN ĐÃ ĐƯỢC GIẢI THOÁT!'
  );
  updateTeamBanners();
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
      if (o.id === excludeId || o.rescued) continue;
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
  if (ch.hp <= 0 || ch.rescued) return;
  const doorOpen = state.door.openAmt > 0.05;
  const type = forceType || pickRandom(doorOpen ? ['rattle', 'saw'] : ['rattle', 'saw', 'lockpick']);
  ch.action = 'walk_to_escape';
  ch.pendingEscapeType = type;

  if (type === 'lockpick' && !doorOpen) {
    ch.activeBar = 6;
    ch.targetX = 606;
    ch.targetY = 644;
  } else {
    if (type === 'lockpick') ch.pendingEscapeType = 'rattle';
    // Pick a front bar not currently occupied by another escaping character
    const usedBars = new Set(
      state.chars
        .filter((o) => o.id !== ch.id && !o.rescued && (o.action.startsWith('escape_') || o.action === 'walk_to_escape'))
        .map((o) => o.activeBar)
    );
    const barPool = doorOpen ? [0, 1, 2, 3, 4, 5, 6, 10] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const candidates = barPool.filter((i) => !usedBars.has(i));
    const barIdx = candidates.length > 0 ? pickRandom(candidates) : pickRandom(barPool);
    ch.activeBar = barIdx;
    ch.targetX = clamp(CAGE.barXs[barIdx], CAGE.frontMinX + 8, CAGE.frontMaxX - 8);
    ch.targetY = CAGE.floorFrontY - 2;
  }
  ch.actionTimer = 6.0;
}

function isAvailableForSocial(ch, minHp) {
  return (
    !ch.rescued &&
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
  const isRescuing = ch.action === 'rescue_to_door';
  if (dist < (isRescuing ? 14 : 7)) {
    ch.x = ch.targetX;
    ch.y = ch.targetY;
    ch.vx = 0;
    ch.vy = 0;
    return true;
  }

  const baseSpeed = isRescuing ? 98 : ch.hp === 3 ? 76 : ch.hp === 2 ? 44 : 26;
  let vx = (dx / dist) * baseSpeed;
  let vy = (dy / dist) * baseSpeed * 0.65;

  // Soft steering separation from other characters so everyone spreads across the entire cage!
  // Rescued heroes smoothly weave past anyone near the open door without getting body-blocked.
  const sepWeight = isRescuing ? (dist < 110 ? 0 : 0.25) : 1;
  if (sepWeight > 0) {
    for (const o of state.chars) {
      if (o.id === ch.id || o.id === ch.partnerId || o.rescued) continue;
      const ox = ch.x - o.x;
      const oy = (ch.y - o.y) * 2.1;
      const od = Math.hypot(ox, oy);
      const minSep = o.hp === 0 ? 64 : 56;
      if (od > 0.1 && od < minSep) {
        const push = ((minSep - od) / minSep) * 86 * sepWeight;
        vx += (ox / od) * push;
        vy += (oy / od) * push * 0.48;
      }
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

  // Padlock pendulum spring & animated swinging cage door
  state.padlockVel += (-42 * state.padlockSwing - 5.5 * state.padlockVel) * dt;
  state.padlockSwing += state.padlockVel * dt;

  const anyPassingDoor = state.chars.some(
    (c) => c.action === 'rescue_to_door' || (c.action === 'rescue_exit_door' && c.y < 688)
  );
  if (anyPassingDoor) {
    state.door.state = 'opening';
  } else if (state.door.state === 'opening' || state.door.state === 'open') {
    state.door.state = 'closing';
  }

  if (state.door.state === 'opening') {
    state.door.openAmt = Math.min(1, state.door.openAmt + dt * 2.5);
    if (state.door.openAmt >= 1) state.door.state = 'open';
  } else if (state.door.state === 'closing') {
    state.door.openAmt = Math.max(0, state.door.openAmt - dt * 2.2);
    if (state.door.openAmt <= 0) {
      state.door.state = 'closed';
      state.padlockVel += 5.5;
      audio.playBarRattle();
    }
  }
  if (state.door.padlockPop > 0) {
    state.door.padlockPop = Math.max(0, state.door.padlockPop - dt * 2.8);
  }

  // Ambient Holding Cell Dust Motes drifting in moonlight & overhead lamp beams
  if (Math.random() < dt * 2.6) {
    const inMoon = Math.random() < 0.6;
    state.steamPuffs.push({
      x: inMoon ? 170 + Math.random() * 240 : 430 + Math.random() * 150,
      y: inMoon ? 110 + Math.random() * 220 : 95 + Math.random() * 140,
      vx: inMoon ? 8 + Math.random() * 10 : (Math.random() - 0.5) * 12,
      vy: 6 + Math.random() * 8,
      r: 2 + Math.random() * 2,
      tint: inMoon ? 'rgba(175, 224, 255,' : 'rgba(255, 232, 168,',
      life: 2.2,
      maxLife: 2.2,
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
  }

  // Ambient Holding Cell Stainless Sink Faucet Drip (back-right corner)
  if (Math.random() < dt * 0.85) {
    state.waterDrops.push({ x: 862, y: 382, vy: 45, landed: false, ripple: 0 });
  }
  for (let i = state.waterDrops.length - 1; i >= 0; i--) {
    const d = state.waterDrops[i];
    if (!d.landed) {
      d.vy += 380 * dt;
      d.y += d.vy * dt;
      if (d.y >= 412) {
        d.y = 412;
        d.landed = true;
        d.ripple = 1;
      }
    } else {
      d.ripple += dt * 34;
      if (d.ripple > 14) state.waterDrops.splice(i, 1);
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

  if (escapeCount < 3 && state.escapeCooldown <= 0) {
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

    if (ch.action === 'freed') continue;

    // Rescue escape choreography (walk to open door -> step outside -> victory cheer -> run offscreen!)
    if (ch.action === 'rescue_to_door') {
      ch.actionTimer -= dt;
      const arrived = moveTowardsTarget(ch, dt);
      if ((arrived || ch.actionTimer <= 0) && state.door.openAmt > 0.55) {
        ch.x = ch.targetX;
        ch.y = ch.targetY;
        ch.action = 'rescue_exit_door';
        ch.facing = 1;
      }
      continue;
    }
    if (ch.action === 'rescue_exit_door') {
      // Step cleanly OUT past the steel cell threshold onto the precinct corridor floor!
      ch.y += 120 * dt;
      ch.x += (756 - ch.x) * Math.min(1, dt * 4);
      ch.facing = 1;
      ch.dustTimer -= dt;
      if (ch.dustTimer <= 0) {
        ch.dustTimer = 0.22;
        spawnFootDust(ch.x, ch.y, 1);
      }
      if (ch.y >= 704) {
        ch.y = 704;
        ch.action = 'rescue_cheer';
        ch.actionTimer = 0.72;
        ch.bubble = { text: 'Tự do rồi! Cảm ơn!! ★', timer: 2.0, style: 'happy' };
        spawnMetalSparks(ch.x, ch.y - ch.baseH * 0.85, 10);
      }
      continue;
    }
    if (ch.action === 'rescue_cheer') {
      ch.actionTimer -= dt;
      if (ch.actionTimer <= 0) {
        ch.action = 'rescue_run_free';
        ch.facing = 1;
      }
      continue;
    }
    if (ch.action === 'rescue_run_free') {
      ch.x += 205 * dt;
      ch.y = Math.min(726, ch.y + 14 * dt);
      ch.facing = 1;
      ch.dustTimer -= dt;
      if (ch.dustTimer <= 0) {
        ch.dustTimer = 0.16;
        spawnFootDust(ch.x, ch.y, 1);
      }
      if (ch.x > STAGE_W + 95) {
        ch.action = 'freed';
        ch.bubble = null;
        const leftCount = state.chars.filter((c) => !c.rescued).length;
        setActivityPill(
          leftCount > 0
            ? `${ch.tag} ĐÃ THOÁT AN TOÀN! CÒN ${leftCount} ĐỒNG ĐỘI — ẤN BỘ BÀI ĐỂ CỨU TIẾP!`
            : `🏆 TẤT CẢ ${state.chars.length}/${state.chars.length} THÀNH VIÊN ĐÃ ĐƯỢC GIẢI THOÁT!`
        );
        updateTeamBanners();
      }
      continue;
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
        ch.actionTimer = ch.hp === 1 ? 2.6 + Math.random() * 1.6 : 1.8 + Math.random() * 1.8;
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
      const partner = getCharById(ch.partnerId);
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
        const partner = getCharById(ch.partnerId);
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
        const beatIdx = Math.floor(rps.timer / 0.68);
        if (beatIdx > rps.beat && beatIdx <= 3) {
          rps.beat = beatIdx;
          const calls = ['', 'Oẳn...', 'Tù...', 'Tì!'];
          if (ch.id < ch.partnerId) audio.playRpsBeat();
          ch.bubble = { text: calls[beatIdx], timer: 0.62, style: 'rps' };
        }
        if (rps.timer >= 2.15) {
          rps.phase = 'reveal';
          rps.timer = 0;
          ch.bubble = null;
          if (ch.id < ch.partnerId) audio.playRpsReveal();
        }
      } else if (rps.phase === 'reveal') {
        if (rps.timer >= 1.95) {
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
// FRAME SELECTOR (HALVED ANIMATION SPEED + 100% CONSISTENT 4x3 SHEET FRAMES!)
// ============================================================================
function selectAnimationFrame(ch) {
  const t = ch.animTime;
  const isWalking =
    ch.action === 'walk_roam' ||
    ch.action === 'walk_to_escape' ||
    ch.action === 'rescue_to_door' ||
    ch.action === 'rescue_exit_door' ||
    ch.action === 'rescue_run_free' ||
    ((ch.action === 'walk_to_talk' || ch.action === 'walk_to_rps') && !ch.arrivedAtMeet);

  if (ch.action === 'rescue_cheer') {
    const hop = Math.abs(Math.sin(state.time * 10)) * 12;
    return { frame: 'idle_alt', facing: 1, dx: 0, dy: -hop };
  }

  if (ch.action === 'ko' || ch.hp === 0) {
    return { frame: 'ko', facing: ch.facing, dy: 0, dx: 0 };
  }

  if (ch.action === 'hit') {
    return {
      frame: 'hurt_walk1',
      facing: ch.facing,
      dx: Math.sin(state.time * 48) * 8,
      dy: -7 * Math.sin(ch.actionTimer * Math.PI * 2),
    };
  }

  if (isWalking) {
    if (ch.hp === 3) {
      // Halved from 9.5 -> 4.75 FPS for crisp, readable beat-'em-up stride!
      const idx = Math.floor(t * 4.75) % 4;
      const bounce = idx % 2 === 1 ? -3 : 0;
      return { frame: `walk${idx}`, facing: ch.facing, dx: 0, dy: bounce };
    }
    // Injured limp walk (halved: 2.9 FPS light, 1.9 FPS critical; strictly 4x3 sheet frames!)
    const fps = ch.hp === 2 ? 2.9 : 1.9;
    const idx = Math.floor(t * fps) % 2;
    const frame = idx === 0 ? 'hurt_walk0' : 'hurt_walk1';
    const limpDip = idx === 0 ? 2 : -1;
    const shiver = ch.hp === 1 ? Math.sin(state.time * 24 + ch.id) * 1.8 : 0;
    return { frame, facing: ch.facing, dx: shiver, dy: limpDip };
  }

  if (ch.action === 'escape_rattle' || ch.action === 'escape_saw') {
    if (ch.hp <= 1) {
      const frame = Math.floor(t * 1.75) % 2 === 0 ? 'hurt_walk0' : 'hurt_walk1';
      return { frame, facing: 1, dx: Math.sin(state.time * 22) * 1.8, dy: 0 };
    }
    const fps = ch.hp === 3 ? 3.75 : 2.4;
    const frame = Math.floor(t * fps) % 2 === 0 ? 'escape1' : 'escape2';
    const shakeAmp = ch.action === 'escape_rattle' ? (ch.hp === 3 ? 3.2 : 1.8) : 1.5;
    return { frame, facing: 1, dx: Math.sin(state.time * 20) * shakeAmp, dy: 0 };
  }

  if (ch.action === 'escape_lockpick') {
    const frame = Math.floor(t * 2.6) % 2 === 0 ? 'escape2' : 'rps';
    return { frame, facing: 1, dx: Math.sin(state.time * 12) * 1.5, dy: 0 };
  }

  if (ch.action === 'talk') {
    if (ch.hp < 3) {
      const frame = ch.bubble && Math.floor(t * 2.25) % 2 === 0 ? 'hurt_walk1' : 'hurt_walk0';
      return { frame, facing: ch.facing, dx: 0, dy: 0 };
    }
    if (ch.bubble) {
      const step = Math.floor(t * 2.9) % 2;
      return { frame: step === 0 ? 'talk' : 'idle_alt', facing: ch.facing, dx: 0, dy: step === 0 ? -2 : 0 };
    }
    const frame = Math.floor(t * 0.8) % 2 === 0 ? 'walk1' : 'idle_alt';
    return { frame, facing: ch.facing, dx: 0, dy: 0 };
  }

  if (ch.action === 'rps' && ch.rps) {
    if (ch.rps.phase === 'windup') {
      const beatCycle = Math.floor(ch.rps.timer * 2.1) % 2;
      return {
        frame: beatCycle === 0 ? 'rps' : 'idle_alt',
        facing: ch.facing,
        dx: 0,
        dy: beatCycle === 0 ? -4 : 0,
      };
    }
    if (ch.rps.phase === 'reveal') {
      return { frame: 'rps', facing: ch.facing, dx: 0, dy: -2 };
    }
    if (ch.rps.outcome === 'win') {
      const hop = Math.abs(Math.sin(state.time * 8)) * 9;
      return { frame: Math.floor(t * 3.0) % 2 === 0 ? 'idle_alt' : 'rps', facing: ch.facing, dx: 0, dy: -hop };
    }
    if (ch.rps.outcome === 'lose') {
      return { frame: 'hurt_walk1', facing: ch.facing, dx: Math.sin(state.time * 14) * 1.5, dy: 2 };
    }
    return { frame: 'talk', facing: ch.facing, dx: 0, dy: 0 };
  }

  // Calm idle_pose (strictly 4x3 sheet frames, halved switch frequency!)
  if (ch.hp === 3) {
    const frame = Math.floor(t * 0.95) % 2 === 0 ? 'walk1' : 'idle_alt';
    return { frame, facing: ch.facing, dx: 0, dy: 0 };
  }
  if (ch.hp === 2) {
    const frame = Math.floor(t * 1.1) % 2 === 0 ? 'hurt_walk0' : 'hurt_walk1';
    return { frame, facing: ch.facing, dx: Math.sin(state.time * 16) * (Math.sin(t * 2) > 0.65 ? 1.8 : 0), dy: 0 };
  }
  const frame = Math.floor(t * 1.3) % 2 === 0 ? 'hurt_walk0' : 'hurt_walk1';
  return { frame, facing: ch.facing, dx: Math.sin(state.time * 26 + ch.id) * 2.0, dy: 2 };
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

  // LAYER 1: American Police Precinct Holding Cell Background (1008x756)
  if (assets.stageBg) {
    ctx.drawImage(assets.stageBg, 0, 0, STAGE_W, STAGE_H);
  } else {
    ctx.fillStyle = '#1b222c';
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }

  // Ambient Holding Cell Dust Motes in Moonlight & Overhead Lamp
  for (const s of state.steamPuffs) {
    const a = Math.sin((s.life / s.maxLife) * Math.PI) * 0.48;
    ctx.fillStyle = `${s.tint || 'rgba(215, 232, 255,'} ${a.toFixed(2)})`;
    const r = Math.max(2, Math.round(s.r));
    ctx.fillRect(Math.round(s.x), Math.round(s.y), r, r);
  }

  // Ambient Stainless Sink Water Drip
  for (const d of state.waterDrops) {
    if (!d.landed) {
      ctx.fillStyle = '#9ce6ff';
      ctx.fillRect(Math.round(d.x - 1), Math.round(d.y - 3), 3, 6);
    } else {
      const a = Math.max(0, 1 - d.ripple / 14) * 0.55;
      ctx.strokeStyle = `rgba(175, 225, 245, ${a.toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.ripple, d.ripple * 0.32, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // LAYER 2: Y-Sorted Prisoners STILL INSIDE the holding cell (behind full-screen parallel bars!)
  const insideChars = state.chars
    .filter((c) => c.action !== 'freed' && c.y <= 652)
    .sort((a, b) => a.y - b.y);
  for (const ch of insideChars) {
    drawPrisoner(ctx, ch);
  }

  // LAYER 3: Full-Screen Parallel American Holding Cell Steel Bars + Sliding Cell Door + Lock Box
  drawForegroundCageBars(ctx);

  // LAYER 4: Foreground Wooden Evidence Crate + 5-Card Challenge Deck (outside bars in corridor!)
  drawCrateCardDeck(ctx);

  // LAYER 4C: Rescued Prisoners who have STEPPED OUTSIDE the sliding cell door (in front of bars!)
  const outsideChars = state.chars
    .filter((c) => c.action !== 'freed' && c.y > 652)
    .sort((a, b) => a.y - b.y);
  for (const ch of outsideChars) {
    drawPrisoner(ctx, ch);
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

  // LAYER 6: Dizzy Stars, K.O. Surrender Flags, RPS Cards, Speech Bubbles & Floating Damage
  const visibleChars = [...insideChars, ...outsideChars];
  for (const ch of visibleChars) drawCharacterStatusAndRps(ctx, ch);
  drawAllCharacterBubbles(ctx, visibleChars);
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
  if (state.hoveredCharId === ch.id && !ch.rescued) {
    ctx.save();
    ctx.fillStyle = state.rescueMode ? 'rgba(77, 227, 126, 0.36)' : 'rgba(255, 70, 102, 0.34)';
    ctx.beginPath();
    ctx.ellipse(ch.x, ch.y - 2, 46 * depthScale, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = state.rescueMode ? '#5cff9a' : '#ffde59';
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

function drawSingleIronBar(ctx, xCenter, topY, botY, barW, vib, rustSeed) {
  const segs = 10;
  const segH = (botY - topY) / segs;

  for (let s = 0; s < segs; s++) {
    const t = (s + 0.5) / segs;
    const bow = Math.sin(t * Math.PI) * vib;
    const bx = Math.round(xCenter + bow - barW / 2);
    const by = Math.round(topY + s * segH);
    const bh = Math.ceil(segH) + 1;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
    ctx.fillRect(bx + barW, by, 4, bh);

    ctx.fillStyle = '#10141f';
    ctx.fillRect(bx, by, barW, bh);

    ctx.fillStyle = '#4c566b';
    ctx.fillRect(bx + 2, by, barW - 4, bh);

    ctx.fillStyle = '#8b99b5';
    ctx.fillRect(bx + 3, by, 3, bh);

    ctx.fillStyle = '#2d3442';
    ctx.fillRect(bx + barW - 4, by, 2, bh);

    if ((rustSeed + s) % 5 === 1) {
      // Crisp metallic specular glint / brushed steel scuff
      ctx.fillStyle = '#b9c6de';
      ctx.fillRect(bx + 3, by + 8, 3, 10);
      ctx.fillStyle = '#384152';
      ctx.fillRect(bx + 6, by + 16, 4, 4);
    }
  }

  const capX = Math.round(xCenter - barW / 2 - 2);
  ctx.fillStyle = '#18141c';
  ctx.fillRect(capX, topY - 2, barW + 4, 8);
  ctx.fillStyle = '#6f778a';
  ctx.fillRect(capX + 2, topY, barW, 4);

  ctx.fillStyle = '#18141c';
  ctx.fillRect(capX, botY - 6, barW + 4, 8);
  ctx.fillStyle = '#6f778a';
  ctx.fillRect(capX + 2, botY - 4, barW, 4);
}

function drawHorizontalJailCrossbar(ctx, x0, x1, yCenter, h = 16) {
  const rx = Math.round(x0);
  const rw = Math.round(x1 - x0);
  const ry = Math.round(yCenter - h / 2);
  if (rw <= 2) return;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.fillRect(rx, ry + h, rw, 5);
  ctx.fillStyle = '#12151f';
  ctx.fillRect(rx, ry, rw, h);
  ctx.fillStyle = '#474f61';
  ctx.fillRect(rx + 2, ry + 2, rw - 4, h - 4);
  ctx.fillStyle = '#7e89a1';
  ctx.fillRect(rx + 2, ry + 2, rw - 4, 3);
  ctx.fillStyle = '#2d3340';
  ctx.fillRect(rx + 2, ry + h - 5, rw - 4, 3);
}

function drawForegroundCageBars(ctx) {
  const topY = CAGE.topBeamY;
  const botY = CAGE.botBeamY;
  const barW = 14;
  const openAmt = easeInOutCubic(state.door.openAmt);
  const slideX = -openAmt * CAGE.doorSlideDist;

  // 1) Emerald-gold exit doorway illumination when American sliding cell gate opens!
  if (openAmt > 0.05) {
    ctx.save();
    const openW = Math.round(openAmt * CAGE.doorSlideDist);
    const doorRight = CAGE.doorRightX;
    const grad = ctx.createLinearGradient(0, topY, 0, botY);
    grad.addColorStop(0, `rgba(92, 255, 154, ${(openAmt * 0.08).toFixed(2)})`);
    grad.addColorStop(0.55, `rgba(92, 255, 154, ${(openAmt * 0.16).toFixed(2)})`);
    grad.addColorStop(1, `rgba(92, 255, 154, ${(openAmt * 0.24).toFixed(2)})`);
    ctx.fillStyle = grad;
    ctx.fillRect(doorRight - openW, topY, openW, botY - topY);
    ctx.restore();
  }

  // 2) Full-Width American Precinct Sliding Cell Gate (bars 7, 8, 9 + riveted gate frame, slides behind fixed left wall!)
  const gateL = CAGE.doorLeftX + slideX;
  const gateR = CAGE.doorRightX + slideX;

  // Sliding gate horizontal crossbars (upper & lower American jail locking flat-bars)
  drawHorizontalJailCrossbar(ctx, gateL, gateR, 214, 15);
  drawHorizontalJailCrossbar(ctx, gateL, gateR, 486, 15);

  // Sliding gate inner parallel vertical steel bars (bars 7, 8, 9)
  for (const idx of CAGE.doorBarIndices) {
    const b = state.bars[idx];
    const vib = openAmt < 0.05 && b.shake > 0.05 ? Math.sin(b.phase) * b.shake : 0;
    drawSingleIronBar(ctx, b.x + slideX, topY, botY, barW, vib, idx);
  }
  // Sliding gate heavy steel side stiles
  drawSingleIronBar(ctx, gateL, topY - 4, botY + 2, 16, 0, 12);
  drawSingleIronBar(ctx, gateR, topY - 4, botY + 2, 16, 0, 13);

  // 3) Fixed Full-Screen Parallel Jail Bars (bars 0..6 on left + bar 10 on far right)
  drawHorizontalJailCrossbar(ctx, 0, CAGE.doorLeftX - 4, 214, 16);
  drawHorizontalJailCrossbar(ctx, 0, CAGE.doorLeftX - 4, 486, 16);
  drawHorizontalJailCrossbar(ctx, CAGE.doorRightX + 4, STAGE_W, 214, 16);
  drawHorizontalJailCrossbar(ctx, CAGE.doorRightX + 4, STAGE_W, 486, 16);

  for (let i = 0; i < state.bars.length; i++) {
    if (CAGE.doorBarIndices.includes(i)) continue;
    const b = state.bars[i];
    const vib = b.shake > 0.05 ? Math.sin(b.phase) * b.shake : 0;
    drawSingleIronBar(ctx, b.x, topY, botY, barW, vib, i);
  }

  // Solid outer cell jamb pillars framing far-left and far-right edges
  drawSingleIronBar(ctx, 7, 0, botY + 12, 16, 0, 14);
  drawSingleIronBar(ctx, STAGE_W - 7, 0, botY + 12, 16, 0, 15);
  // Fixed door-frame jamb posts at doorLeftX & doorRightX
  ctx.fillStyle = '#12151f';
  ctx.fillRect(CAGE.doorLeftX - 10, topY, 6, botY - topY);
  ctx.fillRect(CAGE.doorRightX + 4, topY, 6, botY - topY);

  // 4) Full-Width Overhead Steel Sliding-Track Header Beam (y = 0..54)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
  ctx.fillRect(0, topY + 2, STAGE_W, 8);
  ctx.fillStyle = '#10131c';
  ctx.fillRect(0, 0, STAGE_W, topY + 2);
  ctx.fillStyle = '#363d4d';
  ctx.fillRect(0, 0, STAGE_W, topY - 4);
  ctx.fillStyle = '#535d73';
  ctx.fillRect(0, 0, STAGE_W, 8);
  // Recessed sliding rail channel across the header
  ctx.fillStyle = '#181c26';
  ctx.fillRect(0, topY - 22, STAGE_W, 12);
  ctx.fillStyle = '#6c7791';
  ctx.fillRect(0, topY - 8, STAGE_W, 4);
  // Industrial rivets every 42px along overhead beam
  for (let rx = 24; rx < STAGE_W; rx += 42) {
    ctx.fillStyle = '#141824';
    ctx.fillRect(rx - 3, topY - 34, 6, 6);
    ctx.fillStyle = '#8b96ad';
    ctx.fillRect(rx - 2, topY - 33, 3, 3);
  }
  // Twin overhead steel sliding track rollers riding visibly inside the recessed track channel!
  for (const rx of [gateL + 36, gateR - 36]) {
    ctx.fillStyle = '#10131c';
    ctx.fillRect(Math.round(rx - 14), topY - 24, 28, 18);
    ctx.fillStyle = '#7c879e';
    ctx.fillRect(Math.round(rx - 11), topY - 21, 22, 12);
    ctx.fillStyle = '#cdd6e8';
    ctx.fillRect(Math.round(rx - 5), topY - 18, 10, 6);
  }

  // 5) Full-Width Bottom Steel Floor Threshold Rail (y = 656..674)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.fillRect(0, botY + 12, STAGE_W, 6);
  ctx.fillStyle = '#10131c';
  ctx.fillRect(0, botY - 4, STAGE_W, 18);
  ctx.fillStyle = '#404859';
  ctx.fillRect(0, botY - 1, STAGE_W, 12);
  ctx.fillStyle = '#737f96';
  ctx.fillRect(0, botY - 1, STAGE_W, 3);
  // Dark recessed floor guide track for the sliding cell gate
  ctx.fillStyle = '#161a24';
  ctx.fillRect(CAGE.doorLeftX - CAGE.doorSlideDist, botY + 3, CAGE.doorRightX - (CAGE.doorLeftX - CAGE.doorSlideDist), 4);
  for (let rx = 24; rx < STAGE_W; rx += 42) {
    ctx.fillStyle = '#141824';
    ctx.fillRect(rx - 2, botY + 5, 5, 4);
  }

  // 6) Heavy American Precinct Mechanical Lock Box & Sliding Steel Deadbolt (at left door jamb)
  const lx = Math.round(CAGE.padlockX + slideX);
  const ly = CAGE.padlockY;
  const jitter = Math.round(state.padlockSwing * 8);

  // Deadbolt steel tongue bridging into the fixed frame when closed
  if (openAmt < 0.18) {
    ctx.fillStyle = '#10131c';
    ctx.fillRect(lx - 26, ly + 10, 22, 16);
    ctx.fillStyle = '#9aa5ba';
    ctx.fillRect(lx - 24, ly + 13, 18, 10);
  }

  // Lock housing plate on sliding gate stile
  ctx.save();
  ctx.translate(lx + jitter * 0.25, ly - Math.round(state.door.padlockPop * 8));
  ctx.fillStyle = '#10131c';
  ctx.fillRect(-14, -18, 42, 68);
  ctx.fillStyle = '#4f586b';
  ctx.fillRect(-11, -15, 36, 62);
  ctx.fillStyle = '#7c879e';
  ctx.fillRect(-9, -13, 32, 8);
  ctx.fillStyle = '#2d3340';
  ctx.fillRect(15, -13, 8, 58);

  // 4 corner bolts
  ctx.fillStyle = '#141824';
  ctx.fillRect(-8, -11, 4, 4);
  ctx.fillRect(17, -11, 4, 4);
  ctx.fillRect(-8, 39, 4, 4);
  ctx.fillRect(17, 39, 4, 4);

  // American precinct lock status LED (RED locked -> GREEN unlocked!)
  const unlocked = openAmt > 0.05 || state.rescueMode;
  ctx.fillStyle = '#10131c';
  ctx.fillRect(-2, -4, 14, 10);
  ctx.fillStyle = unlocked ? '#5cff9a' : '#ff3859';
  ctx.fillRect(0, -2, 10, 6);
  if (unlocked) {
    ctx.fillStyle = 'rgba(92, 255, 154, 0.35)';
    ctx.fillRect(-4, -6, 18, 14);
  }

  // Classic prison skeleton keyhole slot
  ctx.fillStyle = '#10131c';
  ctx.fillRect(2, 14, 10, 10);
  ctx.fillRect(4, 22, 6, 13);
  ctx.restore();
}

function drawCrateCardDeck(ctx) {
  const hasTrapped = state.chars.some((c) => !c.rescued);
  const cx = CRATE_DECK.x;
  const hoverLift = state.hoveringDeck ? -6 : 0;
  const bob = Math.sin(state.time * 3.2) * 2;
  const cy = CRATE_DECK.y + hoverLift + bob;

  ctx.save();

  // 1) Crisp Pixel-Art Wooden Evidence Crate sitting in the bottom-right corridor (OUTSIDE the bars!)
  const bx = 882;
  const by = 656;
  const bw = 122;
  const bh = 100;
  // Drop shadow onto corridor floor
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(bx - 10, by + 16, bw + 12, bh);
  // Outer pixel black border
  ctx.fillStyle = '#160e12';
  ctx.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
  // Top crate lid perspective rim (bright warm wood)
  ctx.fillStyle = '#c4864b';
  ctx.fillRect(bx, by, bw, 22);
  ctx.fillStyle = '#db9d5c';
  ctx.fillRect(bx + 4, by + 3, bw - 8, 14);
  ctx.fillStyle = '#825027';
  ctx.fillRect(bx, by + 20, bw, 4);
  // Front wooden crate face
  ctx.fillStyle = '#9e6635';
  ctx.fillRect(bx, by + 24, bw, bh - 24);
  // Inner recessed wood planks
  ctx.fillStyle = '#7a4b25';
  ctx.fillRect(bx + 12, by + 34, bw - 24, bh - 44);
  ctx.fillStyle = '#8d582c';
  ctx.fillRect(bx + 14, by + 36, bw - 28, 18);
  ctx.fillRect(bx + 14, by + 58, bw - 28, 18);
  ctx.fillRect(bx + 14, by + 80, bw - 28, 14);
  // Crisp outer wood frame & diagonal brace + dark pixel nails
  ctx.fillStyle = '#b57840';
  ctx.fillRect(bx + 3, by + 26, 9, bh - 28);
  ctx.fillRect(bx + bw - 12, by + 26, 9, bh - 28);
  ctx.fillRect(bx + 3, by + 26, bw - 6, 8);
  ctx.fillStyle = '#291712';
  ctx.fillRect(bx + 6, by + 28, 3, 3);
  ctx.fillRect(bx + bw - 9, by + 28, 3, 3);
  ctx.fillRect(bx + 6, by + bh - 12, 3, 3);
  ctx.fillRect(bx + bw - 9, by + bh - 12, 3, 3);

  // 2) Golden beacon halo on the wooden crate lid so players easily spot the interactive card deck!
  const glowA = state.hoveringDeck ? 0.58 : 0.26 + 0.16 * Math.abs(Math.sin(state.time * 3.4));
  const glowGrad = ctx.createRadialGradient(cx, cy + 4, 6, cx, cy + 4, 58);
  glowGrad.addColorStop(0, state.rescueMode ? `rgba(92, 255, 154, ${glowA})` : `rgba(255, 222, 92, ${glowA})`);
  glowGrad.addColorStop(1, 'rgba(255, 222, 92, 0)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(cx - 60, cy - 54, 120, 116);

  // Ground shadow on wooden crate lid
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(Math.round(cx - 26), Math.round(CRATE_DECK.y + 12), 54, 14);

  // Stacked 5-card pixel deck in angled 2.5D tabletop perspective!
  const w = 44;
  const h = 30;
  for (let layer = 4; layer >= 0; layer--) {
    const ox = Math.round(cx - w / 2 + (layer % 2 === 0 ? -1 : 1));
    const oy = Math.round(cy - h / 2 + layer * 3);
    ctx.fillStyle = '#140c1f';
    ctx.fillRect(ox - 2, oy - 2, w + 4, h + 4);
    ctx.fillStyle = layer === 0 ? '#ffd54f' : '#efe3c2';
    ctx.fillRect(ox, oy, w, h);
    if (layer === 0) {
      ctx.fillStyle = '#1b2b6b';
      ctx.fillRect(ox + 3, oy + 3, w - 6, h - 6);
      ctx.fillStyle = '#38c9ff';
      ctx.fillRect(ox + 6, oy + 6, w - 12, h - 12);
      ctx.fillStyle = '#141d4a';
      ctx.fillRect(ox + 8, oy + 8, w - 16, h - 16);
      ctx.fillStyle = '#ffe26a';
      ctx.fillRect(ox + 19, oy + 10, 6, 10);
      ctx.fillRect(ox + 16, oy + 13, 12, 4);
    }
  }

  // Twinkling pixel sparkles around deck
  if (hasTrapped) {
    const sp1 = Math.sin(state.time * 5.2);
    if (sp1 > 0.1) drawPixelStar(ctx, Math.round(cx - 28), Math.round(cy - 18), 4, '#fff699');
    if (sp1 < -0.1) drawPixelStar(ctx, Math.round(cx + 28), Math.round(cy - 10), 4, '#5ef4ff');

    // Floating crisp retro pixel badge right above the deck
    const tagText = state.rescueMode ? '🔓 CỨU NGƯỜI!' : '🃏 THỬ THÁCH';
    const tagY = Math.round(cy - 34 + Math.sin(state.time * 4) * 3);
    ctx.font = 'bold 15px "Chakra Petch", sans-serif';
    const tw = Math.ceil(ctx.measureText(tagText).width) + 14;
    const tx = Math.min(STAGE_W - tw - 6, Math.round(cx - tw / 2));
    ctx.fillStyle = '#0d0817';
    ctx.fillRect(tx - 2, tagY - 12, tw + 4, 24);
    ctx.fillStyle = state.hoveringDeck ? '#fff699' : state.rescueMode ? '#5cff9a' : '#ffd54f';
    ctx.fillRect(tx, tagY - 10, tw, 20);
    ctx.fillStyle = '#140a1a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagText, tx + tw / 2, tagY);
  }

  ctx.restore();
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

function drawPixelSpeechBubble(ctx, anchorX, anchorY, text, style = 'talk', maxWidth = STAGE_W) {
  ctx.save();
  ctx.font = '22px "VT323", monospace';
  const metrics = ctx.measureText(text);
  const padX = 12;
  const bw = Math.max(66, Math.ceil(metrics.width) + padX * 2);
  const bh = 30;

  let bx = Math.round(anchorX - bw / 2);
  bx = Math.max(14, Math.min(maxWidth - bw - 14, bx));
  let by = Math.round(anchorY - bh);
  by = Math.max(24, by);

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
    const unlocked = state.orion.lit >= 1;
    badge.textContent = unlocked ? 'STAGE 2 • ĐÃ MỞ KHÓA' : 'STAGE 2 • CẦN 1/3 ORION';
    title.textContent = 'ĐƯỜNG HẦM CỐNG NGẦM';
    body.textContent = unlocked
      ? 'Chòm sao Orion đã sáng 1/3 và mở cổng Stage 2! Nội dung màn chơi Đường Hầm Cống Ngầm đang được hoàn thiện — bạn có thể quay lại Stage 1 làm thêm thử thách để thắp sáng tiếp 2/3 & 3/3 Orion!'
      : 'Hoàn thành 1 thử thách trong Stage 1 rồi quay lại Stage Select để thắp sáng 1/3 chòm sao Orion và mở khóa Stage 2!';
  } else {
    const unlocked = state.orion.lit >= 2;
    badge.textContent = unlocked ? 'FINAL BOSS • ĐÃ MỞ KHÓA' : 'FINAL BOSS • CẦN 2/3 ORION';
    title.textContent = 'PHÁO ĐÀI ORION';
    body.textContent = unlocked
      ? `Chòm sao Orion đã sáng ${state.orion.lit}/3 và mở cổng Pháo Đài Orion! Trận quyết chiến trùm cuối đang được chuẩn bị cho ${getActiveRoster().length} đồng đội!`
      : 'Hoàn thành 2 thử thách và thắp sáng 2/3 chòm sao Orion để mở cổng tiến vào Pháo Đài Orion!';
  }
  modal.classList.remove('hidden');
}

function wireEvents() {
  document.querySelectorAll('button:not(.select-hero-card)').forEach((btn) => {
    btn.addEventListener('mouseenter', () => audio.playHover());
  });

  document.querySelectorAll('.sound-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.toggle();
      triggerButtonFX(btn, ['#2cf6ff', '#ffffff', '#ffd54f']);
      syncSoundButtons();
    });
  });

  const btnSkipIntro = document.getElementById('btn-skip-intro');
  if (btnSkipIntro) {
    btnSkipIntro.addEventListener('click', () => {
      audio.ensureContext();
      audio.playClick();
      triggerButtonFX(btnSkipIntro, ['#38f6ff', '#ffffff', '#1d84ff']);
      finishIntroImmediately();
    });
  }

  const btnReplayIntro = document.getElementById('btn-replay-intro');
  if (btnReplayIntro) {
    btnReplayIntro.addEventListener('click', () => {
      audio.ensureContext();
      audio.playClick();
      triggerButtonFX(btnReplayIntro, ['#38f6ff', '#1d84ff', '#ffffff']);
      startIntroSequence();
    });
  }

  const btnStart = document.getElementById('btn-start');
  const goPlayerSelect = () => {
    // If the button was clicked, ensure intro completes and NEVER silently drop the click
    if (!state.intro.revealed) finishIntroImmediately();
    audio.ensureContext();
    audio.playStart();
    audio.startBgm('menu');
    triggerButtonFX(btnStart, ['#fff59d', '#ffb72b', '#ff3b5c', '#2cf6ff']);
    setTimeout(() => switchScreenWithWipe('select', () => refreshPlayerSelectUi()), 150);
  };
  btnStart.addEventListener('click', goPlayerSelect);

  const btnSelectBack = document.getElementById('btn-select-back');
  if (btnSelectBack) {
    btnSelectBack.addEventListener('click', () => {
      audio.playClick();
      triggerButtonFX(btnSelectBack, ['#a79be0', '#ffffff', '#2cf6ff']);
      setTimeout(() => switchScreenWithWipe('menu', () => finishIntroImmediately()), 140);
    });
  }

  const btnSelectAll = document.getElementById('btn-select-all');
  if (btnSelectAll) {
    btnSelectAll.addEventListener('click', () => {
      ROSTER.forEach((r) => state.selectedIds.add(r.id));
      audio.playStart();
      triggerButtonFX(btnSelectAll, ['#5cff9a', '#ffe26a', '#ffffff']);
      refreshPlayerSelectUi();
      syncChapter1Preview();
    });
  }

  const btnSelectNone = document.getElementById('btn-select-none');
  if (btnSelectNone) {
    btnSelectNone.addEventListener('click', () => {
      state.selectedIds.clear();
      audio.playSelectToggle(false);
      triggerButtonFX(btnSelectNone, ['#ff6b8b', '#ffffff']);
      refreshPlayerSelectUi();
    });
  }

  const btnSelectConfirm = document.getElementById('btn-select-confirm');
  const confirmPlayerSelection = () => {
    if (state.selectedIds.size === 0) {
      audio.playLocked();
      const warnEl = document.getElementById('select-warning');
      if (warnEl) warnEl.classList.remove('hidden');
      if (btnSelectConfirm) {
        btnSelectConfirm.classList.remove('card-shake');
        void btnSelectConfirm.offsetWidth;
        btnSelectConfirm.classList.add('card-shake');
      }
      return;
    }
    audio.playStart();
    syncChapter1Preview();
    if (btnSelectConfirm) {
      triggerButtonFX(btnSelectConfirm, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
    }
    setTimeout(() => switchScreenWithWipe('chapters', () => enterStageSelect()), 150);
  };
  if (btnSelectConfirm) {
    btnSelectConfirm.addEventListener('click', confirmPlayerSelection);
  }

  window.addEventListener('keydown', (e) => {
    if (state.screen === 'menu' && state.intro.active && !state.intro.revealed && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) {
      e.preventDefault();
      audio.ensureContext();
      audio.playClick();
      finishIntroImmediately();
      return;
    }
    if (e.key === 'Enter' && state.screen === 'menu' && state.intro.revealed && !state.wipe.active) {
      goPlayerSelect();
    } else if (e.key === 'Enter' && state.screen === 'select' && !state.wipe.active) {
      confirmPlayerSelection();
    } else if (e.key === 'Escape') {
      if (state.challenge.active) {
        closeChallengeOverlay(false);
        return;
      }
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
    setTimeout(() => {
      switchScreenWithWipe('select', () => refreshPlayerSelectUi());
    }, 140);
  });

  const btnOrionReset = document.getElementById('btn-orion-reset');
  if (btnOrionReset) {
    btnOrionReset.addEventListener('click', () => {
      audio.playClick();
      for (const tid of state.orion.igniteTimers) clearTimeout(tid);
      state.orion.igniteTimers = [];
      state.orion.lit = 0;
      state.orion.pending = 0;
      const toast = document.getElementById('orion-ignite-toast');
      if (toast) toast.classList.add('hidden');
      triggerButtonFX(btnOrionReset, ['#7df4ff', '#ff6b8b', '#ffffff']);
      syncOrionProgressUi();
    });
  }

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
        const isUnlocked = (chNum === 2 && state.orion.lit >= 1) || (chNum === 3 && state.orion.lit >= 2);
        if (isUnlocked) {
          audio.playClick();
        } else {
          audio.playLocked();
          card.classList.remove('card-shake');
          void card.offsetWidth;
          card.classList.add('card-shake');
        }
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
    if (state.challenge.active) closeChallengeOverlay(true);
    audio.playClick();
    triggerButtonFX(btnCh1Back, ['#ffe37d', '#ffffff']);
    setTimeout(() => {
      switchScreenWithWipe('chapters', () => {
        audio.startBgm('menu');
        enterStageSelect();
      });
    }, 140);
  });

  const btnHealAll = document.getElementById('btn-heal-all');
  btnHealAll.addEventListener('click', () => healAllPrisoners(btnHealAll));

  const btnKoRevive = document.getElementById('btn-ko-revive');
  btnKoRevive.addEventListener('click', () => healAllPrisoners(btnKoRevive));

  const btnWinStages = document.getElementById('btn-win-stages');
  if (btnWinStages) {
    btnWinStages.addEventListener('click', () => {
      audio.playStart();
      triggerButtonFX(btnWinStages, ['#7cf2ff', '#ffe26a', '#5cff9a', '#ffffff']);
      setTimeout(() => {
        switchScreenWithWipe('chapters', () => {
          audio.startBgm('menu');
          enterStageSelect();
        });
      }, 160);
    });
  }

  const btnWinReplay = document.getElementById('btn-win-replay');
  if (btnWinReplay) {
    btnWinReplay.addEventListener('click', () => {
      audio.playChapterEnter();
      triggerButtonFX(btnWinReplay, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
      setTimeout(() => resetChapter1State(), 150);
    });
  }

  // Challenge Card Overlay buttons ("Chọn lại", "Đã hoàn thành", "Đóng")
  const btnChallengeRetry = document.getElementById('btn-challenge-retry');
  if (btnChallengeRetry) {
    btnChallengeRetry.addEventListener('click', () => {
      if (state.challenge.phase !== 'revealed') return;
      audio.playClick();
      triggerButtonFX(btnChallengeRetry, ['#b7aff0', '#2cf6ff', '#ffffff']);
      flipAndShuffleCards();
    });
  }

  const btnChallengeDone = document.getElementById('btn-challenge-done');
  if (btnChallengeDone) {
    btnChallengeDone.addEventListener('click', () => {
      if (state.challenge.phase !== 'revealed') return;
      completeChallengeAndEnableRescue(btnChallengeDone);
    });
  }

  const btnChallengeClose = document.getElementById('btn-challenge-close');
  if (btnChallengeClose) {
    btnChallengeClose.addEventListener('click', () => {
      triggerButtonFX(btnChallengeClose, ['#ff5978', '#ffffff']);
      setTimeout(() => closeChallengeOverlay(false), 90);
    });
  }

  // Stage canvas hover cursor & clicks (Wooden Crate Card Deck + Padlock!)
  const getStageCoords = (e) => {
    const rect = stageCanvas.getBoundingClientRect();
    return {
      sx: ((e.clientX - rect.left) / rect.width) * STAGE_W,
      sy: ((e.clientY - rect.top) / rect.height) * STAGE_H,
    };
  };

  stageCanvas.addEventListener('mousemove', (e) => {
    const { sx, sy } = getStageCoords(e);
    const overDeck =
      sx >= CRATE_DECK.hitX0 &&
      sx <= CRATE_DECK.hitX1 &&
      sy >= CRATE_DECK.hitY0 &&
      sy <= CRATE_DECK.hitY1;
    const overLock = Math.hypot(sx - (CAGE.padlockX + 7), sy - (CAGE.padlockY + 16)) < 44;
    if (overDeck && !state.hoveringDeck) audio.playHover();
    state.hoveringDeck = overDeck;
    stageCanvas.style.cursor = overDeck || overLock ? 'pointer' : 'default';
  });

  stageCanvas.addEventListener('mouseleave', () => {
    state.hoveringDeck = false;
    stageCanvas.style.cursor = 'default';
  });

  stageCanvas.addEventListener('click', (e) => {
    const { sx, sy } = getStageCoords(e);
    // 1) Click on the foreground wooden crate card deck -> open 5-challenge card deck!
    if (
      sx >= CRATE_DECK.hitX0 &&
      sx <= CRATE_DECK.hitX1 &&
      sy >= CRATE_DECK.hitY0 &&
      sy <= CRATE_DECK.hitY1
    ) {
      openChallengeDeck();
      return;
    }
    // 2) Click on the precinct door lock box -> jiggle steel bolt!
    if (Math.hypot(sx - (CAGE.padlockX + 7), sy - (CAGE.padlockY + 16)) < 44) {
      state.padlockVel += (Math.random() < 0.5 ? -1 : 1) * 7;
      audio.playBarRattle();
      spawnMetalSparks(CAGE.padlockX + 7, CAGE.padlockY + 16, 7);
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

  try {
    if (state.screen === 'menu') {
      drawMenuScene(dt);
    } else if (state.screen === 'select') {
      drawSelectScene(dt);
    } else if (state.screen === 'chapters') {
      drawChaptersScene(dt);
    } else if (state.screen === 'chapter1') {
      updateChapter1(dt);
      drawChapter1Stage();
    }
    updateAndDrawFx(dt);
  } catch (err) {
    console.error('[OrionGame loop error]', err);
  }

  requestAnimationFrame(gameLoop);
}

// ============================================================================
// BOOTSTRAP (NON-BLOCKING INSTANT START — NEVER FREEZES ON SLOW CDN!)
// ============================================================================
function init() {
  initMenuAmbience();
  buildPlayerSelectGrid();
  syncChapter1Preview();
  syncOrionProgressUi();
  wireEvents();
  syncSoundButtons();
  resetChapter1State();
  startIntroSequence();
  requestAnimationFrame(gameLoop);
  // Load all images in prioritized batches in the background without blocking UI or intro
  loadAllAssets();
}

init();
