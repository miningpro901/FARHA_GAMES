// ======== العناصر ========
const canvas         = document.getElementById("snakeGame");
const ctx            = canvas.getContext("2d");
const scoreEl        = document.getElementById("score");
const bestBarEl      = document.getElementById("best-score-bar");
const startScreen    = document.getElementById('snake-start-screen');
const gameContainer  = document.getElementById('game-container');
const playBtn        = document.getElementById('play-btn-snake');
const gameoverScreen = document.getElementById('gameover-screen');
const finalScoreEl   = document.getElementById('final-score');
const finalBestEl    = document.getElementById('final-best');
const newRecordMsg   = document.getElementById('new-record-msg');
const retryBtn       = document.getElementById('retry-btn');
const soundBtn       = document.getElementById('sound-btn');
const bestScoreStart = document.getElementById('best-score-start');

// ======== ثوابت ========
const BOX        = 20;
const GRID       = canvas.width / BOX;

// ألوان الخلفية المربعات (نفس Google Snake)
const CLR_A = "#aad751";
const CLR_B = "#a2d149";

// ======== متغيرات اللعبة ========
let score, snake, food, goldenFood;
let d, nextD, gameInterval, gameSpeed;
let touchStartX = 0, touchStartY = 0;
let muted = false;

// ======== أعلى نقطة ========
function getBest() { return parseInt(localStorage.getItem('snakeBest') || '0'); }
function saveBest(s) { if (s > getBest()) localStorage.setItem('snakeBest', s); }

bestScoreStart.innerText = getBest();

// ======== تهيئة اللعبة ========
function initGame() {
    score     = 0;
    gameSpeed = 145;
    snake = [
        { x: 9 * BOX,  y: 10 * BOX },
        { x: 10 * BOX, y: 10 * BOX },
        { x: 11 * BOX, y: 10 * BOX },
        { x: 12 * BOX, y: 10 * BOX },
    ];
    d = nextD = undefined;
    food       = getSafePos();
    goldenFood = null;
    scoreEl.innerText  = 0;
    bestBarEl.innerText = getBest();
}

// ======== موضع عشوائي آمن ========
function getSafePos() {
    let pos, unsafe;
    do {
        pos = {
            x: Math.floor(Math.random() * GRID) * BOX,
            y: Math.floor(Math.random() * GRID) * BOX
        };
        unsafe = snake.some(s => s.x === pos.x && s.y === pos.y);
    } while (unsafe);
    return pos;
}

// ======== التحكم بالكيبورد ========
document.addEventListener("keydown", e => {
    const map = { 37: "LEFT", 38: "UP", 39: "RIGHT", 40: "DOWN" };
    const dir = map[e.keyCode];
    if (dir) { e.preventDefault(); setDir(dir); }
});

function setDir(dir) {
    const opp = { LEFT:"RIGHT", RIGHT:"LEFT", UP:"DOWN", DOWN:"UP" };
    if (d !== opp[dir]) nextD = dir;
}

// ======== التحكم باللمس على الشاشة كلها ========
document.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy)) {
        if (Math.abs(dx) > 20) setDir(dx > 0 ? "RIGHT" : "LEFT");
    } else {
        if (Math.abs(dy) > 20) setDir(dy > 0 ? "DOWN" : "UP");
    }
}, { passive: true });

// ======== زر الصوت ========
soundBtn.addEventListener('click', () => {
    muted = !muted;
    soundBtn.innerText = muted ? '🔇' : '🔊';
});

// ======== حلقة اللعبة ========
function gameLoop() {
    if (nextD) d = nextD;
    drawBoard();
    if (d) moveSnake();
}

// ======== رسم اللوحة ========
function drawBoard() {
    // خلفية مربعات (نفس Google Snake)
    for (let i = 0; i < GRID; i++) {
        for (let j = 0; j < GRID; j++) {
            ctx.fillStyle = (i + j) % 2 === 0 ? CLR_A : CLR_B;
            ctx.fillRect(i * BOX, j * BOX, BOX, BOX);
        }
    }

    drawFood();
    drawSnake();
}

// ======== رسم الطعام (تفاحة) ========
function drawFood() {
    drawApple(food.x, food.y, "#e74c3c", false);

    if (goldenFood) {
        const t = Date.now() / 300;
        const scale = 0.85 + 0.15 * Math.sin(t);
        ctx.save();
        ctx.translate(goldenFood.x + BOX / 2, goldenFood.y + BOX / 2);
        ctx.scale(scale, scale);
        ctx.translate(-(goldenFood.x + BOX / 2), -(goldenFood.y + BOX / 2));
        drawApple(goldenFood.x, goldenFood.y, "#f1c40f", true);
        ctx.restore();
    }
}

function drawApple(gx, gy, color, isGolden) {
    const cx = gx + BOX / 2;
    const cy = gy + BOX / 2 + 1;
    const r  = BOX / 2 - 2;

    if (isGolden) {
        ctx.shadowBlur  = 14;
        ctx.shadowColor = "#f1c40f";
    }

    // الجسم
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // لمعة
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.beginPath();
    ctx.ellipse(cx - 2.5, cy - 3, 3, 1.8, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // الساق
    ctx.strokeStyle = "#27ae60";
    ctx.lineWidth   = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + 1, cy - r);
    ctx.quadraticCurveTo(cx + 6, cy - r - 5, cx + 4, cy - r - 3);
    ctx.stroke();

    // الورقة
    ctx.fillStyle = "#27ae60";
    ctx.beginPath();
    ctx.ellipse(cx + 4, cy - r - 2, 4, 2, 0.6, 0, Math.PI * 2);
    ctx.fill();
}

