// Case Simulator v13 — Магазин кейсов и боксов + 3D-осмотр скинов + Battle Pass + Paranoia Spin + BluePay
const BLUEPAY_SYNC_KEY = 'bluepay_game_sync_v1';
const BLUEPAY_URL = '../Dontsber/';
const GAME_SAVE_KEY = 'case_sim_profile_v1';

const RARITY_COLORS = {
  common: '#8a9ba8',
  uncommon: '#5dade2',
  rare: '#2e86c1',
  epic: '#8e44ad',
  legendary: '#e84393',
  arcane: '#e74c3c',
};

const DROP_WEIGHTS = {
  common: 45,
  uncommon: 28,
  rare: 15,
  epic: 8,
  legendary: 3,
  arcane: 1,
};

// Каталог кейсов и боксов для магазина
const CASES_CATALOG = [
  {
    id: 'furious_case',
    type: 'case',
    name: 'Furious Case',
    price: 100,
    icon: '🧰',
    bg: 'linear-gradient(135deg, #7f1d1d, #dc2626)',
    items: [
      { name: 'MP7 | Thorn', rarity: 'rare', price: 45, icon: '🔫' },
      { name: 'FAMAS | Fury', rarity: 'epic', price: 140, icon: '🔫' },
      { name: 'AKR | Necromancer', rarity: 'legendary', price: 1450, icon: '🔥' },
      { name: 'AWM | Genesis', rarity: 'arcane', price: 3200, icon: '🎯' },
      { name: 'Karambit | Claw', rarity: 'arcane', price: 6800, icon: '🗡️' },
    ],
  },
  {
    id: 'empire_case',
    type: 'case',
    name: 'Empire Case',
    price: 100,
    icon: '👑',
    bg: 'linear-gradient(135deg, #78350f, #d97706)',
    items: [
      { name: 'Deagle | Yakuza', rarity: 'rare', price: 55, icon: '🔫' },
      { name: 'M4A1 | King v.703', rarity: 'epic', price: 190, icon: '🔫' },
      { name: 'AKR12 | Railgun', rarity: 'legendary', price: 780, icon: '⚡' },
      { name: 'M4 | Samurai', rarity: 'arcane', price: 2900, icon: '🔫' },
      { name: 'Butterfly | Legacy', rarity: 'arcane', price: 7500, icon: '🔪' },
    ],
  },
  {
    id: 'sharp_case',
    type: 'case',
    name: 'Sharp Case',
    price: 150,
    icon: '⚔️',
    bg: 'linear-gradient(135deg, #1e1b4b, #4f46e5)',
    items: [
      { name: 'USP | Geometric', rarity: 'rare', price: 70, icon: '🔫' },
      { name: 'P90 | Samurai', rarity: 'epic', price: 220, icon: '🔫' },
      { name: 'M16 | Triumphant', rarity: 'legendary', price: 890, icon: '🔫' },
      { name: 'AKR | Dragon', rarity: 'arcane', price: 3600, icon: '🐉' },
      { name: 'Kunai | Bone', rarity: 'arcane', price: 6100, icon: '🗡️' },
    ],
  },
  {
    id: 'origin_case',
    type: 'case',
    name: 'Origin Case',
    price: 200,
    icon: '💼',
    bg: 'linear-gradient(135deg, #064e3b, #059669)',
    items: [
      { name: 'P350 | Forest Spirit', rarity: 'rare', price: 85, icon: '🔫' },
      { name: 'M40 | Quake', rarity: 'epic', price: 260, icon: '🎯' },
      { name: 'AKR | Treasure Hunter', rarity: 'legendary', price: 1850, icon: '🔥' },
      { name: 'AWM | Sport V2', rarity: 'arcane', price: 4400, icon: '🎯' },
      { name: 'Karambit | Gold', rarity: 'arcane', price: 9800, icon: '🗡️' },
    ],
  },
  {
    id: 'furious_box',
    type: 'box',
    name: 'Furious Box',
    price: 25,
    icon: '📦',
    bg: 'linear-gradient(135deg, #334155, #64748b)',
    items: [
      { name: 'G22 | Pattern', rarity: 'common', price: 8, icon: '🔫' },
      { name: 'SM1014 | Path', rarity: 'uncommon', price: 18, icon: '🔫' },
      { name: 'MP7 | Thorn', rarity: 'rare', price: 45, icon: '🔫' },
      { name: 'FAMAS | Fury', rarity: 'epic', price: 140, icon: '🔫' },
      { name: 'AKR | Necromancer', rarity: 'legendary', price: 1450, icon: '🔥' },
    ],
  },
  {
    id: '9years_gold_box',
    type: 'box',
    name: '9 Years Gold Box',
    price: 50,
    icon: '🟧',
    bg: 'linear-gradient(135deg, #b45309, #f59e0b)',
    items: [
      { name: 'P350 | Neon', rarity: 'uncommon', price: 25, icon: '🔫' },
      { name: 'Tec-9 | Aurora', rarity: 'rare', price: 65, icon: '🔫' },
      { name: 'M40 | Monster', rarity: 'epic', price: 240, icon: '🎯' },
      { name: 'AWM | Blood Moon', rarity: 'legendary', price: 3400, icon: '🎯' },
      { name: 'M9 Bayonet | Ancient', rarity: 'arcane', price: 8900, icon: '🔪' },
    ],
  },
  {
    id: '9years_blue_box',
    type: 'box',
    name: '9 Years Blue Box',
    price: 35,
    icon: '🟦',
    bg: 'linear-gradient(135deg, #1d4ed8, #38bdf8)',
    items: [
      { name: 'F/S | Venom', rarity: 'common', price: 10, icon: '🔫' },
      { name: 'UMP45 | Pixel', rarity: 'uncommon', price: 22, icon: '🔫' },
      { name: 'USP | Paranoia Haze', rarity: 'rare', price: 320, icon: '🔫' },
      { name: 'M4A1 | Nightmare', rarity: 'legendary', price: 1900, icon: '⚡' },
      { name: 'Gloves | Haunted', rarity: 'arcane', price: 5200, icon: '🧤' },
    ],
  },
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
  { num: 18, name: 'Agent | Red Mask', icon: '🥷', rarity: 'arcane', price: 4600 },
];

