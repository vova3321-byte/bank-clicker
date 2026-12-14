let coins = parseInt(localStorage.getItem('coins')) || 0;
let clicks = parseInt(localStorage.getItem('clicks')) || 0;
let workLevel = parseInt(localStorage.getItem('workLevel')) || 0;
let clickLevel = parseInt(localStorage.getItem('clickLevel')) || 0;

console.log('Загружено: coins=', coins, 'workLevel=', workLevel);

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
const OFFLINE_RATE = 0.5;
const OFFLINE_MAX_TIME = 15 * 60 * 60 * 1000;

function getWorkPrice() { return WORK_BASE * Math.pow(2, workLevel); }
function getClickPrice() { return CLICK_BASE * Math.pow(2, clickLevel); }
function getClickPower() { return 1 + clickLevel; }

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

function checkOfflineEarnings() {
    const lastExit = parseInt(localStorage.getItem('lastExit')) || 0;
    console.log('Проверка офлайна: lastExit=', lastExit, 'workLevel=', workLevel);
    if (lastExit > 0 && workLevel > 0) {
        const now = Date.now();
        const elapsed = now - lastExit;
        console.log('Прошло времени (мс):', elapsed);
        if (elapsed > 0) {
            const cappedElapsed = Math.min(elapsed, OFFLINE_MAX_TIME);
            const earned = Math.floor((cappedElapsed / 1000) * workLevel * OFFLINE_RATE);
            console.log('Заработано:', earned);
            if (earned > 0) {
                coins += earned;
                localStorage.setItem('coins', coins);
                alert(`Пока тебя не было, ты заработал ${earned} монет!`);
            }
        }
    }
    localStorage.setItem('lastExit', Date.now());
    console.log('Сохранено new lastExit=', Date.now());
}

checkOfflineEarnings();
updateUI();

window.addEventListener('beforeunload', () => {
    localStorage.setItem('lastExit', Date.now());
    console.log('beforeunload: сохранено lastExit');
});

setInterval(() => {
    localStorage.setItem('lastExit', Date.now());
}, 10000);

btn.addEventListener('click', () => {
    coins += getClickPower();
    clicks++;
    localStorage.setItem('coins', coins);
    localStorage.setItem('clicks', clicks);
    updateUI();
});

openShopBtn.addEventListener('click', () => shopModal.classList.remove('hidden'));
closeShopBtn.addEventListener('click', () => shopModal.classList.add('hidden'));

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

setInterval(() => {
    if (workLevel > 0) {
        coins += workLevel;
        localStorage.setItem('coins', coins);
        updateUI();
    }
}, 1000);
