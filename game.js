import { audio } from './audio.js?v=143';

// ============================================================================
// CONSTANTS & CHARACTER ROSTER (9 Orion heroes in matching black polo uniform)
// ============================================================================
const VIEW_W = 1344;
const VIEW_H = 756;
const STAGE_W = 1008;
const STAGE_H = 756;
const MAX_HP = 10;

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
  y: 430,
};

// 9 Official Kick-Off Statements (Warm up Kick Off — Galaxy S26 Ultra Privacy Display)
const S26_QUESTIONS = [
  {
    id: 1,
    topic: 'MÀN HÌNH',
    before: 'Phiên bản cao nhất có màn hình lớn tới',
    answer: '6',
    after: '.9 inch.',
  },
  {
    id: 2,
    topic: 'THỜI LƯỢNG PIN',
    before: 'Để mang lại thời lượng sử dụng bền bỉ, sản phẩm mới sẽ mang đến sự nâng cấp về dung lượng',
    answer: 'Pin',
    after: '.',
  },
  {
    id: 3,
    topic: 'CHỤP ĐÊM',
    before: 'Nhờ sự cải tiến của công nghệ Pro',
    noSpaceBefore: true,
    answer: 'Visual',
    after: 'Engine, ảnh chụp đêm trên sản phẩm mới sẽ trở nên sắc nét hơn, sáng hơn và rõ hơn.',
  },
  {
    id: 4,
    topic: 'TRỢ LÝ THÔNG MINH',
    before: 'Năm nay, Samsung sẽ nâng cấp',
    answer: 'Galaxy',
    after: 'AI thông minh hơn, giúp hỗ trợ người dùng trong công việc hằng ngày.',
  },
  {
    id: 5,
    topic: 'THIẾT KẾ',
    before: 'Sản phẩm mới mang đến thiết kế mỏng',
    answer: 'nhẹ',
    after: 'hơn, giúp người dùng cầm nắm thoải mái suốt cả ngày.',
  },
  {
    id: 6,
    topic: 'CON CHIP THẾ HỆ MỚI',
    before: 'Với con chip thế hệ mới, sản phẩm năm nay sẽ mang đến',
    answer: 'hiệu',
    after: 'năng mạnh mẽ hơn, giúp người dùng chơi game và làm việc mượt mà hơn.',
  },
  {
    id: 7,
    topic: 'HIỂN THỊ NGOÀI TRỜI',
    before: 'Màn hình của sản phẩm được nâng cấp về độ',
    answer: 'sáng',
    after: 'màn hình, giúp hiển thị rõ nét ngay cả dưới ánh nắng.',
  },
  {
    id: 8,
    topic: 'VẬN HÀNH ỔN ĐỊNH',
    before: 'Sản phẩm mới sẽ được cải tiến về khả năng tản',
    answer: 'nhiệt',
    after: ', giúp máy vận hành mát mẻ và ổn định hơn khi sử dụng lâu.',
  },
  {
    id: 9,
    topic: 'PRIVACY DISPLAY',
    before: 'Màn hình chống',
    answer: 'nhìn',
    after: 'trộm sẽ được nâng cấp trên sản phẩm mới, giúp tăng quyền riêng tư khi xem phim trên màn hình nơi công cộng.',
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
    portraitSrc: './assets/quoc_portrait.png?v=119',
    portraitInjuredSrc: './assets/quoc_portrait_injured.png?v=119',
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
    portraitSrc: './assets/tu_portrait.png?v=119',
    portraitInjuredSrc: './assets/tu_portrait_injured.png?v=119',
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
    portraitSrc: './assets/tan_portrait.png?v=119',
    portraitInjuredSrc: './assets/tan_portrait_injured.png?v=119',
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
    portraitSrc: './assets/tung_portrait.png?v=119',
    portraitInjuredSrc: './assets/tung_portrait_injured.png?v=119',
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
    portraitSrc: './assets/chung_portrait.png?v=119',
    portraitInjuredSrc: './assets/chung_portrait_injured.png?v=119',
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
    portraitSrc: './assets/hieu_portrait.png?v=119',
    portraitInjuredSrc: './assets/hieu_portrait_injured.png?v=119',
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
    portraitSrc: './assets/hoa_portrait.png?v=119',
    portraitInjuredSrc: './assets/hoa_portrait_injured.png?v=119',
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
    portraitSrc: './assets/tuan_portrait.png?v=119',
    portraitInjuredSrc: './assets/tuan_portrait_injured.png?v=119',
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
    portraitSrc: './assets/hoan_portrait.png?v=119',
    portraitInjuredSrc: './assets/hoan_portrait_injured.png?v=119',
  },
];

const ROSTER_R4 = [
  { id: 10, slug: 'r4_hieu',  tag: 'Mr. Hiếu',  role: 'TEAMLEAD R4', color: '#5ecbff', skin: '#e7b690', startX: 136, startY: 626, baseH: 228, portraitSrc: './assets/r4/r4_hieu_portrait.png?v=80',  portraitInjuredSrc: './assets/r4/r4_hieu_portrait_injured.png?v=80',  atlasSrc: './assets/r4/anims/r4_hieu_atlas.png?v=53' },
  { id: 11, slug: 'r4_huynh', tag: 'Mr. Huynh', role: 'TEAMLEAD R4', color: '#ffe26a', skin: '#e8b996', startX: 256, startY: 610, baseH: 230, portraitSrc: './assets/r4/r4_huynh_portrait.png?v=80', portraitInjuredSrc: './assets/r4/r4_huynh_portrait_injured.png?v=80', atlasSrc: './assets/r4/anims/r4_huynh_atlas.png?v=53' },
  { id: 12, slug: 'r4_kiet',  tag: 'Mr. Kiệt',  role: 'TEAMLEAD R4', color: '#5cff9a', skin: '#e4b38f', startX: 376, startY: 634, baseH: 228, portraitSrc: './assets/r4/r4_kiet_portrait.png?v=80',  portraitInjuredSrc: './assets/r4/r4_kiet_portrait_injured.png?v=80',  atlasSrc: './assets/r4/anims/r4_kiet_atlas.png?v=53' },
  { id: 13, slug: 'r4_luan',  tag: 'Mr. Luân',  role: 'TEAMLEAD R4', color: '#ff6b8b', skin: '#e6b793', startX: 496, startY: 616, baseH: 228, portraitSrc: './assets/r4/r4_luan_portrait.png?v=80',  portraitInjuredSrc: './assets/r4/r4_luan_portrait_injured.png?v=80',  atlasSrc: './assets/r4/anims/r4_luan_atlas.png?v=53' },
  { id: 14, slug: 'r4_nhon',  tag: 'Mr. Nhơn',  role: 'TEAMLEAD R4', color: '#b48cff', skin: '#e2b18c', startX: 616, startY: 632, baseH: 228, portraitSrc: './assets/r4/r4_nhon_portrait.png?v=80',  portraitInjuredSrc: './assets/r4/r4_nhon_portrait_injured.png?v=80',  atlasSrc: './assets/r4/anims/r4_nhon_atlas.png?v=53' },
  { id: 15, slug: 'r4_phu',   tag: 'Mr. Phú',   role: 'TEAMLEAD R4', color: '#ff9e4a', skin: '#e6b792', startX: 736, startY: 612, baseH: 230, portraitSrc: './assets/r4/r4_phu_portrait.png?v=80',   portraitInjuredSrc: './assets/r4/r4_phu_portrait_injured.png?v=80',   atlasSrc: './assets/r4/anims/r4_phu_atlas.png?v=53' },
  { id: 16, slug: 'r4_toan',  tag: 'Mr. Toàn',  role: 'TEAMLEAD R4', color: '#4ef2d2', skin: '#e7b996', startX: 856, startY: 630, baseH: 228, portraitSrc: './assets/r4/r4_toan_portrait.png?v=80',  portraitInjuredSrc: './assets/r4/r4_toan_portrait_injured.png?v=80',  atlasSrc: './assets/r4/anims/r4_toan_atlas.png?v=53' },
  { id: 17, slug: 'r4_vuy',   tag: 'Mr. Vuy',   role: 'TEAMLEAD R4', color: '#ff70c8', skin: '#e5b690', startX: 196, startY: 676, baseH: 228, portraitSrc: './assets/r4/r4_vuy_portrait.png?v=80',   portraitInjuredSrc: './assets/r4/r4_vuy_portrait_injured.png?v=80',   atlasSrc: './assets/r4/anims/r4_vuy_atlas.png?v=53' },
  { id: 18, slug: 'r4_vu',    tag: 'Mr. Vũ',    role: 'TEAMLEAD R4', color: '#ffd166', skin: '#e5b58f', startX: 816, startY: 678, baseH: 230, portraitSrc: './assets/r4/r4_vu_portrait.png?v=80',    portraitInjuredSrc: './assets/r4/r4_vu_portrait_injured.png?v=80',    atlasSrc: './assets/r4/anims/r4_vu_atlas.png?v=53' },
];

const ROSTER_R2 = [
  { id: 20, slug: 'r2_anh_tuan',     tag: 'Mr. Anh Tuấn',     role: 'TEAMLEAD R2', color: '#5ecbff', skin: '#e7b690', startX: 160, startY: 626, baseH: 230, portraitSrc: './assets/r2/r2_anh_tuan_portrait.png?v=80',     portraitInjuredSrc: './assets/r2/r2_anh_tuan_portrait_injured.png?v=80',     atlasSrc: './assets/r2/anims/r2_anh_tuan_atlas.png?v=76' },
  { id: 21, slug: 'r2_duc_loc',      tag: 'Mr. Đức Lộc',      role: 'TEAMLEAD R2', color: '#ffe26a', skin: '#e8b996', startX: 300, startY: 610, baseH: 230, portraitSrc: './assets/r2/r2_duc_loc_portrait.png?v=80',      portraitInjuredSrc: './assets/r2/r2_duc_loc_portrait_injured.png?v=80',      atlasSrc: './assets/r2/anims/r2_duc_loc_atlas.png?v=76' },
  { id: 22, slug: 'r2_duong_tinh',   tag: 'Mr. Dương Tính',   role: 'TEAMLEAD R2', color: '#5cff9a', skin: '#e4b38f', startX: 440, startY: 634, baseH: 230, portraitSrc: './assets/r2/r2_duong_tinh_portrait.png?v=80',   portraitInjuredSrc: './assets/r2/r2_duong_tinh_portrait_injured.png?v=80',   atlasSrc: './assets/r2/anims/r2_duong_tinh_atlas.png?v=76' },
  { id: 23, slug: 'r2_minh_thanh',   tag: 'Mr. Minh Thành',   role: 'TEAMLEAD R2', color: '#ff6b8b', skin: '#e6b793', startX: 580, startY: 614, baseH: 230, portraitSrc: './assets/r2/r2_minh_thanh_portrait.png?v=80',   portraitInjuredSrc: './assets/r2/r2_minh_thanh_portrait_injured.png?v=80',   atlasSrc: './assets/r2/anims/r2_minh_thanh_atlas.png?v=76' },
  { id: 24, slug: 'r2_nguyen_tinh',  tag: 'Mr. Nguyên Tính',  role: 'TEAMLEAD R2', color: '#b48cff', skin: '#e2b18c', startX: 720, startY: 632, baseH: 230, portraitSrc: './assets/r2/r2_nguyen_tinh_portrait.png?v=80',  portraitInjuredSrc: './assets/r2/r2_nguyen_tinh_portrait_injured.png?v=80',  atlasSrc: './assets/r2/anims/r2_nguyen_tinh_atlas.png?v=76' },
  { id: 25, slug: 'r2_thanh_nguyen', tag: 'Mr. Thanh Nguyên', role: 'TEAMLEAD R2', color: '#ff9e4a', skin: '#e6b792', startX: 850, startY: 618, baseH: 230, portraitSrc: './assets/r2/r2_thanh_nguyen_portrait.png?v=80', portraitInjuredSrc: './assets/r2/r2_thanh_nguyen_portrait_injured.png?v=80', atlasSrc: './assets/r2/anims/r2_thanh_nguyen_atlas.png?v=76' },
];

const ROSTER_R3 = [
  { id: 30, slug: 'r3_cong_danh', tag: 'Mr. Công Danh', role: 'TEAMLEAD R3', color: '#5ecbff', skin: '#e7b690', startX: 130, startY: 590, baseH: 230, portraitSrc: './assets/r3/r3_cong_danh_portrait.png?v=80', portraitInjuredSrc: './assets/r3/r3_cong_danh_portrait_injured.png?v=80', atlasSrc: './assets/r3/anims/r3_cong_danh_atlas.png?v=76' },
  { id: 31, slug: 'r3_hung',      tag: 'Mr. Hưng',      role: 'TEAMLEAD R3', color: '#ffe26a', skin: '#e8b996', startX: 230, startY: 625, baseH: 230, portraitSrc: './assets/r3/r3_hung_portrait.png?v=80',      portraitInjuredSrc: './assets/r3/r3_hung_portrait_injured.png?v=80',      atlasSrc: './assets/r3/anims/r3_hung_atlas.png?v=76' },
  { id: 32, slug: 'r3_hai',       tag: 'Mr. Hải',       role: 'TEAMLEAD R3', color: '#5cff9a', skin: '#e4b38f', startX: 330, startY: 592, baseH: 230, portraitSrc: './assets/r3/r3_hai_portrait.png?v=80',       portraitInjuredSrc: './assets/r3/r3_hai_portrait_injured.png?v=80',       atlasSrc: './assets/r3/anims/r3_hai_atlas.png?v=76' },
  { id: 33, slug: 'r3_khoa',      tag: 'Mr. Khoa',      role: 'TEAMLEAD R3', color: '#ff6b8b', skin: '#e6b793', startX: 430, startY: 632, baseH: 230, portraitSrc: './assets/r3/r3_khoa_portrait.png?v=80',      portraitInjuredSrc: './assets/r3/r3_khoa_portrait_injured.png?v=80',      atlasSrc: './assets/r3/anims/r3_khoa_atlas.png?v=76' },
  { id: 34, slug: 'r3_long',      tag: 'Mr. Long',      role: 'TEAMLEAD R3', color: '#b48cff', skin: '#e2b18c', startX: 530, startY: 594, baseH: 230, portraitSrc: './assets/r3/r3_long_portrait.png?v=80',      portraitInjuredSrc: './assets/r3/r3_long_portrait_injured.png?v=80',      atlasSrc: './assets/r3/anims/r3_long_atlas.png?v=76' },
  { id: 35, slug: 'r3_nghia',     tag: 'Mr. Nghĩa',     role: 'TEAMLEAD R3', color: '#ff9e4a', skin: '#e6b792', startX: 630, startY: 630, baseH: 230, portraitSrc: './assets/r3/r3_nghia_portrait.png?v=80',     portraitInjuredSrc: './assets/r3/r3_nghia_portrait_injured.png?v=80',     atlasSrc: './assets/r3/anims/r3_nghia_atlas.png?v=76' },
  { id: 36, slug: 'r3_phong',     tag: 'Mr. Phong',     role: 'TEAMLEAD R3', color: '#4ef2d2', skin: '#e7b996', startX: 730, startY: 596, baseH: 230, portraitSrc: './assets/r3/r3_phong_portrait.png?v=80',     portraitInjuredSrc: './assets/r3/r3_phong_portrait_injured.png?v=80',     atlasSrc: './assets/r3/anims/r3_phong_atlas.png?v=76' },
  { id: 37, slug: 'r3_phu',       tag: 'Mr. Phú',       role: 'TEAMLEAD R3', color: '#ff70c8', skin: '#e5b690', startX: 830, startY: 628, baseH: 230, portraitSrc: './assets/r3/r3_phu_portrait.png?v=80',       portraitInjuredSrc: './assets/r3/r3_phu_portrait_injured.png?v=80',       atlasSrc: './assets/r3/anims/r3_phu_atlas.png?v=76' },
  { id: 38, slug: 'r3_quang_huy', tag: 'Mr. Quang Huy', role: 'TEAMLEAD R3', color: '#ffd166', skin: '#e5b58f', startX: 165, startY: 676, baseH: 230, portraitSrc: './assets/r3/r3_quang_huy_portrait.png?v=80', portraitInjuredSrc: './assets/r3/r3_quang_huy_portrait_injured.png?v=80', atlasSrc: './assets/r3/anims/r3_quang_huy_atlas.png?v=76' },
  { id: 39, slug: 'r3_son',       tag: 'Mr. Sơn',       role: 'TEAMLEAD R3', color: '#7daeff', skin: '#e7b690', startX: 265, startY: 660, baseH: 230, portraitSrc: './assets/r3/r3_son_portrait.png?v=80',       portraitInjuredSrc: './assets/r3/r3_son_portrait_injured.png?v=80',       atlasSrc: './assets/r3/anims/r3_son_atlas.png?v=76' },
  { id: 40, slug: 'r3_that',      tag: 'Mr. Thật',      role: 'TEAMLEAD R3', color: '#4de37e', skin: '#e8b996', startX: 365, startY: 682, baseH: 230, portraitSrc: './assets/r3/r3_that_portrait.png?v=80',      portraitInjuredSrc: './assets/r3/r3_that_portrait_injured.png?v=80',      atlasSrc: './assets/r3/anims/r3_that_atlas.png?v=76' },
  { id: 41, slug: 'r3_toan',      tag: 'Mr. Toàn',      role: 'TEAMLEAD R3', color: '#ff85d8', skin: '#e4b38f', startX: 465, startY: 664, baseH: 230, portraitSrc: './assets/r3/r3_toan_portrait.png?v=80',      portraitInjuredSrc: './assets/r3/r3_toan_portrait_injured.png?v=80',      atlasSrc: './assets/r3/anims/r3_toan_atlas.png?v=76' },
  { id: 42, slug: 'r3_vu',        tag: 'Mr. Vũ',        role: 'TEAMLEAD R3', color: '#4de8ff', skin: '#e6b793', startX: 565, startY: 684, baseH: 230, portraitSrc: './assets/r3/r3_vu_portrait.png?v=80',        portraitInjuredSrc: './assets/r3/r3_vu_portrait_injured.png?v=80',        atlasSrc: './assets/r3/anims/r3_vu_atlas.png?v=76' },
  { id: 43, slug: 'r3_duoc',      tag: 'Mr. Được',      role: 'TEAMLEAD R3', color: '#ffb347', skin: '#e2b18c', startX: 665, startY: 662, baseH: 230, portraitSrc: './assets/r3/r3_duoc_portrait.png?v=80',      portraitInjuredSrc: './assets/r3/r3_duoc_portrait_injured.png?v=80',      atlasSrc: './assets/r3/anims/r3_duoc_atlas.png?v=76' },
  { id: 44, slug: 'r3_duc',       tag: 'Mr. Đức',       role: 'TEAMLEAD R3', color: '#a78bfa', skin: '#e6b792', startX: 765, startY: 682, baseH: 230, portraitSrc: './assets/r3/r3_duc_portrait.png?v=80',       portraitInjuredSrc: './assets/r3/r3_duc_portrait_injured.png?v=80',       atlasSrc: './assets/r3/anims/r3_duc_atlas.png?v=76' },
  { id: 45, slug: 'r3_duc_huy',   tag: 'Mr. Đức Huy',   role: 'TEAMLEAD R3', color: '#f472b6', skin: '#e7b996', startX: 865, startY: 668, baseH: 230, portraitSrc: './assets/r3/r3_duc_huy_portrait.png?v=80',   portraitInjuredSrc: './assets/r3/r3_duc_huy_portrait_injured.png?v=80',   atlasSrc: './assets/r3/anims/r3_duc_huy_atlas.png?v=76' },
];

const REGION_ROSTERS = {
  R1: ROSTER,
  R2: ROSTER_R2,
  R3: ROSTER_R3,
  R4: ROSTER_R4,
};

const TRAINERS_BY_REGION = {
  R1: [
    { id: 'kien', name: 'Kiên', portraitSrc: './assets/stage4_shaman_portrait.png?v=139', color: '#ffe26a', placeholder: false },
    { id: 'tu',   name: 'Tú',   portraitSrc: null, color: '#6ef4ff', placeholder: true },
  ],
  R2: [],
  R3: [],
  R4: [],
};

function getRegionTrainers(region = state.selectedRegion) {
  return TRAINERS_BY_REGION[region] || [];
}

function getActiveTrainer(region = state.selectedRegion) {
  const list = getRegionTrainers(region);
  const pickedId = state.selectedTrainerByRegion[region];
  const found = list.find((t) => t.id === pickedId) || list[0] || null;
  if (found) {
    return {
      ...found,
      isFallback: false,
      spriteAtlas: assets.stage4ShamanAtlas,
    };
  }
  return {
    id: 'kien_temp',
    name: 'Kiên',
    portraitSrc: './assets/stage4_shaman_portrait.png?v=139',
    color: '#ffe26a',
    placeholder: true,
    isFallback: true,
    spriteAtlas: assets.stage4ShamanAtlas,
  };
}

function getRegionRoster(region = state.selectedRegion) {
  return REGION_ROSTERS[region] || [];
}

function getPreselectedIdSet(region = state.selectedRegion) {
  if (!state.preselectedIdsByRegion[region]) {
    state.preselectedIdsByRegion[region] = new Set();
  }
  return state.preselectedIdsByRegion[region];
}

function getVisibleSelectRoster(region = state.selectedRegion) {
  const pool = getRegionRoster(region);
  const preSet = getPreselectedIdSet(region);
  return pool.filter((r) => preSet.has(r.id));
}

// Dialogue banks (Stage 1 Teamlead dialogues updated from "Sửa thoại nè bé Kiên.csv")
const TALK_SCRIPTS = [
  ['Ủa đây là đâu vậy mấy ông?', 'Tưởng công ty cho đi biển cơ mà, huhu'],
  ['Ps team ông có đỉnh không', 'Đỉnh chứ, Ps team tôi cứu tôi bây giờ nè'],
  ['Ông xem có tự mở cái cổng kia được không, mình chuồn đi.', 'Hoy, tôi đứng đây đợi Ps tôi đến cứu cơ'],
  ['Nhớ thông số Orion không ông?', 'Tôi không nhớ thì Ps tôi nhớ. Ps tôi số 1'],
  ['Team ơi, Kíu bé, Kíu bé', 'Lên máu chưa ông êiiiiii'],
  ['Sao mặc polo đen ra đảo vậy?', 'Đang đi KO thì bị bế ra đây nè ông ơi.'],
  ['Ông có 3 bích không', 'Có thì cũng không chạy được đâu ông ơi'],
  ['Có lên nổi máu đây không ta', 'Yên tâm, tôi thuộc bài rồi.'],
  ['Chạy đi đâu hồi máu bây giờ', 'Ông đứng xa ra chút không sét oánh luôn cả tôi bây giờ'],
  ['Mở cổng rừng mau còn về ăn cơm', 'Ông trả lời đi chứ đứng chỉ đạo hoài'],
];

const INJURED_TALK_SCRIPTS = [
  ['Tóc dựng đứng luôn rồi ông ơi', 'Kiểu tóc mới hợp hoang đảo ghê'],
  ['Hao mòn quá rồi các iem ơi', 'Sắp tới rồi, sắp tới rồi, cố lên cố lên'],
  ['Bơm máu lên hộ anh cái các em ơi?', 'Máu lên nào là máu lên nào?'],
  ['Máu lên nào là máu lên nào', 'Hết máu rồi thì bơm máu nào'],
];

const BOAT_CELEBRATE_LINES = [
  'Thời đến rồi anh em ơiiiii',
  'Có 3 bích rồi. Đi thôi ae êiiiiiiiii',
];

const HEAL_LINES = [
  'Đẳng cấp quá các em êiiii',
  'Được của nó đấy',
  'Sĩ luônnnnnn',
];

const CRITICAL_LINES = [
  'Ựa. Mất tí da là 3 trẹo 6. Mất tí máu là 6 trẹo 4',
  'Đừng trả lời sai nữa mà..',
  'Còn cái nịt máu thôi đó.',
  'Hết Cứu luôn',
];

const KO_LINES = [
  'Dễ như ăn kẹo mà không xong',
  'Quỳ',
  'Ái dồi ôiiiiiii',
];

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
  screen: 'preselect', // 'preselect' -> 'menu' (intro) -> 'select' -> 'chapters' -> 'chapter1'
  time: 0,
  selectedRegion: 'R1', // 'R1' (9) | 'R2' (6) | 'R3' (16) | 'R4' (9)
  preselectedIdsByRegion: {
    R1: new Set(),
    R2: new Set(),
    R3: new Set(),
    R4: new Set(),
  },
  preselectedRfmSlugsByRegion: {
    R1: new Set(),
    R2: new Set(),
    R3: new Set(),
    R4: new Set(),
  },
  selectedTrainerByRegion: {
    R1: 'kien',
    R2: '',
    R3: '',
    R4: '',
  },
  selectedIds: new Set(), // Default: NO characters selected until the player picks!
  selectPreviewId: 0,
  orion: {
    lit: 0,             // 0, 1, 2, or 3 thirds of Orion currently illuminated
    pending: 0,         // Completed challenges waiting to ignite 1/3 each upon returning to Stage Select
    segGlow: [0, 0, 0], // Smooth 0..1 glow progress per third for sweeping light animation
    igniteTimers: [],
    finalePending: false,
    connectProgress: 0, // 0..1.35: dotted pixel constellation lines gradually connect after Stage 3!
    finale: {
      active: false,
      phase: 'idle', // 'idle' | 'swirl' | 'reveal'
      t: 0,
      flashAlpha: 0,
      swirlStars: [],
      shockwaves: [],
    },
  },
  clearedStages: new Set(),        // Stages marked CLEARED on Stage Select (1, 2, 3, 4)
  pendingClearedStages: new Set(), // Newly completed stages waiting to stamp CLEARED upon returning to Stage Select
  mapToken: {
    stage: 1,       // Current settled stage disc (1..4)
    fromStage: 1,
    toStage: 1,
    moving: false,
    progress: 1,    // 0..1 along path waypoints
    delay: 0,
  },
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
    panicPhase: 0,
    lastBubbleText: '',
    cluePhase: 'idle', // 'idle' | 'text' | 'mirage_to_merlion' | 'merlion' | 'mirage' | 'human'
    clueIndex: 0,
    clueMirageT: 0,
    clueMirageMotes: [],
  },
  stage3: {
    mode: 'chief_house', // 'chief_house' (Stage 3) | 'mountain_altar' (Stage 4)
    phase: 'approach',
    phaseTime: 0,
    approachProgress: 0,
    camZoom: 1,
    camX: 672,
    camY: 378,
    targetZoom: 1,
    targetCamX: 672,
    targetCamY: 378,
    actors: [],
    carriers: [],
    motes: [],
    dust: [],
    flashAlpha: 0,
    completed: false,
    hoveredCrate: null,
    crateShake: { family: 0, work: 0, entertainment: 0 },
    shamanBubble: null,
    deliverProgress: 0,
    sweatDrops: [],
    memoryStep: 0,
    memoryAssembling: false,
    memoryAssembleStart: 0,
    memoryTimers: [],
    typedChars: 0,
    typedPhase: '',
  },
  npcIntro: {
    phase: 'idle', // 'idle' | 'jeep_drive' | 'step_out' | 'speech'
    t: 0,
    brakePlayed: false,
    voiceStarted: false,
    typedChars: 0,
    dust: [],
    fireflies: [],
    shake: 0,
    exiting: false,
  },
  stage1Npc: {
    active: false,
    eventKey: 'stage1_intro',
    phase: 'idle', // 'idle' | 'walk_in' | 'speech'
    t: 0,
    typedChars: 0,
    voiceStarted: false,
    dust: [],
    onComplete: null,
  },
  stage2Intro: {
    active: false,
    mode: 'intro', // 'intro' | 'outro'
    phase: 'idle', // intro: 'dung_spot'|'dung_walk'|'tribal_talk'|'dung_confused'; outro: 'outro_dung1'|'outro_tribal_babble'|'outro_give_bread'|'outro_tribal_vn'|'outro_dung2'
    t: 0,
    typedChars: 0,
    voiceStarted: false,
    breadSounded: false,
    dust: [],
    fireflies: [],
    glyphs: [],
    questions: [],
    breadSparks: [],
    onComplete: null,
  },
  itemReward: {
    active: false,
    itemKey: 'health_potion',
    phase: 'idle', // 'idle' | 'enter' | 'evolve' | 'reveal'
    t: 0,
    flashAccum: 0,
    showReal: false,
    whiteFlash: 0,
    orbs: [],
    sparks: [],
    onComplete: null,
  },
  pendingRewardTimer: null,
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
const ATLAS_META = {"0":{"standH":229,"frames":{"walk0":{"x":0,"y":6,"w":122,"h":229,"anchorX":0.541},"walk1":{"x":124,"y":6,"w":122,"h":229,"anchorX":0.515},"walk2":{"x":248,"y":6,"w":130,"h":229,"anchorX":0.533},"walk3":{"x":380,"y":6,"w":122,"h":229,"anchorX":0.514},"idle_alt":{"x":504,"y":6,"w":127,"h":229,"anchorX":0.518},"talk":{"x":633,"y":6,"w":162,"h":229,"anchorX":0.428},"escape1":{"x":797,"y":9,"w":159,"h":226,"anchorX":0.498},"escape2":{"x":958,"y":9,"w":156,"h":226,"anchorX":0.49},"rps":{"x":1116,"y":36,"w":185,"h":199,"anchorX":0.496},"hurt_walk0":{"x":1303,"y":41,"w":155,"h":194,"anchorX":0.55},"hurt_walk1":{"x":1460,"y":43,"w":151,"h":192,"anchorX":0.553},"ko":{"x":1613,"y":83,"w":224,"h":152,"anchorX":0.5}}},"1":{"standH":232,"frames":{"walk0":{"x":0,"y":0,"w":115,"h":232,"anchorX":0.493},"walk1":{"x":117,"y":0,"w":102,"h":232,"anchorX":0.505},"walk2":{"x":221,"y":0,"w":121,"h":232,"anchorX":0.461},"walk3":{"x":344,"y":0,"w":113,"h":232,"anchorX":0.507},"idle_alt":{"x":459,"y":4,"w":86,"h":228,"anchorX":0.495},"talk":{"x":547,"y":2,"w":119,"h":230,"anchorX":0.376},"escape1":{"x":668,"y":6,"w":136,"h":226,"anchorX":0.477},"escape2":{"x":806,"y":21,"w":137,"h":211,"anchorX":0.482},"rps":{"x":945,"y":24,"w":173,"h":208,"anchorX":0.429},"hurt_walk0":{"x":1120,"y":32,"w":124,"h":200,"anchorX":0.541},"hurt_walk1":{"x":1246,"y":33,"w":123,"h":199,"anchorX":0.55},"ko":{"x":1371,"y":76,"w":184,"h":156,"anchorX":0.5}}},"2":{"standH":230,"frames":{"walk0":{"x":0,"y":2,"w":104,"h":230,"anchorX":0.509},"walk1":{"x":106,"y":5,"w":101,"h":227,"anchorX":0.51},"walk2":{"x":209,"y":2,"w":108,"h":230,"anchorX":0.511},"walk3":{"x":319,"y":3,"w":107,"h":229,"anchorX":0.479},"idle_alt":{"x":428,"y":2,"w":87,"h":230,"anchorX":0.505},"talk":{"x":517,"y":2,"w":121,"h":230,"anchorX":0.371},"escape1":{"x":640,"y":0,"w":141,"h":232,"anchorX":0.466},"escape2":{"x":783,"y":12,"w":153,"h":220,"anchorX":0.529},"rps":{"x":938,"y":23,"w":176,"h":209,"anchorX":0.427},"hurt_walk0":{"x":1116,"y":34,"w":131,"h":198,"anchorX":0.576},"hurt_walk1":{"x":1249,"y":34,"w":134,"h":198,"anchorX":0.575},"ko":{"x":1385,"y":79,"w":185,"h":153,"anchorX":0.5}}},"3":{"standH":231,"frames":{"walk0":{"x":0,"y":3,"w":135,"h":231,"anchorX":0.501},"walk1":{"x":137,"y":3,"w":109,"h":231,"anchorX":0.517},"walk2":{"x":248,"y":2,"w":129,"h":232,"anchorX":0.486},"walk3":{"x":379,"y":0,"w":96,"h":234,"anchorX":0.517},"idle_alt":{"x":477,"y":5,"w":94,"h":229,"anchorX":0.5},"talk":{"x":573,"y":4,"w":130,"h":230,"anchorX":0.37},"escape1":{"x":705,"y":7,"w":148,"h":227,"anchorX":0.493},"escape2":{"x":855,"y":18,"w":155,"h":216,"anchorX":0.495},"rps":{"x":1012,"y":27,"w":191,"h":207,"anchorX":0.427},"hurt_walk0":{"x":1205,"y":30,"w":134,"h":204,"anchorX":0.546},"hurt_walk1":{"x":1341,"y":32,"w":134,"h":202,"anchorX":0.549},"ko":{"x":1477,"y":74,"w":198,"h":160,"anchorX":0.5}}},"4":{"standH":231,"frames":{"walk0":{"x":0,"y":2,"w":125,"h":231,"anchorX":0.49},"walk1":{"x":127,"y":2,"w":104,"h":231,"anchorX":0.501},"walk2":{"x":233,"y":2,"w":125,"h":231,"anchorX":0.466},"walk3":{"x":360,"y":0,"w":89,"h":233,"anchorX":0.517},"idle_alt":{"x":451,"y":4,"w":85,"h":229,"anchorX":0.49},"talk":{"x":538,"y":4,"w":117,"h":229,"anchorX":0.372},"escape1":{"x":657,"y":14,"w":137,"h":219,"anchorX":0.444},"escape2":{"x":796,"y":22,"w":132,"h":211,"anchorX":0.483},"rps":{"x":930,"y":27,"w":172,"h":206,"anchorX":0.424},"hurt_walk0":{"x":1104,"y":34,"w":123,"h":199,"anchorX":0.547},"hurt_walk1":{"x":1229,"y":35,"w":124,"h":198,"anchorX":0.549},"ko":{"x":1355,"y":73,"w":182,"h":160,"anchorX":0.5}}},"5":{"standH":228,"frames":{"walk0":{"x":0,"y":2,"w":116,"h":228,"anchorX":0.532},"walk1":{"x":118,"y":2,"w":104,"h":228,"anchorX":0.503},"walk2":{"x":224,"y":2,"w":125,"h":228,"anchorX":0.496},"walk3":{"x":351,"y":2,"w":101,"h":228,"anchorX":0.487},"idle_alt":{"x":454,"y":0,"w":86,"h":230,"anchorX":0.503},"talk":{"x":542,"y":1,"w":119,"h":229,"anchorX":0.372},"escape1":{"x":663,"y":3,"w":127,"h":227,"anchorX":0.469},"escape2":{"x":792,"y":10,"w":129,"h":220,"anchorX":0.51},"rps":{"x":923,"y":16,"w":152,"h":214,"anchorX":0.377},"hurt_walk0":{"x":1077,"y":42,"w":125,"h":188,"anchorX":0.562},"hurt_walk1":{"x":1204,"y":45,"w":125,"h":185,"anchorX":0.566},"ko":{"x":1331,"y":163,"w":224,"h":67,"anchorX":0.5}}},"6":{"standH":233,"frames":{"walk0":{"x":0,"y":1,"w":121,"h":233,"anchorX":0.501},"walk1":{"x":123,"y":1,"w":108,"h":234,"anchorX":0.5},"walk2":{"x":234,"y":1,"w":125,"h":234,"anchorX":0.473},"walk3":{"x":362,"y":2,"w":122,"h":233,"anchorX":0.508},"idle_alt":{"x":486,"y":9,"w":89,"h":226,"anchorX":0.499},"talk":{"x":577,"y":9,"w":123,"h":226,"anchorX":0.378},"escape1":{"x":702,"y":15,"w":139,"h":220,"anchorX":0.493},"escape2":{"x":843,"y":27,"w":137,"h":208,"anchorX":0.486},"rps":{"x":983,"y":23,"w":182,"h":212,"anchorX":0.432},"hurt_walk0":{"x":1167,"y":32,"w":130,"h":203,"anchorX":0.541},"hurt_walk1":{"x":1299,"y":32,"w":132,"h":203,"anchorX":0.548},"ko":{"x":1433,"y":81,"w":196,"h":154,"anchorX":0.5}}},"7":{"standH":229,"frames":{"walk0":{"x":0,"y":27,"w":160,"h":229,"anchorX":0.519},"walk1":{"x":162,"y":26,"w":108,"h":230,"anchorX":0.532},"walk2":{"x":272,"y":27,"w":147,"h":229,"anchorX":0.515},"walk3":{"x":421,"y":25,"w":110,"h":231,"anchorX":0.534},"idle_alt":{"x":533,"y":26,"w":114,"h":230,"anchorX":0.511},"talk":{"x":649,"y":26,"w":159,"h":230,"anchorX":0.376},"escape1":{"x":810,"y":0,"w":158,"h":256,"anchorX":0.518},"escape2":{"x":970,"y":1,"w":159,"h":255,"anchorX":0.511},"rps":{"x":1131,"y":50,"w":159,"h":206,"anchorX":0.466},"hurt_walk0":{"x":1292,"y":63,"w":144,"h":193,"anchorX":0.536},"hurt_walk1":{"x":1438,"y":63,"w":145,"h":193,"anchorX":0.531},"ko":{"x":1585,"y":111,"w":162,"h":145,"anchorX":0.5}}},"8":{"standH":227,"frames":{"walk0":{"x":0,"y":5,"w":116,"h":227,"anchorX":0.488},"walk1":{"x":118,"y":5,"w":87,"h":227,"anchorX":0.549},"walk2":{"x":207,"y":5,"w":127,"h":227,"anchorX":0.471},"walk3":{"x":336,"y":5,"w":85,"h":227,"anchorX":0.562},"idle_alt":{"x":423,"y":2,"w":90,"h":230,"anchorX":0.503},"talk":{"x":515,"y":0,"w":124,"h":232,"anchorX":0.365},"escape1":{"x":641,"y":9,"w":157,"h":223,"anchorX":0.469},"escape2":{"x":800,"y":16,"w":158,"h":216,"anchorX":0.474},"rps":{"x":960,"y":21,"w":184,"h":211,"anchorX":0.403},"hurt_walk0":{"x":1146,"y":32,"w":132,"h":200,"anchorX":0.56},"hurt_walk1":{"x":1280,"y":32,"w":134,"h":200,"anchorX":0.56},"ko":{"x":1416,"y":75,"w":198,"h":157,"anchorX":0.5}}},"10":{"frames":{"ko":{"y":73,"w":192,"anchorX":0.482,"h":157,"x":1409},"talk":{"y":2,"w":121,"anchorX":0.397,"h":228,"x":566},"rps":{"y":22,"w":179,"anchorX":0.388,"h":208,"x":966},"escape2":{"y":21,"w":136,"anchorX":0.482,"h":209,"x":828},"hurt_walk0":{"y":31,"w":129,"anchorX":0.496,"h":199,"x":1147},"escape1":{"y":11,"w":137,"anchorX":0.489,"h":219,"x":689},"idle_alt":{"y":3,"w":88,"anchorX":0.517,"h":227,"x":476},"walk2":{"y":0,"w":124,"anchorX":0.464,"h":230,"x":229},"walk1":{"y":0,"w":106,"anchorX":0.5,"h":230,"x":121},"walk0":{"y":0,"w":119,"anchorX":0.496,"h":230,"x":0},"walk3":{"y":0,"w":119,"anchorX":0.5,"h":230,"x":355},"hurt_walk1":{"y":31,"w":129,"anchorX":0.496,"h":199,"x":1278}},"standH":230},"11":{"frames":{"ko":{"y":67,"w":187,"anchorX":0.569,"h":171,"x":1494},"talk":{"y":7,"w":144,"anchorX":0.391,"h":231,"x":591},"rps":{"y":19,"w":182,"anchorX":0.4,"h":219,"x":1055},"escape2":{"y":14,"w":147,"anchorX":0.507,"h":224,"x":906},"hurt_walk0":{"y":33,"w":125,"anchorX":0.52,"h":205,"x":1239},"escape1":{"y":9,"w":167,"anchorX":0.51,"h":229,"x":737},"idle_alt":{"y":8,"w":105,"anchorX":0.522,"h":230,"x":484},"walk2":{"y":2,"w":126,"anchorX":0.526,"h":236,"x":239},"walk1":{"y":2,"w":110,"anchorX":0.547,"h":236,"x":127},"walk0":{"y":0,"w":125,"anchorX":0.532,"h":238,"x":0},"walk3":{"y":0,"w":115,"anchorX":0.559,"h":238,"x":367},"hurt_walk1":{"y":34,"w":126,"anchorX":0.506,"h":204,"x":1366}},"standH":230},"12":{"frames":{"ko":{"y":54,"w":166,"anchorX":0.494,"h":183,"x":1364},"talk":{"y":8,"w":129,"anchorX":0.357,"h":229,"x":550},"rps":{"y":0,"w":161,"anchorX":0.363,"h":237,"x":966},"escape2":{"y":17,"w":140,"anchorX":0.468,"h":220,"x":824},"hurt_walk0":{"y":3,"w":114,"anchorX":0.496,"h":234,"x":1129},"escape1":{"y":8,"w":141,"anchorX":0.504,"h":229,"x":681},"idle_alt":{"y":7,"w":85,"anchorX":0.494,"h":230,"x":463},"walk2":{"y":7,"w":128,"anchorX":0.477,"h":230,"x":223},"walk1":{"y":7,"w":104,"anchorX":0.495,"h":230,"x":117},"walk0":{"y":7,"w":115,"anchorX":0.5,"h":230,"x":0},"walk3":{"y":7,"w":108,"anchorX":0.509,"h":230,"x":353},"hurt_walk1":{"y":34,"w":117,"anchorX":0.487,"h":203,"x":1245}},"standH":230},"13":{"frames":{"ko":{"y":65,"w":180,"anchorX":0.408,"h":171,"x":1367},"talk":{"y":6,"w":134,"anchorX":0.364,"h":230,"x":560},"rps":{"y":23,"w":127,"anchorX":0.479,"h":213,"x":1002},"escape2":{"y":11,"w":149,"anchorX":0.455,"h":225,"x":851},"hurt_walk0":{"y":34,"w":115,"anchorX":0.479,"h":202,"x":1131},"escape1":{"y":10,"w":153,"anchorX":0.465,"h":226,"x":696},"idle_alt":{"y":6,"w":94,"anchorX":0.51,"h":230,"x":464},"walk2":{"y":1,"w":126,"anchorX":0.504,"h":235,"x":227},"walk1":{"y":1,"w":103,"anchorX":0.5,"h":235,"x":122},"walk0":{"y":2,"w":120,"anchorX":0.487,"h":234,"x":0},"walk3":{"y":0,"w":107,"anchorX":0.49,"h":236,"x":355},"hurt_walk1":{"y":35,"w":117,"anchorX":0.468,"h":201,"x":1248}},"standH":230},"14":{"frames":{"ko":{"y":61,"w":195,"anchorX":0.5,"h":170,"x":1460},"talk":{"y":1,"w":122,"anchorX":0.5,"h":230,"x":586},"rps":{"y":19,"w":170,"anchorX":0.5,"h":212,"x":1022},"escape2":{"y":27,"w":154,"anchorX":0.5,"h":204,"x":866},"hurt_walk0":{"y":31,"w":131,"anchorX":0.5,"h":200,"x":1194},"escape1":{"y":10,"w":154,"anchorX":0.5,"h":221,"x":710},"idle_alt":{"y":1,"w":103,"anchorX":0.5,"h":230,"x":481},"walk2":{"y":0,"w":128,"anchorX":0.5,"h":231,"x":228},"walk1":{"y":0,"w":112,"anchorX":0.5,"h":231,"x":114},"walk0":{"y":0,"w":112,"anchorX":0.5,"h":231,"x":0},"walk3":{"y":0,"w":121,"anchorX":0.5,"h":231,"x":358},"hurt_walk1":{"y":30,"w":131,"anchorX":0.5,"h":201,"x":1327}},"standH":230},"15":{"frames":{"ko":{"y":71,"w":173,"anchorX":0.5,"h":165,"x":1423},"talk":{"y":7,"w":123,"anchorX":0.5,"h":229,"x":538},"rps":{"y":22,"w":161,"anchorX":0.5,"h":214,"x":954},"escape2":{"y":23,"w":144,"anchorX":0.5,"h":213,"x":808},"hurt_walk0":{"y":41,"w":151,"anchorX":0.5,"h":195,"x":1117},"escape1":{"y":16,"w":143,"anchorX":0.5,"h":220,"x":663},"idle_alt":{"y":6,"w":85,"anchorX":0.5,"h":230,"x":451},"walk2":{"y":4,"w":139,"anchorX":0.5,"h":232,"x":214},"walk1":{"y":3,"w":92,"anchorX":0.5,"h":233,"x":120},"walk0":{"y":4,"w":118,"anchorX":0.5,"h":232,"x":0},"walk3":{"y":2,"w":94,"anchorX":0.5,"h":234,"x":355},"hurt_walk1":{"y":41,"w":151,"anchorX":0.5,"h":195,"x":1270}},"standH":230},"16":{"frames":{"ko":{"y":54,"w":200,"anchorX":0.5,"h":178,"x":1404},"talk":{"y":3,"w":131,"anchorX":0.5,"h":229,"x":538},"rps":{"y":21,"w":154,"anchorX":0.5,"h":211,"x":984},"escape2":{"y":13,"w":154,"anchorX":0.5,"h":219,"x":828},"hurt_walk0":{"y":27,"w":130,"anchorX":0.5,"h":205,"x":1140},"escape1":{"y":9,"w":155,"anchorX":0.5,"h":223,"x":671},"idle_alt":{"y":2,"w":94,"anchorX":0.5,"h":230,"x":442},"walk2":{"y":2,"w":122,"anchorX":0.5,"h":230,"x":211},"walk1":{"y":0,"w":99,"anchorX":0.5,"h":232,"x":110},"walk0":{"y":2,"w":108,"anchorX":0.5,"h":230,"x":0},"walk3":{"y":1,"w":105,"anchorX":0.5,"h":231,"x":335},"hurt_walk1":{"y":27,"w":130,"anchorX":0.5,"h":205,"x":1272}},"standH":230},"17":{"frames":{"ko":{"y":71,"w":182,"anchorX":0.5,"h":159,"x":1201},"talk":{"y":1,"w":114,"anchorX":0.5,"h":229,"x":491},"rps":{"y":9,"w":100,"anchorX":0.5,"h":221,"x":871},"escape2":{"y":15,"w":130,"anchorX":0.5,"h":215,"x":739},"hurt_walk0":{"y":24,"w":112,"anchorX":0.5,"h":206,"x":973},"escape1":{"y":9,"w":130,"anchorX":0.5,"h":221,"x":607},"idle_alt":{"y":0,"w":76,"anchorX":0.5,"h":230,"x":413},"walk2":{"y":5,"w":112,"anchorX":0.5,"h":225,"x":205},"walk1":{"y":5,"w":92,"anchorX":0.5,"h":225,"x":111},"walk0":{"y":6,"w":109,"anchorX":0.5,"h":224,"x":0},"walk3":{"y":4,"w":92,"anchorX":0.5,"h":226,"x":319},"hurt_walk1":{"y":23,"w":112,"anchorX":0.5,"h":207,"x":1087}},"standH":230},"18":{"frames":{"ko":{"y":49,"w":184,"anchorX":0.5,"h":185,"x":1491},"talk":{"y":4,"w":141,"anchorX":0.5,"h":230,"x":612},"rps":{"y":16,"w":180,"anchorX":0.5,"h":218,"x":1043},"escape2":{"y":18,"w":135,"anchorX":0.5,"h":216,"x":906},"hurt_walk0":{"y":25,"w":129,"anchorX":0.5,"h":209,"x":1225},"escape1":{"y":9,"w":149,"anchorX":0.5,"h":225,"x":755},"idle_alt":{"y":6,"w":120,"anchorX":0.5,"h":228,"x":490},"walk2":{"y":6,"w":135,"anchorX":0.5,"h":228,"x":246},"walk1":{"y":3,"w":111,"anchorX":0.5,"h":231,"x":133},"walk0":{"y":3,"w":131,"anchorX":0.5,"h":231,"x":0},"walk3":{"y":0,"w":105,"anchorX":0.5,"h":234,"x":383},"hurt_walk1":{"y":29,"w":133,"anchorX":0.5,"h":205,"x":1356}},"standH":230}};

const RFM_ATLAS_META = {"thang":{"standH":330,"hd":true,"frames":{"walk0":{"x":0,"y":35,"w":194,"h":326,"anchorX":0.505},"walk1":{"x":202,"y":31,"w":134,"h":330,"anchorX":0.521},"walk2":{"x":344,"y":33,"w":188,"h":328,"anchorX":0.504},"walk3":{"x":540,"y":33,"w":159,"h":328,"anchorX":0.534},"idle":{"x":707,"y":31,"w":130,"h":330,"anchorX":0.567},"cheer1":{"x":845,"y":0,"w":192,"h":361,"anchorX":0.519},"cheer2":{"x":1045,"y":7,"w":211,"h":354,"anchorX":0.458},"talk":{"x":1264,"y":31,"w":184,"h":330,"anchorX":0.404}}},"hung":{"standH":330,"hd":true,"frames":{"walk0":{"x":0,"y":24,"w":193,"h":325,"anchorX":0.529},"walk1":{"x":201,"y":20,"w":154,"h":329,"anchorX":0.529},"walk2":{"x":363,"y":24,"w":191,"h":325,"anchorX":0.538},"walk3":{"x":562,"y":20,"w":146,"h":329,"anchorX":0.519},"idle":{"x":716,"y":19,"w":126,"h":330,"anchorX":0.547},"cheer1":{"x":850,"y":2,"w":187,"h":347,"anchorX":0.479},"cheer2":{"x":1045,"y":0,"w":203,"h":349,"anchorX":0.427},"talk":{"x":1256,"y":18,"w":175,"h":331,"anchorX":0.399}}},"long":{"standH":330,"hd":true,"frames":{"walk0":{"x":0,"y":17,"w":187,"h":328,"anchorX":0.479},"walk1":{"x":195,"y":11,"w":146,"h":334,"anchorX":0.551},"walk2":{"x":349,"y":15,"w":187,"h":330,"anchorX":0.478},"walk3":{"x":544,"y":12,"w":146,"h":333,"anchorX":0.554},"idle":{"x":698,"y":15,"w":141,"h":330,"anchorX":0.583},"cheer1":{"x":847,"y":0,"w":205,"h":345,"anchorX":0.477},"cheer2":{"x":1060,"y":5,"w":228,"h":340,"anchorX":0.453},"talk":{"x":1296,"y":14,"w":189,"h":331,"anchorX":0.426}}}};
const STAGE2_R1_CAULDRON_META = {"thang":{"chill0":{"x":12,"y":12,"w":234,"h":276,"anchorX":116,"anchorY":256,"scale":0.5},"chill1":{"x":258,"y":12,"w":244,"h":276,"anchorX":125,"anchorY":256,"scale":0.5},"warm0":{"x":514,"y":12,"w":245,"h":276,"anchorX":124,"anchorY":256,"scale":0.5},"warm1":{"x":771,"y":15,"w":256,"h":273,"anchorX":121,"anchorY":253,"scale":0.5},"boil0":{"x":1039,"y":13,"w":244,"h":275,"anchorX":122,"anchorY":254,"scale":0.5},"boil1":{"x":1295,"y":34,"w":302,"h":254,"anchorX":150,"anchorY":254,"scale":0.5}},"hung":{"chill0":{"x":12,"y":301,"w":221,"h":270,"anchorX":109,"anchorY":254,"scale":0.5},"chill1":{"x":245,"y":300,"w":227,"h":271,"anchorX":112,"anchorY":255,"scale":0.5},"warm0":{"x":484,"y":301,"w":221,"h":270,"anchorX":109,"anchorY":254,"scale":0.5},"warm1":{"x":717,"y":302,"w":240,"h":269,"anchorX":109,"anchorY":253,"scale":0.5},"boil0":{"x":969,"y":305,"w":226,"h":266,"anchorX":112,"anchorY":251,"scale":0.5},"boil1":{"x":1207,"y":320,"w":295,"h":251,"anchorX":147,"anchorY":251,"scale":0.5}},"long":{"chill0":{"x":12,"y":583,"w":267,"h":283,"anchorX":130,"anchorY":256,"scale":0.5},"chill1":{"x":291,"y":583,"w":275,"h":283,"anchorX":135,"anchorY":256,"scale":0.5},"warm0":{"x":578,"y":583,"w":276,"h":283,"anchorX":131,"anchorY":256,"scale":0.5},"warm1":{"x":866,"y":585,"w":289,"h":281,"anchorX":133,"anchorY":254,"scale":0.5},"boil0":{"x":1167,"y":583,"w":277,"h":283,"anchorX":134,"anchorY":256,"scale":0.5},"boil1":{"x":1456,"y":600,"w":302,"h":266,"anchorX":150,"anchorY":254,"scale":0.5}}};
const NPC_DANH_CHOT_META = {"standH":360,"frames":{"walk0":{"x":10,"y":17,"w":196,"h":357,"anchorX":0.495},"walk1":{"x":216,"y":15,"w":129,"h":359,"anchorX":0.507},"walk2":{"x":355,"y":15,"w":163,"h":359,"anchorX":0.516},"walk3":{"x":528,"y":14,"w":145,"h":360,"anchorX":0.486},"idle":{"x":683,"y":14,"w":127,"h":360,"anchorX":0.533},"talk1":{"x":820,"y":14,"w":176,"h":360,"anchorX":0.355},"talk2":{"x":1006,"y":12,"w":235,"h":362,"anchorX":0.48},"cheer":{"x":1251,"y":12,"w":216,"h":362,"anchorX":0.494},"hop_down":{"x":1477,"y":27,"w":235,"h":347,"anchorX":0.503},"salute":{"x":1722,"y":14,"w":160,"h":360,"anchorX":0.561},"shock":{"x":1892,"y":14,"w":140,"h":360,"anchorX":0.501},"point_forward":{"x":2042,"y":14,"w":220,"h":360,"anchorX":0.369},"confused_blink":{"x":2272,"y":14,"w":234,"h":360,"anchorX":0.483},"confused_scratch":{"x":2516,"y":14,"w":165,"h":360,"anchorX":0.54},"dict_open":{"x":2691,"y":13,"w":148,"h":361,"anchorX":0.42},"dict_flip":{"x":2849,"y":14,"w":154,"h":360,"anchorX":0.359}}};
const NPC_GODDESS_META = {"standH":360,"frames":{"hover_idle":{"x":10,"y":11,"w":221,"h":357,"anchorX":0.501},"summon_arms":{"x":241,"y":0,"w":261,"h":368,"anchorX":0.498},"talk1":{"x":512,"y":11,"w":242,"h":357,"anchorX":0.545},"talk2":{"x":764,"y":13,"w":242,"h":355,"anchorX":0.498},"laugh_evil":{"x":1016,"y":11,"w":229,"h":357,"anchorX":0.514},"point_challenge":{"x":1255,"y":16,"w":309,"h":352,"anchorX":0.637},"lightning_cast":{"x":1574,"y":13,"w":277,"h":355,"anchorX":0.596},"smirk":{"x":1861,"y":11,"w":196,"h":357,"anchorX":0.433}}};
const NPC_TRIBAL_WOMAN_META = {"standH":360,"frames":{"idle":{"x":10,"y":12,"w":118,"h":360,"anchorX":0.512},"wave_greet":{"x":138,"y":12,"w":161,"h":360,"anchorX":0.647},"babble1":{"x":309,"y":12,"w":178,"h":360,"anchorX":0.656},"babble2":{"x":497,"y":14,"w":167,"h":358,"anchorX":0.667},"babble_point":{"x":674,"y":12,"w":147,"h":360,"anchorX":0.452},"babble_clap":{"x":831,"y":12,"w":133,"h":360,"anchorX":0.574},"tilt_curious":{"x":974,"y":18,"w":138,"h":354,"anchorX":0.494},"laugh_warm":{"x":1122,"y":15,"w":121,"h":357,"anchorX":0.54}}};
function drawRfmAtlasFrame(ctx, slug, frameKey, footX, footY, targetH, facing = 1) {
  const img = assets.rfmAtlases && assets.rfmAtlases[slug];
  const meta = RFM_ATLAS_META[slug];
  const f = meta && (meta.frames[frameKey] || meta.frames.idle);
  if (!img || !img.naturalWidth || !f) return false;
  const scale = targetH / (meta.standH || 230);
  const dw = Math.round(f.w * scale), dh = Math.round(f.h * scale);
  ctx.save();
  if (meta.hd) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; }
  ctx.translate(Math.round(footX), Math.round(footY)); ctx.scale(facing, 1);
  ctx.drawImage(img, f.x, f.y, f.w, f.h, -Math.round(dw * (f.anchorX ?? 0.5)), -dh, dw, dh);
  ctx.restore(); return true;
}
const NPC_TALK_PATTERN = ['talk1', 'talk1', 'idle', 'talk2', 'talk2', 'idle', 'talk1', 'idle'];
function getNpcTalkingFrame(t) {
  return NPC_TALK_PATTERN[Math.floor(Math.max(0, t) * 1.15) % NPC_TALK_PATTERN.length];
}
// Exact Muse face-center bust crop coordinates for Classic RPG close-up portrait box (128x128)
const NPC_PORTRAIT_CROPS = {
  idle:          { cx: 55, cy: 42, span: 108 },
  talk1:         { cx: 53, cy: 43, span: 108 },
  talk2:         { cx: 50, cy: 42, span: 108 },
  cheer:         { cx: 76, cy: 47, span: 108 },
  salute:        { cx: 57, cy: 47, span: 108 },
  shock:         { cx: 63, cy: 43, span: 108 },
  point_forward: { cx: 72, cy: 49, span: 108 },
};
function drawNpcRpgPortrait(canvasId, frameId, frameKey, talking, t, speakerType = 'dung') {
  const cv = document.getElementById(canvasId);
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const isGoddess = speakerType === 'goddess';
  const isTribal = speakerType === 'tribal';
  const isShock = !isGoddess && !isTribal && (frameKey === 'shock' || frameKey === 'confused_blink' || frameKey === 'confused_scratch');
  const isCheer = !isGoddess && !isTribal && frameKey === 'cheer';
  const isPoint = !isGoddess && !isTribal && frameKey === 'point_forward';

  const frameEl = document.getElementById(frameId);
  if (frameEl) {
    frameEl.classList.toggle('is-goddess', isGoddess);
    frameEl.classList.toggle('is-tribal', isTribal);
    frameEl.classList.toggle('is-speaking', !isGoddess && !isTribal && !!talking && !isShock && !isCheer);
    frameEl.classList.toggle('is-cheer', isCheer);
    frameEl.classList.toggle('is-shock', isShock);
  }

  // Prefer crisp dedicated HD close-up portrait bust for Giàng A Dũng, Thần đảo Giàng Lếu Nhi & Nữ Thổ Dân!
  const dedicatedPortrait = isGoddess
    ? assets.npcGiangLeuNhiPortrait
    : isTribal
      ? assets.npcTribalWomanPortrait
      : assets.npcGiangADungPortrait;
  if (dedicatedPortrait && dedicatedPortrait.naturalWidth) {
    const bobY = talking ? Math.round(Math.sin(t * (isGoddess ? 4.4 : isTribal ? 6.4 : 5.2)) * 1.6) : Math.round(Math.sin(t * 2.1) * 1.0);
    const shakeX = isShock && frameKey === 'shock' ? Math.round(Math.sin(t * 36) * 2) : 0;
    ctx.fillStyle = '#141126';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(dedicatedPortrait, shakeX - 2, bobY - 2, W + 4, H + 4);
    ctx.restore();

    // Subtle atmospheric scanlines + mystical sparks for goddess / warm tribal glint / cheer glint
    ctx.fillStyle = isGoddess
      ? 'rgba(130, 240, 255, 0.08)'
      : isTribal
        ? 'rgba(255, 178, 92, 0.07)'
        : isShock ? 'rgba(255, 110, 90, 0.08)' : isCheer ? 'rgba(255, 226, 106, 0.09)' : 'rgba(110, 244, 255, 0.05)';
    for (let y = 4; y < H; y += 6) ctx.fillRect(0, y, W, 2);

    if (isGoddess) {
      const pulse = 0.45 + 0.5 * Math.abs(Math.sin(t * 4.8));
      ctx.fillStyle = `rgba(94, 244, 255, ${pulse.toFixed(2)})`;
      ctx.fillRect(10, 12, 6, 2); ctx.fillRect(12, 10, 2, 6);
      ctx.fillStyle = `rgba(196, 120, 255, ${(0.9 - pulse * 0.4).toFixed(2)})`;
      ctx.fillRect(W - 18, 18, 6, 2); ctx.fillRect(W - 16, 16, 2, 6);
    } else if (isTribal && talking && state.stage2Intro.phase !== 'outro_tribal_vn') {
      ctx.save();
      ctx.font = '800 16px "Chakra Petch", sans-serif';
      ctx.fillStyle = '#ffdf73';
      ctx.fillText('@!', 8, 22 + Math.round(Math.sin(t * 7) * 2));
      ctx.fillStyle = '#6ef4ff';
      ctx.fillText('#?', W - 26, 24 + Math.round(Math.cos(t * 6.5) * 2));
      ctx.restore();
    } else if (isTribal && state.stage2Intro.phase === 'outro_tribal_vn') {
      const sp = 0.5 + 0.5 * Math.sin(t * 7);
      ctx.fillStyle = `rgba(255, 230, 106, ${(0.55 + sp * 0.45).toFixed(2)})`;
      ctx.fillRect(10, 14, 6, 2); ctx.fillRect(12, 12, 2, 6);
      ctx.fillStyle = `rgba(44, 246, 255, ${(0.95 - sp * 0.4).toFixed(2)})`;
      ctx.fillRect(W - 18, 16, 6, 2); ctx.fillRect(W - 16, 14, 2, 6);
    } else if (isShock && (frameKey === 'confused_blink' || frameKey === 'confused_scratch')) {
      ctx.save();
      ctx.font = '800 20px "Chakra Petch", sans-serif';
      ctx.fillStyle = '#ffe26a';
      ctx.fillText('?', W - 22, 26 + Math.round(Math.sin(t * 6) * 2));
      ctx.restore();
    } else if (isCheer || isPoint) {
      const pulse = 0.45 + 0.5 * Math.abs(Math.sin(t * 5.5));
      ctx.fillStyle = `rgba(255, 240, 150, ${pulse.toFixed(2)})`;
      ctx.fillRect(10, 10, 6, 2); ctx.fillRect(12, 8, 2, 6);
    }
    return;
  }

  // Fallback to sprite sheet head crop if dedicated portrait hasn't loaded yet
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 8, W * 0.5, H * 0.48, W * 0.72);
  bg.addColorStop(0, '#282350'); bg.addColorStop(0.6, '#171430'); bg.addColorStop(1, '#0e0b1f');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const img = assets.npcDanhChotSheet;
  const f = NPC_DANH_CHOT_META.frames[frameKey] || NPC_DANH_CHOT_META.frames.idle;
  if (!img || !img.naturalWidth || !f) return;
  const crop = NPC_PORTRAIT_CROPS[frameKey] || NPC_PORTRAIT_CROPS.idle;
  const scale = W / crop.span;
  ctx.save(); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, f.x, f.y, f.w, f.h, Math.round(W * 0.5 - crop.cx * scale), Math.round(H * 0.46 - crop.cy * scale), Math.round(f.w * scale), Math.round(f.h * scale));
  ctx.restore();
}
function drawGoddessFrame(ctx, frameKey, footX, footY, targetH) {
  const img = assets.npcGiangLeuNhiSheet;
  const f = NPC_GODDESS_META.frames[frameKey] || NPC_GODDESS_META.frames.hover_idle;
  if (!img || !img.naturalWidth || !f) return false;
  const scale = targetH / (NPC_GODDESS_META.standH || 235);
  const dw = Math.round(f.w * scale), dh = Math.round(f.h * scale);
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, f.x, f.y, f.w, f.h, Math.round(footX - dw * (f.anchorX ?? 0.5)), Math.round(footY - dh), dw, dh);
  ctx.restore(); return true;
}
function getGoddessAnimFrame(progress, talking, t, eventKey = 'stage1_goddess') {
  if (eventKey === 'stage1_goddess_outro1') {
    if (!talking && progress >= 1) return 'summon_arms';
    if (progress < 0.16) return 'smirk';
    if (progress > 0.78) return 'summon_arms';
    const praiseCycle = ['talk1', 'smirk', 'talk2', 'talk1'];
    return talking ? praiseCycle[Math.floor(Math.max(0, t) * 1.05) % praiseCycle.length] : 'hover_idle';
  }
  if (eventKey === 'stage1_goddess_outro2') {
    if (!talking && progress >= 1) return 'lightning_cast';
    if (progress < 0.14) return 'summon_arms';
    if (progress >= 0.56) return 'lightning_cast';
    const giftCycle = ['talk1', 'talk2', 'summon_arms', 'talk1'];
    return talking ? giftCycle[Math.floor(Math.max(0, t) * 1.1) % giftCycle.length] : 'hover_idle';
  }
  if (!talking && progress >= 1) return 'point_challenge';
  if (progress < 0.09) return 'summon_arms';
  if (progress >= 0.58 && progress < 0.76) return 'lightning_cast';
  if (progress >= 0.76 && progress < 0.90) return 'laugh_evil';
  if (progress >= 0.90) return 'point_challenge';
  const talkCycle = ['talk1', 'talk2', 'smirk', 'talk1', 'point_challenge', 'talk2'];
  return talking ? talkCycle[Math.floor(Math.max(0, t) * 1.05) % talkCycle.length] : 'hover_idle';
}
function getNpcStagePortraitFrame(eventKey, progress, talking, t) {
  const key = String(eventKey || '');
  if (!talking && progress >= 1) return 'point_forward';
  if (key === 'stage1_outro' || key === 'stage2_outro' || key === 'stage3_outro') {
    if (progress < 0.24) return 'cheer';
    if (progress > 0.84) return 'point_forward';
  } else {
    if (progress < 0.14) return 'salute';
    if (progress > 0.84) return 'point_forward';
  }
  return talking ? getNpcTalkingFrame(t) : 'idle';
}
function drawNpcFrame(ctx, frameKey, footX, footY, targetH) {
  const img = assets.npcDanhChotSheet;
  const f = NPC_DANH_CHOT_META.frames[frameKey] || NPC_DANH_CHOT_META.frames.idle;
  if (!img || !img.naturalWidth || !f) return false;
  const scale = targetH / (NPC_DANH_CHOT_META.standH || 360);
  const dw = Math.round(f.w * scale), dh = Math.round(f.h * scale);
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, f.x, f.y, f.w, f.h, Math.round(footX - dw * (f.anchorX ?? 0.5)), Math.round(footY - dh), dw, dh);
  ctx.restore(); return true;
}
function drawTribalWomanFrame(ctx, frameKey, footX, footY, targetH, facing = 1) {
  const img = assets.npcTribalWomanSheet;
  const f = NPC_TRIBAL_WOMAN_META.frames[frameKey] || NPC_TRIBAL_WOMAN_META.frames.idle;
  if (!img || !img.naturalWidth || !f) return false;
  const scale = targetH / (NPC_TRIBAL_WOMAN_META.standH || 360);
  const dw = Math.round(f.w * scale), dh = Math.round(f.h * scale);
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  if (facing === -1) {
    ctx.translate(Math.round(footX), Math.round(footY));
    ctx.scale(-1, 1);
    ctx.drawImage(img, f.x, f.y, f.w, f.h, -Math.round(dw * (f.anchorX ?? 0.5)), -dh, dw, dh);
  } else {
    ctx.drawImage(img, f.x, f.y, f.w, f.h, Math.round(footX - dw * (f.anchorX ?? 0.5)), Math.round(footY - dh), dw, dh);
  }
  ctx.restore(); return true;
}

Object.assign(ATLAS_META, {"35":{"frames":{"ko":{"y":155,"w":229,"anchorX":0.5,"h":76,"x":1497},"talk":{"y":0,"w":144,"anchorX":0.372,"h":231,"x":576},"rps":{"y":9,"w":165,"anchorX":0.378,"h":222,"x":1096},"escape2":{"y":5,"w":195,"anchorX":0.503,"h":226,"x":899},"hurt_walk0":{"y":10,"w":109,"anchorX":0.481,"h":221,"x":1263},"escape1":{"y":0,"w":175,"anchorX":0.489,"h":231,"x":722},"idle_alt":{"y":0,"w":109,"anchorX":0.485,"h":231,"x":465},"walk2":{"y":0,"w":127,"anchorX":0.481,"h":231,"x":240},"walk1":{"y":2,"w":97,"anchorX":0.489,"h":229,"x":141},"walk0":{"y":2,"w":139,"anchorX":0.52,"h":229,"x":0},"walk3":{"y":1,"w":94,"anchorX":0.478,"h":230,"x":369},"hurt_walk1":{"y":14,"w":121,"anchorX":0.447,"h":217,"x":1374}},"standH":230},"33":{"frames":{"ko":{"y":156,"w":231,"anchorX":0.5,"h":78,"x":1460},"talk":{"y":0,"w":140,"anchorX":0.381,"h":234,"x":543},"rps":{"y":13,"w":162,"anchorX":0.379,"h":221,"x":1059},"escape2":{"y":7,"w":189,"anchorX":0.503,"h":227,"x":868},"hurt_walk0":{"y":16,"w":107,"anchorX":0.48,"h":218,"x":1223},"escape1":{"y":0,"w":181,"anchorX":0.493,"h":234,"x":685},"idle_alt":{"y":1,"w":102,"anchorX":0.485,"h":233,"x":439},"walk2":{"y":5,"w":121,"anchorX":0.501,"h":229,"x":230},"walk1":{"y":3,"w":91,"anchorX":0.499,"h":231,"x":137},"walk0":{"y":4,"w":135,"anchorX":0.524,"h":230,"x":0},"walk3":{"y":4,"w":84,"anchorX":0.448,"h":230,"x":353},"hurt_walk1":{"y":21,"w":126,"anchorX":0.432,"h":213,"x":1332}},"standH":230},"31":{"frames":{"ko":{"y":153,"w":231,"anchorX":0.5,"h":78,"x":1480},"talk":{"y":0,"w":139,"anchorX":0.353,"h":231,"x":573},"rps":{"y":5,"w":164,"anchorX":0.355,"h":226,"x":1082},"escape2":{"y":3,"w":188,"anchorX":0.512,"h":228,"x":892},"hurt_walk0":{"y":11,"w":107,"anchorX":0.482,"h":220,"x":1248},"escape1":{"y":0,"w":176,"anchorX":0.484,"h":231,"x":714},"idle_alt":{"y":0,"w":106,"anchorX":0.47,"h":231,"x":465},"walk2":{"y":1,"w":128,"anchorX":0.483,"h":230,"x":242},"walk1":{"y":1,"w":96,"anchorX":0.495,"h":230,"x":144},"walk0":{"y":2,"w":142,"anchorX":0.529,"h":229,"x":0},"walk3":{"y":1,"w":91,"anchorX":0.505,"h":230,"x":372},"hurt_walk1":{"y":14,"w":121,"anchorX":0.468,"h":217,"x":1357}},"standH":230},"45":{"frames":{"ko":{"y":155,"w":224,"anchorX":0.5,"h":77,"x":1466},"talk":{"y":0,"w":141,"anchorX":0.378,"h":232,"x":549},"rps":{"y":10,"w":164,"anchorX":0.367,"h":222,"x":1061},"escape2":{"y":9,"w":193,"anchorX":0.508,"h":223,"x":866},"hurt_walk0":{"y":17,"w":110,"anchorX":0.472,"h":215,"x":1227},"escape1":{"y":0,"w":172,"anchorX":0.496,"h":232,"x":692},"idle_alt":{"y":0,"w":104,"anchorX":0.509,"h":232,"x":443},"walk2":{"y":3,"w":122,"anchorX":0.478,"h":229,"x":229},"walk1":{"y":2,"w":92,"anchorX":0.485,"h":230,"x":135},"walk0":{"y":3,"w":133,"anchorX":0.529,"h":229,"x":0},"walk3":{"y":2,"w":88,"anchorX":0.488,"h":230,"x":353},"hurt_walk1":{"y":20,"w":125,"anchorX":0.441,"h":212,"x":1339}},"standH":230},"44":{"frames":{"ko":{"y":157,"w":227,"anchorX":0.5,"h":74,"x":1452},"talk":{"y":0,"w":142,"anchorX":0.367,"h":231,"x":556},"rps":{"y":11,"w":161,"anchorX":0.364,"h":220,"x":1060},"escape2":{"y":7,"w":187,"anchorX":0.511,"h":224,"x":871},"hurt_walk0":{"y":16,"w":104,"anchorX":0.486,"h":215,"x":1223},"escape1":{"y":0,"w":169,"anchorX":0.477,"h":231,"x":700},"idle_alt":{"y":0,"w":107,"anchorX":0.479,"h":231,"x":447},"walk2":{"y":2,"w":119,"anchorX":0.489,"h":229,"x":235},"walk1":{"y":1,"w":94,"anchorX":0.488,"h":230,"x":139},"walk0":{"y":1,"w":137,"anchorX":0.528,"h":230,"x":0},"walk3":{"y":1,"w":89,"anchorX":0.48,"h":230,"x":356},"hurt_walk1":{"y":17,"w":121,"anchorX":0.448,"h":214,"x":1329}},"standH":230},"34":{"frames":{"ko":{"y":157,"w":227,"anchorX":0.5,"h":74,"x":1487},"talk":{"y":2,"w":145,"anchorX":0.366,"h":229,"x":574},"rps":{"y":9,"w":166,"anchorX":0.362,"h":222,"x":1088},"escape2":{"y":11,"w":188,"anchorX":0.506,"h":220,"x":898},"hurt_walk0":{"y":12,"w":107,"anchorX":0.478,"h":219,"x":1256},"escape1":{"y":1,"w":175,"anchorX":0.506,"h":230,"x":721},"idle_alt":{"y":2,"w":112,"anchorX":0.48,"h":229,"x":460},"walk2":{"y":3,"w":123,"anchorX":0.497,"h":228,"x":240},"walk1":{"y":0,"w":97,"anchorX":0.496,"h":231,"x":141},"walk0":{"y":1,"w":139,"anchorX":0.53,"h":230,"x":0},"walk3":{"y":0,"w":93,"anchorX":0.475,"h":231,"x":365},"hurt_walk1":{"y":16,"w":120,"anchorX":0.455,"h":215,"x":1365}},"standH":230},"32":{"frames":{"ko":{"y":162,"w":223,"anchorX":0.5,"h":71,"x":1452},"talk":{"y":0,"w":141,"anchorX":0.361,"h":233,"x":557},"rps":{"y":11,"w":163,"anchorX":0.358,"h":222,"x":1058},"escape2":{"y":10,"w":186,"anchorX":0.504,"h":223,"x":870},"hurt_walk0":{"y":13,"w":105,"anchorX":0.47,"h":220,"x":1223},"escape1":{"y":0,"w":168,"anchorX":0.478,"h":233,"x":700},"idle_alt":{"y":0,"w":108,"anchorX":0.464,"h":233,"x":447},"walk2":{"y":8,"w":121,"anchorX":0.486,"h":225,"x":235},"walk1":{"y":1,"w":94,"anchorX":0.47,"h":232,"x":139},"walk0":{"y":5,"w":137,"anchorX":0.516,"h":228,"x":0},"walk3":{"y":3,"w":87,"anchorX":0.487,"h":230,"x":358},"hurt_walk1":{"y":19,"w":120,"anchorX":0.441,"h":214,"x":1330}},"standH":230},"43":{"frames":{"ko":{"y":161,"w":226,"anchorX":0.5,"h":72,"x":1460},"talk":{"y":0,"w":142,"anchorX":0.37,"h":233,"x":557},"rps":{"y":9,"w":165,"anchorX":0.362,"h":224,"x":1061},"escape2":{"y":6,"w":184,"anchorX":0.503,"h":227,"x":875},"hurt_walk0":{"y":11,"w":107,"anchorX":0.494,"h":222,"x":1228},"escape1":{"y":1,"w":172,"anchorX":0.483,"h":232,"x":701},"idle_alt":{"y":0,"w":106,"anchorX":0.494,"h":233,"x":449},"walk2":{"y":3,"w":121,"anchorX":0.492,"h":230,"x":236},"walk1":{"y":3,"w":94,"anchorX":0.473,"h":230,"x":140},"walk0":{"y":3,"w":138,"anchorX":0.527,"h":230,"x":0},"walk3":{"y":3,"w":88,"anchorX":0.474,"h":230,"x":359},"hurt_walk1":{"y":15,"w":121,"anchorX":0.462,"h":218,"x":1337}},"standH":230},"21":{"frames":{"walk0":{"x":0,"y":5,"w":118,"h":226,"anchorX":0.504},"walk1":{"x":120,"y":3,"w":107,"h":228,"anchorX":0.533},"walk2":{"x":229,"y":4,"w":122,"h":227,"anchorX":0.5},"walk3":{"x":353,"y":4,"w":109,"h":227,"anchorX":0.514},"idle_alt":{"x":464,"y":1,"w":100,"h":230,"anchorX":0.555},"talk":{"x":566,"y":0,"w":132,"h":231,"anchorX":0.42},"escape1":{"x":700,"y":3,"w":160,"h":228,"anchorX":0.519},"escape2":{"x":862,"y":4,"w":133,"h":227,"anchorX":0.462},"rps":{"x":997,"y":33,"w":112,"h":198,"anchorX":0.397},"hurt_walk0":{"x":1111,"y":53,"w":119,"h":178,"anchorX":0.458},"hurt_walk1":{"x":1232,"y":53,"w":121,"h":178,"anchorX":0.438},"ko":{"x":1355,"y":164,"w":172,"h":67,"anchorX":0.538}},"standH":230},"38":{"frames":{"ko":{"y":153,"w":225,"anchorX":0.5,"h":79,"x":1447},"talk":{"y":0,"w":140,"anchorX":0.363,"h":232,"x":542},"rps":{"y":7,"w":161,"anchorX":0.366,"h":225,"x":1052},"escape2":{"y":6,"w":190,"anchorX":0.507,"h":226,"x":860},"hurt_walk0":{"y":8,"w":106,"anchorX":0.479,"h":224,"x":1215},"escape1":{"y":0,"w":174,"anchorX":0.487,"h":232,"x":684},"idle_alt":{"y":0,"w":103,"anchorX":0.49,"h":232,"x":437},"walk2":{"y":2,"w":115,"anchorX":0.484,"h":230,"x":231},"walk1":{"y":2,"w":94,"anchorX":0.486,"h":230,"x":135},"walk0":{"y":3,"w":133,"anchorX":0.526,"h":229,"x":0},"walk3":{"y":1,"w":87,"anchorX":0.493,"h":231,"x":348},"hurt_walk1":{"y":12,"w":122,"anchorX":0.441,"h":220,"x":1323}},"standH":230},"37":{"frames":{"ko":{"y":157,"w":233,"anchorX":0.5,"h":74,"x":1464},"talk":{"y":0,"w":138,"anchorX":0.359,"h":231,"x":555},"rps":{"y":5,"w":164,"anchorX":0.363,"h":226,"x":1058},"escape2":{"y":8,"w":187,"anchorX":0.516,"h":223,"x":869},"hurt_walk0":{"y":8,"w":110,"anchorX":0.462,"h":223,"x":1224},"escape1":{"y":0,"w":172,"anchorX":0.491,"h":231,"x":695},"idle_alt":{"y":0,"w":99,"anchorX":0.498,"h":231,"x":454},"walk2":{"y":1,"w":124,"anchorX":0.493,"h":230,"x":236},"walk1":{"y":1,"w":95,"anchorX":0.479,"h":230,"x":139},"walk0":{"y":1,"w":137,"anchorX":0.529,"h":230,"x":0},"walk3":{"y":1,"w":90,"anchorX":0.477,"h":230,"x":362},"hurt_walk1":{"y":10,"w":126,"anchorX":0.421,"h":221,"x":1336}},"standH":230},"41":{"frames":{"ko":{"y":166,"w":227,"anchorX":0.5,"h":67,"x":1476},"talk":{"y":0,"w":142,"anchorX":0.373,"h":233,"x":565},"rps":{"y":12,"w":165,"anchorX":0.379,"h":221,"x":1081},"escape2":{"y":10,"w":193,"anchorX":0.509,"h":223,"x":886},"hurt_walk0":{"y":14,"w":106,"anchorX":0.481,"h":219,"x":1248},"escape1":{"y":0,"w":175,"anchorX":0.495,"h":233,"x":709},"idle_alt":{"y":0,"w":109,"anchorX":0.487,"h":233,"x":454},"walk2":{"y":5,"w":121,"anchorX":0.49,"h":228,"x":240},"walk1":{"y":3,"w":97,"anchorX":0.494,"h":230,"x":141},"walk0":{"y":4,"w":139,"anchorX":0.521,"h":229,"x":0},"walk3":{"y":3,"w":89,"anchorX":0.47,"h":230,"x":363},"hurt_walk1":{"y":17,"w":118,"anchorX":0.458,"h":216,"x":1356}},"standH":230},"42":{"frames":{"ko":{"y":160,"w":229,"anchorX":0.5,"h":72,"x":1462},"talk":{"y":0,"w":140,"anchorX":0.367,"h":232,"x":553},"rps":{"y":11,"w":163,"anchorX":0.36,"h":221,"x":1064},"escape2":{"y":7,"w":192,"anchorX":0.507,"h":225,"x":870},"hurt_walk0":{"y":15,"w":108,"anchorX":0.491,"h":217,"x":1229},"escape1":{"y":0,"w":173,"anchorX":0.484,"h":232,"x":695},"idle_alt":{"y":0,"w":105,"anchorX":0.48,"h":232,"x":446},"walk2":{"y":5,"w":122,"anchorX":0.491,"h":227,"x":231},"walk1":{"y":2,"w":93,"anchorX":0.485,"h":230,"x":136},"walk0":{"y":3,"w":134,"anchorX":0.536,"h":229,"x":0},"walk3":{"y":2,"w":89,"anchorX":0.49,"h":230,"x":355},"hurt_walk1":{"y":17,"w":121,"anchorX":0.458,"h":215,"x":1339}},"standH":230},"24":{"frames":{"walk0":{"x":0,"y":0,"w":112,"h":231,"anchorX":0.554},"walk1":{"x":114,"y":0,"w":100,"h":231,"anchorX":0.555},"walk2":{"x":216,"y":0,"w":108,"h":231,"anchorX":0.532},"walk3":{"x":326,"y":0,"w":95,"h":231,"anchorX":0.558},"idle_alt":{"x":423,"y":1,"w":104,"h":230,"anchorX":0.519},"talk":{"x":529,"y":0,"w":140,"h":231,"anchorX":0.386},"escape1":{"x":671,"y":3,"w":161,"h":228,"anchorX":0.528},"escape2":{"x":834,"y":27,"w":125,"h":204,"anchorX":0.436},"rps":{"x":961,"y":15,"w":166,"h":216,"anchorX":0.358},"hurt_walk0":{"x":1129,"y":35,"w":126,"h":196,"anchorX":0.425},"hurt_walk1":{"x":1257,"y":37,"w":126,"h":194,"anchorX":0.417},"ko":{"x":1385,"y":158,"w":225,"h":73,"anchorX":0.531}},"standH":230},"22":{"frames":{"walk0":{"x":0,"y":5,"w":121,"h":225,"anchorX":0.508},"walk1":{"x":123,"y":5,"w":122,"h":225,"anchorX":0.5},"walk2":{"x":247,"y":5,"w":124,"h":225,"anchorX":0.508},"walk3":{"x":373,"y":5,"w":124,"h":225,"anchorX":0.5},"idle_alt":{"x":499,"y":0,"w":96,"h":230,"anchorX":0.552},"talk":{"x":597,"y":0,"w":129,"h":230,"anchorX":0.419},"escape1":{"x":728,"y":2,"w":146,"h":228,"anchorX":0.514},"escape2":{"x":876,"y":7,"w":138,"h":223,"anchorX":0.467},"rps":{"x":1016,"y":23,"w":109,"h":207,"anchorX":0.39},"hurt_walk0":{"x":1127,"y":40,"w":109,"h":190,"anchorX":0.482},"hurt_walk1":{"x":1238,"y":44,"w":114,"h":186,"anchorX":0.32},"ko":{"x":1354,"y":167,"w":187,"h":63,"anchorX":0.532}},"standH":230},"20":{"frames":{"walk0":{"x":0,"y":0,"w":111,"h":230,"anchorX":0.509},"walk1":{"x":113,"y":0,"w":104,"h":230,"anchorX":0.534},"walk2":{"x":219,"y":0,"w":122,"h":230,"anchorX":0.525},"walk3":{"x":343,"y":0,"w":108,"h":230,"anchorX":0.542},"idle_alt":{"x":453,"y":0,"w":93,"h":230,"anchorX":0.538},"talk":{"x":548,"y":0,"w":126,"h":230,"anchorX":0.413},"escape1":{"x":676,"y":0,"w":158,"h":230,"anchorX":0.535},"escape2":{"x":836,"y":1,"w":144,"h":229,"anchorX":0.528},"rps":{"x":982,"y":14,"w":105,"h":216,"anchorX":0.4},"hurt_walk0":{"x":1089,"y":41,"w":123,"h":189,"anchorX":0.419},"hurt_walk1":{"x":1214,"y":48,"w":124,"h":182,"anchorX":0.444},"ko":{"x":1340,"y":166,"w":194,"h":64,"anchorX":0.546}},"standH":230},"40":{"frames":{"ko":{"y":158,"w":223,"anchorX":0.5,"h":74,"x":1444},"talk":{"y":1,"w":139,"anchorX":0.357,"h":231,"x":551},"rps":{"y":10,"w":158,"anchorX":0.362,"h":222,"x":1053},"escape2":{"y":7,"w":187,"anchorX":0.518,"h":225,"x":864},"hurt_walk0":{"y":12,"w":108,"anchorX":0.495,"h":220,"x":1213},"escape1":{"y":0,"w":170,"anchorX":0.479,"h":232,"x":692},"idle_alt":{"y":0,"w":103,"anchorX":0.485,"h":232,"x":446},"walk2":{"y":3,"w":122,"anchorX":0.481,"h":229,"x":233},"walk1":{"y":1,"w":92,"anchorX":0.489,"h":231,"x":139},"walk0":{"y":3,"w":137,"anchorX":0.508,"h":229,"x":0},"walk3":{"y":2,"w":87,"anchorX":0.46,"h":230,"x":357},"hurt_walk1":{"y":15,"w":119,"anchorX":0.433,"h":217,"x":1323}},"standH":230},"25":{"frames":{"walk0":{"x":0,"y":2,"w":110,"h":228,"anchorX":0.541},"walk1":{"x":112,"y":2,"w":108,"h":228,"anchorX":0.532},"walk2":{"x":222,"y":2,"w":118,"h":228,"anchorX":0.525},"walk3":{"x":342,"y":2,"w":109,"h":228,"anchorX":0.541},"idle_alt":{"x":453,"y":0,"w":87,"h":230,"anchorX":0.552},"talk":{"x":542,"y":0,"w":121,"h":230,"anchorX":0.401},"escape1":{"x":665,"y":5,"w":149,"h":225,"anchorX":0.523},"escape2":{"x":816,"y":32,"w":108,"h":198,"anchorX":0.463},"rps":{"x":926,"y":22,"w":119,"h":208,"anchorX":0.353},"hurt_walk0":{"x":1047,"y":42,"w":119,"h":188,"anchorX":0.408},"hurt_walk1":{"x":1168,"y":42,"w":115,"h":188,"anchorX":0.413},"ko":{"x":1285,"y":161,"w":206,"h":69,"anchorX":0.532}},"standH":230},"23":{"frames":{"walk0":{"x":0,"y":0,"w":121,"h":230,"anchorX":0.545},"walk1":{"x":123,"y":0,"w":115,"h":230,"anchorX":0.596},"walk2":{"x":240,"y":0,"w":135,"h":230,"anchorX":0.526},"walk3":{"x":377,"y":0,"w":125,"h":230,"anchorX":0.552},"idle_alt":{"x":504,"y":0,"w":96,"h":230,"anchorX":0.516},"talk":{"x":602,"y":1,"w":128,"h":229,"anchorX":0.625},"escape1":{"x":732,"y":0,"w":167,"h":230,"anchorX":0.527},"escape2":{"x":901,"y":7,"w":107,"h":223,"anchorX":0.411},"rps":{"x":1010,"y":17,"w":151,"h":213,"anchorX":0.374},"hurt_walk0":{"x":1163,"y":39,"w":114,"h":191,"anchorX":0.478},"hurt_walk1":{"x":1279,"y":39,"w":114,"h":191,"anchorX":0.491},"ko":{"x":1395,"y":158,"w":215,"h":72,"anchorX":0.507}},"standH":230},"30":{"frames":{"ko":{"y":160,"w":229,"anchorX":0.5,"h":71,"x":1492},"talk":{"y":1,"w":145,"anchorX":0.342,"h":230,"x":569},"rps":{"y":8,"w":164,"anchorX":0.357,"h":223,"x":1088},"escape2":{"y":9,"w":191,"anchorX":0.514,"h":222,"x":895},"hurt_walk0":{"y":13,"w":110,"anchorX":0.476,"h":218,"x":1254},"escape1":{"y":1,"w":177,"anchorX":0.485,"h":230,"x":716},"idle_alt":{"y":1,"w":107,"anchorX":0.467,"h":230,"x":460},"walk2":{"y":2,"w":125,"anchorX":0.483,"h":229,"x":239},"walk1":{"y":0,"w":96,"anchorX":0.498,"h":231,"x":141},"walk0":{"y":2,"w":139,"anchorX":0.502,"h":229,"x":0},"walk3":{"y":0,"w":92,"anchorX":0.505,"h":231,"x":366},"hurt_walk1":{"y":17,"w":124,"anchorX":0.44,"h":214,"x":1366}},"standH":230},"36":{"frames":{"ko":{"y":158,"w":230,"anchorX":0.5,"h":74,"x":1502},"talk":{"y":0,"w":143,"anchorX":0.383,"h":232,"x":583},"rps":{"y":10,"w":169,"anchorX":0.369,"h":222,"x":1101},"escape2":{"y":8,"w":194,"anchorX":0.512,"h":224,"x":905},"hurt_walk0":{"y":13,"w":108,"anchorX":0.487,"h":219,"x":1272},"escape1":{"y":0,"w":175,"anchorX":0.483,"h":232,"x":728},"idle_alt":{"y":0,"w":112,"anchorX":0.489,"h":232,"x":469},"walk2":{"y":4,"w":126,"anchorX":0.479,"h":228,"x":247},"walk1":{"y":0,"w":99,"anchorX":0.5,"h":232,"x":146},"walk0":{"y":2,"w":144,"anchorX":0.533,"h":230,"x":0},"walk3":{"y":4,"w":92,"anchorX":0.456,"h":228,"x":375},"hurt_walk1":{"y":19,"w":118,"anchorX":0.465,"h":213,"x":1382}},"standH":230},"39":{"frames":{"ko":{"y":157,"w":226,"anchorX":0.5,"h":74,"x":1468},"talk":{"y":0,"w":142,"anchorX":0.369,"h":231,"x":566},"rps":{"y":11,"w":161,"anchorX":0.378,"h":220,"x":1079},"escape2":{"y":6,"w":192,"anchorX":0.509,"h":225,"x":885},"hurt_walk0":{"y":8,"w":106,"anchorX":0.487,"h":223,"x":1242},"escape1":{"y":0,"w":173,"anchorX":0.487,"h":231,"x":710},"idle_alt":{"y":0,"w":107,"anchorX":0.499,"h":231,"x":457},"walk2":{"y":3,"w":124,"anchorX":0.489,"h":228,"x":240},"walk1":{"y":1,"w":95,"anchorX":0.482,"h":230,"x":143},"walk0":{"y":2,"w":141,"anchorX":0.518,"h":229,"x":0},"walk3":{"y":1,"w":89,"anchorX":0.481,"h":230,"x":366},"hurt_walk1":{"y":11,"w":116,"anchorX":0.461,"h":220,"x":1350}},"standH":230}});

Object.assign(ATLAS_META, {"21":{"frames":{"ko":{"y":164,"w":172,"anchorX":0.538,"h":67,"x":1330},"talk":{"y":0,"w":132,"anchorX":0.42,"h":231,"x":541},"rps":{"y":33,"w":112,"anchorX":0.397,"h":198,"x":972},"escape2":{"y":4,"w":133,"anchorX":0.462,"h":227,"x":837},"hurt_walk0":{"y":53,"w":119,"anchorX":0.458,"h":178,"x":1086},"escape1":{"y":3,"w":160,"anchorX":0.519,"h":228,"x":675},"idle_alt":{"y":1,"w":100,"anchorX":0.555,"h":230,"x":439},"walk2":{"y":8,"w":113,"anchorX":0.5,"h":223,"x":222},"walk1":{"y":1,"w":100,"anchorX":0.555,"h":230,"x":120},"walk0":{"y":5,"w":118,"anchorX":0.504,"h":226,"x":0},"walk3":{"y":1,"w":100,"anchorX":0.555,"h":230,"x":337},"hurt_walk1":{"y":53,"w":121,"anchorX":0.438,"h":178,"x":1207}},"standH":230},"20":{"frames":{"ko":{"y":166,"w":194,"anchorX":0.546,"h":64,"x":1299},"talk":{"y":0,"w":126,"anchorX":0.413,"h":230,"x":507},"rps":{"y":14,"w":105,"anchorX":0.4,"h":216,"x":941},"escape2":{"y":1,"w":144,"anchorX":0.528,"h":229,"x":795},"hurt_walk0":{"y":41,"w":123,"anchorX":0.419,"h":189,"x":1048},"escape1":{"y":0,"w":158,"anchorX":0.535,"h":230,"x":635},"idle_alt":{"y":0,"w":93,"anchorX":0.538,"h":230,"x":412},"walk2":{"y":3,"w":107,"anchorX":0.525,"h":227,"x":208},"walk1":{"y":0,"w":93,"anchorX":0.538,"h":230,"x":113},"walk0":{"y":0,"w":111,"anchorX":0.509,"h":230,"x":0},"walk3":{"y":0,"w":93,"anchorX":0.538,"h":230,"x":317},"hurt_walk1":{"y":48,"w":124,"anchorX":0.444,"h":182,"x":1173}},"standH":230},"22":{"frames":{"ko":{"y":167,"w":187,"anchorX":0.532,"h":63,"x":1292},"talk":{"y":0,"w":129,"anchorX":0.419,"h":230,"x":535},"rps":{"y":23,"w":109,"anchorX":0.39,"h":207,"x":954},"escape2":{"y":7,"w":138,"anchorX":0.467,"h":223,"x":814},"hurt_walk0":{"y":40,"w":109,"anchorX":0.482,"h":190,"x":1065},"escape1":{"y":2,"w":146,"anchorX":0.514,"h":228,"x":666},"idle_alt":{"y":0,"w":96,"anchorX":0.552,"h":230,"x":437},"walk2":{"y":8,"w":116,"anchorX":0.508,"h":222,"x":221},"walk1":{"y":0,"w":96,"anchorX":0.552,"h":230,"x":123},"walk0":{"y":5,"w":121,"anchorX":0.508,"h":225,"x":0},"walk3":{"y":0,"w":96,"anchorX":0.552,"h":230,"x":339},"hurt_walk1":{"y":44,"w":114,"anchorX":0.32,"h":186,"x":1176}},"standH":230},"23":{"frames":{"ko":{"y":158,"w":215,"anchorX":0.507,"h":72,"x":1328},"talk":{"y":1,"w":128,"anchorX":0.625,"h":229,"x":535},"rps":{"y":17,"w":151,"anchorX":0.374,"h":213,"x":943},"escape2":{"y":7,"w":107,"anchorX":0.411,"h":223,"x":834},"hurt_walk0":{"y":39,"w":114,"anchorX":0.478,"h":191,"x":1096},"escape1":{"y":0,"w":167,"anchorX":0.527,"h":230,"x":665},"idle_alt":{"y":0,"w":96,"anchorX":0.516,"h":230,"x":437},"walk2":{"y":3,"w":116,"anchorX":0.526,"h":227,"x":221},"walk1":{"y":0,"w":96,"anchorX":0.516,"h":230,"x":123},"walk0":{"y":0,"w":121,"anchorX":0.545,"h":230,"x":0},"walk3":{"y":0,"w":96,"anchorX":0.516,"h":230,"x":339},"hurt_walk1":{"y":39,"w":114,"anchorX":0.491,"h":191,"x":1212}},"standH":230},"24":{"frames":{"ko":{"y":158,"w":225,"anchorX":0.531,"h":73,"x":1398},"talk":{"y":0,"w":140,"anchorX":0.386,"h":231,"x":542},"rps":{"y":15,"w":166,"anchorX":0.358,"h":216,"x":974},"escape2":{"y":27,"w":125,"anchorX":0.436,"h":204,"x":847},"hurt_walk0":{"y":35,"w":126,"anchorX":0.425,"h":196,"x":1142},"escape1":{"y":3,"w":161,"anchorX":0.528,"h":228,"x":684},"idle_alt":{"y":1,"w":104,"anchorX":0.519,"h":230,"x":436},"walk2":{"y":5,"w":108,"anchorX":0.532,"h":226,"x":220},"walk1":{"y":1,"w":104,"anchorX":0.519,"h":230,"x":114},"walk0":{"y":0,"w":112,"anchorX":0.554,"h":231,"x":0},"walk3":{"y":1,"w":104,"anchorX":0.519,"h":230,"x":330},"hurt_walk1":{"y":37,"w":126,"anchorX":0.417,"h":194,"x":1270}},"standH":230},"25":{"frames":{"ko":{"y":161,"w":206,"anchorX":0.532,"h":69,"x":1230},"talk":{"y":0,"w":121,"anchorX":0.401,"h":230,"x":487},"rps":{"y":22,"w":119,"anchorX":0.353,"h":208,"x":871},"escape2":{"y":32,"w":108,"anchorX":0.463,"h":198,"x":761},"hurt_walk0":{"y":42,"w":119,"anchorX":0.408,"h":188,"x":992},"escape1":{"y":5,"w":149,"anchorX":0.523,"h":225,"x":610},"idle_alt":{"y":0,"w":87,"anchorX":0.552,"h":230,"x":398},"walk2":{"y":5,"w":106,"anchorX":0.525,"h":225,"x":201},"walk1":{"y":0,"w":87,"anchorX":0.552,"h":230,"x":112},"walk0":{"y":2,"w":110,"anchorX":0.541,"h":228,"x":0},"walk3":{"y":0,"w":87,"anchorX":0.552,"h":230,"x":309},"hurt_walk1":{"y":42,"w":115,"anchorX":0.413,"h":188,"x":1113}},"standH":230}});

const assets = {
  menuBg: null,
  introBlackHoleSheet: null,
  introBlackHole4f: null,
  stageSelectMap: null,
  mapSteamToken: null,
  stageBg: null,
  stage1HealFxSheet: null,
  stage1ShieldFxSheet: null,
  itemHealthPotion: null,
  itemTranslationBread: null,
  itemWhiteSilhouettes: {},
  stage2Bg: null,
  stage2VillageGateBg: null,
  stage2Boat: null,
  stage2Cauldron: null,
  stage2CauldronPot: null,
  stage2LogsStatic: null,
  stage2FireSheet: null,
  stage2VeggiesSheet: null,
  stage2HoodedSheet: null,
  stage2R1CauldronSheet: null,
  stage2MerlionHuman: null,
  stage2PisaHuman: null,
  stage2HanoiMetro: null,
  stage2HanoiHuman: null,
  stage2Captives: {},
  rfmAtlases: {},
  stage3Landmarks: [null, null, null],
  stage3ChiefBg: null,
  stage3ShamanBg: null,
  stage3ThayMySheet: null,
  stage3ThayMyIdle: null,
  stage3ThayMyCast: null,
  stage4ShamanAtlas: null,
  stage4ShamanPortrait: null,
  stage4Crate: null,
  npcJungleBg: null,
  npcJeepParked: null,
  npcJeepDriving: null,
  npcDanhChotSheet: null,
  npcGiangADungPortrait: null,
  npcGiangLeuNhiPortrait: null,
  npcGiangLeuNhiSheet: null,
  npcTribalWomanPortrait: null,
  npcTribalWomanSheet: null,
  carrySheets: {}, // Bespoke 4-frame heavy-crate-carrying sprite sheets for ALL 40 TLDs (R1/R2/R3/R4)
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
  loadImagePersistent('./assets/stage_select_island_map.jpg?v=91', (img) => { assets.stageSelectMap = img; });
  loadImagePersistent('./assets/map_jeep_token.png?v=127', (img) => { assets.mapSteamToken = img; });
  loadImagePersistent('./assets/stage_island_bg.jpg?v=50', (img) => { assets.stageBg = img; });
  loadImagePersistent('./assets/stage1_heal_fx_sheet.png?v=83', (img) => { assets.stage1HealFxSheet = img; });
  loadImagePersistent('./assets/stage1_shield_fx_sheet.png?v=104', (img) => { assets.stage1ShieldFxSheet = img; });
  loadImagePersistent('./assets/item_battery_potion.png?v=124', (img) => { assets.itemHealthPotion = img; });
  loadImagePersistent('./assets/item_translation_bread.png?v=106', (img) => { assets.itemTranslationBread = img; });
  loadImagePersistent('./assets/stage2_village_bg.jpg?v=54', (img) => { assets.stage2Bg = img; });
  loadImagePersistent('./assets/stage2_village_gate_bg.jpg?v=131', (img) => { assets.stage2VillageGateBg = img; });
  loadImagePersistent('./assets/stage2_cauldron_pot.png?v=57', (img) => { assets.stage2CauldronPot = img; });
  loadImagePersistent('./assets/stage2_logs_static.png?v=59', (img) => { assets.stage2LogsStatic = img; });
  loadImagePersistent('./assets/stage2_flames_only_sheet.png?v=59', (img) => { assets.stage2FireSheet = img; });
  loadImagePersistent('./assets/stage2_hooded_sit_sheet.png?v=120', (img) => { assets.stage2HoodedSheet = img; });
  loadImagePersistent('./assets/stage2_r1_cauldron_sheet.png?v=137', (img) => { assets.stage2R1CauldronSheet = img; });
  loadImagePersistent('./assets/stage2_merlion_human.jpg?v=63', (img) => { assets.stage2MerlionHuman = img; });
  loadImagePersistent('./assets/stage2_pisa_human.jpg?v=65', (img) => { assets.stage2PisaHuman = img; });
  loadImagePersistent('./assets/stage2_hanoi_metro.jpg?v=66', (img) => { assets.stage2HanoiMetro = img; });
  loadImagePersistent('./assets/stage2_hanoi_human.jpg?v=66', (img) => { assets.stage2HanoiHuman = img; });
  loadImagePersistent('./assets/stage2_boat.png?v=24', (img) => { assets.stage2Boat = img; });
  loadImagePersistent('./assets/stage3_fountain.jpg?v=37', (img) => { assets.stage3Landmarks[0] = img; });
  loadImagePersistent('./assets/stage3_merlion.jpg?v=37', (img) => { assets.stage3Landmarks[1] = img; });
  loadImagePersistent('./assets/stage3_pisa.jpg?v=37', (img) => { assets.stage3Landmarks[2] = img; });
  loadImagePersistent('./assets/stage3_chief_house_bg.jpg?v=91', (img) => { assets.stage3ChiefBg = img; });
  loadImagePersistent('./assets/stage3_shaman_bg.jpg?v=73', (img) => { assets.stage3ShamanBg = img; });
  loadImagePersistent('./assets/stage3_thay_my_sheet.png?v=71', (img) => { assets.stage3ThayMySheet = img; });
  loadImagePersistent('./assets/stage3_thay_my_idle.png?v=69', (img) => { assets.stage3ThayMyIdle = img; });
  loadImagePersistent('./assets/stage3_thay_my_cast.png?v=69', (img) => { assets.stage3ThayMyCast = img; });
  loadImagePersistent('./assets/stage4_shaman_atlas.png?v=139', (img) => { assets.stage4ShamanAtlas = img; });
  loadImagePersistent('./assets/stage4_shaman_portrait.png?v=139', (img) => { assets.stage4ShamanPortrait = img; });
  loadImagePersistent('./assets/stage4_memory_crate.png?v=94', (img) => { assets.stage4Crate = img; });
  loadImagePersistent('./assets/npc_jungle_road_bg.jpg?v=102', (img) => { assets.npcJungleBg = img; });
  loadImagePersistent('./assets/npc_jeep_parked.png?v=127', (img) => { assets.npcJeepParked = img; });
  loadImagePersistent('./assets/npc_jeep_driving.png?v=127', (img) => { assets.npcJeepDriving = img; });
  loadImagePersistent('./assets/npc_danh_chot_sheet.png?v=131', (img) => { assets.npcDanhChotSheet = img; });
  loadImagePersistent('./assets/npc_giang_a_dung_portrait.png?v=126', (img) => { assets.npcGiangADungPortrait = img; });
  loadImagePersistent('./assets/npc_giang_leu_nhi_portrait.png?v=142', (img) => { assets.npcGiangLeuNhiPortrait = img; });
  loadImagePersistent('./assets/npc_giang_leu_nhi_sheet.png?v=142', (img) => { assets.npcGiangLeuNhiSheet = img; });
  loadImagePersistent('./assets/npc_tribal_woman_portrait.png?v=131', (img) => { assets.npcTribalWomanPortrait = img; });
  loadImagePersistent('./assets/npc_tribal_woman_sheet.png?v=132', (img) => { assets.npcTribalWomanSheet = img; });
  for (const slug of ['thang', 'hung', 'long']) {
    loadImagePersistent(`./assets/stage2_${slug}_atlas.png?v=137`, (img) => { assets.rfmAtlases[slug] = img; });
  }
  for (const slug of ['thang', 'hung', 'long', 'r2_bao_dat', 'r3_khiem', 'r3_thuan', 'r3_duc_danh', 'r4_luan', 'r4_nghi']) {
    assets.stage2Captives[slug] = { tied: null, free: null };
    loadImagePersistent(`./assets/stage2_${slug}_tied.png?v=114`, (img) => {
      assets.stage2Captives[slug].tied = img;
    });
    const freeVer = (slug === 'thang' || slug === 'hung' || slug === 'long') ? '137' : '120';
    loadImagePersistent(`./assets/stage2_${slug}_free.png?v=${freeVer}`, (img) => {
      assets.stage2Captives[slug].free = img;
    });
  }
  for (const r of ROSTER) {
    loadImagePersistent(`./assets/anims/${r.slug}_atlas.png?v=119`, (img) => {
      assets.atlases[r.id] = img;
    });
    loadImagePersistent(`./assets/anims/${r.slug}_carry_sheet.png?v=120`, (img) => {
      assets.carrySheets[r.id] = img;
    });
  }
  for (const r of ROSTER_R2) {
    loadImagePersistent(r.atlasSrc, (img) => { assets.atlases[r.id] = img; });
    loadImagePersistent(`./assets/r2/anims/${r.slug}_carry_sheet.png?v=114`, (img) => { assets.carrySheets[r.id] = img; });
  }
  for (const r of ROSTER_R3) {
    loadImagePersistent(r.atlasSrc, (img) => { assets.atlases[r.id] = img; });
    loadImagePersistent(`./assets/r3/anims/${r.slug}_carry_sheet.png?v=114`, (img) => { assets.carrySheets[r.id] = img; });
  }
  for (const r of ROSTER_R4) {
    loadImagePersistent(r.atlasSrc, (img) => { assets.atlases[r.id] = img; });
    loadImagePersistent(`./assets/r4/anims/${r.slug}_carry_sheet.png?v=114`, (img) => { assets.carrySheets[r.id] = img; });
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

  if (state.screen === 'chapters' && state.orion.finale.active) {
    drawOrionGrandFinale(fxCtx, dt);
  }
}

// ============================================================================
// NPC DANH CHỘT — JUMANJI JEEP INTRO CUTSCENE & VIETNAMESE NEURAL TTS
// ============================================================================
const npcIntroCanvas = document.getElementById('npc-intro-canvas');
const npcIntroCtx = npcIntroCanvas ? npcIntroCanvas.getContext('2d') : null;

const NPC_INTRO_SPEECH =
  'Chào mừng các bạn đến với thế giới Jumanji - hoang đảo bí ẩn. Tất cả chúng ta sẽ bước vào hành trình phiêu lưu qua ba chặng kỳ bí, nơi kiến thức, sự ăn ý và tinh thần đồng đội là chìa khoá để giải cứu những người đồng đội của chúng ta. Và tôi là Giàng A Dũng - người đồng hành với các bạn vượt qua các thử thách lần này.\nCác bạn hãy sát cánh cùng tôi nhé.';

const NPC_EVENT_SCRIPTS = {
  stage1_intro: {
    speaker: '🧭 GIÀNG A DŨNG • BỜ BIỂN SẤM SÉT',
    portraitTag: 'GIÀNG A DŨNG',
    speakerType: 'dung',
    nextPrompt: '✦ NHẤN MÀN HÌNH ĐỂ GẶP THẦN ĐẢO ▶ ✦',
    text: 'Ồ! Hoá ra các anh Team Leader của chúng ta đang tụ tập hết ở đây rồi! Nhưng muốn tiếp tục hành trình rời khỏi hoang đảo, chúng ta phải mở được cánh cổng rừng ở phía xa kia. Nhưng đừng tưởng đi qua là xong! Không dễ thế đâu — cánh cổng rừng phía trước đang bị khoá chặt và phong ấn bởi vị thần quyền năng nhất cái đảo này: Thần đảo Giàng Lếu Nhi!',
    runIn: false,
  },
  stage1_goddess: {
    speaker: '⚡ THẦN ĐẢO GIÀNG LẾU NHI • BỜ BIỂN SẤM SÉT',
    portraitTag: 'GIÀNG LẾU NHI',
    speakerType: 'goddess',
    nextPrompt: '✦ NHẤN MÀN HÌNH ĐỂ MỞ CỔNG NGAY THÔI ▶ ✦',
    text: 'Kẻ nào dám gọi tên ta? Muốn bước qua cánh cổng phong ấn của Bờ Biển Sấm Sét, các ngươi phải chứng minh bản lĩnh qua 9 câu hỏi ẩn chứa bí mật về siêu phẩm sắp tới! Mỗi Team Leader đang nắm giữ 10 máu. Nhiệm vụ của các bạn PS là giơ tay thật nhanh và hô vang tên Team Leader để giành quyền trả lời. Trả lời đúng: Sấm sét giáng xuống toàn đảo, chỉ duy nhất Team Leader trả lời đúng là có khiên bảo vệ bình an vô sự, còn những người trả lời sai thì ta không đảm bảo sự an toàn đâu nhé. Hahaha! Các bạn PS đã sẵn sàng giải cứu Team Leader chưa? Mở cổng ngay thôi!',
    runIn: false,
  },
  stage1_goddess_outro1: {
    speaker: '⚡ THẦN ĐẢO GIÀNG LẾU NHI • KHEN THƯỞNG STAGE 1',
    portraitTag: 'GIÀNG LẾU NHI',
    speakerType: 'goddess',
    nextPrompt: '✦ NHẤN MÀN HÌNH ĐỂ NHẬN PHỤC HỒI THỂ LỰC ▶ ✦',
    text: 'Khá lắm, các ngươi đã vượt qua thử thách của ta. Các ngươi đã chứng minh là mình xứng đáng để đi tiếp trong hành trình này. Để khen thưởng cho các ngươi, ta sẽ phục hồi thể lực cho các ngươi!',
    runIn: false,
  },
  stage1_goddess_outro2: {
    speaker: '⚡ THẦN ĐẢO GIÀNG LẾU NHI • TRAO VŨ KHÍ THẦN BÍ',
    portraitTag: 'GIÀNG LẾU NHI',
    speakerType: 'goddess',
    nextPrompt: '✦ NHẤN MÀN HÌNH ĐỂ NHẬN VŨ KHÍ ▶ ✦',
    text: 'Và hơn thế nữa, ta cũng sẽ trao cho các ngươi một món vũ khí vô cùng mạnh mẽ để đồng hành cùng các ngươi trong thử thách sắp tới!',
    runIn: false,
  },
  stage1_outro: {
    speaker: '🧭 GIÀNG A DŨNG • HOÀN THÀNH STAGE 1',
    portraitTag: 'GIÀNG A DŨNG',
    speakerType: 'dung',
    nextPrompt: '✦ NHẤN MÀN HÌNH ĐỂ TIẾN ĐẾN LÀNG ĐỊA NGỤC ▶ ✦',
    text: 'Wowww! Chúng ta đã hoàn thành thử thách 1, giải cứu được các anh Team Leader và nhận được Bình Năng Lượng Pin quý báu. Giờ hãy chạy thật nhanh đến thử thách số 2: Làng Địa Ngục để giải cứu các anh RFM tuyệt vời của chúng ta. Đây sẽ là thử thách rất nguy hiểm vì các anh RFM của chúng ta đang bị thổ dân trên đảo bắt giữ vì bất đồng ngôn ngữ. Tôi sẽ cử Hải Nhi Fox đồng hành cùng các bạn!',
    runIn: true,
  },
  stage2_outro: {
    speaker: '🧭 GIÀNG A DŨNG • HOÀN THÀNH STAGE 2',
    portraitTag: 'GIÀNG A DŨNG',
    speakerType: 'dung',
    nextPrompt: '✦ NHẤN MÀN HÌNH ĐỂ ĐẾN NHÀ TÙ TRƯỞNG ▶ ✦',
    text: 'Tuyệt vời! Tất cả chúng ta đã đoàn tụ với nhau và giành được vật phẩm Bánh Mì Chuyển Ngữ. Nhưng có vẻ chưa thật sự hoàn hảo vì chúng ta vẫn chưa biết làm sao để thoát khỏi hoang đảo. Hãy cùng đến Nhà Tù Trưởng để tìm sự trợ giúp. Hy vọng ông ấy sẽ giúp được chúng ta!',
    runIn: true,
  },
  stage3_outro: {
    speaker: '🧭 GIÀNG A DŨNG • KẾT THÚC STAGE 3',
    portraitTag: 'GIÀNG A DŨNG',
    speakerType: 'dung',
    nextPrompt: '✦ NHẤN MÀN HÌNH ĐỂ LÊN ĐÀN TẾ ĐỈNH NÚI ▶ ✦',
    text: 'Tuyệt vời ! Chúng ta đã có được tất cả các mảnh kí ức của thầy mo Kiên ở đây rồi. Nhưng câu thần chú ở đâu thế nhỉ ? Cùng nhau lên đàn tế để xem thầy mo làm gì nào !',
    runIn: true,
  },
};

const ITEM_REWARD_CONFIGS = {
  health_potion: {
    eyebrow: '★ PHẦN THƯỞNG HOÀN THÀNH STAGE 1 ★',
    title: 'BÌNH NĂNG LƯỢNG PIN',
    sub: '',
    glowRgba: 'rgba(44, 246, 255, ',
    rayRgba: 'rgba(255, 226, 106, ',
    sparkColors: ['#2cf6ff', '#5cff9a', '#ffe26a', '#ffffff'],
    getImg: () => assets.itemHealthPotion,
  },
  translation_bread: {
    eyebrow: '★ PHẦN THƯỞNG HOÀN THÀNH STAGE 2 ★',
    title: 'BÁNH MÌ CHUYỂN NGỮ',
    sub: '',
    glowRgba: 'rgba(44, 246, 255, ',
    rayRgba: 'rgba(255, 226, 106, ',
    sparkColors: ['#2cf6ff', '#ffe26a', '#ffffff', '#5cff9a'],
    getImg: () => assets.itemTranslationBread,
  },
  memory_crate: {
    eyebrow: '★ PHẦN THƯỞNG HOÀN THÀNH STAGE 3 ★',
    title: '3 HÒM KÍ ỨC',
    sub: '',
    glowRgba: 'rgba(255, 200, 74, ',
    rayRgba: 'rgba(110, 244, 255, ',
    sparkColors: ['#ffe26a', '#ff9d2e', '#6ef4ff', '#ff8ea6', '#ffffff'],
    getImg: () => assets.stage4Crate,
    drawCustom: (ctx, cx, cy, drawSize, drawSilhouette, t, phase) => {
      drawThreeMemoryCratesReward(ctx, cx, cy, drawSize, drawSilhouette, t, phase);
    },
  },
  four_light_orbs: {
    eyebrow: '★ PHẦN THƯỞNG HOÀN THÀNH STAGE 1 ★',
    title: '4 ĐỐM SÁNG RỰC RỠ',
    sub: '',
    glowRgba: 'rgba(255, 232, 130, ',
    rayRgba: 'rgba(110, 244, 255, ',
    sparkColors: ['#fff6b8', '#ffe26a', '#5ef4ff', '#e882ff', '#5cff9a', '#ffffff'],
    getImg: () => null,
    drawCustom: (ctx, cx, cy, drawSize, drawSilhouette, t, phase) => {
      drawFourLightOrbsReward(ctx, cx, cy, drawSize, drawSilhouette, t, phase);
    },
  },
};

function drawThreeMemoryCratesReward(ctx, cx, cy, drawSize, drawSilhouette, t, phase) {
  const img = assets.stage4Crate;
  const sil = getWhiteSilhouetteForItem('memory_crate', img);
  const sprite = drawSilhouette && sil ? sil : img;
  const baseScale = drawSize / 286;
  const spreadMul = phase === 'enter' ? 0.62 : phase === 'evolve' ? 0.88 + Math.sin(t * 14) * 0.05 : 1.0;
  const centerY = cy - Math.round(14 * baseScale);

  const crates = [
    { label: 'GIA ĐÌNH',  ox: -278, oy:  16, sizeMul: 0.78, glow: 'rgba(255, 142, 166, ', phase: 0.0 },
    { label: 'GIẢI TRÍ',  ox:  278, oy:  16, sizeMul: 0.78, glow: 'rgba(110, 244, 255, ', phase: 2.1 },
    { label: 'CÔNG VIỆC', ox:    0, oy: -12, sizeMul: 0.90, glow: 'rgba(255, 226, 106, ', phase: 1.05 },
  ];

  // Draw side crates first, then center CÔNG VIỆC crate slightly forward for clean depth!
  for (const c of crates) {
    const bob = phase === 'reveal' ? Math.sin(t * 3.1 + c.phase) * 8 * baseScale : Math.sin(t * 9 + c.phase) * 4 * baseScale;
    const x = Math.round(cx + c.ox * spreadMul * baseScale);
    const y = Math.round(centerY + c.oy * spreadMul * baseScale + bob);
    const sz = Math.round(drawSize * c.sizeMul);
    const aspect = img && img.naturalWidth ? (img.naturalHeight / img.naturalWidth) : 1;
    const cw = sz;
    const ch = Math.round(sz * aspect);
    const dx = Math.round(x - cw / 2);
    const dy = Math.round(y - ch / 2);

    ctx.save();
    // Soft per-crate tinted glow halo
    const rGlow = Math.round(cw * 0.72);
    const g = ctx.createRadialGradient(x, y, cw * 0.12, x, y, rGlow);
    g.addColorStop(0, drawSilhouette ? 'rgba(255, 255, 255, 0.55)' : `${c.glow}0.44)`);
    g.addColorStop(0.6, drawSilhouette ? 'rgba(255, 255, 255, 0.18)' : `${c.glow}0.16)`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rGlow, 0, Math.PI * 2);
    ctx.fill();

    if (sprite && (sprite.naturalWidth || sprite.width)) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sprite, dx, dy, cw, ch);
    }

    // Crisp Vietnamese plaque text right on top of each crate (only when revealed / full-color flash!)
    if (!drawSilhouette) {
      const fontSize = Math.max(14, Math.round(cw * 0.112));
      ctx.font = `800 ${fontSize}px "Chakra Petch", "Be Vietnam Pro", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#241205';
      ctx.fillText(c.label, x, dy + Math.round(ch * 0.595), Math.round(cw * 0.54));
    }
    ctx.restore();
  }
}

function drawFourLightOrbsReward(ctx, cx, cy, drawSize, drawSilhouette, t, phase) {
  const baseScale = drawSize / 286;
  const centerY = cy - Math.round(34 * baseScale);
  const spreadMul = phase === 'enter' ? 0.72 : phase === 'evolve' ? 0.88 + Math.sin(t * 14) * 0.06 : 1.0;

  // 4 distinct radiant light orbs hovering in a wide majestic celestial arc (150px apart, clear above banner!)
  const specs = [
    { ox: -222, oy:  16, core: '#fffdf0', mid: '#ffe054', outer: '#ff8c1a', rgb: '255, 214, 72',  phase: 0.0 },
    { ox:  -74, oy: -28, core: '#f0ffff', mid: '#44f2ff', outer: '#0090ff', rgb: '68, 242, 255',  phase: 1.5 },
    { ox:   74, oy: -28, core: '#fff2ff', mid: '#ea6eff', outer: '#9b30ff', rgb: '234, 110, 255', phase: 3.1 },
    { ox:  222, oy:  16, core: '#f0fff7', mid: '#4dff98', outer: '#00c46a', rgb: '77, 255, 152',  phase: 4.6 },
  ];

  const pts = specs.map((s) => {
    const bob = phase === 'reveal' ? Math.sin(t * 3.0 + s.phase) * 9 * baseScale : Math.sin(t * 10 + s.phase) * 4 * baseScale;
    return {
      ...s,
      x: cx + s.ox * spreadMul * baseScale,
      y: centerY + s.oy * spreadMul * baseScale + bob,
    };
  });

  // Subtle translucent energy arc connecting the 4 orbs behind them
  if (!drawSilhouette) {
    ctx.save();
    const linkAlpha = phase === 'reveal' ? 0.36 + 0.14 * Math.sin(t * 4.2) : 0.24;
    ctx.strokeStyle = `rgba(255, 246, 198, ${linkAlpha.toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    ctx.restore();
  }

  const orbR = Math.max(14, 24 * baseScale);

  // Draw each of the 4 blazing radiant orbs distinctly — crisp colored halos + intense compact cores + razor star flares!
  for (const p of pts) {
    const pulse = 1 + Math.sin(t * 4.8 + p.phase) * 0.08;
    const r = orbR * pulse;

    // 1) Rich distinct colored outer halo (source-over prevents 4 glows from washing into 1 white blob!)
    ctx.save();
    const outerR = r * 2.55;
    const halo = ctx.createRadialGradient(p.x, p.y, r * 0.25, p.x, p.y, outerR);
    if (drawSilhouette) {
      halo.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      halo.addColorStop(0.45, 'rgba(255, 255, 255, 0.42)');
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    } else {
      halo.addColorStop(0, `rgba(${p.rgb}, 0.92)`);
      halo.addColorStop(0.42, `rgba(${p.rgb}, 0.48)`);
      halo.addColorStop(0.75, `rgba(${p.rgb}, 0.16)`);
      halo.addColorStop(1, `rgba(${p.rgb}, 0)`);
    }
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(p.x, p.y, outerR, 0, Math.PI * 2);
    ctx.fill();

    // 2) Crisp 4-point slender diamond starburst flares tinted with each orb's hue!
    ctx.globalCompositeOperation = 'lighter';
    const spikeLen = r * (2.55 + 0.28 * Math.sin(t * 5.8 + p.phase));
    const spikeW = Math.max(2.6, r * 0.18);
    ctx.save();
    ctx.translate(p.x, p.y);
    const drawSpike = (len, width, fillStyle) => {
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(0, -len);
      ctx.lineTo(width, 0);
      ctx.lineTo(0, len);
      ctx.lineTo(-width, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.lineTo(0, width);
      ctx.lineTo(len, 0);
      ctx.lineTo(0, -width);
      ctx.closePath();
      ctx.fill();
    };
    drawSpike(spikeLen * 1.12, spikeW * 1.35, drawSilhouette ? 'rgba(255,255,255,0.65)' : `rgba(${p.rgb}, 0.78)`);
    drawSpike(spikeLen * 0.86, spikeW * 0.72, 'rgba(255, 255, 255, 0.96)');
    ctx.rotate(Math.PI / 4);
    drawSpike(spikeLen * 0.46, spikeW * 0.62, drawSilhouette ? 'rgba(255,255,255,0.55)' : `rgba(${p.rgb}, 0.72)`);
    ctx.restore();

    // 3) Compact luminous jewel sphere (saturated rim + bright incandescent white center!)
    const coreG = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 1.15);
    if (drawSilhouette) {
      coreG.addColorStop(0, '#ffffff');
      coreG.addColorStop(0.65, '#ffffff');
      coreG.addColorStop(1, 'rgba(255, 255, 255, 0)');
    } else {
      coreG.addColorStop(0, '#ffffff');
      coreG.addColorStop(0.42, p.core);
      coreG.addColorStop(0.74, p.mid);
      coreG.addColorStop(1, `rgba(${p.rgb}, 0)`);
    }
    ctx.fillStyle = coreG;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

const stage1NpcCanvas = document.getElementById('stage1-npc-canvas');
const stage1NpcCtx = stage1NpcCanvas ? stage1NpcCanvas.getContext('2d') : null;
const stage2IntroCanvas = document.getElementById('stage2-intro-canvas');
const stage2IntroCtx = stage2IntroCanvas ? stage2IntroCanvas.getContext('2d') : null;
const itemRewardCanvas = document.getElementById('item-reward-canvas');
const itemRewardCtx = itemRewardCanvas ? itemRewardCanvas.getContext('2d') : null;

const STAGE2_INTRO_LINES = {
  dung_spot: 'Chúng ta đã hoàn thành thử thách đầu tiên, giải cứu được các anh Team Leader. Nhưng các anh RFM đâu rồi nhỉ ? Chúng ta phải nhanh chóng tìm các anh và tìm đường để thoát khỏi hòn đảo này thôi ! Ồ đằng kia có người dân bản địa kìa....Chúng ta lại hỏi họ xem sao !',
  tribal_talk: '@!#§¤¿¡?! ∆ΩΨ@#%§! ✦#@?★&%∑! Ω◈!@#§∞❖?! %&@#✦∆※!',
  dung_confused: 'Ủa ? Cô ấy vừa nói gì thế ? Để mình tra từ điển xem sao',
  outro_dung1: 'Tuyệt vời! Tất cả chúng ta đã đoàn tụ với nhau và giành được vật phẩm Bánh Mì Chuyển Ngữ. Nhưng chúng ta vẫn chưa biết làm sao để thoát khỏi hoang đảo. Chúng ta thử hỏi người bản địa xem có cách nào không !',
  outro_tribal_babble: '@!#§¤¿¡?! ∆ΩΨ@#%§! ✦#@?★&%∑! Ω◈!@#§∞❖?! %&@#✦∆※!',
  outro_tribal_vn: 'Đã bảo là ngồi trong nồi 1 lúc nữa nước ấm lên rồi thì mới bỏ lá thuốc vào được, tôi nói các ông không hiểu ah ? Ngồi yên đi thì mới khoẻ lại được...',
  outro_dung2: 'Ồ hoá ra là người dân làng này đang muốn chữa thương cho các anh RFM...Chúng ta hiểu lầm họ rồi. Cô gì ơi, cô dẫn chúng tôi đi gặp trưởng làng được không ?',
};
const STAGE2_TRIBAL_GLYPH_POOL = ['@', '!', '#', '§', '¤', '¿', '¡', '∆', 'Ω', 'Ψ', '✦', '❖', '◈', '※', '∑', '%', '&', '?!'];

function setStage2IntroDialogue(speakerType, tag, isGlyphs = false) {
  const dlg = document.getElementById('stage2-intro-dialogue-box');
  const pTag = document.getElementById('stage2-intro-portrait-tag');
  const txt = document.getElementById('stage2-intro-dialogue-text');
  if (pTag) pTag.textContent = tag;
  if (txt) {
    txt.textContent = '';
    txt.classList.toggle('is-tribal-glyphs', !!isGlyphs);
  }
  if (dlg) {
    dlg.classList.remove('hidden');
    dlg.classList.toggle('is-tribal', speakerType === 'tribal');
  }
}

function enterStage2IntroPhase(phase) {
  const s2i = state.stage2Intro;
  s2i.phase = phase;
  s2i.t = 0;
  s2i.typedChars = 0;
  s2i.voiceStarted = false;
  s2i.breadSounded = false;
  s2i.glyphs = [];
  s2i.questions = [];
  s2i.breadSparks = [];

  const dlg = document.getElementById('stage2-intro-dialogue-box');
  if (phase === 'dung_spot') {
    setStage2IntroDialogue('dung', 'GIÀNG A DŨNG', false);
    s2i.voiceStarted = true;
    audio.playNpcClip('stage2_intro1');
  } else if (phase === 'dung_walk') {
    if (dlg) dlg.classList.add('hidden');
    audio.stopStage1NpcVoice();
    audio.playClick();
  } else if (phase === 'tribal_talk') {
    setStage2IntroDialogue('tribal', 'NỮ THỔ DÂN', true);
    s2i.voiceStarted = true;
    audio.playNpcClip('stage2_tribal');
  } else if (phase === 'dung_confused') {
    setStage2IntroDialogue('dung', 'GIÀNG A DŨNG', false);
    s2i.voiceStarted = true;
    audio.playNpcClip('stage2_intro2');
  } else if (phase === 'outro_dung1') {
    setStage2IntroDialogue('dung', 'GIÀNG A DŨNG', false);
    s2i.voiceStarted = true;
    audio.playNpcClip('stage2_outro1');
  } else if (phase === 'outro_tribal_babble') {
    setStage2IntroDialogue('tribal', 'NỮ THỔ DÂN', true);
    s2i.voiceStarted = true;
    audio.playNpcClip('stage2_tribal');
  } else if (phase === 'outro_give_bread') {
    if (dlg) dlg.classList.add('hidden');
    audio.stopStage1NpcVoice();
    audio.playClick();
  } else if (phase === 'outro_tribal_vn') {
    setStage2IntroDialogue('tribal', 'NỮ THỔ DÂN', false);
    s2i.voiceStarted = true;
    audio.playNpcClip('stage2_tribal_vn');
  } else if (phase === 'outro_dung2') {
    setStage2IntroDialogue('dung', 'GIÀNG A DŨNG', false);
    s2i.voiceStarted = true;
    audio.playNpcClip('stage2_outro2');
  }
}

function initStage2VillageGateCutscene(mode, firstPhase, onComplete = null) {
  clearPendingRewardTimer();
  const s2i = state.stage2Intro;
  audio.stopBgm(false);
  audio.stopStage1NpcVoice();
  s2i.active = true;
  s2i.mode = mode;
  s2i.onComplete = onComplete;
  s2i.dust = [];
  s2i.glyphs = [];
  s2i.questions = [];
  s2i.breadSparks = [];
  s2i.breadSounded = false;
  s2i.fireflies = Array.from({ length: 24 }, () => ({
    x: Math.random() * VIEW_W,
    y: 70 + Math.random() * 440,
    vy: -(10 + Math.random() * 18),
    phase: Math.random() * Math.PI * 2,
    color: Math.random() < 0.55 ? '#ffe885' : '#7ef9ff',
  }));

  const ov = document.getElementById('stage2-intro-overlay');
  if (ov) ov.classList.remove('hidden');
  document.body.classList.add('stage2-intro-open');
  enterStage2IntroPhase(firstPhase);
}

function startStage2VillageGateIntro(onComplete = null) {
  initStage2VillageGateCutscene('intro', 'dung_spot', onComplete);
}

function startStage2VillageGateOutro(onComplete = null) {
  initStage2VillageGateCutscene('outro', 'outro_dung1', onComplete);
}

function finishStage2VillageGateIntro(silent = false, invokeCallback = true) {
  const s2i = state.stage2Intro;
  if (!s2i.active) return;
  const cb = s2i.onComplete;
  s2i.active = false;
  s2i.phase = 'idle';
  s2i.mode = 'intro';
  s2i.onComplete = null;
  audio.stopStage1NpcVoice();
  const ov = document.getElementById('stage2-intro-overlay');
  const dlg = document.getElementById('stage2-intro-dialogue-box');
  if (ov) ov.classList.add('hidden');
  if (dlg) dlg.classList.add('hidden');
  document.body.classList.remove('stage2-intro-open');
  if (!silent) audio.playClick();
  if (invokeCallback && typeof cb === 'function') cb();
}

function advanceStage2VillageGateIntro() {
  const s2i = state.stage2Intro;
  if (!s2i.active) return;

  const completeLineIfTyping = (key) => {
    const line = STAGE2_INTRO_LINES[key];
    if (line && s2i.typedChars < line.length) {
      s2i.typedChars = line.length;
      const txt = document.getElementById('stage2-intro-dialogue-text');
      if (txt) txt.textContent = line;
      return true;
    }
    return false;
  };

  // --- INTRO MODE ---
  if (s2i.phase === 'dung_spot') {
    if (completeLineIfTyping('dung_spot')) return;
    enterStage2IntroPhase('dung_walk');
    return;
  }
  if (s2i.phase === 'dung_walk') {
    if (s2i.t > 0.25) enterStage2IntroPhase('tribal_talk');
    return;
  }
  if (s2i.phase === 'tribal_talk') {
    if (completeLineIfTyping('tribal_talk')) return;
    enterStage2IntroPhase('dung_confused');
    return;
  }
  if (s2i.phase === 'dung_confused') {
    if (completeLineIfTyping('dung_confused')) return;
    finishStage2VillageGateIntro(false, true);
    return;
  }

  // --- OUTRO MODE (Return to Village Gate + Bánh Mì Chuyển Ngữ) ---
  if (s2i.phase === 'outro_dung1') {
    if (completeLineIfTyping('outro_dung1')) return;
    enterStage2IntroPhase('outro_tribal_babble');
    return;
  }
  if (s2i.phase === 'outro_tribal_babble') {
    if (completeLineIfTyping('outro_tribal_babble')) return;
    enterStage2IntroPhase('outro_give_bread');
    return;
  }
  if (s2i.phase === 'outro_give_bread') {
    if (s2i.t > 0.35) enterStage2IntroPhase('outro_tribal_vn');
    return;
  }
  if (s2i.phase === 'outro_tribal_vn') {
    if (completeLineIfTyping('outro_tribal_vn')) return;
    enterStage2IntroPhase('outro_dung2');
    return;
  }
  if (s2i.phase === 'outro_dung2') {
    if (completeLineIfTyping('outro_dung2')) return;
    finishStage2VillageGateIntro(false, true);
  }
}

function updateAndDrawStage2Intro(dt) {
  const s2i = state.stage2Intro;
  if (!s2i.active || !stage2IntroCtx) return;
  const ctx = stage2IntroCtx;
  s2i.t += dt;

  const WALK_DUR = 1.45;
  const GIVE_BREAD_DUR = 3.05;
  if (s2i.phase === 'dung_walk' && s2i.t >= WALK_DUR) {
    enterStage2IntroPhase('tribal_talk');
  } else if (s2i.phase === 'outro_give_bread' && s2i.t >= GIVE_BREAD_DUR) {
    enterStage2IntroPhase('outro_tribal_vn');
  }

  // Typewriter progression for speech phases
  const activeLine = STAGE2_INTRO_LINES[s2i.phase];
  if (activeLine && s2i.typedChars < activeLine.length) {
    const speed = (s2i.phase === 'tribal_talk' || s2i.phase === 'outro_tribal_babble') ? 32 : 28;
    s2i.typedChars = Math.min(activeLine.length, s2i.typedChars + dt * speed);
    const txt = document.getElementById('stage2-intro-dialogue-text');
    if (txt) txt.textContent = activeLine.slice(0, Math.floor(s2i.typedChars));
  }

  const talking = audio.isStage1NpcVoicePlaying() || (activeLine ? s2i.typedChars < activeLine.length : false);
  const progress = activeLine && activeLine.length ? s2i.typedChars / activeLine.length : 1;
  const isOutro = s2i.mode === 'outro';

  // 1) Draw Village Gate Background (1344x756)
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (assets.stage2VillageGateBg && assets.stage2VillageGateBg.naturalWidth) {
    ctx.drawImage(assets.stage2VillageGateBg, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = '#1b1426';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
  ctx.restore();

  // Warm flickering torch halos at the wooden village gate
  const torchPulse = 0.8 + 0.2 * Math.sin(state.time * 9.5);
  [[598, 300], [872, 294]].forEach(([tx, ty]) => {
    const tg = ctx.createRadialGradient(tx, ty, 6, tx, ty, 78 * torchPulse);
    tg.addColorStop(0, 'rgba(255, 224, 120, 0.34)');
    tg.addColorStop(0.55, 'rgba(255, 130, 30, 0.14)');
    tg.addColorStop(1, 'rgba(255, 90, 10, 0)');
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.arc(tx, ty, 78 * torchPulse, 0, Math.PI * 2);
    ctx.fill();
  });

  // Floating jungle sunlight motes
  for (const f of s2i.fireflies) {
    f.y += f.vy * dt;
    if (f.y < 60) { f.y = 520; f.x = Math.random() * VIEW_W; }
    ctx.fillStyle = f.color;
    ctx.globalAlpha = 0.22 + 0.44 * Math.abs(Math.sin(state.time * 2.8 + f.phase));
    ctx.fillRect(Math.round(f.x), Math.round(f.y), 4, 4);
  }
  ctx.globalAlpha = 1;

  // 2) Compute character positions & animation frames across Intro & Outro phases
  let dungX = 290, dungY = 548, dungH = 278, dungFrame = 'idle', dungHop = 0;
  let twX = 834, twY = 510, twH = 236, twFrame = 'idle', twHop = 0, twAlpha = 0.96;
  let drawBreadFn = null;
  let eatBurstAlpha = 0;
  let eatRingProgress = 0;

  if (s2i.phase === 'dung_spot') {
    dungX = 290; dungY = 548; dungH = 278;
    dungFrame = progress > 0.62 ? 'point_forward' : (talking ? getNpcTalkingFrame(s2i.t) : 'point_forward');
    dungHop = talking ? Math.sin(state.time * 3.4) * 1.4 : Math.sin(state.time * 2.0) * 1.0;

    twX = 834; twY = 510; twH = 236;
    twFrame = progress > 0.65 ? 'wave_greet' : 'idle';
    twHop = Math.sin(state.time * 2.4) * 1.2;
  } else if (s2i.phase === 'dung_walk') {
    const p = clamp(s2i.t / WALK_DUR, 0, 1);
    const e = easeInOutCubic(p);
    dungX = lerp(290, 504, e);
    dungY = lerp(548, 552, e);
    dungH = lerp(278, 288, e);
    dungFrame = ['walk0', 'walk1', 'walk2', 'walk3'][Math.floor(s2i.t * 8.2) % 4];
    dungHop = -Math.abs(Math.sin(s2i.t * 13)) * 8;

    if (Math.random() < 0.42) {
      s2i.dust.push({
        x: dungX - 24 + (Math.random() - 0.5) * 18,
        y: dungY - 4 + (Math.random() - 0.5) * 6,
        vx: -28 - Math.random() * 34,
        vy: -14 - Math.random() * 24,
        size: 6 + Math.random() * 6,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        color: Math.random() < 0.5 ? '#e6c896' : '#c99e63',
      });
    }

    twX = lerp(834, 818, e);
    twY = lerp(510, 552, e);
    twH = lerp(236, 286, e);
    twFrame = p < 0.72 ? 'wave_greet' : 'babble1';
    twHop = -Math.abs(Math.sin(s2i.t * 7.5)) * 5;
  } else if (s2i.phase === 'tribal_talk' || s2i.phase === 'outro_tribal_babble') {
    dungX = isOutro ? 516 : 504; dungY = 552; dungH = 288;
    if (s2i.t < 0.65) dungFrame = 'shock';
    else if (s2i.t < 1.85) dungFrame = 'confused_blink';
    else dungFrame = Math.floor(s2i.t * 0.8) % 2 === 0 ? 'confused_scratch' : 'confused_blink';
    dungHop = Math.sin(state.time * 2.5) * 1.1;

    twX = isOutro ? 856 : 818; twY = 552; twH = 286;
    const babbleSeq = ['babble1', 'babble2', 'babble_point', 'babble_clap', 'babble1', 'babble2'];
    twFrame = talking ? babbleSeq[Math.floor(s2i.t * 2.2) % babbleSeq.length] : 'babble1';
    twHop = talking ? -Math.abs(Math.sin(state.time * 8.2)) * 5 : Math.sin(state.time * 2.2) * 1.2;

    if (talking && s2i.glyphs.length < 10 && Math.random() < 0.20) {
      const side = Math.random() < 0.6 ? -1 : 1;
      s2i.glyphs.push({
        ch: STAGE2_TRIBAL_GLYPH_POOL[Math.floor(Math.random() * STAGE2_TRIBAL_GLYPH_POOL.length)],
        x: twX + side * (54 + Math.random() * 48),
        y: twY - twH * 0.74 + (Math.random() - 0.5) * 44,
        vx: side * (16 + Math.random() * 24),
        vy: -(34 + Math.random() * 28),
        color: ['#ffe26a', '#ff8c42', '#6ef4ff', '#ff70a6', '#72ff9f'][Math.floor(Math.random() * 5)],
        size: 20 + Math.floor(Math.random() * 12),
        life: 1.15 + Math.random() * 0.55,
        maxLife: 1.7,
      });
    }
    if (s2i.t > 0.7 && s2i.questions.length < 5 && Math.random() < 0.08) {
      s2i.questions.push({
        x: dungX + (Math.random() - 0.5) * 76,
        y: dungY - dungH - 6,
        vy: -(24 + Math.random() * 18),
        phase: Math.random() * Math.PI * 2,
        size: 22 + Math.floor(Math.random() * 10),
        life: 1.1 + Math.random() * 0.4,
        maxLife: 1.5,
      });
    }
  } else if (s2i.phase === 'dung_confused') {
    dungX = 504; dungY = 552; dungH = 288;
    if (progress < 0.46) {
      dungFrame = s2i.t < 0.9 ? 'confused_scratch' : 'confused_blink';
      if (s2i.questions.length < 5 && Math.random() < 0.11) {
        s2i.questions.push({
          x: dungX + (Math.random() - 0.5) * 72,
          y: dungY - dungH - 8,
          vy: -(26 + Math.random() * 16),
          phase: Math.random() * Math.PI * 2,
          size: 24 + Math.floor(Math.random() * 8),
          life: 1.0 + Math.random() * 0.4,
          maxLife: 1.4,
        });
      }
    } else {
      dungFrame = Math.floor(s2i.t * 2.8) % 2 === 0 ? 'dict_flip' : 'dict_open';
    }
    dungHop = Math.sin(state.time * 3.0) * 1.2;

    twX = 818; twY = 552; twH = 286;
    twFrame = progress < 0.52 ? 'tilt_curious' : 'laugh_warm';
    twHop = Math.sin(state.time * 2.2) * 1.2;
  } else if (s2i.phase === 'outro_dung1') {
    dungX = 516; dungY = 552; dungH = 288;
    if (progress < 0.24) dungFrame = 'cheer';
    else if (progress > 0.78) dungFrame = 'point_forward';
    else dungFrame = talking ? getNpcTalkingFrame(s2i.t) : 'talk1';
    dungHop = talking ? Math.sin(state.time * 3.6) * 1.5 : Math.sin(state.time * 2.0) * 1.0;

    twX = 856; twY = 552; twH = 286;
    twFrame = progress > 0.72 ? 'babble1' : 'wave_greet';
    twHop = Math.sin(state.time * 2.6) * 1.4;
  } else if (s2i.phase === 'outro_give_bread') {
    twX = 856; twY = 552; twH = 286;
    if (s2i.t < 0.95) {
      // Dũng walks forward holding glowing Bánh Mì Chuyển Ngữ toward Nữ Thổ Dân
      const p = clamp(s2i.t / 0.95, 0, 1);
      const e = easeInOutCubic(p);
      dungX = lerp(516, 696, e);
      dungY = 552; dungH = 288;
      dungFrame = p < 0.82 ? ['walk0', 'walk1', 'walk2', 'walk3'][Math.floor(s2i.t * 8.5) % 4] : 'point_forward';
      dungHop = p < 0.82 ? -Math.abs(Math.sin(s2i.t * 13)) * 7 : 0;

      if (p < 0.82 && Math.random() < 0.35) {
        s2i.dust.push({
          x: dungX - 20 + (Math.random() - 0.5) * 14,
          y: dungY - 4,
          vx: -24 - Math.random() * 26,
          vy: -12 - Math.random() * 18,
          size: 5 + Math.random() * 5,
          life: 0.4, maxLife: 0.55,
          color: '#e6c896',
        });
      }

      twFrame = p < 0.55 ? 'tilt_curious' : 'wave_greet';
      twHop = Math.sin(state.time * 3.0) * 1.4;

      const bx = dungX + 68;
      const by = dungY - 166 + Math.sin(state.time * 7) * 5;
      if (Math.random() < 0.45) {
        s2i.breadSparks.push({
          x: bx + (Math.random() - 0.5) * 40,
          y: by + (Math.random() - 0.5) * 32,
          vx: (Math.random() - 0.5) * 34,
          vy: -(20 + Math.random() * 34),
          color: Math.random() < 0.5 ? '#ffe26a' : '#2cf6ff',
          size: 4 + Math.random() * 4,
          life: 0.5 + Math.random() * 0.35, maxLife: 0.85,
        });
      }
      drawBreadFn = () => {
        const img = assets.itemTranslationBread;
        const glow = ctx.createRadialGradient(bx, by, 6, bx, by, 56);
        glow.addColorStop(0, 'rgba(255, 240, 150, 0.88)');
        glow.addColorStop(0.55, 'rgba(44, 246, 255, 0.36)');
        glow.addColorStop(1, 'rgba(44, 246, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(bx, by, 56, 0, Math.PI * 2); ctx.fill();
        if (img && img.naturalWidth) {
          const bw = 84;
          const bh = Math.round(bw * (img.naturalHeight / img.naturalWidth));
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, Math.round(bx - bw / 2), Math.round(by - bh / 2), bw, bh);
          ctx.restore();
        }
      };
    } else if (s2i.t < 1.55) {
      // Bread arcs from Dũng's hands into Nữ Thổ Dân as she happily takes a bite!
      const p = clamp((s2i.t - 0.95) / 0.60, 0, 1);
      const e = easeInOutCubic(p);
      dungX = lerp(696, 652, e);
      dungY = 552; dungH = 288;
      dungFrame = 'point_forward';
      dungHop = 0;

      twFrame = p < 0.55 ? 'babble_clap' : 'laugh_warm';
      twHop = -Math.abs(Math.sin(p * Math.PI * 3)) * 10;

      const bx = lerp(764, twX - 8, e);
      const by = lerp(386, twY - 210, e) - Math.sin(p * Math.PI) * 58;
      const bScale = p < 0.55 ? 1.08 : lerp(1.08, 0.14, (p - 0.55) / 0.45);
      drawBreadFn = () => {
        const img = assets.itemTranslationBread;
        const glowR = Math.max(10, 56 * bScale);
        const glow = ctx.createRadialGradient(bx, by, 4, bx, by, glowR);
        glow.addColorStop(0, 'rgba(255, 244, 170, 0.92)');
        glow.addColorStop(0.55, 'rgba(44, 246, 255, 0.45)');
        glow.addColorStop(1, 'rgba(44, 246, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(bx, by, glowR, 0, Math.PI * 2); ctx.fill();
        if (img && img.naturalWidth && bScale > 0.16) {
          const bw = Math.round(84 * bScale);
          const bh = Math.round(bw * (img.naturalHeight / img.naturalWidth));
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, Math.round(bx - bw / 2), Math.round(by - bh / 2), bw, bh);
          ctx.restore();
        }
      };
    } else {
      // Magical translation activation burst! Dũng steps back while Nữ Thổ Dân glows with Vietnamese comprehension!
      const p = clamp((s2i.t - 1.55) / (GIVE_BREAD_DUR - 1.55), 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      if (!s2i.breadSounded) {
        s2i.breadSounded = true;
        audio.playCardReveal();
        for (let k = 0; k < 28; k++) {
          const ang = (Math.PI * 2 * k) / 28 + Math.random() * 0.25;
          const spd = 75 + Math.random() * 145;
          s2i.breadSparks.push({
            x: twX,
            y: twY - 175,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 35,
            color: ['#ffe26a', '#2cf6ff', '#5cff9a', '#ffffff'][k % 4],
            size: 5 + Math.random() * 5,
            life: 0.85 + Math.random() * 0.45,
            maxLife: 1.3,
          });
        }
      }
      dungX = lerp(652, 516, e);
      dungY = 552; dungH = 288;
      dungFrame = p < 0.45 ? 'cheer' : 'idle';
      dungHop = Math.sin(state.time * 3.0) * 1.2;

      twFrame = p < 0.55 ? 'laugh_warm' : 'babble_point';
      twHop = -Math.abs(Math.sin(p * Math.PI * 2)) * 8;
      eatRingProgress = p;
      eatBurstAlpha = p < 0.78 ? 1 : clamp(1 - (p - 0.78) / 0.22, 0, 1);
    }
  } else if (s2i.phase === 'outro_tribal_vn') {
    dungX = 516; dungY = 552; dungH = 288;
    if (progress < 0.34) dungFrame = 'shock';
    else if (progress < 0.72) dungFrame = 'confused_blink';
    else dungFrame = 'confused_scratch';
    dungHop = Math.sin(state.time * 2.4) * 1.1;

    twX = 856; twY = 552; twH = 286;
    const talkSeq = ['babble_point', 'babble1', 'babble2', 'tilt_curious', 'babble_point'];
    twFrame = talking ? talkSeq[Math.floor(s2i.t * 2.1) % talkSeq.length] : 'tilt_curious';
    twHop = talking ? -Math.abs(Math.sin(state.time * 6.8)) * 3.5 : Math.sin(state.time * 2.0) * 1.0;
  } else if (s2i.phase === 'outro_dung2') {
    dungX = 516; dungY = 552; dungH = 288;
    if (progress < 0.42) {
      dungFrame = s2i.t < 1.1 ? 'confused_scratch' : 'talk1';
    } else if (progress > 0.78) {
      dungFrame = 'point_forward';
    } else {
      dungFrame = talking ? getNpcTalkingFrame(s2i.t) : 'talk2';
    }
    dungHop = talking ? Math.sin(state.time * 3.2) * 1.4 : Math.sin(state.time * 2.0) * 1.0;

    twX = 856; twY = 552; twH = 286;
    twFrame = progress < 0.55 ? 'laugh_warm' : 'wave_greet';
    twHop = Math.sin(state.time * 2.6) * 1.5;
  }

  // Draw sandy dust puffs
  for (let i = s2i.dust.length - 1; i >= 0; i--) {
    const d = s2i.dust[i];
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.life -= dt;
    if (d.life <= 0) { s2i.dust.splice(i, 1); continue; }
    ctx.fillStyle = d.color;
    ctx.globalAlpha = clamp(d.life / d.maxLife, 0, 1) * 0.72;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.size * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Draw characters back-to-front by foot Y so depth is natural!
  const actors = [
    {
      y: twY,
      draw: () => {
        ctx.save();
        ctx.globalAlpha = twAlpha;
        // Translation aura halo behind Nữ Thổ Dân when bread activates
        if (eatBurstAlpha > 0) {
          const r = 46 + eatRingProgress * 138;
          const halo = ctx.createRadialGradient(twX, twY - 165, 10, twX, twY - 165, r);
          halo.addColorStop(0, `rgba(255, 240, 150, ${0.52 * eatBurstAlpha})`);
          halo.addColorStop(0.55, `rgba(44, 246, 255, ${0.32 * eatBurstAlpha})`);
          halo.addColorStop(1, 'rgba(44, 246, 255, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(twX, twY - 165, r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = `rgba(255, 232, 120, ${0.85 * (1 - eatRingProgress)})`;
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(twX, twY - 165, 36 + eatRingProgress * 126, 0, Math.PI * 2); ctx.stroke();
        }
        drawSoftEllipseShadow(ctx, twX, twY - 2, Math.round(twH * 0.22), Math.round(twH * 0.052), 0.48);
        drawTribalWomanFrame(ctx, twFrame, twX, twY + twHop, twH);
        ctx.restore();
      },
    },
    {
      y: dungY,
      draw: () => {
        drawSoftEllipseShadow(ctx, dungX, dungY - 2, Math.round(dungH * 0.23), Math.round(dungH * 0.052), 0.52);
        drawNpcFrame(ctx, dungFrame, dungX, dungY + dungHop, dungH);
      },
    },
  ];

  // In Outro mode, the rescued RFMs stand proudly beside Giàng A Dũng!
  if (isOutro) {
    const rfms = getStage2Captives();
    const rfmXs = rfms.length === 1 ? [252] : rfms.length === 2 ? [184, 330] : [116, 238, 364];
    rfms.forEach((cap, idx) => {
      const rx = rfmXs[idx] ?? (132 + idx * 112);
      const ry = 532 + (idx % 2) * 14;
      const rh = 252;
      let rfmKey = 'idle';
      let rHop = Math.sin(state.time * 2.2 + idx * 1.1) * 1.2;
      if (s2i.phase === 'outro_dung1' && progress < 0.45) {
        rfmKey = Math.floor(state.time * 3.8 + idx) % 2 === 0 ? 'cheer1' : 'cheer2';
        rHop = -Math.abs(Math.sin(state.time * 6.5 + idx)) * 6;
      } else if (s2i.phase === 'outro_give_bread' && s2i.t >= 1.55) {
        rfmKey = Math.floor(state.time * 3.6 + idx) % 2 === 0 ? 'cheer1' : 'cheer2';
        rHop = -Math.abs(Math.sin(state.time * 6.0 + idx)) * 5;
      } else if (s2i.phase === 'outro_dung2') {
        rfmKey = progress > 0.45 ? (Math.floor(state.time * 3.0 + idx) % 2 === 0 ? 'cheer1' : 'talk') : 'talk';
      } else if (s2i.phase === 'outro_tribal_vn') {
        rfmKey = idx === 1 ? 'talk' : 'idle';
      }
      actors.push({
        y: ry,
        draw: () => {
          drawSoftEllipseShadow(ctx, rx, ry - 2, Math.round(rh * 0.21), Math.round(rh * 0.048), 0.44);
          if (!drawRfmAtlasFrame(ctx, cap.slug, rfmKey, rx, ry + rHop, rh, 1)) {
            const capAssets = assets.stage2Captives[cap.slug];
            const img = capAssets && capAssets.free;
            if (img && img.naturalWidth) {
              const dw = Math.round(rh * (img.naturalWidth / img.naturalHeight));
              ctx.drawImage(img, Math.round(rx - dw / 2), Math.round(ry + rHop - rh), dw, rh);
            }
          }
        },
      });
    });
  }

  actors.sort((a, b) => a.y - b.y);
  actors.forEach((a) => a.draw());

  // Draw offered/flying Bánh Mì Chuyển Ngữ on top of characters
  if (drawBreadFn) drawBreadFn();

  // Draw bread magic sparkles
  for (let i = s2i.breadSparks.length - 1; i >= 0; i--) {
    const sp = s2i.breadSparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.vy += 40 * dt;
    sp.life -= dt;
    if (sp.life <= 0) { s2i.breadSparks.splice(i, 1); continue; }
    ctx.fillStyle = sp.color;
    ctx.globalAlpha = clamp(sp.life / sp.maxLife, 0, 1);
    ctx.fillRect(Math.round(sp.x - sp.size / 2), Math.round(sp.y - sp.size / 2), Math.round(sp.size), Math.round(sp.size));
  }
  ctx.globalAlpha = 1;

  // Draw floating translation-activation callout above Nữ Thổ Dân when she eats the bread
  if (eatBurstAlpha > 0) {
    const ty = twY - twH - 22 - eatRingProgress * 22;
    ctx.save();
    ctx.globalAlpha = eatBurstAlpha;
    ctx.font = '800 26px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#090616';
    const label = '✨ ĐÃ ĂN BÁNH MÌ CHUYỂN NGỮ! ✨';
    ctx.strokeText(label, twX, ty);
    ctx.fillStyle = '#ffe66a';
    ctx.fillText(label, twX, ty);
    ctx.restore();
  }

  // Draw floating exotic strange-language glyphs around Tribal Woman
  for (let i = s2i.glyphs.length - 1; i >= 0; i--) {
    const g = s2i.glyphs[i];
    g.x += g.vx * dt;
    g.y += g.vy * dt;
    g.life -= dt;
    if (g.life <= 0) { s2i.glyphs.splice(i, 1); continue; }
    const a = clamp(g.life / g.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = Math.min(1, a * 1.4);
    ctx.font = `800 ${g.size}px "Chakra Petch", "Segoe UI Symbol", sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#12081c';
    ctx.strokeText(g.ch, g.x, g.y);
    ctx.fillStyle = g.color;
    ctx.fillText(g.ch, g.x, g.y);
    ctx.restore();
  }

  // Draw floating comic `?` marks above confused Giàng A Dũng
  for (let i = s2i.questions.length - 1; i >= 0; i--) {
    const q = s2i.questions[i];
    q.y += q.vy * dt;
    q.life -= dt;
    if (q.life <= 0) { s2i.questions.splice(i, 1); continue; }
    const a = clamp(q.life / q.maxLife, 0, 1);
    const qx = q.x + Math.sin(state.time * 6 + q.phase) * 7;
    ctx.save();
    ctx.globalAlpha = Math.min(1, a * 1.5);
    ctx.font = `800 ${q.size}px "Chakra Petch", sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#090616';
    ctx.strokeText('?', qx, q.y);
    ctx.fillStyle = '#ffe66a';
    ctx.fillText('?', qx, q.y);
    ctx.restore();
  }

  // Sync bottom RPG portrait frame during speech phases
  if (s2i.phase === 'dung_spot' || s2i.phase === 'dung_confused' || s2i.phase === 'outro_dung1' || s2i.phase === 'outro_dung2') {
    drawNpcRpgPortrait('stage2-intro-portrait-canvas', 'stage2-intro-portrait-frame', dungFrame, talking, state.time, 'dung');
  } else if (s2i.phase === 'tribal_talk' || s2i.phase === 'outro_tribal_babble' || s2i.phase === 'outro_tribal_vn') {
    drawNpcRpgPortrait('stage2-intro-portrait-canvas', 'stage2-intro-portrait-frame', twFrame, talking, state.time, 'tribal');
  }
}

function clearPendingRewardTimer() {
  if (state.pendingRewardTimer) {
    clearTimeout(state.pendingRewardTimer);
    state.pendingRewardTimer = null;
  }
}

function getWhiteSilhouetteForItem(itemKey, img) {
  if (!img || !img.naturalWidth) return null;
  if (assets.itemWhiteSilhouettes[itemKey]) return assets.itemWhiteSilhouettes[itemKey];
  const off = document.createElement('canvas');
  off.width = img.naturalWidth;
  off.height = img.naturalHeight;
  const octx = off.getContext('2d');
  octx.imageSmoothingEnabled = false;
  octx.drawImage(img, 0, 0);
  octx.globalCompositeOperation = 'source-in';
  octx.fillStyle = '#ffffff';
  octx.fillRect(0, 0, off.width, off.height);
  assets.itemWhiteSilhouettes[itemKey] = off;
  return off;
}

function startPokemonItemReveal(itemKey, onComplete = null) {
  clearPendingRewardTimer();
  const cfg = ITEM_REWARD_CONFIGS[itemKey] || ITEM_REWARD_CONFIGS.health_potion;
  const ir = state.itemReward;
  audio.stopBgm(false);
  audio.stopStage1NpcVoice();

  ir.active = true;
  ir.itemKey = itemKey;
  ir.phase = 'enter';
  ir.t = 0;
  ir.flashAccum = 0;
  ir.showReal = false;
  ir.whiteFlash = 0;
  ir.onComplete = onComplete;
  ir.orbs = Array.from({ length: 42 }, (_, idx) => ({
    angle: (idx / 42) * Math.PI * 2 + Math.random() * 0.4,
    radius: 260 + Math.random() * 340,
    speed: 1.4 + Math.random() * 1.8,
    size: Math.random() < 0.55 ? 6 : 10,
    color: cfg.sparkColors[idx % cfg.sparkColors.length],
  }));
  ir.sparks = [];

  const ov = document.getElementById('item-reward-overlay');
  const banner = document.getElementById('item-reward-banner');
  const eyebrow = document.getElementById('item-reward-eyebrow');
  const title = document.getElementById('item-reward-title');
  const sub = document.getElementById('item-reward-sub');
  if (eyebrow) eyebrow.textContent = cfg.eyebrow;
  if (title) title.textContent = cfg.title;
  if (sub) sub.textContent = cfg.sub;
  if (banner) banner.classList.add('hidden');
  if (ov) ov.classList.remove('hidden');
  audio.playCardReveal();
}

function enterPokemonItemRevealPhase() {
  const ir = state.itemReward;
  if (!ir.active || ir.phase === 'reveal') return;
  const cfg = ITEM_REWARD_CONFIGS[ir.itemKey] || ITEM_REWARD_CONFIGS.health_potion;
  ir.phase = 'reveal';
  ir.t = 0;
  ir.showReal = true;
  ir.whiteFlash = 1.0;
  ir.sparks = Array.from({ length: 56 }, (_, idx) => {
    const a = (idx / 56) * Math.PI * 2 + Math.random() * 0.2;
    const spd = 110 + Math.random() * 360;
    return {
      x: 672,
      y: 300,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd - 45,
      size: 6 + (idx % 3) * 3,
      color: cfg.sparkColors[idx % cfg.sparkColors.length],
      life: 1.0 + Math.random() * 0.7,
      maxLife: 1.7,
    };
  });
  const banner = document.getElementById('item-reward-banner');
  if (banner) banner.classList.remove('hidden');
  audio.playItemGetFanfare();
  spawnUiBurst(672, 300, cfg.sparkColors, 48);
}

function finishPokemonItemReveal(silent = false) {
  const ir = state.itemReward;
  if (!ir.active) return;
  const cb = ir.onComplete;
  ir.active = false;
  ir.phase = 'idle';
  ir.onComplete = null;
  const ov = document.getElementById('item-reward-overlay');
  const banner = document.getElementById('item-reward-banner');
  if (ov) ov.classList.add('hidden');
  if (banner) banner.classList.add('hidden');
  if (!silent) audio.playClick();
  if (typeof cb === 'function') cb();
}

function advancePokemonItemReveal() {
  const ir = state.itemReward;
  if (!ir.active) return;
  if (ir.phase === 'enter' || ir.phase === 'evolve') {
    if (ir.t > 0.35 || ir.phase === 'evolve') {
      enterPokemonItemRevealPhase();
    }
    return;
  }
  if (ir.phase === 'reveal' && ir.t > 0.35) {
    finishPokemonItemReveal(false);
  }
}

function updateAndDrawItemReward(dt) {
  const ir = state.itemReward;
  if (!ir.active || !itemRewardCtx) return;
  const ctx = itemRewardCtx;
  const cfg = ITEM_REWARD_CONFIGS[ir.itemKey] || ITEM_REWARD_CONFIGS.health_potion;
  const img = cfg.getImg();
  const sil = getWhiteSilhouetteForItem(ir.itemKey, img);
  ir.t += dt;

  const ENTER_DUR = 0.95;
  const EVOLVE_DUR = 2.65;
  const cx = 672;
  const cy = 300;

  let darkAlpha = 0.92;
  let drawX = cx;
  let drawY = cy;
  let drawSize = 276;
  let drawSilhouette = true;
  let energyRingScale = 0;

  if (ir.phase === 'enter') {
    const p = clamp(ir.t / ENTER_DUR, 0, 1);
    const e = 1 - Math.pow(1 - p, 3);
    darkAlpha = lerp(0.0, 0.92, clamp(p * 1.4, 0, 1));
    drawY = lerp(670, cy, e);
    drawSize = lerp(84, 256, e);
    drawSilhouette = true;
    energyRingScale = p;
    if (p >= 1) {
      ir.phase = 'evolve';
      ir.t = 0;
      ir.flashAccum = 0;
      ir.showReal = false;
      audio.playPokemonEvolveTick(false, 0);
    }
  } else if (ir.phase === 'evolve') {
    const p = clamp(ir.t / EVOLVE_DUR, 0, 1);
    darkAlpha = 0.94;
    // Authentic Pokemon Evolution accelerating flash cadence!
    const freq = lerp(4.2, 24.0, Math.pow(p, 1.55));
    ir.flashAccum += dt * freq;
    if (ir.flashAccum >= 1) {
      ir.flashAccum -= 1;
      ir.showReal = !ir.showReal;
      audio.playPokemonEvolveTick(ir.showReal, p);
    }
    drawSilhouette = !ir.showReal;
    const pulse = Math.sin(ir.t * (12 + p * 22)) * (10 + p * 14);
    drawSize = Math.round(256 + pulse + p * 30);
    drawY = cy + Math.sin(ir.t * 8) * 6;
    energyRingScale = 0.65 + 0.55 * Math.sin(ir.t * (8 + p * 18));
    if (p > 0.86) {
      ir.whiteFlash = clamp((p - 0.86) / 0.14, 0, 1);
    }
    if (p >= 1) {
      enterPokemonItemRevealPhase();
    }
  } else if (ir.phase === 'reveal') {
    darkAlpha = 0.90;
    drawSilhouette = false;
    drawSize = 286;
    drawY = cy + Math.sin(ir.t * 3.2) * 10;
    if (ir.whiteFlash > 0) ir.whiteFlash = Math.max(0, ir.whiteFlash - dt * 2.4);
  }

  ctx.clearRect(0, 0, VIEW_W, VIEW_H);

  // 1) Darkened Pokemon-evolution backdrop
  ctx.fillStyle = `rgba(4, 3, 14, ${darkAlpha.toFixed(3)})`;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // 2) Full-screen rotating golden sunburst rays extending past ALL 4 corners of the 1344x756 screen!
  const rayLen = 1080;
  const primaryRayAlpha = ir.phase === 'reveal' ? 0.28 : ir.phase === 'evolve' ? 0.20 : 0.10;
  ctx.save();
  ctx.translate(drawX, drawY);
  const rayGrad = ctx.createRadialGradient(0, 0, 28, 0, 0, rayLen);
  rayGrad.addColorStop(0, `${cfg.rayRgba}${(primaryRayAlpha * 1.45).toFixed(3)})`);
  rayGrad.addColorStop(0.42, `${cfg.rayRgba}${primaryRayAlpha.toFixed(3)})`);
  rayGrad.addColorStop(0.82, `${cfg.rayRgba}${(primaryRayAlpha * 0.58).toFixed(3)})`);
  rayGrad.addColorStop(1, `${cfg.rayRgba}0.08)`);
  const rayCount = 16;
  ctx.rotate(state.time * (ir.phase === 'evolve' ? 1.05 : 0.32));
  for (let i = 0; i < rayCount; i++) {
    ctx.rotate((Math.PI * 2) / rayCount);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-94, -rayLen);
    ctx.lineTo(94, -rayLen);
    ctx.closePath();
    ctx.fillStyle = rayGrad;
    ctx.fill();
  }
  ctx.restore();

  // 2b) Secondary counter-rotating tinted starlight rays sweeping to every corner!
  const secAlpha = ir.phase === 'reveal' ? 0.16 : ir.phase === 'evolve' ? 0.12 : 0.05;
  ctx.save();
  ctx.translate(drawX, drawY);
  const secGrad = ctx.createRadialGradient(0, 0, 24, 0, 0, rayLen);
  secGrad.addColorStop(0, `${cfg.glowRgba}${(secAlpha * 1.4).toFixed(3)})`);
  secGrad.addColorStop(0.65, `${cfg.glowRgba}${(secAlpha * 0.72).toFixed(3)})`);
  secGrad.addColorStop(1, `${cfg.glowRgba}0.05)`);
  ctx.rotate(-state.time * (ir.phase === 'evolve' ? 0.72 : 0.20));
  for (let i = 0; i < 12; i++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-78, -rayLen);
    ctx.lineTo(78, -rayLen);
    ctx.closePath();
    ctx.fillStyle = secGrad;
    ctx.fill();
  }
  ctx.restore();

  // 3) Full-viewport radiant bloom + glowing inner core aura behind the item!
  const fullAuraR = 960;
  const fullAura = ctx.createRadialGradient(drawX, drawY, 40, drawX, drawY, fullAuraR);
  const bloomMul = ir.phase === 'reveal' ? 1.0 : ir.phase === 'evolve' ? 0.85 : 0.45;
  fullAura.addColorStop(0, `${cfg.glowRgba}${(0.40 * bloomMul).toFixed(3)})`);
  fullAura.addColorStop(0.38, `${cfg.glowRgba}${(0.22 * bloomMul).toFixed(3)})`);
  fullAura.addColorStop(0.75, `${cfg.rayRgba}${(0.12 * bloomMul).toFixed(3)})`);
  fullAura.addColorStop(1, `${cfg.glowRgba}${(0.04 * bloomMul).toFixed(3)})`);
  ctx.fillStyle = fullAura;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  const isCustomOrbs = ir.itemKey === 'four_light_orbs';
  const auraR = ir.phase === 'evolve' ? 290 + Math.sin(ir.t * 24) * 38 : (isCustomOrbs ? 340 : 280);
  const aura = ctx.createRadialGradient(drawX, drawY, 20, drawX, drawY, auraR);
  aura.addColorStop(0, drawSilhouette ? (isCustomOrbs ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.90)') : `${cfg.glowRgba}${isCustomOrbs ? '0.20' : '0.62'})`);
  aura.addColorStop(0.5, `${cfg.glowRgba}${isCustomOrbs ? '0.10' : '0.28'})`);
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(drawX, drawY, auraR, 0, Math.PI * 2);
  ctx.fill();

  // 4) Swirling Pokemon evolution energy orbs spiraling inward (enter/evolve) or orbiting gently (reveal)
  for (const o of ir.orbs) {
    if (ir.phase === 'enter' || ir.phase === 'evolve') {
      o.angle += dt * o.speed * (ir.phase === 'evolve' ? 2.4 : 1.3);
      o.radius -= dt * (ir.phase === 'evolve' ? 210 : 120);
      if (o.radius < 22) o.radius = 290 + Math.random() * 260;
    } else {
      o.angle += dt * o.speed * 0.55;
      o.radius = 165 + Math.sin(state.time * 2.4 + o.angle) * 34;
    }
    const ox = Math.round((drawX + Math.cos(o.angle) * o.radius) / 2) * 2;
    const oy = Math.round((drawY + Math.sin(o.angle) * o.radius * 0.72) / 2) * 2;
    ctx.fillStyle = o.color;
    ctx.globalAlpha = ir.phase === 'reveal' ? 0.78 : 0.92;
    ctx.fillRect(ox - Math.floor(o.size / 2), oy - Math.floor(o.size / 2), o.size, o.size);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(ox - 2, oy - 2, 4, 4);
  }
  ctx.globalAlpha = 1;

  // 5) Concentric Pokemon evolution light rings during evolve
  if (ir.phase === 'enter' || ir.phase === 'evolve') {
    const ringR = Math.max(40, Math.round(130 + energyRingScale * 120));
    ctx.save();
    ctx.strokeStyle = drawSilhouette ? 'rgba(255, 255, 255, 0.78)' : `${cfg.glowRgba}0.75)`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(drawX, drawY, ringR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 6) Draw the Item Sprite (Custom Radiant Renderer OR White Silhouette <-> Real Full-Color Sprite!)
  if (typeof cfg.drawCustom === 'function') {
    cfg.drawCustom(ctx, drawX, drawY, drawSize, drawSilhouette, ir.t, ir.phase);
  } else {
    const spriteToDraw = drawSilhouette && sil ? sil : img;
    if (spriteToDraw && (spriteToDraw.naturalWidth || spriteToDraw.width)) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      const dx = Math.round(drawX - drawSize / 2);
      const dy = Math.round(drawY - drawSize / 2);
      ctx.drawImage(spriteToDraw, dx, dy, drawSize, drawSize);
      ctx.restore();
    }
  }

  // 7) Reveal firework sparkles
  for (let i = ir.sparks.length - 1; i >= 0; i--) {
    const s = ir.sparks[i];
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vy += 240 * dt;
    s.life -= dt;
    if (s.life <= 0) {
      ir.sparks.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = clamp(s.life / s.maxLife, 0, 1);
    ctx.fillStyle = s.color;
    ctx.fillRect(Math.round(s.x / 2) * 2, Math.round(s.y / 2) * 2, s.size, s.size);
  }
  ctx.globalAlpha = 1;

  // 8) Blazing Pokemon evolution climax white flash!
  if (ir.whiteFlash > 0.01) {
    ctx.fillStyle = `rgba(255, 255, 255, ${ir.whiteFlash.toFixed(3)})`;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}

function getActiveNpcEventScript() {
  return NPC_EVENT_SCRIPTS[state.stage1Npc.eventKey] || NPC_EVENT_SCRIPTS.stage1_intro;
}

function enterStage1NpcSpeechPhase() {
  const s1n = state.stage1Npc;
  if (!s1n.active || s1n.phase === 'speech') return;
  const spec = getActiveNpcEventScript();
  s1n.phase = 'speech';
  s1n.t = 0;
  s1n.typedChars = 0;
  const dlg = document.getElementById('stage1-npc-dialogue-box');
  const spk = document.getElementById('stage1-npc-speaker');
  const pTag = document.getElementById('stage1-npc-portrait-tag');
  const txt = document.getElementById('stage1-npc-dialogue-text');
  const nxt = document.getElementById('stage1-npc-dialogue-next');
  const replayBtn = document.getElementById('btn-s1-npc-replay');
  if (spk) spk.textContent = spec.speaker;
  if (pTag) pTag.textContent = spec.portraitTag || 'GIÀNG A DŨNG';
  if (nxt) nxt.textContent = spec.nextPrompt;
  if (dlg) {
    dlg.classList.remove('hidden');
    dlg.classList.toggle('is-goddess', spec.speakerType === 'goddess');
  }
  if (txt) txt.textContent = '';
  if (replayBtn) replayBtn.classList.remove('hidden');
  if (!s1n.voiceStarted) {
    s1n.voiceStarted = true;
    audio.playNpcClip(s1n.eventKey);
  }
}

function startNpcStageEvent(eventKey, onComplete = null) {
  clearPendingRewardTimer();
  const s1n = state.stage1Npc;
  const spec = NPC_EVENT_SCRIPTS[eventKey] || NPC_EVENT_SCRIPTS.stage1_intro;
  audio.stopBgm(false);
  audio.stopStage1NpcVoice();
  s1n.active = true;
  s1n.eventKey = eventKey;
  s1n.phase = 'idle';
  s1n.t = 0;
  s1n.typedChars = 0;
  s1n.voiceStarted = false;
  s1n.dust = [];
  s1n.onComplete = onComplete;
  const ov = document.getElementById('stage1-npc-overlay');
  const spk = document.getElementById('stage1-npc-speaker');
  const nxt = document.getElementById('stage1-npc-dialogue-next');
  const wave = document.getElementById('stage1-npc-voice-wave');
  if (spk) spk.textContent = spec.speaker;
  if (nxt) nxt.textContent = spec.nextPrompt;
  if (ov) ov.classList.remove('hidden');
  document.body.classList.add('stage1-npc-open');
  if (wave) wave.classList.add('hidden');
  if (stage1NpcCtx) stage1NpcCtx.clearRect(0, 0, VIEW_W, VIEW_H);
  // Classic RPG Option 2: open portrait dialogue box immediately at the bottom without blocking center stage!
  enterStage1NpcSpeechPhase();
}

function startStage1NpcBriefing() {
  startNpcStageEvent('stage1_intro', () => {
    if (state.screen !== 'chapter1') return;
    audio.playGoddessSummon();
    startNpcStageEvent('stage1_goddess', () => {
      if (state.screen === 'chapter1') {
        audio.startBgm('chapter1');
      }
    });
  });
}

function finishStage1NpcBriefing(silent = false, invokeCallback = true) {
  const s1n = state.stage1Npc;
  if (!s1n.active) return;
  const cb = s1n.onComplete;
  s1n.active = false;
  s1n.phase = 'idle';
  s1n.onComplete = null;
  audio.stopStage1NpcVoice();
  const ov = document.getElementById('stage1-npc-overlay');
  const wave = document.getElementById('stage1-npc-voice-wave');
  if (ov) ov.classList.add('hidden');
  document.body.classList.remove('stage1-npc-open');
  if (wave) wave.classList.add('hidden');
  if (!silent) audio.playClick();
  if (invokeCallback && typeof cb === 'function') cb();
}

function advanceStage1NpcBriefing() {
  const s1n = state.stage1Npc;
  if (!s1n.active) return;
  const spec = getActiveNpcEventScript();
  if (s1n.phase === 'walk_in') {
    enterStage1NpcSpeechPhase();
    return;
  }
  if (s1n.phase === 'speech') {
    if (s1n.typedChars < spec.text.length) {
      s1n.typedChars = spec.text.length;
      const txt = document.getElementById('stage1-npc-dialogue-text');
      if (txt) txt.textContent = spec.text;
      return;
    }
    finishStage1NpcBriefing(false, true);
  }
}

function updateAndDrawStage1Npc(dt) {
  const s1n = state.stage1Npc;
  if (!s1n.active) return;
  const spec = getActiveNpcEventScript();
  s1n.t += dt;

  if (stage1NpcCtx) stage1NpcCtx.clearRect(0, 0, VIEW_W, VIEW_H);

  if (s1n.phase === 'speech') {
    if (s1n.typedChars < spec.text.length) {
      s1n.typedChars = Math.min(spec.text.length, s1n.typedChars + dt * 28);
      const txt = document.getElementById('stage1-npc-dialogue-text');
      if (txt) txt.textContent = spec.text.slice(0, Math.floor(s1n.typedChars));
    }
    const talking = audio.isStage1NpcVoicePlaying() || s1n.typedChars < spec.text.length;
    const progress = spec.text.length ? s1n.typedChars / spec.text.length : 1;
    const isGoddess = spec.speakerType === 'goddess';

    // When Thần đảo Giàng Lếu Nhi appears in Stage 1, materialize her hovering mystically above center-stage!
    if (isGoddess && stage1NpcCtx) {
      const ctx = stage1NpcCtx;
      const gx = 504;
      const appear = clamp(s1n.t / 0.42, 0, 1);
      const easeOut = 1 - Math.pow(1 - appear, 3);
      const hoverBob = Math.sin(state.time * 2.8) * 8;
      const gy = Math.round(lerp(275, 382, easeOut) + hoverBob);
      const drawH = Math.round(lerp(228, 282, easeOut));

      // Mystical turquoise-violet goddess aura & orbiting spirit motes
      const auraR = 170 + Math.sin(state.time * 4.2) * 14;
      const g = ctx.createRadialGradient(gx, gy - drawH * 0.48, 12, gx, gy - drawH * 0.48, auraR);
      g.addColorStop(0, `rgba(94, 244, 255, ${(0.34 * easeOut).toFixed(2)})`);
      g.addColorStop(0.5, `rgba(168, 85, 247, ${(0.22 * easeOut).toFixed(2)})`);
      g.addColorStop(1, 'rgba(16, 10, 36, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy - drawH * 0.48, auraR, 0, Math.PI * 2);
      ctx.fill();

      // Soft mystical floating ground glow ring below her feet
      drawSoftEllipseShadow(ctx, gx, 400, Math.round(58 * easeOut), Math.round(13 * easeOut), 0.34);

      // Orbiting pixel spirit embers
      for (let i = 0; i < 8; i++) {
        const ang = state.time * 1.9 + (i * Math.PI * 2) / 8;
        const px = Math.round(gx + Math.cos(ang) * (88 + (i % 2) * 26));
        const py = Math.round(gy - drawH * 0.46 + Math.sin(ang * 1.3) * 62);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(94, 244, 255, 0.85)' : 'rgba(216, 140, 255, 0.82)';
        ctx.fillRect(px, py, 5, 5);
      }

      // Draw animated 8-frame Thần đảo Giàng Lếu Nhi tribal goddess sprite!
      ctx.save();
      ctx.globalAlpha = easeOut;
      const gFrame = getGoddessAnimFrame(progress, talking, s1n.t, s1n.eventKey);
      drawGoddessFrame(ctx, gFrame, gx, gy, drawH);
      ctx.restore();

      // Dramatic cyan-violet summoning flash on initial materialization (first 0.35s)
      if (s1n.t < 0.35) {
        const fl = (1 - s1n.t / 0.35) * 0.52;
        ctx.fillStyle = `rgba(120, 248, 255, ${fl.toFixed(3)})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      }
    }

    const portraitFrame = isGoddess
      ? getGoddessAnimFrame(progress, talking, s1n.t, s1n.eventKey)
      : getNpcStagePortraitFrame(s1n.eventKey, progress, talking, s1n.t);
    drawNpcRpgPortrait('stage1-npc-portrait-canvas', 'stage1-npc-portrait-frame', portraitFrame, talking, state.time, spec.speakerType || 'dung');
    const wave = document.getElementById('stage1-npc-voice-wave');
    if (wave) wave.classList.toggle('hidden', !audio.isStage1NpcVoicePlaying());
  }
}

function drawSoftEllipseShadow(ctx, cx, cy, rx, ry, alpha = 0.52) {
  if (rx <= 1 || ry <= 1) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * 0.14, 0, 0, rx);
  g.addColorStop(0, `rgba(10, 8, 14, ${alpha.toFixed(2)})`);
  g.addColorStop(0.58, `rgba(10, 8, 14, ${(alpha * 0.62).toFixed(2)})`);
  g.addColorStop(0.84, `rgba(10, 8, 14, ${(alpha * 0.2).toFixed(2)})`);
  g.addColorStop(1, 'rgba(10, 8, 14, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function goBackToStageSelectFromOutro() {
  audio.playStart();
  setTimeout(() => {
    switchScreenWithWipe('chapters', () => {
      audio.startBgm('menu');
      enterStageSelect();
    });
  }, 120);
}

function triggerStage1RewardAndOutro() {
  if (state.boatQuiz.outroTriggered) return;
  state.boatQuiz.outroTriggered = true;
  if (state.boatQuiz.quizOpen) closeQuizOverlay(true);
  closeStageTutorial(true);
  state.pendingClearedStages.add(1);
  if (state.orion.lit + state.orion.pending < 3) {
    state.orion.pending += 1;
  }

  // Stage 1 Finale Sequence:
  // 1) Thần đảo Giàng Lếu Nhi congratulates & restores stamina ->
  // 2) Pokemon Reveal #1: Bình Năng Lượng Pin (+ heal all TLs to 10/10) ->
  // 3) Thần đảo Giàng Lếu Nhi bestows a powerful weapon ->
  // 4) Pokemon Reveal #2: 4 Đốm Sáng Rực Rỡ ->
  // 5) Giàng A Dũng Stage 1 Outro -> Stage Select
  audio.playGoddessSummon();
  startNpcStageEvent('stage1_goddess_outro1', () => {
    // Restore every Team Leader's stamina back to full 10/10 HP!
    state.chars.forEach((ch) => {
      ch.hp = ch.maxHp;
      ch.charredTimer = 0;
      refreshHudRow(ch.id, false);
    });
    updateTeamBanners();

    startPokemonItemReveal('health_potion', () => {
      audio.playGoddessSummon();
      startNpcStageEvent('stage1_goddess_outro2', () => {
        startPokemonItemReveal('four_light_orbs', () => {
          goBackToStageSelectFromOutro();
        });
      });
    });
  });
}

function triggerStage2RewardAndOutro() {
  if (state.stage2.outroTriggered) return;
  state.stage2.outroTriggered = true;
  state.stage2.running = false;
  closeStageTutorial(true);
  state.pendingClearedStages.add(2);
  if (state.orion.lit + state.orion.pending < 3) {
    state.orion.pending += 1;
  }
  startPokemonItemReveal('translation_bread', () => {
    startStage2VillageGateOutro(() => {
      goBackToStageSelectFromOutro();
    });
  });
}

const NPC_JEEP_START = { x: 642, y: 422, scale: 0.16 };
const NPC_JEEP_PARK  = { x: 420, y: 540, scale: 0.80 };
const NPC_STAND_DEST = { x: 672, y: 556 };

function enterNpcSpeechPhase() {
  const ni = state.npcIntro;
  if (ni.phase === 'speech') return;
  ni.phase = 'speech';
  ni.t = 0;
  ni.typedChars = 0;
  const dlg = document.getElementById('npc-dialogue-box');
  const txt = document.getElementById('npc-dialogue-text');
  const replayBtn = document.getElementById('btn-npc-replay');
  if (dlg) dlg.classList.remove('hidden');
  if (txt) txt.textContent = '';
  if (replayBtn) replayBtn.classList.remove('hidden');
  if (!ni.voiceStarted) {
    ni.voiceStarted = true;
    audio.playNpcIntroVoice();
  }
}

function startNpcIntroCutscene() {
  const ni = state.npcIntro;
  audio.stopBgm(false);
  audio.stopNpcIntroVoice();
  ni.phase = 'jeep_drive';
  ni.t = 0;
  ni.brakePlayed = false;
  ni.voiceStarted = false;
  ni.typedChars = 0;
  ni.dust = [];
  ni.shake = 0;
  ni.exiting = false;
  ni.fireflies = Array.from({ length: 22 }, () => ({
    x: Math.random() * VIEW_W,
    y: 120 + Math.random() * 440,
    phase: Math.random() * Math.PI * 2,
    vy: -8 - Math.random() * 14,
    color: Math.random() < 0.65 ? '#ffe26a' : '#7cf2ff',
  }));
  const dlg = document.getElementById('npc-dialogue-box');
  const replayBtn = document.getElementById('btn-npc-replay');
  const wave = document.getElementById('npc-voice-wave');
  if (dlg) dlg.classList.add('hidden');
  if (replayBtn) replayBtn.classList.add('hidden');
  if (wave) wave.classList.add('hidden');
  audio.playJeepDrive();
}

function finishNpcIntroToSelect(triggerEl = null) {
  const ni = state.npcIntro;
  if (ni.exiting) return;
  ni.exiting = true;
  audio.stopNpcIntroVoice();
  audio.playStart();
  audio.startBgm('menu');
  if (triggerEl) {
    triggerButtonFX(triggerEl, ['#ffe26a', '#5cff9a', '#2cf6ff', '#ffffff']);
  }
  setTimeout(() => switchScreenWithWipe('select', () => {
    ni.phase = 'idle';
    ni.exiting = false;
    buildPlayerSelectGrid();
    refreshPlayerSelectUi();
  }), 140);
}

function advanceNpcIntro() {
  const ni = state.npcIntro;
  if (ni.exiting) return;
  if (ni.phase === 'jeep_drive' || ni.phase === 'step_out') {
    enterNpcSpeechPhase();
    return;
  }
  if (ni.phase === 'speech') {
    if (ni.typedChars < NPC_INTRO_SPEECH.length) {
      ni.typedChars = NPC_INTRO_SPEECH.length;
      const txt = document.getElementById('npc-dialogue-text');
      if (txt) txt.textContent = NPC_INTRO_SPEECH;
      return;
    }
    finishNpcIntroToSelect(null);
  }
}

function updateAndDrawNpcIntro(dt) {
  if (!npcIntroCtx) return;
  const ctx = npcIntroCtx;
  const ni = state.npcIntro;
  ni.t += dt;
  if (ni.shake > 0) ni.shake = Math.max(0, ni.shake - dt * 22);

  const DRIVE_DUR = 2.15;
  const STEP_DUR = 1.25;

  let jeepX = NPC_JEEP_PARK.x;
  let jeepY = NPC_JEEP_PARK.y;
  let jeepScale = NPC_JEEP_PARK.scale;
  let jeepBounce = 0;
  let jeepTilt = 0;

  if (ni.phase === 'jeep_drive') {
    const p = clamp(ni.t / DRIVE_DUR, 0, 1);
    const e = 1 - Math.pow(1 - p, 3); // Fast race-in -> dramatic off-road brake deceleration!
    jeepX = lerp(NPC_JEEP_START.x, NPC_JEEP_PARK.x, e);
    jeepY = lerp(NPC_JEEP_START.y, NPC_JEEP_PARK.y, e);
    jeepScale = lerp(NPC_JEEP_START.scale, NPC_JEEP_PARK.scale, e);
    jeepBounce = Math.sin(ni.t * 30) * 6 * jeepScale * (1 - p * 0.55);
    if (p > 0.76) {
      const bp = (p - 0.76) / 0.24;
      jeepTilt = Math.sin(bp * Math.PI) * 0.055; // Nose-dip braking!
    }
    if (!ni.brakePlayed && p >= 0.78) {
      ni.brakePlayed = true;
      ni.shake = 6.5;
      audio.playJeepBrake();
      for (let k = 0; k < 18; k++) {
        ni.dust.push({
          x: jeepX - 110 + (Math.random() - 0.5) * 190,
          y: jeepY - 8 + (Math.random() - 0.5) * 26,
          vx: -70 - Math.random() * 120,
          vy: -22 - Math.random() * 64,
          size: 8 + Math.floor(Math.random() * 10),
          life: 0.65 + Math.random() * 0.35,
          maxLife: 1.0,
          color: k % 2 === 0 ? '#e6c58f' : '#c99b63',
        });
      }
    }
    if (Math.random() < dt * 34) {
      ni.dust.push({
        x: jeepX - 90 * jeepScale + (Math.random() - 0.5) * 80 * jeepScale,
        y: jeepY - 6 * jeepScale,
        vx: -40 - Math.random() * 80 * jeepScale,
        vy: -18 - Math.random() * 42 * jeepScale,
        size: Math.max(4, Math.round((6 + Math.random() * 8) * jeepScale)),
        life: 0.52,
        maxLife: 0.52,
        color: Math.random() < 0.5 ? '#e8cc9c' : '#cfa26a',
      });
    }
    if (p >= 1) {
      ni.phase = 'step_out';
      ni.t = 0;
      audio.playClick();
    }
  } else if (ni.phase === 'step_out') {
    const p = clamp(ni.t / STEP_DUR, 0, 1);
    if (Math.random() < dt * 10) {
      const e = easeInOutCubic(p);
      const nx = lerp(468, NPC_STAND_DEST.x, e);
      const ny = lerp(546, NPC_STAND_DEST.y, e);
      ni.dust.push({
        x: nx - 12,
        y: ny - 4,
        vx: -25 - Math.random() * 20,
        vy: -14 - Math.random() * 16,
        size: 6,
        life: 0.36,
        maxLife: 0.36,
        color: '#e6c58f',
      });
    }
    if (p >= 1) {
      enterNpcSpeechPhase();
    }
  } else if (ni.phase === 'speech') {
    if (ni.typedChars < NPC_INTRO_SPEECH.length) {
      ni.typedChars = Math.min(NPC_INTRO_SPEECH.length, ni.typedChars + dt * 28);
      const txt = document.getElementById('npc-dialogue-text');
      if (txt) txt.textContent = NPC_INTRO_SPEECH.slice(0, Math.floor(ni.typedChars));
    }
    const wave = document.getElementById('npc-voice-wave');
    if (wave) wave.classList.toggle('hidden', !audio.isNpcVoicePlaying());
  }

  for (let i = ni.dust.length - 1; i >= 0; i--) {
    const d = ni.dust[i];
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.life -= dt;
    if (d.life <= 0) ni.dust.splice(i, 1);
  }

  // Render scene
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (ni.shake > 0.2) {
    ctx.translate((Math.random() - 0.5) * ni.shake * 2, (Math.random() - 0.5) * ni.shake * 1.4);
  }

  if (assets.npcJungleBg && assets.npcJungleBg.naturalWidth) {
    ctx.drawImage(assets.npcJungleBg, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = '#183024';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  // Ambient floating jungle sunlight motes
  for (const f of ni.fireflies) {
    f.y += f.vy * dt;
    if (f.y < 70) { f.y = 540; f.x = Math.random() * VIEW_W; }
    ctx.fillStyle = f.color;
    ctx.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(state.time * 3 + f.phase));
    ctx.fillRect(Math.round(f.x / 2) * 2, Math.round(f.y / 2) * 2, 4, 4);
  }
  ctx.globalAlpha = 1;

  // Soft rounded ground shadow beneath the Jeep
  drawSoftEllipseShadow(ctx, jeepX, jeepY + 4 * jeepScale, Math.round(250 * jeepScale), Math.round(34 * jeepScale), 0.52);

  // Jumanji Expedition Jeep (driving with Danh Chột -> empty parked Jeep!)
  const jeepImg = ni.phase === 'jeep_drive' ? assets.npcJeepDriving : assets.npcJeepParked;
  if (jeepImg && jeepImg.naturalWidth) {
    const jw = Math.round(jeepImg.naturalWidth * jeepScale);
    const jh = Math.round(jeepImg.naturalHeight * jeepScale);
    ctx.save();
    ctx.translate(Math.round(jeepX), Math.round(jeepY + jeepBounce));
    if (jeepTilt) ctx.rotate(jeepTilt);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(jeepImg, -Math.round(jw / 2), -jh + Math.round(28 * jeepScale), jw, jh);
    ctx.restore();
  }

  // Chunky Hi-Bit pixel dirt/dust clouds
  for (const d of ni.dust) {
    ctx.fillStyle = d.color;
    ctx.globalAlpha = clamp(d.life / d.maxLife, 0, 1) * 0.85;
    ctx.fillRect(Math.round(d.x / 2) * 2, Math.round(d.y / 2) * 2, d.size, d.size);
  }
  ctx.globalAlpha = 1;

  // NPC Danh Chột stepping out of Jeep -> standing dead-center welcoming players!
  if ((ni.phase === 'step_out' || ni.phase === 'speech') && assets.npcDanhChotSheet && assets.npcDanhChotSheet.naturalWidth) {
    let nx = NPC_STAND_DEST.x;
    let ny = NPC_STAND_DEST.y;
    let drawH = 294;
    let npcFrame = 'idle';
    let hopY = 0;

    if (ni.phase === 'step_out') {
      const p = clamp(ni.t / STEP_DUR, 0, 1);
      if (p < 0.25) {
        // Hopping lightly down from the Jeep cab step onto the dirt!
        const hp = p / 0.25;
        nx = lerp(442, 486, hp);
        ny = lerp(505, 548, hp);
        hopY = -Math.sin(hp * Math.PI) * 34;
        drawH = lerp(245, 286, hp);
        npcFrame = 'hop_down';
      } else {
        // Brisk confident stride out to exact center screen!
        const wp = (p - 0.25) / 0.75;
        const e = easeInOutCubic(wp);
        nx = lerp(486, NPC_STAND_DEST.x, e);
        ny = lerp(548, NPC_STAND_DEST.y, e);
        drawH = lerp(286, 294, e);
        const walkSeq = ['walk0', 'walk1', 'walk2', 'walk3'];
        npcFrame = walkSeq[Math.floor(ni.t * 8.5) % 4];
        hopY = -Math.abs(Math.sin(ni.t * 13)) * 8;
      }
    } else {
      // Speaking center-stage: natural calm talk gestures + synced RPG close-up portrait
      const talking = audio.isNpcVoicePlaying() || ni.typedChars < NPC_INTRO_SPEECH.length;
      const speechP = NPC_INTRO_SPEECH.length ? ni.typedChars / NPC_INTRO_SPEECH.length : 1;
      if (!talking && speechP >= 1) npcFrame = 'point_forward';
      else if (speechP < 0.12) npcFrame = 'salute';
      else if (speechP > 0.82 && speechP < 0.95) npcFrame = 'cheer';
      else npcFrame = talking ? getNpcTalkingFrame(ni.t) : 'idle';
      hopY = talking ? Math.sin(state.time * 3.2) * 1.5 : Math.sin(state.time * 2.0) * 1.2;
      drawNpcRpgPortrait('npc-intro-portrait-canvas', 'npc-intro-portrait-frame', npcFrame, talking, state.time);
    }

    // Soft rounded elliptical contact shadow under Danh Chột's boots
    drawSoftEllipseShadow(ctx, nx, ny - 2, 64, 15, 0.52);
    drawNpcFrame(ctx, npcFrame, nx, ny + hopY, drawH);
  }

  ctx.restore();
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

const preselectCanvas = document.getElementById('preselect-canvas');
const preselectCtx = preselectCanvas ? preselectCanvas.getContext('2d') : null;
if (preselectCtx) preselectCtx.imageSmoothingEnabled = false;

const selectCanvas = document.getElementById('select-canvas');
const selectCtx = selectCanvas ? selectCanvas.getContext('2d') : null;
if (selectCtx) selectCtx.imageSmoothingEnabled = false;

const selectPreviewCanvas = document.getElementById('select-preview-canvas');
const selectPreviewCtx = selectPreviewCanvas ? selectPreviewCanvas.getContext('2d') : null;
if (selectPreviewCtx) selectPreviewCtx.imageSmoothingEnabled = false;

function getActiveRoster() {
  const pool = getVisibleSelectRoster();
  if (pool.length === 0) {
    const full = getRegionRoster();
    return full.length > 0 ? [full[0]] : [ROSTER[0]];
  }
  const chosen = pool.filter((r) => state.selectedIds.has(r.id));
  return chosen.length > 0 ? chosen : [pool[0]];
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

const USE_SPRITE_INTRO_BLACKHOLE = false; // Reverted to original procedural Hi-Bit black hole

function drawHiBitBlackHole(ctx, cx, cy, R, t, alpha = 1, flashAmt = 0) {
  if (R <= 4 || alpha <= 0.01) return;
  if (USE_SPRITE_INTRO_BLACKHOLE && assets.introBlackHoleSheet && assets.introBlackHoleSheet.naturalWidth) {
    const outerImg = assets.introBlackHoleSheet;
    const innerSheet = assets.introBlackHole4f;
    const size = Math.round(R * 3.15);

    // Organic breathing squash-and-stretch + differential multi-layer swirl (NOT a rigid spinning pinwheel!)
    const wobbleX = 1 + Math.sin(t * 7.2) * 0.045;
    const wobbleY = 1 - Math.sin(t * 7.2) * 0.045;
    const outerSpin = t * 1.45;
    const innerSpin = t * 3.1 + Math.sin(t * 5.0) * 0.18;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    ctx.translate(Math.round(cx), Math.round(cy));
    if (flashAmt > 0.02) {
      ctx.filter = `brightness(${(1 + flashAmt * 1.35).toFixed(2)}) saturate(${(1 + flashAmt * 0.45).toFixed(2)})`;
    }

    // Layer 1: Full-res 1024x1024 outer galactic spiral arms (majestic slower swirl + organic gravitational wobble)
    ctx.save();
    ctx.scale(wobbleX, wobbleY);
    ctx.rotate(outerSpin);
    ctx.drawImage(outerImg, -Math.round(size / 2), -Math.round(size / 2), size, size);
    ctx.restore();

    // Layer 2: 4-frame animated Nano Banana plasma vortex churning faster in additive glow over the accretion disk!
    if (innerSheet && innerSheet.naturalWidth) {
      const fCount = 4;
      const fW = Math.floor(innerSheet.naturalWidth / fCount);
      const fH = innerSheet.naturalHeight;
      const fIdx = Math.floor(t * 8.5) % fCount;
      const innerSize = Math.round(size * (0.78 + Math.sin(t * 11) * 0.035));
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * (0.58 + flashAmt * 0.35);
      ctx.scale(wobbleY, wobbleX);
      ctx.rotate(innerSpin);
      ctx.drawImage(innerSheet, fIdx * fW, 0, fW, fH, -Math.round(innerSize / 2), -Math.round(innerSize / 2), innerSize, innerSize);
      ctx.restore();
    }

    // Layer 3: Pulsing crisp pixel singularity core + spiraling cosmic sparks being sucked into the vortex!
    const coreR = Math.max(8, Math.round(R * (0.42 + Math.sin(t * 13) * 0.03)));
    ctx.fillStyle = '#05030d';
    ctx.fillRect(-coreR, -coreR, coreR * 2, coreR * 2);
    ctx.fillRect(-Math.round(coreR * 1.18), -Math.round(coreR * 0.72), Math.round(coreR * 2.36), Math.round(coreR * 1.44));
    ctx.fillRect(-Math.round(coreR * 0.72), -Math.round(coreR * 1.18), Math.round(coreR * 1.44), Math.round(coreR * 2.36));

    // Spiraling pixel plasma streaks orbiting & pulling into the event horizon
    for (let i = 0; i < 18; i++) {
      const cycle = (t * 0.9 + i / 18) % 1;
      const dist = lerp(size * 0.48, coreR * 0.9, cycle);
      const ang = i * 2.399 + t * (2.4 + cycle * 3.8);
      const sx = Math.round((Math.cos(ang) * dist) / 4) * 4;
      const sy = Math.round((Math.sin(ang) * dist) / 4) * 4;
      const sz = cycle > 0.65 ? 4 : 6;
      ctx.fillStyle = i % 3 === 0 ? '#2cf6ff' : i % 3 === 1 ? '#ffe26a' : '#d59bff';
      ctx.globalAlpha = alpha * Math.sin(cycle * Math.PI) * 0.92;
      ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz);
    }

    ctx.filter = 'none';
    ctx.restore();
    return;
  }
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

function drawPreselectScene(dt) {
  if (!preselectCtx) return;
  const g = preselectCtx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#0a0717');
  g.addColorStop(0.52, '#161133');
  g.addColorStop(1, '#090714');
  preselectCtx.fillStyle = g;
  preselectCtx.fillRect(0, 0, VIEW_W, VIEW_H);

  preselectCtx.strokeStyle = 'rgba(44, 246, 255, 0.08)';
  preselectCtx.lineWidth = 1;
  for (let x = 0; x < VIEW_W; x += 48) {
    preselectCtx.beginPath();
    preselectCtx.moveTo(x, 0);
    preselectCtx.lineTo(x, VIEW_H);
    preselectCtx.stroke();
  }
  for (let y = 0; y < VIEW_H; y += 48) {
    preselectCtx.beginPath();
    preselectCtx.moveTo(0, y);
    preselectCtx.lineTo(VIEW_W, y);
    preselectCtx.stroke();
  }

  for (const f of state.menuFireflies) {
    f.y -= 12 * dt;
    if (f.y < 0) f.y = VIEW_H;
    preselectCtx.fillStyle = f.color;
    preselectCtx.globalAlpha = 0.5;
    preselectCtx.fillRect(Math.round(f.x), Math.round(f.y), 4, 4);
  }
  preselectCtx.globalAlpha = 1;
}

function getPreselectedRfmSet(region = state.selectedRegion) {
  if (!state.preselectedRfmSlugsByRegion[region]) {
    state.preselectedRfmSlugsByRegion[region] = new Set();
  }
  return state.preselectedRfmSlugsByRegion[region];
}

function buildPreselectGrid() {
  const grid = document.getElementById('preselect-grid');
  const rfmGrid = document.getElementById('preselect-rfm-grid');
  const trainerGrid = document.getElementById('preselect-trainer-grid');
  if (!grid) return;
  grid.innerHTML = '';
  if (rfmGrid) rfmGrid.innerHTML = '';
  if (trainerGrid) trainerGrid.innerHTML = '';

  const regionRoster = getRegionRoster();
  const preSet = getPreselectedIdSet();
  const allRfms = STAGE2_CAPTIVES_BY_REGION[state.selectedRegion] || [];
  const rfmSet = getPreselectedRfmSet();
  const regionTrainers = getRegionTrainers();

  if (trainerGrid) {
    if (regionTrainers.length === 0) {
      trainerGrid.innerHTML = `<div class="preselect-trainer-empty">Tạm để trống (${state.selectedRegion}) • Dùng tạm sprite <strong>Thầy Mo Kiên</strong> khi chạy thử</div>`;
    } else {
      if (!regionTrainers.some((t) => t.id === state.selectedTrainerByRegion[state.selectedRegion])) {
        state.selectedTrainerByRegion[state.selectedRegion] = regionTrainers[0].id;
      }
      regionTrainers.forEach((tr) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'select-hero-card preselect-trainer-card';
        btn.id = `preselect-trainer-${tr.id}`;
        btn.style.setProperty('--hero-color', tr.color);
        const avatarHtml = tr.portraitSrc
          ? `<img src="${tr.portraitSrc}" alt="Trainer ${tr.name}" />`
          : `<div class="trainer-placeholder-avatar" title="Tạm dùng sprite Kiên">🪶</div>`;
        btn.innerHTML = `
          <div class="select-hero-portrait">
            ${avatarHtml}
            <span class="select-check-seal" id="preselect-trainer-seal-${tr.id}">✓</span>
          </div>
          <div class="select-hero-info">
            <div class="select-hero-name">TRAINER ${tr.name.toUpperCase()}</div>
            <div class="select-hero-badge" id="preselect-trainer-badge-${tr.id}">★ ĐANG CHỌN</div>
          </div>
        `;
        btn.addEventListener('mouseenter', () => {
          audio.playHover();
        });
        btn.addEventListener('click', () => {
          state.selectedTrainerByRegion[state.selectedRegion] = tr.id;
          audio.playSelectToggle(true);
          triggerButtonFX(btn, [tr.color, '#ffe26a', '#5cff9a', '#ffffff']);
          refreshPreselectUi();
        });
        trainerGrid.appendChild(btn);
      });
    }
  }

  if (rfmGrid) {
    allRfms.forEach((rfm) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'select-hero-card preselect-rfm-card';
      btn.id = `preselect-rfm-${rfm.slug}`;
      btn.style.setProperty('--hero-color', rfm.color);
      const isFullSprite = !rfm.portraitSrc;
      const imgSrc = rfm.portraitSrc || `./assets/stage2_${rfm.slug}_free.png?v=74`;
      btn.innerHTML = `
        <div class="select-hero-portrait">
          <img src="${imgSrc}" alt="${rfm.name}" class="${isFullSprite ? 'is-full-sprite' : ''}" />
          <span class="select-check-seal" id="preselect-rfm-seal-${rfm.slug}">✓</span>
        </div>
        <div class="select-hero-info">
          <div class="select-hero-name">${rfm.name}</div>
          <div class="select-hero-badge" id="preselect-rfm-badge-${rfm.slug}">✓ XUẤT HIỆN</div>
        </div>
      `;

      btn.addEventListener('mouseenter', () => {
        audio.playHover();
      });

      btn.addEventListener('click', () => {
        if (rfmSet.has(rfm.slug)) {
          rfmSet.delete(rfm.slug);
          audio.playSelectToggle(false);
          triggerButtonFX(btn, ['#7f76a8', '#ffffff']);
        } else {
          rfmSet.add(rfm.slug);
          audio.playSelectToggle(true);
          triggerButtonFX(btn, [rfm.color, '#5cff9a', '#fff59d', '#ffffff']);
        }
        refreshPreselectUi();
      });

      rfmGrid.appendChild(btn);
    });
  }

  regionRoster.forEach((hero) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'select-hero-card preselect-card';
    btn.id = `preselect-card-${hero.id}`;
    btn.style.setProperty('--hero-color', hero.color);
    btn.innerHTML = `
      <div class="select-hero-portrait">
        <img src="${hero.portraitSrc}" alt="${hero.tag}" />
        <span class="select-check-seal" id="preselect-seal-${hero.id}">✓</span>
      </div>
      <div class="select-hero-info">
        <div class="select-hero-name">${hero.tag}</div>
        <div class="select-hero-role">${hero.role}</div>
        <div class="select-hero-badge" id="preselect-badge-${hero.id}">✓ XUẤT HIỆN</div>
      </div>
    `;

    btn.addEventListener('mouseenter', () => {
      audio.playHover();
    });

    btn.addEventListener('click', () => {
      if (preSet.has(hero.id)) {
        preSet.delete(hero.id);
        state.selectedIds.delete(hero.id);
        audio.playSelectToggle(false);
        triggerButtonFX(btn, ['#7f76a8', '#ffffff']);
      } else {
        preSet.add(hero.id);
        audio.playSelectToggle(true);
        triggerButtonFX(btn, [hero.color, '#5cff9a', '#fff59d', '#ffffff']);
      }
      refreshPreselectUi();
    });

    grid.appendChild(btn);
  });

  refreshPreselectUi();
}

function refreshPreselectUi() {
  const regionRoster = getRegionRoster();
  const preSet = getPreselectedIdSet();
  const allRfms = STAGE2_CAPTIVES_BY_REGION[state.selectedRegion] || [];
  const rfmSet = getPreselectedRfmSet();

  document.querySelectorAll('.preselect-region-tab').forEach((tab) => {
    const active = tab.dataset.region === state.selectedRegion;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  allRfms.forEach((rfm) => {
    const card = document.getElementById(`preselect-rfm-${rfm.slug}`);
    const seal = document.getElementById(`preselect-rfm-seal-${rfm.slug}`);
    const badge = document.getElementById(`preselect-rfm-badge-${rfm.slug}`);
    const isIn = rfmSet.has(rfm.slug);
    if (card) card.classList.toggle('is-unselected', !isIn);
    if (seal) seal.textContent = isIn ? '✓' : '✕';
    if (badge) badge.textContent = isIn ? '✓ XUẤT HIỆN' : '✕ ẨN';
  });

  regionRoster.forEach((hero) => {
    const card = document.getElementById(`preselect-card-${hero.id}`);
    const seal = document.getElementById(`preselect-seal-${hero.id}`);
    const badge = document.getElementById(`preselect-badge-${hero.id}`);
    const isIn = preSet.has(hero.id);
    if (card) card.classList.toggle('is-unselected', !isIn);
    if (seal) seal.textContent = isIn ? '✓' : '✕';
    if (badge) badge.textContent = isIn ? '✓ XUẤT HIỆN' : '✕ ẨN';
  });

  const regionTrainers = getRegionTrainers();
  const activeTrainer = getActiveTrainer();
  regionTrainers.forEach((tr) => {
    const card = document.getElementById(`preselect-trainer-${tr.id}`);
    const seal = document.getElementById(`preselect-trainer-seal-${tr.id}`);
    const badge = document.getElementById(`preselect-trainer-badge-${tr.id}`);
    const isPicked = state.selectedTrainerByRegion[state.selectedRegion] === tr.id;
    if (card) card.classList.toggle('is-unselected', !isPicked);
    if (seal) seal.textContent = isPicked ? '✓' : '○';
    if (badge) {
      badge.textContent = isPicked
        ? (tr.placeholder ? '★ CHỌN (SPRITE KIÊN)' : '★ ĐANG CHỌN')
        : (tr.placeholder ? 'TẠM TRỐNG' : 'CHỌN');
    }
  });

  const nTl = preSet.size;
  const nRfm = rfmSet.size;
  const valid = nTl > 0 && nRfm > 0;
  const countEl = document.getElementById('preselect-count-pill');
  const warnEl = document.getElementById('preselect-warning');
  const confirmBtn = document.getElementById('btn-preselect-confirm');
  const trLabel = activeTrainer.isFallback ? 'TẠM (KIÊN)' : activeTrainer.name.toUpperCase();
  if (countEl) countEl.textContent = `XUẤT HIỆN (${state.selectedRegion}): ${nTl}/${regionRoster.length} TL • ${nRfm}/${allRfms.length} RFM • TRAINER: ${trLabel}`;
  if (warnEl && valid) warnEl.classList.add('hidden');
  if (confirmBtn) confirmBtn.classList.toggle('is-disabled', !valid);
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
    const regionPool = getVisibleSelectRoster();
    if (regionPool.length === 0) {
      selectPreviewCtx.clearRect(0, 0, pw, ph);
      const pedY = ph - 32;
      selectPreviewCtx.save();
      selectPreviewCtx.strokeStyle = '#4e588c';
      selectPreviewCtx.lineWidth = 3;
      selectPreviewCtx.setLineDash([8, 8]);
      selectPreviewCtx.beginPath();
      selectPreviewCtx.ellipse(pw / 2, pedY, 70, 16, 0, 0, Math.PI * 2);
      selectPreviewCtx.stroke();
      selectPreviewCtx.restore();
      return;
    }
    const hero = regionPool.find((r) => r.id === state.selectPreviewId) || regionPool[0];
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
      frameKey = Math.floor(state.time * 2.0) % 2 === 0 ? 'talk' : 'idle_alt';
      bobY = -Math.abs(Math.sin(state.time * 5)) * 3;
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

  const regionRoster = getVisibleSelectRoster();
  grid.classList.toggle('is-dense', regionRoster.length > 9);
  if (regionRoster.length > 0 && !regionRoster.some((r) => r.id === state.selectPreviewId)) {
    state.selectPreviewId = regionRoster[0].id;
  }
  regionRoster.forEach((hero) => {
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
  const fullRegionRoster = getRegionRoster();
  const regionRoster = getVisibleSelectRoster();
  const hasRoster = regionRoster.length > 0;
  const grid = document.getElementById('player-select-grid');
  const emptyEl = document.getElementById('region-empty-state');
  const emptyTitle = document.getElementById('region-empty-title');
  const emptyDesc = document.getElementById('region-empty-desc');
  const btnAll = document.getElementById('btn-select-all');
  const btnNone = document.getElementById('btn-select-none');
  const preselectBadge = document.getElementById('select-preselect-badge');

  document.querySelectorAll('.select-region-tab').forEach((tab) => {
    const active = tab.dataset.region === state.selectedRegion;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  if (preselectBadge) {
    preselectBadge.textContent = `BƯỚC 2/2 • HIỂN THỊ ${regionRoster.length}/${fullRegionRoster.length}`;
  }

  if (grid) grid.classList.toggle('hidden', !hasRoster);
  if (emptyEl) emptyEl.classList.toggle('hidden', hasRoster);
  if (!hasRoster && emptyTitle && emptyDesc) {
    emptyTitle.textContent = `VÙNG ${state.selectedRegion} • CHƯA CÓ NHÂN VẬT`;
    emptyDesc.innerHTML = `Danh sách nhân vật cho vùng <strong>${state.selectedRegion}</strong> tạm thời đang trống.<br />Vui lòng chọn <strong>Vùng R1</strong> hoặc <strong>Vùng R4</strong> để bắt đầu!`;
  }
  if (btnAll) btnAll.disabled = !hasRoster;
  if (btnNone) btnNone.disabled = !hasRoster;

  regionRoster.forEach((hero) => {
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

  const focused = regionRoster.find((r) => r.id === state.selectPreviewId) || regionRoster[0];
  const focusedIn = focused ? state.selectedIds.has(focused.id) : false;
  const nameEl = document.getElementById('select-preview-name');
  const roleEl = document.getElementById('select-preview-role');
  const statusEl = document.getElementById('select-preview-status');
  const countEl = document.getElementById('select-count-pill');
  const warnEl = document.getElementById('select-warning');
  const confirmBtn = document.getElementById('btn-select-confirm');

  if (!hasRoster || !focused) {
    if (nameEl) {
      nameEl.textContent = `VÙNG ${state.selectedRegion}`;
      nameEl.style.color = '#ffe26a';
    }
    if (roleEl) roleEl.textContent = 'CHƯA CÓ NHÂN VẬT';
    if (statusEl) {
      statusEl.textContent = '○ ĐANG BỎ TRỐNG';
      statusEl.classList.add('is-out');
    }
  } else {
    if (nameEl) {
      nameEl.textContent = focused.tag;
      nameEl.style.color = focusedIn ? focused.color : '#a49ec4';
    }
    if (roleEl) roleEl.textContent = focused.role;
    if (statusEl) {
      statusEl.textContent = focusedIn ? '✓ ĐANG THAM GIA' : '○ KHÔNG THAM GIA';
      statusEl.classList.toggle('is-out', !focusedIn);
    }
  }
  const n = state.selectedIds.size;
  if (countEl) countEl.textContent = `ĐÃ CHỌN (${state.selectedRegion}): ${n} / ${regionRoster.length} THÀNH VIÊN`;
  if (warnEl && n > 0) warnEl.classList.add('hidden');
  if (confirmBtn) confirmBtn.classList.toggle('is-disabled', n === 0 || !hasRoster);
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
const ORION_CX = 248;
const ORION_CY = 228;
const ORION_SX = 146;
const ORION_SY = 108;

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

// Iconic Orion hunter dotted constellation lines (drawn progressively when returning from Stage 3!)
const ORION_CONNECT_LINES = [
  ['alnitak', 'alnilam'],
  ['alnilam', 'mintaka'],
  ['alnitak', 'saiph'],
  ['mintaka', 'rigel'],
  ['alnitak', 'betelgeuse'],
  ['mintaka', 'bellatrix'],
  ['betelgeuse', 'bellatrix'],
  ['betelgeuse', 'meissa'],
  ['meissa', 'bellatrix'],
  ['betelgeuse', 'elbow'],
  ['elbow', 'clubBotL'],
  ['clubBotL', 'clubTopL'],
  ['clubTopL', 'clubTopR'],
  ['clubTopR', 'clubRight'],
  ['clubRight', 'clubBotL'],
  ['clubRight', 'elbow'],
  ['bellatrix', 'bowGrip'],
  ['bow0', 'bow1'],
  ['bow1', 'bow2'],
  ['bow2', 'bowGrip'],
  ['bowGrip', 'bow4'],
  ['bow4', 'bow5'],
  ['bow5', 'bow6'],
];

function drawOrionDottedLines(ctx, progress) {
  if (progress <= 0) return;
  const total = ORION_CONNECT_LINES.length;
  const clampedP = clamp(progress, 0, 1);

  ctx.save();
  ORION_CONNECT_LINES.forEach(([kA, kB], idx) => {
    const segStart = (idx / total) * 0.78;
    const segLen = 0.22;
    const t = clamp((clampedP - segStart) / segLen, 0, 1);
    if (t <= 0) return;

    const a = getOrionPt(kA);
    const b = getOrionPt(kB);
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const step = 7; // Crisp dotted pixel spacing matching reference Orion star-chart!
    const count = Math.max(2, Math.floor(dist / step));
    const maxDot = Math.floor(count * t);

    for (let i = 1; i <= maxDot; i++) {
      const f = i / count;
      const dx = Math.round(lerp(a.x, b.x, f) / 2) * 2;
      const dy = Math.round(lerp(a.y, b.y, f) / 2) * 2;
      const shimmer = 0.72 + 0.28 * Math.sin(state.time * 5.2 + idx * 0.9 + i * 0.5);
      // Soft pixel cyan glow dot + crisp white pixel core
      ctx.fillStyle = `rgba(124, 242, 255, ${(0.35 * shimmer).toFixed(2)})`;
      ctx.fillRect(dx - 2, dy - 2, 5, 5);
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.92 * shimmer).toFixed(2)})`;
      ctx.fillRect(dx - 1, dy - 1, 3, 3);
    }

    // Bright leading pixel spark while actively tracing this line!
    if (t > 0.02 && t < 0.98) {
      const lx = Math.round(lerp(a.x, b.x, t) / 2) * 2;
      const ly = Math.round(lerp(a.y, b.y, t) / 2) * 2;
      ctx.fillStyle = '#ffe26a';
      ctx.fillRect(lx - 4, ly - 1, 9, 3);
      ctx.fillRect(lx - 1, ly - 4, 3, 9);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(lx - 2, ly - 2, 5, 5);
    }
  });
  ctx.restore();
}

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

  // Stage 2: locked (shows 🔒, hides title) until 1/3 Orion; unlocked reveals "LÀNG ĐỊA NGỤC"!
  const card2 = document.getElementById('stage-card-2');
  const rib2 = document.getElementById('stage-ribbon-2');
  const icon2 = document.getElementById('stage-icon-2');
  const cta2 = document.getElementById('stage-cta-2');
  if (card2) {
    const open2 = lit >= 1;
    const cleared2 = state.clearedStages.has(2);
    card2.classList.toggle('chapter-unlocked', open2 || cleared2);
    card2.classList.toggle('chapter-locked', !open2 && !cleared2);
    card2.classList.toggle('chapter-cleared', cleared2);
    if (icon2) icon2.textContent = (open2 || cleared2) ? '2' : '🔒';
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
    const open3 = lit >= 2 || state.clearedStages.has(2);
    const cleared3 = state.clearedStages.has(3);
    card3.classList.toggle('chapter-unlocked', open3 || cleared3);
    card3.classList.toggle('chapter-locked', !open3 && !cleared3);
    card3.classList.toggle('chapter-cleared', cleared3);
    if (rib3) {
      rib3.textContent = cleared3 ? '✔ CLEARED' : open3 ? 'ĐÃ MỞ KHÓA' : 'CHƯA MỞ KHÓA';
    }
    if (icon3) icon3.textContent = (open3 || cleared3) ? '3' : '🔒';
    if (cta3) {
      cta3.classList.toggle('cta-locked', !open3 && !cleared3);
      cta3.innerHTML = cleared3
        ? '<span>✔ ĐÃ CLEARED • ↺ CHƠI LẠI</span>'
        : open3
          ? '<span class="cta-pulse">▶ VÀO STAGE 3</span>'
          : '<span>🔒 CHƯA MỞ KHÓA</span>';
    }
  }

  const card4 = document.getElementById('stage-card-4');
  const icon4 = document.getElementById('stage-icon-4');
  if (card4) {
    const open4 = state.clearedStages.has(3) || state.clearedStages.has(4);
    const cleared4 = state.clearedStages.has(4);
    card4.classList.toggle('chapter-unlocked', open4 || cleared4);
    card4.classList.toggle('chapter-locked', !open4 && !cleared4);
    card4.classList.toggle('chapter-cleared', cleared4);
    if (icon4) icon4.textContent = (open4 || cleared4) ? '4' : '🔒';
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

  // Hop the Chibi "S TEAM" map token along the island path whenever a stage is cleared!
  if (newlyCleared.length > 0) {
    const maxCleared = Math.max(...newlyCleared);
    const nextStage = clamp(maxCleared + 1, 1, 4);
    if (nextStage > state.mapToken.stage) {
      state.mapToken.fromStage = state.mapToken.stage;
      state.mapToken.toStage = nextStage;
      state.mapToken.moving = true;
      state.mapToken.progress = 0;
      state.mapToken.delay = 0.55;
    }
  }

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

function snapPx(v, step = 4) {
  return Math.round(v / step) * step;
}

function drawStarFlare(ctx, x, y, radius, color, brightness, isMajor) {
  ctx.save();
  const px = 4;
  const cx = snapPx(x, px);
  const cy = snapPx(y, px);
  const b = clamp(brightness, 0.1, 1);

  // Outer stepped pixel diamond aura (Hi-Bit 2D pixel clusters — zero vector blur!)
  const auraSteps = isMajor ? Math.max(2, Math.round(radius * 0.55 * (0.6 + b * 0.6))) : Math.max(1, Math.round(radius * 0.35 * b));
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.18 + b * 0.24;
  for (let dy = -auraSteps; dy <= auraSteps; dy++) {
    const span = auraSteps - Math.abs(dy);
    ctx.fillRect(cx - span * px, cy + dy * px, (span * 2 + 1) * px, px);
  }

  // Crisp 4-point Hi-Bit arcade pixel cross spikes
  if (b > 0.22) {
    const spikePx = Math.max(2, Math.round((isMajor ? radius * 0.9 : radius * 0.45) * b));
    ctx.globalAlpha = b * 0.9;
    ctx.fillStyle = color;
    ctx.fillRect(cx - spikePx * px, cy, (spikePx * 2 + 1) * px, px);
    ctx.fillRect(cx, cy - spikePx * px, px, (spikePx * 2 + 1) * px);

    // Bright inner white pixel cross
    const innerPx = Math.max(1, Math.floor(spikePx * 0.55));
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - innerPx * px, cy, (innerPx * 2 + 1) * px, px);
    ctx.fillRect(cx, cy - innerPx * px, px, (innerPx * 2 + 1) * px);

    // Major stars get crisp diagonal pixel corners
    if (isMajor && b > 0.45) {
      ctx.fillStyle = color;
      ctx.globalAlpha = b * 0.72;
      const d = 2 * px;
      ctx.fillRect(cx - d, cy - d, px, px);
      ctx.fillRect(cx + d, cy - d, px, px);
      ctx.fillRect(cx - d, cy + d, px, px);
      ctx.fillRect(cx + d, cy + d, px, px);
    }
  }

  // Solid crisp white pixel core
  ctx.globalAlpha = Math.min(1, 0.45 + b * 0.55);
  ctx.fillStyle = '#ffffff';
  const coreSpan = isMajor ? 2 : 1;
  ctx.fillRect(cx - (coreSpan - 1) * px, cy - (coreSpan - 1) * px, coreSpan * px, coreSpan * px);
  ctx.restore();
}
function drawOrionConstellation(ctx, dt) {
  // 6x slower / longer luminous awakening (~5.26 seconds per 1/3 of Orion: 1 / 0.19 ≈ 5.26s!)
  for (let p = 0; p < 3; p++) {
    const target = state.orion.lit > p ? 1 : 0;
    const cur = state.orion.segGlow[p];
    if (cur < target) {
      const rate = (p === 2 && state.orion.finalePending) ? 0.42 : 0.19;
      state.orion.segGlow[p] = Math.min(1, cur + dt * rate);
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

// Exact 1344x756 island pathway waypoints for the Chibi "S TEAM" Board-Game Token!
const MAP_STAGE_POINTS = {
  1: { x: 413, y: 620 },
  2: { x: 898, y: 505 },
  3: { x: 884, y: 376 },
  4: { x: 674, y: 257 },
};

const MAP_PATH_SEGMENTS = {
  '1-2': [
    { x: 413, y: 620 },
    { x: 512, y: 622 },
    { x: 595, y: 604 },
    { x: 636, y: 572 },
    { x: 708, y: 548 },
    { x: 794, y: 526 },
    { x: 898, y: 505 },
  ],
  '2-3': [
    { x: 898, y: 505 },
    { x: 890, y: 462 },
    { x: 866, y: 428 },
    { x: 860, y: 398 },
    { x: 884, y: 376 },
  ],
  '3-4': [
    { x: 884, y: 376 },
    { x: 828, y: 368 },
    { x: 804, y: 334 },
    { x: 758, y: 314 },
    { x: 726, y: 284 },
    { x: 674, y: 257 },
  ],
};

function sampleMapPath(fromStage, toStage, t) {
  const pts = [];
  const step = toStage >= fromStage ? 1 : -1;
  for (let s = fromStage; s !== toStage; s += step) {
    const key = step > 0 ? `${s}-${s + 1}` : `${s - 1}-${s}`;
    const seg = MAP_PATH_SEGMENTS[key];
    if (!seg) continue;
    const ordered = step > 0 ? seg : [...seg].reverse();
    ordered.forEach((p, idx) => {
      if (pts.length === 0 || idx > 0) pts.push(p);
    });
  }
  if (pts.length < 2) return MAP_STAGE_POINTS[toStage] || MAP_STAGE_POINTS[1];

  const lens = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    lens.push(total);
  }
  const targetD = clamp(t, 0, 1) * total;
  for (let i = 1; i < pts.length; i++) {
    if (targetD <= lens[i] || i === pts.length - 1) {
      const segLen = Math.max(0.001, lens[i] - lens[i - 1]);
      const localT = clamp((targetD - lens[i - 1]) / segLen, 0, 1);
      return {
        x: lerp(pts[i - 1].x, pts[i].x, localT),
        y: lerp(pts[i - 1].y, pts[i].y, localT),
      };
    }
  }
  return pts[pts.length - 1];
}

function drawMapSteamToken(ctx, dt) {
  const mt = state.mapToken;
  let pos = MAP_STAGE_POINTS[mt.stage] || MAP_STAGE_POINTS[1];
  let hopY = 0;
  let tilt = 0;
  let facingX = mt.stage >= 3 ? -1 : 1;

  if (mt.moving) {
    if (mt.delay > 0) {
      mt.delay = Math.max(0, mt.delay - dt);
      pos = MAP_STAGE_POINTS[mt.fromStage] || pos;
      facingX = mt.toStage === 2 ? 1 : -1;
    } else {
      const MOVE_DUR = 2.05;
      const prevP = mt.progress;
      if (prevP === 0) audio.playJeepDrive();
      mt.progress = Math.min(1, mt.progress + dt / MOVE_DUR);
      const eased = easeInOutCubic(mt.progress);
      pos = sampleMapPath(mt.fromStage, mt.toStage, eased);
      const ahead = sampleMapPath(mt.fromStage, mt.toStage, Math.min(1, eased + 0.03));
      const dx = ahead.x - pos.x;
      if (Math.abs(dx) > 0.5) facingX = dx >= 0 ? 1 : -1;

      // Off-road Jeep suspension bounce & chassis rock along the jungle trail!
      hopY = -Math.abs(Math.sin(mt.progress * 14 * Math.PI)) * 7;
      tilt = Math.sin(mt.progress * 14 * Math.PI * 2) * 0.06;

      if (Math.floor(mt.progress * 10) > Math.floor(prevP * 10)) {
        spawnUiBurst(pos.x - facingX * 26, pos.y - 6, ['#e6c58f', '#ffe26a', '#ffffff'], 6);
      }

      if (mt.progress >= 1) {
        mt.moving = false;
        mt.stage = mt.toStage;
        audio.playJeepBrake();
        audio.playCardReveal();
        spawnUiBurst(pos.x, pos.y - 10, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff'], 22);
      }
    }
  } else {
    // Subtle parked Jeep engine-idle vibration on the current stage stone pad
    hopY = Math.sin(state.time * 12) * 1.3;
  }

  // Offset slightly above the stone disc center so the stage number/lock stays readable
  const tx = Math.round(pos.x);
  const ty = Math.round(pos.y - 20);

  // Soft rounded elliptical contact shadow beneath the Jeep's tires on the map
  ctx.save();
  drawSoftEllipseShadow(ctx, tx, ty + 8, 52, 13, 0.52);

  if (assets.mapSteamToken && assets.mapSteamToken.naturalWidth) {
    const img = assets.mapSteamToken;
    const drawW = 122;
    const drawH = Math.round(drawW * (img.naturalHeight / img.naturalWidth));
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.translate(tx, Math.round(ty + hopY));
    ctx.scale(facingX, 1);
    if (tilt) ctx.rotate(tilt);
    ctx.drawImage(img, -Math.round(drawW / 2), -drawH + 14, drawW, drawH);
  }
  ctx.restore();
}

function drawChaptersScene(dt) {
  chaptersCtx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (assets.stageSelectMap) {
    chaptersCtx.drawImage(assets.stageSelectMap, 0, 0, VIEW_W, VIEW_H);
  } else if (assets.menuBg) {
    chaptersCtx.drawImage(assets.menuBg, 0, 0, VIEW_W, VIEW_H);
  }

  // Draw the animated Chibi "S TEAM" map token standing/hopping along the island path!
  if (!state.orion.finale.active) {
    drawMapSteamToken(chaptersCtx, dt);
  }

  // Twinkling deep-space background stars in the upper cosmic sky
  for (const s of state.menuStars) {
    const sy = s.y % 270;
    const a = 0.16 + 0.58 * Math.abs(Math.sin(state.time * s.speed + s.phase));
    chaptersCtx.globalAlpha = a;
    chaptersCtx.fillStyle = s.tint;
    chaptersCtx.fillRect(Math.round(s.x), Math.round(sy), s.size, s.size);
  }
  chaptersCtx.globalAlpha = 1;

  // Giant prominent Orion Constellation right in the center sky (lights up 1/3 -> 2/3 -> 3/3!)
  if (!state.orion.finale.active) {
    // Draw progressive Hi-Bit dotted starlight lines connecting Orion once Stage 3 is completed!
    if (state.orion.connectProgress > 0) {
      drawOrionDottedLines(chaptersCtx, state.orion.connectProgress);
    }
    drawOrionConstellation(chaptersCtx, dt);
    // Once all 3/3 Orion stars have lit up after Stage 3: first connect the dotted constellation lines, then launch Star Vortex -> Giant ORION!
    if (state.orion.finalePending && state.orion.lit >= 3 && state.orion.segGlow[2] >= 0.96) {
      if (state.orion.connectProgress === 0) {
        audio.playConstellationIgnite(2);
      }
      state.orion.connectProgress += dt * 0.28; // ~3.5s tracing all dotted lines + ~1.25s admiration hold
      if (state.orion.connectProgress >= 1.35) {
        startOrionGrandFinale();
      }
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
  clearPendingRewardTimer();
  state.screenShake = 0;
  state.boatQuiz.pendingMode = 'idle';
  state.boatQuiz.hoveringBoat = false;
  state.boatQuiz.quizOpen = false;
  state.boatQuiz.questionIdx = 0;
  state.boatQuiz.answeredCount = 0;
  state.boatQuiz.unlocked = false;
  state.boatQuiz.outroTriggered = false;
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
      healFxTimer: 0,
      shieldFxTimer: 0,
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
    btn.title = `Chọn ${ch.tag} trả lời câu hỏi mở cổng rừng!`;
    btn.innerHTML = `
      <img id="hud-img-${ch.id}" src="${ch.portraitSrc}" alt="${ch.tag}" />
      <div class="portrait-hit-cue" id="hud-cue-${ch.id}">🌿 CHỌN</div>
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
  btn.classList.toggle('pick-correct-target', mode === 'pick_correct');

  if (cue) {
    cue.textContent =
      mode === 'pick_correct'
        ? '🛡 KHIÊN'
        : ch.hp === 0
          ? 'K.O.'
          : mode === 'pick_wrong'
            ? '⚡ -1 MÁU'
            : '🌿';
  }
  btn.title =
    mode === 'pick_correct'
      ? `Ấn để bật khiên bảo vệ cho ${ch.tag} (tất cả người còn lại bị sét đánh -1 máu)!`
      : ch.hp === 0
        ? `${ch.tag} đã gục (0/${ch.maxHp} máu)`
        : mode === 'pick_wrong'
          ? `Ấn để trừ 1 máu ${ch.tag} (trả lời sai)!`
          : `Ấn vào cổng cây để mở câu hỏi!`;

  if (state.boatQuiz.unlocked) {
    stateTxt.textContent = 'ĐÃ MỞ CỔNG ★';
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
      tip.textContent = '🌿 ĐÃ MỞ CỔNG RỪNG! TIẾN LÊN THÔI!';
      tip.classList.add('hotseat-active');
    } else if (bq.pendingMode === 'pick_wrong') {
      tip.textContent = '⚡ Chọn nhân vật bị trừ 1 máu!';
      tip.classList.add('pick-wrong');
    } else if (bq.pendingMode === 'pick_correct') {
      tip.textContent = '🛡 Chọn Team Leader ĐÚNG (có khiên bảo vệ — cả đội bị sét đánh)!';
      tip.classList.add('pick-correct');
    } else {
      tip.textContent = `🌿 Ấn vào cổng cây để hỏi (${bq.answeredCount}/${S26_QUESTIONS.length})`;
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
    badge: '📖 LUẬT CHƠI • VÒNG 1 (GIẢI CỨU TEAM LEADER)',
    title: 'BỜ BIỂN SẤM SÉT',
    steps: [
      'Các <strong>Team Leader</strong> bắt đầu trên bờ biển với <strong>10 máu</strong>.',
      'Nhiệm vụ của các bạn <strong>PS</strong>: bảo vệ <strong>Team Leader</strong> của đội mình.',
      '<strong>Giơ tay và hô to tên Team Leader</strong> để giành quyền trả lời.',
      '<strong>Trả lời đúng</strong>: Sét đánh toàn bộ đảo, riêng Team Leader được chọn sẽ có <strong>khiên bảo vệ</strong> và <strong>không bị trừ máu</strong>.',
      '<strong>Trả lời sai</strong>: Team Leader của đội bị sét đánh, <strong>trừ 1 máu</strong>.',
      'Sau <strong>9 câu hỏi</strong>, cổng cây mở ra để các Team Leader tiến vào Làng Địa Ngục (Stage 2).',
    ],
  },
  2: {
    badge: '📖 LUẬT CHƠI • VÒNG 2 (GIẢI CỨU RFM)',
    title: 'LÀNG ĐỊA NGỤC',
    steps: [
      'Các anh <strong>RFM</strong> đang bị bỏ vào nồi nước sôi ở làng thổ dân.',
      'Nhiệm vụ: <strong>Team Leader cùng 5 bạn PS</strong> giải cứu RFM.',
      '<strong>Team Leader mô tả hình ảnh</strong> của anh RFM, các bạn <strong>PS vẽ lại</strong> theo mô tả.',
      'Mỗi bạn PS chỉ được <strong>vẽ 1 nét</strong> trong mỗi lượt vẽ.',
      'Đội <strong>vẽ giống nhất</strong> giành chiến thắng và giải cứu được RFM.',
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
  const okBtn = document.getElementById('btn-tutorial-ok');
  if (okBtn) okBtn.textContent = '▶ ĐÃ HIỂU • BẮT ĐẦU!';
  if (!silent) audio.playClick();
  // When closing the Stage 3 (Nhà Tù Trưởng) rules modal, complete Stage 3 and unlock Stage 4!
  if (state.screen === 'stage3' && state.stage3.mode === 'chief_house' && state.stage3.phase === 'chief_rules') {
    finishStage3AndReturn(null);
  }
}

function showChiefHouseRulesPopup() {
  const overlay = document.getElementById('stage-tutorial-overlay');
  const badge = document.getElementById('tutorial-badge');
  const title = document.getElementById('tutorial-title');
  const list = document.getElementById('tutorial-list');
  const okBtn = document.getElementById('btn-tutorial-ok');
  if (!overlay) return;

  if (badge) badge.textContent = '📜 LUẬT CHƠI • STAGE 3 (NHÀ TÙ TRƯỞNG)';
  if (title) title.textContent = 'NHÀ TÙ TRƯỞNG MỸ';
  if (list) {
    list.innerHTML = [
      '<strong>Thầy mo tuổi cao sức yếu</strong>, không thể nhớ được thần chú. Nhưng may mắn là thầy mo đã ghi lại Thần chú đang được giấu ở <strong>dưới ghế của các bạn</strong> qua những bức ảnh.',
      'Các bạn hãy lấy bức ảnh đó và đưa cho <strong>Team Leader</strong> của mình. Các anh Team Leader hãy phân loại những kí ức đó ra làm 3 chủ đề <strong>Gia Đình</strong>, <strong>Công Việc</strong> và <strong>Giải Trí</strong>.',
      'Sau đó các anh <strong>Team Leader</strong> hãy đem tất cả những kí ức đó <strong>lên núi</strong>.',
    ].map((s) => `<li>${s}</li>`).join('');
  }
  if (okBtn) okBtn.textContent = '▶ ĐÃ HIỂU • QUA MÀN';
  overlay.classList.remove('hidden');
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
    ch.bubble = { text: 'Ái dồi ôiiiiiii', timer: 1.8, style: 'rps' };
    return;
  }

  if (ch.hp <= 0 && mode !== 'pick_correct') {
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
    // ALL Teamleads get struck by lightning! ONLY the selected Teamlead activates a Hi-Bit Protective Shield and takes 0 damage!
    state.boatQuiz.pendingMode = 'idle';
    ch.shieldFxTimer = 1.45;
    ch.charredTimer = 0;
    ch.hitFlash = 0;
    ch.hitShake = 0;

    // Strike a lightning bolt right onto the top apex of the shielded Teamlead's barrier and deflect it!
    const shieldTopY = ch.y - ch.baseH * getDepthScale(ch.y) * 1.10;
    spawnLightningBolt(ch.x, shieldTopY, true);
    for (let i = 0; i < 20; i++) {
      const ang = -Math.PI * 0.92 + Math.random() * Math.PI * 0.84;
      const spd = 110 + Math.random() * 190;
      state.stageParticles.push({
        x: ch.x + (Math.random() - 0.5) * 32,
        y: shieldTopY + (Math.random() - 0.5) * 18,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        size: 5 + Math.floor(Math.random() * 4),
        color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#5ef4ff' : '#ffe26a',
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        gravity: 220,
      });
    }

    // Strike ALL OTHER alive Teamleads with lightning (-1 HP each)!
    const othersAlive = state.chars.filter((c) => c.id !== ch.id && c.hp > 0);
    if (othersAlive.length > 0) {
      othersAlive.forEach((other, idx) => {
        damagePrisoner(other.id, null, true, idx === 0);
      });
    } else {
      audio.playLightningZap();
    }
    audio.playShieldBlock();

    const shieldBtn = portraitBtnEl || document.getElementById(`hud-portrait-${ch.id}`);
    if (shieldBtn) {
      shieldBtn.classList.add('is-shielded-hit');
      clearTimeout(shieldBtn._shieldTimer);
      shieldBtn._shieldTimer = setTimeout(() => shieldBtn.classList.remove('is-shielded-hit'), 1450);
      const pos = getElementViewportCenter(shieldBtn);
      spawnUiBurst(pos.x + 40, pos.y, ['#5ef4ff', '#ffe26a', '#5cff9a', '#ffffff'], 26);
    }

    refreshHudRow(ch.id, false);
    updateTeamBanners();

    state.floatingTexts.push({
      x: ch.x,
      y: shieldTopY - 12,
      vy: -56,
      text: '🛡 KHIÊN BẢO VỆ!',
      color: '#5ef4ff',
      scale: 1.28,
      life: 1.45,
      maxLife: 1.45,
    });
    ch.bubble = { text: pickRandom(HEAL_LINES), timer: 2.4, style: 'happy' };

    advanceBoatQuestionProgress();
  }
}

function handleSkipAllDamage(triggerBtnEl = null) {
  if (state.boatQuiz.unlocked || state.boatQuiz.outroTriggered) return;
  if (state.stage1Npc.active) finishStage1NpcBriefing(true, false);
  if (state.boatQuiz.quizOpen) closeQuizOverlay(true);
  state.boatQuiz.pendingMode = 'idle';

  if (triggerBtnEl) {
    triggerButtonFX(triggerBtnEl, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
  }

  // Fast-complete all 9 Stage 1 questions -> immediately unlock gate & trigger Thần đảo Giàng Lếu Nhi finale!
  state.boatQuiz.answeredCount = S26_QUESTIONS.length;
  state.boatQuiz.questionIdx = 0;
  syncBoatQuizUi();
  triggerBoatUnlockedCelebration();
}

function isPointOnStage1Boat(sx, sy) {
  if (state.boatQuiz.quizOpen || state.boatQuiz.unlocked) return false;
  const cx = STAGE1_BOAT.x;
  return sx >= cx - 140 && sx <= cx + 140 && sy >= 270 && sy <= 518;
}

function setQuizPrivacyRevealed(revealed) {
  const chip = document.getElementById('quiz-privacy-chip');
  const toggleBtn = document.getElementById('btn-quiz-toggle-ans');
  const statusPill = document.getElementById('privacy-status-pill');

  if (chip) {
    chip.classList.toggle('is-masked', !revealed);
    chip.classList.toggle('is-revealed', revealed);
    chip.setAttribute('aria-pressed', revealed ? 'true' : 'false');
  }
  if (toggleBtn) {
    toggleBtn.textContent = revealed
      ? '🔒 BẬT PRIVACY DISPLAY • CHE ĐÁP ÁN'
      : '👁 TẮT PRIVACY DISPLAY • HIỆN ĐÁP ÁN';
  }
  if (statusPill) {
    statusPill.textContent = revealed ? '🔓 PRIVACY DISPLAY: TẮT' : '🛡 PRIVACY DISPLAY: BẬT';
    statusPill.classList.toggle('is-shielded', !revealed);
    statusPill.classList.toggle('is-revealed', revealed);
  }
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

  if (badge) badge.textContent = `CÂU HỎI ${state.boatQuiz.answeredCount + 1} / ${S26_QUESTIONS.length} • WARM UP KICK OFF`;
  if (topic) topic.textContent = q.topic;
  if (qText) {
    const beforeSpacer = q.noSpaceBefore ? '' : ' ';
    const afterSpacer = q.after && /^[.,!?;:]/.test(q.after) ? '' : ' ';
    const chipClasses = [
      'privacy-display-chip',
      'is-masked',
      beforeSpacer === '' ? 'no-space-before' : '',
      afterSpacer === '' ? 'no-space-after' : '',
    ]
      .filter(Boolean)
      .join(' ');
    qText.innerHTML = `${q.before}${beforeSpacer}<button id="quiz-privacy-chip" class="${chipClasses}" type="button" title="Ấn để tắt / bật Privacy Display"><span class="privacy-mask-layer" aria-hidden="true"><span class="privacy-dash-bars"><i></i><i></i><i></i><i></i></span></span><span class="privacy-answer-value">${q.answer}</span></button>${afterSpacer}${q.after || ''}`;
    const chip = document.getElementById('quiz-privacy-chip');
    if (chip) {
      chip.addEventListener('click', () => {
        const nextRevealed = chip.classList.contains('is-masked');
        setQuizPrivacyRevealed(nextRevealed);
        audio.playClick();
        triggerButtonFX(chip, nextRevealed ? ['#5cff9a', '#ffe26a', '#2cf6ff'] : ['#5ef4ff', '#7f76a8']);
      });
    }
  }
  setQuizPrivacyRevealed(false);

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
    text: 'MỞ CỔNG RỪNG! ★',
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

  // After short 1.85s island celebration, launch Pokemon-style Health Potion reveal -> NPC Danh Chột Stage 1 Outro!
  clearPendingRewardTimer();
  state.pendingRewardTimer = setTimeout(() => {
    state.pendingRewardTimer = null;
    if (state.screen === 'chapter1' && !state.boatQuiz.outroTriggered) {
      triggerStage1RewardAndOutro();
    }
  }, 1850);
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

function spawnLightningBolt(targetX, targetY, deflected = false) {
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

  // Add 2 crisp side branches (if deflected by shield, arc outward from the impact apex!)
  const branches = [];
  if (deflected) {
    branches.push([
      { x: targetX, y: Math.round(targetY) },
      { x: targetX - 42, y: Math.round(targetY) - 18 },
      { x: targetX - 76, y: Math.round(targetY) + 12 },
    ]);
    branches.push([
      { x: targetX, y: Math.round(targetY) },
      { x: targetX + 44, y: Math.round(targetY) - 16 },
      { x: targetX + 78, y: Math.round(targetY) + 14 },
    ]);
  } else {
    for (const idx of [3, 6]) {
      const p = pts[idx];
      const dir = idx === 3 ? -1 : 1;
      branches.push([
        { x: p.x, y: p.y },
        { x: p.x + dir * (28 + Math.random() * 20), y: p.y + 34 },
        { x: p.x + dir * (46 + Math.random() * 24), y: p.y + 66 },
      ]);
    }
  }

  state.lightningBolts.push({
    pts,
    branches,
    tx: targetX,
    ty: targetY,
    deflected,
    life: deflected ? 0.52 : 0.42,
    maxLife: deflected ? 0.52 : 0.42,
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
  const allTalkScripts = [...TALK_SCRIPTS, ...INJURED_TALK_SCRIPTS];
  const script = pickRandom(allTalkScripts);
  const injuredTalk = INJURED_TALK_SCRIPTS.includes(script);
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

  // Ambient Jungle Gate Tiki Torch Embers & Tropical Fireflies
  if (Math.random() < dt * 4.4) {
    const pick = Math.random();
    if (pick < 0.65) {
      // Sparks rising directly from the 2 tribal tiki torches flanking the wooden gate!
      const torchX = pick < 0.32 ? 329 : 678;
      const torchY = 392;
      state.steamPuffs.push({
        x: torchX + (Math.random() - 0.5) * 18,
        y: torchY + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 18,
        vy: -32 - Math.random() * 26,
        r: 2.5 + Math.random() * 2.5,
        tint: 'rgba(255, 168, 56,',
        life: 1.3,
        maxLife: 1.3,
      });
    } else {
      // Drifting golden jungle fireflies across the canopy & path
      state.steamPuffs.push({
        x: 120 + Math.random() * 768,
        y: 120 + Math.random() * 340,
        vx: (Math.random() - 0.5) * 20,
        vy: -10 - Math.random() * 14,
        r: 2 + Math.random() * 2,
        tint: 'rgba(255, 236, 130,',
        life: 2.0,
        maxLife: 2.0,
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

  // Stage Director: keep Talking flowing organically across the beach (RPS disabled)
  state.talkCooldown -= dt;

  const anyTalk = state.chars.some((c) => c.action === 'talk' || c.action === 'walk_to_talk');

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
    if (ch.healFxTimer > 0) ch.healFxTimer = Math.max(0, ch.healFxTimer - dt);
    if (ch.shieldFxTimer > 0) ch.shieldFxTimer = Math.max(0, ch.shieldFxTimer - dt);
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
  } else if (ch.shieldFxTimer > 0) {
    const glow = Math.sin((ch.shieldFxTimer / 1.45) * Math.PI);
    ctx.filter = `brightness(${(1 + glow * 0.22).toFixed(2)}) saturate(${(1 + glow * 0.16).toFixed(2)})`;
  } else if (ch.healFxTimer > 0) {
    const glow = Math.sin((ch.healFxTimer / 0.96) * Math.PI);
    ctx.filter = `brightness(${(1 + glow * 0.28).toFixed(2)}) saturate(${(1 + glow * 0.22).toFixed(2)})`;
  } else if (ch.hp > 0 && ch.hp <= 3 && Math.sin(state.time * 8) > 0.45) {
    ctx.filter = 'brightness(1.08) sepia(0.26) hue-rotate(-40deg) saturate(1.8)';
  }

  const healJump = ch.healFxTimer > 0 ? -Math.round(Math.sin((ch.healFxTimer / 0.96) * Math.PI) * 14) : 0;
  const drawFrame = ch.shieldFxTimer > 0
    ? (ch.shieldFxTimer > 0.9 ? 'escape1' : 'idle_alt')
    : ch.healFxTimer > 0
      ? (Math.floor(state.time * 8) % 2 === 0 ? 'escape1' : 'escape2')
      : pose.frame;
  drawSpriteFrame(ctx, ch.id, drawFrame, drawX, drawY + healJump, targetH, pose.facing);
  ctx.filter = 'none';

  // 4-frame Nano Banana Hi-Bit 2D Pixel Art Protective Energy Shield VFX Sprite Overlay (100% pixel sprite!)
  if (ch.shieldFxTimer > 0 && assets.stage1ShieldFxSheet && assets.stage1ShieldFxSheet.naturalWidth) {
    const sheet = assets.stage1ShieldFxSheet;
    const fCount = 4;
    const fW = Math.floor(sheet.naturalWidth / fCount);
    const fH = sheet.naturalHeight;
    const elapsed = 1.45 - ch.shieldFxTimer;
    // Frame 0: snap deploy (0-0.14s), Frame 1: lightning deflect impact (0.14-0.58s), Frame 2: full pulse (0.58-1.14s), Frame 3: dissolve (1.14-1.45s)
    const fIdx = elapsed < 0.14 ? 0 : elapsed < 0.58 ? 1 : elapsed < 1.14 ? 2 : 3;
    const fxH = Math.round(targetH * 1.62);
    const fxW = Math.round(fxH * (fW / fH));
    const pulseScale = fIdx === 1 ? 1.04 : 1.0;
    const drawW = Math.round(fxW * pulseScale);
    const drawH = Math.round(fxH * pulseScale);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sheet, fIdx * fW, 0, fW, fH, Math.round(drawX - drawW / 2), Math.round(drawY - drawH + 8), drawW, drawH);
  }

  // 4-frame Nano Banana Hi-Bit 2D Pixel Art Heal VFX Sprite Overlay (100% pixel sprite, zero vector!)
  if (ch.healFxTimer > 0 && assets.stage1HealFxSheet && assets.stage1HealFxSheet.naturalWidth) {
    const sheet = assets.stage1HealFxSheet;
    const fCount = 4;
    const fW = Math.floor(sheet.naturalWidth / fCount);
    const fH = sheet.naturalHeight;
    const progress = clamp(1 - ch.healFxTimer / 0.96, 0, 0.999);
    const fIdx = Math.min(fCount - 1, Math.floor(progress * fCount));
    const fxH = Math.round(targetH * 1.28);
    const fxW = Math.round(fxH * (fW / fH));
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sheet, fIdx * fW, 0, fW, fH, Math.round(drawX - fxW / 2), Math.round(drawY - fxH + 16), fxW, fxH);
  }
  ctx.restore();
}

function drawStage1Boat(ctx) {
  const cx = STAGE1_BOAT.x;
  const cy = STAGE1_BOAT.y;
  const bq = state.boatQuiz;
  const pulse = 0.65 + 0.35 * Math.sin(state.time * 4.5);

  ctx.save();

  // 1) Interactive magical glow over the Tribal Wooden Jungle Gate on the central path!
  if (bq.unlocked || bq.hoveringBoat) {
    const glowGrad = ctx.createRadialGradient(cx, cy + 10, 12, cx, cy + 10, 148);
    glowGrad.addColorStop(
      0,
      bq.unlocked
        ? `rgba(92, 255, 154, ${(0.52 * pulse).toFixed(2)})`
        : 'rgba(255, 232, 120, 0.52)'
    );
    glowGrad.addColorStop(
      0.55,
      bq.unlocked
        ? 'rgba(44, 246, 255, 0.24)'
        : 'rgba(255, 178, 42, 0.22)'
    );
    glowGrad.addColorStop(1, 'rgba(44, 246, 255, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(cx - 148, 270, 296, 255);
  }

  // 2) Crisp pixel lock emblem / unlocked portal rune right on the bamboo gate center
  const runeY = 442 + Math.round(Math.sin(state.time * 3.8) * 3);
  if (!bq.unlocked) {
    ctx.fillStyle = 'rgba(10, 8, 22, 0.78)';
    ctx.fillRect(cx - 22, runeY - 22, 44, 44);
    ctx.strokeStyle = bq.hoveringBoat ? '#5ef4ff' : '#ffd54f';
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 22, runeY - 22, 44, 44);
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('🔒', cx, runeY + 1);
  } else {
    // Unlocked glowing emerald portal emblem + characters gathering at the opened jungle gate!
    const boarded = state.chars.filter((c) => c.action === 'boarded_boat');
    boarded.forEach((hero, idx) => {
      const frac = boarded.length === 1 ? 0.5 : idx / (boarded.length - 1);
      const spread = Math.min(180, boarded.length * 24);
      const hx = cx + (frac - 0.5) * spread;
      const hy = 516 - Math.abs(Math.sin(state.time * 6 + idx)) * 8;
      drawSpriteFrame(ctx, hero.id, 'escape1', hx, hy, 118, frac < 0.5 ? 1 : -1);
    });
  }

  // 3) Crisp Interactive Prompt Badge floating neatly above the Tribal Gate crossbar (hidden during NPC/Goddess cutscene!)
  if (!state.stage1Npc.active) {
    const badgeY = Math.round(234 + Math.sin(state.time * 4.2) * 4);
    const tagText = bq.unlocked
      ? '🌿 CỔNG RỪNG ĐÃ MỞ! TIẾN VÀO LÀNG THỔ DÂN! ★'
      : `🔒 MỞ CỔNG RỪNG (${bq.answeredCount}/${S26_QUESTIONS.length}) • ẤN ĐỂ HỎI`;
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
  }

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

const STAGE2_CAPTIVES_BY_REGION = {
  R1: [
    { slug: 'thang', name: 'MR. THẮNG', sport: 'TENNIS', x: 240, y: 706, h: 234, color: '#5ecbff', portraitSrc: './assets/r1_rfm_thang_portrait.png?v=137' },
    { slug: 'hung',  name: 'MR. HƯNG',  sport: 'PICKLEBALL', x: 672, y: 716, h: 234, color: '#ffe26a', portraitSrc: './assets/r1_rfm_hung_portrait.png?v=137' },
    { slug: 'long',  name: 'MR. LONG',  sport: 'BÓNG RỔ', x: 1104, y: 706, h: 234, color: '#ff6b8b', portraitSrc: './assets/r1_rfm_long_portrait.png?v=137' },
  ],
  R2: [
    { slug: 'r2_bao_dat', name: 'MR. BẢO ĐẠT', sport: 'RFM R2', x: 672, y: 716, h: 256, color: '#5ecbff', portraitSrc: './assets/r2/r2_bao_dat_portrait.png?v=80' },
  ],
  R3: [
    { slug: 'r3_khiem',    name: 'MR. KHIÊM',    sport: 'RFM R3', x: 240,  y: 706, h: 278, color: '#5ecbff', portraitSrc: './assets/r3/r3_khiem_portrait.png?v=80' },
    { slug: 'r3_thuan',    name: 'MR. THUẬN',    sport: 'RFM R3', x: 672,  y: 716, h: 278, color: '#ffe26a', portraitSrc: './assets/r3/r3_thuan_portrait.png?v=80' },
    { slug: 'r3_duc_danh', name: 'MR. ĐỨC DANH', sport: 'RFM R3', x: 1104, y: 706, h: 278, color: '#ff6b8b', portraitSrc: './assets/r3/r3_duc_danh_portrait.png?v=80' },
  ],
  R4: [
    { slug: 'r4_luan', name: 'MR. LUÂN', sport: 'RFM R4', x: 382, y: 712, h: 278, color: '#5ecbff', portraitSrc: './assets/r4/r4_rfm_luan_portrait.png?v=80' },
    { slug: 'r4_nghi', name: 'MR. NGHỊ', sport: 'RFM R4', x: 962, y: 712, h: 278, color: '#ffe26a', portraitSrc: './assets/r4/r4_rfm_nghi_portrait.png?v=80' },
  ],
};

function getStage2Captives(region = state.selectedRegion) {
  const all = STAGE2_CAPTIVES_BY_REGION[region] || STAGE2_CAPTIVES_BY_REGION.R1;
  const rfmSet = getPreselectedRfmSet(region);
  const chosen = all.filter((c) => rfmSet.has(c.slug));
  const list = chosen.length > 0 ? chosen : [all[0]];
  const layouts = {
    1: [{ x: 672, y: 716 }],
    2: [{ x: 382, y: 712 }, { x: 962, y: 712 }],
    3: [{ x: 240, y: 706 }, { x: 672, y: 716 }, { x: 1104, y: 706 }],
  };
  const slots = layouts[list.length] || layouts[3];
  return list.map((c, idx) => ({
    ...c,
    x: slots[idx] ? slots[idx].x : c.x,
    y: slots[idx] ? slots[idx].y : c.y,
  }));
}

// Stage 2 RFM progressive water-temperature dialogues:
// 0-45s: Chill spa / sauna | 45-70s: Getting slightly warm | 70-90s: Boiling hot panic!
const STAGE2_CHILL_LINES = [
  'Chỗ massage này có dịch vụ tắm hộ hả anh?',
  'Em thấy nước hơi lạnh',
  'Ê nước ấm dần rồi nè',
  'Phê quá ha',
];

const STAGE2_WARM_LINES = [
  'Bé bé, giảm nhiệt độ tí anh thấy hơi nóng rồi đó em',
  'Ủa hình như nước hơi ấm quá rồi đó...',
  'Nước ấm lên nhanh quá, hạ bớt lửa đi em ơi!',
  'Xông hơi kiểu này hơi đậm nhiệt rồi nha!',
  'Hơi nóng nhẹ rồi đó, cho anh xin miếng đá lạnh!',
];

const STAGE2_BOILING_LINES = [
  'Nóng quá mấy đứa ơi!! Chín tới nơi rồi!! 🔥',
  'Nước sôi sùng sục rồi!! Cứu anh mau!! 🔥',
  'Sắp thành nồi lẩu RFM rồi trời ơi!!',
  'Bỏng quá!! Chạy nhanh vào làng đi mấy đứa!!',
  'Tắt bếp!! Tắt bếp giùm anh với!! 🔥',
];

function getStage2LinePool(elapsedSec) {
  if (elapsedSec < 45) return { lines: STAGE2_CHILL_LINES, style: 'happy' };
  if (elapsedSec < 70) return { lines: STAGE2_WARM_LINES, style: 'rps' };
  return { lines: STAGE2_BOILING_LINES, style: 'shock' };
}

const STAGE2_BOAT_SHOUTS = [
  'Cố lên anh em!!',
  'Chạy nhanh lên!!',
  'Sắp tới làng rồi!!',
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

  const allFreed = s2.freedSlugs.size >= getStage2Captives().length;
  const pct = clamp((1 - s2.remaining / s2.duration) * 100, 0, 100);
  if (timerText) timerText.textContent = formatCountdown(s2.remaining);
  if (progFill) progFill.style.width = `${pct.toFixed(1)}%`;

  if (timerBox) {
    timerBox.classList.toggle('is-urgent', !s2.arrived && s2.running && s2.remaining <= 10);
    timerBox.classList.toggle('is-rescued', s2.arrived);
  }
  if (timerLabel) {
    if (allFreed) {
      const _caps = getStage2Captives(); timerLabel.textContent = `★ ĐÃ GIẢI CỨU THÀNH CÔNG CẢ ${_caps.length} ANH! ★`; if (banner) { const _names = _caps.map((c) => c.name).join(', '); banner.textContent = `★ GIẢI CỨU THÀNH CÔNG! ${_names} ĐÃ ĐƯỢC ĐOÀN TỤ! ★`; }
    } else if (s2.arrived) {
      timerLabel.textContent = '🔓 ẤN VÀO TỪNG NỒI ĐỂ CỨU ANH!';
    } else if (s2.running) {
      timerLabel.textContent = s2.disembarked
        ? '🏃 CÁC TEAM LEADER ĐANG CHẠY VÀO LÀNG...'
        : '🏃 CÁC TEAM LEADER ĐANG CHẠY VÀO LÀNG...';
    } else {
      timerLabel.textContent = '🏃 CÁC TEAM LEADER ĐANG ĐẾN (ẤN ĐỂ BẮT ĐẦU)';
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
  s2.disembarked = true;
  s2.disembarkRemaining = s2.duration;
  s2.beachedBoatY = 432;
  clearPendingRewardTimer();
  s2.beachedScale = 0.45;
  s2.arrived = false;
  s2.outroTriggered = false;
  s2.freedSlugs.clear();
  s2.hoveredCaptive = null;
  s2.rowPhase = 0;
  s2.lastWholeSec = s2.duration;
  s2.particles = [];
  s2.bubbles = [];
  s2.crewRunners = [];
  spawnStage2DisembarkCrew(434);
  s2.bubbleTimer = 1.0;
  s2.celebrateTimer = 0;
  s2.panicPhase = 0;
  s2.lastBubbleText = '';
  s2.cluePhase = 'idle';
  s2.clueIndex = 0;
  s2.clueMirageT = 0;
  s2.clueMirageMotes = [];
  const clueOv = document.getElementById('stage2-clue-overlay');
  if (clueOv) {
    clueOv.classList.add('hidden');
    clueOv.classList.remove('is-mirage-mode');
  }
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
    const startX = boatX + (spreadFrac - 0.5) * 84;
    const startY = 434 + (idx % 2) * 8;
    const destX = n === 1 ? 520 : lerp(220, 1124, spreadFrac);
    const destY = 550 + (idx % 2) * 24;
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
  getStage2Captives().forEach((cap) => {
    s2.bubbles.push({
      x: cap.x,
      y: cap.y - 342,
      text: 'Cứu anh ra khỏi nồi!! 🔓',
      style: 'rps',
      timer: 4.5,
    });
  });
}

function freeStage2Captive(slug) {
  const s2 = state.stage2;
  if (!s2.arrived || s2.freedSlugs.has(slug)) return;
  const cap = getStage2Captives().find((c) => c.slug === slug);
  if (!cap) return;

  s2.freedSlugs.add(slug);
  const allFreed = s2.freedSlugs.size >= getStage2Captives().length;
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

  const idx = Math.max(0, getStage2Captives().findIndex((c) => c.slug === cap.slug));
  s2.bubbles.push({
    x: cap.x,
    y: cap.y - 300,
    text: STAGE2_CHEER_LINES[idx % STAGE2_CHEER_LINES.length],
    style: 'happy',
    timer: 5.0,
  });

  s2.hoveredCaptive = null;
  if (stage2Canvas) stage2Canvas.style.cursor = 'default';
  syncStage2Hud();

  // When ALL RFMs are rescued, celebrate ~1.65s then trigger Pokemon-style Translation Bread reveal -> NPC Danh Chột Stage 2 Outro!
  if (allFreed && !s2.outroTriggered) {
    clearPendingRewardTimer();
    state.pendingRewardTimer = setTimeout(() => {
      state.pendingRewardTimer = null;
      if (state.screen === 'stage2' && !state.stage2.outroTriggered) {
        triggerStage2RewardAndOutro();
      }
    }, 1650);
  }
}

function getStage2CaptiveAt(sx, sy) {
  const s2 = state.stage2;
  if (!s2.arrived) return null;
  for (const cap of getStage2Captives()) {
    if (s2.freedSlugs.has(cap.slug)) continue;
    const h = cap.h || 276;
    const halfW = 78;
    if (sx >= cap.x - halfW && sx <= cap.x + halfW && sy >= cap.y - h - 14 && sy <= cap.y + 24) {
      return cap.slug;
    }
  }
  return null;
}

function getStage2CauldronAt(sx, sy) {
  const s2 = state.stage2;
  if (s2.running || s2.arrived || s2.remaining < s2.duration - 0.05) return null;
  for (const cap of getStage2Captives()) {
    if (sx >= cap.x - 148 && sx <= cap.x + 148 && sy >= cap.y - 310 && sy <= cap.y + 24) {
      return cap.slug;
    }
  }
  return null;
}

const stage2MirageCanvas = document.getElementById('stage2-mirage-canvas');
const stage2MirageCtx = stage2MirageCanvas ? stage2MirageCanvas.getContext('2d') : null;
if (stage2MirageCtx) stage2MirageCtx.imageSmoothingEnabled = false;

const STAGE2_CLUE_SEQUENCE = [
  {
    badge: '🦁 GỢI Ý GIẢI CỨU • LÀNG ĐỊA NGỤC',
    quote: '"Để cứu được RFM thì phải có nước dãi của sư tử"',
    getLandmark: () => assets.stage3Landmarks[1], // Merlion
    getHuman: () => assets.stage2MerlionHuman,
  },
  {
    badge: '🗼 GỢI Ý GIẢI CỨU • LÀNG ĐỊA NGỤC',
    quote: '"Để cứu được RFM thì phải đẩy được công tắc thế giới"',
    getLandmark: () => assets.stage3Landmarks[2], // Tháp nghiêng Pisa
    getHuman: () => assets.stage2PisaHuman,
  },
  {
    badge: '🚇 GỢI Ý GIẢI CỨU • LÀNG ĐỊA NGỤC',
    quote: '"Để cứu được RFM thì phải nuốt được cây thiết bảng ngàn tấn"',
    getLandmark: () => assets.stage2HanoiMetro, // Đường sắt trên cao Hà Nội
    getHuman: () => assets.stage2HanoiHuman,
  },
];

function getActiveStage2Clue() {
  const idx = state.stage2.clueIndex % STAGE2_CLUE_SEQUENCE.length;
  return STAGE2_CLUE_SEQUENCE[idx];
}

function openStage2ClueSequence() {
  const s2 = state.stage2;
  const ov = document.getElementById('stage2-clue-overlay');
  const box = document.getElementById('stage2-clue-box');
  const stage = document.getElementById('stage2-mirage-stage');
  const badgeEl = document.getElementById('stage2-clue-badge');
  const quoteEl = document.getElementById('stage2-clue-quote');
  if (!ov || !box || !stage) return;

  const clue = getActiveStage2Clue();
  if (badgeEl) badgeEl.textContent = clue.badge;
  if (quoteEl) quoteEl.textContent = clue.quote;

  s2.cluePhase = 'text';
  s2.clueMirageT = 0;
  s2.clueMirageMotes = [];
  ov.classList.remove('hidden', 'is-mirage-mode');
  box.classList.remove('hidden', 'is-mirage-out');
  stage.classList.add('hidden');
  audio.playCardReveal();
}

function closeStage2ClueSequence() {
  const s2 = state.stage2;
  const ov = document.getElementById('stage2-clue-overlay');
  const box = document.getElementById('stage2-clue-box');
  const stage = document.getElementById('stage2-mirage-stage');
  s2.cluePhase = 'idle';
  s2.clueIndex = (s2.clueIndex + 1) % STAGE2_CLUE_SEQUENCE.length;
  s2.clueMirageT = 0;
  s2.clueMirageMotes = [];
  if (ov) ov.classList.add('hidden');
  if (ov) ov.classList.remove('is-mirage-mode');
  if (box) box.classList.remove('hidden', 'is-mirage-out');
  if (stage) stage.classList.add('hidden');
  audio.playClick();
}

function spawnStage2MirageMotes() {
  return Array.from({ length: 72 }, () => ({
    x: Math.random() * VIEW_W,
    y: Math.random() * VIEW_H,
    vx: (Math.random() - 0.5) * 90,
    vy: -30 - Math.random() * 75,
    size: Math.random() < 0.5 ? 6 : 10,
    phase: Math.random() * Math.PI * 2,
    color: ['#6ef4ff', '#ffe26a', '#ff79c6', '#ffffff'][Math.floor(Math.random() * 4)],
  }));
}

function advanceStage2ClueSequence() {
  const s2 = state.stage2;
  const ov = document.getElementById('stage2-clue-overlay');
  const box = document.getElementById('stage2-clue-box');
  const stage = document.getElementById('stage2-mirage-stage');
  const hint = document.getElementById('stage2-mirage-hint');
  if (!ov || !box || !stage) return;

  if (s2.cluePhase === 'text') {
    s2.cluePhase = 'mirage_to_merlion';
    s2.clueMirageT = 0;
    s2.clueMirageMotes = spawnStage2MirageMotes();
    ov.classList.add('is-mirage-mode');
    box.classList.add('is-mirage-out');
    stage.classList.remove('hidden');
    if (hint) hint.classList.add('hidden');
    audio.playCardReveal();
  } else if (s2.cluePhase === 'mirage_to_merlion') {
    if (s2.clueMirageT > 0.35) {
      s2.cluePhase = 'merlion';
      s2.clueMirageT = 1;
      box.classList.add('hidden');
      box.classList.remove('is-mirage-out');
      if (hint) {
        hint.textContent = '✦ NHẤN MÀN HÌNH ĐỂ TIẾP TỤC ✦';
        hint.classList.remove('hidden');
      }
      audio.playClick();
    }
  } else if (s2.cluePhase === 'merlion') {
    s2.cluePhase = 'mirage';
    s2.clueMirageT = 0;
    s2.clueMirageMotes = spawnStage2MirageMotes();
    if (hint) hint.classList.add('hidden');
    audio.playCardReveal();
  } else if (s2.cluePhase === 'mirage') {
    if (s2.clueMirageT > 0.35) {
      s2.cluePhase = 'human';
      s2.clueMirageT = 1;
      if (hint) {
        hint.textContent = '✦ NHẤN MÀN HÌNH ĐỂ QUAY LẠI ✦';
        hint.classList.remove('hidden');
      }
      audio.playClick();
    }
  } else if (s2.cluePhase === 'human') {
    closeStage2ClueSequence();
  }
}

function drawFittedPixelImage(ctx, img, dxOffset = 0, dyOffset = 0) {
  if (!img || !img.naturalWidth) return;
  const scale = Math.min(VIEW_W / img.naturalWidth, VIEW_H / img.naturalHeight);
  const drawW = Math.round(img.naturalWidth * scale);
  const drawH = Math.round(img.naturalHeight * scale);
  const drawX = Math.round((VIEW_W - drawW) / 2 + dxOffset);
  const drawY = Math.round((VIEW_H - drawH) / 2 + dyOffset);
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
}

function drawStage2MirageCanvas(dt) {
  const s2 = state.stage2;
  if (!stage2MirageCtx || s2.cluePhase === 'idle' || s2.cluePhase === 'text') return;

  const ctx = stage2MirageCtx;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#050610';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  const clue = getActiveStage2Clue();
  const imgA = clue.getLandmark();
  const imgB = clue.getHuman();

  if (s2.cluePhase === 'merlion') {
    drawFittedPixelImage(ctx, imgA);
    return;
  }

  if (s2.cluePhase === 'human') {
    drawFittedPixelImage(ctx, imgB || imgA);
    return;
  }

  // Phase === 'mirage_to_merlion' OR 'mirage': Hi-Bit 2D Pixel Mirage / Illusion Transition!
  const isToMerlion = s2.cluePhase === 'mirage_to_merlion';
  const MIRAGE_DUR = isToMerlion ? 1.35 : 1.65;
  s2.clueMirageT = Math.min(1, s2.clueMirageT + dt / MIRAGE_DUR);
  const p = s2.clueMirageT;
  const bell = Math.sin(p * Math.PI); // 0 -> 1 -> 0 distortion envelope
  const amp = Math.round(bell * 52);  // horizontal chunky pixel wave amplitude
  const blend = isToMerlion ? clamp((p - 0.14) / 0.56, 0, 1) : clamp((p - 0.24) / 0.52, 0, 1);
  const stripH = 6; // chunky 6px Hi-Bit scanline strips

  const drawWavyStripImage = (img, alpha, phaseShift, extraAmp) => {
    if (!img || !img.naturalWidth || alpha <= 0.01) return;
    const scale = Math.min(VIEW_W / img.naturalWidth, VIEW_H / img.naturalHeight);
    const drawW = Math.round(img.naturalWidth * scale);
    const drawH = Math.round(img.naturalHeight * scale);
    const baseX = Math.round((VIEW_W - drawW) / 2);
    const baseY = Math.round((VIEW_H - drawH) / 2);

    ctx.save();
    ctx.globalAlpha = alpha;
    for (let y = 0; y < drawH; y += stripH) {
      const sh = Math.min(stripH, drawH - y);
      const wave =
        Math.sin(y * 0.042 + state.time * 16 + phaseShift) * (amp + extraAmp) +
        Math.cos(y * 0.095 - state.time * 22) * (amp * 0.35);
      // Quantize wave to 4px pixel grid for crisp Hi-Bit look
      const qWave = Math.round(wave / 4) * 4;
      const srcY = (y / drawH) * img.naturalHeight;
      const srcH = (sh / drawH) * img.naturalHeight;
      ctx.drawImage(img, 0, srcY, img.naturalWidth, srcH, baseX + qWave, baseY + y, drawW, sh);
    }
    ctx.restore();
  };

  if (isToMerlion) {
    // Text box dissolves out above while Stage 3 Merlion emerges through pixel mirage waves!
    drawWavyStripImage(imgA, blend, 2.2, 6);
    if (bell > 0.12) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      drawWavyStripImage(imgA, bell * 0.36 * blend, 0.4, 16);
      ctx.restore();
    }
  } else {
    // Outgoing Merlion statue rippling into mirage haze
    drawWavyStripImage(imgA, 1 - blend, 0, 0);

    // Chromatic pixel mirage ghost echoes at peak distortion
    if (bell > 0.12) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      drawWavyStripImage(blend < 0.5 ? imgA : (imgB || imgA), bell * 0.32, 1.9, 14);
      ctx.restore();
    }

    // Incoming Human-Pyramid Merlion emerging cleanly out of the mirage waves
    drawWavyStripImage(imgB || imgA, blend, 3.14, 0);
  }

  // Shimmering horizontal pixel mirage sweep band + glowing pixel motes
  if (bell > 0.05) {
    const bandY = Math.round(lerp(-90, VIEW_H + 90, p) / 4) * 4;
    ctx.save();
    ctx.fillStyle = `rgba(110, 244, 255, ${(bell * 0.24).toFixed(3)})`;
    ctx.fillRect(0, bandY - 28, VIEW_W, 56);
    ctx.fillStyle = `rgba(255, 226, 106, ${(bell * 0.42).toFixed(3)})`;
    ctx.fillRect(0, bandY - 6, VIEW_W, 12);
    ctx.restore();

    for (const m of s2.clueMirageMotes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < -20) m.y = VIEW_H + 10;
      const twinkle = 0.5 + 0.5 * Math.sin(state.time * 18 + m.phase);
      const alpha = bell * twinkle;
      if (alpha > 0.05) {
        const px = Math.round(m.x / 4) * 4;
        const py = Math.round(m.y / 4) * 4;
        ctx.fillStyle = m.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(px, py, m.size, m.size);
        ctx.fillRect(px - m.size, py + Math.floor(m.size / 3), m.size * 3, Math.max(2, Math.floor(m.size / 3)));
      }
    }
    ctx.globalAlpha = 1;
  }

  if (p >= 1) {
    if (isToMerlion) {
      s2.cluePhase = 'merlion';
      const box = document.getElementById('stage2-clue-box');
      if (box) {
        box.classList.add('hidden');
        box.classList.remove('is-mirage-out');
      }
      const hint = document.getElementById('stage2-mirage-hint');
      if (hint) {
        hint.textContent = '✦ NHẤN MÀN HÌNH ĐỂ TIẾP TỤC ✦';
        hint.classList.remove('hidden');
      }
    } else {
      s2.cluePhase = 'human';
      const hint = document.getElementById('stage2-mirage-hint');
      if (hint) {
        hint.textContent = '✦ NHẤN MÀN HÌNH ĐỂ QUAY LẠI ✦';
        hint.classList.remove('hidden');
      }
    }
  }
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

  if (s2.arrived) {
    s2.panicPhase += dt * 7.5;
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
          text: 'Xông vào làng giải cứu nào!! 🏃',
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

    // Progressive rescue/panic animation starts at 50s elapsed and accelerates as water gets hotter!
    const elapsedSec = s2.duration - s2.remaining;
    if (elapsedSec >= 50) {
      const heatFactor = clamp((elapsedSec - 50) / 40, 0, 1);
      const panicFps = lerp(1.6, 8.2, heatFactor * heatFactor);
      s2.panicPhase += dt * panicFps;
    }

    // Periodic dialogues from RFMs (0-45s chill -> 45-70s warm -> 70-90s boiling!) & shouts from Team Leads!
    s2.bubbleTimer -= dt;
    if (s2.bubbleTimer <= 0) {
      s2.bubbleTimer = elapsedSec >= 70 ? (1.8 + Math.random() * 1.1) : (2.4 + Math.random() * 1.4);
      if (Math.random() < 0.78) {
        const cap = pickRandom(getStage2Captives());
        const pool = getStage2LinePool(elapsedSec);
        const candidates = pool.lines.length > 1
          ? pool.lines.filter((t) => t !== s2.lastBubbleText)
          : pool.lines;
        const chosen = pickRandom(candidates);
        s2.lastBubbleText = chosen;
        s2.bubbles.push({
          x: cap.x,
          y: cap.y - 342,
          text: chosen,
          style: pool.style,
          timer: 2.3,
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
  if (s2.freedSlugs.size >= getStage2Captives().length) {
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

// 4-frame pure pixel flames anchored by exact bottom-base center (sitting on top of 100% static wood logs!)
const STAGE2_FIRE_BOXES = [
  { x: 32,   y: 232, w: 278, h: 337, ax: 141.5, ay: 337 },
  { x: 373,  y: 187, w: 266, h: 382, ax: 131.8, ay: 382 },
  { x: 705,  y: 242, w: 278, h: 327, ax: 134.6, ay: 327 },
  { x: 1041, y: 246, w: 263, h: 323, ax: 131.7, ay: 323 },
];

const STAGE2_HOOD_BOXES = [
  // Row 0 (Frame 0: gripping cauldron rim & shivering)
  { x: 62, y: 144, w: 213, h: 226 }, // Col 0: thang
  { x: 379, y: 130, w: 251, h: 240 }, // Col 1: hung
  { x: 719, y: 130, w: 242, h: 240 }, // Col 2: long
  { x: 1051, y: 67, w: 250, h: 258 }, // Col 3: r4
  // Row 1 (Frame 1: throwing both hands up in panic!)
  { x: 19, y: 504, w: 299, h: 244 }, // Col 0: thang
  { x: 347, y: 508, w: 315, h: 240 }, // Col 1: hung
  { x: 693, y: 513, w: 295, h: 235 }, // Col 2: long
  { x: 1023, y: 433, w: 305, h: 246 }, // Col 3: r4
];

function getHoodColForSlug(slug) {
  if (slug === 'thang') return 0;
  if (slug === 'hung') return 1;
  if (slug === 'long') return 2;
  return 3; // R4 RFM Luân & RFM Nghị (black polo)
}

function drawStage2Scene(dt) {
  if (!stage2Ctx) return;
  const ctx = stage2Ctx;
  const s2 = state.stage2;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);

  // LAYER 1: Stage 2 Tribal Native Village Clearing Background (1344x756)
  if (assets.stage2Bg) {
    ctx.drawImage(assets.stage2Bg, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = '#1b1426';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  // Flickering warm village torchlight glow on left & right torches
  const torchPulse = 0.78 + 0.22 * Math.sin(state.time * 9.2);
  [[146, 396], [412, 376], [936, 376], [1222, 396]].forEach(([tx, ty]) => {
    const tg = ctx.createRadialGradient(tx, ty, 4, tx, ty, 54 * torchPulse);
    tg.addColorStop(0, 'rgba(255, 224, 110, 0.36)');
    tg.addColorStop(1, 'rgba(255, 110, 20, 0)');
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.arc(tx, ty, 54 * torchPulse, 0, Math.PI * 2);
    ctx.fill();
  });

  // LAYER 2: Team Leads running down the Tribal Village path from the jungle archway!
  if (s2.crewRunners.length > 0) {
    const sortedRunners = [...s2.crewRunners].sort((a, b) => a.y - b.y);
    for (const r of sortedRunners) {
      const dist = Math.hypot(r.targetX - r.x, r.targetY - r.y);
      const isRunning = !s2.arrived ? s2.running : dist > 10;
      const frame = isRunning
        ? `walk${Math.floor(r.animTime * 7.2) % 4}`
        : (Math.floor(r.animTime * 2.5) % 2 === 0 ? 'idle_alt' : 'talk');
      const hop = r.hopTimer > 0
        ? Math.sin((r.hopTimer / 0.28) * Math.PI) * 26
        : (isRunning ? Math.abs(Math.sin(r.animTime * 11)) * 5 : 0);
      const runScale = lerp(0.42, 0.94, clamp((r.y - 430) / 145, 0, 1));

      ctx.fillStyle = 'rgba(22, 12, 6, 0.42)';
      ctx.beginPath();
      ctx.ellipse(r.x, r.y - 2, 28 * runScale, 7 * runScale, 0, 0, Math.PI * 2);
      ctx.fill();

      drawSpriteFrame(ctx, r.id, frame, r.x, r.y - hop, 196 * runScale, r.facing);
    }
  }

  // LAYER 3: Foreground Boiling Black Cauldrons + 4-Frame Animated Campfire + Pixel Veggies + Animated Hooded RFMs!
  getStage2Captives().forEach((cap, idx) => {
    const isFreed = s2.freedSlugs.has(cap.slug);
    const isClickable = s2.arrived && !isFreed;
    const isHovered = isClickable && s2.hoveredCaptive === cap.slug;
    const pair = assets.stage2Captives[cap.slug];
    const freeImg = pair ? (pair.free || pair.tied) : null;

    const potW = 296;
    const potH = assets.stage2CauldronPot
      ? Math.round((assets.stage2CauldronPot.naturalHeight / assets.stage2CauldronPot.naturalWidth) * potW)
      : 254;
    const potLeft = Math.round(cap.x - potW / 2);
    const potTop = Math.round(cap.y - potH - 22);
    const splitFrac = 0.255; // Top 25.5% = back rim & dark cauldron interior; bottom 74.5% = curved front rim & unbroken belly!
    const rimY = potTop + Math.round(potH * 0.24);

    // 1) Warm campfire floor glow & click-ready ring on the village dirt
    const fireGlow = 0.68 + 0.32 * Math.sin(state.time * 9 + idx * 1.9);
    const fg = ctx.createRadialGradient(cap.x, cap.y + 8, 14, cap.x, cap.y + 8, 158);
    fg.addColorStop(0, isFreed ? 'rgba(92, 255, 154, 0.32)' : `rgba(255, 132, 24, ${(0.45 * fireGlow).toFixed(2)})`);
    fg.addColorStop(1, 'rgba(255, 90, 0, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(cap.x, cap.y + 8, 158, 38, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isClickable) {
      ctx.save();
      const pulse = 0.55 + 0.45 * Math.sin(state.time * 6 + idx);
      ctx.strokeStyle = isHovered ? '#5ef4ff' : '#ffd54f';
      ctx.lineWidth = isHovered ? 4 : 3;
      ctx.globalAlpha = isHovered ? 1 : 0.72 * pulse;
      ctx.beginPath();
      ctx.ellipse(cap.x, cap.y + 8, 146, 32, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2) 100% STATIC wood-log pile underneath + 4-Frame Pure Pixel Flames dancing smoothly on top!
    if (assets.stage2LogsStatic) {
      const logScale = 0.92;
      const logW = Math.round(assets.stage2LogsStatic.naturalWidth * logScale);
      const logH = Math.round(assets.stage2LogsStatic.naturalHeight * logScale);
      ctx.drawImage(
        assets.stage2LogsStatic,
        Math.round(cap.x - logW / 2),
        Math.round(cap.y + 34 - logH),
        logW,
        logH
      );
    }
    if (!isFreed && assets.stage2FireSheet) {
      const fireFrameIdx = Math.floor(state.time * 7.5 + idx) % 4;
      const fb = STAGE2_FIRE_BOXES[fireFrameIdx];
      const fireScale = 0.78;
      const fireW = Math.round(fb.w * fireScale);
      const fireH = Math.round(fb.h * fireScale);
      const fireX = Math.round(cap.x - fb.ax * fireScale);
      const fireBaseY = cap.y + 12;
      const fireY = Math.round(fireBaseY - fb.ay * fireScale);
      ctx.drawImage(assets.stage2FireSheet, fb.x, fb.y, fb.w, fb.h, fireX, fireY, fireW, fireH);
    }

    // 3) Draw BACK TOP RIM & DARK INTERIOR of the intact black iron cauldron
    if (assets.stage2CauldronPot) {
      const srcSplit = Math.round(assets.stage2CauldronPot.naturalHeight * splitFrac);
      const dstSplit = Math.round(potH * splitFrac);
      ctx.save();
      if (isHovered) ctx.filter = 'brightness(1.16) drop-shadow(0 0 10px rgba(94, 244, 255, 0.85))';
      ctx.drawImage(
        assets.stage2CauldronPot,
        0, 0, assets.stage2CauldronPot.naturalWidth, srcSplit,
        potLeft, potTop, potW, dstSplit
      );
      ctx.restore();
    }

    // 4) Draw UNHOODED 3-State R1 RFM (Chill 0-45s -> Warm/Sweaty 45-70s -> Boiling Panic 70-90s!)
    //    or hooded fallback for R2/R3/R4, clipped cleanly to the EXACT CURVED INNER OVAL of the cauldron rim!
    if (!isFreed) {
      const elapsedSec = s2.duration - s2.remaining;
      const r1CauldronSet = STAGE2_R1_CAULDRON_META[cap.slug];
      const rimCenterY = potTop + potH * 0.145;
      const rimRx = potW * 0.345;
      const rimRy = potH * 0.112;

      if (r1CauldronSet && assets.stage2R1CauldronSheet && assets.stage2R1CauldronSheet.naturalWidth) {
        const isBoiling = elapsedSec >= 70 || s2.arrived;
        const isWarm = !isBoiling && elapsedSec >= 45;
        let frameKey = 'chill0';
        let shiverX = 0;
        let bobY = Math.sin(state.time * 1.45 + idx * 1.3) * 1.1;

        if (isBoiling) {
          const boilFactor = s2.arrived ? 1 : clamp((elapsedSec - 70) / 20, 0, 1);
          frameKey = (Math.floor(s2.panicPhase + idx * 0.7) % 2 === 0) ? 'boil0' : 'boil1';
          shiverX = Math.sin(state.time * lerp(14, 28, boilFactor) + idx * 2.1) * lerp(2.0, 4.4, boilFactor);
          bobY = Math.sin(state.time * lerp(8, 15, boilFactor) + idx * 1.4) * lerp(2.2, 4.4, boilFactor);
        } else if (isWarm) {
          const warmFactor = clamp((elapsedSec - 45) / 25, 0, 1);
          const warmBeat = elapsedSec >= 50
            ? Math.floor(s2.panicPhase * 0.75 + idx * 0.7)
            : Math.floor(state.time * 0.9 + idx * 0.8);
          frameKey = (warmBeat % 2 === 0) ? 'warm0' : 'warm1';
          shiverX = elapsedSec >= 50
            ? Math.sin(state.time * lerp(6, 13, warmFactor) + idx * 1.9) * lerp(0.7, 1.9, warmFactor)
            : 0;
          bobY = Math.sin(state.time * lerp(2.4, 5.2, warmFactor) + idx * 1.4) * lerp(1.2, 2.2, warmFactor);
        } else {
          // 0-45s: Cool/pleasant spa bath — calm happy smiling alternation!
          frameKey = (Math.floor(state.time * 0.65 + idx * 0.9) % 2 === 0) ? 'chill0' : 'chill1';
        }
        if (isHovered) bobY -= 5;

        const cm = r1CauldronSet[frameKey] || r1CauldronSet.chill0;
        const cScale = cm.scale || 1;
        const dw = Math.round(cm.w * cScale);
        const dh = Math.round(cm.h * cScale);
        const dx = Math.round(cap.x - cm.anchorX * cScale + shiverX);
        const dy = Math.round(rimY + 32 - cm.anchorY * cScale + bobY);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cap.x - rimRx - 44, potTop - 220);
        ctx.lineTo(cap.x + rimRx + 44, potTop - 220);
        ctx.lineTo(cap.x + rimRx + 44, rimCenterY);
        ctx.lineTo(cap.x + rimRx, rimCenterY);
        ctx.ellipse(cap.x, rimCenterY, rimRx, rimRy, 0, 0, Math.PI, false);
        ctx.lineTo(cap.x - rimRx - 44, rimCenterY);
        ctx.closePath();
        ctx.clip();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(assets.stage2R1CauldronSheet, cm.x, cm.y, cm.w, cm.h, dx, dy, dw, dh);
        ctx.restore();
      } else if (assets.stage2HoodedSheet) {
        const col = getHoodColForSlug(cap.slug);
        const isPanicking = elapsedSec >= 50 || s2.arrived;
        const heatFactor = s2.arrived ? 1 : clamp((elapsedSec - 50) / 40, 0, 1);
        const animFrame = isPanicking ? (Math.floor(s2.panicPhase + idx * 0.7) % 2) : 0;
        const hb = STAGE2_HOOD_BOXES[animFrame * 4 + col];
        const hoodScale = 0.56;
        const dw = Math.round(hb.w * hoodScale);
        const dh = Math.round(hb.h * hoodScale);
        const shiverX = isPanicking
          ? Math.sin(state.time * lerp(6, 26, heatFactor) + idx * 2.1) * lerp(1.0, 4.2, heatFactor)
          : 0;
        const bobY = (isPanicking
          ? Math.sin(state.time * lerp(3.2, 14, heatFactor) + idx * 1.4) * lerp(1.6, 4.4, heatFactor)
          : Math.sin(state.time * 1.4 + idx * 1.4) * 1.0) + (isHovered ? -5 : 0);
        const dx = Math.round(cap.x - dw / 2 + shiverX);
        const dy = Math.round(rimY - dh + 46 + bobY);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cap.x - rimRx, potTop - 220);
        ctx.lineTo(cap.x + rimRx, potTop - 220);
        ctx.lineTo(cap.x + rimRx, rimCenterY);
        ctx.ellipse(cap.x, rimCenterY, rimRx, rimRy, 0, 0, Math.PI, false);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(assets.stage2HoodedSheet, hb.x, hb.y, hb.w, hb.h, dx, dy, dw, dh);
        ctx.restore();
      }
    }

    // 5) Draw FRONT CURVED LIP, HANDLES & UNBROKEN ROUND BELLY of the black iron cauldron cleanly IN FRONT of the RFM!
    if (assets.stage2CauldronPot) {
      const srcSplit = Math.round(assets.stage2CauldronPot.naturalHeight * splitFrac);
      const srcRemH = assets.stage2CauldronPot.naturalHeight - srcSplit;
      const dstSplit = Math.round(potH * splitFrac);
      const dstRemH = potH - dstSplit;
      ctx.save();
      if (isHovered) ctx.filter = 'brightness(1.16) drop-shadow(0 0 12px rgba(94, 244, 255, 0.85))';
      ctx.drawImage(
        assets.stage2CauldronPot,
        0, srcSplit, assets.stage2CauldronPot.naturalWidth, srcRemH,
        potLeft, potTop + dstSplit, potW, dstRemH
      );
      ctx.restore();
    }

    // 5.5) Foreground dancing pixel flames licking naturally in front of the bottom curve of the pot (full unclipped flames!)
    if (!isFreed && assets.stage2FireSheet) {
      const frontIdx = (Math.floor(state.time * 7.5 + idx) + 2) % 4;
      const ffb = STAGE2_FIRE_BOXES[frontIdx];
      const fScale = 0.44;
      const fw = Math.round(ffb.w * fScale);
      const fh = Math.round(ffb.h * fScale);
      const fx = Math.round(cap.x - ffb.ax * fScale);
      const fy = Math.round(cap.y + 18 - ffb.ay * fScale);
      ctx.drawImage(assets.stage2FireSheet, ffb.x, ffb.y, ffb.w, ffb.h, fx, fy, fw, fh);
    }

    // 6) Rising cartoon pixel steam wisps & bubbles scaling naturally with water temperature (Chill -> Warm -> Boiling!)
    if (!isFreed) {
      const elapsedSec = s2.duration - s2.remaining;
      const isBoilSteam = elapsedSec >= 70 || s2.arrived;
      const isWarmSteam = !isBoilSteam && elapsedSec >= 45;
      const wispCount = isBoilSteam ? 7 : isWarmSteam ? 5 : 2;
      const steamSpeed = isBoilSteam ? 1.55 : isWarmSteam ? 1.0 : 0.55;
      const steamAlpha = isBoilSteam ? 0.52 : isWarmSteam ? 0.36 : 0.18;
      for (let st = 0; st < wispCount; st++) {
        const sp = (state.time * steamSpeed + st / wispCount + idx * 0.19) % 1;
        const sx = Math.round(cap.x + (st - (wispCount - 1) / 2) * (isBoilSteam ? 24 : 34) + Math.sin(sp * 7 + st + idx) * 8);
        const sy = Math.round(rimY - 6 - sp * (isBoilSteam ? 96 : 72));
        const sz = Math.round((isBoilSteam ? 8 : 6) + sp * 8);
        ctx.fillStyle = `rgba(238, 248, 255, ${(steamAlpha * (1 - sp)).toFixed(2)})`;
        ctx.fillRect(sx - Math.floor(sz / 2), sy - Math.floor(sz / 2), sz, sz);
      }
    }

    // 9) If FREED: RFM jumps happily OUT & IN FRONT of the pot celebrating, revealing their clean name!
    if (isFreed && freeImg) {
      const targetH = cap.h || 234;
      const hopY = -Math.abs(Math.sin(state.time * 6.8 + idx * 1.5)) * 14;
      ctx.save();
      ctx.filter = 'drop-shadow(0 0 12px rgba(92, 255, 154, 0.72))';
      const cheerKey = Math.floor(state.time * 3.4 + idx) % 2 === 0 ? 'cheer1' : 'cheer2';
      if (!drawRfmAtlasFrame(ctx, cap.slug, cheerKey, cap.x, cap.y - 14 + hopY, targetH)) {
        const targetW = Math.round((freeImg.naturalWidth / freeImg.naturalHeight) * targetH);
        ctx.drawImage(freeImg, Math.round(cap.x - targetW / 2), Math.round(cap.y - targetH - 14 + hopY), targetW, targetH);
      }
      ctx.restore();
    }

    // Click-to-rescue prompt badge above each cauldron once 00:00 hits!
    if (isClickable) {
      const bob = Math.sin(state.time * 5 + idx) * 4;
      const promptTxt = '🔓 ẤN CỨU KHỎI NỒI';
      ctx.font = 'bold 14px "Chakra Petch", sans-serif';
      const pw = Math.ceil(ctx.measureText(promptTxt).width) + 18;
      const ph = 24;
      const px = Math.round(cap.x - pw / 2);
      const py = Math.round(potTop - 132 + bob);
      ctx.fillStyle = '#090612';
      ctx.fillRect(px - 2, py - 2, pw + 4, ph + 4);
      ctx.fillStyle = isHovered ? '#5ef4ff' : '#ffd54f';
      ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = '#12081a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(promptTxt, cap.x, py + ph / 2 + 1);
    }

    // Reveal clean RFM name ONLY AFTER rescued!
    if (isFreed) {
      const tag = cap.name;
      ctx.font = 'bold 16px "Chakra Petch", sans-serif';
      const tw = Math.ceil(ctx.measureText(tag).width) + 22;
      const th = 26;
      const tx = Math.round(cap.x - tw / 2);
      const ty = Math.round(cap.y - 8);
      ctx.fillStyle = '#0c0814';
      ctx.fillRect(tx - 2, ty - 2, tw + 4, th + 4);
      ctx.fillStyle = '#5cff9a';
      ctx.fillRect(tx, ty, tw, th);
      ctx.fillStyle = '#0b0816';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, cap.x, ty + th / 2 + 1);
    }
  });

  // LAYER 4: Stage 2 particles (dust, rescue bursts, fire embers)
  for (const p of s2.particles) {
    const a = clamp(p.life / p.maxLife, 0, 1);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // LAYER 5: Crisp pixel speech bubbles
  for (const b of s2.bubbles) {
    drawPixelSpeechBubble(ctx, b.x, b.y, b.text, b.style, VIEW_W);
  }
}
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
// STAGE 3 — VÙNG ĐẤT ẢO ẢNH (3 PIXEL LANDMARKS) + ORION STAR VORTEX FINALE
// ============================================================================
const stage3Canvas = document.getElementById('stage3-canvas');
const stage3Ctx = stage3Canvas ? stage3Canvas.getContext('2d') : null;

// Tù Trưởng Mỹ & Thầy Mo Kiên (đeo mặt nạ Aku Aku) standing together cleanly above Stage 3 dialogue box!
const STAGE3_CHIEF_HOUSE_POS = { x: 1110, y: 572, drawH: 264 };
const STAGE3_SHAMAN_HOUSE_POS = { x: 938, y: 550, drawH: 174 };
const STAGE4_ALTAR_POS = { x: 1086, y: 556, drawH: 184 };
const STAGE4_SHAMAN_META = {"standH":300,"hd":true,"frames":{"idle":{"x":10,"y":10,"w":273,"h":356,"anchorX":0.466},"talk1":{"x":293,"y":10,"w":318,"h":356,"anchorX":0.546},"talk2":{"x":621,"y":10,"w":321,"h":356,"anchorX":0.537},"forget":{"x":952,"y":13,"w":282,"h":353,"anchorX":0.514},"cast1":{"x":1244,"y":10,"w":332,"h":356,"anchorX":0.509},"cast2":{"x":1586,"y":1,"w":310,"h":365,"anchorX":0.522},"walk0":{"x":1906,"y":11,"w":298,"h":355,"anchorX":0.463},"cheer":{"x":2214,"y":0,"w":301,"h":366,"anchorX":0.503}}};
const STAGE3_BRAZIERS = [
  { x: 789, y: 458 },
  { x: 1184, y: 458 },
];

const STAGE4_CRATES = [
  { key: 'family',        label: 'GIA ĐÌNH',  accent: '#ff8ea6', carryX: 368, carryY: 544, pickX: 386, pickY: 472, delay: 0.0 },
  { key: 'work',          label: 'CÔNG VIỆC', accent: '#ffe26a', carryX: 514, carryY: 562, pickX: 614, pickY: 488, delay: 0.16 },
  { key: 'entertainment', label: 'GIẢI TRÍ',  accent: '#6ef4ff', carryX: 660, carryY: 544, pickX: 842, pickY: 472, delay: 0.32 },
];

// 11 Work Memory sentences + exact highlighted keywords from user spec -> "Orion đỉnh cao, Orion khác biệt, Orion siêu bùng nổ"
const STAGE4_WORK_SENTENCES = [
  { num: 1,  before: '',                         key: 'Bùng',  after: ' cháy ngày mở bán điện thoại mới.', slotId: 'slot-bung', primary: false },
  { num: 2,  before: 'Chạm ',                    key: 'đỉnh',  after: ' doanh số tháng này.',              slotId: 'slot-dinh', primary: true  },
  { num: 3,  before: 'Giơ điện thoại lên ',      key: 'cao',   after: ' cho khách xem.',                   slotId: 'slot-cao',  primary: true  },
  { num: 4,  before: 'Mỗi khách một nhu cầu ',   key: 'khác',  after: ' nhau.',                            slotId: 'slot-khac', primary: true  },
  { num: 5,  before: 'Kỹ thuật viên ',           key: 'biệt',  after: ' lập kiểm tra máy.',                slotId: 'slot-biet', primary: true  },
  { num: 6,  before: 'Đội bán hàng ',            key: 'siêu',  after: ' tốc chốt đơn.',                    slotId: 'slot-sieu', primary: true  },
  { num: 7,  before: 'Cả cửa hàng ',             key: 'nổ',    after: ' tung tiếng reo.',                  slotId: 'slot-no',   primary: true  },
  { num: 8,  before: 'Trainer đứng trên ',       key: 'đỉnh',  after: ' sân khấu.',                        slotId: 'slot-dinh', primary: false },
  { num: 9,  before: 'Hai điện thoại ',          key: 'khác',  after: ' màu trên quầy.',                   slotId: 'slot-khac', primary: false },
  { num: 10, before: 'Nhiệt huyết ',             key: 'bùng',  after: ' lên đầu ca bán hàng.',             slotId: 'slot-bung', primary: true  },
  { num: 11, before: '',                         key: 'Orion', after: ' chòm sao thợ săn',                 slotId: 'slot-orion-1', primary: true },
];

const STAGE4_SPELL_ROWS = [
  [
    { id: 'slot-orion-1', text: 'Orion',  srcNum: 11, order: 0 },
    { id: 'slot-dinh',    text: 'đỉnh',   srcNum: 2,  order: 1, extraSrcNums: [8] },
    { id: 'slot-cao',     text: 'cao,',   srcNum: 3,  order: 2 },
  ],
  [
    { id: 'slot-orion-2', text: 'Orion',  srcNum: 11, order: 3 },
    { id: 'slot-khac',    text: 'khác',   srcNum: 4,  order: 4, extraSrcNums: [9] },
    { id: 'slot-biet',    text: 'biệt,',  srcNum: 5,  order: 5 },
  ],
  [
    { id: 'slot-orion-3', text: 'Orion',  srcNum: 11, order: 6 },
    { id: 'slot-sieu',    text: 'siêu',   srcNum: 6,  order: 7 },
    { id: 'slot-bung',    text: 'bùng',   srcNum: 10, order: 8, extraSrcNums: [1] },
    { id: 'slot-no',      text: 'nổ',     srcNum: 7,  order: 9 },
  ],
];

function getStage3Dialogue(phase) {
  const trainerName = getActiveTrainer().name;
  if (phase === 'chief_team_line') {
    return {
      speaker: '⚔️ S TEAM',
      portraitKind: 's_team',
      portraitTag: 'S TEAM',
      isShaman: false,
      voiceClip: 'stage3_team_line',
      text: `Xin chào Tù trưởng Mỹ ! Xin chào thầy mo ${trainerName} ! Chúng tôi bị một hố đen kéo tới hòn đảo này. Xin tù trưởng và thầy mo hãy giúp chúng tôi làm phép để quay trở về. Cả buổi lễ Kick-Off đang đợi chúng tôi !`,
      nextHint: '✦ NHẤN MÀN HÌNH ĐỂ TIẾP TỤC ✦',
    };
  }
  if (phase === 'chief_forget') {
    return {
      speaker: `🪶 THẦY MO ${trainerName.toUpperCase()}`,
      portraitKind: 'shaman',
      portraitTag: `THẦY MO ${trainerName.toUpperCase()}`,
      isShaman: true,
      voiceClip: 'stage3_shaman_forget',
      text: 'Muốn được trở về cũng dễ thôi. Các ngươi đã có được 3 bảo vật của đảo ta, nhưng các ngươi cần thêm câu thần chú để làm lễ nữa. Thần chú đó là....là....là...là gì ý nhỉ ? Sao đúng lúc cần thì lại không thể nhớ ra thế này ! May mắn là ta cũng đã có ghi lại câu thần chú này vào các mảnh kí ức của ta rồi. Các bạn PS ơi ! Các bạn giúp ta với !',
      nextHint: '✦ NHẤN MÀN HÌNH ĐỂ XEM LUẬT CHƠI ✦',
    };
  }
  if (phase === 'altar_team_line') {
    return {
      speaker: '⚔️ S TEAM',
      portraitKind: 's_team',
      portraitTag: 'S TEAM',
      isShaman: false,
      voiceClip: 'stage4_team_line',
      text: `Xin chào thầy mo ${trainerName}, chúng tôi đã thu thập được kí ức của thầy mo rồi. Xin thầy mo hãy giúp chúng tôi tìm ra câu thần chú`,
      nextHint: '✦ NHẤN MÀN HÌNH ĐỂ CHỌN THÙNG KÍ ỨC ✦',
    };
  }
  return null;
}

// Live animated Classic RPG close-up portrait renderer for Stage 3 & Stage 4 dialogue box (S Team / Tù Trưởng Mỹ)
function drawStage3RpgPortrait(dlg, talking, t) {
  const cv = document.getElementById('stage3-dialogue-portrait-canvas');
  if (!cv || !dlg) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const isChief = dlg.portraitKind === 'chief_my';
  const isShaman = dlg.portraitKind === 'shaman';
  const isMystic = isChief || isShaman;
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 8, W * 0.5, H * 0.48, W * 0.72);
  if (isMystic) {
    bg.addColorStop(0, '#472c58');
    bg.addColorStop(0.55, '#22183c');
    bg.addColorStop(1, '#100c22');
  } else {
    bg.addColorStop(0, '#1e355c');
    bg.addColorStop(0.58, '#141a38');
    bg.addColorStop(1, '#0d0c20');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle retro pixel scanlines matching Danh Chột's RPG portrait
  ctx.fillStyle = isMystic ? 'rgba(255, 226, 106, 0.08)' : 'rgba(110, 244, 255, 0.07)';
  for (let y = 4; y < H; y += 6) ctx.fillRect(0, y, W, 2);

  const frameEl = document.getElementById('stage3-dialogue-portrait-frame');
  if (frameEl) {
    frameEl.classList.toggle('is-speaking', !isMystic && !!talking);
    frameEl.classList.toggle('is-cheer', isMystic);
    frameEl.classList.remove('is-shock');
  }
  const tagEl = document.getElementById('stage3-dialogue-portrait-tag');
  if (tagEl && dlg.portraitTag) tagEl.textContent = dlg.portraitTag;

  const bobY = talking ? Math.round(Math.sin(t * 4.8) * 1.5) : Math.round(Math.sin(t * 2.0) * 1);

  if (isShaman) {
    // Thầy Mo Kiên (Aku Aku masked) crisp 2D HD bust portrait!
    const sp = assets.stage4ShamanPortrait;
    if (sp && sp.naturalWidth) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const pad = 4;
      ctx.drawImage(sp, -pad, -pad + bobY, W + pad * 2, H + pad * 2);
      ctx.restore();
    } else if (assets.stage4ShamanAtlas && assets.stage4ShamanAtlas.naturalWidth) {
      const f = STAGE4_SHAMAN_META.frames.forget || STAGE4_SHAMAN_META.frames.idle;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const sc = W / (f.w * 0.72);
      ctx.drawImage(assets.stage4ShamanAtlas, f.x, f.y, f.w, f.h, Math.round((W - f.w * sc) / 2), Math.round(4 + bobY), Math.round(f.w * sc), Math.round(f.h * sc));
      ctx.restore();
    }
    // Playful floating golden '?' thought spark while Thầy Mo forgets the spell!
    const qBob = Math.round(Math.sin(t * 4.5) * 3);
    ctx.fillStyle = '#070514';
    ctx.font = '900 22px "Chakra Petch", sans-serif';
    ctx.fillText('?', W - 26, 30 + qBob);
    ctx.fillStyle = '#ffe26a';
    ctx.fillText('?', W - 28, 28 + qBob);
    return;
  }

  if (isChief) {
    // Tù Trưởng Mỹ close-up bust from assets.stage3ThayMySheet (908x380, 4 frames, face around x=109, y=128)
    const sh = assets.stage3ThayMySheet;
    if (sh && sh.naturalWidth) {
      const fCount = 4;
      const fW = Math.floor(sh.naturalWidth / fCount);
      const fH = sh.naturalHeight;
      const fIdx = talking ? (Math.floor(t * 1.9) % fCount) : 0;
      // Crop close-up around headdress + expressive face + robe collar, flipped facing RIGHT!
      const cropSpan = 172;
      const scale = W / cropSpan;
      const drawW = Math.round(fW * scale);
      const drawH = Math.round(fH * scale);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.translate(Math.round(W * 0.52), Math.round(H * 0.56 + bobY));
      ctx.scale(-1, 1); // Face RIGHT toward dialogue text!
      ctx.drawImage(
        sh,
        fIdx * fW, 0, fW, fH,
        Math.round(-106 * scale),
        Math.round(-134 * scale),
        drawW,
        drawH
      );
      ctx.restore();

      // Playful floating golden pixel '?' thought spark while Tù Trưởng Mỹ forgets the spell!
      const qBob = Math.round(Math.sin(t * 4.5) * 3);
      ctx.fillStyle = '#070514';
      ctx.font = '900 22px "Chakra Petch", sans-serif';
      ctx.fillText('?', W - 26, 30 + qBob);
      ctx.fillStyle = '#ffe26a';
      ctx.fillText('?', W - 28, 28 + qBob);
    }
    return;
  }

  // S TEAM live squad RPG portrait: Active lead RFM (left-back) + Active lead Team Leader (right-front)
  const s3 = state.stage3;
  const rfmActor = (s3.actors || []).find((a) => a.kind === 'rfm');
  const activeRoster = getActiveRoster();
  const leadHero = activeRoster[0] || ROSTER[0];
  const talkBeat = talking ? (Math.floor(t * 1.8) % 2 === 0) : false;

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // 1) Lead RFM bust on left-back (if any RFM is active in this region)
  if (rfmActor) {
    const rfmImg = assets.rfmAtlases && assets.rfmAtlases[rfmActor.slug];
    const rfmMeta = RFM_ATLAS_META[rfmActor.slug];
    if (rfmImg && rfmImg.naturalWidth && rfmMeta) {
      const f = rfmMeta.frames[talkBeat ? 'talk' : 'idle'] || rfmMeta.frames.idle;
      const scale = (W / 128) * 1.04 * (230 / (rfmMeta.standH || 230));
      const dw = Math.round(f.w * scale);
      const dh = Math.round(f.h * scale);
      const anchorX = f.anchorX ?? 0.5;
      ctx.save();
      if (rfmMeta.hd) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; }
      ctx.drawImage(rfmImg, f.x, f.y, f.w, f.h, Math.round(W * 0.30 - dw * anchorX), Math.round(14 + bobY), dw, dh);
      ctx.restore();
    } else {
      const capFree = assets.stage2Captives[rfmActor.slug] && assets.stage2Captives[rfmActor.slug].free;
      if (capFree && capFree.naturalWidth) {
        const dh = Math.round(H * 1.72);
        const dw = Math.round(dh * (capFree.naturalWidth / capFree.naturalHeight));
        ctx.drawImage(capFree, Math.round(W * 0.30 - dw * 0.5), Math.round(14 + bobY), dw, dh);
      }
    }
  }

  // 2) Lead Team Leader bust on right-front (or centered if no RFM)
  if (leadHero) {
    const atlas = assets.atlases[leadHero.id];
    const meta = ATLAS_META[leadHero.id];
    if (atlas && atlas.naturalWidth && meta) {
      const f = meta.frames[talkBeat ? 'talk' : 'idle_alt'] || meta.frames.walk0;
      const scale = (W / (rfmActor ? 114 : 104));
      const dw = Math.round(f.w * scale);
      const dh = Math.round(f.h * scale);
      const anchorX = f.anchorX ?? 0.5;
      const cx = rfmActor ? W * 0.68 : W * 0.50;
      ctx.drawImage(atlas, f.x, f.y, f.w, f.h, Math.round(cx - dw * anchorX), Math.round(10 + bobY), dw, dh);
    }
  }

  ctx.restore();
}

function getStage4CrateRects() {
  const s3 = state.stage3;
  const isPick = s3.phase === 'pick_box';
  const w = 182;
  const h = 176;
  return STAGE4_CRATES.map((c, idx) => {
    const bob = isPick
      ? Math.sin(state.time * 3.0 + idx * 1.3) * 3 - (s3.hoveredCrate === c.key ? 10 : 0)
      : 0;
    const shakeAmt = s3.crateShake[c.key] > 0 ? Math.sin(state.time * 58) * 8 * (s3.crateShake[c.key] / 0.42) : 0;
    const cx = Math.round(c.pickX + shakeAmt);
    const cy = Math.round(c.pickY + bob);
    return {
      ...c,
      cx,
      cy,
      x: Math.round(cx - w / 2),
      y: Math.round(cy - h / 2),
      w,
      h,
    };
  });
}

function getStage4CrateAt(sx, sy) {
  if (state.stage3.mode !== 'mountain_altar' || state.stage3.phase !== 'pick_box') return null;
  const rects = getStage4CrateRects();
  for (let i = rects.length - 1; i >= 0; i--) {
    const r = rects[i];
    if (sx >= r.x - 6 && sx <= r.x + r.w + 6 && sy >= r.y - 10 && sy <= r.y + r.h + 10) {
      return r;
    }
  }
  return null;
}

function clearStage4MemoryTimers() {
  const s3 = state.stage3;
  if (s3.memoryTimers && s3.memoryTimers.length) {
    s3.memoryTimers.forEach((id) => clearTimeout(id));
    s3.memoryTimers = [];
  }
}

function closeStage4MemoryWindow() {
  clearStage4MemoryTimers();
  state.stage3.memoryStep = 0;
  state.stage3.memoryAssembling = false;
  const overlay = document.getElementById('stage4-memory-overlay');
  const flyLayer = document.getElementById('stage4-fly-layer');
  const assembly = document.getElementById('stage4-spell-assembly');
  if (flyLayer) flyLayer.innerHTML = '';
  if (assembly) {
    assembly.classList.add('hidden');
    assembly.classList.remove('is-visible', 'is-complete');
  }
  if (overlay) {
    overlay.classList.add('hidden');
    overlay.classList.remove('step-highlight', 'step-assemble');
  }
}

function openStage4MemoryWindow() {
  const s3 = state.stage3;
  clearStage4MemoryTimers();
  s3.phase = 'memory_window';
  s3.phaseTime = 0;
  s3.hoveredCrate = null;
  s3.shamanBubble = null;
  s3.memoryStep = 0;
  s3.memoryAssembling = false;
  if (stage3Canvas) stage3Canvas.style.cursor = 'default';

  const overlay = document.getElementById('stage4-memory-overlay');
  const listEl = document.getElementById('stage4-sentences-list');
  const assemblyEl = document.getElementById('stage4-spell-assembly');
  const flyLayer = document.getElementById('stage4-fly-layer');
  const stepTag = document.getElementById('stage4-memory-step-tag');
  const hintEl = document.getElementById('stage4-memory-hint');

  if (listEl) {
    listEl.innerHTML = STAGE4_WORK_SENTENCES.map((s) => {
      const beforeTrim = s.before.trim();
      const afterTrim = s.after.trim();
      const beforeHtml = beforeTrim ? `<span class="stage4-plain-seg">${beforeTrim}</span> ` : '';
      const afterHtml = afterTrim ? ` <span class="stage4-plain-seg">${afterTrim}</span>` : '';
      return `<li class="stage4-sentence-item" data-num="${s.num}"><span class="stage4-sentence-num">${s.num}.</span>${beforeHtml}<span class="stage4-key-word" data-num="${s.num}">${s.key}</span>${afterHtml}</li>`;
    }).join('');
  }
  if (assemblyEl) {
    assemblyEl.innerHTML = `<div class="stage4-spell-kicker">✦ THẦN CHÚ TRIỆU HỒI CHÒM SAO ORION ✦</div>` +
      STAGE4_SPELL_ROWS.map((row) =>
        `<div class="stage4-spell-row">${row.map((w) => `<span class="stage4-spell-slot" id="s4-${w.id}">${w.text}</span>`).join('')}</div>`
      ).join('');
    assemblyEl.classList.add('hidden');
    assemblyEl.classList.remove('is-visible', 'is-complete');
  }
  if (flyLayer) flyLayer.innerHTML = '';
  if (stepTag) stepTag.textContent = '11 MẢNH KÍ ỨC';
  if (hintEl) hintEl.textContent = '✦ NHẤN MÀN HÌNH ĐỂ TÌM TỪ KHOÁ THẦN CHÚ ✦';
  if (overlay) {
    overlay.classList.remove('hidden', 'step-highlight', 'step-assemble');
  }
  syncStage3Ui();
  audio.playCardReveal();
}

function launchStage4SpellAssembly() {
  const s3 = state.stage3;
  const overlay = document.getElementById('stage4-memory-overlay');
  const stageEl = document.getElementById('stage4-memory-stage');
  const assemblyEl = document.getElementById('stage4-spell-assembly');
  const flyLayer = document.getElementById('stage4-fly-layer');
  const stepTag = document.getElementById('stage4-memory-step-tag');
  const hintEl = document.getElementById('stage4-memory-hint');
  if (!overlay || !stageEl || !assemblyEl || !flyLayer) return;

  s3.memoryAssembling = true;
  s3.memoryAssembleStart = performance.now();
  if (stepTag) stepTag.textContent = '✦ TỪ KHOÁ VÀNG ĐANG HỘI TỤ ✦';
  if (hintEl) hintEl.textContent = '✦ CÁC TỪ VÀNG ĐANG LẦN LƯỢT XẾP THÀNH CÂU THẦN CHÚ... ✦';

  // Reveal hidden target layout first (slots start at opacity 0) so we can measure exact rects
  assemblyEl.classList.remove('hidden');
  void assemblyEl.offsetWidth;
  assemblyEl.classList.add('is-visible');

  const stageRect = stageEl.getBoundingClientRect();
  const srcRects = {};
  stageEl.querySelectorAll('.stage4-key-word').forEach((el) => {
    srcRects[Number(el.dataset.num)] = el.getBoundingClientRect();
  });

  // Beat A (0 -> 1.35s): Slowly dissolve all non-highlighted words so ONLY golden words float on screen!
  overlay.classList.add('step-assemble');

  // Pentatonic ascending chimes for the 10 golden words -> triumphant climax!
  const CHIME_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 2093.0];

  const flatWords = STAGE4_SPELL_ROWS.flat();
  const DISSOLVE_LEAD_MS = 1350;
  const WORD_STEP_MS = 760;
  const PHRASE_PAUSE_MS = 620;
  const CHARGE_MS = 230;
  const FLY_MS = 1280;

  const getWordLaunchDelay = (order) => {
    // Extra dramatic breath pause after Phrase 1 ("Orion đỉnh cao,") and Phrase 2 ("Orion khác biệt,")
    const phraseBreaks = order >= 6 ? 2 : order >= 3 ? 1 : 0;
    return DISSOLVE_LEAD_MS + order * WORD_STEP_MS + phraseBreaks * PHRASE_PAUSE_MS;
  };

  const spawnFlyWord = (srcNum, text, targetSlotEl, delayMs, isMain, noteIdx) => {
    const startRect = srcRects[srcNum];
    const targetRect = targetSlotEl ? targetSlotEl.getBoundingClientRect() : null;
    if (!startRect || !targetRect) return;

    // Brief glowing white-gold spotlight charge-up at the original sentence before lifting off!
    const chargeId = setTimeout(() => {
      const srcSpan = stageEl.querySelector(`.stage4-key-word[data-num="${srcNum}"]`);
      if (srcSpan) {
        srcSpan.classList.add('is-charging');
      }
      if (isMain) {
        const freq = CHIME_NOTES[noteIdx % CHIME_NOTES.length] * 0.5;
        audio.tone(freq, 0.14, 'triangle', 0.045, 0, freq * 1.15);
      }
    }, Math.max(0, delayMs - CHARGE_MS));
    s3.memoryTimers.push(chargeId);

    const timerId = setTimeout(() => {
      const srcSpan = stageEl.querySelector(`.stage4-key-word[data-num="${srcNum}"]`);
      if (srcSpan) {
        srcSpan.classList.remove('is-charging');
        if (srcNum !== 11 || targetSlotEl.id === 's4-slot-orion-3') {
          srcSpan.classList.add('is-launched');
        }
      }

      const sx = startRect.left - stageRect.left;
      const sy = startRect.top - stageRect.top;
      const tx = targetRect.left - stageRect.left;
      const ty = targetRect.top - stageRect.top;

      const fly = document.createElement('span');
      fly.className = 'stage4-fly-word';
      fly.textContent = text;
      fly.style.fontSize = '26px';
      fly.style.transform = `translate(${sx}px, ${sy}px)`;
      flyLayer.appendChild(fly);

      const startTime = performance.now();
      let lastSparkTs = startTime;
      const arcLift = (sy > ty ? -64 : -48) - (noteIdx % 3) * 16;
      const curveSide = (sx < tx ? -28 : 28) * (isMain ? 1 : -1);

      const animStep = (now) => {
        const p = clamp((now - startTime) / FLY_MS, 0, 1);
        const e = easeInOutCubic(p);
        const arc = Math.sin(p * Math.PI);
        const curX = lerp(sx, tx, e) + arc * curveSide;
        const curY = lerp(sy, ty, e) + arc * arcLift;
        const curSize = lerp(26, 56, e);
        fly.style.fontSize = `${curSize.toFixed(1)}px`;
        fly.style.transform = `translate(${curX.toFixed(1)}px, ${curY.toFixed(1)}px)`;

        // Leave glowing golden pixel stardust trail along the slow majestic flight arc!
        if (isMain && p > 0.06 && p < 0.92 && now - lastSparkTs >= 85) {
          lastSparkTs = now;
          const sp = document.createElement('span');
          sp.className = 'stage4-fly-spark';
          sp.style.left = `${(curX + curSize * 0.45 + (Math.random() - 0.5) * 18).toFixed(1)}px`;
          sp.style.top = `${(curY + curSize * 0.4 + (Math.random() - 0.5) * 14).toFixed(1)}px`;
          flyLayer.appendChild(sp);
          setTimeout(() => sp.remove(), 660);
        }

        if (!isMain && p > 0.68) {
          fly.style.opacity = String(clamp(1 - (p - 0.68) / 0.32, 0, 1));
        }

        if (p < 1) {
          requestAnimationFrame(animStep);
        } else {
          fly.remove();
          if (isMain && targetSlotEl) {
            targetSlotEl.classList.add('is-landed');
            const landFreq = CHIME_NOTES[noteIdx % CHIME_NOTES.length];
            audio.tone(landFreq, 0.24, 'triangle', 0.075, 0);
            audio.tone(landFreq * 1.5, 0.16, 'sine', 0.035, 0.04);
            const pos = getElementViewportCenter(targetSlotEl);
            spawnUiBurst(pos.x, pos.y, ['#ffe26a', '#fff6c2', '#6ef4ff', '#ffffff'], 16);
          }
        }
      };
      requestAnimationFrame(animStep);
    }, delayMs);
    s3.memoryTimers.push(timerId);
  };

  flatWords.forEach((w) => {
    const slotEl = document.getElementById(`s4-${w.id}`);
    const delayMs = getWordLaunchDelay(w.order);
    spawnFlyWord(w.srcNum, w.text, slotEl, delayMs, true, w.order);
    if (w.extraSrcNums) {
      w.extraSrcNums.forEach((extraNum) => {
        spawnFlyWord(extraNum, w.text.replace(',', ''), slotEl, delayMs + 90, false, w.order);
      });
    }
  });

  const lastDelay = getWordLaunchDelay(flatWords[flatWords.length - 1].order);
  const totalDoneMs = lastDelay + FLY_MS + 220;
  const doneId = setTimeout(() => {
    stageEl.querySelectorAll('.stage4-key-word').forEach((el) => {
      el.classList.remove('is-charging');
      el.classList.add('is-launched');
    });
    s3.memoryAssembling = false;
    assemblyEl.classList.add('is-complete');
    if (stepTag) stepTag.textContent = '★ ĐÃ TÌM RA THẦN CHÚ ★';
    if (hintEl) hintEl.textContent = '✦ NHẤN MÀN HÌNH ĐỂ LÀM LỄ TRIỆU HỒI CHÒM SAO ORION ✦';
    audio.playVictoryFanfare();
    const pos = getElementViewportCenter(assemblyEl);
    spawnUiBurst(pos.x, pos.y, ['#ffe26a', '#5cff9a', '#6ef4ff', '#ffffff'], 42);
    setTimeout(() => spawnUiBurst(pos.x - 160, pos.y - 30, ['#ffe26a', '#ffffff'], 20), 220);
    setTimeout(() => spawnUiBurst(pos.x + 160, pos.y + 30, ['#6ef4ff', '#ffe26a'], 20), 420);
  }, totalDoneMs);
  s3.memoryTimers.push(doneId);
}

function advanceStage4MemoryWindow() {
  const s3 = state.stage3;
  const overlay = document.getElementById('stage4-memory-overlay');
  if (!overlay || overlay.classList.contains('hidden')) return;

  if (s3.memoryStep === 0) {
    // Click #1: Highlight all marked words + Orion in glowing gold!
    s3.memoryStep = 1;
    overlay.classList.add('step-highlight');
    const stepTag = document.getElementById('stage4-memory-step-tag');
    const hintEl = document.getElementById('stage4-memory-hint');
    if (stepTag) stepTag.textContent = '✦ CÁC TỪ KHOÁ ĐÃ PHÁT SÁNG ✦';
    if (hintEl) hintEl.textContent = '✦ NHẤN MÀN HÌNH ĐỂ GHÉP CÂU THẦN CHÚ ✦';
    audio.playCardReveal();
    const pos = getElementViewportCenter(overlay);
    spawnUiBurst(pos.x, pos.y, ['#ffe26a', '#ff9d2e', '#ffffff'], 28);
  } else if (s3.memoryStep === 1) {
    // Click #2: Plain words vanish, golden words fly into "Orion đỉnh cao, Orion khác biệt, Orion siêu bùng nổ"!
    s3.memoryStep = 2;
    audio.playStart();
    launchStage4SpellAssembly();
  } else if (s3.memoryStep === 2) {
    if (s3.memoryAssembling) {
      // Prevent accidental double-click skip during the first 2 seconds of the slow reveal
      if (performance.now() - s3.memoryAssembleStart < 2000) return;
      clearStage4MemoryTimers();
      s3.memoryAssembling = false;
      const flyLayer = document.getElementById('stage4-fly-layer');
      if (flyLayer) flyLayer.innerHTML = '';
      document.querySelectorAll('#stage4-memory-stage .stage4-key-word').forEach((el) => {
        el.classList.remove('is-charging');
        el.classList.add('is-launched');
      });
      document.querySelectorAll('#stage4-spell-assembly .stage4-spell-slot').forEach((el) => el.classList.add('is-landed'));
      const assemblyEl = document.getElementById('stage4-spell-assembly');
      if (assemblyEl) assemblyEl.classList.add('is-visible', 'is-complete');
      const stepTag = document.getElementById('stage4-memory-step-tag');
      const hintEl = document.getElementById('stage4-memory-hint');
      if (stepTag) stepTag.textContent = '★ ĐÃ TÌM RA THẦN CHÚ ★';
      if (hintEl) hintEl.textContent = '✦ NHẤN MÀN HÌNH ĐỂ LÀM LỄ TRIỆU HỒI CHÒM SAO ORION ✦';
      audio.playVictoryFanfare();
      return;
    }
    // Click #3: Close memory window -> Shaman casts skyward ritual -> Camera pans up -> Orion Grand Finale!
    closeStage4MemoryWindow();
    s3.phase = 'ritual_ascend';
    s3.phaseTime = 0;
    s3.flashAlpha = 0.45;
    setStage3CameraTarget('ritual_ascend');
    audio.playStart();
    syncStage3Ui();
  }
}

function spawnStage3Actors(mode = 'chief_house') {
  const teamleads = getActiveRoster();
  const rfms = getStage2Captives();
  const actors = [];
  const carriers = [];
  const isAltar = mode === 'mountain_altar';

  // On Stage 4, assign 3 REAL active Teamleads (TLDs) to carry the 3 heavy memory crates!
  const carrierTldIds = new Set();
  if (isAltar) {
    const regionFallback = getRegionRoster();
    const carrierPool = [...teamleads];
    for (const r of regionFallback) {
      if (carrierPool.length >= 3) break;
      if (!carrierPool.some((c) => c.id === r.id)) carrierPool.push(r);
    }
    STAGE4_CRATES.forEach((cr, idx) => {
      const hero = carrierPool[idx % Math.max(1, carrierPool.length)];
      if (!hero) return;
      carrierTldIds.add(hero.id);
      carriers.push({
        ...cr,
        idx,
        tldId: hero.id,
        tag: hero.tag,
        animOffset: idx * 0.55,
      });
    });
  }

  // Stage 2 RFMs lead the supporting team on the left flank
  rfms.forEach((cap, idx) => {
    const frac = rfms.length === 1 ? 0.5 : idx / (rfms.length - 1);
    const destX = isAltar
      ? (rfms.length === 1 ? 136 : lerp(64, 194, frac))
      : (rfms.length === 1 ? 548 : lerp(456, 628, frac));
    const destY = isAltar
      ? (652 + (idx % 2) * 4)
      : (542 + (idx % 2) * 10);
    const isR1Rfm = cap.slug === 'thang' || cap.slug === 'hung' || cap.slug === 'long';
    actors.push({
      kind: 'rfm',
      slug: cap.slug,
      startX: -120 - idx * 85,
      x: -120 - idx * 85,
      y: destY,
      destX,
      destY,
      h: isR1Rfm ? 194 : Math.round((cap.h || 260) * 0.72),
      delay: idx * 0.08,
      animOffset: idx * 0.4,
    });
  });

  // Nữ Thổ Dân (local village guide) accompanies S TEAM into Chief's House (Stage 3) & up to the Mountain Altar (Stage 4)!
  actors.push({
    kind: 'tribal_guide',
    startX: isAltar ? -85 : -70,
    x: isAltar ? -85 : -70,
    y: isAltar ? 656 : 550,
    destX: isAltar ? 264 : 756,
    destY: isAltar ? 656 : 550,
    h: isAltar ? 182 : 194,
    delay: 0.02,
    animOffset: 0.25,
  });

  // Remaining Stage 1 Teamleads (excluding the 3 real TLD carriers on Stage 4 so nobody is duplicated!)
  const walkTeamleads = isAltar ? teamleads.filter((h) => !carrierTldIds.has(h.id)) : teamleads;
  const tlCount = walkTeamleads.length;
  walkTeamleads.forEach((hero, idx) => {
    let destX;
    let destY;
    if (isAltar) {
      if (tlCount <= 6) {
        const frac = tlCount <= 1 ? 0.5 : idx / (tlCount - 1);
        destX = lerp(42, 232, frac);
        destY = 574;
      } else {
        const row = idx % 2;
        const rowIdx = Math.floor(idx / 2);
        const rowTotal = Math.ceil((tlCount - row) / 2);
        const frac = rowTotal <= 1 ? 0.5 : rowIdx / (rowTotal - 1);
        destX = lerp(36, 230, frac) + row * 12;
        destY = row === 0 ? 556 : 582;
      }
    } else {
      const row = idx % 2;
      const rowIdx = Math.floor(idx / 2);
      const rowTotal = Math.ceil((tlCount - row) / 2);
      const frac = rowTotal <= 1 ? 0.5 : rowIdx / (rowTotal - 1);
      destX = lerp(62, 368, frac) + row * 22;
      destY = row === 0 ? 534 : 552;
    }
    actors.push({
      kind: 'tld',
      id: hero.id,
      startX: -180 - idx * 62,
      x: -180 - idx * 62,
      y: destY,
      destX,
      destY,
      delay: 0.14 + idx * 0.06,
      animOffset: idx * 0.35,
    });
  });

  return { actors, carriers };
}

function syncStage3Ui() {
  const s3 = state.stage3;
  const hint = document.getElementById('stage3-click-hint');
  const box = document.getElementById('stage3-dialogue-box');
  const speakerEl = document.getElementById('stage3-dialogue-speaker');
  const textEl = document.getElementById('stage3-dialogue-text');
  const nextEl = document.getElementById('stage3-dialogue-next');

  const dlg = getStage3Dialogue(s3.phase);
  if (dlg && box) {
    const isNewLine = s3.typedPhase !== s3.phase;
    if (isNewLine) {
      s3.typedPhase = s3.phase;
      s3.typedChars = 0;
      if (dlg.voiceClip) audio.playNpcClip(dlg.voiceClip);
    }
    box.classList.remove('hidden');
    box.classList.toggle('is-shaman', !!dlg.isShaman);
    box.classList.toggle('is-spell-only', !!dlg.isSpellOnly);
    if (speakerEl) speakerEl.textContent = dlg.speaker;
    if (textEl) textEl.textContent = dlg.text.slice(0, Math.floor(s3.typedChars));
    if (nextEl) nextEl.textContent = dlg.nextHint;
    if (hint) hint.classList.add('hidden');
    drawStage3RpgPortrait(dlg, s3.typedChars < dlg.text.length || audio.isStage1NpcVoicePlaying(), state.time);
  } else {
    if (s3.typedPhase) audio.stopStage1NpcVoice();
    s3.typedPhase = '';
    s3.typedChars = 0;
    if (box) box.classList.remove('is-spell-only');
    if (box) box.classList.add('hidden');
    if (hint) {
      if (s3.phase === 'pick_box') {
        hint.classList.remove('hidden');
        hint.textContent = '✦ ẤN VÀO CHIẾC THÙNG "CÔNG VIỆC" Ở GIỮA MÀN HÌNH ĐỂ MỞ KÍ ỨC ✦';
      } else if (s3.phase === 'deliver_crates') {
        hint.classList.remove('hidden');
        hint.textContent = '✦ S TEAM ĐANG KHỆ NỆ BÊ 3 THÙNG KÍ ỨC RA GIỮA MÀN HÌNH... ✦';
      } else if (s3.phase === 'approach') {
        hint.classList.remove('hidden');
        hint.textContent = s3.mode === 'chief_house'
          ? '✦ S TEAM ĐANG TIẾN VÀO NHÀ TÙ TRƯỞNG MỸ... ✦'
          : '✦ S TEAM ĐANG KHỆ NỆ BÊ 3 THÙNG KÍ ỨC LÊN ĐÀN TẾ ĐỈNH NÚI... ✦';
      } else {
        hint.classList.add('hidden');
      }
    }
  }
}

function setStage3CameraTarget(phase) {
  const s3 = state.stage3;
  const isChief = s3.mode === 'chief_house';
  if (phase === 'chief_forget' || phase === 'chief_rules') {
    s3.targetZoom = 1.38;
    const halfW = VIEW_W / (2 * s3.targetZoom);
    const halfH = VIEW_H / (2 * s3.targetZoom);
    s3.targetCamX = clamp(1005, halfW, VIEW_W - halfW);
    s3.targetCamY = clamp(445, halfH, VIEW_H - halfH);
  } else if (phase === 'ritual_ascend') {
    s3.targetZoom = 1.12;
    const halfW = VIEW_W / (2 * s3.targetZoom);
    const halfH = VIEW_H / (2 * s3.targetZoom);
    s3.targetCamX = clamp(760, halfW, VIEW_W - halfW);
    s3.targetCamY = -588 + halfH;
  } else if (phase === 'chief_team_line' || phase === 'altar_team_line') {
    s3.targetZoom = 1.04;
    const halfW = VIEW_W / (2 * s3.targetZoom);
    const halfH = VIEW_H / (2 * s3.targetZoom);
    s3.targetCamX = clamp(isChief ? 660 : 656, halfW, VIEW_W - halfW);
    s3.targetCamY = clamp(394, halfH, VIEW_H - halfH);
  } else {
    s3.targetZoom = 1.0;
    s3.targetCamX = VIEW_W / 2;
    s3.targetCamY = VIEW_H / 2;
  }
}

function resetStage3State(mode = 'chief_house') {
  closeStage4MemoryWindow();
  audio.stopStage1NpcVoice();
  const s3 = state.stage3;
  s3.mode = mode;
  s3.phase = 'approach';
  s3.phaseTime = 0;
  s3.approachProgress = 0;
  s3.deliverProgress = 0;
  s3.hoveredCrate = null;
  s3.crateShake = { family: 0, work: 0, entertainment: 0 };
  s3.shamanBubble = null;
  s3.sweatDrops = [];
  s3.camZoom = 1.0;
  s3.camX = VIEW_W / 2;
  s3.camY = VIEW_H / 2;
  setStage3CameraTarget('approach');
  const spawned = spawnStage3Actors(mode);
  s3.actors = spawned.actors;
  s3.carriers = spawned.carriers;
  s3.motes = Array.from({ length: 34 }, () => ({
    x: 760 + Math.random() * 440,
    y: 260 + Math.random() * 320,
    vy: -16 - Math.random() * 26,
    phase: Math.random() * Math.PI * 2,
    size: Math.random() < 0.65 ? 4 : 6,
    color: Math.random() < 0.5 ? '#6ef4ff' : '#ffe26a',
  }));
  s3.dust = [];
  s3.flashAlpha = 0.3;
  s3.completed = false;
  s3.typedChars = 0;
  s3.typedPhase = '';
  s3.skyConstellationSounded = false;
  s3.skySparkles = [];
  syncStage3Ui();
}

function finishStage3AndReturn(btnEl = null) {
  closeStage4MemoryWindow();
  audio.stopStage1NpcVoice();
  const s3 = state.stage3;
  if (s3.completed) return;
  s3.completed = true;
  const completedMode = s3.mode;
  s3.phase = 'done';
  syncStage3Ui();

  if (completedMode === 'chief_house') {
    // Stage 3 (Nhà Tù Trưởng) cleared -> Pokemon-evolution item reveal "HÒM KÍ ỨC", then NPC Danh Chột outro -> unlocks Stage 4!
    state.pendingClearedStages.add(3);
    if (btnEl) {
      triggerButtonFX(btnEl, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
    }
    startPokemonItemReveal('memory_crate', () => {
      startNpcStageEvent('stage3_outro', () => {
        goBackToStageSelectFromOutro();
      });
    });
    return;
  }

  // Stage 4 (Đàn Tế Đỉnh Núi) cleared -> ignites final 3/3 Orion & launches Grand Finale!
  state.pendingClearedStages.add(4);
  if (state.orion.lit < 3) {
    state.orion.pending = Math.max(state.orion.pending, 3 - state.orion.lit);
  }
  state.orion.finalePending = true;
  state.orion.connectProgress = 0;

  audio.playStart();
  if (btnEl) {
    triggerButtonFX(btnEl, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
  }
  setTimeout(() => {
    switchScreenWithWipe('chapters', () => {
      audio.startBgm('menu');
      enterStageSelect();
    });
  }, 150);
}

function advanceStage3Phase(clickX = null, clickY = null) {
  const s3 = state.stage3;
  const tut = document.getElementById('stage-tutorial-overlay');
  if (tut && !tut.classList.contains('hidden')) return;
  const memOv = document.getElementById('stage4-memory-overlay');
  if (memOv && !memOv.classList.contains('hidden')) return;

  // If a Stage 3/4 RPG dialogue is still typing out, first click completes the line cleanly!
  const activeDlg = getStage3Dialogue(s3.phase);
  if (activeDlg && s3.typedChars < activeDlg.text.length) {
    s3.typedChars = activeDlg.text.length;
    const textEl = document.getElementById('stage3-dialogue-text');
    if (textEl) textEl.textContent = activeDlg.text;
    audio.playClick();
    return;
  }

  if (s3.mode === 'chief_house') {
    // STAGE 3: NHÀ TÙ TRƯỞNG
    if (s3.phase === 'approach') {
      for (const a of s3.actors) a.x = a.destX;
      s3.approachProgress = 1;
      s3.phase = 'chief_team_line';
      s3.phaseTime = 0;
      setStage3CameraTarget('chief_team_line');
      audio.playCardReveal();
      syncStage3Ui();
    } else if (s3.phase === 'chief_team_line') {
      s3.phase = 'chief_forget';
      s3.phaseTime = 0;
      setStage3CameraTarget('chief_forget');
      audio.playCardReveal();
      syncStage3Ui();
    } else if (s3.phase === 'chief_forget') {
      s3.phase = 'chief_rules';
      s3.phaseTime = 0;
      syncStage3Ui();
      audio.playStart();
      showChiefHouseRulesPopup();
    }
    return;
  }

  // STAGE 4: ĐÀN TẾ ĐỈNH NÚI
  if (s3.phase === 'approach') {
    for (const a of s3.actors) a.x = a.destX;
    s3.approachProgress = 1;
    s3.phase = 'altar_team_line';
    s3.phaseTime = 0;
    setStage3CameraTarget('altar_team_line');
    audio.playCardReveal();
    syncStage3Ui();
  } else if (s3.phase === 'altar_team_line') {
    s3.phase = 'deliver_crates';
    s3.phaseTime = 0;
    s3.deliverProgress = 0;
    setStage3CameraTarget('pick_box');
    audio.playClick();
    syncStage3Ui();
  } else if (s3.phase === 'deliver_crates') {
    // Allow click to finish placing crates immediately if desired
    s3.deliverProgress = 1;
    s3.phase = 'pick_box';
    s3.phaseTime = 0;
    audio.noise(0.1, 0.08, 0, 260);
    audio.tone(108, 0.16, 'triangle', 0.1, 0, 48);
    syncStage3Ui();
  } else if (s3.phase === 'pick_box') {
    if (clickX !== null && clickY !== null) {
      const hitCrate = getStage4CrateAt(clickX, clickY);
      if (hitCrate) {
        if (hitCrate.key === 'work') {
          spawnUiBurst(hitCrate.cx, hitCrate.cy, ['#ffe26a', '#5cff9a', '#6ef4ff', '#ffffff'], 34);
          openStage4MemoryWindow();
        } else {
          s3.crateShake[hitCrate.key] = 0.42;
          audio.playLocked();
          s3.shamanBubble = {
            text: `Đây là kí ức ${hitCrate.label} — hãy mở thùng CÔNG VIỆC!`,
            timer: 2.8,
          };
        }
      }
    }
  } else if (s3.phase === 'ritual_ascend') {
    if (s3.phaseTime > 0.7) {
      finishStage3AndReturn(null);
    }
  }
}

function updateStage3(dt) {
  const s3 = state.stage3;
  s3.phaseTime += dt;

  // Live Classic RPG typewriter & animated close-up portrait update for Stage 3 & Stage 4 dialogue box
  const activeDlg = getStage3Dialogue(s3.phase);
  if (activeDlg) {
    if (s3.typedChars < activeDlg.text.length) {
      s3.typedChars = Math.min(activeDlg.text.length, s3.typedChars + dt * 44);
      const textEl = document.getElementById('stage3-dialogue-text');
      if (textEl) textEl.textContent = activeDlg.text.slice(0, Math.floor(s3.typedChars));
    }
    drawStage3RpgPortrait(activeDlg, s3.typedChars < activeDlg.text.length || audio.isStage1NpcVoicePlaying(), state.time);
  }
  if (s3.flashAlpha > 0) {
    s3.flashAlpha = Math.max(0, s3.flashAlpha - dt * 2.1);
  }
  for (const k of ['family', 'work', 'entertainment']) {
    if (s3.crateShake[k] > 0) s3.crateShake[k] = Math.max(0, s3.crateShake[k] - dt);
  }
  if (s3.shamanBubble) {
    s3.shamanBubble.timer -= dt;
    if (s3.shamanBubble.timer <= 0) s3.shamanBubble = null;
  }

  // Smooth camera pan & zoom interpolation (always clamped horizontally so right/left edges NEVER show black bars!)
  const camRate = s3.phase === 'ritual_ascend' ? 1.15 : 4.2;
  const camLerp = 1 - Math.exp(-dt * camRate);
  s3.camZoom = lerp(s3.camZoom, s3.targetZoom, camLerp);
  const halfW = VIEW_W / (2 * s3.camZoom);
  const halfH = VIEW_H / (2 * s3.camZoom);
  s3.camX = clamp(lerp(s3.camX, s3.targetCamX, camLerp), halfW, VIEW_W - halfW);
  if (s3.phase === 'ritual_ascend') {
    s3.camY = clamp(lerp(s3.camY, s3.targetCamY, camLerp), -588 + halfH, VIEW_H - halfH);
  } else {
    s3.camY = clamp(lerp(s3.camY, s3.targetCamY, camLerp), halfH, VIEW_H - halfH);
  }

  if (s3.phase === 'ritual_ascend') {
    // Boost upward mystical pixel motes shooting from the altar into the starry sky
    for (const m of s3.motes) {
      m.y += m.vy * 3.8 * dt;
      if (m.y < -650) {
        m.y = 500 + Math.random() * 60;
        m.x = 760 + Math.random() * 440;
      }
    }
    if (!s3.skyConstellationSounded && s3.phaseTime >= 0.72) {
      s3.skyConstellationSounded = true;
      audio.playConstellationIgnite(3);
    }
    // Twinkling pixel sparkles bursting gently off Orion's stars in the mountain night sky!
    const skyCx = 744;
    const skyCy = -285;
    const skySx = 230;
    const skySy = 195;
    if (s3.phaseTime > 0.65 && Math.random() < dt * 22) {
      const keys = Object.keys(ORION_STARS);
      const rk = keys[Math.floor(Math.random() * keys.length)];
      const st = ORION_STARS[rk];
      s3.skySparkles.push({
        x: skyCx + st.x * skySx + (Math.random() - 0.5) * 34,
        y: skyCy + st.y * skySy + (Math.random() - 0.5) * 34,
        vx: (Math.random() - 0.5) * 26,
        vy: -12 - Math.random() * 24,
        size: Math.random() < 0.5 ? 4 : 6,
        color: Math.random() < 0.4 ? '#ffe26a' : Math.random() < 0.7 ? '#7cf2ff' : '#ffffff',
        life: 0.7 + Math.random() * 0.55,
        maxLife: 1.25,
      });
    }
    for (let i = s3.skySparkles.length - 1; i >= 0; i--) {
      const sp = s3.skySparkles[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) s3.skySparkles.splice(i, 1);
    }
    if (s3.phaseTime >= 5.4 && !s3.completed) {
      finishStage3AndReturn(null);
    }
  }

  // Sprint Stage 1 Teamleads + Stage 2 RFMs in from the left (and 3 heavy S Team crate carriers on Stage 4!)
  if (s3.phase === 'approach') {
    const MARCH_DUR = s3.mode === 'mountain_altar' ? 3.2 : 2.65;
    s3.approachProgress = Math.min(1, s3.phaseTime / MARCH_DUR);
    for (const a of s3.actors) {
      const localT = clamp((s3.phaseTime - a.delay) / Math.max(0.55, MARCH_DUR - a.delay), 0, 1);
      const eased = easeInOutCubic(localT);
      const prevX = a.x;
      a.x = lerp(a.startX, a.destX, eased);
      // Spawn crisp pixel footstep dust squares while sprinting
      if (a.x > 0 && a.x - prevX > 0.6 && Math.random() < dt * 14) {
        s3.dust.push({
          x: a.x - 16 + (Math.random() - 0.5) * 14,
          y: a.y - 4 - Math.random() * 8,
          vx: -28 - Math.random() * 36,
          vy: -14 - Math.random() * 22,
          size: Math.random() < 0.5 ? 4 : 6,
          life: 0.42,
          maxLife: 0.42,
        });
      }
    }
    if (s3.mode === 'mountain_altar' && Math.random() < dt * 7.5) {
      const c = STAGE4_CRATES[Math.floor(Math.random() * STAGE4_CRATES.length)];
      const easedC = easeInOutCubic(clamp((s3.phaseTime - c.delay) / Math.max(0.6, MARCH_DUR - c.delay), 0, 1));
      const cx = lerp(c.carryX - 780, c.carryX, easedC);
      if (cx > 40) {
        s3.sweatDrops.push({
          x: cx - 18 + (Math.random() - 0.5) * 18,
          y: c.carryY - 178 + Math.random() * 14,
          vx: -24 - Math.random() * 26,
          vy: -42 - Math.random() * 26,
          life: 0.55,
          maxLife: 0.55,
        });
      }
    }
    if (s3.approachProgress >= 1) {
      const nextPhase = s3.mode === 'chief_house' ? 'chief_team_line' : 'altar_team_line';
      s3.phase = nextPhase;
      s3.phaseTime = 0;
      setStage3CameraTarget(nextPhase);
      audio.playCardReveal();
      syncStage3Ui();
    }
  } else if (s3.mode === 'mountain_altar' && s3.phase === 'altar_team_line') {
    // Occasional struggling sweat drop while holding the heavy crates waiting for Thầy Mo!
    if (Math.random() < dt * 3.2) {
      const c = STAGE4_CRATES[Math.floor(Math.random() * STAGE4_CRATES.length)];
      s3.sweatDrops.push({
        x: c.carryX - 18 + (Math.random() - 0.5) * 16,
        y: c.carryY - 176 + Math.random() * 12,
        vx: -18 - Math.random() * 18,
        vy: -36 - Math.random() * 20,
        life: 0.52,
        maxLife: 0.52,
      });
    }
  } else if (s3.mode === 'mountain_altar' && s3.phase === 'deliver_crates') {
    // Carry the 3 heavy crates straight out to the exact center of the screen, then thud them down!
    const DELIVER_DUR = 1.15;
    s3.deliverProgress = Math.min(1, s3.phaseTime / DELIVER_DUR);
    if (Math.random() < dt * 11) {
      const c = STAGE4_CRATES[Math.floor(Math.random() * STAGE4_CRATES.length)];
      const e = easeInOutCubic(s3.deliverProgress);
      const cx = lerp(c.carryX, c.pickX, e);
      const cy = lerp(c.carryY, c.pickY + 76, e);
      s3.dust.push({
        x: cx - 10 + (Math.random() - 0.5) * 24,
        y: cy - 4,
        vx: -26 - Math.random() * 24,
        vy: -16 - Math.random() * 18,
        size: 6,
        life: 0.45,
        maxLife: 0.45,
      });
      s3.sweatDrops.push({
        x: cx - 14 + (Math.random() - 0.5) * 16,
        y: cy - 172,
        vx: -22 - Math.random() * 20,
        vy: -40 - Math.random() * 22,
        life: 0.5,
        maxLife: 0.5,
      });
    }
    if (s3.deliverProgress >= 1) {
      s3.phase = 'pick_box';
      s3.phaseTime = 0;
      audio.noise(0.11, 0.09, 0, 260);
      audio.tone(108, 0.16, 'triangle', 0.1, 0, 48);
      STAGE4_CRATES.forEach((c) => {
        for (let k = 0; k < 10; k++) {
          s3.dust.push({
            x: c.pickX + (Math.random() - 0.5) * 120,
            y: c.pickY + 72 + (Math.random() - 0.5) * 16,
            vx: (Math.random() - 0.5) * 90,
            vy: -24 - Math.random() * 44,
            size: k % 2 === 0 ? 6 : 8,
            life: 0.55,
            maxLife: 0.55,
          });
        }
      });
      syncStage3Ui();
    }
  }

  for (let i = s3.sweatDrops.length - 1; i >= 0; i--) {
    const sw = s3.sweatDrops[i];
    sw.x += sw.vx * dt;
    sw.y += sw.vy * dt;
    sw.vy += 170 * dt;
    sw.life -= dt;
    if (sw.life <= 0) s3.sweatDrops.splice(i, 1);
  }

  for (let i = s3.dust.length - 1; i >= 0; i--) {
    const d = s3.dust[i];
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.life -= dt;
    if (d.life <= 0) s3.dust.splice(i, 1);
  }

  // Crisp pixel mystical motes rising around Thầy Mỹ's ritual altar
  for (const m of s3.motes) {
    m.y += m.vy * dt;
    if (m.y < 190) {
      m.y = 540 + Math.random() * 40;
      m.x = 760 + Math.random() * 440;
    }
  }
}

function drawStage4SkyOrionConstellation(ctx, phaseTime, sparkles = []) {
  const skyCx = 744;
  const skyCy = -285;
  const skySx = 230;
  const skySy = 195;
  const getPt = (k) => {
    const s = ORION_STARS[k];
    return { x: skyCx + s.x * skySx, y: skyCy + s.y * skySy };
  };

  // Smooth fade-in as camera pans up into the aurora night sky (0.25s..1.25s)
  const skyFade = easeInOutCubic(clamp((phaseTime - 0.25) / 0.95, 0, 1));
  if (skyFade <= 0.01) return;

  // Progressive line-connection sweep (0.75s..4.05s) matching Stage Select Orion constellation!
  const connectP = clamp((phaseTime - 0.75) / 3.3, 0, 1);

  ctx.save();

  // 1) Soft cosmic aura behind Orion in the mountain night sky
  const cosmicG = ctx.createRadialGradient(skyCx, skyCy, 24, skyCx, skyCy, 320);
  cosmicG.addColorStop(0, `rgba(94, 244, 255, ${(0.22 * skyFade).toFixed(3)})`);
  cosmicG.addColorStop(0.55, `rgba(116, 134, 255, ${(0.11 * skyFade).toFixed(3)})`);
  cosmicG.addColorStop(1, 'rgba(10, 14, 42, 0)');
  ctx.fillStyle = cosmicG;
  ctx.beginPath();
  ctx.arc(skyCx, skyCy, 320, 0, Math.PI * 2);
  ctx.fill();

  // 2) Iconic diagonal electric-blue cosmic flare across Orion's chest
  const b1 = getPt('betelgeuse');
  const b2 = getPt('bellatrix');
  const mx = lerp(b1.x, b2.x, 0.56);
  const my = lerp(b1.y, b2.y, 0.56) + 18;
  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate(-0.42);
  const fAlpha = skyFade * (0.35 + 0.65 * connectP);
  const fGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 58);
  fGrad.addColorStop(0, `rgba(255, 255, 255, ${fAlpha.toFixed(2)})`);
  fGrad.addColorStop(0.28, `rgba(56, 224, 255, ${(fAlpha * 0.85).toFixed(2)})`);
  fGrad.addColorStop(1, 'rgba(20, 100, 255, 0)');
  ctx.fillStyle = fGrad;
  ctx.scale(0.32, 1.48);
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3) Progressive shimmering dotted constellation lines connecting Orion star-by-star!
  if (connectP > 0) {
    const total = ORION_CONNECT_LINES.length;
    ORION_CONNECT_LINES.forEach(([kA, kB], idx) => {
      const segStart = (idx / total) * 0.78;
      const segLen = 0.22;
      const t = clamp((connectP - segStart) / segLen, 0, 1);
      if (t <= 0) return;

      const a = getPt(kA);
      const b = getPt(kB);
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const step = 9;
      const count = Math.max(2, Math.floor(dist / step));
      const maxDot = Math.floor(count * t);

      for (let i = 1; i <= maxDot; i++) {
        const f = i / count;
        const dx = Math.round(lerp(a.x, b.x, f) / 2) * 2;
        const dy = Math.round(lerp(a.y, b.y, f) / 2) * 2;
        const shimmer = 0.68 + 0.32 * Math.sin(state.time * 6.4 + idx * 0.9 + i * 0.55);
        ctx.fillStyle = `rgba(124, 242, 255, ${(0.42 * shimmer * skyFade).toFixed(2)})`;
        ctx.fillRect(dx - 3, dy - 3, 7, 7);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * shimmer * skyFade).toFixed(2)})`;
        ctx.fillRect(dx - 1, dy - 1, 3, 3);
      }

      // Blazing golden pixel spark racing along the active connecting edge!
      if (t > 0.02 && t < 0.98) {
        const lx = Math.round(lerp(a.x, b.x, t) / 2) * 2;
        const ly = Math.round(lerp(a.y, b.y, t) / 2) * 2;
        ctx.fillStyle = '#ffe26a';
        ctx.fillRect(lx - 6, ly - 2, 13, 4);
        ctx.fillRect(lx - 2, ly - 6, 4, 13);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(lx - 3, ly - 3, 6, 6);
      }
    });
  }

  // 4) All 23 sparkling Orion stars + M42 Nebula awakening with intense twinkling star flares!
  const allKeys = [...ORION_PART_STARS[1], ...ORION_PART_STARS[2], ...ORION_PART_STARS[3]];
  allKeys.forEach((key, idx) => {
    const s = ORION_STARS[key];
    const pt = getPt(key);
    const starDelay = (idx / allKeys.length) * 0.55;
    const starGlow = easeInOutCubic(clamp((connectP * 1.15 - starDelay) / 0.38, 0, 1));
    const twinkle = 0.78 + 0.22 * Math.sin(state.time * 6.5 + idx * 1.9);
    const sparkleBurst = connectP >= 0.96 ? 0.18 * Math.sin(state.time * 9.5 + idx * 1.3) : 0;
    const brightness = skyFade * clamp((0.25 + starGlow * 0.85 + sparkleBurst) * twinkle, 0.15, 1.15);

    if (s.nebula) {
      ctx.save();
      const nebR = 26 + starGlow * 34;
      const ng = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, nebR);
      ng.addColorStop(0, `rgba(140, 232, 255, ${(0.22 + starGlow * 0.62).toFixed(2)})`);
      ng.addColorStop(0.55, `rgba(116, 134, 255, ${(0.12 + starGlow * 0.34).toFixed(2)})`);
      ng.addColorStop(1, 'rgba(40, 60, 180, 0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, nebR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawStarFlare(ctx, pt.x, pt.y, s.r * 1.35, s.col, brightness, Boolean(s.major));
  });

  // 5) Floating diamond starlight sparkles drifting off Orion!
  for (const sp of sparkles) {
    const a = clamp(sp.life / sp.maxLife, 0, 1) * skyFade;
    const sx = Math.round(sp.x / 2) * 2;
    const sy = Math.round(sp.y / 2) * 2;
    ctx.globalAlpha = a;
    ctx.fillStyle = sp.color;
    ctx.fillRect(sx - sp.size, sy - 1, sp.size * 2 + 2, 3);
    ctx.fillRect(sx - 1, sy - sp.size, 3, sp.size * 2 + 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(sx - 1, sy - 1, 3, 3);
  }
  ctx.globalAlpha = 1;

  ctx.restore();
}

function drawStage3Scene(dt) {
  if (!stage3Ctx) return;
  const ctx = stage3Ctx;
  const s3 = state.stage3;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#090b1a';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  ctx.save();
  // Apply smooth cinematic camera zoom/pan
  ctx.translate(VIEW_W / 2, VIEW_H / 2);
  ctx.scale(s3.camZoom, s3.camZoom);
  ctx.translate(-s3.camX, -s3.camY);

  const isChiefHouse = s3.mode === 'chief_house';
  const chiefPos = isChiefHouse ? STAGE3_CHIEF_HOUSE_POS : STAGE4_ALTAR_POS;

  // 1) Background: Stage 3 (Nhà Tù Trưởng) OR Stage 4 (Single seamless tall mountain altar + starry aurora sky!)
  if (isChiefHouse) {
    if (assets.stage3ChiefBg) {
      ctx.drawImage(assets.stage3ChiefBg, 0, 0, VIEW_W, VIEW_H);
    }
  } else {
    if (assets.stage3ShamanBg) {
      ctx.drawImage(assets.stage3ShamanBg, 0, -588, VIEW_W, VIEW_W);
    }
    // Stage 4 Ritual Ascend: Draw the exact Orion Constellation from Stage Select connecting & sparkling brightly in the sky!
    if (s3.phase === 'ritual_ascend') {
      drawStage4SkyOrionConstellation(ctx, s3.phaseTime, s3.skySparkles);
    }
    // 2) Live 4-frame pixel flame sprites centered inside both stone ceremonial brazier bowls (Stage 4 Mountain Altar)
    if (assets.stage2FireSheet && assets.stage2FireSheet.naturalWidth) {
      const fSheet = assets.stage2FireSheet;
      const fCount = 4;
      const fW = Math.floor(fSheet.naturalWidth / fCount);
      const fH = fSheet.naturalHeight;
      STAGE3_BRAZIERS.forEach((bz, idx) => {
        const fIdx = Math.floor(state.time * 7.5 + idx * 2) % fCount;
        const drawW = 68;
        const drawH = Math.round(drawW * (fH / fW));
        const drawY = Math.round(bz.y - drawH * (568 / 756) + 4);
        ctx.drawImage(fSheet, fIdx * fW, 0, fW, fH, Math.round(bz.x - drawW / 2), drawY, drawW, drawH);
      });
    }
  }

  // 3) Stage 3 (Tù Trưởng Mỹ & Thầy Mo Kiên đeo mặt nạ Aku Aku đứng cùng nhau!) OR Stage 4 (Thầy Mo Kiên trên Đàn Tế Đỉnh Núi!)
  const isChiefFocus = s3.phase === 'chief_forget' || s3.phase === 'chief_rules' || s3.phase === 'altar_chief_line' || s3.phase === 'pause_beat' || s3.phase === 'shaman_spell_found' || s3.phase === 'ritual_ascend';
  const ritualFps = s3.phase === 'ritual_ascend' ? 3.2 : (isChiefFocus ? 1.8 : 1.3);
  const facingX = s3.phase === 'ritual_ascend' ? 1 : -1;

  const drawShamanAku = (pos, frameKey, hopY = 0, faceDir = -1) => {
    if (!assets.stage4ShamanAtlas || !assets.stage4ShamanAtlas.naturalWidth) return;
    const f = STAGE4_SHAMAN_META.frames[frameKey] || STAGE4_SHAMAN_META.frames.idle;
    const scale = pos.drawH / (STAGE4_SHAMAN_META.standH || 300);
    const dw = Math.round(f.w * scale);
    const dh = Math.round(f.h * scale);
    // Soft grounded oval shadow under sandals
    ctx.save();
    ctx.fillStyle = 'rgba(7, 5, 20, 0.44)';
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.y - 2, 46, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    if (STAGE4_SHAMAN_META.hd) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }
    ctx.translate(pos.x, pos.y + hopY);
    ctx.scale(faceDir, 1);
    ctx.drawImage(
      assets.stage4ShamanAtlas,
      f.x, f.y, f.w, f.h,
      -Math.round(dw * (f.anchorX ?? 0.5)),
      -dh,
      dw,
      dh
    );
    ctx.restore();
  };

  if (!isChiefHouse && assets.stage4ShamanAtlas && assets.stage4ShamanAtlas.naturalWidth) {
    let frameKey = 'idle';
    let hopOffset = 0;
    if (s3.phase === 'ritual_ascend') {
      frameKey = Math.floor(state.time * 3.6) % 2 === 0 ? 'cast1' : 'cast2';
      hopOffset = -Math.abs(Math.round(Math.sin(state.time * 8.5) * 5));
    } else if (s3.phase === 'pick_box' || s3.phase === 'memory_window') {
      frameKey = Math.floor(state.time * 2.0) % 2 === 0 ? 'talk1' : 'talk2';
    } else if (s3.phase === 'done') {
      frameKey = 'cheer';
    } else {
      frameKey = Math.floor(state.time * 1.1) % 2 === 0 ? 'idle' : 'talk1';
    }
    drawShamanAku(chiefPos, frameKey, hopOffset, facingX);
  } else {
    // Stage 3: Tù Trưởng Mỹ on the dais + Thầy Mo Kiên (Aku Aku) standing right beside him!
    ctx.save();
    ctx.fillStyle = 'rgba(7, 5, 20, 0.44)';
    ctx.beginPath();
    ctx.ellipse(chiefPos.x, chiefPos.y - 44, 42, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (assets.stage3ThayMySheet && assets.stage3ThayMySheet.naturalWidth) {
      const sh = assets.stage3ThayMySheet;
      const fCount = 4;
      const fW = Math.floor(sh.naturalWidth / fCount);
      const fH = sh.naturalHeight;
      const fIdx = Math.floor(state.time * ritualFps) % fCount;
      const drawH = chiefPos.drawH;
      const drawW = Math.round(drawH * (fW / fH));
      ctx.save();
      ctx.translate(chiefPos.x, chiefPos.y);
      ctx.scale(facingX, 1);
      ctx.drawImage(sh, fIdx * fW, 0, fW, fH, -Math.round(drawW / 2), -drawH, drawW, drawH);
      ctx.restore();
    } else if (assets.stage3ThayMyIdle && assets.stage3ThayMyIdle.naturalWidth) {
      const shamanImg = assets.stage3ThayMyIdle;
      const drawH = 220;
      const drawW = Math.round(drawH * (shamanImg.naturalWidth / shamanImg.naturalHeight));
      ctx.save();
      ctx.translate(chiefPos.x, chiefPos.y);
      ctx.scale(facingX, 1);
      ctx.drawImage(shamanImg, -Math.round(drawW / 2), -drawH, drawW, drawH);
      ctx.restore();
    }

    // Draw Thầy Mo Kiên (wearing Aku Aku wooden mask) right beside Tù Trưởng Mỹ in Stage 3!
    let shamanFrame = 'idle';
    if (s3.phase === 'chief_forget') {
      if (s3.typedChars >= 105) {
        shamanFrame = Math.floor(state.time * 1.6) % 2 === 0 ? 'forget' : 'talk2';
      } else {
        shamanFrame = Math.floor(state.time * 2.2) % 2 === 0 ? 'talk1' : 'talk2';
      }
    } else if (s3.phase === 'chief_rules') {
      shamanFrame = 'forget';
    }
    drawShamanAku(STAGE3_SHAMAN_HOUSE_POS, shamanFrame, 0, -1);
  }

  // Rising Hi-Bit pixel starlight motes bursting from Tù Trưởng Mỹ's mountain altar during Stage 4 ritual_ascend!
  if (!isChiefHouse && s3.phase === 'ritual_ascend') {
    for (let i = 0; i < 24; i++) {
      const seed = i * 73.1;
      const travel = ((state.time * 280 + seed * 12) % 980);
      const mx = chiefPos.x + Math.sin(seed + state.time * 4) * (28 + travel * 0.14);
      const my = chiefPos.y - 90 - travel;
      const sz = i % 3 === 0 ? 6 : 4;
      ctx.fillStyle = i % 2 === 0 ? '#6ef4ff' : '#ffe26a';
      ctx.globalAlpha = clamp(1 - travel / 980, 0.1, 0.9);
      ctx.fillRect(Math.round(mx / 2) * 2, Math.round(my / 2) * 2, sz, sz);
    }
    ctx.globalAlpha = 1;
  }

  // 4) All Stage 1 Teamleads + Stage 2 RFMs (sorted by Y depth, 100% pixel sprites with energetic run animation!)
  const sortedActors = [...s3.actors].sort((a, b) => a.y - b.y);
  const running = s3.phase === 'approach';
  for (const a of sortedActors) {
    const isMoving = running && a.x < a.destX - 2;
    if (a.kind === 'tld') {
      const atlas = assets.atlases[a.id];
      const meta = ATLAS_META[a.id];
      if (!atlas || !meta) continue;
      let frameKey = 'idle_alt';
      if (isMoving) {
        const walkSeq = ['walk0', 'walk1', 'walk2', 'walk3'];
        frameKey = walkSeq[Math.floor(state.time * 12.5 + a.animOffset * 5) % 4];
      } else if (s3.phase === 'chief_team_line' || s3.phase === 'altar_team_line') {
        frameKey = Math.floor(state.time * 3.0 + a.animOffset * 2) % 2 === 0 ? 'talk' : 'idle_alt';
      } else {
        frameKey = 'idle_alt';
      }
      const f = meta.frames[frameKey] || meta.frames.walk0;
      if (!f) continue;
      const targetH = 192;
      const scale = targetH / (meta.standH || 230);
      const dw = Math.round(f.w * scale);
      const dh = Math.round(f.h * scale);
      const runHop = isMoving ? -Math.abs(Math.round(Math.sin(state.time * 16 + a.animOffset * 4) * 10)) : 0;
      const runTilt = isMoving ? 0.08 : 0;
      ctx.save();
      ctx.translate(Math.round(a.x), Math.round(a.y + runHop));
      if (runTilt) ctx.rotate(runTilt);
      ctx.drawImage(atlas, f.x, f.y, f.w, f.h, -Math.round(dw * (f.anchorX ?? 0.5)), -dh, dw, dh);
      ctx.restore();
    } else if (a.kind === 'rfm') {
      const capAssets = assets.stage2Captives[a.slug];
      const img = capAssets && capAssets.free;
      const dh = a.h || 190;
      const runPhase = state.time * 16 + a.animOffset * 4;
      const runHop = isMoving ? -Math.abs(Math.round(Math.sin(runPhase) * 6)) : 0;
      let rfmKey = 'idle';
      if (isMoving) rfmKey = ['walk0', 'walk1', 'walk2', 'walk3'][Math.floor(state.time * 10 + a.animOffset * 5) % 4];
      else if (s3.phase === 'chief_team_line' || s3.phase === 'altar_team_line') {
        rfmKey = Math.floor(state.time * 3.0 + a.animOffset * 2) % 2 === 0 ? 'talk' : 'idle';
      }
      ctx.save();
      ctx.translate(Math.round(a.x), Math.round(a.y + runHop));
      if (!drawRfmAtlasFrame(ctx, a.slug, rfmKey, 0, 0, dh)) {
        if (img && img.naturalWidth) {
          const dw = Math.round(dh * (img.naturalWidth / img.naturalHeight));
          ctx.drawImage(img, -Math.round(dw / 2), -dh, dw, dh);
        }
      }
      ctx.restore();
    } else if (a.kind === 'tribal_guide') {
      const dh = a.h || 192;
      const runPhase = state.time * 15 + a.animOffset * 4;
      const runHop = isMoving ? -Math.abs(Math.round(Math.sin(runPhase) * 8)) : Math.sin(state.time * 2.4) * 1.2;
      const runTilt = isMoving ? 0.06 : 0;
      let twKey = 'idle';
      if (isMoving) {
        twKey = ['wave_greet', 'babble_point', 'idle', 'babble1'][Math.floor(state.time * 5.5) % 4];
      } else if (s3.phase === 'chief_team_line' || s3.phase === 'altar_team_line') {
        twKey = Math.floor(state.time * 2.2) % 2 === 0 ? 'wave_greet' : 'babble_point';
      } else if (s3.phase === 'chief_forget' || s3.phase === 'chief_rules') {
        twKey = Math.floor(state.time * 1.6) % 2 === 0 ? 'tilt_curious' : 'idle';
      } else if (s3.phase === 'deliver_crates' || s3.phase === 'pick_box' || s3.phase === 'shaman_spell_found') {
        twKey = Math.floor(state.time * 2.4) % 2 === 0 ? 'babble_clap' : 'laugh_warm';
      } else if (s3.phase === 'ritual_ascend') {
        twKey = Math.floor(state.time * 3.0) % 2 === 0 ? 'wave_greet' : 'laugh_warm';
      }
      drawSoftEllipseShadow(ctx, a.x, a.y - 2, Math.round(dh * 0.22), Math.round(dh * 0.05), 0.42);
      ctx.save();
      ctx.translate(Math.round(a.x), Math.round(a.y + runHop));
      if (runTilt) ctx.rotate(runTilt);
      drawTribalWomanFrame(ctx, twKey, 0, 0, dh, -1);
      ctx.restore();
    }
  }

  // 4b) Stage 4: 3 REAL Selected TLDs Struggling ("khệ nệ bê hòm") -> Centered Selectable Crates!
  if (!isChiefHouse && s3.phase !== 'ritual_ascend') {
    const isCarryingPhase = s3.phase === 'approach' || s3.phase === 'altar_team_line' || s3.phase === 'deliver_crates';
    const carriersList = (s3.carriers && s3.carriers.length) ? s3.carriers : STAGE4_CRATES.map((c, idx) => ({ ...c, idx, tldId: (getActiveRoster()[0] || ROSTER[0]).id, animOffset: idx * 0.5 }));

    if (isCarryingPhase) {
      const MARCH_DUR = 3.2;
      const carryItems = carriersList.map((c, idx) => {
        let footX = c.carryX;
        let footY = c.carryY;
        let isWalking = false;
        if (s3.phase === 'approach') {
          const localT = clamp((s3.phaseTime - c.delay) / Math.max(0.6, MARCH_DUR - c.delay), 0, 1);
          const eased = easeInOutCubic(localT);
          footX = lerp(c.carryX - 780, c.carryX, eased);
          footY = c.carryY;
          isWalking = localT > 0 && localT < 0.995;
        } else if (s3.phase === 'deliver_crates') {
          const eased = easeInOutCubic(clamp(s3.deliverProgress, 0, 1));
          footX = lerp(c.carryX, c.pickX - 32, eased);
          footY = lerp(c.carryY, c.pickY + 76, eased);
          isWalking = true;
        }
        return { ...c, idx, footX, footY, isWalking };
      }).sort((a, b) => a.footY - b.footY);

      carryItems.forEach((item) => {
        const carrySh = assets.carrySheets[item.tldId];
        ctx.save();
        // Grounded pixel contact shadow under the real TLD's sneakers
        ctx.fillStyle = 'rgba(7, 5, 20, 0.5)';
        ctx.fillRect(Math.round(item.footX - 46), Math.round(item.footY - 7), 96, 11);

        if (carrySh && carrySh.naturalWidth) {
          // BESPOKE 4-FRAME HEAVY-CARRYING SPRITE SHEET DRAWN FOR THIS EXACT TLD!
          const fCount = 4;
          const fW = Math.floor(carrySh.naturalWidth / fCount);
          const fH = carrySh.naturalHeight;
          const fIdx = item.isWalking
            ? Math.floor(state.time * 5.2 + item.idx * 1.3) % fCount
            : (Math.floor(state.time * 1.7 + item.idx) % 2 === 0 ? 0 : 1);
          const drawH = 212;
          const drawW = Math.round(drawH * (fW / fH));
          const heavyBob = item.isWalking
            ? -Math.abs(Math.round(Math.sin(state.time * 10.5 + item.idx * 1.6) * 5))
            : Math.round(Math.sin(state.time * 3.8 + item.idx * 1.4) * 2);
          const effortSway = item.isWalking
            ? Math.sin(state.time * 10.5 + item.idx * 1.6) * 0.03
            : Math.sin(state.time * 3.8 + item.idx) * 0.012;

          ctx.translate(Math.round(item.footX), Math.round(item.footY + heavyBob));
          if (effortSway) ctx.rotate(effortSway);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(carrySh, fIdx * fW, 0, fW, fH, -Math.round(drawW / 2), -drawH, drawW, drawH);

          // Crisp Vietnamese crate nameplate synced right onto the wooden crate face
          const lx = Math.round(drawW * (fIdx === 1 ? 0.21 : 0.24));
          const ly = Math.round(drawH * (fIdx === 1 && item.tldId >= 10 ? -0.39 : -0.49));
          const plateW = Math.round(drawW * 0.50);
          const plateH = 21;
          ctx.fillStyle = '#2b1607';
          ctx.fillRect(lx - Math.round(plateW / 2) - 2, ly - Math.round(plateH / 2) - 2, plateW + 4, plateH + 4);
          ctx.fillStyle = '#f3ddb0';
          ctx.fillRect(lx - Math.round(plateW / 2), ly - Math.round(plateH / 2), plateW, plateH);
          ctx.strokeStyle = '#7a4b1f';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(lx - Math.round(plateW / 2) + 1, ly - Math.round(plateH / 2) + 1, plateW - 2, plateH - 2);
          ctx.font = '800 12px "Chakra Petch", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#241205';
          ctx.fillText(item.label, lx, ly + 1, plateW - 6);
        } else {
          // Fallback for regions without bespoke carry sheets yet (R2/R3/R4)
          const atlas = assets.atlases[item.tldId];
          const meta = ATLAS_META[item.tldId];
          if (atlas && meta) {
            const stepPhase = state.time * 4.4 + item.idx * 1.4;
            const frameKey = Math.floor(stepPhase) % 2 === 0 ? 'hurt_walk0' : 'hurt_walk1';
            const f = meta.frames[frameKey] || meta.frames.hurt_walk0 || meta.frames.walk0;
            const targetH = 200;
            const scale = targetH / (meta.standH || 230);
            const dw = Math.round(f.w * scale);
            const dh = Math.round(f.h * scale);
            const heavyBob = item.isWalking
              ? Math.round(Math.abs(Math.sin(stepPhase * Math.PI)) * 5)
              : Math.round(Math.sin(state.time * 4.2 + item.idx * 1.5) * 2.5);
            ctx.translate(Math.round(item.footX), Math.round(item.footY + heavyBob));
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(atlas, f.x, f.y, f.w, f.h, -Math.round(dw * (f.anchorX ?? 0.5)), -dh, dw, dh);
            if (assets.stage4CrateHeld && assets.stage4CrateHeld.naturalWidth) {
              const held = assets.stage4CrateHeld;
              const crateW = 132;
              const crateH = Math.round(crateW * (held.naturalHeight / held.naturalWidth));
              const cx = -Math.round(dw * 0.28) - Math.round(crateW * 0.06);
              const cy = -Math.round(dh * 0.54) - Math.round(crateH * 0.12) + (frameKey === 'hurt_walk1' ? 3 : 0);
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = 'high';
              ctx.drawImage(held, cx, cy, crateW, crateH);
              ctx.save();
              ctx.translate(cx + crateW * 0.70, cy + crateH * 0.55);
              ctx.rotate(-10.5 * Math.PI / 180);
              ctx.font = '800 11px "Chakra Petch", sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillStyle = '#241205';
              ctx.fillText(item.label, 0, 0, Math.round(crateW * 0.34));
              ctx.restore();
            }
          }
        }

        ctx.restore();
      });

      // Cartoon cyan pixel sweat drops flying off the straining TLDs
      for (const sw of s3.sweatDrops) {
        ctx.fillStyle = '#070514';
        ctx.fillRect(Math.round(sw.x) - 1, Math.round(sw.y) - 1, 7, 9);
        ctx.fillStyle = '#6ef4ff';
        ctx.fillRect(Math.round(sw.x), Math.round(sw.y), 5, 7);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(sw.x) + 1, Math.round(sw.y) + 1, 2, 2);
      }
    } else if (s3.phase === 'pick_box' || s3.phase === 'memory_window') {
      // Draw the 3 real carrier TLDs standing relieved behind their crates after setting them down!
      carriersList.forEach((item, idx) => {
        const atlas = assets.atlases[item.tldId];
        const meta = ATLAS_META[item.tldId];
        if (!atlas || !meta) return;
        const f = meta.frames.idle_alt || meta.frames.walk0;
        const targetH = 192;
        const scale = targetH / (meta.standH || 230);
        const dw = Math.round(f.w * scale);
        const dh = Math.round(f.h * scale);
        const standX = Math.round(item.pickX - 66);
        const standY = Math.round(item.pickY + 72);
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.translate(standX, standY);
        ctx.drawImage(atlas, f.x, f.y, f.w, f.h, -Math.round(dw * (f.anchorX ?? 0.5)), -dh, dw, dh);
        ctx.restore();
      });

      // Subtle center spotlight so the 3 giant centered crates pop cleanly for selection!
      if (s3.phase === 'pick_box') {
        ctx.save();
        ctx.fillStyle = 'rgba(7, 5, 20, 0.34)';
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        ctx.restore();
      }

      const crates = getStage4CrateRects();
      const isPick = s3.phase === 'pick_box';
      crates.forEach((cr) => {
        const hovered = isPick && s3.hoveredCrate === cr.key;
        ctx.save();

        // Grounded shadow beneath each big centered crate
        ctx.fillStyle = 'rgba(7, 5, 20, 0.62)';
        ctx.fillRect(cr.cx - Math.round(cr.w * 0.44), cr.y + cr.h - 4, Math.round(cr.w * 0.88), 14);

        // Golden selection highlight on hover
        if (hovered) {
          ctx.fillStyle = 'rgba(255, 226, 106, 0.28)';
          ctx.fillRect(cr.x - 10, cr.y - 10, cr.w + 20, cr.h + 20);
          ctx.strokeStyle = '#ffe26a';
          ctx.lineWidth = 4;
          ctx.strokeRect(cr.x - 8, cr.y - 8, cr.w + 16, cr.h + 16);
        }

        if (assets.stage4Crate && assets.stage4Crate.naturalWidth) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(assets.stage4Crate, cr.x, cr.y, cr.w, cr.h);
          if (hovered) {
            ctx.fillStyle = 'rgba(255, 226, 106, 0.34)';
            ctx.fillRect(
              cr.x + Math.round(cr.w * 0.22),
              cr.y + Math.round(cr.h * 0.48),
              Math.round(cr.w * 0.56),
              Math.round(cr.h * 0.22)
            );
          }
          ctx.font = '800 20px "Chakra Petch", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#241205';
          ctx.fillText(cr.label, cr.cx, cr.y + Math.round(cr.h * 0.595), Math.round(cr.w * 0.53));
        } else {
          ctx.fillStyle = '#070514';
          ctx.fillRect(cr.x, cr.y, cr.w, cr.h);
          ctx.fillStyle = '#8b5428';
          ctx.fillRect(cr.x + 4, cr.y + 4, cr.w - 8, cr.h - 8);
          ctx.fillStyle = '#f4dfb0';
          ctx.fillRect(cr.x + 20, cr.y + Math.round(cr.h * 0.48), cr.w - 40, Math.round(cr.h * 0.22));
          ctx.font = '800 18px "Chakra Petch", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#241205';
          ctx.fillText(cr.label, cr.cx, cr.y + Math.round(cr.h * 0.595), cr.w - 44);
        }

        // Bouncing golden pixel pointer above hovered crate
        if (hovered) {
          const arrowY = cr.y - 20 - Math.abs(Math.sin(state.time * 7)) * 8;
          ctx.fillStyle = '#070514';
          ctx.fillRect(cr.cx - 12, arrowY - 12, 24, 12);
          ctx.fillRect(cr.cx - 7, arrowY, 14, 7);
          ctx.fillRect(cr.cx - 3, arrowY + 7, 6, 5);
          ctx.fillStyle = '#ffe26a';
          ctx.fillRect(cr.cx - 9, arrowY - 9, 18, 7);
          ctx.fillRect(cr.cx - 5, arrowY - 2, 10, 5);
          ctx.fillRect(cr.cx - 2, arrowY + 3, 4, 4);
        }

        ctx.restore();
      });
    }
  }

  // Optional playful Shaman feedback bubble when player clicks GIA ĐÌNH / GIẢI TRÍ crate
  if (!isChiefHouse && s3.shamanBubble && s3.shamanBubble.text) {
    drawPixelSpeechBubble(ctx, chiefPos.x - 18, chiefPos.y - 232, s3.shamanBubble.text, 'rps', VIEW_W);
  }

  // Crisp pixel footstep dust puffs behind sprinting characters
  for (const d of s3.dust) {
    const alpha = clamp(d.life / d.maxLife, 0, 1) * 0.75;
    ctx.fillStyle = '#d8d2c5';
    ctx.globalAlpha = alpha;
    ctx.fillRect(Math.round(d.x / 2) * 2, Math.round(d.y / 2) * 2, d.size, d.size);
  }
  ctx.globalAlpha = 1;

  // 5) Crisp quantized Hi-Bit mystical pixel motes around the altar
  for (const m of s3.motes) {
    const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(state.time * 5 + m.phase));
    ctx.fillStyle = m.color;
    ctx.globalAlpha = alpha;
    ctx.fillRect(Math.round(m.x / 2) * 2, Math.round(m.y / 2) * 2, m.size, m.size);
  }
  ctx.globalAlpha = 1;

  ctx.restore();

  if (s3.flashAlpha > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${s3.flashAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}

// ============================================================================
// ORION GRAND FINALE — 100% HI-BIT 2D PIXEL ART VORTEX -> MERGE -> GIANT "ORION"
// Rendered on a crisp 336x189 pixel buffer and upscaled 4x nearest-neighbor!
// ============================================================================
const PIXEL_FINALE_W = 336;
const PIXEL_FINALE_H = 189;
const finalePxCanvas = document.createElement('canvas');
finalePxCanvas.width = PIXEL_FINALE_W;
finalePxCanvas.height = PIXEL_FINALE_H;
const finalePxCtx = finalePxCanvas.getContext('2d');
finalePxCtx.imageSmoothingEnabled = false;

// Hand-crafted crisp 7x7 Hi-Bit Pixel Art bitmap font for giant "ORION" (zero vector anti-aliasing!)
const PIXEL_FONT_ORION = {
  O: [
    '0111110',
    '1111111',
    '1100011',
    '1100011',
    '1100011',
    '1111111',
    '0111110',
  ],
  R: [
    '1111110',
    '1111111',
    '1100011',
    '1111110',
    '1101100',
    '1100110',
    '1100011',
  ],
  I: [
    '1111111',
    '1111111',
    '0011100',
    '0011100',
    '0011100',
    '1111111',
    '1111111',
  ],
  N: [
    '1100011',
    '1110011',
    '1111011',
    '1101111',
    '1100111',
    '1100011',
    '1100011',
  ],
};

function drawPxStar(pctx, x, y, r, color, isMajor) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  const ir = Math.max(1, Math.round(r));

  // Stepped pixel cross
  pctx.fillStyle = color;
  pctx.fillRect(ix - ir, iy, ir * 2 + 1, 1);
  pctx.fillRect(ix, iy - ir, 1, ir * 2 + 1);

  if (isMajor && ir >= 2) {
    // Stepped diamond pixels
    pctx.fillRect(ix - 1, iy - 1, 3, 3);
    pctx.fillRect(ix - ir + 1, iy - 1, 1, 1);
    pctx.fillRect(ix + ir - 1, iy - 1, 1, 1);
    pctx.fillRect(ix - ir + 1, iy + 1, 1, 1);
    pctx.fillRect(ix + ir - 1, iy + 1, 1, 1);
  }
  pctx.fillStyle = '#ffffff';
  pctx.fillRect(ix, iy, 1, 1);
  if (isMajor) {
    pctx.fillRect(ix - 1, iy, 3, 1);
    pctx.fillRect(ix, iy - 1, 1, 3);
  }
}

function drawPxCircleOutline(pctx, cx, cy, r, color, thickness = 1) {
  const ir = Math.round(r);
  if (ir <= 0) return;
  pctx.fillStyle = color;
  const steps = Math.max(24, ir * 6);
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const px = Math.round(cx + Math.cos(a) * ir);
    const py = Math.round(cy + Math.sin(a) * ir);
    pctx.fillRect(px, py, thickness, thickness);
  }
}

function drawPxFilledCircle(pctx, cx, cy, r, color) {
  const ir = Math.round(r);
  if (ir <= 0) return;
  pctx.fillStyle = color;
  for (let dy = -ir; dy <= ir; dy++) {
    const dx = Math.floor(Math.sqrt(ir * ir - dy * dy));
    pctx.fillRect(Math.round(cx) - dx, Math.round(cy) + dy, dx * 2 + 1, 1);
  }
}

function drawGiantPixelOrionWord(pctx, cx, cy, cell, time) {
  const letters = ['O', 'R', 'I', 'O', 'N'];
  const gap = 2; // 2 pixel-cells between letters
  const totalCellsW = letters.length * 7 + (letters.length - 1) * gap; // 43 cells
  const totalCellsH = 7;
  const startX = Math.round(cx - (totalCellsW * cell) / 2);
  const startY = Math.round(cy - (totalCellsH * cell) / 2);

  // Classic 16-bit Arcade horizontal color band palette per row (0..6)
  const bandColors = [
    '#ffffff', // Row 0: gleaming top highlight
    '#fff6a8', // Row 1: bright starlight yellow
    '#ffd84d', // Row 2: rich arcade gold
    '#ffae19', // Row 3: warm amber
    '#ff7b00', // Row 4: deep sunset orange
    '#ff9e2c', // Row 5: metallic bounce
    '#7cf2ff', // Row 6: cosmic cyan bottom reflection!
  ];

  // Animated diagonal pixel glint sweep across ORION
  const glintPhase = ((time * 18) % 68) - 12;

  // 1) Deep 3D stepped pixel extrusion + thick dark outline
  letters.forEach((ch, lIdx) => {
    const grid = PIXEL_FONT_ORION[ch];
    const ox = startX + lIdx * (7 + gap) * cell;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (grid[r][c] !== '1') continue;
        const x = ox + c * cell;
        const y = startY + r * cell;
        // Deep 3D indigo extrusion shadow
        pctx.fillStyle = '#0a061c';
        pctx.fillRect(x - 1, y + cell + 2, cell + 3, 4);
        pctx.fillStyle = '#2d165c';
        pctx.fillRect(x, y + 3, cell, cell);
        // Crisp 2px dark pixel outline
        pctx.fillStyle = '#070514';
        pctx.fillRect(x - 2, y - 2, cell + 4, cell + 4);
      }
    }
  });

  // 2) Crisp Cyan inner rim pixel bevel
  letters.forEach((ch, lIdx) => {
    const grid = PIXEL_FONT_ORION[ch];
    const ox = startX + lIdx * (7 + gap) * cell;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (grid[r][c] !== '1') continue;
        const x = ox + c * cell;
        const y = startY + r * cell;
        pctx.fillStyle = '#5ef4ff';
        pctx.fillRect(x - 1, y - 1, cell + 2, cell + 2);
      }
    }
  });

  // 3) Main Hi-Bit banded gold-white-cyan pixel fill + diagonal pixel glint!
  letters.forEach((ch, lIdx) => {
    const grid = PIXEL_FONT_ORION[ch];
    const ox = startX + lIdx * (7 + gap) * cell;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (grid[r][c] !== '1') continue;
        const x = ox + c * cell;
        const y = startY + r * cell;
        const diagPos = lIdx * 9 + c + r * 0.7;
        const isGlint = Math.abs(diagPos - glintPhase) < 2.2;
        pctx.fillStyle = isGlint ? '#ffffff' : bandColors[r];
        pctx.fillRect(x, y, cell, cell);
        // Subtle 1px dark horizontal scanline bevel inside tall cells for Hi-Bit texture
        if (!isGlint && cell >= 5) {
          pctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
          pctx.fillRect(x, y + cell - 1, cell, 1);
        }
      }
    }
  });
}

function startOrionGrandFinale() {
  state.orion.finalePending = false;
  const f = state.orion.finale;
  f.active = true;
  f.phase = 'swirl';
  f.t = 0;
  f.flashAlpha = 0;
  f.shockwaves = [];

  const cx = PIXEL_FINALE_W * 0.5;
  const cy = PIXEL_FINALE_H * 0.5;
  const swirlStars = [];

  // 1) All 23 official Orion constellation stars mapped to 336x189 pixel space!
  Object.keys(ORION_STARS).forEach((key, idx) => {
    const s = ORION_STARS[key];
    const pt = getOrionPt(key);
    const px = pt.x / 4;
    const py = pt.y / 4;
    const dx = px - cx;
    const dy = py - cy;
    swirlStars.push({
      angle: Math.atan2(dy, dx),
      radius: Math.hypot(dx, dy),
      startRadius: Math.hypot(dx, dy),
      size: s.major ? 4 : 2,
      color: s.col,
      major: Boolean(s.major),
      speedMul: 0.92 + (idx % 5) * 0.1,
      trail: [],
    });
  });

  // 2) Add 90 extra luminous pixel stars for a dense Hi-Bit cosmic vortex!
  const palette = ['#ffffff', '#ffe26a', '#7cf2ff', '#a8d8ff', '#ffd166', '#5ef4ff'];
  for (let i = 0; i < 90; i++) {
    const angle = (i / 90) * Math.PI * 2 + (i % 7) * 0.31;
    const radius = 36 + ((i * 19) % 118);
    swirlStars.push({
      angle,
      radius,
      startRadius: radius,
      size: 1 + (i % 3),
      color: palette[i % palette.length],
      major: i % 11 === 0,
      speedMul: 0.8 + (i % 6) * 0.14,
      trail: [],
    });
  }

  f.swirlStars = swirlStars;
  audio.playConstellationIgnite(3);
}

function drawOrionGrandFinale(ctx, dt) {
  const f = state.orion.finale;
  f.t += dt;
  const pctx = finalePxCtx;
  pctx.imageSmoothingEnabled = false;
  pctx.clearRect(0, 0, PIXEL_FINALE_W, PIXEL_FINALE_H);

  const cx = Math.floor(PIXEL_FINALE_W * 0.5); // 168
  const cy = Math.floor(PIXEL_FINALE_H * 0.5); // 94

  if (f.phase === 'swirl') {
    const dur = 3.1;
    const p = clamp(f.t / dur, 0, 1);

    // Deep cosmic backdrop dimming (pixelated dither feel)
    pctx.fillStyle = `rgba(5, 7, 22, ${(easeInOutCubic(p) * 0.82).toFixed(3)})`;
    pctx.fillRect(0, 0, PIXEL_FINALE_W, PIXEL_FINALE_H);

    // Accelerating pixel star vortex pulling inward to merge at center!
    const omega = lerp(1.8, 16.0, p * p);
    const collapse = p * p * p;

    for (const st of f.swirlStars) {
      st.angle += omega * st.speedMul * dt;
      st.radius = st.startRadius * (1 - collapse * 0.98);
      const sx = cx + Math.cos(st.angle) * st.radius;
      const sy = cy + Math.sin(st.angle) * st.radius * 0.76;

      st.trail.push({ x: Math.round(sx), y: Math.round(sy) });
      if (st.trail.length > 8) st.trail.shift();

      // Crisp stepped pixel trail blocks (NO smooth lines!)
      for (let k = 0; k < st.trail.length - 1; k++) {
        const tp = st.trail[k];
        pctx.fillStyle = st.color;
        pctx.globalAlpha = ((k + 1) / st.trail.length) * (0.35 + p * 0.5);
        pctx.fillRect(tp.x, tp.y, k > 4 ? 2 : 1, k > 4 ? 2 : 1);
      }

      pctx.globalAlpha = 1;
      drawPxStar(pctx, sx, sy, st.size, st.color, st.major);
    }

    // Stepped Hi-Bit concentric fusion core in the center (NO smooth radial gradient!)
    const coreR = Math.round(lerp(2, 34, p * p) + (Math.floor(state.time * 18) % 2) * 2);
    if (coreR > 3) {
      pctx.globalAlpha = 0.45 * p;
      drawPxFilledCircle(pctx, cx, cy, coreR + 10, '#2cf6ff');
      pctx.globalAlpha = 0.78 * p;
      drawPxFilledCircle(pctx, cx, cy, coreR + 4, '#ffe26a');
      pctx.globalAlpha = 1;
      drawPxFilledCircle(pctx, cx, cy, coreR, '#ffffff');
    }

    if (p >= 1) {
      f.phase = 'reveal';
      f.t = 0;
      f.flashAlpha = 1.0;
      f.shockwaves = [
        { r: 6, maxR: 210, speed: 175, color: '#ffffff', width: 3 },
        { r: 2, maxR: 175, speed: 130, color: '#ffe26a', width: 2 },
        { r: 1, maxR: 150, speed: 95,  color: '#2cf6ff', width: 2 },
      ];
      spawnUiBurst(VIEW_W * 0.5, VIEW_H * 0.5, ['#ffffff', '#ffe26a', '#2cf6ff', '#ff9e00', '#a8d8ff'], 72);
      audio.playStart();
    }
  } else if (f.phase === 'reveal') {
    const rt = f.t;
    f.flashAlpha = Math.max(0, f.flashAlpha - dt * 1.45);

    // Rich dark cosmic night sky backdrop
    pctx.fillStyle = 'rgba(5, 7, 22, 0.88)';
    pctx.fillRect(0, 0, PIXEL_FINALE_W, PIXEL_FINALE_H);

    // Rotating stepped pixel starburst rays behind ORION (16-bit arcade boss-clear style!)
    const rayCount = 12;
    for (let i = 0; i < rayCount; i++) {
      const ang = (i / rayCount) * Math.PI * 2 + rt * 0.18;
      pctx.fillStyle = i % 2 === 0 ? 'rgba(255, 226, 106, 0.16)' : 'rgba(44, 246, 255, 0.14)';
      for (let d = 14; d < 170; d += 3) {
        const spread = Math.max(1, Math.floor(d * 0.06));
        const rx = Math.round(cx + Math.cos(ang) * d);
        const ry = Math.round(cy + Math.sin(ang) * d);
        pctx.fillRect(rx - spread, ry - spread, spread * 2 + 1, spread * 2 + 1);
      }
    }

    // Expanding Hi-Bit pixel shockwave rings
    for (const sw of f.shockwaves) {
      sw.r += sw.speed * dt;
      const a = clamp(1 - sw.r / sw.maxR, 0, 1);
      if (a > 0) {
        pctx.globalAlpha = a * 0.9;
        drawPxCircleOutline(pctx, cx, cy, sw.r, sw.color, sw.width);
      }
    }
    pctx.globalAlpha = 1;

    // Orbiting twinkling Hi-Bit pixel stars framing the giant ORION logo
    for (let i = 0; i < 32; i++) {
      const ang = (i / 32) * Math.PI * 2 + rt * (0.26 + (i % 3) * 0.07);
      const rx = 108 + (i % 5) * 14;
      const ry = 42 + (i % 4) * 10;
      const sx = cx + Math.cos(ang) * rx;
      const sy = cy + Math.sin(ang) * ry;
      const tw = (Math.floor(rt * 6 + i) % 3) === 0 ? 3 : 2;
      drawPxStar(pctx, sx, sy, tw, i % 2 === 0 ? '#ffe26a' : '#7cf2ff', i % 6 === 0);
    }

    // GIANT HI-BIT PIXEL ART "ORION" RIGHT IN THE DEAD CENTER!
    const popScale = rt < 0.45 ? lerp(0.25, 1.0, 1 - Math.pow(1 - rt / 0.45, 3)) : 1.0;
    const cell = Math.max(2, Math.round(6 * popScale)); // 6px per cell on 336x189 = 24px per cell on 1344x756 -> 1032px wide GIANT ORION!
    const floatY = Math.round(Math.sin(rt * 2.6) * 2);
    drawGiantPixelOrionWord(pctx, cx, cy + floatY, cell, rt);

    // Supernova pixel flash fadeout
    if (f.flashAlpha > 0) {
      pctx.fillStyle = `rgba(255, 252, 232, ${f.flashAlpha.toFixed(3)})`;
      pctx.fillRect(0, 0, PIXEL_FINALE_W, PIXEL_FINALE_H);
    }
  }

  // Blit the 336x189 Hi-Bit pixel canvas onto the 1344x756 FX canvas at exact 4x nearest-neighbor!
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(finalePxCanvas, 0, 0, VIEW_W, VIEW_H);
  ctx.restore();
}
function openChapterModal(chapterNum) {
  const modal = document.getElementById('chapter-modal');
  const badge = document.getElementById('modal-badge');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  if (chapterNum === 2) {
    const unlocked = state.orion.lit >= 1 || state.clearedStages.has(1);
    badge.textContent = unlocked ? 'STAGE 2 • ĐÃ MỞ KHÓA' : 'STAGE 2 • CHƯA MỞ KHÓA';
    title.textContent = unlocked ? 'LÀNG ĐỊA NGỤC' : '🔒 ???';
    body.textContent = unlocked
      ? 'Stage 2 — Làng Địa Ngục đã mở khóa! Sẵn sàng tiến vào làng thổ dân giải cứu RFM!'
      : 'Hoàn thành Stage 1 rồi quay lại Stage Select để mở khóa Stage 2!';
  } else if (chapterNum === 3) {
    const unlocked = state.orion.lit >= 2 || state.clearedStages.has(2);
    badge.textContent = unlocked ? 'STAGE 3 • ĐÃ MỞ KHÓA' : 'STAGE 3 • CHƯA MỞ KHÓA';
    title.textContent = unlocked ? 'NHÀ TÙ TRƯỞNG' : '🔒 ???';
    body.textContent = unlocked
      ? 'Stage 3 — Nhà Tù Trưởng đã mở khóa! Tiến vào gặp Tù trưởng Mỹ nào!'
      : 'Hoàn thành Stage 2 để mở khóa Stage 3 (Nhà Tù Trưởng)!';
  } else {
    const unlocked = state.clearedStages.has(3);
    badge.textContent = unlocked ? 'STAGE 4 • ĐÃ MỞ KHÓA' : 'STAGE 4 • CHƯA MỞ KHÓA';
    title.textContent = unlocked ? 'ĐÀN TẾ ĐỈNH NÚI' : '🔒 ???';
    body.textContent = unlocked
      ? 'Stage 4 — Đàn Tế Đỉnh Núi đã mở khóa! Mang kí ức lên núi làm lễ trở về nào!'
      : 'Hoàn thành Stage 3 (Nhà Tù Trưởng) để mở khóa Stage 4 (Đàn Tế Đỉnh Núi)!';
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
    triggerButtonFX(btnStart, ['#fff59d', '#ffb72b', '#ff3b5c', '#2cf6ff']);
    setTimeout(() => switchScreenWithWipe('npc-intro', () => {
      startNpcIntroCutscene();
    }), 150);
  };
  btnStart.addEventListener('click', goPlayerSelect);

  const screenNpcIntro = document.getElementById('screen-npc-intro');
  if (screenNpcIntro) {
    screenNpcIntro.addEventListener('click', () => {
      advanceNpcIntro();
    });
  }
  const npcDlgBox = document.getElementById('npc-dialogue-box');
  if (npcDlgBox) {
    npcDlgBox.addEventListener('click', (e) => {
      e.stopPropagation();
      advanceNpcIntro();
    });
  }
  const btnNpcReplay = document.getElementById('btn-npc-replay');
  if (btnNpcReplay) {
    btnNpcReplay.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.ensureContext();
      audio.playNpcIntroVoice();
      triggerButtonFX(btnNpcReplay, ['#ffe26a', '#5cff9a', '#ffffff']);
    });
  }
  const btnNpcSkip = document.getElementById('btn-npc-skip');
  if (btnNpcSkip) {
    btnNpcSkip.addEventListener('click', (e) => {
      e.stopPropagation();
      finishNpcIntroToSelect(btnNpcSkip);
    });
  }

  const btnMenuPreselect = document.getElementById('btn-menu-preselect');
  if (btnMenuPreselect) {
    btnMenuPreselect.addEventListener('click', () => {
      audio.playClick();
      triggerButtonFX(btnMenuPreselect, ['#ffe26a', '#2cf6ff', '#ffffff']);
      setTimeout(() => switchScreenWithWipe('preselect', () => {
        buildPreselectGrid();
        refreshPreselectUi();
      }), 140);
    });
  }

  const btnPreselectAll = document.getElementById('btn-preselect-all');
  if (btnPreselectAll) {
    btnPreselectAll.addEventListener('click', () => {
      const pool = getRegionRoster();
      const preSet = getPreselectedIdSet();
      pool.forEach((r) => preSet.add(r.id));
      const allRfms = STAGE2_CAPTIVES_BY_REGION[state.selectedRegion] || [];
      const rfmSet = getPreselectedRfmSet();
      allRfms.forEach((c) => rfmSet.add(c.slug));
      audio.playStart();
      triggerButtonFX(btnPreselectAll, ['#5cff9a', '#ffe26a', '#ffffff']);
      refreshPreselectUi();
    });
  }

  const btnPreselectNone = document.getElementById('btn-preselect-none');
  if (btnPreselectNone) {
    btnPreselectNone.addEventListener('click', () => {
      const preSet = getPreselectedIdSet();
      preSet.clear();
      const rfmSet = getPreselectedRfmSet();
      rfmSet.clear();
      state.selectedIds.clear();
      audio.playSelectToggle(false);
      triggerButtonFX(btnPreselectNone, ['#ff6b8b', '#ffffff']);
      refreshPreselectUi();
    });
  }

  const btnPreselectConfirm = document.getElementById('btn-preselect-confirm');
  const confirmPreselect = () => {
    const preSet = getPreselectedIdSet();
    const rfmSet = getPreselectedRfmSet();
    if (preSet.size === 0 || rfmSet.size === 0) {
      audio.playLocked();
      const warnEl = document.getElementById('preselect-warning');
      if (warnEl) {
        warnEl.textContent = preSet.size === 0 && rfmSet.size === 0
          ? '⚠ Chọn ít nhất 1 TeamLead và 1 RFM để bắt đầu game!'
          : preSet.size === 0
            ? '⚠ Chọn ít nhất 1 TeamLead để bắt đầu game!'
            : '⚠ Chọn ít nhất 1 RFM cho Vòng 2 để bắt đầu game!';
        warnEl.classList.remove('hidden');
      }
      if (btnPreselectConfirm) {
        btnPreselectConfirm.classList.remove('card-shake');
        void btnPreselectConfirm.offsetWidth;
        btnPreselectConfirm.classList.add('card-shake');
      }
      return;
    }
    // Keep only selectedIds that are still in the preselected set
    for (const id of Array.from(state.selectedIds)) {
      if (!preSet.has(id)) state.selectedIds.delete(id);
    }
    const visible = getVisibleSelectRoster();
    state.selectPreviewId = visible.length > 0 ? visible[0].id : 0;
    buildPlayerSelectGrid();
    audio.playStart();
    if (btnPreselectConfirm) {
      triggerButtonFX(btnPreselectConfirm, ['#5cff9a', '#ffe26a', '#2cf6ff', '#ffffff']);
    }
    setTimeout(() => switchScreenWithWipe('menu', () => {
      prepareIntroWaitClick();
    }), 150);
  };
  if (btnPreselectConfirm) {
    btnPreselectConfirm.addEventListener('click', confirmPreselect);
  }

  const btnSelectBack = document.getElementById('btn-select-back');
  if (btnSelectBack) {
    btnSelectBack.addEventListener('click', () => {
      audio.playClick();
      triggerButtonFX(btnSelectBack, ['#a79be0', '#ffffff', '#2cf6ff']);
      setTimeout(() => switchScreenWithWipe('menu', () => finishIntroImmediately()), 140);
    });
  }

  const btnEditPreselect = document.getElementById('btn-edit-preselect');
  if (btnEditPreselect) {
    btnEditPreselect.addEventListener('click', () => {
      audio.playClick();
      triggerButtonFX(btnEditPreselect, ['#ffe26a', '#ffffff', '#2cf6ff']);
      setTimeout(() => switchScreenWithWipe('preselect', () => {
        buildPreselectGrid();
        refreshPreselectUi();
      }), 140);
    });
  }

  const switchSelectedRegion = (nextRegion, btnEl = null) => {
    const prevRegion = state.selectedRegion;
    state.selectedRegion = nextRegion;
    const visiblePool = getVisibleSelectRoster();
    if (prevRegion !== nextRegion) {
      state.selectedIds.clear();
      state.selectPreviewId = visiblePool.length > 0 ? visiblePool[0].id : 0;
      buildPreselectGrid();
      buildPlayerSelectGrid();
    } else {
      refreshPreselectUi();
      refreshPlayerSelectUi();
    }
    audio.playClick();
    if (btnEl) {
      triggerButtonFX(btnEl, visiblePool.length > 0 ? ['#2cf6ff', '#5cff9a', '#ffffff'] : ['#ffe26a', '#9c8ce6']);
    }
  };

  document.querySelectorAll('.region-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      switchSelectedRegion(tab.dataset.region || 'R1', tab);
    });
  });

  const btnBackToR1 = document.getElementById('btn-back-to-r1');
  if (btnBackToR1) {
    btnBackToR1.addEventListener('click', () => {
      switchSelectedRegion('R1', btnBackToR1);
    });
  }

  const btnSelectAll = document.getElementById('btn-select-all');
  if (btnSelectAll) {
    btnSelectAll.addEventListener('click', () => {
      const pool = getVisibleSelectRoster();
      if (pool.length === 0) return;
      pool.forEach((r) => state.selectedIds.add(r.id));
      audio.playStart();
      triggerButtonFX(btnSelectAll, ['#5cff9a', '#ffe26a', '#ffffff']);
      refreshPlayerSelectUi();
      syncChapter1Preview();
    });
  }

  const btnSelectNone = document.getElementById('btn-select-none');
  if (btnSelectNone) {
    btnSelectNone.addEventListener('click', () => {
      const pool = getVisibleSelectRoster();
      if (pool.length === 0) return;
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
    if (e.key === 'Enter' && state.screen === 'preselect' && !state.wipe.active) {
      confirmPreselect();
    } else if (e.key === 'Enter' && state.screen === 'menu' && state.intro.revealed && !state.wipe.active) {
      goPlayerSelect();
    } else if (e.key === 'Enter' && state.screen === 'select' && !state.wipe.active) {
      confirmPlayerSelection();
    } else if (e.key === 'Enter' && state.itemReward.active && !state.wipe.active) {
      advancePokemonItemReveal();
    } else if (e.key === 'Enter' && state.stage2Intro.active && !state.wipe.active) {
      advanceStage2VillageGateIntro();
    } else if (e.key === 'Enter' && state.stage1Npc.active && !state.wipe.active) {
      advanceStage1NpcBriefing();
    } else if (e.key === 'Escape') {
      if (state.itemReward.active) {
        finishPokemonItemReveal(false);
        return;
      }
      if (state.stage2Intro.active) {
        finishStage2VillageGateIntro(false, true);
        return;
      }
      if (state.stage1Npc.active) {
        finishStage1NpcBriefing(false, true);
        return;
      }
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
            startStage1NpcBriefing();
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
              startStage2VillageGateIntro(() => {
                if (state.screen === 'stage2') {
                  audio.startBgm('chapter1');
                  showStageTutorialIfFirstTime(2);
                }
              });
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
      } else if (chNum === 3) {
        const isOpen3 = state.orion.lit >= 2 || state.clearedStages.has(2) || state.clearedStages.has(3);
        if (isOpen3) {
          audio.playChapterEnter();
          triggerButtonFX(card, ['#ffe26a', '#5cff9a', '#2cf6ff', '#ffffff']);
          setTimeout(() => {
            switchScreenWithWipe('stage3', () => {
              resetStage3State('chief_house');
              audio.startBgm('chapter1');
            });
          }, 180);
        } else {
          audio.playLocked();
          card.classList.remove('card-shake');
          void card.offsetWidth;
          card.classList.add('card-shake');
          triggerButtonFX(card, ['#9c8ce6', '#2cf6ff', '#ffffff']);
          setTimeout(() => openChapterModal(3), 210);
        }
      } else {
        const isOpen4 = chNum === 4 && (state.clearedStages.has(3) || state.clearedStages.has(4));
        if (isOpen4) {
          audio.playChapterEnter();
          triggerButtonFX(card, ['#ff3b5c', '#ffe26a', '#2cf6ff', '#ffffff']);
          setTimeout(() => {
            switchScreenWithWipe('stage3', () => {
              resetStage3State('mountain_altar');
              audio.startBgm('chapter1');
            });
          }, 180);
        } else {
          audio.playLocked();
          card.classList.remove('card-shake');
          void card.offsetWidth;
          card.classList.add('card-shake');
          triggerButtonFX(card, ['#ff3b5c', '#ff9e00', '#ffffff']);
          setTimeout(() => openChapterModal(4), 210);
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
        startStage1NpcBriefing();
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

  const itemRewardOverlay = document.getElementById('item-reward-overlay');
  if (itemRewardOverlay) {
    itemRewardOverlay.addEventListener('click', () => {
      advancePokemonItemReveal();
    });
  }

  const stage1NpcOverlay = document.getElementById('stage1-npc-overlay');
  if (stage1NpcOverlay) {
    stage1NpcOverlay.addEventListener('click', () => {
      advanceStage1NpcBriefing();
    });
  }

  const stage2IntroOverlay = document.getElementById('stage2-intro-overlay');
  if (stage2IntroOverlay) {
    stage2IntroOverlay.addEventListener('click', () => {
      advanceStage2VillageGateIntro();
    });
  }
  const btnS1NpcReplay = document.getElementById('btn-s1-npc-replay');
  if (btnS1NpcReplay) {
    btnS1NpcReplay.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.playNpcClip(state.stage1Npc.eventKey);
      triggerButtonFX(btnS1NpcReplay, ['#5cff9a', '#ffe26a', '#ffffff']);
    });
  }
  const btnS1NpcSkip = document.getElementById('btn-s1-npc-skip');
  if (btnS1NpcSkip) {
    btnS1NpcSkip.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerButtonFX(btnS1NpcSkip, ['#ffe26a', '#5cff9a', '#ffffff']);
      finishStage1NpcBriefing(false, true);
    });
  }

  const btnCh1Back = document.getElementById('btn-ch1-back');
  btnCh1Back.addEventListener('click', () => {
    clearPendingRewardTimer();
    if (state.stage1Npc.active) finishStage1NpcBriefing(true, false);
    if (state.boatQuiz.quizOpen) closeQuizOverlay(true);
    closeStageTutorial(true);
    triggerButtonFX(btnCh1Back, ['#5cff9a', '#ffe37d', '#ffffff']);
    if (!state.boatQuiz.outroTriggered) {
      triggerStage1RewardAndOutro();
      return;
    }
    state.pendingClearedStages.add(1);
    if (state.orion.lit + state.orion.pending < 3) {
      state.orion.pending += 1;
    }
    goBackToStageSelectFromOutro();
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

  const privacyStatusPill = document.getElementById('privacy-status-pill');
  if (privacyStatusPill) {
    privacyStatusPill.addEventListener('click', () => {
      const chip = document.getElementById('quiz-privacy-chip');
      if (!chip) return;
      const nextRevealed = chip.classList.contains('is-masked');
      setQuizPrivacyRevealed(nextRevealed);
      audio.playClick();
      triggerButtonFX(chip, nextRevealed ? ['#5cff9a', '#ffe26a', '#2cf6ff'] : ['#5ef4ff', '#7f76a8']);
    });
  }

  // Stage 2 Rescue Countdown buttons (Back -> triggers Translation Bread reward + NPC outro if not yet shown!)
  const btnS2Back = document.getElementById('btn-s2-back');
  if (btnS2Back) {
    btnS2Back.addEventListener('click', () => {
      clearPendingRewardTimer();
      state.stage2.running = false;
      triggerButtonFX(btnS2Back, ['#5cff9a', '#ffe37d', '#ffffff']);
      if (!state.stage2.outroTriggered) {
        triggerStage2RewardAndOutro();
        return;
      }
      state.pendingClearedStages.add(2);
      if (state.orion.lit + state.orion.pending < 3) {
        state.orion.pending += 1;
      }
      goBackToStageSelectFromOutro();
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

  // Stage 2 top-right circular-arrow Restart button
  const btnS2Restart = document.getElementById('btn-s2-restart');
  if (btnS2Restart) {
    btnS2Restart.addEventListener('click', () => {
      audio.playClick();
      triggerButtonFX(btnS2Restart, ['#ffe26a', '#2cf6ff', '#ffffff']);
      resetStage2State();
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
      const hitSlug = getStage2CaptiveAt(sx, sy) || getStage2CauldronAt(sx, sy);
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
      if (!state.stage2.running && !state.stage2.arrived && state.stage2.remaining >= state.stage2.duration - 0.05) {
        const hitCauldron = getStage2CauldronAt(sx, sy);
        if (hitCauldron) {
          openStage2ClueSequence();
          return;
        }
      }
      const hitSlug = getStage2CaptiveAt(sx, sy);
      if (hitSlug) {
        freeStage2Captive(hitSlug);
      }
    });
  }

  const stage2ClueOverlay = document.getElementById('stage2-clue-overlay');
  if (stage2ClueOverlay) {
    stage2ClueOverlay.addEventListener('click', () => {
      advanceStage2ClueSequence();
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

  // Stage 3 canvas click & back button (returning completes Stage 3 -> Orion finale!)
  const btnS3Back = document.getElementById('btn-s3-back');
  if (btnS3Back) {
    btnS3Back.addEventListener('click', () => {
      finishStage3AndReturn(btnS3Back);
    });
  }

  if (stage3Canvas) {
    const getS3Coords = (e) => {
      const rect = stage3Canvas.getBoundingClientRect();
      return {
        sx: ((e.clientX - rect.left) / rect.width) * VIEW_W,
        sy: ((e.clientY - rect.top) / rect.height) * VIEW_H,
      };
    };
    stage3Canvas.addEventListener('mousemove', (e) => {
      if (state.stage3.mode !== 'mountain_altar' || state.stage3.phase !== 'pick_box') {
        state.stage3.hoveredCrate = null;
        stage3Canvas.style.cursor = 'pointer';
        return;
      }
      const { sx, sy } = getS3Coords(e);
      const hit = getStage4CrateAt(sx, sy);
      const nextKey = hit ? hit.key : null;
      if (nextKey && nextKey !== state.stage3.hoveredCrate) audio.playHover();
      state.stage3.hoveredCrate = nextKey;
      stage3Canvas.style.cursor = nextKey ? 'pointer' : 'default';
    });
    stage3Canvas.addEventListener('mouseleave', () => {
      state.stage3.hoveredCrate = null;
    });
    stage3Canvas.addEventListener('click', (e) => {
      const { sx, sy } = getS3Coords(e);
      advanceStage3Phase(sx, sy);
    });
  }
  const stage3DlgBox = document.getElementById('stage3-dialogue-box');
  if (stage3DlgBox) {
    stage3DlgBox.addEventListener('click', (e) => {
      e.stopPropagation();
      advanceStage3Phase();
    });
  }
  const stage4MemOverlay = document.getElementById('stage4-memory-overlay');
  if (stage4MemOverlay) {
    stage4MemOverlay.addEventListener('click', (e) => {
      e.stopPropagation();
      advanceStage4MemoryWindow();
    });
  }

  // Allow clicking Stage Select screen after Orion reveal settles (>2s) to dismiss overlay if desired
  const screenChapters = document.getElementById('screen-chapters');
  if (screenChapters) {
    screenChapters.addEventListener('click', () => {
      const f = state.orion.finale;
      if (f.active && f.phase === 'reveal' && f.t > 2.2) {
        f.active = false;
        f.phase = 'idle';
        audio.playClick();
      }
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
    } else if (state.screen === 'npc-intro') {
      updateAndDrawNpcIntro(dt);
    } else if (state.screen === 'preselect') {
      drawPreselectScene(dt);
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
      drawStage2MirageCanvas(dt);
    } else if (state.screen === 'stage3') {
      updateStage3(dt);
      drawStage3Scene(dt);
    }
    if (state.itemReward.active) updateAndDrawItemReward(dt);
    if (state.stage2Intro.active) updateAndDrawStage2Intro(dt);
    if (state.stage1Npc.active) updateAndDrawStage1Npc(dt);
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
  buildPreselectGrid();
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