// 45 уровней PARANOIA PASS (Free + Gold дорожки)
const PARANOIA_PASS_LEVELS = (() => {
  const freePool = [
    { type: 'gold', amount: 50, name: '50 Gold', icon: '🪙', rarity: 'common' },
    { type: 'item', name: 'Graffiti | Toxic Bat', icon: '🦇', rarity: 'uncommon', price: 95 },
    { type: 'spins', amount: 1, name: '1 Спин Рулетки', icon: '🎲', rarity: 'rare' },
    { type: 'item', name: 'Furious Box', icon: '🧰', rarity: 'uncommon', price: 90 },
    { type: 'gold', amount: 120, name: '120 Gold', icon: '🪙', rarity: 'rare' },
    { type: 'item', name: 'Sticker | Shadow Fang', icon: '🐺', rarity: 'rare', price: 210 },
    { type: 'spins', amount: 2, name: '2 Спина Рулетки', icon: '🎲', rarity: 'epic' },
    { type: 'item', name: '9 Years Blue Box', icon: '🟦', rarity: 'rare', price: 220 },
    { type: 'gold', amount: 250, name: '250 Gold', icon: '🪙', rarity: 'epic' },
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
    { type: 'spins', amount: 5, name: '5 Спинов Рулетки', icon: '🎲', rarity: 'legendary' },
  ];

  const list = [];
  for (let lvl = 1; lvl <= 45; lvl++) {
    let freeReward = { ...freePool[(lvl - 1) % freePool.length] };
    let goldReward = { ...goldPool[(lvl - 1) % goldPool.length] };

    if (lvl === 15) {
      goldReward = { type: 'item', name: 'M4A1 | Nightmare', icon: '⚡', rarity: 'legendary', price: 1900 };
    } else if (lvl === 30) {
      freeReward = { type: 'item', name: 'Origin Case', icon: '💼', rarity: 'epic', price: 350 };
      goldReward = { type: 'item', name: 'Gloves | Haunted', icon: '🧤', rarity: 'arcane', price: 5200 };
    } else if (lvl === 45) {
      freeReward = { type: 'spins', amount: 5, name: '5 Спинов Рулетки', icon: '🎲', rarity: 'legendary' };
      goldReward = { type: 'item', name: 'Karambit | Paranoia', icon: '🗡️', rarity: 'arcane', price: 9500 };
    }

    list.push({ level: lvl, free: freeReward, gold: goldReward });
  }
  return list;
})();

function createInventoryItem(raw) {
  return {
    uid: Date.now() + Math.random(),
    name: raw.name,
    icon: raw.icon || '🔫',
    rarity: raw.rarity || 'rare',
    price: raw.price || 50,
    float: typeof raw.float === 'number' ? raw.float : +(Math.random() * 0.65).toFixed(4),
    pattern: typeof raw.pattern === 'number' ? raw.pattern : Math.floor(Math.random() * 999) + 1,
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
    inventory: [],
  };

  try {
    const saved = localStorage.getItem(GAME_SAVE_KEY);
    if (saved) {
      profile = { ...profile, ...JSON.parse(saved) };
    }
    if (!Array.isArray(profile.claimedPassRewards)) {
      profile.claimedPassRewards = [];
    }
    if (!Array.isArray(profile.inventory)) {
      profile.inventory = [];
    }

    const bankSync = localStorage.getItem(BLUEPAY_SYNC_KEY);
    if (bankSync) {
      const bankData = JSON.parse(bankSync);
      if (typeof bankData.gold === 'number') profile.gold = bankData.gold;
      if (typeof bankData.battlePassLevel === 'number') profile.battlePassLevel = bankData.battlePassLevel;
      if (typeof bankData.spins === 'number') profile.spins = bankData.spins;
    }
  } catch (e) {
    console.warn('Ошибка чтения сохранения:', e);
  }

  return profile;
}

