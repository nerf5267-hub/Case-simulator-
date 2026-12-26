// Case Simulator v15 — Чистая сборка без вложенных шаблонов
const BLUEPAY_SYNC_KEY = 'bluepay_game_sync_v1';
const BLUEPAY_URL = '../Dontsber/';
const GAME_SAVE_KEY = 'case_sim_profile_v1';

(function injectBaseStyles() {
  if (document.getElementById('so2-v15-css')) return;
  const s = document.createElement('style');
  s.id = 'so2-v15-css';
  s.textContent = [
    'html, body { margin:0; padding:0; height:100%; background:#0f1722; color:#fff; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; overflow:hidden; }',
    '.app { display:flex; width:100%; height:100%; }',
    '.sidebar { width:48px; background:#111822; border-right:1px solid rgba(255,255,255,0.08); display:flex; flex-direction:column; align-items:center; padding:8px 0; gap:8px; flex-shrink:0; z-index:20; }',
    '.sidebar-spacer { flex:1; }',
    '.nav-btn { width:36px; height:36px; border-radius:6px; border:none; background:transparent; color:#8a9ba8; font-size:16px; display:flex; align-items:center; justify-content:center; cursor:pointer; position:relative; text-decoration:none; }',
    '.nav-btn.active { background:rgba(255,255,255,0.1); color:#fff; border-left:3px solid #f39c12; }',
    '.nav-btn .badge { position:absolute; bottom:1px; right:1px; background:#e67e22; color:#fff; font-size:9px; font-weight:800; padding:1px 4px; border-radius:4px; }',
    '.main-area { flex:1; height:100%; overflow:hidden; display:flex; position:relative; }',
    '.lobby-grid { display:grid; grid-template-columns:34% 66%; width:100%; height:100%; padding:10px 14px; gap:14px; box-sizing:border-box; }',
    '.left-col, .right-col { display:flex; flex-direction:column; justify-content:space-between; min-width:0; }',
    '.so2-wrap { width:100%; height:100%; overflow-y:auto; padding:12px 16px 24px; box-sizing:border-box; }',
    '.so2-header { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid rgba(255,255,255,0.1); }',
    '.so2-title { font-size:16px; font-weight:800; text-transform:uppercase; }',
    '.so2-tabs { display:flex; gap:6px; }',
    '.so2-tab { background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.14); color:#cbd5e1; padding:5px 12px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer; }',
    '.so2-tab.active { background:#f39c12; color:#111; border-color:#f39c12; }',
    '.so2-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:12px; }',
    '.so2-card { background:linear-gradient(180deg, #1b2533 0%, #121822 100%); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px; display:flex; flex-direction:column; align-items:center; text-align:center; cursor:pointer; }',
    '.so2-art { width:88px; height:64px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:32px; margin-bottom:8px; position:relative; }',
    '.so2-tag { position:absolute; top:4px; right:4px; font-size:9px; font-weight:800; padding:2px 5px; border-radius:4px; background:rgba(0,0,0,0.65); color:#ffd166; }',
    '.so2-btn { width:100%; padding:7px 8px; border:none; border-radius:6px; background:linear-gradient(90deg, #ff8c00, #ff6a00); color:#111; font-weight:800; font-size:12px; cursor:pointer; margin-top:auto; }',
    '.so2-backdrop { position:fixed; inset:0; background:rgba(7,10,15,0.92); z-index:9999; display:flex; align-items:center; justify-content:center; padding:12px; }',
    '.so2-modal { background:#161e29; border:1px solid rgba(255,255,255,0.14); border-radius:12px; width:100%; max-width:580px; max-height:92vh; overflow-y:auto; padding:14px 16px; color:#fff; position:relative; }',
    '.so2-close { position:absolute; top:10px; right:12px; background:transparent; border:none; color:#94a3b8; font-size:20px; cursor:pointer; }',
    '.so2-roller { position:relative; width:100%; height:100px; background:#0b1017; border:1px solid rgba(255,255,255,0.12); border-radius:8px; overflow:hidden; margin:10px 0; }',
    '.so2-pointer { position:absolute; top:0; bottom:0; left:50%; width:3px; background:#ff8c00; z-index:5; transform:translateX(-50%); }',
    '.so2-track { display:flex; height:100%; align-items:center; gap:8px; padding-left:50%; will-change:transform; }',
    '.so2-slot { min-width:112px; height:84px; background:#1a2330; border-radius:6px; border-bottom:4px solid #64748b; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:4px; text-align:center; flex-shrink:0; }',
    '.so2-stage { width:100%; height:170px; background:radial-gradient(circle at center, #253346 0%, #0d1219 82%); border-radius:10px; border:1px solid rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; perspective:900px; overflow:hidden; margin:10px 0; touch-action:none; cursor:grab; user-select:none; }',
    '.so2-card3d { width:220px; height:122px; border-radius:12px; background:linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.02)); border:2px solid #ff8c00; box-shadow:0 16px 30px rgba(0,0,0,0.65); display:flex; flex-direction:column; align-items:center; justify-content:center; transform-style:preserve-3d; transition:transform 0.06s linear; position:relative; }',
    '.so2-stats { display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-top:8px; }',
    '.so2-pill { background:#10161f; border:1px solid rgba(255,255,255,0.08); border-radius:6px; padding:6px; text-align:center; }',
    '.so2-actions { display:flex; gap:8px; margin-top:10px; }',
    '.so2-sell { flex:1; background:#ef4444; color:#fff; border:none; border-radius:7px; padding:9px; font-weight:800; cursor:pointer; }',
    '.so2-keep { flex:1; background:#22c55e; color:#0b140e; border:none; border-radius:7px; padding:9px; font-weight:800; cursor:pointer; }'
  ].join('\n');
  document.head.appendChild(s);
})();

const RARITY_COLORS = {
  common: '#8a9ba8',
  uncommon: '#5dade2',
  rare: '#2e86c1',
  epic: '#8e44ad',
  legendary: '#e84393',
  arcane: '#e74c3c'
};

