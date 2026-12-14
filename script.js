let coins = parseInt(localStorage.getItem('coins')) || 0;
let clicks = parseInt(localStorage.getItem('clicks')) || 0;

const coinsEl = document.getElementById('coins');
const clicksEl = document.getElementById('clicks');
const btn = document.getElementById('clickBtn');

function updateUI() {
    coinsEl.textContent = coins;
    clicksEl.textContent = clicks;
}

btn.addEventListener('click', () => {
    coins++;
    clicks++;
    localStorage.setItem('coins', coins);
    localStorage.setItem('clicks', clicks);
    updateUI();
});

updateUI();
