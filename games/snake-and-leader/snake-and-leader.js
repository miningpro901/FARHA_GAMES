/* =========================================
   ثوابت البورد
   ========================================= */
const CELL  = 30;          // حجم كل خلية بالبكسل
const COLS  = 10;
const ROWS  = 10;
const BSIZE = CELL * COLS; // 300px

// السلالم: من (أسفل) → إلى (فوق)
const LADDERS = { 2:23, 5:34, 9:31, 21:62, 45:76, 52:89, 80:100 };

// الثعابين: رأس → ذيل
const SNAKES  = { 27:6, 40:3, 43:13, 54:31, 66:35, 89:41, 95:76, 99:41 };

// ألوان اللاعبين
const P_COLORS  = ['', '#f44336', '#2196F3', '#FF9800', '#4CAF50'];
const P_NAMES   = ['', 'اللاعب 1', 'اللاعب 2', 'اللاعب 3', 'اللاعب 4'];
const P_CLASSES = ['', 'p1-color', 'p2-color', 'p3-color', 'p4-color'];

/* =========================================
   متغيرات اللعبة
   ========================================= */
let gameMode    = 'local';
let playerCount = 2;
let currentPlayer = 1;
let positions   = [0, 1, 1, 1, 1];   // [unused, p1, p2, p3, p4] — start at 1
let isRolling   = false;

/* =========================================
   تحويل الرقم إلى إحداثيات الكانفاس
   ========================================= */
function posToXY(pos) {
    pos = Math.max(1, Math.min(100, pos));
    const row = Math.floor((pos - 1) / COLS);
    let   col = (pos - 1) % COLS;
    if (row % 2 === 1) col = COLS - 1 - col;
    return {
        x: col * CELL + CELL / 2,
        y: (ROWS - 1 - row) * CELL + CELL / 2
    };
}

/* =========================================
   رسم البورد الكامل على Canvas
   ========================================= */
function drawBoard() {
    const canvas = document.getElementById('board-canvas');
    canvas.width  = BSIZE;
    canvas.height = BSIZE;
    const ctx = canvas.getContext('2d');

    // ألوان الخلايا
    const CELL_A      = '#fff9e6';   // فاتح دافئ
    const CELL_B      = '#fdefd3';   // أفتح
    const SNAKE_HEAD  = '#ffcdd2';   // خلايا رأس الثعبان
    const SNAKE_TAIL  = '#ffebee';   // ذيل الثعبان
    const LADDER_BOT  = '#c8e6c9';   // قاعدة السلم
    const LADDER_TOP  = '#dcedc8';   // قمة السلم
    const CELL_100    = '#fff59d';   // الخلية 100 (الهدف)

    const snakeHeads  = new Set(Object.keys(SNAKES).map(Number));
    const snakeTails  = new Set(Object.values(SNAKES));
    const ladderBots  = new Set(Object.keys(LADDERS).map(Number));
    const ladderTops  = new Set(Object.values(LADDERS));

    // 1. رسم الخلايا
    for (let pos = 1; pos <= 100; pos++) {
        const {x, y} = posToXY(pos);
        const cx = x - CELL / 2;
        const cy = y - CELL / 2;

        let bg;
        if (pos === 100)            bg = CELL_100;
        else if (snakeHeads.has(pos)) bg = SNAKE_HEAD;
        else if (ladderBots.has(pos)) bg = LADDER_BOT;
        else if (snakeTails.has(pos)) bg = SNAKE_TAIL;
        else if (ladderTops.has(pos)) bg = LADDER_TOP;
        else {
            const row = Math.floor((pos - 1) / COLS);
            const col = Math.floor(x / CELL);
            bg = (row + col) % 2 === 0 ? CELL_A : CELL_B;
        }

        ctx.fillStyle = bg;
        ctx.fillRect(cx, cy, CELL, CELL);

        // حدود الخلية
        ctx.strokeStyle = 'rgba(0,0,0,0.07)';
        ctx.lineWidth   = 0.5;
        ctx.strokeRect(cx, cy, CELL, CELL);

        // رقم الخلية
        ctx.fillStyle    = pos === 100 ? '#b8860b' : 'rgba(0,0,0,0.35)';
        ctx.font         = `bold ${pos === 100 ? 9 : 7}px sans-serif`;
        ctx.textAlign    = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(pos, cx + 2, cy + 2);
    }

    // 2. رسم السلالم
    Object.entries(LADDERS).forEach(([from, to]) => {
        const f = posToXY(parseInt(from));
        const t = posToXY(parseInt(to));
        drawLadder(ctx, f, t);
    });

    // 3. رسم الثعابين
    Object.entries(SNAKES).forEach(([head, tail]) => {
        const h = posToXY(parseInt(head));
        const ta = posToXY(parseInt(tail));
        drawSnakeLine(ctx, h, ta);
    });

    // 4. نجمة على خلية 100
    const star = posToXY(100);
    ctx.font         = '16px sans-serif';
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⭐', star.x, star.y + 5);
}

