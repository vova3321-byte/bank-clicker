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

btn.addEventListener('click', () => {
    coins += getClickPower();
    clicks++;
    localStorage.setItem('coins', coins);
    localStorage.setItem('clicks', clicks);
    updateUI();
});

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

setInterval(() => {
    if (workLevel > 0) {
        coins += workLevel;
        localStorage.setItem('coins', coins);
        updateUI();
    }
}, 1000);

updateUI();
