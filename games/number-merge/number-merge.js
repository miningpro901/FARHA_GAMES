// ======== متغيرات اللعبة ========
let grid  = [];
let score = 0;
let won   = false; // تحقق من الفوز بـ 2048 مرة واحدة بس

// ======== أعلى نقطة ========
function getBest() { return parseInt(localStorage.getItem('mergeBest') || '0'); }
function saveBest(s) { if (s > getBest()) localStorage.setItem('mergeBest', s); }

// ======== شاشة التحميل ========
window.onload = function () {
    let progress  = 0;
    const percentText  = document.getElementById('percent');
    const circle       = document.getElementById('circle');
    const loadingLayer = document.getElementById('loading-layer');
    const startScreen  = document.getElementById('merge-start-screen');

    document.getElementById('best-score-start').innerText = getBest();

    const loadInterval = setInterval(() => {
        progress += Math.random() * 1.5 + 0.5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadInterval);
            setTimeout(() => {
                loadingLayer.style.opacity = '0';
                setTimeout(() => {
                    loadingLayer.style.display = 'none';
                    startScreen.style.display  = 'flex';
                    setTimeout(() => startScreen.style.opacity = '1', 10);
                }, 600);
            }, 300);
        }
        percentText.innerText = progress.toFixed(1) + "%";
        circle.style.setProperty('--progress', progress);
    }, 100);
};

// ======== أزرار البداية ========
document.getElementById('play-btn-merge').addEventListener('click', function () {
    document.getElementById('merge-start-screen').style.display = 'none';
    document.getElementById('game-container').style.display = 'flex';
    initGame();
});

document.getElementById('retry-btn').addEventListener('click', function () {
    document.getElementById('gameover-screen').style.display = 'none';
    initGame();
});

document.getElementById('continue-btn').addEventListener('click', function () {
    document.getElementById('win-screen').style.display = 'none';
    won = true; // استمر بدون إظهار شاشة الفوز مرة ثانية
});

document.getElementById('new-after-win-btn').addEventListener('click', function () {
    document.getElementById('win-screen').style.display = 'none';
    initGame();
});

// ======== تهيئة اللعبة ========
function initGame() {
    grid  = Array(16).fill(0);
    score = 0;
    won   = false;
    document.getElementById('score').innerText    = 0;
    document.getElementById('best-score').innerText = getBest();
    addRandomTile();
    addRandomTile();
    renderGrid();
}

// ======== إضافة بلاطة عشوائية ========
function addRandomTile() {
    const empty = grid.map((v, i) => v === 0 ? i : null).filter(v => v !== null);
    if (empty.length === 0) return;
    const idx = empty[Math.floor(Math.random() * empty.length)];
    grid[idx]  = Math.random() < 0.9 ? 2 : 4;
    return idx;
}

// ======== رسم الشبكة ========
function renderGrid(newIndices = []) {
    const container = document.getElementById('grid-container');
    container.innerHTML = '';
    grid.forEach((value, i) => {
        const tile = document.createElement('div');
        const cls  = value > 0 ? `tile tile-${Math.min(value, 8192)}` : 'tile';
        tile.className = cls;
        tile.innerText = value > 0 ? value : '';
        if (newIndices.includes(i)) tile.classList.add('pop');
        container.appendChild(tile);
    });
    document.getElementById('score').innerText = score;
    const best = getBest();
    document.getElementById('best-score').innerText = best;
}

// ======== منطق الحركة والدمج ========
function move(direction) {
    let hasChanged = false;
    let newGrid    = [...grid];

    for (let i = 0; i < 4; i++) {
        let row = [];
        for (let j = 0; j < 4; j++) {
            if (direction === 'left')  row.push(newGrid[i * 4 + j]);
            else if (direction === 'right') row.push(newGrid[i * 4 + (3 - j)]);
            else if (direction === 'up')    row.push(newGrid[j * 4 + i]);
            else if (direction === 'down')  row.push(newGrid[(3 - j) * 4 + i]);
        }

        const filtered = row.filter(n => n !== 0);
        for (let j = 0; j < filtered.length - 1; j++) {
            if (filtered[j] === filtered[j + 1]) {
                filtered[j] *= 2;
                score += filtered[j];
                saveBest(score);
                filtered.splice(j + 1, 1);
                hasChanged = true;
            }
        }
        while (filtered.length < 4) filtered.push(0);

        for (let j = 0; j < 4; j++) {
            const val = filtered[j];
            let index;
            if (direction === 'left')  index = i * 4 + j;
            else if (direction === 'right') index = i * 4 + (3 - j);
            else if (direction === 'up')    index = j * 4 + i;
            else if (direction === 'down')  index = (3 - j) * 4 + i;
            if (newGrid[index] !== val) hasChanged = true;
            newGrid[index] = val;
        }
    }

    if (!hasChanged) return;

    grid = newGrid;
    const newIdx = addRandomTile();
    renderGrid(newIdx !== undefined ? [newIdx] : []);

    // فحص الفوز بـ 2048
    if (!won && grid.includes(2048)) {
        setTimeout(() => {
            document.getElementById('win-screen').style.display = 'flex';
        }, 300);
        return;
    }

    // فحص نهاية اللعبة
    if (isGameOver()) {
        setTimeout(() => showGameOver(), 350);
    }
}

// ======== فحص نهاية اللعبة ========
function isGameOver() {
    if (grid.includes(0)) return false;
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const cur = grid[i * 4 + j];
            if (j < 3 && cur === grid[i * 4 + (j + 1)]) return false;
            if (i < 3 && cur === grid[(i + 1) * 4 + j])  return false;
        }
    }
    return true;
}

// ======== شاشة نهاية اللعبة ========
function showGameOver() {
    const best  = getBest();
    const isNew = score >= best && score > 0;

    document.getElementById('final-score').innerText = score;
    document.getElementById('final-best').innerText  = best;
    document.getElementById('new-record-msg').style.display = isNew ? 'block' : 'none';
    document.getElementById('gameover-screen').style.display = 'flex';
}

// ======== إعادة اللعبة ========
function resetGame() {
    document.getElementById('gameover-screen').style.display = 'none';
    document.getElementById('win-screen').style.display      = 'none';
    initGame();
}

// ======== التحكم بالكيبورد ========
document.addEventListener('keydown', e => {
    const map = {
        ArrowLeft: 'left', ArrowRight: 'right',
        ArrowUp: 'up',     ArrowDown: 'down'
    };
    if (map[e.key]) {
        e.preventDefault();
        move(map[e.key]);
    }
});

// ======== التحكم باللمس (Swipe) ========
let touchStartX = 0, touchStartY = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy)) {
        if (Math.abs(dx) > 30) move(dx > 0 ? 'right' : 'left');
    } else {
        if (Math.abs(dy) > 30) move(dy > 0 ? 'down' : 'up');
    }
}, { passive: true });