function grantUnlockedPassRewards(profile) {
  const maxLvl = Math.min(45, profile.battlePassLevel || 0);
  let newlyGranted = 0;

  for (let lvl = 1; lvl <= maxLvl; lvl++) {
    const levelObj = PARANOIA_PASS_LEVELS[lvl - 1];
    if (!levelObj) continue;

    ['free', 'gold'].forEach((tier) => {
      const key = `${tier}_${lvl}`;
      if (profile.claimedPassRewards.includes(key)) return;

      const reward = tier === 'free' ? levelObj.free : levelObj.gold;
      profile.claimedPassRewards.push(key);
      newlyGranted++;

      if (reward.type === 'gold') {
        profile.gold += reward.amount;
      } else if (reward.type === 'spins') {
        profile.spins = (profile.spins || 0) + reward.amount;
      } else if (reward.type === 'item') {
        profile.inventory.unshift(createInventoryItem(reward));
      }
    });
  }

  return newlyGranted;
}

function saveGameData() {
  localStorage.setItem(GAME_SAVE_KEY, JSON.stringify(gameState));
  try {
    const prevRaw = localStorage.getItem(BLUEPAY_SYNC_KEY);
    const prev = prevRaw ? JSON.parse(prevRaw) : {};
    localStorage.setItem(
      BLUEPAY_SYNC_KEY,
      JSON.stringify({
        ...prev,
        gold: gameState.gold,
        battlePassLevel: gameState.battlePassLevel,
        spins: gameState.spins || 0,
        updatedAt: Date.now(),
      })
    );
  } catch (e) {
    console.warn('Ошибка синхронизации с BluePay:', e);
  }
}

let gameState = loadGameData();
const initialGranted = grantUnlockedPassRewards(gameState);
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
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => $toast.classList.remove('show'), 2600);
}

if (initialGranted > 0) {
  setTimeout(() => {
    showToast(`Battle Pass: получено наград (${initialGranted}) в инвентарь!`);
  }, 400);
}

function syncFromBankAndGrant() {
  if (isRolling) return;
  gameState = loadGameData();
  const granted = grantUnlockedPassRewards(gameState);
  saveGameData();
  render();
  if (granted > 0) {
    showToast(`Battle Pass: получено наград (${granted}) в инвентарь!`);
  }
}

window.addEventListener('storage', (e) => {
  if (e.key === BLUEPAY_SYNC_KEY) {
    syncFromBankAndGrant();
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    syncFromBankAndGrant();
  }
});

function formatNum(n) {
  return Math.round(n).toLocaleString('ru-RU');
}

function playStepBeep(pitch = 480) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  } catch (e) {}
}

function rollCaseDrop(items) {
  const pool = [];
  items.forEach((it) => {
    const w = DROP_WEIGHTS[it.rarity] || 10;
    for (let i = 0; i < w; i++) pool.push(it);
  });
  return pool[Math.floor(Math.random() * pool.length)];
}

