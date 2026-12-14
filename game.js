import { audio } from './audio.js?v=34';

// ============================================================================
// CONSTANTS & CHARACTER ROSTER (9 Orion heroes in matching black polo uniform)
// ============================================================================
const VIEW_W = 1344;
const VIEW_H = 756;
const STAGE_W = 1008;
const STAGE_H = 756;
const MAX_HP = 9;

// Open Cannibal Tropical Island sandy clearing walkable bounds (keep lower beach clear of the boat on water!)
const CAGE = {
  floorBackY: 572,
  floorFrontY: 706,
  backMinX: 96,
  backMaxX: 910,
  frontMinX: 74,
  frontMaxX: 932,
};

// Stage 1 Locked Wooden Rescue Boat floating cleanly ON THE OCEAN WATER in the bay
const STAGE1_BOAT = {
  x: 504,
  y: 416,
};

// 9 Official Kick-Off Questions about Orion (On3 / On4) Specifications
const S26_QUESTIONS = [
  {
    id: 1,
    topic: 'DỰ ÁN ORION',
    question: 'Dự án Orion có bao nhiêu sản phẩm?',
    options: { A: '3', B: '4', C: '5', D: '2' },
    correctKey: 'B',
    answer: 'B. 4',
  },
  {
    id: 2,
    topic: 'MÀN HÌNH ON3',
    question: 'Kích thước màn hình của On3 là bao nhiêu?',
    options: { A: '6.5"', B: '6.7"', C: '5.5"', D: '5.7"' },
    correctKey: 'A',
    answer: 'A. 6.5"',
  },
  {
    id: 3,
    topic: 'MÀN HÌNH ON4',
    question: 'Kích thước màn hình của On4 là bao nhiêu?',
    options: { A: '7.0"', B: '6.7"', C: '6.9"', D: '6.8"' },
    correctKey: 'C',
    answer: 'C. 6.9"',
  },
  {
    id: 4,
    topic: 'THIẾT KẾ ON4',
    question: 'Độ mỏng của On4 là bao nhiêu?',
    options: { A: '8.1mm', B: '8.4mm', C: '6.9mm', D: '7.9mm' },
    correctKey: 'D',
    answer: 'D. 7.9mm',
  },
  {
    id: 5,
    topic: 'PIN ON3',
    question: 'Pin của On3 là bao nhiêu?',
    options: { A: '5400mAh', B: '5240mAh', C: '5000mAh', D: '5700mAh' },
    correctKey: 'B',
    answer: 'B. 5240mAh',
  },
  {
    id: 6,
    topic: 'PIN ON4',
    question: 'Pin của On4 là bao nhiêu?',
    options: { A: '5000mAh', B: '5700mAh', C: '5400mAh', D: '6000mAh' },
    correctKey: 'B',
    answer: 'B. 5700mAh',
  },
  {
    id: 7,
    topic: 'CAMERA SELFIE ON3',
    question: 'Camera selfie của On3 là bao nhiêu?',
    options: { A: '12MP', B: '13MP', C: '50MP', D: '16MP' },
    correctKey: 'D',
    answer: 'D. 16MP',
  },
  {
    id: 8,
    topic: 'SẠC SIÊU NHANH ON3',
    question: 'Sạc siêu nhanh trên On3 là bao nhiêu?',
    options: { A: '60W', B: '45W', C: '100W', D: '80W' },
    correctKey: 'A',
    answer: 'A. 60W',
  },
  {
    id: 9,
    topic: 'SẠC SIÊU NHANH ON4',
    question: 'Sạc siêu nhanh trên On4 là bao nhiêu?',
    options: { A: '45W', B: '60W', C: '80W', D: '100W' },
    correctKey: 'B',
    answer: 'B. 60W',
  },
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
    tag: 'Mr. Quốc',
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
    tag: 'Mr. Tú',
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
    tag: 'Mr. Tân',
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
    tag: 'Mr. Tùng',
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
    tag: 'Mr. Chung',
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
    tag: 'Mr. Hiếu',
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
    tag: 'Mr. Hoà',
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
    tag: 'Mr. Tuấn',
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
    tag: 'Mr. Hoàn',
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

// Dialogue banks (Vietnamese witty retro arcade banter — Unlocking the Escape Boat on Cannibal Island!)
const TALK_SCRIPTS = [
  ['Chiếc thuyền kia bị khóa rồi!', 'Trả lời 9 câu S26 để mở khóa!'],
  ['Cái vạc đang sôi sùng sục!', 'Mở khóa thuyền nhanh còn chạy!'],
  ['Ấn vào thuyền lấy câu hỏi đi!', 'Mở xong cả đội chèo ra khơi!'],
  ['Núi lửa sắp phun trào rồi!', 'Ráng mở khóa thuyền mau lên!'],
  ['Trong rừng có mắt đỏ kìa!', 'Mở khóa thuyền mới thoát được!'],
  ['Còn mấy câu nữa mở thuyền?', 'Cố lên sắp đủ 9 câu rồi!'],
  ['Đừng để thổ dân bắt nha!', 'Cùng nhau mở khóa con thuyền!'],
  ['S26 thông số nhớ kỹ chưa?', 'Trả lời đúng mới mở thuyền đó!'],
];

const INJURED_TALK_SCRIPTS = [
  ['Khét lẹt cả người rồi...', 'Ráng mở khóa thuyền mau lên!'],
  ['Trời ơi cháy tóc rồi nè!', 'Mở xong thuyền mình chuồn thôi!'],
  ['Đen thui hết mặt rồi...', 'Cố trả lời S26 mở thuyền nha!'],
];

const BOAT_CELEBRATE_LINES = [
  'Mở khóa thuyền rồi!! ★',
  'Lên thuyền thoát đảo thôi!!',
  'Tuyệt vời quá anh em!!',
  'Chèo ra khơi nào!! ⛵',
];

const CRITICAL_LINES = [
  'Khét quá trời ơi...',
  'Choáng váng quá...',
  'Sắp xỉu trên đảo...',
  'Cứu tui với...',
];

const KO_LINES = ['K.O...', 'Cháy khét...', 'Xỉu ngang...'];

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
  return lerp(0.92, 1.06, t);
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
    incomingBeam: { active: false, progress: 0 },
  },
  clearedStages: new Set(),        // Stages marked CLEARED on Stage Select (1, 2, 3)
  pendingClearedStages: new Set(), // Newly completed stages waiting to stamp CLEARED upon returning to Stage Select
  hoveredCharId: -1,
  seenTutorial: new Set(),
  boatQuiz: {
    pendingMode: 'idle', // 'idle' | 'pick_wrong' | 'pick_correct'
    hoveringBoat: false,
    quizOpen: false,
    questionIdx: 0,
    answeredCount: 0,
    unlocked: false,
    celebrateFireworkTimer: 0,
  },
  stage2: {
    duration: 90,
    remaining: 90,
    running: false,
    disembarked: false,
    disembarkRemaining: 40,
    beachedBoatY: 432,
    beachedScale: 0.62,
    arrived: false,
    freedSlugs: new Set(),
    hoveredCaptive: null,
    rowPhase: 0,
    lastWholeSec: 90,
    particles: [],
    bubbles: [],
    crewRunners: [],
    bubbleTimer: 1.0,
    celebrateTimer: 0,
  },
  stage3: {
    phase: 'landmark_0', // 'landmark_0' | 'landmark_1' | 'landmark_2' | 'nfm_enter' | 'crowd_cut' | 'beam_launch' | 'done'
    phaseTime: 0,
    flashAlpha: 0,
    nfmX: 1120,
    nfmArrived: false,
    dialogueFull: 'Chúc mừng các bạn đã thu thập được 3 mảnh ghép của trò chơi hôm nay',
    dialogueChars: 0,
    crowd: [],
    particles: [],
    beamProgress: 0,
    beamSounded: false,
    transitioned: false,
  },
  screenShake: 0,
  wipe: { active: false, progress: 0, phase: 'in', onMid: null },
  chars: [],
  intro: {
    waitingClick: true,
    active: false,
    t: 0,
    ejected: false,
    revealed: false,
    closedSounded: false,
    motes: [],
    shockwaves: [],
  },
  stageParticles: [],
  lightningBolts: [],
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
  stage2Bg: null,
  stage2Boat: null,
  stage2Captives: {},
  stage3Landmarks: [null, null, null],
  stage3FortressBg: null,
  stage3NfmStand: null,
  stage3NfmRaise: null,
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
  // Independent parallel image loads — ZERO blocking, ZERO waterfall, ZERO meta fetch!
  loadImagePersistent('./assets/menu_bg.jpg?v=11', (img) => { assets.menuBg = img; });
  loadImagePersistent('./assets/stage_island_bg.jpg?v=22', (img) => { assets.stageBg = img; });
  loadImagePersistent('./assets/stage2_beach_bg.jpg?v=24', (img) => { assets.stage2Bg = img; });
  loadImagePersistent('./assets/stage2_boat.png?v=24', (img) => { assets.stage2Boat = img; });
  loadImagePersistent('./assets/stage3_fountain.jpg?v=37', (img) => { assets.stage3Landmarks[0] = img; });
  loadImagePersistent('./assets/stage3_merlion.jpg?v=37', (img) => { assets.stage3Landmarks[1] = img; });
  loadImagePersistent('./assets/stage3_pisa.jpg?v=37', (img) => { assets.stage3Landmarks[2] = img; });
  loadImagePersistent('./assets/stage3_fortress_bg.jpg?v=37', (img) => { assets.stage3FortressBg = img; });
  // Optional custom NFM character sprites (auto-picked up once generated from photo!)
  const loadOptionalImg = (src, cb) => {
    const img = new Image();
    img.onload = () => { if (img.naturalWidth > 0) cb(img); };
    img.src = src;
  };
  loadOptionalImg('./assets/stage3_nfm_stand.png?v=37', (img) => { assets.stage3NfmStand = img; });
  loadOptionalImg('./assets/stage3_nfm_raise.png?v=37', (img) => { assets.stage3NfmRaise = img; });
  for (const slug of ['thang', 'hung', 'long']) {
    assets.stage2Captives[slug] = { tied: null, free: null };
    loadImagePersistent(`./assets/stage2_${slug}_tied.png?v=26`, (img) => {
      assets.stage2Captives[slug].tied = img;
    });
    loadImagePersistent(`./assets/stage2_${slug}_free.png?v=26`, (img) => {
      assets.stage2Captives[slug].free = img;
    });
  }
  for (const r of ROSTER) {
    loadImagePersistent(`./assets/anims/${r.slug}_atlas.png?v=31`, (img) => {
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

// Hi-Bit 2D Arcade Black Hole Intro constants (opens right in center of the Milky Way & ejects the Title!)
const BH_CX = VIEW_W / 2;
const BH_CY = 326;
const INTRO_EJECT_AT = 1.28;
const INTRO_CLOSE_START = 2.05;
const INTRO_REVEAL_AT = 2.22;
const INTRO_END_AT = 3.05;

function easeInOutCubic(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function initMenuAmbience() {
  // Crisp twinkling pixel stars across the entire vast Milky Way galaxy!
  state.menuStars = [];
  for (let i = 0; i < 140; i++) {
    state.menuStars.push({
      x: 16 + Math.random() * (VIEW_W - 32),
      y: 12 + Math.random() * (VIEW_H - 24),
      phase: Math.random() * Math.PI * 2,
      speed: 1.5 + Math.random() * 2.8,
      size: Math.random() < 0.24 ? 4 : 2,
      tint: Math.random() < 0.35 ? '#9eeeff' : Math.random() < 0.5 ? '#ffe6f7' : '#fff8d6',
    });
  }
  state.menuFireflies = [];
  for (let i = 0; i < 20; i++) {
    state.menuFireflies.push({
      x: Math.random() * VIEW_W,
      y: 80 + Math.random() * 600,
      vx: -14 + Math.random() * 28,
      vy: -12 - Math.random() * 18,
      color: i % 2 === 0 ? '#2cf6ff' : '#ffde59',
      phase: Math.random() * Math.PI * 2,
    });
  }
}

function prepareIntroWaitClick() {
  const menuEl = document.getElementById('screen-menu');
  if (menuEl) {
    menuEl.classList.add('intro-waiting');
    menuEl.classList.remove('intro-playing', 'intro-ejecting');
  }
  state.intro = {
    waitingClick: true,
    active: false,
    t: 0,
    ejected: false,
    revealed: false,
    closedSounded: false,
    motes: [],
    shockwaves: [],
  };
}

function startIntroSequence() {
  const menuEl = document.getElementById('screen-menu');
  if (menuEl) {
    menuEl.classList.remove('intro-waiting', 'intro-ejecting');
    menuEl.classList.add('intro-playing');
  }
  audio.ensureContext();
  audio.playIntroMusic();
  audio.playBlackHoleOpen();

  // Chunky Hi-Bit pixel cosmic debris & plasma blocks orbiting the accretion disk!
  const motes = [];
  const palette = ['#2cf6ff', '#5ef4ff', '#ffd54f', '#ff8c1a', '#ff3d9a', '#b388ff', '#ffffff'];
  for (let i = 0; i < 82; i++) {
    motes.push({
      angle: Math.random() * Math.PI * 2,
      radius: 76 + Math.random() * 240,
      speedA: 1.5 + Math.random() * 2.6,
      speedR: 35 + Math.random() * 75,
      size: i % 3 === 0 ? 8 : 6,
      color: palette[i % palette.length],
      burstVx: 0,
      burstVy: 0,
      bx: BH_CX,
      by: BH_CY,
      bursting: false,
    });
  }

  state.intro = {
    waitingClick: false,
    active: true,
    t: 0,
    ejected: false,
    revealed: false,
    closedSounded: false,
    motes,
    shockwaves: [],
  };
}

function finishIntroImmediately() {
  state.intro.waitingClick = false;
  state.intro.active = false;
  state.intro.t = INTRO_END_AT + 1;
  state.intro.ejected = true;
  state.intro.revealed = true;
  const menuEl = document.getElementById('screen-menu');
  if (menuEl) {
    menuEl.classList.remove('intro-waiting', 'intro-playing', 'intro-ejecting');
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

// Quantized Hi-Bit 2D Pixel Art Ellipse (stepped scanlines on Q-pixel arcade grid!)
function fillPixelEllipse(ctx, cx, cy, rx, ry, q, color) {
  if (rx <= 1 || ry <= 1) return;
  ctx.fillStyle = color;
  const sy0 = Math.floor(-ry / q) * q;
  const sy1 = Math.ceil(ry / q) * q;
  for (let dy = sy0; dy <= sy1; dy += q) {
    const ny = dy / ry;
    if (Math.abs(ny) >= 1) continue;
    const hw = Math.round((rx * Math.sqrt(1 - ny * ny)) / q) * q;
    if (hw < q) continue;
    const px = Math.round((cx - hw) / q) * q;
    const py = Math.round((cy + dy) / q) * q;
    ctx.fillRect(px, py, hw * 2, q);
  }
}

function drawHiBitBlackHole(ctx, cx, cy, R, t, alpha = 1, flashAmt = 0) {
  if (R <= 4 || alpha <= 0.01) return;
  const Q = 6; // Chunky crisp Hi-Bit 2D Arcade pixel block size!
  const snap = (v) => Math.round(v / Q) * Q;
  const tilt = -0.22;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  const diskPt = (ang, radX, radY) => {
    const lx = Math.cos(ang) * radX;
    const ly = Math.sin(ang) * radY;
    return {
      x: cx + lx * cosT - ly * sinT,
      y: cy + lx * sinT + ly * cosT,
    };
  };

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1) Quantized Pixel Gravitational Distortion Halo (deep violet -> electric indigo stepped rings)
  const pulse = 1 + Math.sin(t * 10) * 0.03;
  fillPixelEllipse(ctx, cx, cy, R * 1.95 * pulse, R * 1.48 * pulse, Q, 'rgba(26, 12, 66, 0.42)');
  fillPixelEllipse(ctx, cx, cy, R * 1.45 * pulse, R * 1.24 * pulse, Q, 'rgba(68, 24, 148, 0.50)');
  fillPixelEllipse(ctx, cx, cy, R * 1.08 * pulse, R * 1.04 * pulse, Q, 'rgba(30, 92, 224, 0.56)');

  // 2) Upper & Lower Stepped Pixel Gravitational Lensing Arch (classic black hole warped halo!)
  const lensBands = [
    { rMul: 0.98, col: '#7c3aed', sz: 8 },
    { rMul: 0.88, col: '#2cf6ff', sz: 8 },
    { rMul: 0.78, col: '#ffe26a', sz: 6 },
    { rMul: 0.72, col: '#ffffff', sz: 6 },
  ];
  for (const band of lensBands) {
    ctx.fillStyle = band.col;
    const steps = 42;
    for (let i = 0; i <= steps; i++) {
      // Upper arch (top lensing light bent over the black hole) + subtler lower arch
      const aTop = Math.PI + (i / steps) * Math.PI;
      const wobble = Math.sin(aTop * 6 + t * 9) * 3;
      const rx = R * band.rMul + wobble;
      const ry = R * band.rMul * 0.94 + wobble;
      const px = snap(cx + Math.cos(aTop) * rx);
      const py = snap(cy + Math.sin(aTop) * ry);
      ctx.fillRect(px - band.sz / 2, py - band.sz / 2, band.sz, band.sz);

      if (i % 2 === 0 && band.rMul < 0.92) {
        const aBot = (i / steps) * Math.PI;
        const bx = snap(cx + Math.cos(aBot) * rx * 0.94);
        const by = snap(cy + Math.sin(aBot) * ry * 0.86);
        ctx.fillRect(bx - Q / 2, by - Q / 2, Q, Q);
      }
    }
  }

  // 3) Accretion Disk Drawer helper (pass frontOnly=false for BACK half behind core, true for FRONT half!)
  const drawAccretionHalf = (frontOnly) => {
    const bands = [
      { rx: R * 2.28, ry: R * 0.62, col: '#c81e78', speed: 2.2, count: 44, sz: 8 },
      { rx: R * 1.94, ry: R * 0.52, col: '#ff5e1a', speed: 2.9, count: 40, sz: 8 },
      { rx: R * 1.62, ry: R * 0.43, col: '#ffb72b', speed: 3.6, count: 38, sz: 8 },
      { rx: R * 1.32, ry: R * 0.34, col: '#fff199', speed: 4.5, count: 32, sz: 6 },
      { rx: R * 1.06, ry: R * 0.27, col: '#5ef4ff', speed: 5.4, count: 28, sz: 6 },
    ];
    for (const b of bands) {
      for (let i = 0; i < b.count; i++) {
        const ang = (i / b.count) * Math.PI * 2 + t * b.speed;
        const isFront = Math.sin(ang) >= 0;
        if (isFront !== frontOnly) continue;
        const p = diskPt(ang, b.rx, b.ry);
        const px = snap(p.x);
        const py = snap(p.y);
        // Dark arcade outline + bright stepped plasma pixel block!
        ctx.fillStyle = '#090414';
        ctx.fillRect(px - b.sz / 2 - 2, py - b.sz / 2 - 2, b.sz + 4, b.sz + 4);
        ctx.fillStyle = b.col;
        ctx.fillRect(px - b.sz / 2, py - b.sz / 2, b.sz, b.sz);
      }
    }
  };

  // Back half of accretion disk (passes BEHIND the black hole core!)
  drawAccretionHalf(false);

  // 4) Pure Pitch-Black Hi-Bit Pixel Event Horizon + Blazing Photon Ring
  const coreR = Math.max(12, R * 0.64);
  fillPixelEllipse(ctx, cx, cy, coreR + Q * 1.6, coreR + Q * 1.6, Q, flashAmt > 0.1 ? '#ffffff' : '#5ef4ff');
  fillPixelEllipse(ctx, cx, cy, coreR + Q * 0.6, coreR + Q * 0.6, Q, flashAmt > 0.25 ? '#ffe26a' : '#ffffff');
  fillPixelEllipse(ctx, cx, cy, coreR, coreR, Q, flashAmt > 0.55 ? '#d8fdff' : '#03020a');

  // Subtle inner pixel sparkle swirl inside the event horizon edge
  if (flashAmt > 0.08) {
    fillPixelEllipse(ctx, cx, cy, coreR * (0.35 + flashAmt * 0.65), coreR * (0.35 + flashAmt * 0.65), Q, '#ffffff');
  }

  // Front half of accretion disk (sweeps BOLDLY IN FRONT of the pitch-black event horizon!)
  drawAccretionHalf(true);

  // 5) Crisp Stepped Pixel Plasma Lightning Bolts crackling around the Black Hole!
  const boltCols = ['#7cf2ff', '#ffe26a', '#ff59a8'];
  for (let b = 0; b < 3; b++) {
    const ang = t * 5.8 + b * 2.1 + Math.floor(t * 12) * 0.5;
    ctx.fillStyle = boltCols[b];
    for (let k = 0; k < 7; k++) {
      const f = k / 6;
      const rk = lerp(coreR * 1.05, R * 1.95, f);
      const jit = k === 0 || k === 6 ? 0 : Math.sin(t * 48 + k * 9 + b) * 18;
      const bx = snap(cx + Math.cos(ang + f * 0.45) * rk + jit);
      const by = snap(cy + Math.sin(ang + f * 0.45) * rk * 0.72 + jit * 0.6);
      ctx.fillRect(bx, by, Q, Q);
    }
  }

  ctx.restore();
}

function drawMenuScene(dt) {
  const intro = state.intro;

  // Advance Hi-Bit Black Hole -> Title Ejection intro timeline!
  if (intro.active) {
    intro.t += dt;
    const t = intro.t;

    // Update orbiting pixel debris cubes (orbit inward -> blast outward when title ejects!)
    for (const m of intro.motes) {
      if (!m.bursting) {
        m.radius -= m.speedR * dt;
        m.angle += (m.speedA + 180 / Math.max(40, m.radius)) * dt;
        if (m.radius < 46) {
          m.radius = 180 + Math.random() * 145;
          m.angle = Math.random() * Math.PI * 2;
        }
      } else {
        m.bx += m.burstVx * dt;
        m.by += m.burstVy * dt;
        m.burstVx *= Math.pow(0.28, dt);
        m.burstVy *= Math.pow(0.28, dt);
      }
    }

    // Update expanding quantized pixel shockwaves
    for (let i = intro.shockwaves.length - 1; i >= 0; i--) {
      const sw = intro.shockwaves[i];
      sw.life -= dt;
      sw.r += sw.speed * dt;
      if (sw.life <= 0) intro.shockwaves.splice(i, 1);
    }

    // MOMENT OF EJECTION: Black Hole spits out "HÀNH TRÌNH GIẢI CỨU ORION" title!
    if (t >= INTRO_EJECT_AT && !intro.ejected) {
      intro.ejected = true;
      audio.playMenuReveal();
      const menuEl = document.getElementById('screen-menu');
      if (menuEl) {
        menuEl.classList.remove('intro-playing');
        menuEl.classList.add('intro-ejecting');
      }
      // Blast orbiting debris cubes radially outward + spawn chunky shockwaves & pixel sparks!
      for (const m of intro.motes) {
        m.bursting = true;
        m.bx = BH_CX + Math.cos(m.angle) * m.radius * 0.6;
        m.by = BH_CY + Math.sin(m.angle) * m.radius * 0.42;
        const outAng = Math.atan2(m.by - BH_CY, m.bx - BH_CX) + (Math.random() - 0.5) * 0.4;
        const spd = 280 + Math.random() * 520;
        m.burstVx = Math.cos(outAng) * spd;
        m.burstVy = Math.sin(outAng) * spd;
      }
      intro.shockwaves.push(
        { r: 22, speed: 680, life: 0.52, maxLife: 0.52, color: '#ffffff' },
        { r: 16, speed: 520, life: 0.62, maxLife: 0.62, color: '#2cf6ff' },
        { r: 12, speed: 390, life: 0.68, maxLife: 0.68, color: '#ffd54f' }
      );
      spawnUiBurst(BH_CX, BH_CY, ['#ffffff', '#2cf6ff', '#ffd54f', '#ff59a8', '#ff8c1a'], 46);
    }

    // Collapse sound as the black hole shuts behind the title
    if (t >= INTRO_CLOSE_START && !intro.closedSounded) {
      intro.closedSounded = true;
      audio.playVortexClose();
    }

    // Reveal "BẮT ĐẦU" button & SFX control once title finishes popping out
    if (t >= INTRO_REVEAL_AT && !intro.revealed) {
      intro.revealed = true;
      const menuEl = document.getElementById('screen-menu');
      if (menuEl) {
        menuEl.classList.remove('intro-playing', 'intro-ejecting');
      }
      spawnUiBurst(BH_CX, 492, ['#fff59d', '#ffb72b', '#2cf6ff', '#ffffff'], 24);
    }

    if (t >= INTRO_END_AT) {
      intro.active = false;
    }
  }

  menuCtx.clearRect(0, 0, VIEW_W, VIEW_H);

  // 1) Vast Milky Way Galaxy Main Menu background
  if (assets.menuBg) {
    menuCtx.drawImage(assets.menuBg, 0, 0, VIEW_W, VIEW_H);
  } else {
    menuCtx.fillStyle = '#070b22';
    menuCtx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  // Gentle deep-space edge vignette so golden ORION title shines crisply
  const menuVignette = menuCtx.createLinearGradient(0, 0, 0, VIEW_H);
  menuVignette.addColorStop(0, 'rgba(6, 7, 22, 0.28)');
  menuVignette.addColorStop(0.5, 'rgba(8, 6, 24, 0.10)');
  menuVignette.addColorStop(1, 'rgba(5, 4, 18, 0.34)');
  menuCtx.fillStyle = menuVignette;
  menuCtx.fillRect(0, 0, VIEW_W, VIEW_H);

  // 2) Twinkling pixel stars across the vast Milky Way galaxy
  for (const s of state.menuStars) {
    const a = 0.2 + 0.8 * Math.abs(Math.sin(state.time * s.speed + s.phase));
    menuCtx.globalAlpha = a;
    menuCtx.fillStyle = s.tint;
    menuCtx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
  }
  menuCtx.globalAlpha = 1;

  // 3) Periodic crisp pixel shooting stars gliding diagonally across the galaxy
  const meteorCycle = state.time % 5.4;
  if (meteorCycle < 0.72) {
    const p = meteorCycle / 0.72;
    const mx = 1080 - p * 460;
    const my = 74 + p * 215;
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

  // 4) Floating cosmic stardust fireflies
  for (const f of state.menuFireflies) {
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    if (f.y < 40) {
      f.y = 710;
      f.x = 120 + Math.random() * 1100;
    }
    if (f.x < 0) f.x = VIEW_W;
    if (f.x > VIEW_W) f.x = 0;
    const a = 0.28 + 0.62 * Math.abs(Math.sin(state.time * 3 + f.phase));
    menuCtx.globalAlpha = a;
    menuCtx.fillStyle = f.color;
    menuCtx.fillRect(Math.round(f.x), Math.round(f.y), 4, 4);
  }
  menuCtx.globalAlpha = 1;

  // 5) HI-BIT 2D ARCADE BLACK HOLE (opens -> flashes -> spits out Title -> collapses!)
  if (intro.active && intro.t < INTRO_END_AT) {
    const t = intro.t;
    let bhRadius = 0;
    let bhAlpha = 1;
    let flashAmt = 0;

    if (t < 1.02) {
      bhRadius = 148 * easeInOutCubic(t / 1.02);
    } else if (t < INTRO_EJECT_AT) {
      // Singularity compresses & builds dazzling energy charge right before ejecting the Title!
      const cp = (t - 1.02) / (INTRO_EJECT_AT - 1.02);
      bhRadius = lerp(148, 108, cp);
      flashAmt = cp * 0.95;
    } else if (t < INTRO_CLOSE_START) {
      // Recoil rebound right as the Title explodes out of the event horizon!
      const rp = (t - INTRO_EJECT_AT) / (INTRO_CLOSE_START - INTRO_EJECT_AT);
      bhRadius = 156 - rp * 22 + Math.sin(t * 16) * 5;
      flashAmt = Math.max(0, 1 - rp * 2.6);
    } else {
      // Collapse cleanly back into deep space!
      const closeP = clamp((t - INTRO_CLOSE_START) / (INTRO_END_AT - INTRO_CLOSE_START), 0, 1);
      bhRadius = 134 * Math.pow(1 - closeP, 2.1);
      bhAlpha = 1 - closeP;
    }

    drawHiBitBlackHole(menuCtx, BH_CX, BH_CY, bhRadius, t, bhAlpha, flashAmt);

    // Chunky pixel cosmic debris blocks (orbiting -> bursting outward on ejection!)
    for (const m of intro.motes) {
      const mx = m.bursting
        ? Math.round(m.bx / 4) * 4
        : Math.round((BH_CX + Math.cos(m.angle) * m.radius * 1.15) / 4) * 4;
      const my = m.bursting
        ? Math.round(m.by / 4) * 4
        : Math.round((BH_CY + Math.sin(m.angle) * m.radius * 0.54) / 4) * 4;
      const ma = m.bursting ? clamp(1 - (t - INTRO_EJECT_AT) * 1.15, 0, 1) : bhAlpha * 0.9;
      if (ma <= 0.04) continue;
      menuCtx.globalAlpha = ma;
      menuCtx.fillStyle = '#080414';
      menuCtx.fillRect(mx - 2, my - 2, m.size + 4, m.size + 4);
      menuCtx.fillStyle = m.color;
      menuCtx.fillRect(mx, my, m.size, m.size);
    }
    menuCtx.globalAlpha = 1;

    // Expanding quantized pixel shockwave rings on Title Ejection!
    for (const sw of intro.shockwaves) {
      const a = Math.max(0, sw.life / sw.maxLife);
      menuCtx.save();
      menuCtx.globalAlpha = a;
      menuCtx.fillStyle = sw.color;
      const pts = 48;
      for (let i = 0; i < pts; i++) {
        const ang = (i / pts) * Math.PI * 2;
        const sx = Math.round((BH_CX + Math.cos(ang) * sw.r) / 6) * 6;
        const sy = Math.round((BH_CY + Math.sin(ang) * sw.r * 0.72) / 6) * 6;
        menuCtx.fillRect(sx - 3, sy - 3, 6, 6);
      }
      menuCtx.restore();
    }
  }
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

  // Part 3 (3/3): Raised Club Arm & Sweeping Bow / Shield Arc (pure luminous stars, no wireframe outline!)
  elbow:      { x: -0.62, y: -0.26, r: 4.0, part: 3, col: '#b9e3ff' },
  clubBotL:   { x: -0.75, y: -0.44, r: 3.8, part: 3, col: '#b9e3ff' },
  clubTopL:   { x: -0.80, y: -0.96, r: 4.4, part: 3, col: '#d2f0ff' },
  clubTopR:   { x: -0.66, y: -1.04, r: 4.2, part: 3, col: '#d2f0ff' },
  clubRight:  { x: -0.70, y: -0.49, r: 3.8, part: 3, col: '#b9e3ff' },
  bow0:       { x: 0.18,  y: -1.12, r: 3.8, part: 3, col: '#c4ecff' },
  bow1:       { x: 0.36,  y: -1.04, r: 4.2, part: 3, col: '#c4ecff' },
  bow2:       { x: 0.52,  y: -0.88, r: 4.4, part: 3, col: '#c4ecff' },
  bowGrip:    { x: 0.62,  y: -0.66, r: 5.2, part: 3, col: '#dcf6ff' },
  bow4:       { x: 0.67,  y: -0.42, r: 4.4, part: 3, col: '#c4ecff' },
  bow5:       { x: 0.69,  y: -0.26, r: 4.0, part: 3, col: '#c4ecff' },
  bow6:       { x: 0.64,  y: -0.14, r: 3.8, part: 3, col: '#c4ecff' },
};

const ORION_PART_STARS = {
  1: ['alnitak', 'alnilam', 'mintaka', 'sword1', 'm42', 'sword3', 'saiph', 'rigel'],
  2: ['meissa', 'bellatrix', 'betelgeuse'],
  3: ['elbow', 'clubBotL', 'clubTopL', 'clubTopR', 'clubRight', 'bowGrip', 'bow2', 'bow1', 'bow0', 'bow4', 'bow5', 'bow6'],
};

function getOrionPt(starKey) {
  const s = ORION_STARS[starKey];
  return { x: ORION_CX + s.x * ORION_SX, y: ORION_CY + s.y * ORION_SY };
}

function syncOrionProgressUi() {
  const lit = state.orion.lit;

  // Stage 1: always unlocked, stamped CLEARED once completed!
  const card1 = document.getElementById('stage-card-1');
  const rib1 = document.getElementById('stage-ribbon-1');
  const cta1 = document.getElementById('stage-cta-1');
  const cleared1 = state.clearedStages.has(1);
  if (card1) {
    card1.classList.toggle('chapter-cleared', cleared1);
    if (rib1) rib1.textContent = cleared1 ? '✔ CLEARED' : 'SẴN SÀNG';
    if (cta1) {
      cta1.innerHTML = cleared1
        ? '<span>✔ ĐÃ CLEARED • ↺ CHƠI LẠI</span>'
        : '<span class="cta-pulse">▶ VÀO STAGE 1</span>';
    }
  }

  // Stage 2: locked (shows 🔒, hides title) until 1/3 Orion; unlocked reveals "VỊNH MẶT NẠ"!
  const card2 = document.getElementById('stage-card-2');
  const rib2 = document.getElementById('stage-ribbon-2');
  const cta2 = document.getElementById('stage-cta-2');
  if (card2) {
    const open2 = lit >= 1;
    const cleared2 = state.clearedStages.has(2);
    card2.classList.toggle('chapter-unlocked', open2 || cleared2);
    card2.classList.toggle('chapter-locked', !open2 && !cleared2);
    card2.classList.toggle('chapter-cleared', cleared2);
    if (rib2) {
      rib2.textContent = cleared2 ? '✔ CLEARED' : open2 ? 'ĐÃ MỞ KHÓA' : 'CHƯA MỞ KHÓA';
      rib2.classList.toggle('ribbon-locked', !open2 && !cleared2);
    }
    if (cta2) {
      cta2.classList.toggle('cta-locked', !open2 && !cleared2);
      cta2.innerHTML = cleared2
        ? '<span>✔ ĐÃ CLEARED • ↺ CHƠI LẠI</span>'
        : open2
          ? '<span class="cta-pulse">▶ VÀO STAGE 2</span>'
          : '<span>🔒 CHƯA MỞ KHÓA</span>';
    }
  }

  const card3 = document.getElementById('stage-card-3');
  const rib3 = document.getElementById('stage-ribbon-3');
  const icon3 = document.getElementById('stage-icon-3');
  const cta3 = document.getElementById('stage-cta-3');
  if (card3) {
    const open3 = lit >= 2;
    const cleared3 = state.clearedStages.has(3);
    card3.classList.toggle('chapter-unlocked', open3 || cleared3);
    card3.classList.toggle('chapter-locked', !open3 && !cleared3);
    card3.classList.toggle('chapter-cleared', cleared3);
    if (rib3) {
      rib3.textContent = cleared3 ? '✔ CLEARED' : open3 ? 'BOSS MỞ KHÓA' : 'CHƯA MỞ KHÓA';
    }
    if (icon3) icon3.textContent = cleared3 ? '👑' : open3 ? '⚡' : '🔒';
    if (cta3) {
      cta3.classList.toggle('cta-locked', !open3 && !cleared3);
      cta3.innerHTML = cleared3
        ? '<span>✔ ĐÃ CLEARED • ↺ CHƠI LẠI</span>'
        : open3
          ? '<span class="cta-pulse">▶ VÀO STAGE 3</span>'
          : '<span>🔒 CHƯA MỞ KHÓA</span>';
    }
  }
}

function enterStageSelect() {
  for (const tid of state.orion.igniteTimers) clearTimeout(tid);
  state.orion.igniteTimers = [];

  // Stamp any newly completed stages as CLEARED right upon returning to Stage Select!
  const newlyCleared = [...state.pendingClearedStages];
  state.pendingClearedStages.clear();
  for (const sNum of newlyCleared) {
    state.clearedStages.add(sNum);
  }

  syncChapter1Preview();
  syncOrionProgressUi();

  // Animate crisp CLEARED stamp slam + celebratory emerald-gold particles on newly cleared stage cards!
  newlyCleared.forEach((sNum) => {
    const card = document.getElementById(`stage-card-${sNum}`);
    if (!card) return;
    card.classList.remove('just-cleared');
    void card.offsetWidth;
    card.classList.add('just-cleared');
    const pos = getElementViewportCenter(card);
    spawnUiBurst(pos.x, pos.y, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff'], 28);
  });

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

      // Burst radiant pixel stardust sequentially along the newly lit 1/3 of Orion over its 5.2s awakening!
      const starKeys = ORION_PART_STARS[level] || [];
      starKeys.forEach((k, idx) => {
        const s = ORION_STARS[k];
        if (!s) return;
        const starDelay = Math.round((idx / Math.max(1, starKeys.length)) * 3200);
        const stid = setTimeout(() => {
          if (state.screen !== 'chapters') return;
          const pt = getOrionPt(k);
          spawnUiBurst(pt.x, pt.y, ['#ffffff', '#7cf2ff', '#ffe26a', s.col], s.major ? 22 : 10);
        }, starDelay);
        state.orion.igniteTimers.push(stid);
      });
    }, 450 + step * 5450);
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
  // 6x slower / longer luminous awakening (~5.26 seconds per 1/3 of Orion: 1 / 0.19 ≈ 5.26s!)
  for (let p = 0; p < 3; p++) {
    const target = state.orion.lit > p ? 1 : 0;
    const cur = state.orion.segGlow[p];
    if (cur < target) {
      state.orion.segGlow[p] = Math.min(1, cur + dt * 0.19);
    } else if (cur > target) {
      state.orion.segGlow[p] = Math.max(0, cur - dt * 1.2);
    }
  }

  ctx.save();

  // 1) Iconic diagonal electric-blue cosmic flare across Orion's chest (Part 2 — pure glow, NO outline!)
  const chestGlow = easeInOutCubic(clamp((state.orion.segGlow[1] - 0.18) / 0.65, 0, 1));
  const b1 = getOrionPt('betelgeuse');
  const b2 = getOrionPt('bellatrix');
  const mx = lerp(b1.x, b2.x, 0.56);
  const my = lerp(b1.y, b2.y, 0.56) + 12;
  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate(-0.42);
  const fAlpha = 0.14 + chestGlow * 0.86;
  const fGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 36);
  fGrad.addColorStop(0, `rgba(255, 255, 255, ${fAlpha.toFixed(2)})`);
  fGrad.addColorStop(0.28, `rgba(56, 224, 255, ${(fAlpha * 0.85).toFixed(2)})`);
  fGrad.addColorStop(1, 'rgba(20, 100, 255, 0)');
  ctx.fillStyle = fGrad;
  ctx.scale(0.32, 1.48);
  ctx.beginPath();
  ctx.arc(0, 0, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2) Pure Orion Stars & M42 Nebula (NO wireframe outlines — stars awaken sequentially over 5.26s per 1/3!)
  for (let part = 1; part <= 3; part++) {
    const keys = ORION_PART_STARS[part];
    const segRaw = state.orion.segGlow[part - 1];
    const count = keys.length;
    keys.forEach((key, localIdx) => {
      const s = ORION_STARS[key];
      const pt = getOrionPt(key);
      // Stagger each star cleanly across the 5.26s sweep so starlight cascades majestically across Orion!
      const startF = count > 1 ? (localIdx / (count - 1)) * 0.55 : 0;
      const starG = easeInOutCubic(clamp((segRaw - startF) / 0.45, 0, 1));
      const twinkle = 0.86 + 0.14 * Math.sin(state.time * 4.2 + part * 5 + localIdx * 1.7);
      const brightness = starG > 0.01 ? (0.14 + starG * 0.86) * twinkle : 0.12 + 0.05 * twinkle;

      // Subtle rising cosmic sparkle surge while a star is actively awakening!
      if (starG > 0.08 && starG < 0.92 && Math.random() < dt * 2.2) {
        state.fxParticles.push({
          x: pt.x + (Math.random() - 0.5) * 14,
          y: pt.y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 34,
          vy: -18 - Math.random() * 28,
          size: 4,
          color: Math.random() < 0.5 ? '#ffffff' : s.col,
          life: 0.55,
          maxLife: 0.55,
          gravity: 0,
        });
      }

      if (s.nebula) {
        ctx.save();
        const nebR = 18 + starG * 22;
        const ng = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, nebR);
        ng.addColorStop(0, `rgba(140, 232, 255, ${(0.14 + starG * 0.58).toFixed(2)})`);
        ng.addColorStop(0.55, `rgba(116, 134, 255, ${(0.08 + starG * 0.28).toFixed(2)})`);
        ng.addColorStop(1, 'rgba(40, 60, 180, 0)');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, nebR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawStarFlare(ctx, pt.x, pt.y, s.r, s.col, brightness, Boolean(s.major));
    });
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

  // Incoming starlight beam from Stage 3 NFM soaring straight into Orion Constellation!
  const ib = state.orion.incomingBeam;
  if (ib && ib.active) {
    ib.progress += dt * 0.62;
    const p = clamp(ib.progress, 0, 1);
    const startX = VIEW_W * 0.5;
    const startY = VIEW_H + 30;
    const endX = 672;
    const endY = 232;
    const headY = lerp(startY, endY, easeOutCubic(Math.min(1, p * 1.45)));
    const fadeOut = p > 0.65 ? clamp(1 - (p - 0.65) / 0.35, 0, 1) : 1;

    chaptersCtx.save();
    // Outer radiant cyan-gold pillar
    const grad = chaptersCtx.createLinearGradient(startX, startY, endX, headY);
    grad.addColorStop(0, `rgba(44, 246, 255, ${0.15 * fadeOut})`);
    grad.addColorStop(0.55, `rgba(255, 226, 106, ${0.72 * fadeOut})`);
    grad.addColorStop(1, `rgba(255, 255, 255, ${0.98 * fadeOut})`);
    chaptersCtx.strokeStyle = grad;
    chaptersCtx.lineWidth = 26 * fadeOut;
    chaptersCtx.lineCap = 'round';
    chaptersCtx.beginPath();
    chaptersCtx.moveTo(startX, startY);
    chaptersCtx.lineTo(endX, headY);
    chaptersCtx.stroke();

    // Inner white-hot core
    chaptersCtx.strokeStyle = `rgba(255, 255, 255, ${0.95 * fadeOut})`;
    chaptersCtx.lineWidth = 8 * fadeOut;
    chaptersCtx.beginPath();
    chaptersCtx.moveTo(startX, startY);
    chaptersCtx.lineTo(endX, headY);
    chaptersCtx.stroke();

    // Starlight orb at the leading tip + impact halo on Orion!
    const orbR = p < 0.7 ? 24 : lerp(24, 150, (p - 0.7) / 0.3);
    const orbGrad = chaptersCtx.createRadialGradient(endX, headY, 2, endX, headY, orbR);
    orbGrad.addColorStop(0, `rgba(255, 255, 255, ${0.98 * fadeOut})`);
    orbGrad.addColorStop(0.35, `rgba(255, 226, 106, ${0.78 * fadeOut})`);
    orbGrad.addColorStop(0.7, `rgba(44, 246, 255, ${0.35 * fadeOut})`);
    orbGrad.addColorStop(1, 'rgba(44, 246, 255, 0)');
    chaptersCtx.fillStyle = orbGrad;
    chaptersCtx.beginPath();
    chaptersCtx.arc(endX, headY, orbR, 0, Math.PI * 2);
    chaptersCtx.fill();
    chaptersCtx.restore();

    if (ib.progress >= 1) {
      ib.active = false;
      ib.progress = 0;
    }
  }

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
  state.boatQuiz.pendingMode = 'idle';
  state.boatQuiz.hoveringBoat = false;
  state.boatQuiz.quizOpen = false;
  state.boatQuiz.questionIdx = 0;
  state.boatQuiz.answeredCount = 0;
  state.boatQuiz.unlocked = false;
  state.boatQuiz.celebrateFireworkTimer = 0;
  closeQuizOverlay(true);
  state.stageParticles = [];
  state.lightningBolts = [];
  state.floatingTexts = [];
  state.steamPuffs = [];
  state.waterDrops = [];

  const activeRoster = getActiveRoster();
  const n = activeRoster.length;
  state.chars = activeRoster.map((r, idx) => {
    // Spread characters cleanly across left & right beach zones so the boat on water is never obscured!
    const sideLeft = idx % 2 === 0;
    const halfIdx = Math.floor(idx / 2);
    const halfTotal = Math.max(1, Math.ceil(n / 2));
    const sx = sideLeft
      ? Math.round(lerp(118, 378, halfTotal === 1 ? 0.5 : halfIdx / (halfTotal - 1)))
      : Math.round(lerp(632, 892, halfTotal === 1 ? 0.5 : halfIdx / (halfTotal - 1)));
    const sy = Math.round(lerp(592, 692, (idx % 3) / 2));
    return {
      ...r,
      hp: MAX_HP,
      maxHp: MAX_HP,
      x: sx,
      y: sy,
      targetX: sx,
      targetY: sy,
      vx: 0,
      vy: 0,
      facing: sideLeft ? 1 : -1,
      action: 'idle_pose',
      actionTimer: 0.3 + idx * 0.25,
      animTime: idx * 0.45,
      hitFlash: 0,
      hitShake: 0,
      charredTimer: 0,
      knockVx: 0,
      partnerId: -1,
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

  if (n >= 1) assignRoamTarget(state.chars[0]);
  if (n >= 2) assignRoamTarget(state.chars[1]);
  if (n >= 4) assignRoamTarget(state.chars[Math.floor(n / 2)]);
  if (n >= 6) assignRoamTarget(state.chars[n - 1]);

  state.rpsCooldown = 0.6;
  state.talkCooldown = 2.0;

  syncChapter1Preview();
  buildHudDom();
  syncBoatQuizUi();
  updateTeamBanners();
}

function setActivityPill(_text) {
  // Activity pill removed per clean HUD layout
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
    btn.title = `Chọn ${ch.tag} trả lời câu hỏi mở khóa thuyền!`;
    btn.innerHTML = `
      <img id="hud-img-${ch.id}" src="${ch.portraitSrc}" alt="${ch.tag}" />
      <div class="portrait-hit-cue" id="hud-cue-${ch.id}">⛵ CHỌN</div>
      <div class="portrait-flash"></div>
      <div class="portrait-ko-stamp">K.O.</div>
      <div class="portrait-hotseat-stamp">TRẢ LỜI</div>
    `;

    btn.addEventListener('mouseenter', () => {
      state.hoveredCharId = ch.id;
      audio.playHover();
    });
    btn.addEventListener('mouseleave', () => {
      if (state.hoveredCharId === ch.id) state.hoveredCharId = -1;
    });
    btn.addEventListener('click', () => {
      onStage1PortraitClick(ch.id, btn);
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

  const mode = state.boatQuiz.pendingMode;
  img.src = ch.hp <= 6 ? ch.portraitInjuredSrc : ch.portraitSrc;
  btn.classList.toggle('state-critical', mode === 'idle' && ch.hp > 0 && ch.hp <= 3);
  btn.classList.toggle('state-ko', ch.hp === 0);
  btn.classList.toggle('state-hotseat', false);
  btn.classList.toggle('pick-wrong-target', mode === 'pick_wrong' && ch.hp > 0);
  btn.classList.toggle('pick-correct-target', mode === 'pick_correct' && ch.hp > 0);

  if (cue) {
    cue.textContent =
      ch.hp === 0
        ? 'K.O.'
        : mode === 'pick_wrong'
          ? '⚡ -1 MÁU'
          : mode === 'pick_correct'
            ? '✔ ĐÚNG!'
            : '⛵';
  }
  btn.title =
    ch.hp === 0
      ? `${ch.tag} đã gục (0/${ch.maxHp} máu)`
      : mode === 'pick_wrong'
        ? `Ấn để trừ 1 máu ${ch.tag} (trả lời sai)!`
        : mode === 'pick_correct'
          ? `Ấn để chọn ${ch.tag} trả lời đúng (người khác -1 máu)!`
          : `Ấn vào chiếc thuyền trên mặt nước để mở câu hỏi!`;

  if (state.boatQuiz.unlocked) {
    stateTxt.textContent = 'LÊN THUYỀN ★';
    stateTxt.className = 'prisoner-state-text hotseat';
  } else if (ch.hp >= 7) {
    stateTxt.textContent = 'KHỎE';
    stateTxt.className = 'prisoner-state-text';
  } else if (ch.hp >= 4) {
    stateTxt.textContent = 'BỊ THƯƠNG';
    stateTxt.className = 'prisoner-state-text injured';
  } else if (ch.hp >= 1) {
    stateTxt.textContent = 'NGUY KỊCH!';
    stateTxt.className = 'prisoner-state-text critical';
  } else {
    stateTxt.textContent = 'GỤC (K.O.)';
    stateTxt.className = 'prisoner-state-text ko';
  }

  let html = '';
  for (let i = 0; i < ch.maxHp; i++) {
    const filled = i < ch.hp;
    const isCriticalLast = ch.hp > 0 && ch.hp <= 3 && i < ch.hp;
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
  const fracCls = ch.hp === 0 ? 'hp-fraction zero' : ch.hp <= 3 ? 'hp-fraction low' : 'hp-fraction';
  html += `<span class="${fracCls}">${ch.hp}/${ch.maxHp}</span>`;
  heartsWrap.innerHTML = html;
}

function syncBoatQuizUi() {
  const tip = document.getElementById('hud-tip');
  const bq = state.boatQuiz;
  if (tip) {
    tip.classList.remove('hotseat-active', 'pick-wrong', 'pick-correct');
    if (bq.unlocked) {
      tip.textContent = '⛵ ĐÃ MỞ KHÓA THUYỀN! LÊN THUYỀN THÔI!';
      tip.classList.add('hotseat-active');
    } else if (bq.pendingMode === 'pick_wrong') {
      tip.textContent = '⚡ Chọn nhân vật bị trừ 1 máu!';
      tip.classList.add('pick-wrong');
    } else if (bq.pendingMode === 'pick_correct') {
      tip.textContent = '✔ Chọn người trả lời ĐÚNG!';
      tip.classList.add('pick-correct');
    } else {
      tip.textContent = `⛵ Ấn vào thuyền để hỏi (${bq.answeredCount}/${S26_QUESTIONS.length})`;
    }
  }
  state.chars.forEach((ch) => refreshHudRow(ch.id, false));
}

function updateTeamBanners() {
  const allKo = state.chars.length > 0 && state.chars.every((c) => c.hp === 0);
  const koBanner = document.getElementById('team-ko-banner');
  if (koBanner) koBanner.classList.toggle('hidden', !allKo);
}

// ============================================================================
// FIRST-TIME STAGE TUTORIAL OVERLAY (STAGE 1 & STAGE 2)
// ============================================================================
const STAGE_TUTORIALS = {
  1: {
    badge: '📖 LUẬT CHƠI • VÒNG 1 (GIẢI CỨU TEAMLEAD)',
    title: 'HOANG ĐẢO SẤM SÉT',
    steps: [
      'Các <strong>Teamlead</strong> bị đưa đến đảo hoang, mỗi anh có <strong>9 máu</strong>.',
      'Nhiệm vụ của các bạn <strong>PS</strong>: giải cứu <strong>Teamlead</strong> của đội mình.',
      '<strong>Giơ tay và hô to tên Teamlead</strong> để giành quyền trả lời.',
      '<strong>Trả lời đúng</strong>: Teamlead của đội được an toàn; các Teamlead còn lại bị sét đánh, <strong>trừ 1 máu</strong>.',
      '<strong>Trả lời sai</strong>: Teamlead của đội bị sét đánh, <strong>trừ 1 máu</strong>; các Teamlead còn lại an toàn.',
      'Sau <strong>9 câu hỏi</strong>, các Teamlead lên thuyền đến hòn đảo tiếp theo.',
    ],
  },
  2: {
    badge: '📖 LUẬT CHƠI • VÒNG 2 (GIẢI CỨU RFM)',
    title: 'VỊNH MẶT NẠ',
    steps: [
      'Các anh <strong>RFM</strong> bị trói ở một đảo hoang khác.',
      'Nhiệm vụ: <strong>Teamlead cùng 5 bạn PS</strong> giải cứu RFM.',
      '<strong>Teamlead mô tả hình ảnh</strong> của anh RFM, các bạn <strong>PS vẽ lại</strong> theo mô tả.',
      'Mỗi bạn PS chỉ được <strong>vẽ 1 nét</strong> trong mỗi lượt vẽ.',
      'Đội <strong>vẽ giống nhất</strong> giành chiến thắng và giải cứu được RFM.',
    ],
  },
  3: {
    badge: '📖 LUẬT CHƠI • VÒNG 3 (GIẢI CỨU NFM)',
    title: 'PHÁO ĐÀI TRÊN KHÔNG',
    steps: [
      'Nhiệm vụ: các anh <strong>Teamlead</strong> giải cứu anh <strong>NFM</strong>.',
      'Màn hình lần lượt hiện <strong>3 hình nền địa danh</strong> (Đài phun nước, Sư tử phun nước, Tháp nghiêng Pisa).',
      'Các anh <strong>Teamlead tạo dáng</strong> cùng hình ảnh trên màn hình.',
      'Các bạn <strong>PS được phát máy</strong> để chụp ảnh cùng Teamlead.',
      'Đội có hình ảnh tạo dáng <strong>sáng tạo nhất</strong> giành chiến thắng!',
    ],
  },
};

function showStageTutorialIfFirstTime(stageNum) {
  if (state.seenTutorial.has(stageNum)) return;
  const spec = STAGE_TUTORIALS[stageNum];
  if (!spec) return;
  state.seenTutorial.add(stageNum);

  const overlay = document.getElementById('stage-tutorial-overlay');
  const badge = document.getElementById('tutorial-badge');
  const title = document.getElementById('tutorial-title');
  const list = document.getElementById('tutorial-list');
  if (!overlay) return;

  if (badge) badge.textContent = spec.badge;
  if (title) title.textContent = spec.title;
  if (list) {
    list.innerHTML = spec.steps.map((s) => `<li>${s}</li>`).join('');
  }
  overlay.classList.remove('hidden');
}

function closeStageTutorial(silent = false) {
  const overlay = document.getElementById('stage-tutorial-overlay');
  if (overlay) overlay.classList.add('hidden');
  if (!silent) audio.playClick();
}

// ============================================================================
// STAGE 1 — LOCKED BOAT & 9-QUESTION SAMSUNG GALAXY S26 UNLOCK LOOP
// ============================================================================
function onStage1PortraitClick(id, portraitBtnEl = null) {
  if (state.boatQuiz.quizOpen || state.boatQuiz.unlocked) return;
  const ch = getCharById(id);
  if (!ch) return;

  const mode = state.boatQuiz.pendingMode;
  if (mode === 'idle') {
    audio.playClick();
    ch.bubble = { text: 'Ấn vào thuyền mở câu hỏi! ⛵', timer: 1.8, style: 'rps' };
    return;
  }

  if (ch.hp <= 0) {
    audio.playLocked();
    ch.hitShake = 0.25;
    return;
  }

  if (mode === 'pick_wrong') {
    // Only the selected wrong-answerer gets struck by lightning (-1 HP)!
    state.boatQuiz.pendingMode = 'idle';
    damagePrisoner(ch.id, portraitBtnEl, false, true);
    advanceBoatQuestionProgress();
  } else if (mode === 'pick_correct') {
    // Selected winner keeps HP & celebrates; ALL OTHER alive characters get struck by lightning (-1 HP)!
    state.boatQuiz.pendingMode = 'idle';
    audio.playVictoryFanfare();
    if (portraitBtnEl) {
      const pos = getElementViewportCenter(portraitBtnEl);
      spawnUiBurst(pos.x + 40, pos.y, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff'], 24);
    }
    for (let i = 0; i < 16; i++) {
      state.stageParticles.push({
        x: ch.x + (Math.random() - 0.5) * 70,
        y: ch.y - 60 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 80,
        vy: -80 - Math.random() * 90,
        size: 6,
        color: i % 2 === 0 ? '#5cff9a' : '#ffe26a',
        life: 0.9,
        maxLife: 0.9,
        gravity: 60,
      });
    }
    state.floatingTexts.push({
      x: ch.x,
      y: ch.y - ch.baseH * getDepthScale(ch.y) * 0.88,
      vy: -60,
      text: 'ĐÚNG! ★',
      color: '#5cff9a',
      scale: 1.25,
      life: 1.25,
      maxLife: 1.25,
    });
    ch.bubble = { text: 'Chuẩn luôn!! ★', timer: 2.0, style: 'happy' };

    const others = state.chars.filter((c) => c.id !== ch.id && c.hp > 0);
    others.forEach((other, idx) => {
      damagePrisoner(other.id, null, true, idx === 0);
    });
    advanceBoatQuestionProgress();
  }
}

function handleSkipAllDamage(triggerBtnEl = null) {
  if (state.boatQuiz.unlocked) return;
  if (state.boatQuiz.quizOpen) closeQuizOverlay(true);
  state.boatQuiz.pendingMode = 'idle';

  if (triggerBtnEl) {
    triggerButtonFX(triggerBtnEl, ['#ff9f1c', '#ff3859', '#ffe26a', '#ffffff']);
  }

  // Nobody answered right -> ALL alive characters lose 1 HP (lightning strike!) & advance to next question!
  const alive = state.chars.filter((c) => c.hp > 0);
  alive.forEach((ch, idx) => {
    damagePrisoner(ch.id, null, true, idx === 0);
  });
  advanceBoatQuestionProgress();
}

function isPointOnStage1Boat(sx, sy) {
  if (state.boatQuiz.quizOpen || state.boatQuiz.unlocked) return false;
  const cx = STAGE1_BOAT.x;
  const cy = STAGE1_BOAT.y;
  return sx >= cx - 125 && sx <= cx + 125 && sy >= cy - 105 && sy <= cy + 55;
}

function openQuizForBoat() {
  if (state.boatQuiz.quizOpen || state.boatQuiz.unlocked) return;
  if (state.boatQuiz.answeredCount >= S26_QUESTIONS.length) return;

  if (state.boatQuiz.pendingMode !== 'idle') {
    audio.playLocked();
    const tip = document.getElementById('hud-tip');
    if (tip) {
      tip.classList.remove('card-shake');
      void tip.offsetWidth;
      tip.classList.add('card-shake');
    }
    return;
  }

  const qIdx = state.boatQuiz.questionIdx % S26_QUESTIONS.length;
  const q = S26_QUESTIONS[qIdx];

  const overlay = document.getElementById('quiz-overlay');
  const badge = document.getElementById('quiz-badge');
  const topic = document.getElementById('quiz-topic');
  const qText = document.getElementById('quiz-question-text');
  const optionsGrid = document.getElementById('quiz-options-grid');
  const ansBox = document.getElementById('quiz-answer-box');
  const ansText = document.getElementById('quiz-answer-text');
  const toggleBtn = document.getElementById('btn-quiz-toggle-ans');

  if (badge) badge.textContent = `CÂU HỎI ${state.boatQuiz.answeredCount + 1} / ${S26_QUESTIONS.length} • THÔNG SỐ ORION`;
  if (topic) topic.textContent = q.topic;
  if (qText) qText.textContent = q.question;
  if (optionsGrid && q.options) {
    optionsGrid.innerHTML = ['A', 'B', 'C', 'D']
      .map(
        (key) => `
        <div class="quiz-option-card" data-opt-key="${key}">
          <span class="quiz-option-key">${key}</span>
          <span class="quiz-option-val">${q.options[key]}</span>
        </div>`
      )
      .join('');
    optionsGrid.dataset.correctKey = q.correctKey || '';
  }
  if (ansText) ansText.textContent = q.answer;
  if (ansBox) ansBox.classList.add('hidden');
  if (toggleBtn) toggleBtn.textContent = '👁 HIỂN THỊ ĐÁP ÁN';

  state.boatQuiz.quizOpen = true;
  state.boatQuiz.hoveringBoat = false;
  stageCanvas.style.cursor = 'default';
  if (overlay) overlay.classList.remove('hidden');

  audio.ensureContext();
  audio.playCardDeal();
  spawnUiBurst(STAGE1_BOAT.x, STAGE1_BOAT.y - 20, ['#ffd54f', '#2cf6ff', '#ffffff'], 24);
}

function closeQuizOverlay(silent = false) {
  state.boatQuiz.quizOpen = false;
  const overlay = document.getElementById('quiz-overlay');
  if (overlay) overlay.classList.add('hidden');
  if (!silent) audio.playClick();
}

function advanceBoatQuestionProgress() {
  state.boatQuiz.questionIdx = (state.boatQuiz.questionIdx + 1) % S26_QUESTIONS.length;
  state.boatQuiz.answeredCount += 1;

  // Sparkle unlock feedback on the boat!
  spawnMetalSparks(STAGE1_BOAT.x, STAGE1_BOAT.y - 26, 12);

  if (state.boatQuiz.answeredCount >= S26_QUESTIONS.length) {
    triggerBoatUnlockedCelebration();
  } else {
    syncBoatQuizUi();
  }
}

function triggerBoatUnlockedCelebration() {
  if (state.boatQuiz.unlocked) return;
  state.boatQuiz.unlocked = true;
  state.boatQuiz.hoveringBoat = false;
  state.boatQuiz.celebrateFireworkTimer = 0;
  stageCanvas.style.cursor = 'default';

  // Mark Stage 1 cleared & queue +1/3 Orion
  state.pendingClearedStages.add(1);
  if (state.orion.lit + state.orion.pending < 3) {
    state.orion.pending += 1;
  }

  audio.playVictoryFanfare();
  spawnUiBurst(STAGE1_BOAT.x, STAGE1_BOAT.y - 30, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ff5978', '#ffffff'], 46);
  state.floatingTexts.push({
    x: STAGE1_BOAT.x,
    y: STAGE1_BOAT.y - 75,
    vy: -42,
    text: 'MỞ KHÓA THUYỀN! ★',
    color: '#5cff9a',
    scale: 1.25,
    life: 2.2,
    maxLife: 2.2,
  });

  // All characters celebrate happily for ~1.7s, then run together to board the unlocked boat!
  state.chars.forEach((ch, idx) => {
    ch.partnerId = -1;
    ch.rps = null;
    ch.arrivedAtMeet = false;
    ch.charredTimer = 0;
    if (ch.hp <= 0) ch.hp = 1; // Revive so everyone can celebrate & escape together!
    ch.action = 'boat_celebrate';
    ch.actionTimer = 1.65 + (idx % 3) * 0.22;
    ch.targetX = STAGE1_BOAT.x + (Math.random() - 0.5) * 66;
    ch.targetY = STAGE1_BOAT.y + 34;
    ch.bubble = {
      text: BOAT_CELEBRATE_LINES[idx % BOAT_CELEBRATE_LINES.length],
      timer: 2.6,
      style: 'happy',
    };
  });

  syncBoatQuizUi();
}

function handleQuizWrong(triggerBtnEl = null) {
  if (!state.boatQuiz.quizOpen) return;
  if (triggerBtnEl) {
    triggerButtonFX(triggerBtnEl, ['#ff3859', '#ff8da1', '#ffd54f', '#ffffff']);
  }
  audio.playClick();
  closeQuizOverlay(true);
  // Return to Stage 1 main screen to pick WHICH character loses 1 HP!
  state.boatQuiz.pendingMode = 'pick_wrong';
  syncBoatQuizUi();
}

function handleQuizCorrect(triggerBtnEl = null) {
  if (!state.boatQuiz.quizOpen) return;
  if (triggerBtnEl) {
    triggerButtonFX(triggerBtnEl, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
  }
  audio.playStart();
  closeQuizOverlay(true);
  // Return to Stage 1 main screen to pick WHO answered correctly (all others lose 1 HP)!
  state.boatQuiz.pendingMode = 'pick_correct';
  syncBoatQuizUi();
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
      if (partner.hp > 0 && !state.boatQuiz.unlocked) {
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

function spawnLightningBolt(targetX, targetY) {
  // Build jagged Hi-Bit pixel lightning segments from top storm sky (y=0) straight down to character!
  const pts = [{ x: targetX + (Math.random() - 0.5) * 44, y: 0 }];
  const steps = 9;
  for (let i = 1; i < steps; i++) {
    const frac = i / steps;
    pts.push({
      x: targetX + (Math.random() - 0.5) * (66 * (1 - frac * 0.5)),
      y: Math.round(targetY * frac),
    });
  }
  pts.push({ x: targetX, y: Math.round(targetY) });

  // Add 2 crisp side branches
  const branches = [];
  for (const idx of [3, 6]) {
    const p = pts[idx];
    const dir = idx === 3 ? -1 : 1;
    branches.push([
      { x: p.x, y: p.y },
      { x: p.x + dir * (28 + Math.random() * 20), y: p.y + 34 },
      { x: p.x + dir * (46 + Math.random() * 24), y: p.y + 66 },
    ]);
  }

  state.lightningBolts.push({
    pts,
    branches,
    tx: targetX,
    ty: targetY,
    life: 0.42,
    maxLife: 0.42,
  });
}

function damagePrisoner(id, portraitBtnEl = null, silentPill = false, playSfx = true) {
  const ch = getCharById(id);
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
    btnEl.classList.add('is-zapped');
    clearTimeout(btnEl._zapTimer);
    btnEl._zapTimer = setTimeout(() => btnEl.classList.remove('is-zapped'), 1650);
    const pos = getElementViewportCenter(btnEl);
    spawnUiBurst(
      pos.x + 58,
      pos.y,
      ['#fff9a6', '#2cf6ff', '#ffffff', '#ffd54f'],
      14
    );
  }

  if (ch.hp <= 0) {
    if (playSfx) audio.playLocked();
    ch.hitShake = 0.25;
    ch.hitFlash = 0.14;
    return;
  }

  ch.hp = Math.max(0, ch.hp - 1);
  if (playSfx) audio.playLightningZap();
  refreshHudRow(id, true);

  // Lightning strike + blackened charred face — NO speech bubble when taking damage!
  ch.bubble = null;
  ch.hitFlash = 0.34;
  ch.hitShake = 0.48;
  ch.charredTimer = 1.65;
  ch.knockVx = (ch.x > 500 ? -1 : 1) * (ch.hp === 0 ? 110 : 65);
  state.screenShake = Math.max(state.screenShake, ch.hp === 0 ? 14 : 9);

  const headY = ch.y - ch.baseH * getDepthScale(ch.y) * 0.68;
  spawnLightningBolt(ch.x, headY);
  spawnStageHitBurst(ch.x, headY, ch.hp === 0);
  // Electric yellow-cyan sparks + soot smoke puffs
  for (let i = 0; i < 12; i++) {
    state.stageParticles.push({
      x: ch.x + (Math.random() - 0.5) * 44,
      y: headY + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 160,
      vy: -60 - Math.random() * 120,
      size: 5,
      color: i % 2 === 0 ? '#fff699' : '#5ef4ff',
      life: 0.42,
      maxLife: 0.42,
      gravity: 240,
    });
  }

  state.floatingTexts.push({
    x: ch.x + (Math.random() - 0.5) * 16,
    y: headY - 16,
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
  } else {
    ch.action = 'hit';
    ch.actionTimer = 0.52;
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
    healedCount++;
    ch.hp = ch.maxHp;
    ch.partnerId = -1;
    ch.rps = null;
    ch.arrivedAtMeet = false;
    ch.hitFlash = 0;
    ch.hitShake = 0;
    ch.knockVx = 0;
    ch.bubble = { text: 'Khỏe lại rồi!', timer: 1.6, style: 'happy' };
    if (!state.boatQuiz.unlocked) {
      assignRoamTarget(ch);
    }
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
      ? `ĐÃ HỒI ĐẦY ${MAX_HP}/${MAX_HP} MÁU CHO ${healedCount} THÀNH VIÊN TRÊN HOANG ĐẢO!`
      : 'TẤT CẢ THÀNH VIÊN ĐÃ ĐẦY MÁU!'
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
  let best = { x: 240, y: 635 };
  let bestScore = -1;
  for (let attempt = 0; attempt < 18; attempt++) {
    const y = preferFront
      ? lerp(632, CAGE.floorFrontY - 4, Math.random())
      : lerp(CAGE.floorBackY + 8, CAGE.floorFrontY - 6, Math.random());
    const { minX, maxX } = getFloorXBounds(y);
    // Keep characters mostly along left & right beach sides (and lower foreground) so center water boat stays completely clear!
    let x;
    if (y < 632 && Math.random() < 0.85) {
      x = Math.random() < 0.5
        ? lerp(minX + 18, 376, Math.random())
        : lerp(632, maxX - 18, Math.random());
    } else {
      x = lerp(minX + 18, maxX - 18, Math.random());
    }

    let minDist = 999;
    for (const o of state.chars) {
      if (o.id === excludeId || o.action === 'boarded_boat') continue;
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

function isAvailableForSocial(ch, minHp) {
  return (
    !state.boatQuiz.unlocked &&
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
  const injuredTalk = a.hp <= 6 || b.hp <= 6;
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
  const isBoatRun = ch.action === 'walk_to_boat';
  if (dist < (isBoatRun ? 16 : 7)) {
    ch.x = ch.targetX;
    ch.y = ch.targetY;
    ch.vx = 0;
    ch.vy = 0;
    return true;
  }

  const baseSpeed = isBoatRun ? 155 : ch.hp >= 7 ? 76 : ch.hp >= 4 ? 50 : 30;
  let vx = (dx / dist) * baseSpeed;
  let vy = (dy / dist) * baseSpeed * (isBoatRun ? 0.9 : 0.65);

  // Soft steering separation from other characters inside the beach clearing
  if (!isBoatRun) {
    for (const o of state.chars) {
      if (o.id === ch.id || o.id === ch.partnerId || o.action === 'boarded_boat') continue;
      const ox = ch.x - o.x;
      const oy = (ch.y - o.y) * 2.1;
      const od = Math.hypot(ox, oy);
      const minSep = o.hp === 0 ? 64 : 56;
      if (od > 0.1 && od < minSep) {
        const push = ((minSep - od) / minSep) * 86;
        vx += (ox / od) * push;
        vy += (oy / od) * push * 0.48;
      }
    }
  }

  if (Math.abs(vx) > 6) ch.facing = vx >= 0 ? 1 : -1;

  if (isBoatRun) {
    ch.x += vx * dt;
    ch.y += vy * dt;
  } else {
    const next = clampToCageFloor(ch.x + vx * dt, ch.y + vy * dt);
    ch.x = next.x;
    ch.y = next.y;
  }
  ch.vx = vx;
  ch.vy = vy;

  // Little footstep dust puffs while walking!
  ch.dustTimer -= dt;
  if (ch.dustTimer <= 0) {
    ch.dustTimer = isBoatRun ? 0.16 : ch.hp >= 7 ? 0.24 : 0.42;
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

  // Ambient Cannibal Island Volcano Embers, Blazing Tiki Torches & Bubbling Cauldron Steam
  if (Math.random() < dt * 4.4) {
    const pick = Math.random();
    if (pick < 0.28) {
      // Bubbling tribal cauldron green-gold steam rising on the left edge
      state.steamPuffs.push({
        x: 126 + (Math.random() - 0.5) * 44,
        y: 416 + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 14,
        vy: -26 - Math.random() * 20,
        r: 4 + Math.random() * 4,
        tint: 'rgba(182, 235, 112,',
        life: 1.7,
        maxLife: 1.7,
      });
    } else if (pick < 0.72) {
      // Blazing torch & cauldron fire embers
      const torchX = pick < 0.44 ? 50 : pick < 0.58 ? 304 : 942;
      const torchY = pick < 0.44 ? 320 : pick < 0.58 ? 336 : 334;
      state.steamPuffs.push({
        x: torchX + (Math.random() - 0.5) * 22,
        y: torchY + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 22,
        vy: -34 - Math.random() * 28,
        r: 2.5 + Math.random() * 2.5,
        tint: 'rgba(255, 142, 42,',
        life: 1.4,
        maxLife: 1.4,
      });
    } else {
      // Drifting hot volcanic ash embers across the ominous sky
      state.steamPuffs.push({
        x: 240 + Math.random() * 640,
        y: 80 + Math.random() * 260,
        vx: -18 - Math.random() * 24,
        vy: 10 + Math.random() * 14,
        r: 2 + Math.random() * 2,
        tint: 'rgba(255, 110, 48,',
        life: 2.2,
        maxLife: 2.2,
      });
    }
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

  // Stage Director: keep RPS and Talking flowing organically across the room!
  state.rpsCooldown -= dt;
  state.talkCooldown -= dt;

  const anyRps = state.chars.some((c) => c.action === 'rps' || c.action === 'walk_to_rps');
  const anyTalk = state.chars.some((c) => c.action === 'talk' || c.action === 'walk_to_talk');

  if (!anyRps && state.rpsCooldown <= 0) {
    if (schedulePairSocial('rps')) {
      state.rpsCooldown = 6.2 + Math.random() * 3.2;
    } else {
      state.rpsCooldown = 1.6;
    }
  }

  if (!anyTalk && state.talkCooldown <= 0) {
    if (schedulePairSocial('talk')) {
      state.talkCooldown = 4.6 + Math.random() * 2.8;
    } else {
      state.talkCooldown = 1.6;
    }
  }

  // Update each prisoner
  for (const ch of state.chars) {
    ch.animTime += dt;
    if (ch.hitFlash > 0) ch.hitFlash = Math.max(0, ch.hitFlash - dt);
    if (ch.hitShake > 0) ch.hitShake = Math.max(0, ch.hitShake - dt);
    if (ch.charredTimer > 0) {
      ch.charredTimer = Math.max(0, ch.charredTimer - dt);
      // Wisps of dark grey pixel smoke rising from charred face/head!
      if (Math.random() < dt * 7.5) {
        const headTopY = ch.y - ch.baseH * getDepthScale(ch.y) * 0.88;
        state.stageParticles.push({
          x: ch.x + (Math.random() - 0.5) * 34,
          y: headTopY + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 20,
          vy: -36 - Math.random() * 24,
          size: 5 + Math.floor(Math.random() * 4),
          color: Math.random() < 0.55 ? '#3a3542' : '#635c6e',
          life: 0.65,
          maxLife: 0.65,
          gravity: -14,
        });
      }
    }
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

    // Injured ambient sweat & groans (9-HP scale: injured <= 6, critical <= 3)
    if (ch.hp > 0 && ch.hp <= 6) {
      ch.sweatTimer -= dt;
      if (ch.sweatTimer <= 0) {
        ch.sweatTimer = ch.hp <= 3 ? 0.7 + Math.random() * 0.6 : 1.5 + Math.random() * 1.2;
        spawnSweatDrop(ch.x + (Math.random() < 0.5 ? -20 : 20), ch.y - ch.baseH * 0.8);
        if (ch.hp <= 3 && !ch.bubble && Math.random() < 0.35) {
          ch.bubble = { text: pickRandom(CRITICAL_LINES), timer: 1.7, style: 'hurt' };
        }
      }
    }

    // Boat Unlocked Celebration -> Walk Together to the Boat -> Board the Boat!
    if (ch.action === 'boat_celebrate') {
      ch.actionTimer -= dt;
      if (ch.actionTimer <= 0) {
        ch.action = 'walk_to_boat';
        ch.actionTimer = 8.0;
      }
      continue;
    }

    if (ch.action === 'walk_to_boat') {
      ch.actionTimer -= dt;
      const arrived = moveTowardsTarget(ch, dt);
      if (arrived || ch.actionTimer <= 0) {
        ch.action = 'boarded_boat';
        ch.bubble = null;
        spawnMetalSparks(STAGE1_BOAT.x, STAGE1_BOAT.y - 10, 8);
      }
      continue;
    }

    if (ch.action === 'boarded_boat') {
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
        ch.actionTimer = ch.hp <= 3 ? 2.6 + Math.random() * 1.6 : 1.8 + Math.random() * 1.8;
      }
    } else if (ch.action === 'idle_pose') {
      ch.actionTimer -= dt;
      if (ch.actionTimer <= 0) {
        // Keep characters moving around the holding cell constantly!
        assignRoamTarget(ch);
      }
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
        const injuredStyle = ch.hp <= 6 || (partner && partner.hp <= 6);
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

  // Periodic celebratory fireworks once the boat is unlocked!
  if (state.boatQuiz.unlocked) {
    state.boatQuiz.celebrateFireworkTimer += dt;
    if (state.boatQuiz.celebrateFireworkTimer > 1.6) {
      state.boatQuiz.celebrateFireworkTimer = 0;
      spawnUiBurst(240 + Math.random() * 520, 140 + Math.random() * 180, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ff5978', '#ffffff'], 20);
    }
  }

  // Update lightning bolts
  for (let i = state.lightningBolts.length - 1; i >= 0; i--) {
    state.lightningBolts[i].life -= dt;
    if (state.lightningBolts[i].life <= 0) state.lightningBolts.splice(i, 1);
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
    ch.action === 'walk_to_boat' ||
    ((ch.action === 'walk_to_talk' || ch.action === 'walk_to_rps') && !ch.arrivedAtMeet);

  if (ch.action === 'boat_celebrate') {
    const hop = Math.abs(Math.sin(state.time * 8.5 + ch.id)) * 18;
    const frame = Math.floor(state.time * 4 + ch.id) % 2 === 0 ? 'rps' : 'idle_alt';
    return { frame, facing: ch.facing, dx: 0, dy: -hop };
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
    if (ch.hp >= 7) {
      // Halved from 9.5 -> 4.75 FPS for crisp, readable beat-'em-up stride!
      const idx = Math.floor(t * 4.75) % 4;
      const bounce = idx % 2 === 1 ? -3 : 0;
      return { frame: `walk${idx}`, facing: ch.facing, dx: 0, dy: bounce };
    }
    // Injured limp walk (<=6 injured, <=3 critical)
    const fps = ch.hp >= 4 ? 2.9 : 1.9;
    const idx = Math.floor(t * fps) % 2;
    const frame = idx === 0 ? 'hurt_walk0' : 'hurt_walk1';
    const limpDip = idx === 0 ? 2 : -1;
    const shiver = ch.hp <= 3 ? Math.sin(state.time * 24 + ch.id) * 1.8 : 0;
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
    if (ch.hp <= 6) {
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

  // Calm idle_pose (strictly 4x3 sheet frames; >=7 healthy, 4..6 injured, <=3 critical!)
  if (ch.hp >= 7) {
    const frame = Math.floor(t * 0.95) % 2 === 0 ? 'walk1' : 'idle_alt';
    return { frame, facing: ch.facing, dx: 0, dy: 0 };
  }
  if (ch.hp >= 4) {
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

  // LAYER 1: Deserted Tropical Island Beach Clearing Background (1008x756)
  if (assets.stageBg) {
    ctx.drawImage(assets.stageBg, 0, 0, STAGE_W, STAGE_H);
  } else {
    ctx.fillStyle = '#2c4c5b';
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }

  // Ambient Tropical Tiki Embers & Sunset Fireflies
  for (const s of state.steamPuffs) {
    const a = Math.sin((s.life / s.maxLife) * Math.PI) * 0.82;
    ctx.fillStyle = `${s.tint || 'rgba(255, 224, 128,'} ${a.toFixed(2)})`;
    const r = Math.max(2, Math.round(s.r));
    ctx.fillRect(Math.round(s.x), Math.round(s.y), r, r);
  }

  // LAYER 2: Locked Wooden Escape Boat at the Shoreline (Click to open S26 Questions!)
  drawStage1Boat(ctx);

  // LAYER 3: Y-Sorted Characters walking on the beach clearing (in front of the boat!)
  const beachChars = state.chars
    .filter((c) => c.action !== 'boarded_boat')
    .sort((a, b) => a.y - b.y);
  for (const ch of beachChars) {
    drawPrisoner(ctx, ch);
  }

  // LAYER 4: Stage Particles
  for (const p of state.stageParticles) {
    const alpha = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.65)));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#120d16';
    ctx.fillRect(Math.round(p.x - 1), Math.round(p.y - 1), p.size + 2, p.size + 2);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // LAYER 5: Dramatic Hi-Bit Pixel Lightning Bolts striking damaged characters!
  drawLightningBolts(ctx);

  // LAYER 6: Dizzy Stars, K.O. Surrender Flags, RPS Cards, Speech Bubbles & Floating Damage
  for (const ch of beachChars) drawCharacterStatusAndRps(ctx, ch);
  drawAllCharacterBubbles(ctx, beachChars);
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

  // Spotlight ring under character when hovered in HUD
  if (state.hoveredCharId === ch.id && !state.boatQuiz.unlocked) {
    const mode = state.boatQuiz.pendingMode;
    ctx.save();
    ctx.fillStyle =
      mode === 'pick_wrong'
        ? 'rgba(255, 56, 89, 0.38)'
        : mode === 'pick_correct'
          ? 'rgba(92, 255, 154, 0.38)'
          : 'rgba(92, 255, 194, 0.28)';
    ctx.beginPath();
    ctx.ellipse(ch.x, ch.y - 2, 46 * depthScale, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = mode === 'pick_wrong' ? '#ff4769' : mode === 'pick_correct' ? '#5cff9a' : '#5ef4ff';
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
    ctx.filter = ch.charredTimer > 0 ? 'brightness(0.28) contrast(1.4) saturate(0.2)' : 'brightness(0.84) saturate(0.86)';
  } else if (ch.hitFlash > 0.16) {
    ctx.filter = 'brightness(3.0) contrast(1.6)';
  } else if (ch.charredTimer > 0) {
    const soot = Math.min(1, ch.charredTimer / 0.35);
    const br = lerp(1.0, 0.25, soot).toFixed(2);
    const sat = lerp(1.0, 0.16, soot).toFixed(2);
    ctx.filter = `brightness(${br}) contrast(1.45) saturate(${sat})`;
  } else if (ch.hp > 0 && ch.hp <= 3 && Math.sin(state.time * 8) > 0.45) {
    ctx.filter = 'brightness(1.08) sepia(0.26) hue-rotate(-40deg) saturate(1.8)';
  }

  drawSpriteFrame(ctx, ch.id, pose.frame, drawX, drawY, targetH, pose.facing);
  ctx.filter = 'none';
  ctx.restore();
}

function drawStage1Boat(ctx) {
  const cx = STAGE1_BOAT.x;
  const bob = Math.sin(state.time * 2.6) * 3;
  const cy = STAGE1_BOAT.y + bob;
  const bq = state.boatQuiz;
  const pulse = 0.7 + 0.3 * Math.sin(state.time * 4.5);

  ctx.save();

  // 1) Animated water ripples & beacon aura under the boat floating on the ocean!
  const waveP = (state.time * 1.4) % 1;
  ctx.strokeStyle = `rgba(218, 250, 255, ${(0.55 * (1 - waveP)).toFixed(2)})`;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 20, 92 + waveP * 42, 16 + waveP * 10, 0, 0, Math.PI * 2);
  ctx.stroke();

  const auraGrad = ctx.createRadialGradient(cx, cy + 10, 14, cx, cy + 10, 130);
  auraGrad.addColorStop(
    0,
    bq.unlocked
      ? `rgba(92, 255, 154, ${(0.42 * pulse).toFixed(2)})`
      : bq.hoveringBoat
        ? 'rgba(94, 244, 255, 0.48)'
        : `rgba(255, 213, 79, ${(0.30 * pulse).toFixed(2)})`
  );
  auraGrad.addColorStop(1, 'rgba(44, 246, 255, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 12, 134, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft water shadow under hull
  ctx.fillStyle = 'rgba(10, 24, 38, 0.46)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 24, 98, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2) Wooden Rescue Boat Sprite floating on the ocean water!
  const boatH = 148;
  const boatW = assets.stage2Boat
    ? Math.round((assets.stage2Boat.naturalWidth / assets.stage2Boat.naturalHeight) * boatH)
    : 202;
  const bx = Math.round(cx - boatW / 2);
  const by = Math.round(cy - boatH * 0.62);

  if (assets.stage2Boat) {
    ctx.save();
    if (bq.hoveringBoat && !bq.unlocked) {
      ctx.filter = 'brightness(1.16) drop-shadow(0 0 14px rgba(94, 244, 255, 0.9))';
    } else if (bq.unlocked) {
      ctx.filter = 'brightness(1.08) drop-shadow(0 0 12px rgba(92, 255, 154, 0.7))';
    }
    ctx.drawImage(assets.stage2Boat, bx, by, boatW, boatH);
    ctx.restore();
  }

  // 3) Draw any characters who have already boarded the unlocked boat sitting happily INSIDE!
  const boarded = state.chars.filter((c) => c.action === 'boarded_boat');
  if (boarded.length > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx + boatW * 0.20, by - boatH * 0.45, boatW * 0.60, boatH * 1.06);
    ctx.clip();
    boarded.forEach((hero, idx) => {
      const frac = boarded.length === 1 ? 0.5 : idx / (boarded.length - 1);
      const spread = Math.min(boatW * 0.36, boarded.length * 22);
      const hx = cx + (frac - 0.5) * spread;
      const hy = by + boatH * 0.66 - Math.abs(Math.sin(state.time * 6 + idx)) * 6;
      drawSpriteFrame(ctx, hero.id, 'idle_alt', hx, hy, 96, frac < 0.5 ? 1 : -1);
    });
    ctx.restore();

    if (assets.stage2Boat) {
      const srcSplit = Math.round(assets.stage2Boat.naturalHeight * 0.58);
      const srcRemH = assets.stage2Boat.naturalHeight - srcSplit;
      ctx.drawImage(
        assets.stage2Boat,
        0, srcSplit, assets.stage2Boat.naturalWidth, srcRemH,
        bx, by + Math.round(boatH * 0.58), boatW, Math.round(boatH * 0.42)
      );
    }
  }

  // 4) Crisp Interactive Prompt Badge floating above the Boat!
  const badgeY = Math.round(by - 14 + Math.sin(state.time * 4.2) * 4);
  const tagText = bq.unlocked
    ? '⛵ THUYỀN ĐÃ MỞ KHÓA! LÊN THUYỀN THÔI! ★'
    : `🔒 MỞ KHÓA THUYỀN (${bq.answeredCount}/${S26_QUESTIONS.length}) • ẤN ĐỂ HỎI`;
  ctx.font = 'bold 16px "Chakra Petch", sans-serif';
  const tw = Math.ceil(ctx.measureText(tagText).width) + 26;
  const th = 28;
  const tx = Math.round(cx - tw / 2);

  ctx.fillStyle = '#090612';
  ctx.fillRect(tx - 3, badgeY - 3, tw + 6, th + 6);
  ctx.fillStyle = bq.unlocked ? '#5cff9a' : bq.hoveringBoat ? '#5ef4ff' : '#ffd54f';
  ctx.fillRect(tx, badgeY, tw, th);
  ctx.fillStyle = '#12081a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tagText, cx, badgeY + th / 2 + 1);

  ctx.restore();
}

function drawLightningBolts(ctx) {
  if (!state.lightningBolts.length) return;
  ctx.save();
  for (const bolt of state.lightningBolts) {
    const ratio = bolt.life / bolt.maxLife;
    const flicker = ratio > 0.6 || Math.floor(state.time * 38) % 2 === 0 ? 1 : 0.45;
    ctx.globalAlpha = Math.min(1, ratio * 1.7) * flicker;

    // Outer cyan-gold glow pass
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    ctx.strokeStyle = '#5ef4ff';
    ctx.lineWidth = 14;
    ctx.beginPath();
    bolt.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    // Bright golden electric mid-core
    ctx.strokeStyle = '#ffe866';
    ctx.lineWidth = 8;
    ctx.stroke();

    // Pure white blazing inner core
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Forked side branches
    for (const br of bolt.branches) {
      ctx.strokeStyle = '#ffe866';
      ctx.lineWidth = 5;
      ctx.beginPath();
      br.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Blazing impact flash starburst right on the struck character
    const impactR = 34 * (1.2 - ratio * 0.4);
    const g = ctx.createRadialGradient(bolt.tx, bolt.ty, 2, bolt.tx, bolt.ty, impactR);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    g.addColorStop(0.45, 'rgba(255, 232, 92, 0.75)');
    g.addColorStop(1, 'rgba(94, 244, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bolt.tx, bolt.ty, impactR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCharacterStatusAndRps(ctx, ch) {
  const depthScale = getDepthScale(ch.y);
  const headTopY = ch.y - ch.baseH * depthScale * (ch.hp === 0 ? 0.78 : 1.0);

  // 1) Orbiting golden dizzy stars (<=3 HP critical = 1 star; 0 HP K.O. = 3 stars + white surrender flag!)
  if (ch.hp <= 3) {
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
// STAGE 2 — BEACH RESCUE COUNTDOWN (1:30 ROWING BOAT + 3 CAPTIVES)
// ============================================================================
const stage2Canvas = document.getElementById('stage2-canvas');
const stage2Ctx = stage2Canvas ? stage2Canvas.getContext('2d') : null;
if (stage2Ctx) stage2Ctx.imageSmoothingEnabled = false;

const STAGE2_CAPTIVES = [
  { slug: 'thang', name: 'MR. THẮNG', sport: 'TENNIS', x: 342, y: 706, h: 282, color: '#5ecbff' },
  { slug: 'hung',  name: 'MR. HƯNG',  sport: 'PICKLEBALL', x: 672, y: 716, h: 282, color: '#ffe26a' },
  { slug: 'long',  name: 'MR. LONG',  sport: 'BÓNG RỔ', x: 1002, y: 706, h: 214, color: '#ff6b8b' },
];

const STAGE2_MUFFLED_LINES = [
  'Ưm... ưm!!',
  'Cứu anh với!!',
  'Ngộp quá!!',
  'Chèo nhanh lên!!',
  'Sắp tới chưa?!',
  'Tháo bao ra!!',
];

const STAGE2_BOAT_SHOUTS = [
  'Cố lên anh em!!',
  'Chèo mạnh lên!!',
  'Sắp tới bờ rồi!!',
  'Đợi tụi em!!',
];

const STAGE2_CHEER_LINES = [
  'Thoát rồi! Cảm ơn!! ★',
  'Tuyệt vời quá anh em!!',
  'Hít thở được rồi!! ★',
];

function formatCountdown(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function syncStage2Hud() {
  const s2 = state.stage2;
  const timerBox = document.getElementById('stage2-timer-box');
  const timerText = document.getElementById('stage2-timer-text');
  const timerLabel = document.getElementById('stage2-timer-label');
  const progFill = document.getElementById('stage2-progress-fill');
  const banner = document.getElementById('stage2-rescued-banner');

  const allFreed = s2.freedSlugs.size >= STAGE2_CAPTIVES.length;
  const pct = clamp((1 - s2.remaining / s2.duration) * 100, 0, 100);
  if (timerText) timerText.textContent = formatCountdown(s2.remaining);
  if (progFill) progFill.style.width = `${pct.toFixed(1)}%`;

  if (timerBox) {
    timerBox.classList.toggle('is-urgent', !s2.arrived && s2.running && s2.remaining <= 10);
    timerBox.classList.toggle('is-rescued', s2.arrived);
  }
  if (timerLabel) {
    if (allFreed) {
      timerLabel.textContent = '★ ĐÃ GIẢI CỨU THÀNH CÔNG CẢ 3 ANH! ★';
    } else if (s2.arrived) {
      timerLabel.textContent = '🔓 ẤN VÀO TỪNG NHÂN VẬT ĐỂ THÁO BAO!';
    } else if (s2.running) {
      timerLabel.textContent = s2.disembarked
        ? '🏃 CÁC TEAM LEAD ĐANG CHẠY TỚI!'
        : '⛵ CÁC TEAM LEAD ĐANG ĐẾN...';
    } else {
      timerLabel.textContent = '⛵ CÁC TEAM LEAD ĐANG ĐẾN (ẤN ĐỂ BẮT ĐẦU)';
    }
  }
  if (banner) {
    banner.classList.toggle('hidden', !allFreed);
  }
}

// Highest top edge Y of the 3 wooden stakes (706 - 282 + 8 = 432)
const STAGE2_STAKE_TOP_Y = 432;

function getStage2BoatApproach(remaining) {
  const s2 = state.stage2;
  const p = clamp(1 - remaining / s2.duration, 0, 1);
  const persp = Math.pow(p, 1.25);
  const boatY = lerp(332, 510, persp);
  const scale = lerp(0.18, 0.96, persp);
  const boatH = 216 * scale;
  const bowY = boatY + boatH * 0.38; // Bottom-most tip of the boat's front bow!
  return { boatY, scale, boatH, bowY, persp };
}

function resetStage2State() {
  const s2 = state.stage2;
  s2.remaining = s2.duration;
  s2.running = false;
  s2.disembarked = false;
  s2.disembarkRemaining = 40;
  s2.beachedBoatY = 432;
  s2.beachedScale = 0.62;
  s2.arrived = false;
  s2.freedSlugs.clear();
  s2.hoveredCaptive = null;
  s2.rowPhase = 0;
  s2.lastWholeSec = s2.duration;
  s2.particles = [];
  s2.bubbles = [];
  s2.crewRunners = [];
  s2.bubbleTimer = 1.0;
  s2.celebrateTimer = 0;
  if (stage2Canvas) stage2Canvas.style.cursor = 'default';
  syncStage2Hud();
}

function spawnStage2DisembarkCrew(boatY = 432) {
  const s2 = state.stage2;
  const crew = getActiveRoster();
  const n = crew.length;
  const boatX = VIEW_W / 2;

  // The instant the boat bow reaches the top of the tallest stake, Team Leads hop off & walk/run across the beach!
  s2.crewRunners = crew.map((hero, idx) => {
    const spreadFrac = n === 1 ? 0.5 : idx / (n - 1);
    const startX = boatX + (spreadFrac - 0.5) * 120;
    const startY = boatY + 26 + (idx % 2) * 10;
    const destX = n === 1 ? 520 : lerp(210, 1134, spreadFrac);
    const destY = 626 + (idx % 3) * 24;
    return {
      id: hero.id,
      x: startX,
      y: startY,
      startX,
      startY,
      targetX: destX,
      targetY: destY,
      facing: destX >= startX ? 1 : -1,
      speed: 175 + (idx % 3) * 24,
      animTime: idx * 0.35,
      hopTimer: 0.28 + (idx % 4) * 0.08,
      roamWait: 0,
    };
  });
}

function onStage2CountdownFinished() {
  const s2 = state.stage2;
  if (s2.arrived) return;
  s2.remaining = 0;
  s2.running = false;
  s2.arrived = true;
  if (!s2.disembarked) {
    s2.disembarked = true;
    spawnStage2DisembarkCrew();
  }
  audio.playCardReveal();
  syncStage2Hud();

  // Do NOT remove sacks automatically — wait for player to click each captive!
  STAGE2_CAPTIVES.forEach((cap) => {
    s2.bubbles.push({
      x: cap.x,
      y: cap.y - (cap.h || 276) - 10,
      text: 'Tháo bao cho anh với!! 🔓',
      style: 'rps',
      timer: 4.5,
    });
  });
}

function freeStage2Captive(slug) {
  const s2 = state.stage2;
  if (!s2.arrived || s2.freedSlugs.has(slug)) return;
  const cap = STAGE2_CAPTIVES.find((c) => c.slug === slug);
  if (!cap) return;

  s2.freedSlugs.add(slug);
  const allFreed = s2.freedSlugs.size >= STAGE2_CAPTIVES.length;
  if (allFreed) {
    audio.playVictoryFanfare();
  } else {
    audio.playRescueOpen();
  }

  const burstY = cap.y - (cap.h || 276) * 0.6;
  spawnUiBurst(cap.x, burstY, ['#5cff9a', '#ffe26a', '#2cf6ff', cap.color, '#ffffff'], 34);
  for (let i = 0; i < 18; i++) {
    s2.particles.push({
      x: cap.x + (Math.random() - 0.5) * 60,
      y: burstY + (Math.random() - 0.5) * 50,
      vx: (Math.random() - 0.5) * 190,
      vy: -135 - Math.random() * 140,
      size: 6,
      color: i % 3 === 0 ? '#c99b66' : i % 3 === 1 ? '#ffe26a' : '#5cff9a',
      life: 1.15,
      maxLife: 1.15,
      gravity: 280,
    });
  }

  const idx = STAGE2_CAPTIVES.indexOf(cap);
  s2.bubbles.push({
    x: cap.x,
    y: cap.y - (cap.h || 276) - 10,
    text: STAGE2_CHEER_LINES[idx % STAGE2_CHEER_LINES.length],
    style: 'happy',
    timer: 5.0,
  });

  s2.hoveredCaptive = null;
  if (stage2Canvas) stage2Canvas.style.cursor = 'default';
  syncStage2Hud();
}

function getStage2CaptiveAt(sx, sy) {
  const s2 = state.stage2;
  if (!s2.arrived) return null;
  for (const cap of STAGE2_CAPTIVES) {
    if (s2.freedSlugs.has(cap.slug)) continue;
    const h = cap.h || 276;
    const halfW = 78;
    if (sx >= cap.x - halfW && sx <= cap.x + halfW && sy >= cap.y - h - 14 && sy <= cap.y + 24) {
      return cap.slug;
    }
  }
  return null;
}

function updateStage2(dt) {
  const s2 = state.stage2;

  // Ambient tiki embers from far-left and far-right beach edges
  if (Math.random() < dt * 3.0) {
    const leftSide = Math.random() < 0.5;
    s2.particles.push({
      x: (leftSide ? 92 : 1252) + (Math.random() - 0.5) * 34,
      y: 420 + (Math.random() - 0.5) * 30,
      vx: (Math.random() - 0.5) * 20,
      vy: -32 - Math.random() * 24,
      size: 4,
      color: Math.random() < 0.5 ? '#ff9d2e' : '#ffe26a',
      life: 1.4,
      maxLife: 1.4,
      gravity: -8,
    });
  }

  if (s2.running && !s2.arrived) {
    s2.remaining = Math.max(0, s2.remaining - dt);
    if (!s2.disembarked) {
      s2.rowPhase += dt * 5.8;
    }

    // The moment the boat's front bow reaches the top edge of the wooden stakes, Team Leads disembark and walk/run on foot!
    if (!s2.disembarked) {
      const appr = getStage2BoatApproach(s2.remaining);
      if (appr.bowY >= STAGE2_STAKE_TOP_Y) {
        s2.disembarked = true;
        s2.disembarkRemaining = Math.max(1, s2.remaining);
        s2.beachedBoatY = appr.boatY;
        s2.beachedScale = appr.scale;
        spawnStage2DisembarkCrew(appr.boatY);
        audio.playStart();
        spawnUiBurst(VIEW_W / 2, appr.bowY, ['#2cf6ff', '#ffe26a', '#ffffff'], 24);
        s2.bubbles.push({
          x: VIEW_W / 2,
          y: appr.boatY - 56,
          text: 'Xuống thuyền đi bộ tới nào!! 🏃',
          style: 'rps',
          timer: 2.6,
        });
        syncStage2Hud();
      }
    }

    const wholeSec = Math.ceil(s2.remaining);
    if (wholeSec < s2.lastWholeSec) {
      s2.lastWholeSec = wholeSec;
      if (wholeSec > 0 && wholeSec <= 10) {
        audio.playRpsBeat();
      }
      syncStage2Hud();
    } else {
      const progFill = document.getElementById('stage2-progress-fill');
      if (progFill) {
        const pct = clamp((1 - s2.remaining / s2.duration) * 100, 0, 100);
        progFill.style.width = `${pct.toFixed(1)}%`;
      }
    }

    // Periodic muffled shouts from captives & shouts from Team Leads!
    s2.bubbleTimer -= dt;
    if (s2.bubbleTimer <= 0) {
      s2.bubbleTimer = 2.6 + Math.random() * 1.6;
      if (Math.random() < 0.65) {
        const cap = pickRandom(STAGE2_CAPTIVES);
        s2.bubbles.push({
          x: cap.x,
          y: cap.y - (cap.h || 276) - 6,
          text: pickRandom(STAGE2_MUFFLED_LINES),
          style: 'shock',
          timer: 2.1,
        });
      } else if (!s2.disembarked) {
        const boatP = clamp((s2.duration - s2.remaining) / 50, 0, 1);
        const persp = Math.pow(boatP, 1.35);
        const by = lerp(332, 516, persp) - lerp(28, 96, persp);
        s2.bubbles.push({
          x: VIEW_W / 2,
          y: by,
          text: pickRandom(STAGE2_BOAT_SHOUTS),
          style: 'rps',
          timer: 2.1,
        });
      } else if (s2.crewRunners.length > 0) {
        const runner = pickRandom(s2.crewRunners);
        s2.bubbles.push({
          x: runner.x,
          y: runner.y - 180,
          text: 'Chạy tới nơi rồi!! 🏃',
          style: 'rps',
          timer: 2.0,
        });
      }
    }

    if (s2.remaining <= 0) {
      onStage2CountdownFinished();
    }
  }

  // Update disembarked Team Leads running on foot (active from 0:40 onward!)
  if (s2.disembarked && s2.crewRunners.length > 0 && (s2.running || s2.arrived)) {
    for (const r of s2.crewRunners) {
      r.animTime += dt;
      if (r.hopTimer > 0) r.hopTimer = Math.max(0, r.hopTimer - dt);

      if (!s2.arrived) {
        // Steadily walk/run on foot from disembark point to the 3 captives over the remaining time!
        const runP = clamp((s2.disembarkRemaining - s2.remaining) / Math.max(1, s2.disembarkRemaining), 0, 1);
        const desiredX = lerp(r.startX, r.targetX, runP) + Math.sin(r.animTime * 2.4 + r.id) * 10;
        const desiredY = lerp(r.startY, r.targetY, runP);
        const dx = desiredX - r.x;
        const dy = desiredY - r.y;
        r.x += dx * Math.min(1, dt * 6);
        r.y += dy * Math.min(1, dt * 6);
        if (Math.abs(dx) > 0.4) r.facing = dx >= 0 ? 1 : -1;
        if (Math.random() < dt * 3.8) {
          s2.particles.push({
            x: r.x - r.facing * 6,
            y: r.y - 3,
            vx: -r.facing * 22,
            vy: -16 - Math.random() * 12,
            size: 4,
            color: '#e6c999',
            life: 0.28,
            maxLife: 0.28,
            gravity: 30,
          });
        }
      } else {
        // After 0:00 arrival, run lively celebratory laps along the beach!
        const dx = r.targetX - r.x;
        const dy = r.targetY - r.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 10) {
          const vx = (dx / dist) * r.speed;
          const vy = (dy / dist) * r.speed * 0.65;
          r.x += vx * dt;
          r.y += vy * dt;
          r.facing = vx >= 0 ? 1 : -1;
        } else {
          r.roamWait -= dt;
          if (r.roamWait <= 0) {
            r.roamWait = 0.5 + Math.random() * 0.8;
            r.targetX = 160 + Math.random() * 1024;
            r.targetY = 588 + Math.random() * 98;
          }
        }
      }
    }
  }

  // Festive fireworks once all 3 captives have been clicked & freed!
  if (s2.freedSlugs.size >= STAGE2_CAPTIVES.length) {
    s2.celebrateTimer += dt;
    if (s2.celebrateTimer > 1.8) {
      s2.celebrateTimer = 0;
      const fx = 260 + Math.random() * 820;
      const fy = 160 + Math.random() * 170;
      spawnUiBurst(fx, fy, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ff5978', '#ffffff'], 20);
    }
  }

  for (let i = s2.particles.length - 1; i >= 0; i--) {
    const p = s2.particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      s2.particles.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }

  for (let i = s2.bubbles.length - 1; i >= 0; i--) {
    s2.bubbles[i].timer -= dt;
    if (s2.bubbles[i].timer <= 0) s2.bubbles.splice(i, 1);
  }
}

function drawStage2RescueBoat(ctx) {
  const s2 = state.stage2;
  const appr = getStage2BoatApproach(s2.remaining);
  const scale = s2.disembarked ? s2.beachedScale : appr.scale;
  const baseBoatY = s2.disembarked ? s2.beachedBoatY : appr.boatY;
  const boatX = VIEW_W / 2 + (s2.disembarked ? 0 : Math.sin(s2.rowPhase * 0.5) * lerp(3, 14, appr.persp));
  const bobY = s2.disembarked ? Math.sin(state.time * 2.2) * 2 : Math.sin(s2.rowPhase) * lerp(1.5, 5.5, appr.persp);
  const boatY = baseBoatY + bobY;

  ctx.save();

  // 1) Animated V-wake & ocean ripples behind the approaching boat
  const wakeW = 148 * scale;
  const wakeH = 26 * scale;
  ctx.fillStyle = 'rgba(20, 42, 62, 0.36)';
  ctx.beginPath();
  ctx.ellipse(boatX, boatY + 12 * scale, wakeW * 0.9, wakeH, 0, 0, Math.PI * 2);
  ctx.fill();

  if (s2.running && !s2.disembarked) {
    const wavePulse = (state.time * 2.4) % 1;
    ctx.strokeStyle = `rgba(218, 250, 255, ${(0.72 * (1 - wavePulse)).toFixed(2)})`;
    ctx.lineWidth = Math.max(1.5, 3.5 * scale);
    ctx.beginPath();
    ctx.ellipse(boatX, boatY + 6 * scale, wakeW * (0.7 + wavePulse * 0.55), wakeH * (0.65 + wavePulse * 0.6), 0, 0, Math.PI * 2);
    ctx.stroke();

    // Oar splash foam puffs on left & right sides synced to rowing stroke!
    const splashAmt = Math.max(0, Math.sin(s2.rowPhase));
    if (splashAmt > 0.25) {
      ctx.fillStyle = `rgba(235, 252, 255, ${(splashAmt * 0.85).toFixed(2)})`;
      const spR = Math.max(2, 9 * scale * splashAmt);
      ctx.fillRect(Math.round(boatX - 132 * scale - spR), Math.round(boatY - 2 * scale), Math.round(spR * 2), Math.round(spR));
      ctx.fillRect(Math.round(boatX + 132 * scale - spR), Math.round(boatY - 2 * scale), Math.round(spR * 2), Math.round(spR));
    }
  }

  // 2) Draw Hi-Bit 2D Pixel Arcade Wooden Rescue Longboat base first!
  const boatH = 216 * scale;
  const boatW = assets.stage2Boat
    ? (assets.stage2Boat.naturalWidth / assets.stage2Boat.naturalHeight) * boatH
    : 294 * scale;
  const bx = Math.round(boatX - boatW / 2);
  const by = Math.round(boatY - boatH * 0.62);

  if (assets.stage2Boat) {
    ctx.drawImage(assets.stage2Boat, bx, by, Math.round(boatW), Math.round(boatH));
  }

  // 3) While on water (1:30 -> 0:40), seat Team Leads INSIDE the boat on the 2 wooden benches!
  if (!s2.disembarked) {
    const crew = getActiveRoster();
    const crewCount = crew.length;
    const backCount = crewCount > 4 ? Math.floor(crewCount / 2) : 0;
    const frontCount = crewCount - backCount;
    const rowTilt = s2.running ? Math.sin(s2.rowPhase) * 4.5 * scale : 0;

    if (backCount > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(bx + boatW * 0.24, by - boatH * 0.45, boatW * 0.52, boatH * 0.90);
      ctx.clip();
      for (let i = 0; i < backCount; i++) {
        const hero = crew[i];
        const frac = backCount === 1 ? 0.5 : i / (backCount - 1);
        const spread = Math.min(boatW * 0.30, backCount * 24 * scale);
        const hx = boatX + (frac - 0.5) * spread - rowTilt * 0.7;
        const hy = by + boatH * 0.50 + Math.abs(rowTilt) * 0.35;
        const hTarget = 96 * scale;
        const frameKey = Math.floor(s2.rowPhase) % 2 === 0 ? 'escape1' : 'escape2';
        drawSpriteFrame(ctx, hero.id, frameKey, hx, hy, hTarget, frac < 0.5 ? 1 : -1);
      }
      ctx.restore();
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(bx + boatW * 0.22, by - boatH * 0.30, boatW * 0.56, boatH * 0.98);
    ctx.clip();
    for (let i = 0; i < frontCount; i++) {
      const hero = crew[backCount + i];
      const frac = frontCount === 1 ? 0.5 : i / (frontCount - 1);
      const spread = Math.min(boatW * 0.34, frontCount * 26 * scale);
      const hx = boatX + (frac - 0.5) * spread + rowTilt;
      const hy = by + boatH * 0.72 + Math.abs(rowTilt) * 0.4;
      const hTarget = 108 * scale;
      const frameKey = Math.floor(s2.rowPhase) % 2 === 0 ? 'escape1' : 'escape2';
      drawSpriteFrame(ctx, hero.id, frameKey, hx, hy, hTarget, frac < 0.5 ? 1 : -1);
    }
    ctx.restore();

    if (assets.stage2Boat) {
      const srcSplit = Math.round(assets.stage2Boat.naturalHeight * 0.58);
      const srcRemH = assets.stage2Boat.naturalHeight - srcSplit;
      const dstY = by + Math.round(boatH * 0.58);
      const dstH = Math.round(boatH * 0.42);
      ctx.drawImage(
        assets.stage2Boat,
        0, srcSplit, assets.stage2Boat.naturalWidth, srcRemH,
        bx, dstY, Math.round(boatW), dstH
      );
    }
  }

  ctx.restore();
}

function drawStage2Scene(dt) {
  if (!stage2Ctx) return;
  const ctx = stage2Ctx;
  const s2 = state.stage2;

  ctx.clearRect(0, 0, VIEW_W, VIEW_H);

  // LAYER 1: Stage 2 Cannibal Island Shoreline Background (1344x756)
  if (assets.stage2Bg) {
    ctx.drawImage(assets.stage2Bg, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = '#1d2d3d';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  // Animated shimmering pixel sunlight glints across the ocean bay
  for (let i = 0; i < 16; i++) {
    const gx = 280 + ((i * 53 + Math.floor(state.time * 14)) % 780);
    const gy = 328 + (i % 6) * 28;
    const ga = 0.22 + 0.35 * Math.abs(Math.sin(state.time * 3.1 + i * 1.4));
    ctx.fillStyle = `rgba(255, 224, 152, ${ga.toFixed(2)})`;
    ctx.fillRect(gx, gy, 14 + (i % 3) * 6, 3);
  }

  // LAYER 2: Team Leads Rowing Closer (1:30 -> 0:40), then empty beached boat!
  drawStage2RescueBoat(ctx);

  // LAYER 2.5: From 0:40 onward, Team Leads run on foot across the sandy beach!
  if (s2.disembarked && s2.crewRunners.length > 0) {
    const sortedRunners = [...s2.crewRunners].sort((a, b) => a.y - b.y);
    for (const r of sortedRunners) {
      const dist = Math.hypot(r.targetX - r.x, r.targetY - r.y);
      const isRunning = !s2.arrived ? s2.running : dist > 10;
      const frame = isRunning
        ? `walk${Math.floor(r.animTime * 7.2) % 4}`
        : (Math.floor(r.animTime * 2.5) % 2 === 0 ? 'idle_alt' : 'talk');
      const hop = r.hopTimer > 0
        ? Math.sin((r.hopTimer / 0.28) * Math.PI) * 28
        : (isRunning ? Math.abs(Math.sin(r.animTime * 11)) * 5 : 0);
      const runScale = lerp(0.68, 1.0, clamp((r.y - 516) / 140, 0, 1));

      ctx.fillStyle = 'rgba(26, 14, 6, 0.42)';
      ctx.beginPath();
      ctx.ellipse(r.x, r.y - 2, 30 * runScale, 8 * runScale, 0, 0, Math.PI * 2);
      ctx.fill();

      drawSpriteFrame(ctx, r.id, frame, r.x, r.y - hop, 196 * runScale, r.facing);
    }
  }

  // LAYER 3: 3 Foreground Captives (Click each one after 00:00 to unmask & free them!)
  STAGE2_CAPTIVES.forEach((cap, idx) => {
    const isFreed = s2.freedSlugs.has(cap.slug);
    const isClickable = s2.arrived && !isFreed;
    const isHovered = isClickable && s2.hoveredCaptive === cap.slug;
    const pair = assets.stage2Captives[cap.slug];
    const img = pair ? (isFreed ? pair.free : pair.tied) : null;

    // Hover / ready-to-free spotlight ring on the sand
    if (isClickable) {
      ctx.save();
      const pulse = 0.55 + 0.45 * Math.sin(state.time * 6 + idx);
      ctx.fillStyle = isHovered ? 'rgba(92, 255, 194, 0.42)' : `rgba(255, 213, 79, ${(0.28 * pulse).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cap.x, cap.y + 4, (cap.slug === 'long' ? 62 : 72), 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isHovered ? '#5ef4ff' : '#ffd54f';
      ctx.lineWidth = isHovered ? 4 : 3;
      ctx.stroke();
      ctx.restore();
    }

    // Ground contact shadow on volcanic beach sand
    ctx.fillStyle = 'rgba(26, 14, 6, 0.45)';
    ctx.beginPath();
    ctx.ellipse(cap.x, cap.y + 4, cap.slug === 'long' ? 52 : 62, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    if (img) {
      const targetH = cap.h || 276;
      const targetW = Math.round((img.naturalWidth / img.naturalHeight) * targetH);
      const wiggleX = isFreed ? 0 : Math.sin(state.time * 6.5 + idx * 2.1) * 2.2;
      const hopY = isFreed ? -Math.abs(Math.sin(state.time * 6.8 + idx * 1.5)) * 12 : (isHovered ? -5 : 0);
      const dx = Math.round(cap.x - targetW / 2 + wiggleX);
      const dy = Math.round(cap.y - targetH + 8 + hopY);
      ctx.save();
      if (isHovered) {
        ctx.filter = 'brightness(1.16) drop-shadow(0 0 12px rgba(94, 244, 255, 0.85))';
      }
      ctx.drawImage(img, dx, dy, targetW, targetH);
      ctx.restore();
    }

    // Click-to-unmask prompt badge above each still-tied captive once 00:00 hits!
    if (isClickable) {
      const bob = Math.sin(state.time * 5 + idx) * 4;
      const promptTxt = '🔓 ẤN THÁO BAO';
      ctx.font = 'bold 14px "Chakra Petch", sans-serif';
      const pw = Math.ceil(ctx.measureText(promptTxt).width) + 18;
      const ph = 24;
      const px = Math.round(cap.x - pw / 2);
      const py = Math.round(cap.y - (cap.h || 276) - 24 + bob);
      ctx.fillStyle = '#090612';
      ctx.fillRect(px - 2, py - 2, pw + 4, ph + 4);
      ctx.fillStyle = isHovered ? '#5ef4ff' : '#ffd54f';
      ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = '#12081a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(promptTxt, cap.x, py + ph / 2 + 1);
    }

    // Only reveal the hero's name AFTER being rescued (NO name while tied, and NO sport suffix!)
    if (isFreed) {
      const tag = cap.name;
      ctx.font = 'bold 16px "Chakra Petch", sans-serif';
      const tw = Math.ceil(ctx.measureText(tag).width) + 22;
      const th = 26;
      const tx = Math.round(cap.x - tw / 2);
      const ty = Math.round(cap.y + 12);
      ctx.fillStyle = '#0c0814';
      ctx.fillRect(tx - 2, ty - 2, tw + 4, th + 4);
      ctx.fillStyle = '#5cff9a';
      ctx.fillRect(tx, ty, tw, th);
      ctx.fillStyle = '#120a18';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, cap.x, ty + th / 2 + 1);
    }
  });

  // LAYER 4: Stage 2 Embers, Flying Ropes & Rescue Confetti
  for (const p of s2.particles) {
    const a = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.65)));
    ctx.globalAlpha = a;
    ctx.fillStyle = '#120b16';
    ctx.fillRect(Math.round(p.x - 1), Math.round(p.y - 1), p.size + 2, p.size + 2);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // LAYER 5: Muffled Captive / Rowing Boat / Rescue Cheer Speech Bubbles
  for (const b of s2.bubbles) {
    drawPixelSpeechBubble(ctx, b.x, b.y, b.text, b.style, VIEW_W);
  }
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

// ============================================================================
// STAGE 3 — PHÁO ĐÀI TRÊN KHÔNG (3 LANDMARKS + NFM + 300 CROWD + ORION BEAM)
// ============================================================================
const stage3Canvas = document.getElementById('stage3-canvas');
const stage3Ctx = stage3Canvas ? stage3Canvas.getContext('2d') : null;

const STAGE3_LANDMARK_NAMES = [
  'ĐÀI PHUN NƯỚC',
  'SƯ TỬ PHUN NƯỚC',
  'THÁP NGHIÊNG PISA',
];

function buildStage3Crowd(count = 300) {
  // Deterministic PRNG so the 300-person crowd is stable & lush every run
  let seed = 20261214;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const skinTones = ['#f3cfb3', '#e8ba96', '#f7d8be', '#dca882', '#efd0b6'];
  const hairColors = ['#15151d', '#241b16', '#33251d', '#1c1e2a', '#453022'];
  const pantsColors = ['#222c42', '#2f3747', '#1c2330', '#3d362d', '#2a3a52', '#1d1e24'];

  const crowd = [];
  let guard = 0;
  while (crowd.length < count && guard < 4000) {
    guard++;
    const y = 456 + Math.pow(rnd(), 0.85) * 292; // 456..748 across the open plaza floor
    const x = 36 + rnd() * (VIEW_W - 72);

    // Keep an unobstructed VIP clearing in the center for NFM + Stage 1 Teamleads + Stage 2 RFM trio
    const dx = (x - VIEW_W * 0.5) / 310;
    const dy = (y - 618) / 86;
    if (dx * dx + dy * dy < 1.0) continue;

    // Slight foreground center window so NFM's feet and dialogue stay crystal clear
    if (y > 676 && Math.abs(x - VIEW_W * 0.5) < 250) continue;

    const depthT = clamp((y - 456) / 292, 0, 1);
    const scale = lerp(0.42, 0.9, depthT);
    const isFemale = rnd() < 0.5;

    crowd.push({
      x,
      y,
      scale,
      isFemale,
      hairStyle: Math.floor(rnd() * 3),
      hairColor: hairColors[Math.floor(rnd() * hairColors.length)],
      skinColor: skinTones[Math.floor(rnd() * skinTones.length)],
      pantsColor: pantsColors[Math.floor(rnd() * pantsColors.length)],
      bobPhase: rnd() * Math.PI * 2,
      cheerSpeed: 4.2 + rnd() * 2.8,
      armSide: rnd() < 0.5 ? -1 : 1,
    });
  }

  crowd.sort((a, b) => a.y - b.y);
  return crowd;
}

function syncStage3Ui() {
  const s3 = state.stage3;
  const hint = document.getElementById('stage3-click-hint');
  const dlgBox = document.getElementById('stage3-dialogue-box');
  const dlgText = document.getElementById('stage3-dialogue-text');
  const dlgCue = document.getElementById('stage3-dialogue-cue');

  if (s3.phase === 'landmark_0' || s3.phase === 'landmark_1' || s3.phase === 'landmark_2') {
    const idx = Number(s3.phase.split('_')[1]);
    if (hint) {
      hint.classList.remove('hidden');
      hint.textContent = `✦ ${STAGE3_LANDMARK_NAMES[idx]} (${idx + 1}/3) • NHẤN MÀN HÌNH ĐỂ TIẾP TỤC ✦`;
    }
    if (dlgBox) dlgBox.classList.add('hidden');
  } else if (s3.phase === 'nfm_enter') {
    if (hint) hint.classList.add('hidden');
    if (dlgBox) {
      if (s3.nfmArrived) {
        dlgBox.classList.remove('hidden');
        if (dlgText) {
          dlgText.textContent = `"${s3.dialogueFull.slice(0, Math.floor(s3.dialogueChars))}"`;
        }
        if (dlgCue) {
          dlgCue.style.opacity = s3.dialogueChars >= s3.dialogueFull.length ? '1' : '0.25';
        }
      } else {
        dlgBox.classList.add('hidden');
      }
    }
  } else if (s3.phase === 'crowd_cut') {
    if (dlgBox) dlgBox.classList.add('hidden');
    if (hint) {
      hint.classList.remove('hidden');
      hint.textContent = '✦ NHẤN MÀN HÌNH ĐỂ THẮP SÁNG CHÒM SAO ORION ✦';
    }
  } else {
    if (hint) hint.classList.add('hidden');
    if (dlgBox) dlgBox.classList.add('hidden');
  }
}

function resetStage3State() {
  const s3 = state.stage3;
  s3.phase = 'landmark_0';
  s3.phaseTime = 0;
  s3.flashAlpha = 0.35;
  s3.nfmX = 1080;
  s3.nfmArrived = false;
  s3.dialogueChars = 0;
  if (!s3.crowd || s3.crowd.length < 300) {
    s3.crowd = buildStage3Crowd(300);
  }
  s3.particles = [];
  s3.beamProgress = 0;
  s3.beamSounded = false;
  s3.transitioned = false;
  syncStage3Ui();
}

function advanceStage3Phase() {
  const s3 = state.stage3;
  const tut = document.getElementById('stage-tutorial-overlay');
  if (tut && !tut.classList.contains('hidden')) return;

  if (s3.phase === 'landmark_0') {
    s3.phase = 'landmark_1';
    s3.phaseTime = 0;
    s3.flashAlpha = 0.72;
    audio.playClick();
    syncStage3Ui();
  } else if (s3.phase === 'landmark_1') {
    s3.phase = 'landmark_2';
    s3.phaseTime = 0;
    s3.flashAlpha = 0.72;
    audio.playClick();
    syncStage3Ui();
  } else if (s3.phase === 'landmark_2') {
    s3.phase = 'nfm_enter';
    s3.phaseTime = 0;
    s3.flashAlpha = 0.85;
    s3.nfmX = 1080;
    s3.nfmArrived = false;
    s3.dialogueChars = 0;
    audio.playStart();
    syncStage3Ui();
  } else if (s3.phase === 'nfm_enter') {
    if (!s3.nfmArrived) {
      s3.nfmX = VIEW_W * 0.5;
      s3.nfmArrived = true;
      s3.dialogueChars = s3.dialogueFull.length;
      syncStage3Ui();
      return;
    }
    if (s3.dialogueChars < s3.dialogueFull.length) {
      s3.dialogueChars = s3.dialogueFull.length;
      syncStage3Ui();
      return;
    }
    s3.phase = 'crowd_cut';
    s3.phaseTime = 0;
    s3.flashAlpha = 0.92;
    audio.playStart();
    syncStage3Ui();
  } else if (s3.phase === 'crowd_cut') {
    s3.phase = 'beam_launch';
    s3.phaseTime = 0;
    s3.beamProgress = 0;
    s3.beamSounded = false;
    audio.playConstellationIgnite(3);
    syncStage3Ui();
  }
}

function updateStage3(dt) {
  const s3 = state.stage3;
  s3.phaseTime += dt;
  if (s3.flashAlpha > 0) {
    s3.flashAlpha = Math.max(0, s3.flashAlpha - dt * 2.1);
  }

  if (s3.phase === 'nfm_enter') {
    const targetX = VIEW_W * 0.5;
    if (!s3.nfmArrived) {
      s3.nfmX = Math.max(targetX, s3.nfmX - 310 * dt);
      if (s3.nfmX <= targetX + 1) {
        s3.nfmX = targetX;
        s3.nfmArrived = true;
        audio.playCardDeal();
        syncStage3Ui();
      }
    } else if (s3.dialogueChars < s3.dialogueFull.length) {
      s3.dialogueChars = Math.min(s3.dialogueFull.length, s3.dialogueChars + dt * 42);
      syncStage3Ui();
    }
  } else if (s3.phase === 'crowd_cut') {
    // Festive starlight sparkles around the 300-person crowd!
    if (Math.random() < dt * 18) {
      s3.particles.push({
        x: 80 + Math.random() * (VIEW_W - 160),
        y: 440 + Math.random() * 280,
        vx: (Math.random() - 0.5) * 32,
        vy: -38 - Math.random() * 68,
        life: 1.4 + Math.random() * 0.8,
        maxLife: 2.2,
        size: 3 + Math.floor(Math.random() * 4),
        color: ['#ffe26a', '#2cf6ff', '#ffffff', '#5cff9a'][Math.floor(Math.random() * 4)],
      });
    }
  } else if (s3.phase === 'beam_launch') {
    s3.beamProgress += dt * 0.44;
    const handX = VIEW_W * 0.5 + 16;
    const handY = 472;

    // Charge-up & rising starlight sparks from NFM's raised hand
    for (let i = 0; i < 3; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 140;
      s3.particles.push({
        x: handX + (Math.random() - 0.5) * 28,
        y: handY - Math.random() * Math.max(0, (s3.beamProgress - 0.25) * 620),
        vx: Math.cos(ang) * spd * 0.45,
        vy: -140 - Math.random() * 240,
        life: 0.9 + Math.random() * 0.6,
        maxLife: 1.5,
        size: 4 + Math.floor(Math.random() * 4),
        color: ['#ffffff', '#ffe26a', '#2cf6ff', '#7cf2ff'][Math.floor(Math.random() * 4)],
      });
    }

    if (s3.beamProgress >= 1.08 && !s3.transitioned) {
      s3.transitioned = true;
      s3.phase = 'done';
      state.pendingClearedStages.add(3);
      if (state.orion.lit < 3) {
        state.orion.pending = Math.max(state.orion.pending, 3 - state.orion.lit);
      }
      state.orion.incomingBeam.active = true;
      state.orion.incomingBeam.progress = 0;
      switchScreenWithWipe('chapters', () => {
        audio.startBgm('menu');
        enterStageSelect();
      });
    }
  }

  for (let i = s3.particles.length - 1; i >= 0; i--) {
    const p = s3.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) s3.particles.splice(i, 1);
  }
}

function drawStage3CrowdMember(ctx, m, time) {
  const s = m.scale;
  const bob = Math.abs(Math.sin(time * m.cheerSpeed + m.bobPhase)) * 5 * s;
  const cx = Math.round(m.x);
  const by = Math.round(m.y - bob);

  const legH = Math.round(16 * s);
  const torsoH = Math.round(18 * s);
  const torsoW = Math.max(8, Math.round(16 * s));
  const headR = Math.max(4, Math.round(7.5 * s));

  // Soft ground shadow
  ctx.fillStyle = 'rgba(5, 6, 16, 0.38)';
  ctx.fillRect(cx - Math.round(9 * s), Math.round(m.y) - 2, Math.round(18 * s), Math.max(3, Math.round(5 * s)));

  // Legs / pants
  const legW = Math.max(3, Math.round(5.5 * s));
  ctx.fillStyle = '#090910';
  ctx.fillRect(cx - legW - 2, by - legH - 1, legW * 2 + 4, legH + 2);
  ctx.fillStyle = m.pantsColor;
  ctx.fillRect(cx - legW - 1, by - legH, legW, legH);
  ctx.fillRect(cx + 1, by - legH, legW, legH);

  // Black Polo Shirt (matching Stage 1 uniform!)
  const torsoTop = by - legH - torsoH;
  ctx.fillStyle = '#07070c';
  ctx.fillRect(cx - Math.round(torsoW / 2) - 1, torsoTop - 1, torsoW + 2, torsoH + 2);
  ctx.fillStyle = '#191b24';
  ctx.fillRect(cx - Math.round(torsoW / 2), torsoTop, torsoW, torsoH);
  // Subtle polo shoulder highlight + crisp collar
  ctx.fillStyle = '#2d3142';
  ctx.fillRect(cx - Math.round(torsoW / 2), torsoTop, torsoW, Math.max(2, Math.round(4 * s)));
  ctx.fillStyle = '#d8dee9';
  ctx.fillRect(cx - Math.max(2, Math.round(2.5 * s)), torsoTop, Math.max(4, Math.round(5 * s)), Math.max(2, Math.round(3 * s)));

  // Cheering raised arms in black polo sleeves
  const armWave = Math.sin(time * (m.cheerSpeed * 1.2) + m.bobPhase) * 3 * s;
  const armW = Math.max(2, Math.round(4 * s));
  const armH = Math.max(6, Math.round(13 * s));
  // Left raised arm
  ctx.fillStyle = '#191b24';
  ctx.fillRect(cx - Math.round(torsoW / 2) - armW, torsoTop - Math.round(6 * s + armWave), armW, armH);
  ctx.fillStyle = m.skinColor;
  ctx.fillRect(cx - Math.round(torsoW / 2) - armW, torsoTop - Math.round(9 * s + armWave), armW, Math.max(2, Math.round(4 * s)));
  // Right raised arm
  ctx.fillStyle = '#191b24';
  ctx.fillRect(cx + Math.round(torsoW / 2), torsoTop - Math.round(6 * s - armWave), armW, armH);
  ctx.fillStyle = m.skinColor;
  ctx.fillRect(cx + Math.round(torsoW / 2), torsoTop - Math.round(9 * s - armWave), armW, Math.max(2, Math.round(4 * s)));

  // Head
  const headTop = torsoTop - headR * 2 + 1;
  ctx.fillStyle = '#07070c';
  ctx.fillRect(cx - headR - 1, headTop - 1, headR * 2 + 2, headR * 2 + 2);
  ctx.fillStyle = m.skinColor;
  ctx.fillRect(cx - headR, headTop, headR * 2, headR * 2);

  // Hair (male short/spiky vs female long/bob/ponytail)
  ctx.fillStyle = m.hairColor;
  if (m.isFemale) {
    // Top cap + longer side locks
    ctx.fillRect(cx - headR - 1, headTop - 1, headR * 2 + 2, Math.max(3, Math.round(headR * 0.85)));
    const lockH = m.hairStyle === 0 ? Math.round(headR * 2.5) : Math.round(headR * 1.9);
    const lockW = Math.max(2, Math.round(3.5 * s));
    ctx.fillRect(cx - headR - 1, headTop, lockW, lockH);
    ctx.fillRect(cx + headR - lockW + 1, headTop, lockW, lockH);
    if (m.hairStyle === 2) {
      // Cute side ponytail
      ctx.fillRect(cx + headR + 1, headTop + 1, Math.max(2, Math.round(4 * s)), Math.round(headR * 1.4));
    }
  } else {
    ctx.fillRect(cx - headR, headTop - 1, headR * 2, Math.max(3, Math.round(headR * 0.75)));
    if (m.hairStyle === 1) {
      ctx.fillRect(cx - Math.round(headR * 0.6), headTop - Math.max(2, Math.round(3 * s)), Math.round(headR * 1.2), Math.max(2, Math.round(3 * s)));
    }
  }
}

function drawStage3NfmCharacter(ctx, x, footY, targetH, raisedHand, walkBob = 0) {
  const img = raisedHand
    ? (assets.stage3NfmRaise || assets.stage3NfmStand)
    : assets.stage3NfmStand;

  // Golden hero spotlight aura under NFM's feet
  ctx.save();
  const auraGrad = ctx.createRadialGradient(x, footY, 6, x, footY, 74);
  auraGrad.addColorStop(0, 'rgba(255, 226, 106, 0.55)');
  auraGrad.addColorStop(0.55, 'rgba(44, 246, 255, 0.22)');
  auraGrad.addColorStop(1, 'rgba(44, 246, 255, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.ellipse(x, footY + 4, 74, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (img) {
    const targetW = Math.round((img.naturalWidth / img.naturalHeight) * targetH);
    const dx = Math.round(x - targetW / 2);
    const dy = Math.round(footY - targetH + 8 - walkBob);
    ctx.save();
    if (raisedHand) {
      ctx.filter = 'drop-shadow(0 0 14px rgba(255, 226, 106, 0.85))';
    }
    ctx.drawImage(img, dx, dy, targetW, targetH);
    ctx.restore();
    return { handX: x + Math.round(targetW * 0.14), handY: dy + Math.round(targetH * 0.12) };
  }

  // Crisp Hi-Bit 2D Arcade fallback NFM character (wearing black polo + golden hero emblem) until photo sprite is added!
  const sc = targetH / 230;
  const cx = Math.round(x);
  const by = Math.round(footY - walkBob);
  ctx.save();
  if (raisedHand) {
    ctx.filter = 'drop-shadow(0 0 12px rgba(255, 226, 106, 0.8))';
  }
  // Shoes & dark slacks
  ctx.fillStyle = '#090912';
  ctx.fillRect(cx - Math.round(22 * sc), by - Math.round(84 * sc), Math.round(44 * sc), Math.round(84 * sc));
  ctx.fillStyle = '#1f293d';
  ctx.fillRect(cx - Math.round(19 * sc), by - Math.round(82 * sc), Math.round(16 * sc), Math.round(70 * sc));
  ctx.fillRect(cx + Math.round(3 * sc), by - Math.round(82 * sc), Math.round(16 * sc), Math.round(70 * sc));
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(cx - Math.round(21 * sc), by - Math.round(14 * sc), Math.round(18 * sc), Math.round(12 * sc));
  ctx.fillRect(cx + Math.round(3 * sc), by - Math.round(14 * sc), Math.round(18 * sc), Math.round(12 * sc));

  // Black Polo torso
  const tTop = by - Math.round(160 * sc);
  ctx.fillStyle = '#07070d';
  ctx.fillRect(cx - Math.round(30 * sc), tTop - 2, Math.round(60 * sc), Math.round(82 * sc));
  ctx.fillStyle = '#181b26';
  ctx.fillRect(cx - Math.round(27 * sc), tTop, Math.round(54 * sc), Math.round(78 * sc));
  // Golden collar trim & star emblem
  ctx.fillStyle = '#ffe26a';
  ctx.fillRect(cx - Math.round(10 * sc), tTop, Math.round(20 * sc), Math.round(8 * sc));
  ctx.fillRect(cx + Math.round(8 * sc), tTop + Math.round(18 * sc), Math.round(9 * sc), Math.round(9 * sc));

  // Left arm resting
  ctx.fillStyle = '#181b26';
  ctx.fillRect(cx - Math.round(42 * sc), tTop + Math.round(4 * sc), Math.round(14 * sc), Math.round(44 * sc));
  ctx.fillStyle = '#edc2a0';
  ctx.fillRect(cx - Math.round(40 * sc), tTop + Math.round(46 * sc), Math.round(12 * sc), Math.round(22 * sc));

  // Right arm — raised high to the sky during beam_launch!
  let handX = cx + Math.round(34 * sc);
  let handY = tTop + Math.round(54 * sc);
  if (raisedHand) {
    ctx.fillStyle = '#181b26';
    ctx.fillRect(cx + Math.round(26 * sc), tTop - Math.round(28 * sc), Math.round(15 * sc), Math.round(44 * sc));
    ctx.fillStyle = '#edc2a0';
    ctx.fillRect(cx + Math.round(27 * sc), tTop - Math.round(66 * sc), Math.round(13 * sc), Math.round(40 * sc));
    handX = cx + Math.round(33 * sc);
    handY = tTop - Math.round(70 * sc);
  } else {
    ctx.fillStyle = '#181b26';
    ctx.fillRect(cx + Math.round(28 * sc), tTop + Math.round(4 * sc), Math.round(14 * sc), Math.round(44 * sc));
    ctx.fillStyle = '#edc2a0';
    ctx.fillRect(cx + Math.round(28 * sc), tTop + Math.round(46 * sc), Math.round(12 * sc), Math.round(22 * sc));
  }

  // Head
  const hTop = tTop - Math.round(58 * sc);
  ctx.fillStyle = '#07070d';
  ctx.fillRect(cx - Math.round(25 * sc), hTop - 2, Math.round(50 * sc), Math.round(58 * sc));
  ctx.fillStyle = '#edc2a0';
  ctx.fillRect(cx - Math.round(22 * sc), hTop, Math.round(44 * sc), Math.round(54 * sc));
  // Crisp dark hair
  ctx.fillStyle = '#171722';
  ctx.fillRect(cx - Math.round(24 * sc), hTop - Math.round(6 * sc), Math.round(48 * sc), Math.round(22 * sc));
  // Eyes & confident smile
  ctx.fillStyle = '#090912';
  ctx.fillRect(cx - Math.round(11 * sc), hTop + Math.round(24 * sc), Math.round(6 * sc), Math.round(7 * sc));
  ctx.fillRect(cx + Math.round(5 * sc), hTop + Math.round(24 * sc), Math.round(6 * sc), Math.round(7 * sc));
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cx - Math.round(8 * sc), hTop + Math.round(40 * sc), Math.round(16 * sc), Math.round(5 * sc));
  ctx.restore();

  return { handX, handY };
}

function drawStage3Scene(dt) {
  if (!stage3Ctx) return;
  const ctx = stage3Ctx;
  const s3 = state.stage3;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);

  // PHASE 1: Fullscreen 3 Pixel-Art Landmarks (Fountain -> Merlion -> Pisa)
  if (s3.phase === 'landmark_0' || s3.phase === 'landmark_1' || s3.phase === 'landmark_2') {
    const idx = Number(s3.phase.split('_')[1]);
    const img = assets.stage3Landmarks[idx];
    if (img) {
      // Preserve full uncropped landmark framing using contain-fit over matching deep tone
      ctx.fillStyle = '#0b1024';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      const scale = Math.min(VIEW_W / img.naturalWidth, VIEW_H / img.naturalHeight);
      const dw = Math.round(img.naturalWidth * scale);
      const dh = Math.round(img.naturalHeight * scale);
      const dx = Math.round((VIEW_W - dw) / 2);
      const dy = Math.round((VIEW_H - dh) / 2);
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      ctx.fillStyle = '#121833';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }

    if (s3.flashAlpha > 0) {
      ctx.fillStyle = `rgba(255, 255, 255, ${s3.flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
    return;
  }

  // PHASE 2: NFM steps out & speaks on Sky Fortress Plaza (medium close-up)
  if (s3.phase === 'nfm_enter') {
    if (assets.stage3FortressBg) {
      // Slight cinematic zoom into center plaza for the dramatic entrance
      ctx.save();
      ctx.translate(VIEW_W * 0.5, VIEW_H * 0.52);
      ctx.scale(1.14, 1.14);
      ctx.translate(-VIEW_W * 0.5, -VIEW_H * 0.52);
      ctx.drawImage(assets.stage3FortressBg, 0, 0, VIEW_W, VIEW_H);
      ctx.restore();
    } else {
      ctx.fillStyle = '#0c1028';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }

    const walkBob = s3.nfmArrived ? Math.sin(state.time * 3.5) * 2.5 : Math.abs(Math.sin(state.time * 11)) * 9;
    drawStage3NfmCharacter(ctx, s3.nfmX, 610, 278, false, walkBob);

    if (s3.flashAlpha > 0) {
      ctx.fillStyle = `rgba(255, 250, 220, ${s3.flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
    return;
  }

  // PHASE 3 & 4: Grand Wide Camera Cut — NFM center + Stage 1 Teamleads + Stage 2 RFM + ~300 black-polo crowd + Sky Beam!
  if (assets.stage3FortressBg) {
    ctx.drawImage(assets.stage3FortressBg, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = '#090c1f';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  // Subtle twinkling night stars in the upper cosmic sky
  for (let i = 0; i < 40; i++) {
    const sx = ((i * 197 + 43) % (VIEW_W - 40)) + 20;
    const sy = ((i * 89 + 19) % 280) + 14;
    const a = 0.25 + 0.65 * Math.abs(Math.sin(state.time * (1.8 + (i % 4) * 0.5) + i));
    ctx.fillStyle = i % 3 === 0 ? `rgba(124, 242, 255, ${a.toFixed(2)})` : `rgba(255, 244, 196, ${a.toFixed(2)})`;
    ctx.fillRect(sx, sy, 3, 3);
  }

  // 1) Back-half of the 300 black-polo crowd (behind the heroes: y < 605)
  for (const m of s3.crowd) {
    if (m.y < 605) drawStage3CrowdMember(ctx, m, state.time);
  }

  // 2) Stage 1 Teamleads & Stage 2 RFM Trio standing beside NFM!
  const roster = getActiveRoster();
  const teamSlots = [];
  const half = Math.ceil(roster.length / 2);
  roster.forEach((r, idx) => {
    const isLeft = idx < half;
    const slotInSide = isLeft ? idx : idx - half;
    const tx = isLeft
      ? 438 - slotInSide * 58
      : 906 + slotInSide * 58;
    const ty = 612 + (slotInSide % 2) * 18;
    teamSlots.push({ r, x: tx, y: ty, facing: isLeft ? 1 : -1 });
  });

  // Draw Stage 1 Teamleads celebrating
  teamSlots.forEach((slot, idx) => {
    const atlas = assets.atlases[slot.r.id];
    const meta = ATLAS_META[slot.r.id];
    if (!atlas || !meta) return;
    const frameKey = Math.floor(state.time * 4 + idx) % 2 === 0 ? 'idle_alt' : 'talk';
    const f = meta.frames[frameKey] || meta.frames.walk0;
    const targetH = 148;
    const scale = targetH / meta.standH;
    const dw = Math.round(f.w * scale);
    const dh = Math.round(f.h * scale);
    const hop = Math.abs(Math.sin(state.time * 5.2 + idx * 0.9)) * 7;

    ctx.fillStyle = 'rgba(5, 6, 16, 0.45)';
    ctx.beginPath();
    ctx.ellipse(slot.x, slot.y + 2, 26, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(Math.round(slot.x), Math.round(slot.y - hop));
    ctx.scale(slot.facing, 1);
    ctx.drawImage(atlas, f.x, f.y, f.w, f.h, -Math.round(dw * f.anchorX), -dh, dw, dh);
    ctx.restore();
  });

  // Draw Stage 2 RFM Heroes (Mr. Thắng, Mr. Hưng, Mr. Long — freed & cheering right next to NFM!)
  const rfmPlacements = [
    { slug: 'thang', x: 528, y: 636, h: 162 },
    { slug: 'hung', x: 816, y: 636, h: 162 },
    { slug: 'long', x: 752, y: 650, h: 136 },
  ];
  rfmPlacements.forEach((rfm, idx) => {
    const pair = assets.stage2Captives[rfm.slug];
    const img = pair ? (pair.free || pair.tied) : null;
    if (!img) return;
    const dw = Math.round((img.naturalWidth / img.naturalHeight) * rfm.h);
    const hop = Math.abs(Math.sin(state.time * 5.8 + idx * 1.4)) * 8;
    ctx.fillStyle = 'rgba(5, 6, 16, 0.48)';
    ctx.beginPath();
    ctx.ellipse(rfm.x, rfm.y + 3, 28, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(img, Math.round(rfm.x - dw / 2), Math.round(rfm.y - rfm.h + 6 - hop), dw, rfm.h);
  });

  // 3) Center Hero: NFM standing front-and-center!
  const isRaising = s3.phase === 'beam_launch' || s3.phase === 'done';
  const nfmFootY = 666;
  const handPos = drawStage3NfmCharacter(
    ctx,
    VIEW_W * 0.5,
    nfmFootY,
    218,
    isRaising,
    Math.sin(state.time * 3.6) * 2
  );

  // 4) Front-half of the 300 black-polo crowd (flanking foreground left & right: y >= 605)
  for (const m of s3.crowd) {
    if (m.y >= 605) drawStage3CrowdMember(ctx, m, state.time);
  }

  // 5) Blazing Starlight Beam launching from NFM's raised hand straight up into the Orion sky!
  if (isRaising) {
    const bp = clamp(s3.beamProgress, 0, 1.1);
    const hx = handPos.handX;
    const hy = handPos.handY;

    // Charge-up orb at raised hand
    const chargeR = lerp(10, 44, Math.min(1, bp / 0.35)) + Math.sin(state.time * 24) * 4;
    const chargeGrad = ctx.createRadialGradient(hx, hy, 2, hx, hy, chargeR);
    chargeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
    chargeGrad.addColorStop(0.4, 'rgba(255, 226, 106, 0.88)');
    chargeGrad.addColorStop(0.75, 'rgba(44, 246, 255, 0.45)');
    chargeGrad.addColorStop(1, 'rgba(44, 246, 255, 0)');
    ctx.fillStyle = chargeGrad;
    ctx.beginPath();
    ctx.arc(hx, hy, chargeR, 0, Math.PI * 2);
    ctx.fill();

    // Upward soaring beam once charged (bp > 0.22)
    if (bp > 0.22) {
      const shootT = clamp((bp - 0.22) / 0.72, 0, 1);
      const tipY = lerp(hy, -80, easeOutCubic(shootT));
      const beamW = lerp(16, 46, Math.min(1, shootT * 1.4));

      ctx.save();
      const bGrad = ctx.createLinearGradient(hx, hy, hx, tipY);
      bGrad.addColorStop(0, 'rgba(255, 232, 132, 0.96)');
      bGrad.addColorStop(0.5, 'rgba(110, 244, 255, 0.88)');
      bGrad.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
      ctx.strokeStyle = bGrad;
      ctx.lineWidth = beamW;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx, tipY);
      ctx.stroke();

      // White-hot inner core
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.lineWidth = Math.max(6, beamW * 0.34);
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx, tipY);
      ctx.stroke();

      // Leading starlight comet head soaring to Orion
      const headGrad = ctx.createRadialGradient(hx, tipY, 3, hx, tipY, 54);
      headGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      headGrad.addColorStop(0.4, 'rgba(255, 226, 106, 0.85)');
      headGrad.addColorStop(1, 'rgba(44, 246, 255, 0)');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.arc(hx, tipY, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Radiant white-gold crescendo flash right before cutting up to Orion Constellation
      if (bp > 0.88) {
        const wAlpha = clamp((bp - 0.88) / 0.2, 0, 0.92);
        ctx.fillStyle = `rgba(255, 250, 225, ${wAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      }
    }
  }

  // Celebratory starlight particles
  for (const p of s3.particles) {
    const a = clamp(p.life / p.maxLife, 0, 1);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  if (s3.flashAlpha > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${s3.flashAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}

function openChapterModal(chapterNum) {
  const modal = document.getElementById('chapter-modal');
  const badge = document.getElementById('modal-badge');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  if (chapterNum === 2) {
    const unlocked = state.orion.lit >= 1;
    badge.textContent = unlocked ? 'STAGE 2 • ĐÃ MỞ KHÓA' : 'STAGE 2 • CHƯA MỞ KHÓA';
    title.textContent = unlocked ? 'VỊNH MẶT NẠ' : '🔒 ???';
    body.textContent = unlocked
      ? 'Stage 2 — Vịnh Mặt Nạ đã mở khóa! Sẵn sàng chèo thuyền giải cứu A Thắng, A Hưng & A Long!'
      : 'Hoàn thành Stage 1 rồi quay lại Stage Select để mở khóa Stage 2!';
  } else {
    const unlocked = state.orion.lit >= 2;
    badge.textContent = unlocked ? 'STAGE 3 • ĐÃ MỞ KHÓA' : 'STAGE 3 • CHƯA MỞ KHÓA';
    title.textContent = unlocked ? 'PHÁO ĐÀI TRÊN KHÔNG' : '🔒 ???';
    body.textContent = unlocked
      ? `Stage 3 đã mở khóa! Trận quyết chiến cuối cùng đang được chuẩn bị cho ${getActiveRoster().length} đồng đội!`
      : 'Hoàn thành Stage 2 để mở khóa Stage 3!';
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

  // Wait for 1 mouse click/tap on the galaxy screen before launching the Black Hole intro!
  const introClickGate = document.getElementById('intro-click-gate');
  if (introClickGate) {
    introClickGate.addEventListener('click', (e) => {
      if (!state.intro.waitingClick) return;
      e.stopPropagation();
      startIntroSequence();
    });
  }

  const btnStart = document.getElementById('btn-start');
  const goPlayerSelect = () => {
    if (!state.intro.revealed) finishIntroImmediately();
    audio.ensureContext();
    audio.stopIntroMusic();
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
    if (e.key === 'Enter' && state.screen === 'menu' && state.intro.revealed && !state.wipe.active) {
      goPlayerSelect();
    } else if (e.key === 'Enter' && state.screen === 'select' && !state.wipe.active) {
      confirmPlayerSelection();
    } else if (e.key === 'Escape') {
      const tutOverlay = document.getElementById('stage-tutorial-overlay');
      if (tutOverlay && !tutOverlay.classList.contains('hidden')) {
        closeStageTutorial(false);
        return;
      }
      if (state.boatQuiz.quizOpen) {
        closeQuizOverlay(false);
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
            showStageTutorialIfFirstTime(1);
          });
        }, 180);
      } else if (chNum === 2) {
        const isOpen2 = state.orion.lit >= 1 || state.clearedStages.has(2);
        if (isOpen2) {
          audio.playChapterEnter();
          triggerButtonFX(card, ['#2cf6ff', '#ffe26a', '#5cff9a', '#ffffff']);
          setTimeout(() => {
            switchScreenWithWipe('stage2', () => {
              resetStage2State();
              audio.startBgm('chapter1');
              showStageTutorialIfFirstTime(2);
            });
          }, 180);
        } else {
          audio.playLocked();
          card.classList.remove('card-shake');
          void card.offsetWidth;
          card.classList.add('card-shake');
          triggerButtonFX(card, ['#9c8ce6', '#2cf6ff', '#ffffff']);
          setTimeout(() => openChapterModal(2), 210);
        }
      } else {
        const isOpen3 = chNum === 3 && (state.orion.lit >= 2 || state.clearedStages.has(3));
        if (isOpen3) {
          audio.playChapterEnter();
          triggerButtonFX(card, ['#ff3b5c', '#ffe26a', '#2cf6ff', '#ffffff']);
          setTimeout(() => {
            switchScreenWithWipe('stage3', () => {
              resetStage3State();
              audio.startBgm('chapter1');
              showStageTutorialIfFirstTime(3);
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
        showStageTutorialIfFirstTime(1);
      });
    }, 150);
  });

  const btnTutorialOk = document.getElementById('btn-tutorial-ok');
  if (btnTutorialOk) {
    btnTutorialOk.addEventListener('click', () => {
      audio.playStart();
      triggerButtonFX(btnTutorialOk, ['#5cff9a', '#ffe26a', '#7cf2ff', '#ffffff']);
      setTimeout(() => closeStageTutorial(true), 120);
    });
  }

  const btnCh1Back = document.getElementById('btn-ch1-back');
  btnCh1Back.addEventListener('click', () => {
    if (state.boatQuiz.quizOpen) closeQuizOverlay(true);
    closeStageTutorial(true);
    // Khi ấn Trở Lại là mặc định hoàn thành trò chơi -> đánh dấu CLEARED & thắp sáng +1/3 chòm sao Orion!
    state.pendingClearedStages.add(1);
    if (state.orion.lit + state.orion.pending < 3) {
      state.orion.pending += 1;
    }
    audio.playStart();
    triggerButtonFX(btnCh1Back, ['#5cff9a', '#ffe37d', '#ffffff']);
    setTimeout(() => {
      switchScreenWithWipe('chapters', () => {
        audio.startBgm('menu');
        enterStageSelect();
      });
    }, 140);
  });

  const btnSkipAllDmg = document.getElementById('btn-skip-all-dmg');
  if (btnSkipAllDmg) {
    btnSkipAllDmg.addEventListener('click', () => handleSkipAllDamage(btnSkipAllDmg));
  }

  const btnKoRevive = document.getElementById('btn-ko-revive');
  btnKoRevive.addEventListener('click', () => healAllPrisoners(btnKoRevive));

  // Hot Seat S26 Question Board buttons (X = Sai -1 HP, V = Đúng về phòng giam, Toggle Answer, Close)
  const btnQuizWrong = document.getElementById('btn-quiz-wrong');
  if (btnQuizWrong) {
    btnQuizWrong.addEventListener('click', () => handleQuizWrong(btnQuizWrong));
  }

  const btnQuizCorrect = document.getElementById('btn-quiz-correct');
  if (btnQuizCorrect) {
    btnQuizCorrect.addEventListener('click', () => handleQuizCorrect(btnQuizCorrect));
  }

  const btnQuizClose = document.getElementById('btn-quiz-close');
  if (btnQuizClose) {
    btnQuizClose.addEventListener('click', () => {
      triggerButtonFX(btnQuizClose, ['#ff5978', '#ffffff']);
      setTimeout(() => closeQuizOverlay(false), 80);
    });
  }

  const btnQuizToggleAns = document.getElementById('btn-quiz-toggle-ans');
  if (btnQuizToggleAns) {
    btnQuizToggleAns.addEventListener('click', () => {
      const ansBox = document.getElementById('quiz-answer-box');
      const optionsGrid = document.getElementById('quiz-options-grid');
      if (!ansBox) return;
      const nowHidden = ansBox.classList.toggle('hidden');
      btnQuizToggleAns.textContent = nowHidden ? '👁 HIỂN THỊ ĐÁP ÁN' : '🙈 ẨN ĐÁP ÁN';
      if (optionsGrid) {
        const correctKey = optionsGrid.dataset.correctKey || '';
        optionsGrid.querySelectorAll('.quiz-option-card').forEach((card) => {
          card.classList.toggle('quiz-option-correct', !nowHidden && card.dataset.optKey === correctKey);
        });
      }
      audio.playClick();
    });
  }

  // Stage 2 Rescue Countdown buttons (Back -> auto-complete Stage 2, Start/Pause, Reset)
  const btnS2Back = document.getElementById('btn-s2-back');
  if (btnS2Back) {
    btnS2Back.addEventListener('click', () => {
      state.stage2.running = false;
      state.pendingClearedStages.add(2);
      if (state.orion.lit + state.orion.pending < 3) {
        state.orion.pending += 1;
      }
      audio.playStart();
      triggerButtonFX(btnS2Back, ['#5cff9a', '#ffe37d', '#ffffff']);
      setTimeout(() => {
        switchScreenWithWipe('chapters', () => {
          audio.startBgm('menu');
          enterStageSelect();
        });
      }, 140);
    });
  }

  // Clicking the centered Countdown Timer Box starts/pauses the 1:30 countdown!
  const s2TimerBox = document.getElementById('stage2-timer-box');
  if (s2TimerBox) {
    s2TimerBox.addEventListener('click', () => {
      if (state.stage2.arrived) return;
      audio.ensureContext();
      state.stage2.running = !state.stage2.running;
      if (state.stage2.running) audio.playStart();
      else audio.playClick();
      triggerButtonFX(s2TimerBox, ['#5cff9a', '#ffe26a', '#2cf6ff']);
      syncStage2Hud();
    });
  }

  // Stage 2 canvas hover & click on each captive after 00:00 to unmask & free them individually!
  if (stage2Canvas) {
    const getS2Coords = (e) => {
      const rect = stage2Canvas.getBoundingClientRect();
      return {
        sx: ((e.clientX - rect.left) / rect.width) * VIEW_W,
        sy: ((e.clientY - rect.top) / rect.height) * VIEW_H,
      };
    };
    stage2Canvas.addEventListener('mousemove', (e) => {
      const { sx, sy } = getS2Coords(e);
      const hitSlug = getStage2CaptiveAt(sx, sy);
      if (hitSlug && state.stage2.hoveredCaptive !== hitSlug) audio.playHover();
      state.stage2.hoveredCaptive = hitSlug;
      stage2Canvas.style.cursor = hitSlug ? 'pointer' : 'default';
    });
    stage2Canvas.addEventListener('mouseleave', () => {
      state.stage2.hoveredCaptive = null;
      stage2Canvas.style.cursor = 'default';
    });
    stage2Canvas.addEventListener('click', (e) => {
      const { sx, sy } = getS2Coords(e);
      const hitSlug = getStage2CaptiveAt(sx, sy);
      if (hitSlug) {
        freeStage2Captive(hitSlug);
      }
    });
  }

  // Stage canvas hover cursor & click on the character seated in the Hot Seat ("Ghế Nóng")!
  const getStageCoords = (e) => {
    const rect = stageCanvas.getBoundingClientRect();
    return {
      sx: ((e.clientX - rect.left) / rect.width) * STAGE_W,
      sy: ((e.clientY - rect.top) / rect.height) * STAGE_H,
    };
  };

  stageCanvas.addEventListener('mousemove', (e) => {
    const { sx, sy } = getStageCoords(e);
    const overBoat = isPointOnStage1Boat(sx, sy);
    if (overBoat && !state.boatQuiz.hoveringBoat) audio.playHover();
    state.boatQuiz.hoveringBoat = overBoat;
    stageCanvas.style.cursor = overBoat ? 'pointer' : 'default';
  });

  stageCanvas.addEventListener('mouseleave', () => {
    state.boatQuiz.hoveringBoat = false;
    stageCanvas.style.cursor = 'default';
  });

  // Stage 3 canvas click & back button
  const btnS3Back = document.getElementById('btn-s3-back');
  if (btnS3Back) {
    btnS3Back.addEventListener('click', () => {
      audio.playClick();
      triggerButtonFX(btnS3Back, ['#ffe26a', '#2cf6ff', '#ffffff']);
      setTimeout(() => {
        switchScreenWithWipe('chapters', () => {
          audio.startBgm('menu');
          enterStageSelect();
        });
      }, 140);
    });
  }

  if (stage3Canvas) {
    stage3Canvas.addEventListener('click', () => {
      advanceStage3Phase();
    });
  }

  stageCanvas.addEventListener('click', (e) => {
    const { sx, sy } = getStageCoords(e);
    if (isPointOnStage1Boat(sx, sy)) {
      openQuizForBoat();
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
    } else if (state.screen === 'stage2') {
      updateStage2(dt);
      drawStage2Scene(dt);
    } else if (state.screen === 'stage3') {
      updateStage3(dt);
      drawStage3Scene(dt);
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
  prepareIntroWaitClick();
  requestAnimationFrame(gameLoop);
  // Load all images in prioritized batches in the background without blocking UI or intro
  loadAllAssets();
}

init();
