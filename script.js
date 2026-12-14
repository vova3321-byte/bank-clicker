let coins = parseInt(localStorage.getItem('coins')) || 0;
let clicks = parseInt(localStorage.getItem('clicks')) || 0;
let workLevel = parseInt(localStorage.getItem('workLevel')) || 0;
let clickLevel = parseInt(localStorage.getItem('clickLevel')) || 0;

const coinsEl = document.getElementById('coins');
const clicksEl = document.getElementById('clicks');
const btn = document.getElementById('clickBtn');
const openShopBtn = document.getElementById('openShop');
const closeShopBtn = document.getElementById('closeShop');
const shopModal = document.getElementById('shopModal');
const buyWork = document.getElementById('buyWork');
const buyClick = document.getElementById('buyClick');
const workPriceEl = document.getElementById('workPrice');
const clickPriceEl = document.getElementById('clickPrice');
const workLevelEl = document.getElementById('workLevel');
const clickLevelEl = document.getElementById('clickLevel');
const workIncomeEl = document.getElementById('workIncome');
const clickPowerEl = document.getElementById('clickPower');

const WORK_BASE = 100;
const CLICK_BASE = 50;
const OFFLINE_RATE = 0.5; // 0.5 монеты в секунду за уровень работы
const OFFLINE_MAX_TIME = 15 * 60 * 60 * 1000; // 15 часов

function getWorkPrice() {
    return WORK_BASE * Math.pow(2, workLevel);
}

function getClickPrice() {
    return CLICK_BASE * Math.pow(2, clickLevel);
}

function getClickPower() {
    return 1 + clickLevel;
}

function updateUI() {
    coinsEl.textContent = coins;
    clicksEl.textContent = clicks;
    workPriceEl.textContent = getWorkPrice();
    clickPriceEl.textContent = getClickPrice();
    workLevelEl.textContent = workLevel;
    clickLevelEl.textContent = clickLevel;
    workIncomeEl.textContent = workLevel;
    clickPowerEl.textContent = getClickPower();

    buyWork.disabled = coins < getWorkPrice();
    buyClick.disabled = coins < getClickPrice();
}

// --- ОФЛАЙН-ЗАРАБОТОК ---
// Сначала проверяем офлайн, потом показываем UI
function checkOfflineEarnings() {
    const lastExit = parseInt(localStorage.getItem('lastExit')) || 0;
    if (lastExit > 0 && workLevel > 0) {
        const now = Date.now();
        const elapsed = now - lastExit;
        if (elapsed > 0) {
            const cappedElapsed = Math.min(elapsed, OFFLINE_MAX_TIME);
            const earned = Math.floor((cappedElapsed / 1000) * workLevel * OFFLINE_RATE);
            if (earned > 0) {
                coins += earned;
                localStorage.setItem('coins', coins);
                alert(`Пока тебя не было (${Math.floor(cappedElapsed / 60000)} мин), ты заработал ${earned} монет!`);
            }
        }
    }
    // Сохраняем новое время выхода
    localStorage.setItem('lastExit', Date.now());
}

// Запускаем проверку сразу после загрузки данных
checkOfflineEarnings();
updateUI();

// Сохраняем время выхода при закрытии/уходе
window.addEventListener('beforeunload', () => {
    localStorage.setItem('lastExit', Date.now());
});

// Периодически сохраняем время, чтобы не потерять при аварийном закрытии
setInterval(() => {
    localStorage.setItem('lastExit', Date.now());
}, 10000);

// Клик
btn.addEventListener('click', () => {
    coins += getClickPower();
    clicks++;
    localStorage.setItem('coins', coins);
    localStorage.setItem('clicks', clicks);
    updateUI();
});

// Магазин
openShopBtn.addEventListener('click', () => {
    shopModal.classList.remove('hidden');
});

closeShopBtn.addEventListener('click', () => {
    shopModal.classList.add('hidden');
});

buyWork.addEventListener('click', () => {
    const price = getWorkPrice();
    if (coins >= price) {
        coins -= price;
        workLevel++;
        localStorage.setItem('coins', coins);
        localStorage.setItem('workLevel', workLevel);
        updateUI();
    }
});

buyClick.addEventListener('click', () => {
    const price = getClickPrice();
    if (coins >= price) {
        coins -= price;
        clickLevel++;
        localStorage.setItem('coins', coins);
        localStorage.setItem('clickLevel', clickLevel);
        updateUI();
    }
});

// Онлайн-автокликер
setInterval(() => {
    if (workLevel > 0) {
        coins += workLevel;
        localStorage.setItem('coins', coins);
        updateUI();
    }
}, 1000);