// ---------- Главное Лобби ----------
function renderLobby() {
  const bpLvl = gameState.battlePassLevel || 0;
  const spinsCount = gameState.spins || 0;

  return `
    <section class="left-col">
      <div class="profile-header">
        <div class="avatar-frame">
          <svg viewBox="0 0 100 100">
            <rect width="100" height="100" fill="#1b2631"/>
            <circle cx="50" cy="60" r="28" fill="#111"/>
            <polygon points="26,44 32,18 46,36" fill="#111"/>
            <polygon points="74,44 68,18 54,36" fill="#111"/>
            <circle cx="50" cy="56" r="18" fill="#f5cba7"/>
            <circle cx="43" cy="53" r="3" fill="#111"/>
            <circle cx="57" cy="53" r="3" fill="#111"/>
            <path d="M45 62 Q50 67 55 62" stroke="#111" stroke-width="2.5" fill="none"/>
            <path d="M50 86 C36 76 36 68 44 68 C48 68 50 72 50 72 C50 72 52 68 56 68 C64 68 64 76 50 86 Z" fill="#e74c3c"/>
          </svg>
        </div>
        <div class="profile-info">
          <div class="player-id">ID ${gameState.id} • <span style="color:#2ecc71;font-weight:700">v13</span></div>
          <div class="player-name">${gameState.nickname}</div>
        </div>
      </div>

      <div class="level-bar-box">
        <div class="level-shield">${gameState.level}</div>
        <div class="xp-wrapper">
          <div class="xp-top">
            <span>УРОВЕНЬ ${gameState.level}</span>
            <span>${gameState.xp} | ${gameState.maxXp}</span>
          </div>
          <div class="xp-track">
            <div class="xp-fill" style="width: ${(gameState.xp / gameState.maxXp) * 100}%"></div>
          </div>
        </div>
      </div>

      <div class="rank-card">
        <div class="rank-emblem">?</div>
        <div class="rank-text">
          <div class="rank-title">ЗВАНИЕ ОТСУТСТВУЕТ</div>
          <div class="rank-mmr"><span>0</span> | 1000</div>
        </div>
      </div>

      <div class="rank-card">
        <div class="rank-emblem">?</div>
        <div class="rank-text">
          <div class="rank-title">ЗВАНИЕ ОТСУТСТВУЕТ</div>
          <div class="rank-mmr"><span>0</span> | 1000</div>
        </div>
      </div>

      <div class="bottom-banners">
        <div class="mini-banner starter" id="btn-starter-pass">
          <div class="mini-banner-title">STARTER<br>PASS</div>
        </div>
        <div class="mini-banner osiris" id="btn-osiris-event">
          <span class="dot-notification"></span>
          <div class="mini-banner-title">OSIRIS EVENT</div>
        </div>
      </div>
    </section>

    <section class="right-col">
      <div class="top-currency-bar">
        <div class="currency-pill">
          <span>🎲 ${spinsCount}</span>
          <a class="add-gold-btn" href="${BLUEPAY_URL}" title="Купить спины в BluePay">+</a>
        </div>
        <div class="currency-pill">
          <span class="gold-icon">🪙</span>
          <span>${formatNum(gameState.gold)} G</span>
          <a class="add-gold-btn" href="${BLUEPAY_URL}" title="Купить голду в BluePay">+</a>
        </div>
      </div>

      <div class="events-grid">
        <div class="event-card spin-card" id="btn-paranoia-spin">
          <div class="spin-badge-count">${spinsCount} спин.</div>
          <div class="spin-art">🥷</div>
          <div class="event-footer-title">PARANOIA SPIN</div>
        </div>

        <div class="event-card pass-card" id="btn-paranoia-pass" role="button" tabindex="0">
          <div class="spin-badge-count" style="background:#e67e22">ОТКРЫТЬ PASS ›</div>
          <div>
            <div class="paranoia-logo">PARANOIA</div>
            <div class="paranoia-sub">HALLOWEEN 2026</div>
            <div class="pass-status-row">
              <div class="free-pass-label">${bpLvl > 0 ? 'GOLD<br>PASS' : 'FREE<br>PASS'}</div>
              <div class="pass-lvl-badge">${bpLvl}</div>
              <div class="pass-stars">★ ${Math.min(45, bpLvl)} | 45</div>
            </div>
          </div>

          <div>
            <div class="rewards-label">Нажми на карточку, чтобы листать 45 уровней:</div>
            <div class="rewards-row">
              <div class="reward-slot ${bpLvl >= 1 ? 'unlocked' : ''}">
                ${bpLvl < 1 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">1 ур.</div>
                <div class="reward-icon">🔫</div>
              </div>
              <div class="reward-slot ${bpLvl >= 15 ? 'unlocked' : ''}">
                ${bpLvl < 15 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">15 ур.</div>
                <div class="reward-icon">⚡</div>
              </div>
              <div class="reward-slot gold-tier ${bpLvl >= 30 ? 'unlocked' : ''}">
                ${bpLvl < 30 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">30 ур.</div>
                <div class="reward-icon">🧤</div>
              </div>
              <div class="reward-slot gold-tier ${bpLvl >= 45 ? 'unlocked' : ''}">
                ${bpLvl < 45 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">45 ур.</div>
                <div class="reward-icon">🗡️</div>
              </div>
            </div>
            <div class="event-footer-title" style="margin-top:3px">PARANOIA PASS</div>
          </div>
        </div>
      </div>

      <div class="disclaimer-text">
        Пожалуйста, обратите внимание: Это приложение — симулятор, который имитирует процесс открытия кейсов и другие игровые механики. Приложение предназначено исключительно только для развлечения!
      </div>
    </section>
  `;
}

