// Case Simulator v6 — Кейсы, Рулетка за 1 спин, Инвентарь + переход в ../Dontsber/
const BLUEPAY_SYNC_KEY = 'bluepay_game_sync_v1';
const BLUEPAY_URL = '../Dontsber/';
const GAME_SAVE_KEY = 'case_sim_profile_v1';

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
    inventory: [],
  };

  try {
    const saved = localStorage.getItem(GAME_SAVE_KEY);
    if (saved) {
      profile = { ...profile, ...JSON.parse(saved) };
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
let activeCaseId = null;
let isSpinning = false;

const $main = document.getElementById('main-area');
const $toast = document.getElementById('toast');

function showToast(text) {
  $toast.textContent = text;
  $toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => $toast.classList.remove('show'), 2200);
}

window.addEventListener('storage', (e) => {
  if (e.key === BLUEPAY_SYNC_KEY && !isSpinning) {
    gameState = loadGameData();
    render();
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !isSpinning) {
    gameState = loadGameData();
    render();
  }
});

function formatNum(n) {
  return Math.round(n).toLocaleString('ru-RU');
}

function playTick() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  } catch {}
}

function rollDrop(itemsPool) {
  const weighted = itemsPool.map((item) => ({
    item,
    weight: RARITIES[item.rarity]?.chance || 10,
  }));
  const totalWeight = weighted.reduce((sum, w) => sum + w.weight, 0);
  let r = Math.random() * totalWeight;
  for (const w of weighted) {
    if (r < w.weight) return w.item;
    r -= w.weight;
  }
  return itemsPool[0];
}