const DROP_WEIGHTS = { common: 45, uncommon: 28, rare: 15, epic: 8, legendary: 3, arcane: 1 };

const CASES_CATALOG = [
  {
    id: 'furious_case', type: 'case', name: 'Furious Case', price: 100, icon: '🧰',
    bg: 'linear-gradient(135deg, #7f1d1d, #dc2626)',
    items: [
      { name: 'MP7 | Thorn', rarity: 'rare', price: 45, icon: '🔫' },
      { name: 'FAMAS | Fury', rarity: 'epic', price: 140, icon: '🔫' },
      { name: 'AKR | Necromancer', rarity: 'legendary', price: 1450, icon: '🔥' },
      { name: 'AWM | Genesis', rarity: 'arcane', price: 3200, icon: '🎯' },
      { name: 'Karambit | Claw', rarity: 'arcane', price: 6800, icon: '🗡️' }
    ]
  },
  {
    id: 'empire_case', type: 'case', name: 'Empire Case', price: 100, icon: '👑',
    bg: 'linear-gradient(135deg, #78350f, #d97706)',
    items: [
      { name: 'Deagle | Yakuza', rarity: 'rare', price: 55, icon: '🔫' },
      { name: 'M4A1 | King v.703', rarity: 'epic', price: 190, icon: '🔫' },
      { name: 'AKR12 | Railgun', rarity: 'legendary', price: 780, icon: '⚡' },
      { name: 'M4 | Samurai', rarity: 'arcane', price: 2900, icon: '🔫' },
      { name: 'Butterfly | Legacy', rarity: 'arcane', price: 7500, icon: '🔪' }
    ]
  },
  {
    id: 'sharp_case', type: 'case', name: 'Sharp Case', price: 150, icon: '⚔️',
    bg: 'linear-gradient(135deg, #1e1b4b, #4f46e5)',
    items: [
      { name: 'USP | Geometric', rarity: 'rare', price: 70, icon: '🔫' },
      { name: 'P90 | Samurai', rarity: 'epic', price: 220, icon: '🔫' },
      { name: 'M16 | Triumphant', rarity: 'legendary', price: 890, icon: '🔫' },
      { name: 'AKR | Dragon', rarity: 'arcane', price: 3600, icon: '🐉' },
      { name: 'Kunai | Bone', rarity: 'arcane', price: 6100, icon: '🗡️' }
    ]
  },
  {
    id: 'furious_box', type: 'box', name: 'Furious Box', price: 25, icon: '📦',
    bg: 'linear-gradient(135deg, #334155, #64748b)',
    items: [
      { name: 'G22 | Pattern', rarity: 'common', price: 8, icon: '🔫' },
      { name: 'SM1014 | Path', rarity: 'uncommon', price: 18, icon: '🔫' },
      { name: 'MP7 | Thorn', rarity: 'rare', price: 45, icon: '🔫' },
      { name: 'FAMAS | Fury', rarity: 'epic', price: 140, icon: '🔫' },
      { name: 'AKR | Necromancer', rarity: 'legendary', price: 1450, icon: '🔥' }
    ]
  },
  {
    id: '9years_gold_box', type: 'box', name: '9 Years Gold Box', price: 50, icon: '🟧',
    bg: 'linear-gradient(135deg, #b45309, #f59e0b)',
    items: [
      { name: 'P350 | Neon', rarity: 'uncommon', price: 25, icon: '🔫' },
      { name: 'Tec-9 | Aurora', rarity: 'rare', price: 65, icon: '🔫' },
      { name: 'M40 | Monster', rarity: 'epic', price: 240, icon: '🎯' },
      { name: 'AWM | Blood Moon', rarity: 'legendary', price: 3400, icon: '🎯' },
      { name: 'M9 Bayonet | Ancient', rarity: 'arcane', price: 8900, icon: '🔪' }
    ]
  },
  {
    id: '9years_blue_box', type: 'box', name: '9 Years Blue Box', price: 35, icon: '🟦',
    bg: 'linear-gradient(135deg, #1d4ed8, #38bdf8)',
    items: [
      { name: 'F/S | Venom', rarity: 'common', price: 10, icon: '🔫' },
      { name: 'UMP45 | Pixel', rarity: 'uncommon', price: 22, icon: '🔫' },
      { name: 'USP | Paranoia Haze', rarity: 'rare', price: 320, icon: '🔫' },
      { name: 'M4A1 | Nightmare', rarity: 'legendary', price: 1900, icon: '⚡' },
      { name: 'Gloves | Haunted', rarity: 'arcane', price: 5200, icon: '🧤' }
    ]
  }
];

const SPIN_BOARD_TILES = [
  { num: 1, name: 'Graffiti | Neon Girl', icon: '🎨', rarity: 'rare', price: 180 },
  { num: 2, name: 'Furious Box', icon: '🧰', rarity: 'uncommon', price: 90 },
  { num: 3, name: '9 Years Blue Box', icon: '🟦', rarity: 'rare', price: 220 },
  { num: 4, name: 'Sticker | Cyber Dragon', icon: '🐉', rarity: 'epic', price: 420 },
  { num: 5, name: 'Origin Case', icon: '💼', rarity: 'epic', price: 350 },
  { num: 6, name: '9 Years Gold Box', icon: '🟧', rarity: 'legendary', price: 850 },
  { num: 7, name: 'Graffiti | Street Skull', icon: '💀', rarity: 'uncommon', price: 110 },
  { num: 8, name: 'Dynasty Case', icon: '📦', rarity: 'epic', price: 480 },
  { num: 9, name: 'Agent | FIO Operative', icon: '🪖', rarity: 'arcane', price: 4200 },
  { num: 10, name: 'Sticker | Clown Gold', icon: '🤡', rarity: 'legendary', price: 920 },
  { num: 11, name: 'Rival Box', icon: '🧰', rarity: 'common', price: 75 },
  { num: 12, name: '9 Years Blue Box', icon: '🟦', rarity: 'rare', price: 220 },
  { num: 13, name: 'Charm | Golden King', icon: '👑', rarity: 'legendary', price: 1150 },
  { num: 14, name: 'Valor Case', icon: '💼', rarity: 'epic', price: 390 },
  { num: 15, name: '9 Years Gold Box', icon: '🟧', rarity: 'legendary', price: 850 },
  { num: 16, name: 'Sticker | Pink Star', icon: '🌟', rarity: 'epic', price: 510 },
  { num: 17, name: 'Sharp Box', icon: '🧰', rarity: 'common', price: 80 },
  { num: 18, name: 'Agent | Red Mask', icon: '🥷', rarity: 'arcane', price: 4600 }
];