// ======== رسم الثعبان كأنبوب سلس ========
function drawSnake() {
    if (snake.length === 0) return;

    // رسم الجسم كخط سميك ناعم
    ctx.lineCap    = "round";
    ctx.lineJoin   = "round";
    ctx.lineWidth  = BOX - 2;
    ctx.strokeStyle = "#4674e9";

    ctx.beginPath();
    ctx.moveTo(snake[0].x + BOX / 2, snake[0].y + BOX / 2);
    for (let i = 1; i < snake.length; i++) {
        ctx.lineTo(snake[i].x + BOX / 2, snake[i].y + BOX / 2);
    }
    ctx.stroke();

    // لمعة خفيفة على الجسم
    ctx.lineWidth   = BOX - 10;
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.stroke();

    // رسم الرأس والعيون
    drawHead(snake[0].x, snake[0].y, d);
}

function drawHead(x, y, dir) {
    const cx = x + BOX / 2;
    const cy = y + BOX / 2;

    // مواضع العيون حسب الاتجاه
    let e1, e2;
    if      (dir === "RIGHT") { e1 = {x: cx+5, y: cy-4}; e2 = {x: cx+5, y: cy+4}; }
    else if (dir === "LEFT")  { e1 = {x: cx-5, y: cy-4}; e2 = {x: cx-5, y: cy+4}; }
    else if (dir === "UP")    { e1 = {x: cx-4, y: cy-5}; e2 = {x: cx+4, y: cy-5}; }
    else if (dir === "DOWN")  { e1 = {x: cx-4, y: cy+5}; e2 = {x: cx+4, y: cy+5}; }
    else                      { e1 = {x: cx-4, y: cy-5}; e2 = {x: cx+4, y: cy-5}; }

    // بياض العين
    ctx.fillStyle = "white";
    ctx.beginPath(); ctx.arc(e1.x, e1.y, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(e2.x, e2.y, 3.5, 0, Math.PI * 2); ctx.fill();

    // بؤبؤ العين
    ctx.fillStyle = "#1a1a2e";
    ctx.beginPath(); ctx.arc(e1.x, e1.y, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(e2.x, e2.y, 2, 0, Math.PI * 2); ctx.fill();

    // بريق العين
    ctx.fillStyle = "white";
    ctx.beginPath(); ctx.arc(e1.x + 0.8, e1.y - 0.8, 0.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(e2.x + 0.8, e2.y - 0.8, 0.8, 0, Math.PI * 2); ctx.fill();
}

// ======== حركة الثعبان ========
function moveSnake() {
    let nx = snake[0].x;
    let ny = snake[0].y;

    if (d === "LEFT")  nx -= BOX;
    if (d === "RIGHT") nx += BOX;
    if (d === "UP")    ny -= BOX;
    if (d === "DOWN")  ny += BOX;

    const hitWall = nx < 0 || nx >= canvas.width || ny < 0 || ny >= canvas.height;
    const hitSelf = snake.some(s => s.x === nx && s.y === ny);

    if (hitWall || hitSelf) { endGame(); return; }

    const newHead = { x: nx, y: ny };
    let grew = false;

    if (nx === food.x && ny === food.y) {
        score++;
        grew = true;
        food = getSafePos();
        if (Math.random() < 0.15 && !goldenFood) goldenFood = getSafePos();
        updateSpeed();
    } else if (goldenFood && nx === goldenFood.x && ny === goldenFood.y) {
        score += 5;
        grew = true;
        goldenFood = null;
        updateSpeed();
    }

    if (!grew) snake.pop();
    snake.unshift(newHead);

    scoreEl.innerText = score;
}

function updateSpeed() {
    const newSpeed = Math.max(65, 145 - Math.floor(score / 5) * 10);
    if (newSpeed !== gameSpeed) {
        gameSpeed = newSpeed;
        clearInterval(gameInterval);
        gameInterval = setInterval(gameLoop, gameSpeed);
    }
}

// ======== نهاية اللعبة ========
function endGame() {
    clearInterval(gameInterval);
    const best = getBest();
    const isNew = score > best;
    if (isNew) saveBest(score);

    finalScoreEl.innerText = score;
    finalBestEl.innerText  = isNew ? score : best;
    newRecordMsg.style.display = isNew ? 'block' : 'none';

    gameContainer.style.display  = 'none';
    gameoverScreen.style.display = 'flex';
}

// ======== بدء اللعبة ========
function startGame() {
    initGame();
    gameoverScreen.style.display = 'none';
    startScreen.style.opacity    = '0';
    setTimeout(() => {
        startScreen.style.display   = 'none';
        gameContainer.style.display = 'flex';
        gameInterval = setInterval(gameLoop, gameSpeed);
    }, 400);
}

playBtn.addEventListener('click', startGame);
retryBtn.addEventListener('click', startGame);