function drawLadder(ctx, from, to) {
    const dx  = to.x - from.x;
    const dy  = to.y - from.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    const px  = (-dy / len) * 4;   // vector perpendicular
    const py  = (dx  / len) * 4;

    ctx.strokeStyle = '#a0522d';
    ctx.lineWidth   = 2.5;
    ctx.lineCap     = 'round';

    // الريلين
    [[px, py], [-px, -py]].forEach(([ox, oy]) => {
        ctx.beginPath();
        ctx.moveTo(from.x + ox, from.y + oy);
        ctx.lineTo(to.x   + ox, to.y   + oy);
        ctx.stroke();
    });

    // الدرجات
    const steps = Math.max(3, Math.round(len / 22));
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#cd853f';
    for (let i = 0; i <= steps; i++) {
        const t  = i / steps;
        const mx = from.x + dx * t;
        const my = from.y + dy * t;
        ctx.beginPath();
        ctx.moveTo(mx + px * 1.4, my + py * 1.4);
        ctx.lineTo(mx - px * 1.4, my - py * 1.4);
        ctx.stroke();
    }
}

function drawSnakeLine(ctx, head, tail) {
    const grad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
    grad.addColorStop(0,   '#e53935');
    grad.addColorStop(0.5, '#c62828');
    grad.addColorStop(1,   '#b71c1c');

    ctx.strokeStyle = grad;
    ctx.lineWidth   = 6;
    ctx.lineCap     = 'round';
    ctx.lineJoin    = 'round';

    // منحنى بيزيير للجسم
    const mx  = (head.x + tail.x) / 2;
    const my  = (head.y + tail.y) / 2;
    const dx  = tail.x - head.x;
    const dy  = tail.y - head.y;
    const cpx = mx + dy * 0.35;
    const cpy = my - dx * 0.35;

    ctx.beginPath();
    ctx.moveTo(head.x, head.y);
    ctx.quadraticCurveTo(cpx, cpy, tail.x, tail.y);
    ctx.stroke();

    // رأس الثعبان
    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    ctx.arc(head.x, head.y, 7, 0, Math.PI * 2);
    ctx.fill();

    // عيون الثعبان
    ctx.fillStyle = 'white';
    ctx.beginPath(); ctx.arc(head.x - 2.5, head.y - 2, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(head.x + 2.5, head.y - 2, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(head.x - 2.5, head.y - 2, 1.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(head.x + 2.5, head.y - 2, 1.1, 0, Math.PI * 2); ctx.fill();

    // ذيل الثعبان (دائرة صغيرة)
    ctx.fillStyle = '#b71c1c';
    ctx.beginPath();
    ctx.arc(tail.x, tail.y, 4, 0, Math.PI * 2);
    ctx.fill();
}

/* =========================================
   تحديث مواضع القطع
   ========================================= */
function updatePiecesUI() {
    // احسب كم لاعب على كل خانة عشان تعمل offset
    const countOnCell = {};
    for (let i = 1; i <= playerCount; i++) {
        const pos = positions[i] || 1;
        countOnCell[pos] = (countOnCell[pos] || 0) + 1;
    }
    const indexOnCell = {};

    for (let i = 1; i <= playerCount; i++) {
        const pos = positions[i] || 1;
        const {x, y} = posToXY(pos);

        indexOnCell[pos] = (indexOnCell[pos] || 0);
        const idx    = indexOnCell[pos]++;
        const total  = countOnCell[pos];

        let ox = 0, oy = 0;
        if (total > 1) {
            const offsets = [[-5,-5],[5,-5],[-5,5],[5,5]];
            ox = offsets[idx]?.[0] || 0;
            oy = offsets[idx]?.[1] || 0;
        }

        const piece = document.getElementById(`piece-${i}`);
        if (piece) {
            piece.style.left = (x - 11 + ox) + 'px';
            piece.style.top  = (y - 11 + oy) + 'px';
        }
    }

    // تحديث مؤشر الدور في الـ Legend
    for (let i = 1; i <= playerCount; i++) {
        const item = document.getElementById(`legend-${i}`);
        if (item) {
            item.classList.toggle('active-turn', i === currentPlayer);
        }
    }
}

/* =========================================
   بناء Legend اللاعبين
   ========================================= */
function buildLegend() {
    const container = document.getElementById('players-legend');
    container.innerHTML = '';
    for (let i = 1; i <= playerCount; i++) {
        const div = document.createElement('div');
        div.className = 'legend-item';
        div.id = `legend-${i}`;
        div.innerHTML = `
            <div class="legend-dot" style="background:${P_COLORS[i]};"></div>
            <span>${gameMode === 'cpu' && i > 1 ? '🤖 كمبيوتر' : P_NAMES[i]}</span>
        `;
        container.appendChild(div);
    }
}

/* =========================================
   نظام القوائم
   ========================================= */
function showPlayersMenu(mode) {
    gameMode = mode;
    const title = document.getElementById('players-title');
    if (title) {
        title.innerText = mode === 'cpu' ? 'كم عدد اللاعبين (أنت + كمبيوتر)؟' : 'كم عدد اللاعبين؟';
    }
    document.getElementById('main-menu').style.display = 'none';
    document.getElementById('players-menu').style.display = 'flex';
}

function backToMain() {
    document.getElementById('players-menu').style.display = 'none';
    document.getElementById('main-menu').style.display = 'flex';
}

function goToMainMenu() {
    document.getElementById('play-screen').style.display  = 'none';
    document.getElementById('win-screen').style.display   = 'none';
    document.getElementById('players-menu').style.display = 'none';
    document.getElementById('main-menu').style.display    = 'flex';
    document.getElementById('main-menu').style.opacity    = '1';
}

function setupGame(count) {
    playerCount = count;
    positions   = [0, 1, 1, 1, 1];
    currentPlayer = 1;
    isRolling     = false;

    document.getElementById('players-menu').style.display = 'none';
    document.getElementById('win-screen').style.display   = 'none';
    document.getElementById('play-screen').style.display  = 'flex';

    // أظهر/أخفِ القطع
    for (let i = 1; i <= 4; i++) {
        const p = document.getElementById(`piece-${i}`);
        if (p) p.style.display = i <= count ? 'flex' : 'none';
    }

    drawBoard();
    buildLegend();
    updatePiecesUI();
    updateTurnDisplay();

    document.getElementById('roll-btn').disabled = false;
    showEvent('');

    if (gameMode === 'cpu' && currentPlayer > 1) {
        setTimeout(handleRoll, 1200);
    }
}

function restartGame() {
    setupGame(playerCount);
}

/* =========================================
   رمي الزهر
   ========================================= */
async function handleRoll() {
    if (isRolling) return;
    isRolling = true;
    document.getElementById('roll-btn').disabled = true;

    const diceEl = document.getElementById('dice-view');
    const faces  = ['⚀','⚁','⚂','⚃','⚄','⚅'];
    let val = 1;

    for (let i = 0; i < 10; i++) {
        val = Math.floor(Math.random() * 6) + 1;
        diceEl.innerText = faces[val - 1];
        diceEl.style.transform = `rotate(${i * 36}deg) scale(${1 + (i % 2) * 0.1})`;
        await sleep(55);
    }
    diceEl.style.transform = 'rotate(0deg) scale(1)';

    await movePlayer(currentPlayer, val);
}

async function movePlayer(pNum, steps) {
    // حرك خطوة خطوة
    for (let i = 0; i < steps; i++) {
        if (positions[pNum] < 100) {
            positions[pNum]++;
            updatePiecesUI();
            await sleep(280);
        }
    }

    const pos = positions[pNum];

    // وصل للنهاية؟
    if (pos >= 100) {
        positions[pNum] = 100;
        updatePiecesUI();
        await sleep(300);
        showWinner(pNum);
        return;
    }

    // سلم؟
    if (LADDERS[pos]) {
        showEvent(`🪜 اللاعب ${pNum} صعد السلم! ⬆️ من ${pos} لـ ${LADDERS[pos]}`);
        await sleep(300);
        positions[pNum] = LADDERS[pos];
        updatePiecesUI();
        await sleep(400);
    }
    // ثعبان؟
    else if (SNAKES[pos]) {
        showEvent(`🐍 عض الثعبان اللاعب ${pNum}! ⬇️ من ${pos} لـ ${SNAKES[pos]}`);
        await sleep(300);
        positions[pNum] = SNAKES[pos];
        updatePiecesUI();
        await sleep(400);
    } else {
        showEvent('');
    }

    // وصل بعد السلم/الثعبان؟
    if (positions[pNum] >= 100) {
        positions[pNum] = 100;
        updatePiecesUI();
        await sleep(300);
        showWinner(pNum);
        return;
    }

    nextTurn(steps);
}

function nextTurn(diceVal) {
    if (diceVal === 6) {
        // دور إضافي بعد الـ 6
        isRolling = false;
        document.getElementById('roll-btn').disabled = false;
        showEvent(`🎲 اللاعب ${currentPlayer} جاب 6! دور إضافي!`);
        if (gameMode === 'cpu' && currentPlayer > 1) {
            setTimeout(handleRoll, 1200);
        }
        return;
    }

    currentPlayer = (currentPlayer % playerCount) + 1;
    updateTurnDisplay();
    isRolling = false;
    document.getElementById('roll-btn').disabled = false;

    if (gameMode === 'cpu' && currentPlayer > 1) {
        setTimeout(handleRoll, 1200);
    }
}

function updateTurnDisplay() {
    const el = document.getElementById('p-turn');
    if (el) {
        el.innerText  = currentPlayer;
        el.className  = `turn-num ${P_CLASSES[currentPlayer]}`;
    }
    // تحديث مؤشر اللاعبين
    for (let i = 1; i <= playerCount; i++) {
        const li = document.getElementById(`legend-${i}`);
        if (li) li.classList.toggle('active-turn', i === currentPlayer);
    }
}

/* =========================================
   رسالة الحدث
   ========================================= */
function showEvent(msg) {
    const el = document.getElementById('event-msg');
    if (!el) return;
    if (msg) {
        el.innerText = msg;
        el.style.opacity = '1';
    } else {
        el.style.opacity = '0';
    }
}

/* =========================================
   شاشة الفوز
   ========================================= */
function showWinner(pNum) {
    isRolling = true; // امنع أي رول تاني
    const name = (gameMode === 'cpu' && pNum > 1) ? 'الكمبيوتر' : P_NAMES[pNum];
    const winTextEl = document.getElementById('win-text');
    if (winTextEl) winTextEl.innerText = `${name} وصل للخانة 100 أولاً! 🎉`;
    document.getElementById('win-screen').style.display = 'flex';
}

/* =========================================
   دالة sleep مساعدة
   ========================================= */
function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
}