const PARANOIA_PASS_LEVELS = (function () {
  const freePool = [
    { type: 'gold', amount: 50, name: '50 Gold', icon: '🪙', rarity: 'common' },
    { type: 'item', name: 'Graffiti | Toxic Bat', icon: '🦇', rarity: 'uncommon', price: 95 },
    { type: 'spins', amount: 1, name: '1 Спин Рулетки', icon: '🎲', rarity: 'rare' },
    { type: 'item', name: 'Furious Box', icon: '🧰', rarity: 'uncommon', price: 90 },
    { type: 'gold', amount: 120, name: '120 Gold', icon: '🪙', rarity: 'rare' },
    { type: 'item', name: 'Sticker | Shadow Fang', icon: '🐺', rarity: 'rare', price: 210 },
    { type: 'spins', amount: 2, name: '2 Спина Рулетки', icon: '🎲', rarity: 'epic' },
    { type: 'item', name: '9 Years Blue Box', icon: '🟦', rarity: 'rare', price: 220 },
    { type: 'gold', amount: 250, name: '250 Gold', icon: '🪙', rarity: 'epic' }
  ];
  const goldPool = [
    { type: 'item', name: 'USP | Paranoia Haze', icon: '🔫', rarity: 'rare', price: 320 },
    { type: 'gold', amount: 300, name: '300 Gold', icon: '🪙', rarity: 'epic' },
    { type: 'item', name: 'Charm | Pumpkin Jack', icon: '🎃', rarity: 'epic', price: 490 },
    { type: 'spins', amount: 3, name: '3 Спина Рулетки', icon: '🎲', rarity: 'epic' },
    { type: 'item', name: '9 Years Gold Box', icon: '🟧', rarity: 'legendary', price: 850 },
    { type: 'item', name: 'AKR | Necromancer', icon: '🔥', rarity: 'legendary', price: 1450 },
    { type: 'gold', amount: 650, name: '650 Gold', icon: '🪙', rarity: 'legendary' },
    { type: 'item', name: 'AWM | Blood Moon', icon: '🎯', rarity: 'arcane', price: 3400 },
    { type: 'spins', amount: 5, name: '5 Спинов Рулетки', icon: '🎲', rarity: 'legendary' }
  ];
  const list = [];
  for (let lvl = 1; lvl <= 45; lvl++) {
    let f = Object.assign({}, freePool[(lvl - 1) % freePool.length]);
    let g = Object.assign({}, goldPool[(lvl - 1) % goldPool.length]);
    if (lvl === 15) g = { type: 'item', name: 'M4A1 | Nightmare', icon: '⚡', rarity: 'legendary', price: 1900 };
    if (lvl === 30) {
      f = { type: 'item', name: 'Origin Case', icon: '💼', rarity: 'epic', price: 350 };
      g = { type: 'item', name: 'Gloves | Haunted', icon: '🧤', rarity: 'arcane', price: 5200 };
    }
    if (lvl === 45) {
      f = { type: 'spins', amount: 5, name: '5 Спинов Рулетки', icon: '🎲', rarity: 'legendary' };
      g = { type: 'item', name: 'Karambit | Paranoia', icon: '🗡️', rarity: 'arcane', price: 9500 };
    }
    list.push({ level: lvl, free: f, gold: g });
  }
  return list;
})();

function makeInvItem(raw) {
  return {
    uid: Date.now() + Math.random(),
    name: raw.name,
    icon: raw.icon || '🔫',
    rarity: raw.rarity || 'rare',
    price: raw.price || 50,
    float: typeof raw.float === 'number' ? raw.float : Number((Math.random() * 0.65).toFixed(4)),
    pattern: typeof raw.pattern === 'number' ? raw.pattern : Math.floor(Math.random() * 999) + 1
  };
}

function loadGameData() {
  let profile = {
    id: '127719040',
    nickname: 'Sigma***',
    level: 1,
    xp: 0,
    maxXp: 100,
    gold: 0,
    spins: 0,
    battlePassLevel: 0,
    claimedPassRewards: [],
    boardPos: 0,
    inventory: []
  };
  try {
    const saved = localStorage.getItem(GAME_SAVE_KEY);
    if (saved) profile = Object.assign(profile, JSON.parse(saved));
    if (!Array.isArray(profile.claimedPassRewards)) profile.claimedPassRewards = [];
    if (!Array.isArray(profile.inventory)) profile.inventory = [];
    const bankSync = localStorage.getItem(BLUEPAY_SYNC_KEY);
    if (bankSync) {
      const b = JSON.parse(bankSync);
      if (typeof b.gold === 'number') profile.gold = b.gold;
      if (typeof b.battlePassLevel === 'number') profile.battlePassLevel = b.battlePassLevel;
      if (typeof b.spins === 'number') profile.spins = b.spins;
    }
  } catch (e) {}
  return profile;
}

function grantUnlockedPassRewards(profile) {
  const maxLvl = Math.min(45, profile.battlePassLevel || 0);
  let count = 0;
  for (let lvl = 1; lvl <= maxLvl; lvl++) {
    const row = PARANOIA_PASS_LEVELS[lvl - 1];
    if (!row) continue;
    ['free', 'gold'].forEach(function (tier) {
      const key = tier + '_' + lvl;
      if (profile.claimedPassRewards.indexOf(key) !== -1) return;
      const r = tier === 'free' ? row.free : row.gold;
      profile.claimedPassRewards.push(key);
      count++;
      if (r.type === 'gold') profile.gold += r.amount;
      else if (r.type === 'spins') profile.spins = (profile.spins || 0) + r.amount;
      else if (r.type === 'item') profile.inventory.unshift(makeInvItem(r));
    });
  }
  return count;
}