// ---------- Экран PARANOIA PASS ----------
function renderParanoiaPass() {
  const bpLvl = Math.min(45, gameState.battlePassLevel || 0);

  return `
    <div class="bp-screen">
      <div class="board-topbar">
        <div class="bp-header-info">
          <div class="paranoia-logo" style="font-size:14px">PARANOIA PASS</div>
          <div class="bp-lvl-box">
            <span>Уровень: <b style="color:#f5b041">${bpLvl} / 45</b></span>
          </div>
          <a class="bp-buy-lvl-btn" href="${BLUEPAY_URL}">+ КУПИТЬ УРОВНИ В BLUEPAY</a>
        </div>

        <div class="board-top-right">
          <div class="currency-pill">
            <span>🎲 ${gameState.spins || 0}</span>
          </div>
          <div class="currency-pill">
            <span class="gold-icon">🪙</span>
            <span>${formatNum(gameState.gold)} G</span>
          </div>
          <button class="board-close-btn" id="bp-close" title="Закрыть">✕</button>
        </div>
      </div>

      <div class="bp-track-wrapper">
        <div class="bp-row-labels">
          <div class="bp-tier-tag free">FREE<br>PASS</div>
          <div class="bp-tier-tag gold">GOLD<br>PASS</div>
        </div>

        <div class="bp-scroll-area" id="bp-scroll">
          ${PARANOIA_PASS_LEVELS.map((item) => {
            const unlocked = bpLvl >= item.level;
            const freeColor = RARITY_COLORS[item.free.rarity] || '#8a9ba8';
            const goldColor = RARITY_COLORS[item.gold.rarity] || '#f1c40f';

            return `
              <div class="bp-col ${unlocked ? 'reached' : ''}" data-bp-col="${item.level}">
                <div class="bp-col-lvl">${item.level} УР.</div>

                <div class="bp-reward-card ${unlocked ? 'claimed' : 'locked'}" style="border-top-color:${freeColor}">
                  <div class="bp-reward-icon">${item.free.icon}</div>
                  <div class="bp-reward-name">${item.free.name}</div>
                  ${
                    unlocked
                      ? `<div class="bp-status-badge done">✓ В ИНВЕНТАРЕ</div>`
                      : `<div class="bp-status-badge">🔒 ${item.level} ур.</div>`
                  }
                </div>

                <div class="bp-reward-card ${unlocked ? 'claimed' : 'locked'}" style="border-top-color:${goldColor}">
                  <div class="bp-reward-icon">${item.gold.icon}</div>
                  <div class="bp-reward-name">${item.gold.name}</div>
                  ${
                    unlocked
                      ? `<div class="bp-status-badge done">✓ В ИНВЕНТАРЕ</div>`
                      : `<div class="bp-status-badge">🔒 ${item.level} ур.</div>`
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="board-bottom" style="height:20px">
        <div class="board-disclaimer">
          Листай ленту влево-вправо (1–45 ур.). Все открытые награды автоматически отправляются в твой Инвентарь и на баланс!
        </div>
      </div>
    </div>
  `;
}

// ---------- Игровое поле PARANOIA SPIN ----------
function renderSpinBoard() {
  const spinsCount = gameState.spins || 0;
  const activePos = gameState.boardPos || 0;

  const positions = [
    { row: '1', col: '1' },
    { row: '1', col: '2' },
    { row: '1', col: '3' },
    { row: '1', col: '4' },
    { row: '1', col: '5' },
    { row: '1', col: '6' },
    { row: '1', col: '7' },
    { row: '1', col: '8 / 10' },
    { row: '2 / 4', col: '9' },
    { row: '3', col: '8' },
    { row: '3', col: '7' },
    { row: '3', col: '6' },
    { row: '3', col: '5' },
    { row: '3', col: '4' },
    { row: '3', col: '3' },
    { row: '3', col: '2' },
    { row: '3', col: '1' },
    { row: '2', col: '1' },
  ];

  return `
    <div class="board-screen">
      <div class="board-topbar">
        <div class="board-tabs">
          <div class="board-tab active">ИГРОВОЕ ПОЛЕ</div>
          <div class="board-tab" id="board-contracts-tab">КОНТРАКТЫ</div>
        </div>

        <div class="board-top-right">
          <div class="spin-token-pill">
            <span>🎲</span>
            <span id="board-spins-val">${spinsCount}</span>
            <a class="spin-token-plus" href="${BLUEPAY_URL}" title="Купить спины в BluePay">+</a>
          </div>
          <button class="board-close-btn" id="board-close" title="Закрыть">✕</button>
        </div>
      </div>

      <div class="monopoly-grid" style="grid-template-columns: repeat(9, 1fr);">
        ${SPIN_BOARD_TILES.map((tile, idx) => {
          const pos = positions[idx];
          const color = RARITY_COLORS[tile.rarity] || '#8a9ba8';
          const isActive = idx === activePos;
          const isTall = idx === 8 || idx === 17;
          return `
            <div class="tile ${isTall ? 'tile-tall' : ''} ${isActive ? 'active-step' : ''}"
                 data-tile-idx="${idx}"
                 style="grid-row:${pos.row}; grid-column:${pos.col};">
              <div class="tile-rarity-bar" style="background:${color}"></div>
              <div class="tile-icon">${tile.icon}</div>
              <div class="tile-label">${tile.name}</div>
              <div class="tile-num">${tile.num}</div>
            </div>
          `;
        }).join('')}

        <div class="board-center" style="grid-column: 2 / 9; grid-row: 2 / 3;">
          <div class="dice-cube" id="dice-cube">${lastDiceValue}</div>
        </div>
      </div>

      <div class="board-bottom">
        <div style="width:110px"></div>
        <div class="board-disclaimer">
          Пожалуйста, обратите внимание: Это приложение — симулятор, который имитирует процесс открытия кейсов и другие игровые механики. Приложение предназначено исключительно только для развлечения!
        </div>
        <button class="roll-dice-btn" id="btn-roll-dice" ${isRolling ? 'disabled' : ''}>
          <span>БРОСИТЬ КУБИК</span>
          <span>🎲</span>
        </button>
      </div>
    </div>
  `;
}

function rollMonopolyDice() {
  if (isRolling) return;

  if ((gameState.spins || 0) < 1) {
    showToast('Нет спинов! Нажми + сверху и купи в BluePay');
    return;
  }

  gameState.spins -= 1;
  saveGameData();

  const spinsEl = document.getElementById('board-spins-val');
  if (spinsEl) spinsEl.textContent = gameState.spins;

  isRolling = true;
  const rollBtn = document.getElementById('btn-roll-dice');
  if (rollBtn) rollBtn.disabled = true;

  const diceEl = document.getElementById('dice-cube');
  if (diceEl) {
    diceEl.classList.add('rolling');
    diceEl.textContent = '?';
  }

  const steps = Math.floor(Math.random() * 6) + 1;

  setTimeout(() => {
    if (diceEl) {
      diceEl.classList.remove('rolling');
      diceEl.textContent = steps;
      lastDiceValue = steps;
    }

    let currentStep = 0;

    const stepTimer = setInterval(() => {
      currentStep++;
      gameState.boardPos = (gameState.boardPos + 1) % SPIN_BOARD_TILES.length;

      document.querySelectorAll('.tile').forEach((el) => {
        el.classList.toggle('active-step', Number(el.dataset.tileIdx) === gameState.boardPos);
      });

      playStepBeep(420 + currentStep * 45);

      if (currentStep >= steps) {
        clearInterval(stepTimer);

        const wonTile = SPIN_BOARD_TILES[gameState.boardPos];
        const savedItem = createInventoryItem(wonTile);
        gameState.inventory.unshift(savedItem);

        gameState.xp += 30;
        if (gameState.xp >= gameState.maxXp) {
          gameState.level += 1;
          gameState.xp -= gameState.maxXp;
          gameState.maxXp = Math.round(gameState.maxXp * 1.2);
        }

        saveGameData();
        const invBadge = document.getElementById('inv-count');
        if (invBadge) invBadge.textContent = gameState.inventory.length;

        setTimeout(() => {
          isRolling = false;
          if (rollBtn) rollBtn.disabled = false;
          openInspectModal(savedItem, true);
        }, 350);
      }
    }, 240);
  }, 550);
}

// ---------- Магазин Кейсов и Боксов (вместо магазина валюты) ----------
function renderCasesShop() {
  const filtered = CASES_CATALOG.filter((c) => shopFilter === 'all' || c.type === shopFilter);

  return `
    <div class="sub-screen" style="overflow-y:auto;">
      <div class="so2-shop-wrap">
        <div class="so2-shop-header">
          <div style="display:flex;align-items:center;gap:10px;">
            <button class="btn-small" id="shop-back">‹ В меню</button>
            <div class="so2-shop-title">Магазин кейсов и боксов</div>
          </div>

          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="so2-shop-tabs">
              <button class="so2-shop-tab ${shopFilter === 'all' ? 'active' : ''}" data-shop-filter="all">Все</button>
              <button class="so2-shop-tab ${shopFilter === 'case' ? 'active' : ''}" data-shop-filter="case">Кейсы</button>
              <button class="so2-shop-tab ${shopFilter === 'box' ? 'active' : ''}" data-shop-filter="box">Боксы</button>
            </div>
            <div class="currency-pill">
              <span class="gold-icon">🪙</span>
              <span>${formatNum(gameState.gold)} G</span>
              <a class="add-gold-btn" href="${BLUEPAY_URL}" title="Пополнить в BluePay">+</a>
            </div>
          </div>
        </div>

        <div class="so2-cases-grid">
          ${filtered
            .map(
              (c) => `
            <div class="so2-case-card" data-open-case="${c.id}">
              <div class="so2-case-art" style="background:${c.bg}">
                <span>${c.icon}</span>
                <span class="so2-case-badge">${c.type === 'case' ? 'CASE' : 'BOX'}</span>
              </div>
              <div class="so2-case-name">${c.name}</div>
              <button class="so2-case-buy-btn">Открыть • ${c.price} G</button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

function openCaseModal(caseObj) {
  const old = document.getElementById('so2-case-modal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'so2-case-modal';
  modal.className = 'so2-modal-backdrop';
  modal.innerHTML = `
    <div class="so2-modal-box">
      <button class="so2-modal-close" id="so2-close-case">✕</button>
      <div style="font-size:17px;font-weight:800;">${caseObj.name}</div>
      <div style="font-size:12px;color:#94a3b8;margin-top:2px;">Нажми открыть, чтобы испытать удачу</div>

      <div class="so2-roller-window">
        <div class="so2-roller-pointer"></div>
        <div class="so2-roller-track" id="so2-roller-track"></div>
      </div>

      <button class="so2-case-buy-btn" id="so2-spin-case-btn" style="padding:11px;font-size:14px;">
        ОТКРЫТЬ ЗА ${caseObj.price} G
      </button>

      <div style="font-size:11px;color:#94a3b8;margin-top:12px;text-transform:uppercase;font-weight:700;">Возможный дроп:</div>
      <div class="so2-contents-list">
        ${caseObj.items
          .map(
            (it) => `
          <div class="so2-content-mini" style="border-left-color:${RARITY_COLORS[it.rarity] || '#8a9ba8'}">
            <div style="font-weight:700;color:#fff;">${it.icon} ${it.name}</div>
            <div style="color:#ffd166;font-size:10px;">~${it.price} G</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const track = modal.querySelector('#so2-roller-track');
  const fillTrack = (winItem) => {
    const list = [];
    for (let i = 0; i < 38; i++) {
      list.push(i === 32 && winItem ? winItem : rollCaseDrop(caseObj.items));
    }
    track.innerHTML = list
      .map(
        (it) => `
      <div class="so2-roller-item" style="border-bottom-color:${RARITY_COLORS[it.rarity] || '#8a9ba8'}">
        <div class="so2-roller-item-icon">${it.icon}</div>
        <div class="so2-roller-item-name">${it.name}</div>
      </div>
    `
      )
      .join('');
  };
  fillTrack(null);

  let spinning = false;
  modal.querySelector('#so2-close-case').onclick = () => {
    if (!spinning) modal.remove();
  };

  modal.querySelector('#so2-spin-case-btn').onclick = () => {
    if (spinning) return;
    if ((gameState.gold || 0) < caseObj.price) {
      showToast('Недостаточно Gold! Пополни баланс в BluePay (+)');
      return;
    }

    spinning = true;
    gameState.gold -= caseObj.price;
    saveGameData();
    render();

    const won = rollCaseDrop(caseObj.items);
    fillTrack(won);

    track.style.transition = 'none';
    track.style.transform = 'translateX(0px)';
    void track.offsetWidth;

    const offset = 32 * 120 + 56 + (Math.random() * 36 - 18);
    track.style.transition = 'transform 3.5s cubic-bezier(0.12, 0.85, 0.22, 1)';
    track.style.transform = `translateX(-${offset}px)`;

    setTimeout(() => {
      spinning = false;
      const savedItem = createInventoryItem(won);
      gameState.inventory.unshift(savedItem);
      saveGameData();

      const invBadge = document.getElementById('inv-count');
      if (invBadge) invBadge.textContent = gameState.inventory.length;

      modal.remove();
      openInspectModal(savedItem, true);
    }, 3700);
  };
}

// ---------- 3D-Осмотр скина ----------
function openInspectModal(item, isJustDropped = false) {
  const old = document.getElementById('so2-inspect-modal');
  if (old) old.remove();

  if (typeof item.float !== 'number') {
    item.float = +(Math.random() * 0.65).toFixed(4);
    saveGameData();
  }
  if (typeof item.pattern !== 'number') {
    item.pattern = Math.floor(Math.random() * 999) + 1;
    saveGameData();
  }

  const rColor = RARITY_COLORS[item.rarity] || '#8a9ba8';
  const sellPrice = Math.max(1, Math.round((item.price || 20) * 0.85));

  const modal = document.createElement('div');
  modal.id = 'so2-inspect-modal';
  modal.className = 'so2-modal-backdrop';
  modal.innerHTML = `
    <div class="so2-modal-box" style="max-width:450px;">
      <button class="so2-modal-close" id="so2-close-inspect">✕</button>
      <div style="font-size:11px;font-weight:800;color:${rColor};text-transform:uppercase;">
        ${isJustDropped ? '🎉 ВЫПАЛ НОВЫЙ ПРЕДМЕТ • ' : '🔍 ОСМОТР ПРЕДМЕТА • '}${(item.rarity || 'rare').toUpperCase()}
      </div>
      <div style="font-size:18px;font-weight:800;margin-top:2px;">${item.name}</div>

      <div class="so2-inspect-stage" id="so2-inspect-stage">
        <div class="so2-inspect-card-3d" id="so2-inspect-card" style="border-color:${rColor}">
          <div class="so2-inspect-glare"></div>
          <div class="so2-inspect-weapon-emoji">${item.icon || '🔫'}</div>
          <div style="font-size:11px;font-weight:700;color:#e2e8f0;margin-top:6px;transform:translateZ(18px);">
            Потяни пальцем для 3D-осмотра
          </div>
        </div>
      </div>

      <div class="so2-inspect-stats">
        <div class="so2-stat-pill">
          <div class="so2-stat-label">Float (Износ)</div>
          <div class="so2-stat-val">${item.float}</div>
        </div>
        <div class="so2-stat-pill">
          <div class="so2-stat-label">Pattern</div>
          <div class="so2-stat-val">#${item.pattern}</div>
        </div>
        <div class="so2-stat-pill">
          <div class="so2-stat-label">Рынок</div>
          <div class="so2-stat-val" style="color:#ffd166;">${item.price || 20} G</div>
        </div>
      </div>

      <div class="so2-inspect-actions">
        <button class="so2-btn-sell" id="so2-sell-skin-btn">Продать за ${sellPrice} G</button>
        <button class="so2-btn-keep" id="so2-keep-skin-btn">В инвентарь</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const stage = modal.querySelector('#so2-inspect-stage');
  const card = modal.querySelector('#so2-inspect-card');
  let rotX = 8;
  let rotY = -12;
  let dragging = false;
  let startX = 0;
  let startY = 0;

  const updateTransform = () => {
    card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  };
  updateTransform();

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = e.clientX;
    startY = e.clientY;
    rotY = Math.max(-45, Math.min(45, rotY + dx * 0.45));
    rotX = Math.max(-35, Math.min(35, rotX - dy * 0.45));
    updateTransform();
  });
  stage.addEventListener('pointerup', () => {
    dragging = false;
  });

  modal.querySelector('#so2-close-inspect').onclick = () => modal.remove();
  modal.querySelector('#so2-keep-skin-btn').onclick = () => modal.remove();

  modal.querySelector('#so2-sell-skin-btn').onclick = () => {
    const idx = gameState.inventory.findIndex((x) => x.uid === item.uid);
    if (idx !== -1) {
      gameState.inventory.splice(idx, 1);
    }
    gameState.gold += sellPrice;
    saveGameData();

    const invBadge = document.getElementById('inv-count');
    if (invBadge) invBadge.textContent = gameState.inventory.length;

    modal.remove();
    showToast(`Продано за +${sellPrice} G`);
    render();
  };
}

// ---------- Инвентарь ----------
function renderInventory() {
  return `
    <div class="sub-screen" style="overflow-y:auto;">
      <div class="sub-header" style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <button class="btn-small" id="inv-back">‹ В меню</button>
          <div class="sub-title">Инвентарь (${gameState.inventory.length})</div>
        </div>
        <div class="currency-pill">
          <span class="gold-icon">🪙</span>
          <span>${formatNum(gameState.gold)} G</span>
        </div>
      </div>

      ${
        gameState.inventory.length === 0
          ? `<div style="text-align:center;color:#8a9ba8;padding:40px 16px;">
               Инвентарь пуст. Открой кейсы в магазине или покрути Paranoia Spin!
             </div>`
          : `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:10px;padding:0 16px 24px;">
              ${gameState.inventory
                .map((item, idx) => {
                  const color = RARITY_COLORS[item.rarity] || '#8a9ba8';
                  const sellPrice = Math.max(1, Math.round((item.price || 20) * 0.85));
                  return `
                    <div class="inv-item-card" data-inspect-idx="${idx}"
                         style="background:#161f2c;border:1px solid rgba(255,255,255,0.08);border-bottom:3px solid ${color};border-radius:8px;padding:10px;display:flex;flex-direction:column;align-items:center;text-align:center;cursor:pointer;">
                      <div style="font-size:32px;margin:4px 0;">${item.icon || '🔫'}</div>
                      <div style="font-size:12px;font-weight:700;color:#fff;line-height:1.25;">${item.name}</div>
                      <div style="font-size:10px;color:${color};font-weight:800;margin-top:3px;">${(item.rarity || 'rare').toUpperCase()}</div>
                      <div style="display:flex;gap:6px;width:100%;margin-top:8px;">
                        <button class="btn-small" data-inspect-idx="${idx}" style="flex:1;font-size:10px;padding:5px;">🔍 Осмотр</button>
                        <button class="btn-small" data-sell-idx="${idx}" style="flex:1;font-size:10px;padding:5px;background:#c0392b;color:#fff;">+${sellPrice} G</button>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>`
      }
    </div>
  `;
}

// ---------- Общий рендер и привязка событий ----------
function render() {
  if (!$main) return;

  const invBadge = document.getElementById('inv-count');
  if (invBadge) invBadge.textContent = gameState.inventory.length;

  if (currentTab === 'home') {
    $main.innerHTML = renderLobby();
  } else if (currentTab === 'pass') {
    $main.innerHTML = renderParanoiaPass();
    const scrollEl = document.getElementById('bp-scroll');
    if (scrollEl && gameState.battlePassLevel > 2) {
      const targetCol = scrollEl.querySelector(`[data-bp-col="${Math.min(45, gameState.battlePassLevel)}"]`);
      if (targetCol) {
        scrollEl.scrollLeft = Math.max(0, targetCol.offsetLeft - 120);
      }
    }
  } else if (currentTab === 'spin') {
    $main.innerHTML = renderSpinBoard();
  } else if (currentTab === 'shop' || currentTab === 'cases' || currentTab === 'currency') {
    $main.innerHTML = renderCasesShop();
  } else if (currentTab === 'inventory') {
    $main.innerHTML = renderInventory();
  } else {
    $main.innerHTML = renderLobby();
  }

  bindEvents();
}

function bindEvents() {
  const btnPass = document.getElementById('btn-paranoia-pass');
  if (btnPass) btnPass.onclick = () => { currentTab = 'pass'; render(); };

  const btnSpin = document.getElementById('btn-paranoia-spin');
  if (btnSpin) btnSpin.onclick = () => { currentTab = 'spin'; render(); };

  const bpClose = document.getElementById('bp-close');
  if (bpClose) bpClose.onclick = () => { currentTab = 'home'; render(); };

  const boardClose = document.getElementById('board-close');
  if (boardClose) boardClose.onclick = () => { currentTab = 'home'; render(); };

  const rollBtn = document.getElementById('btn-roll-dice');
  if (rollBtn) rollBtn.onclick = rollMonopolyDice;

  const shopBack = document.getElementById('shop-back');
  if (shopBack) shopBack.onclick = () => { currentTab = 'home'; render(); };

  const invBack = document.getElementById('inv-back');
  if (invBack) invBack.onclick = () => { currentTab = 'home'; render(); };

  // Фильтры в магазине кейсов
  document.querySelectorAll('[data-shop-filter]').forEach((btn) => {
    btn.onclick = () => {
      shopFilter = btn.dataset.shopFilter;
      render();
    };
  });

  // Открытие модалки кейса
  document.querySelectorAll('[data-open-case]').forEach((card) => {
    card.onclick = () => {
      const found = CASES_CATALOG.find((x) => x.id === card.dataset.openCase);
      if (found) openCaseModal(found);
    };
  });

  // 3D-осмотр скина в инвентаре
  document.querySelectorAll('[data-inspect-idx]').forEach((el) => {
    el.onclick = (e) => {
      if (e.target.closest('[data-sell-idx]')) return;
      const idx = Number(el.dataset.inspectIdx);
      const item = gameState.inventory[idx];
      if (item) openInspectModal(item, false);
    };
  });

  // Быстрая продажа из инвентаря
  document.querySelectorAll('[data-sell-idx]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.sellIdx);
      const item = gameState.inventory[idx];
      if (!item) return;
      const sellPrice = Math.max(1, Math.round((item.price || 20) * 0.85));
      gameState.inventory.splice(idx, 1);
      gameState.gold += sellPrice;
      saveGameData();
      showToast(`Продано за +${sellPrice} G`);
      render();
    };
  });
}

// Навигация по боковому меню слева
document.querySelectorAll('[data-tab]').forEach((navBtn) => {
  navBtn.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach((b) => b.classList.remove('active'));
    navBtn.classList.add('active');
    const tab = navBtn.dataset.tab;
    currentTab = tab === 'currency' || tab === 'market' ? 'shop' : tab;
    render();
  });
});

render();
