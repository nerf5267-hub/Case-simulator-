// Case Simulator v11 — Paranoia Spin + Paranoia Pass (45 уровней) + Инвентарь + BluePay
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

// Генерация 45 уровней PARANOIA PASS (Free + Gold дорожки)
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

    // Особые финальные награды на круглых уровнях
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
saveGameData();

let currentTab = 'home';
let isRolling = false;
let lastDiceValue = '🎲';

const $main = document.getElementById('main-area');
const $toast = document.getElementById('toast');

function showToast(text) {
  $toast.textContent = text;
  $toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => $toast.classList.remove('show'), 2200);
}

window.addEventListener('storage', (e) => {
  if (e.key === BLUEPAY_SYNC_KEY && !isRolling) {
    gameState = loadGameData();
    render();
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !isRolling) {
    gameState = loadGameData();
    render();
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

// Подсчёт доступных для сбора наград в Paranoia Pass
function getUnclaimedPassCount() {
  const bpLvl = Math.min(45, gameState.battlePassLevel || 0);
  let count = 0;
  for (let lvl = 1; lvl <= bpLvl; lvl++) {
    if (!gameState.claimedPassRewards.includes(`free_${lvl}`)) count++;
    if (!gameState.claimedPassRewards.includes(`gold_${lvl}`)) count++;
  }
  return count;
}

// ---------- Главное Лобби ----------
function renderLobby() {
  const bpLvl = gameState.battlePassLevel || 0;
  const spinsCount = gameState.spins || 0;
  const unclaimedCount = getUnclaimedPassCount();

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
          <div class="player-id">ID ${gameState.id}</div>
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

        <div class="event-card pass-card" id="btn-paranoia-pass">
          ${unclaimedCount > 0 ? `<div class="spin-badge-count" style="background:#27ae60">Наград: ${unclaimedCount}</div>` : ''}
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
            <div class="rewards-label">Награды пропуска (нажми чтобы открыть):</div>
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

// ---------- Экран PARANOIA PASS (1–45 уровни) ----------
function applySinglePassReward(tier, lvl) {
  const key = `${tier}_${lvl}`;
  if (gameState.claimedPassRewards.includes(key)) return null;

  const bpLvl = Math.min(45, gameState.battlePassLevel || 0);
  if (lvl > bpLvl) return null;

  const levelObj = PARANOIA_PASS_LEVELS.find((x) => x.level === lvl);
  if (!levelObj) return null;

  const reward = tier === 'free' ? levelObj.free : levelObj.gold;
  gameState.claimedPassRewards.push(key);

  if (reward.type === 'gold') {
    gameState.gold += reward.amount;
  } else if (reward.type === 'spins') {
    gameState.spins = (gameState.spins || 0) + reward.amount;
  } else if (reward.type === 'item') {
    gameState.inventory.unshift({
      uid: Date.now() + Math.random(),
      name: reward.name,
      icon: reward.icon,
      rarity: reward.rarity,
      price: reward.price,
    });
  }

  return reward;
}

function renderParanoiaPass() {
  const bpLvl = Math.min(45, gameState.battlePassLevel || 0);
  const unclaimedCount = getUnclaimedPassCount();

  return `
    <div class="bp-screen">
      <div class="board-topbar">
        <div class="bp-header-info">
          <div class="paranoia-logo" style="font-size:14px">PARANOIA PASS</div>
          <div class="bp-lvl-box">
            <span>Уровень: <b style="color:#f5b041">${bpLvl} / 45</b></span>
          </div>
          <a class="bp-buy-lvl-btn" href="${BLUEPAY_URL}">+ КУПИТЬ УРОВНИ В BLUEPAY</a>
          ${unclaimedCount > 0 ? `<button class="bp-claim-all-btn" id="bp-claim-all">ЗАБРАТЬ ВСЁ (${unclaimedCount})</button>` : ''}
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

            const freeKey = `free_${item.level}`;
            const freeClaimed = gameState.claimedPassRewards.includes(freeKey);
            const freeColor = RARITY_COLORS[item.free.rarity] || '#8a9ba8';

            const goldKey = `gold_${item.level}`;
            const goldClaimed = gameState.claimedPassRewards.includes(goldKey);
            const goldColor = RARITY_COLORS[item.gold.rarity] || '#f1c40f';

            return `
              <div class="bp-col ${unlocked ? 'reached' : ''}" data-bp-col="${item.level}">
                <div class="bp-col-lvl">${item.level} УР.</div>

                <!-- FREE REWARD -->
                <div class="bp-reward-card ${!unlocked ? 'locked' : freeClaimed ? 'claimed' : 'claimable'}"
                     style="border-top-color:${freeColor}">
                  <div class="bp-reward-icon">${item.free.icon}</div>
                  <div class="bp-reward-name">${item.free.name}</div>
                  ${
                    freeClaimed
                      ? `<div class="bp-status-badge done">ПОЛУЧЕНО</div>`
                      : unlocked
                        ? `<button class="bp-claim-btn" data-claim-tier="free" data-claim-lvl="${item.level}">ЗАБРАТЬ</button>`
                        : `<div class="bp-status-badge">🔒 ${item.level} ур.</div>`
                  }
                </div>

                <!-- GOLD REWARD -->
                <div class="bp-reward-card ${!unlocked ? 'locked' : goldClaimed ? 'claimed' : 'claimable'}"
                     style="border-top-color:${goldColor}">
                  <div class="bp-reward-icon">${item.gold.icon}</div>
                  <div class="bp-reward-name">${item.gold.name}</div>
                  ${
                    goldClaimed
                      ? `<div class="bp-status-badge done">ПОЛУЧЕНО</div>`
                      : unlocked
                        ? `<button class="bp-claim-btn" data-claim-tier="gold" data-claim-lvl="${item.level}">ЗАБРАТЬ</button>`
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
          Покупай уровни Battle Pass (1, 5, 15 или 45 ур.) в банке BluePay — они автоматически откроются здесь!
        </div>
      </div>
    </div>
  `;
}

// ---------- Игровое поле PARANOIA SPIN (18 клеток по кругу) ----------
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

// Бросок кубика и перескакивание подсветки с клетки на клетку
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

        gameState.inventory.unshift({
          uid: Date.now() + Math.random(),
          name: wonTile.name,
          icon: wonTile.icon,
          rarity: wonTile.rarity,
          price: wonTile.price,
        });

        gameState.xp += 30;
        if (gameState.xp >= gameState.maxXp) {
          gameState.level += 1;
          gameState.xp -= gameState.maxXp;
          gameState.maxXp = Math.round(gameState.maxXp * 1.2);
        }

        saveGameData();
        document.getElementById('inv-count').textContent = gameState.inventory.length;

        setTimeout(() => {
          isRolling = false;
          if (rollBtn) rollBtn.disabled = false;
          showWinModal(wonTile);
        }, 350);
      }
    }, 240);
  }, 550);
}

function showWinModal(item) {
  const color = RARITY_COLORS[item.rarity] || '#8a9ba8';
  const modal = document.createElement('div');
  modal.className = 'win-modal';
  modal.innerHTML = `
    <div class="win-box" style="border-color:${color}">
      <div style="font-size:10px;color:#8a9ba8;text-transform:uppercase">Предмет отправлен в инвентарь!</div>
      <div class="win-icon">${item.icon}</div>
      <div class="win-title">${item.name}</div>
      <div class="win-rarity" style="color:${color}">${item.rarity.toUpperCase()}</div>
      <div class="win-btns">
        <button class="btn-small" id="win-sell">Продать за ${item.price} G</button>
        <button class="btn-small btn-orange" id="win-keep">В инвентарь</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelector('#win-sell').onclick = () => {
    gameState.inventory.shift();
    gameState.gold += item.price;
    saveGameData();
    document.getElementById('inv-count').textContent = gameState.inventory.length;
    modal.remove();
    showToast(`Продано за +${item.price} G`);
  };

  modal.querySelector('#win-keep').onclick = () => {
    modal.remove();
  };
}

// ---------- Инвентарь ----------
function renderInventory() {
  return `
    <div class="sub-screen">
      <div class="sub-header">
        <button class="btn-small" id="inv-back">‹ В меню</button>
        <div class="sub-title">Инвентарь (${gameState.inventory.length})</div>
        <div class="currency-pill">
          <span class="gold-icon">🪙</span>
          <span>${formatNum(gameState.gold)} G</span>
        </div>
      </div>

      ${gameState.inventory.length === 0
        ? `<div class="placeholder-screen" style="flex:1">
             <p style="color:#8a9ba8;font-size:13px">Инвентарь пуст. Брось кубик в PARANOIA SPIN или забери награды из PARANOIA PASS!</p>
             <button class="btn-back-lobby" id="go-spin-btn">Открыть PARANOIA SPIN</button>
           </div>`
        : `<div class="inv-grid">
             ${gameState.inventory.map((it, idx) => {
               const col = RARITY_COLORS[it.rarity] || '#8a9ba8';
               return `
                 <div class="inv-card" style="border-bottom-color:${col}">
                   <div style="font-size:26px">${it.icon}</div>
                   <div style="font-size:8.5px;font-weight:700;line-height:1.1">${it.name}</div>
                   <button class="inv-sell-btn" data-sell="${idx}">Продать ${it.price} G</button>
                 </div>
               `;
             }).join('')}
           </div>`
      }
    </div>
  `;
}

function renderPlaceholder(title) {
  return `
    <div class="placeholder-screen">
      <h2>${title}</h2>
      <p style="color:#8a9ba8;font-size:13px">Этот раздел подключим следующим шагом!</p>
      <button class="btn-back-lobby" id="back-to-lobby">Вернуться в меню</button>
    </div>
  `;
}

// ---------- Главный рендер ----------
function render() {
  document.getElementById('inv-count').textContent = gameState.inventory.length;

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === currentTab);
  });

  if (currentTab === 'home') {
    $main.innerHTML = renderLobby();

    document.getElementById('btn-paranoia-spin').onclick = () => {
      currentTab = 'paranoia_spin';
      render();
    };
    document.getElementById('btn-paranoia-pass').onclick = () => {
      currentTab = 'paranoia_pass';
      render();
    };
    document.getElementById('btn-starter-pass').onclick = () => showToast('Раздел Starter Pass скоро добавим');
    document.getElementById('btn-osiris-event').onclick = () => showToast('Раздел Osiris Event скоро добавим');
    return;
  }

  if (currentTab === 'paranoia_pass') {
    const prevScroll = document.getElementById('bp-scroll')?.scrollLeft || 0;
    $main.innerHTML = renderParanoiaPass();

    const scrollEl = document.getElementById('bp-scroll');
    if (scrollEl && prevScroll > 0) {
      scrollEl.scrollLeft = prevScroll;
    }

    document.getElementById('bp-close').onclick = () => {
      currentTab = 'home';
      render();
    };

    const claimAllBtn = document.getElementById('bp-claim-all');
    if (claimAllBtn) {
      claimAllBtn.onclick = () => {
        const bpLvl = Math.min(45, gameState.battlePassLevel || 0);
        let claimedTotal = 0;
        for (let lvl = 1; lvl <= bpLvl; lvl++) {
          if (applySinglePassReward('free', lvl)) claimedTotal++;
          if (applySinglePassReward('gold', lvl)) claimedTotal++;
        }
        if (claimedTotal > 0) {
          saveGameData();
          playStepBeep(760);
          showToast(`Получено наград: ${claimedTotal}!`);
          render();
        }
      };
    }

    document.querySelectorAll('[data-claim-lvl]').forEach((btn) => {
      btn.onclick = () => {
        const tier = btn.dataset.claimTier;
        const lvl = Number(btn.dataset.claimLvl);
        const reward = applySinglePassReward(tier, lvl);
        if (reward) {
          saveGameData();
          playStepBeep(680);
          showToast(`Получено: ${reward.name}`);
          render();
        }
      };
    });
    return;
  }

  if (currentTab === 'paranoia_spin') {
    $main.innerHTML = renderSpinBoard();

    document.getElementById('board-close').onclick = () => {
      if (isRolling) return;
      currentTab = 'home';
      render();
    };

    document.getElementById('board-contracts-tab').onclick = () => {
      showToast('Контракты скоро подключим!');
    };

    document.getElementById('btn-roll-dice').onclick = () => rollMonopolyDice();
    return;
  }

  if (currentTab === 'inventory') {
    $main.innerHTML = renderInventory();
    document.getElementById('inv-back').onclick = () => {
      currentTab = 'home';
      render();
    };
    const goSpin = document.getElementById('go-spin-btn');
    if (goSpin) {
      goSpin.onclick = () => {
        currentTab = 'paranoia_spin';
        render();
      };
    }

    document.querySelectorAll('[data-sell]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.sell);
        const item = gameState.inventory[idx];
        if (!item) return;
        gameState.inventory.splice(idx, 1);
        gameState.gold += item.price;
        saveGameData();
        showToast(`Продано за +${item.price} G`);
        render();
      };
    });
    return;
  }

  const names = {
    shop: 'Магазин кейсов',
    coins: 'Магазин валюты',
    clans: 'Задания и кланы',
    settings: 'Настройки игры',
  };
  $main.innerHTML = renderPlaceholder(names[currentTab] || 'Раздел');
  document.getElementById('back-to-lobby').onclick = () => {
    currentTab = 'home';
    render();
  };
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.onclick = () => {
    if (isRolling) return;
    currentTab = btn.dataset.tab;
    render();
  };
});

render();