function saveGameData() {
  localStorage.setItem(GAME_SAVE_KEY, JSON.stringify(gameState));
  try {
    const prev = JSON.parse(localStorage.getItem(BLUEPAY_SYNC_KEY) || '{}');
    prev.gold = gameState.gold;
    prev.battlePassLevel = gameState.battlePassLevel;
    prev.spins = gameState.spins || 0;
    prev.updatedAt = Date.now();
    localStorage.setItem(BLUEPAY_SYNC_KEY, JSON.stringify(prev));
  } catch (e) {}
}

let gameState = loadGameData();
const firstGranted = grantUnlockedPassRewards(gameState);
saveGameData();

let currentTab = 'home';
let shopFilter = 'all';
let isRolling = false;
let lastDiceValue = '🎲';

const $main = document.getElementById('main-area');
const $toast = document.getElementById('toast');

function showToast(text) {
  if (!$toast) return;
  $toast.textContent = text;
  $toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(function () { $toast.classList.remove('show'); }, 2500);
}

if (firstGranted > 0) {
  setTimeout(function () { showToast('Battle Pass: получено наград (' + firstGranted + ')'); }, 400);
}

function syncAll() {
  if (isRolling) return;
  gameState = loadGameData();
  const g = grantUnlockedPassRewards(gameState);
  saveGameData();
  render();
  if (g > 0) showToast('Battle Pass: получено наград (' + g + ')');
}

window.addEventListener('storage', function (e) { if (e.key === BLUEPAY_SYNC_KEY) syncAll(); });
document.addEventListener('visibilitychange', function () { if (!document.hidden) syncAll(); });

function fmt(n) { return Math.round(n).toLocaleString('ru-RU'); }

function rollDrop(items) {
  const pool = [];
  items.forEach(function (it) {
    const w = DROP_WEIGHTS[it.rarity] || 10;
    for (let i = 0; i < w; i++) pool.push(it);
  });
  return pool[Math.floor(Math.random() * pool.length)];
}

function renderLobby() {
  const bpLvl = gameState.battlePassLevel || 0;
  const spins = gameState.spins || 0;
  const xpPct = Math.min(100, (gameState.xp / gameState.maxXp) * 100);

  return [
    '<div class="lobby-grid">',
    '  <section class="left-col">',
    '    <div class="profile-header">',
    '      <div class="avatar-frame"><svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#1b2631"/><circle cx="50" cy="60" r="28" fill="#111"/><polygon points="26,44 32,18 46,36" fill="#111"/><polygon points="74,44 68,18 54,36" fill="#111"/><circle cx="50" cy="56" r="18" fill="#f5cba7"/><circle cx="43" cy="53" r="3" fill="#111"/><circle cx="57" cy="53" r="3" fill="#111"/><path d="M45 62 Q50 67 55 62" stroke="#111" stroke-width="2.5" fill="none"/><path d="M50 86 C36 76 36 68 44 68 C48 68 50 72 50 72 C50 72 52 68 56 68 C64 68 64 76 50 86 Z" fill="#e74c3c"/></svg></div>',
    '      <div class="profile-info">',
    '        <div class="player-id">ID ' + gameState.id + ' • <span style="color:#2ecc71;font-weight:700">v15</span></div>',
    '        <div class="player-name">' + gameState.nickname + '</div>',
    '      </div>',
    '    </div>',
    '    <div class="level-bar-box">',
    '      <div class="level-shield">' + gameState.level + '</div>',
    '      <div class="xp-wrapper">',
    '        <div class="xp-top"><span>УРОВЕНЬ ' + gameState.level + '</span><span>' + gameState.xp + ' | ' + gameState.maxXp + '</span></div>',
    '        <div class="xp-track"><div class="xp-fill" style="width:' + xpPct + '%"></div></div>',
    '      </div>',
    '    </div>',
    '    <div class="rank-card"><div class="rank-emblem">?</div><div class="rank-text"><div class="rank-title">ЗВАНИЕ ОТСУТСТВУЕТ</div><div class="rank-mmr"><span>0</span> | 1000</div></div></div>',
    '    <div class="rank-card"><div class="rank-emblem">?</div><div class="rank-text"><div class="rank-title">ЗВАНИЕ ОТСУТСТВУЕТ</div><div class="rank-mmr"><span>0</span> | 1000</div></div></div>',
    '    <div class="bottom-banners">',
    '      <div class="mini-banner starter"><div class="mini-banner-title">STARTER<br>PASS</div></div>',
    '      <div class="mini-banner osiris"><span class="dot-notification"></span><div class="mini-banner-title">OSIRIS EVENT</div></div>',
    '    </div>',
    '  </section>',
    '  <section class="right-col">',
    '    <div class="top-currency-bar">',
    '      <div class="currency-pill"><span>🎲 ' + spins + '</span><a class="add-gold-btn" href="' + BLUEPAY_URL + '">+</a></div>',
    '      <div class="currency-pill"><span class="gold-icon">🪙</span><span>' + fmt(gameState.gold) + ' G</span><a class="add-gold-btn" href="' + BLUEPAY_URL + '">+</a></div>',
    '    </div>',
    '    <div class="events-grid">',
    '      <div class="event-card spin-card" id="btn-paranoia-spin">',
    '        <div class="spin-badge-count">' + spins + ' спин.</div>',
    '        <div class="spin-art">🥷</div>',
    '        <div class="event-footer-title">PARANOIA SPIN</div>',
    '      </div>',
    '      <div class="event-card pass-card" id="btn-paranoia-pass">',
    '        <div class="spin-badge-count" style="background:#e67e22">ОТКРЫТЬ PASS ›</div>',
    '        <div>',
    '          <div class="paranoia-logo">PARANOIA</div>',
    '          <div class="paranoia-sub">HALLOWEEN 2026</div>',
    '          <div class="pass-status-row">',
    '            <div class="free-pass-label">' + (bpLvl > 0 ? 'GOLD<br>PASS' : 'FREE<br>PASS') + '</div>',
    '            <div class="pass-lvl-badge">' + bpLvl + '</div>',
    '            <div class="pass-stars">★ ' + Math.min(45, bpLvl) + ' | 45</div>',
    '          </div>',
    '        </div>',
    '        <div>',
    '          <div class="rewards-label">Нажми на карточку, чтобы листать 45 уровней:</div>',
    '          <div class="rewards-row">',
    '            <div class="reward-slot ' + (bpLvl >= 1 ? 'unlocked' : '') + '"><div class="reward-lvl">1 ур.</div><div class="reward-icon">🔫</div></div>',
    '            <div class="reward-slot ' + (bpLvl >= 15 ? 'unlocked' : '') + '"><div class="reward-lvl">15 ур.</div><div class="reward-icon">⚡</div></div>',
    '            <div class="reward-slot gold-tier ' + (bpLvl >= 30 ? 'unlocked' : '') + '"><div class="reward-lvl">30 ур.</div><div class="reward-icon">🧤</div></div>',
    '            <div class="reward-slot gold-tier ' + (bpLvl >= 45 ? 'unlocked' : '') + '"><div class="reward-lvl">45 ур.</div><div class="reward-icon">🗡️</div></div>',
    '          </div>',
    '          <div class="event-footer-title" style="margin-top:3px">PARANOIA PASS</div>',
    '        </div>',
    '      </div>',
    '    </div>',
    '    <div class="disclaimer-text">Пожалуйста, обратите внимание: Это приложение — симулятор, который имитирует процесс открытия кейсов и другие игровые механики.</div>',
    '  </section>',
    '</div>'
  ].join('\n');
}

