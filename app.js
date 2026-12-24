// Case Simulator — Главное меню + синхронизация с BluePay
const BLUEPAY_SYNC_KEY = 'bluepay_game_sync_v1';
const BLUEPAY_URL = 'https://nerf5267-hub.github.io/Dontsber/';
const GAME_SAVE_KEY = 'case_sim_profile_v1';

function loadGameData() {
  let profile = {
    id: '127719040',
    nickname: 'Sigma***',
    level: 1,
    xp: 0,
    maxXp: 100,
    gold: 0,
    silver: 0,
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
      if (typeof bankData.gold === 'number') {
        profile.gold = bankData.gold;
      }
      if (typeof bankData.battlePassLevel === 'number') {
        profile.battlePassLevel = bankData.battlePassLevel;
      }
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
const $main = document.getElementById('main-area');
const $toast = document.getElementById('toast');

function showToast(text) {
  $toast.textContent = text;
  $toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => $toast.classList.remove('show'), 2200);
}

window.addEventListener('storage', (e) => {
  if (e.key === BLUEPAY_SYNC_KEY) {
    gameState = loadGameData();
    render();
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    gameState = loadGameData();
    render();
  }
});

function formatNum(n) {
  return Math.round(n).toLocaleString('ru-RU');
}

const CAT_SVG = "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231b2631'/%3E%3Ccircle cx='50' cy='58' r='28' fill='%23111'/%3E%3Cpolygon points='26,42 32,18 46,35' fill='%23111'/%3E%3Cpolygon points='74,42 68,18 54,35' fill='%23111'/%3E%3Ccircle cx='50' cy='55' r='18' fill='%23f5cba7'/%3E%3Ccircle cx='43' cy='52' r='3' fill='%23111'/%3E%3Ccircle cx='57' cy='52' r='3' fill='%23111'/%3E%3Cpath d='M45 61 Q50 66 55 61' stroke='%23111' stroke-width='2.5' fill='none'/%3E%3Cpath d='M50 84 C36 74 36 66 44 66 C48 66 50 70 50 70 C50 70 52 66 56 66 C64 66 64 74 50 84 Z' fill='%23e74c3c'/%3E%3C/svg%3E";

function renderLobby() {
  const bpLvl = gameState.battlePassLevel || 0;

  return `
    <!-- Левая колонка -->
    <section class="left-col">
      <div class="profile-header">
        <div class="avatar-frame">
          <img src="./avatar.png" alt="Avatar" onerror="this.onerror=null;this.src='${CAT_SVG}';" />
        </div>
        <div class="profile-info">
          <div class="player-id">ID ${gameState.id}</div>
          <div class="player-name">${gameState.nickname}</div>
        </div>
      </div>

      <!-- Обнулённый уровень -->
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

      <!-- Обнулённое звание (Соревновательный) -->
      <div class="rank-card">
        <div class="rank-emblem">?</div>
        <div class="rank-text">
          <div class="rank-title">ЗВАНИЕ ОТСУТСТВУЕТ</div>
          <div class="rank-mmr"><span>0</span> | 1000</div>
        </div>
      </div>

      <!-- Обнулённое звание (Напарники) -->
      <div class="rank-card">
        <div class="rank-emblem">?</div>
        <div class="rank-text">
          <div class="rank-title">ЗВАНИЕ ОТСУТСТВУЕТ</div>
          <div class="rank-mmr"><span>0</span> | 1000</div>
        </div>
      </div>

      <!-- Нижние баннеры -->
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

    <!-- Правая колонка -->
    <section class="right-col">
      <div class="top-currency-bar">
        <div class="currency-pill">
          <span class="gold-icon">🪙</span>
          <span>${formatNum(gameState.gold)} G</span>
          <a class="add-gold-btn" href="${BLUEPAY_URL}" title="Пополнить через BluePay">+</a>
        </div>
      </div>

      <div class="events-grid">
        <div class="event-card spin-card" id="btn-paranoia-spin">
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
            <div class="event-footer-title" style="margin-top:4px">PARANOIA PASS</div>
          </div>
        </div>
      </div>

      <div class="disclaimer-text">
        Пожалуйста, обратите внимание: Это приложение — симулятор, который имитирует процесс открытия кейсов и другие игровые механики. Приложение предназначено исключительно только для развлечения!
      </div>
    </section>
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

    document.getElementById('btn-paranoia-spin').onclick = () => showToast('Скоро подключим рулетку PARANOIA SPIN!');
    document.getElementById('btn-paranoia-pass').onclick = () => showToast(`Твой уровень Battle Pass: ${gameState.battlePassLevel}`);
    document.getElementById('btn-starter-pass').onclick = () => showToast('Раздел Starter Pass в разработке');
    document.getElementById('btn-osiris-event').onclick = () => showToast('Раздел Osiris Event в разработке');
  } else {
    const names = {
      inventory: 'Инвентарь скинов',
      coins: 'Магазин валюты',
      shop: 'Магазин кейсов и боксов',
      clans: 'Задания и кланы',
      settings: 'Настройки игры',
    };
    $main.innerHTML = renderPlaceholder(names[currentTab] || 'Раздел');
    document.getElementById('back-to-lobby').onclick = () => {
      currentTab = 'home';
      render();
    };
  }
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.onclick = () => {
    currentTab = btn.dataset.tab;
    render();
  };
});

render();