function renderLobby() {
  const bpLvl = gameState.battlePassLevel || 0;
  const spinsCount = gameState.spins || 0;

  return `
    <section class="left-col">
      <div class="profile-header">
        <div class="avatar-frame" id="avatar-box">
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
          <span>🎡 ${spinsCount}</span>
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
          <div>
            <div class="paranoia-logo">PARANOIA</div>
            <div class="paranoia-sub">HALLOWEEN 2026</div>
            <div class="pass-status-row">
              <div class="free-pass-label">${bpLvl > 0 ? 'GOLD<br>PASS' : 'FREE<br>PASS'}</div>
              <div class="pass-lvl-badge">${bpLvl}</div>
              <div class="pass-stars">★ 0 | 10</div>
            </div>
          </div>

          <div>
            <div class="rewards-label">Следующая награда:</div>
            <div class="rewards-row">
              <div class="reward-slot ${bpLvl >= 1 ? 'unlocked' : ''}">
                ${bpLvl < 1 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">1 ур.</div>
                <div class="reward-icon">🪙</div>
              </div>
              <div class="reward-slot ${bpLvl >= 2 ? 'unlocked' : ''}">
                ${bpLvl < 2 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">2 ур.</div>
                <div class="reward-icon">🔫</div>
              </div>
              <div class="reward-slot gold-tier ${bpLvl >= 3 ? 'unlocked' : ''}">
                ${bpLvl < 3 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">3 ур.</div>
                <div class="reward-icon">🎭</div>
              </div>
              <div class="reward-slot gold-tier ${bpLvl >= 5 ? 'unlocked' : ''}">
                ${bpLvl < 5 ? '<span class="lock-tag">🔒</span>' : ''}
                <div class="reward-lvl">5 ур.</div>
                <div class="reward-icon">📦</div>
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

function renderShop() {
  return `
    <div class="sub-screen">
      <div class="sub-header">
        <button class="btn-small" id="shop-back">‹ В меню</button>
        <div class="sub-title">Магазин кейсов</div>
        <div class="currency-pill">
          <span class="gold-icon">🪙</span>
          <span>${formatNum(gameState.gold)} G</span>
          <a class="add-gold-btn" href="${BLUEPAY_URL}">+</a>
        </div>
      </div>

      <div class="cases-grid">
        ${CASES_DATA.map((c) => `
          <div class="case-box" data-case="${c.id}" style="border-top: 3px solid ${c.color}">
            <div class="case-icon">${c.icon}</div>
            <div class="case-name">${c.name}</div>
            <div class="case-price">${c.price} G</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderRoulette(mode, caseObj) {
  const isSpinMode = mode === 'spin';
  const title = isSpinMode ? 'PARANOIA SPIN (1 СПИН)' : caseObj.name;
  const pool = isSpinMode ? PARANOIA_SPIN_ITEMS : caseObj.items;
  const costText = isSpinMode
    ? `Крутить за 1 спин (у тебя: ${gameState.spins || 0})`
    : `Открыть за ${caseObj.price} G`;

  return `
    <div class="sub-screen">
      <div class="sub-header">
        <button class="btn-small" id="roul-back">‹ Назад</button>
        <div class="sub-title">${title}</div>
        <div style="display:flex;gap:6px">
          <div class="currency-pill"><span>🎡 ${gameState.spins || 0}</span><a class="add-gold-btn" href="${BLUEPAY_URL}">+</a></div>
          <div class="currency-pill"><span class="gold-icon">🪙</span><span>${formatNum(gameState.gold)} G</span><a class="add-gold-btn" href="${BLUEPAY_URL}">+</a></div>
        </div>
      </div>

      <div class="roulette-wrap">
        <div class="roulette-viewport">
          <div class="roulette-pointer"></div>
          <div class="roulette-track" id="roul-track">
            ${Array.from({ length: 12 }).map((_, i) => {
              const it = pool[i % pool.length];
              const col = RARITIES[it.rarity]?.color || '#8a9ba8';
              return `
                <div class="spin-item" style="border-bottom-color:${col}">
                  <div class="spin-item-icon">${it.icon}</div>
                  <div class="spin-item-name">${it.name}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="roulette-actions">
          <button class="btn-small btn-orange" style="padding:7px 22px;font-size:12px" id="btn-start-spin">
            ${costText}
          </button>
        </div>

        <div>
          <div style="font-size:9px;color:#8a9ba8;margin-bottom:3px">Возможный дроп:</div>
          <div class="case-contents-strip">
            ${pool.map((it) => {
              const col = RARITIES[it.rarity]?.color || '#8a9ba8';
              return `
                <div class="mini-drop-card" style="border-bottom-color:${col}">
                  <div style="font-size:16px">${it.icon}</div>
                  <div style="font-weight:700;margin-top:2px">${it.name}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function startRoll(mode, caseObj) {
  if (isSpinning) return;
  const isSpinMode = mode === 'spin';

  if (isSpinMode) {
    if ((gameState.spins || 0) < 1) {
      showToast('Нет спинов! Купи их в BluePay (+)');
      return;
    }
    gameState.spins -= 1;
  } else {
    if (gameState.gold < caseObj.price) {
      showToast('Не хватает голды! Пополни в BluePay (+)');
      return;
    }
    gameState.gold -= caseObj.price;
  }

  saveGameData();
  isSpinning = true;

  const pool = isSpinMode ? PARANOIA_SPIN_ITEMS : caseObj.items;
  const winIndex = 34;
  const totalItems = 42;
  const wonItem = rollDrop(pool);

  const track = document.getElementById('roul-track');
  track.style.transition = 'none';
  track.style.transform = 'translateX(0px)';

  const strip = [];
  for (let i = 0; i < totalItems; i++) {
    strip.push(i === winIndex ? wonItem : pool[Math.floor(Math.random() * pool.length)]);
  }

  track.innerHTML = strip.map((it) => {
    const col = RARITIES[it.rarity]?.color || '#8a9ba8';
    return `
      <div class="spin-item" style="border-bottom-color:${col}">
        <div class="spin-item-icon">${it.icon}</div>
        <div class="spin-item-name">${it.name}</div>
      </div>
    `;
  }).join('');

  const itemStep = 88;
  const randomOffset = Math.floor(Math.random() * 44) - 22;
  const targetX = -(winIndex * itemStep + 41 + randomOffset);

  let ticks = 0;
  const tickInterval = setInterval(() => {
    ticks++;
    playTick();
    if (ticks > 22) clearInterval(tickInterval);
  }, 160);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      track.style.transition = 'transform 4s cubic-bezier(0.12, 0.85, 0.22, 1)';
      track.style.transform = `translateX(${targetX}px)`;
    });
  });

  setTimeout(() => {
    clearInterval(tickInterval);
    isSpinning = false;

    if (wonItem.isGold) {
      gameState.gold += wonItem.price;
    } else {
      gameState.inventory.unshift({
        uid: Date.now() + Math.random(),
        name: wonItem.name,
        icon: wonItem.icon,
        rarity: wonItem.rarity,
        price: wonItem.price,
      });
    }

    gameState.xp += 25;
    if (gameState.xp >= gameState.maxXp) {
      gameState.level += 1;
      gameState.xp -= gameState.maxXp;
      gameState.maxXp = Math.round(gameState.maxXp * 1.2);
    }

    saveGameData();
    showWinModal(wonItem);
    render();
  }, 4150);
}

function showWinModal(item) {
  const rar = RARITIES[item.rarity] || { name: 'Common', color: '#8a9ba8' };
  const modal = document.createElement('div');
  modal.className = 'win-modal';
  modal.innerHTML = `
    <div class="win-box" style="border-color:${rar.color}">
      <div style="font-size:10px;color:#8a9ba8;text-transform:uppercase">Выпал предмет!</div>
      <div class="win-icon">${item.icon}</div>
      <div class="win-title">${item.name}</div>
      <div class="win-rarity" style="color:${rar.color}">${rar.name}</div>
      <div class="win-btns">
        ${!item.isGold ? `<button class="btn-small" id="win-sell">Продать за ${item.price} G</button>` : ''}
        <button class="btn-small btn-orange" id="win-keep">Забрать</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const sellBtn = modal.querySelector('#win-sell');
  if (sellBtn) {
    sellBtn.onclick = () => {
      gameState.inventory.shift();
      gameState.gold += item.price;
      saveGameData();
      modal.remove();
      showToast(`Продано за +${item.price} G`);
      render();
    };
  }

  modal.querySelector('#win-keep').onclick = () => {
    modal.remove();
    render();
  };
}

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
        ? `<div class="placeholder-screen" style="flex:1"><p style="color:#8a9ba8;font-size:13px">Инвентарь пуст. Открой кейс в магазине!</p><button class="btn-back-lobby" id="go-shop-btn">В магазин кейсов</button></div>`
        : `<div class="inv-grid">
            ${gameState.inventory.map((it, idx) => {
              const col = RARITIES[it.rarity]?.color || '#8a9ba8';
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
    document.getElementById('btn-paranoia-pass').onclick = () => showToast(`Уровень Battle Pass: ${gameState.battlePassLevel}`);
    document.getElementById('btn-starter-pass').onclick = () => showToast('Раздел Starter Pass скоро добавим');
    document.getElementById('btn-osiris-event').onclick = () => showToast('Раздел Osiris Event скоро добавим');
    return;
  }

  if (currentTab === 'shop') {
    $main.innerHTML = renderShop();
    document.getElementById('shop-back').onclick = () => { currentTab = 'home'; render(); };
    document.querySelectorAll('[data-case]').forEach((el) => {
      el.onclick = () => {
        activeCaseId = el.dataset.case;
        currentTab = 'open_case';
        render();
      };
    });
    return;
  }

  if (currentTab === 'open_case') {
    const caseObj = CASES_DATA.find((c) => c.id === activeCaseId) || CASES_DATA[0];
    $main.innerHTML = renderRoulette('case', caseObj);
    document.getElementById('roul-back').onclick = () => {
      if (isSpinning) return;
      currentTab = 'shop';
      render();
    };
    document.getElementById('btn-start-spin').onclick = () => startRoll('case', caseObj);
    return;
  }

  if (currentTab === 'paranoia_spin') {
    $main.innerHTML = renderRoulette('spin', null);
    document.getElementById('roul-back').onclick = () => {
      if (isSpinning) return;
      currentTab = 'home';
      render();
    };
    document.getElementById('btn-start-spin').onclick = () => startRoll('spin', null);
    return;
  }

  if (currentTab === 'inventory') {
    $main.innerHTML = renderInventory();
    document.getElementById('inv-back').onclick = () => { currentTab = 'home'; render(); };
    const goShop = document.getElementById('go-shop-btn');
    if (goShop) goShop.onclick = () => { currentTab = 'shop'; render(); };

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
    if (isSpinning) return;
    currentTab = btn.dataset.tab;
    render();
  };
});

render();