function renderParanoiaPass() {
  const bpLvl = Math.min(45, gameState.battlePassLevel || 0);
  const colsHtml = PARANOIA_PASS_LEVELS.map(function (item) {
    const ok = bpLvl >= item.level;
    const fc = RARITY_COLORS[item.free.rarity] || '#8a9ba8';
    const gc = RARITY_COLORS[item.gold.rarity] || '#f1c40f';
    return [
      '<div class="bp-col ' + (ok ? 'reached' : '') + '" data-bp-col="' + item.level + '">',
      '  <div class="bp-col-lvl">' + item.level + ' УР.</div>',
      '  <div class="bp-reward-card ' + (ok ? 'claimed' : 'locked') + '" style="border-top-color:' + fc + '">',
      '    <div class="bp-reward-icon">' + item.free.icon + '</div>',
      '    <div class="bp-reward-name">' + item.free.name + '</div>',
      '    <div class="bp-status-badge ' + (ok ? 'done' : '') + '">' + (ok ? '✓ В ИНВЕНТАРЕ' : '🔒 ' + item.level + ' ур.') + '</div>',
      '  </div>',
      '  <div class="bp-reward-card ' + (ok ? 'claimed' : 'locked') + '" style="border-top-color:' + gc + '">',
      '    <div class="bp-reward-icon">' + item.gold.icon + '</div>',
      '    <div class="bp-reward-name">' + item.gold.name + '</div>',
      '    <div class="bp-status-badge ' + (ok ? 'done' : '') + '">' + (ok ? '✓ В ИНВЕНТАРЕ' : '🔒 ' + item.level + ' ур.') + '</div>',
      '  </div>',
      '</div>'
    ].join('');
  }).join('');

  return [
    '<div class="bp-screen">',
    '  <div class="board-topbar">',
    '    <div class="bp-header-info">',
    '      <div class="paranoia-logo" style="font-size:14px">PARANOIA PASS</div>',
    '      <div class="bp-lvl-box">Уровень: <b style="color:#f5b041">' + bpLvl + ' / 45</b></div>',
    '      <a class="bp-buy-lvl-btn" href="' + BLUEPAY_URL + '">+ КУПИТЬ УРОВНИ В BLUEPAY</a>',
    '    </div>',
    '    <div class="board-top-right">',
    '      <div class="currency-pill"><span>🎲 ' + (gameState.spins || 0) + '</span></div>',
    '      <div class="currency-pill"><span class="gold-icon">🪙</span><span>' + fmt(gameState.gold) + ' G</span></div>',
    '      <button class="board-close-btn" id="bp-close">✕</button>',
    '    </div>',
    '  </div>',
    '  <div class="bp-track-wrapper">',
    '    <div class="bp-row-labels"><div class="bp-tier-tag free">FREE<br>PASS</div><div class="bp-tier-tag gold">GOLD<br>PASS</div></div>',
    '    <div class="bp-scroll-area" id="bp-scroll">' + colsHtml + '</div>',
    '  </div>',
    '</div>'
  ].join('\n');
}

function renderSpinBoard() {
  const spins = gameState.spins || 0;
  const activePos = gameState.boardPos || 0;
  const pos = [
    { r: '1', c: '1' }, { r: '1', c: '2' }, { r: '1', c: '3' }, { r: '1', c: '4' },
    { r: '1', c: '5' }, { r: '1', c: '6' }, { r: '1', c: '7' }, { r: '1', c: '8 / 10' },
    { r: '2 / 4', c: '9' }, { r: '3', c: '8' }, { r: '3', c: '7' }, { r: '3', c: '6' },
    { r: '3', c: '5' }, { r: '3', c: '4' }, { r: '3', c: '3' }, { r: '3', c: '2' },
    { r: '3', c: '1' }, { r: '2', c: '1' }
  ];

  const tilesHtml = SPIN_BOARD_TILES.map(function (t, i) {
    const p = pos[i];
    const col = RARITY_COLORS[t.rarity] || '#8a9ba8';
    const act = i === activePos ? 'active-step' : '';
    const tall = (i === 8 || i === 17) ? 'tile-tall' : '';
    return '<div class="tile ' + tall + ' ' + act + '" data-tile-idx="' + i + '" style="grid-row:' + p.r + ';grid-column:' + p.c + ';">' +
      '<div class="tile-rarity-bar" style="background:' + col + '"></div>' +
      '<div class="tile-icon">' + t.icon + '</div>' +
      '<div class="tile-label">' + t.name + '</div>' +
      '<div class="tile-num">' + t.num + '</div></div>';
  }).join('');

  return [
    '<div class="board-screen">',
    '  <div class="board-topbar">',
    '    <div class="board-tabs"><div class="board-tab active">ИГРОВОЕ ПОЛЕ</div></div>',
    '    <div class="board-top-right">',
    '      <div class="spin-token-pill"><span>🎲</span><span id="board-spins-val">' + spins + '</span><a class="spin-token-plus" href="' + BLUEPAY_URL + '">+</a></div>',
    '      <button class="board-close-btn" id="board-close">✕</button>',
    '    </div>',
    '  </div>',
    '  <div class="monopoly-grid" style="grid-template-columns:repeat(9,1fr);">' + tilesHtml +
    '    <div class="board-center" style="grid-column:2/9;grid-row:2/3;"><div class="dice-cube" id="dice-cube">' + lastDiceValue + '</div></div>',
    '  </div>',
    '  <div class="board-bottom">',
    '    <div style="width:90px"></div>',
    '    <div class="board-disclaimer">Симулятор открытия кейсов и рулетки в стиле Standoff 2.</div>',
    '    <button class="roll-dice-btn" id="btn-roll-dice"><span>БРОСИТЬ КУБИК</span><span>🎲</span></button>',
    '  </div>',
    '</div>'
  ].join('\n');
}

function rollMonopolyDice() {
  if (isRolling) return;
  if ((gameState.spins || 0) < 1) {
    showToast('Нет спинов! Купи в BluePay (+)');
    return;
  }
  gameState.spins -= 1;
  saveGameData();
  const sEl = document.getElementById('board-spins-val');
  if (sEl) sEl.textContent = gameState.spins;

  isRolling = true;
  const diceEl = document.getElementById('dice-cube');
  if (diceEl) { diceEl.classList.add('rolling'); diceEl.textContent = '?'; }

  const steps = Math.floor(Math.random() * 6) + 1;
  setTimeout(function () {
    if (diceEl) { diceEl.classList.remove('rolling'); diceEl.textContent = steps; lastDiceValue = steps; }
    let step = 0;
    const timer = setInterval(function () {
      step++;
      gameState.boardPos = (gameState.boardPos + 1) % SPIN_BOARD_TILES.length;
      document.querySelectorAll('.tile').forEach(function (el) {
        el.classList.toggle('active-step', Number(el.dataset.tileIdx) === gameState.boardPos);
      });
      if (step >= steps) {
        clearInterval(timer);
        const won = SPIN_BOARD_TILES[gameState.boardPos];
        const saved = makeInvItem(won);
        gameState.inventory.unshift(saved);
        saveGameData();
        const badge = document.getElementById('inv-count');
        if (badge) badge.textContent = gameState.inventory.length;
        setTimeout(function () {
          isRolling = false;
          openInspectModal(saved, true);
        }, 300);
      }
    }, 220);
  }, 500);
}

function renderCasesShop() {
  const list = CASES_CATALOG.filter(function (c) { return shopFilter === 'all' || c.type === shopFilter; });
  const cards = list.map(function (c) {
    return '<div class="so2-card" data-open-case="' + c.id + '">' +
      '<div class="so2-art" style="background:' + c.bg + '"><span>' + c.icon + '</span><span class="so2-tag">' + (c.type === 'case' ? 'CASE' : 'BOX') + '</span></div>' +
      '<div style="font-size:13px;font-weight:700;margin-bottom:8px;">' + c.name + '</div>' +
      '<button class="so2-btn">Открыть • ' + c.price + ' G</button>' +
      '</div>';
  }).join('');

  return [
    '<div class="so2-wrap">',
    '  <div class="so2-header">',
    '    <div style="display:flex;align-items:center;gap:10px;">',
    '      <button class="so2-tab" id="shop-back">‹ В меню</button>',
    '      <div class="so2-title">Магазин кейсов и боксов</div>',
    '    </div>',
    '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">',
    '      <div class="so2-tabs">',
    '        <button class="so2-tab ' + (shopFilter === 'all' ? 'active' : '') + '" data-shop-filter="all">Все</button>',
    '        <button class="so2-tab ' + (shopFilter === 'case' ? 'active' : '') + '" data-shop-filter="case">Кейсы</button>',
    '        <button class="so2-tab ' + (shopFilter === 'box' ? 'active' : '') + '" data-shop-filter="box">Боксы</button>',
    '      </div>',
    '      <div class="currency-pill"><span class="gold-icon">🪙</span><span>' + fmt(gameState.gold) + ' G</span><a class="add-gold-btn" href="' + BLUEPAY_URL + '">+</a></div>',
    '    </div>',
    '  </div>',
    '  <div class="so2-grid">' + cards + '</div>',
    '</div>'
  ].join('\n');
}

function openCaseModal(caseObj) {
  const old = document.getElementById('so2-case-modal');
  if (old) old.remove();

  const dropListHtml = caseObj.items.map(function (it) {
    const col = RARITY_COLORS[it.rarity] || '#8a9ba8';
    return '<div style="background:#10161f;border-left:3px solid ' + col + ';padding:5px 7px;border-radius:5px;font-size:11px;">' +
      '<div style="font-weight:700;">' + it.icon + ' ' + it.name + '</div>' +
      '<div style="color:#ffd166;font-size:10px;">~' + it.price + ' G</div></div>';
  }).join('');

  const modal = document.createElement('div');
  modal.id = 'so2-case-modal';
  modal.className = 'so2-backdrop';
  modal.innerHTML = [
    '<div class="so2-modal">',
    '  <button class="so2-close" id="so2-close-case">✕</button>',
    '  <div style="font-size:17px;font-weight:800;">' + caseObj.name + '</div>',
    '  <div class="so2-roller"><div class="so2-pointer"></div><div class="so2-track" id="so2-track"></div></div>',
    '  <button class="so2-btn" id="so2-spin-btn" style="padding:11px;font-size:14px;">ОТКРЫТЬ ЗА ' + caseObj.price + ' G</button>',
    '  <div style="font-size:11px;color:#94a3b8;margin-top:10px;font-weight:700;">СОДЕРЖИМОЕ:</div>',
    '  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:6px;margin-top:6px;">' + dropListHtml + '</div>',
    '</div>'
  ].join('\n');
  document.body.appendChild(modal);

  const track = modal.querySelector('#so2-track');
  function fillTrack(winItem) {
    const arr = [];
    for (let i = 0; i < 38; i++) {
      arr.push(i === 32 && winItem ? winItem : rollDrop(caseObj.items));
    }
    track.innerHTML = arr.map(function (it) {
      const col = RARITY_COLORS[it.rarity] || '#8a9ba8';
      return '<div class="so2-slot" style="border-bottom-color:' + col + '">' +
        '<div style="font-size:26px;margin-bottom:3px;">' + it.icon + '</div>' +
        '<div style="font-size:10px;font-weight:700;line-height:1.2;">' + it.name + '</div></div>';
    }).join('');
  }
  fillTrack(null);

  let spinning = false;
  modal.querySelector('#so2-close-case').onclick = function () { if (!spinning) modal.remove(); };
  modal.querySelector('#so2-spin-btn').onclick = function () {
    if (spinning) return;
    if ((gameState.gold || 0) < caseObj.price) {
      showToast('Недостаточно Gold! Пополни в BluePay (+)');
      return;
    }
    spinning = true;
    gameState.gold -= caseObj.price;
    saveGameData();
    render();

    const won = rollDrop(caseObj.items);
    fillTrack(won);

    track.style.transition = 'none';
    track.style.transform = 'translateX(0px)';
    void track.offsetWidth;

    const offset = 32 * 120 + 56 + (Math.random() * 36 - 18);
    track.style.transition = 'transform 3.4s cubic-bezier(0.12, 0.85, 0.22, 1)';
    track.style.transform = 'translateX(-' + offset + 'px)';

    setTimeout(function () {
      spinning = false;
      const saved = makeInvItem(won);
      gameState.inventory.unshift(saved);
      saveGameData();
      const badge = document.getElementById('inv-count');
      if (badge) badge.textContent = gameState.inventory.length;
      modal.remove();
      openInspectModal(saved, true);
    }, 3600);
  };
}

function openInspectModal(item, isDrop) {
  const old = document.getElementById('so2-inspect-modal');
  if (old) old.remove();

  if (typeof item.float !== 'number') { item.float = Number((Math.random() * 0.65).toFixed(4)); saveGameData(); }
  if (typeof item.pattern !== 'number') { item.pattern = Math.floor(Math.random() * 999) + 1; saveGameData(); }

  const col = RARITY_COLORS[item.rarity] || '#8a9ba8';
  const sellPrice = Math.max(1, Math.round((item.price || 20) * 0.85));

  const modal = document.createElement('div');
  modal.id = 'so2-inspect-modal';
  modal.className = 'so2-backdrop';
  modal.innerHTML = [
    '<div class="so2-modal" style="max-width:440px;">',
    '  <button class="so2-close" id="so2-close-inspect">✕</button>',
    '  <div style="font-size:11px;font-weight:800;color:' + col + ';text-transform:uppercase;">' + (isDrop ? '🎉 НОВЫЙ ПРЕДМЕТ • ' : '🔍 ОСМОТР • ') + (item.rarity || 'rare').toUpperCase() + '</div>',
    '  <div style="font-size:17px;font-weight:800;margin-top:2px;">' + item.name + '</div>',
    '  <div class="so2-stage" id="so2-stage">',
    '    <div class="so2-card3d" id="so2-card3d" style="border-color:' + col + '">',
    '      <div style="font-size:50px;transform:translateZ(24px);">' + (item.icon || '🔫') + '</div>',
    '      <div style="font-size:11px;color:#e2e8f0;margin-top:4px;">Потяни пальцем для 3D-осмотра</div>',
    '    </div>',
    '  </div>',
    '  <div class="so2-stats">',
    '    <div class="so2-pill"><div style="font-size:10px;color:#8b98a9;">FLOAT</div><div style="font-size:12px;font-weight:800;">' + item.float + '</div></div>',
    '    <div class="so2-pill"><div style="font-size:10px;color:#8b98a9;">PATTERN</div><div style="font-size:12px;font-weight:800;">#' + item.pattern + '</div></div>',
    '    <div class="so2-pill"><div style="font-size:10px;color:#8b98a9;">РЫНОК</div><div style="font-size:12px;font-weight:800;color:#ffd166;">' + (item.price || 20) + ' G</div></div>',
    '  </div>',
    '  <div class="so2-actions">',
    '    <button class="so2-sell" id="so2-sell-btn">Продать за ' + sellPrice + ' G</button>',
    '    <button class="so2-keep" id="so2-keep-btn">В инвентарь</button>',
    '  </div>',
    '</div>'
  ].join('\n');
  document.body.appendChild(modal);

  const stage = modal.querySelector('#so2-stage');
  const card = modal.querySelector('#so2-card3d');
  let rx = 8, ry = -12, drag = false, sx = 0, sy = 0;
  function upd() { card.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; }
  upd();

  stage.addEventListener('pointerdown', function (e) { drag = true; sx = e.clientX; sy = e.clientY; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', function (e) {
    if (!drag) return;
    ry = Math.max(-45, Math.min(45, ry + (e.clientX - sx) * 0.45));
    rx = Math.max(-35, Math.min(35, rx - (e.clientY - sy) * 0.45));
    sx = e.clientX; sy = e.clientY;
    upd();
  });
  stage.addEventListener('pointerup', function () { drag = false; });

  modal.querySelector('#so2-close-inspect').onclick = function () { modal.remove(); };
  modal.querySelector('#so2-keep-btn').onclick = function () { modal.remove(); };
  modal.querySelector('#so2-sell-btn').onclick = function () {
    const idx = gameState.inventory.findIndex(function (x) { return x.uid === item.uid; });
    if (idx !== -1) gameState.inventory.splice(idx, 1);
    gameState.gold += sellPrice;
    saveGameData();
    const badge = document.getElementById('inv-count');
    if (badge) badge.textContent = gameState.inventory.length;
    modal.remove();
    showToast('Продано за +' + sellPrice + ' G');
    render();
  };
}

function renderInventory() {
  const itemsHtml = gameState.inventory.length === 0
    ? '<div style="text-align:center;color:#8a9ba8;padding:40px 16px;">Инвентарь пуст. Открой кейсы в магазине!</div>'
    : '<div class="so2-grid">' + gameState.inventory.map(function (item, idx) {
      const col = RARITY_COLORS[item.rarity] || '#8a9ba8';
      const sellPrice = Math.max(1, Math.round((item.price || 20) * 0.85));
      return '<div class="so2-card" data-inspect-idx="' + idx + '" style="border-bottom:3px solid ' + col + '">' +
        '<div style="font-size:32px;margin:4px 0;">' + (item.icon || '🔫') + '</div>' +
        '<div style="font-size:12px;font-weight:700;">' + item.name + '</div>' +
        '<div style="font-size:10px;color:' + col + ';font-weight:800;margin:3px 0 8px;">' + (item.rarity || 'rare').toUpperCase() + '</div>' +
        '<div style="display:flex;gap:6px;width:100%;margin-top:auto;">' +
        '  <button class="so2-tab" data-inspect-idx="' + idx + '" style="flex:1;padding:5px;font-size:10px;">🔍 Осмотр</button>' +
        '  <button class="so2-sell" data-sell-idx="' + idx + '" style="flex:1;padding:5px;font-size:10px;border-radius:6px;">+' + sellPrice + ' G</button>' +
        '</div></div>';
    }).join('') + '</div>';

  return [
    '<div class="so2-wrap">',
    '  <div class="so2-header">',
    '    <div style="display:flex;align-items:center;gap:10px;">',
    '      <button class="so2-tab" id="inv-back">‹ В меню</button>',
    '      <div class="so2-title">Инвентарь (' + gameState.inventory.length + ')</div>',
    '    </div>',
    '    <div class="currency-pill"><span class="gold-icon">🪙</span><span>' + fmt(gameState.gold) + ' G</span></div>',
    '  </div>',
    itemsHtml,
    '</div>'
  ].join('\n');
}

function render() {
  if (!$main) return;
  const badge = document.getElementById('inv-count');
  if (badge) badge.textContent = gameState.inventory.length;

  if (currentTab === 'pass') {
    $main.innerHTML = renderParanoiaPass();
    const sc = document.getElementById('bp-scroll');
    if (sc && gameState.battlePassLevel > 2) {
      const col = sc.querySelector('[data-bp-col="' + Math.min(45, gameState.battlePassLevel) + '"]');
      if (col) sc.scrollLeft = Math.max(0, col.offsetLeft - 120);
    }
  } else if (currentTab === 'spin') {
    $main.innerHTML = renderSpinBoard();
  } else if (currentTab === 'shop') {
    $main.innerHTML = renderCasesShop();
  } else if (currentTab === 'inventory') {
    $main.innerHTML = renderInventory();
  } else {
    $main.innerHTML = renderLobby();
  }
  bindEvents();
}

function bindEvents() {
  const bPass = document.getElementById('btn-paranoia-pass');
  if (bPass) bPass.onclick = function () { currentTab = 'pass'; render(); };

  const bSpin = document.getElementById('btn-paranoia-spin');
  if (bSpin) bSpin.onclick = function () { currentTab = 'spin'; render(); };

  const bpClose = document.getElementById('bp-close');
  if (bpClose) bpClose.onclick = function () { currentTab = 'home'; render(); };

  const boardClose = document.getElementById('board-close');
  if (boardClose) boardClose.onclick = function () { currentTab = 'home'; render(); };

  const rollBtn = document.getElementById('btn-roll-dice');
  if (rollBtn) rollBtn.onclick = rollMonopolyDice;

  const shopBack = document.getElementById('shop-back');
  if (shopBack) shopBack.onclick = function () { currentTab = 'home'; render(); };

  const invBack = document.getElementById('inv-back');
  if (invBack) invBack.onclick = function () { currentTab = 'home'; render(); };

  document.querySelectorAll('[data-shop-filter]').forEach(function (btn) {
    btn.onclick = function () { shopFilter = btn.dataset.shopFilter; render(); };
  });

  document.querySelectorAll('[data-open-case]').forEach(function (card) {
    card.onclick = function () {
      const found = CASES_CATALOG.find(function (x) { return x.id === card.dataset.openCase; });
      if (found) openCaseModal(found);
    };
  });

  document.querySelectorAll('[data-inspect-idx]').forEach(function (el) {
    el.onclick = function (e) {
      if (e.target.closest('[data-sell-idx]')) return;
      const item = gameState.inventory[Number(el.dataset.inspectIdx)];
      if (item) openInspectModal(item, false);
    };
  });

  document.querySelectorAll('[data-sell-idx]').forEach(function (btn) {
    btn.onclick = function (e) {
      e.stopPropagation();
      const idx = Number(btn.dataset.sellIdx);
      const item = gameState.inventory[idx];
      if (!item) return;
      const sellPrice = Math.max(1, Math.round((item.price || 20) * 0.85));
      gameState.inventory.splice(idx, 1);
      gameState.gold += sellPrice;
      saveGameData();
      showToast('Продано за +' + sellPrice + ' G');
      render();
    };
  });
}

document.querySelectorAll('[data-tab]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentTab = btn.dataset.tab;
    render();
  });
});

render();
