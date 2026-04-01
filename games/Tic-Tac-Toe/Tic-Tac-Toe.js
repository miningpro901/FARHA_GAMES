// ======== متغيرات اللعبة ========
let currentPlayer = "X";
let gameActive    = false;
let gameState     = ["", "", "", "", "", "", "", "", ""];
let scores        = { X: 0, O: 0 };
let gameMode      = "pvp"; // "pvp" أو "ai"

const HUMAN = "X";
const AI    = "O";

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

// ======== شاشة التحميل ========
window.onload = function () {
    let progress   = 0;
    const percentText  = document.getElementById('percent');
    const circle       = document.getElementById('circle');
    const loadingLayer = document.getElementById('loading-layer');
    const startScreen  = document.getElementById('xo-start-screen');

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

// ======== زر "العب الآن" → شاشة الاختيار ========
document.getElementById('play-btn-xo').addEventListener('click', function () {
    const startScreen = document.getElementById('xo-start-screen');
    const modeScreen  = document.getElementById('mode-screen');
    startScreen.style.opacity = '0';
    setTimeout(() => {
        startScreen.style.display = 'none';
        modeScreen.style.display  = 'flex';
        setTimeout(() => modeScreen.style.opacity = '1', 10);
    }, 300);
});

// ======== اختيار النمط ========
document.getElementById('mode-pvp').addEventListener('click', () => { gameMode = "pvp"; startGame(); });
document.getElementById('mode-ai').addEventListener('click',  () => { gameMode = "ai";  startGame(); });

function startGame() {
    document.getElementById('mode-screen').style.display    = 'none';
    document.getElementById('game-container').style.display = 'flex';
    scores = { X: 0, O: 0 };
    updateScores();
    resetRound();
}

// ======== أزرار الجولة ========
document.getElementById('reset-btn').addEventListener('click', resetRound);
document.getElementById('next-round-btn').addEventListener('click', function () {
    document.getElementById('result-screen').style.display = 'none';
    resetRound();
});

// ======== الضغط على الخلايا ========
document.querySelectorAll('.cell').forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

function handleCellClick(e) {
    const index = parseInt(e.target.getAttribute('data-index'));

    // تجاهل لو اللعبة مش نشطة أو الخلية ممتلئة أو دور الكمبيوتر
    if (!gameActive)                               return;
    if (gameState[index] !== "")                   return;
    if (gameMode === "ai" && currentPlayer === AI) return;

    // اللاعب يلعب
    placeMove(index, currentPlayer);

    // لو انتهت اللعبة وقف
    if (checkEndState()) return;

    // بدّل الدور
    if (gameMode === "pvp") {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        updateTurnUI();
    } else {
        // نمط AI — انتظر دور الكمبيوتر
        currentPlayer = AI;
        updateTurnUI();
        gameActive = false; // امنع اللاعب من الضغط أثناء تفكير الكمبيوتر
        setTimeout(doAIMove, 500);
    }
}

// ======== حركة الكمبيوتر ========
function doAIMove() {
    const aiIndex = getBestMove();
    placeMove(aiIndex, AI);

    if (checkEndState()) return;

    // رجّع الدور للاعب
    currentPlayer = HUMAN;
    gameActive    = true;
    updateTurnUI();
}

// ======== وضع الحركة على اللوحة ========
function placeMove(index, player) {
    gameState[index] = player;
    const cell = document.querySelector(`.cell[data-index="${index}"]`);
    cell.innerText = player;
    cell.classList.add(player.toLowerCase());
}

// ======== التحقق من النهاية (فوز أو تعادل) ========
// بترجع true لو اللعبة انتهت
function checkEndState() {
    for (let [a, b, c] of winningConditions) {
        if (!gameState[a]) continue;
        if (gameState[a] === gameState[b] && gameState[b] === gameState[c]) {
            // فوز
            gameActive = false;
            [a, b, c].forEach(i =>
                document.querySelector(`.cell[data-index="${i}"]`).classList.add('winner')
            );
            scores[currentPlayer]++;
            updateScores();
            setTimeout(() => showResult('win'), 500);
            return true;
        }
    }

    if (!gameState.includes("")) {
        // تعادل
        gameActive = false;
        setTimeout(() => showResult('draw'), 400);
        return true;
    }

    return false;
}

// ======== تحديث الدور في الشاشة ========
function updateTurnUI() {
    const statusText = document.getElementById('status');
    const dot        = document.querySelector('#turn-indicator .turn-dot');

    if (gameMode === "ai") {
        if (currentPlayer === HUMAN) {
            statusText.innerText = "دورك أنت 🎯";
            dot.className = 'turn-dot x-dot';
        } else {
            statusText.innerText = "الكمبيوتر يفكر... 🤖";
            dot.className = 'turn-dot o-dot';
        }
    } else {
        statusText.innerText = `دور اللاعب: ${currentPlayer}`;
        dot.className = 'turn-dot ' + (currentPlayer === 'X' ? 'x-dot' : 'o-dot');
    }
}

function updateScores() {
    document.getElementById('score-x').innerText = `X: ${scores.X}`;
    document.getElementById('score-o').innerText = `O: ${scores.O}`;
}

// ======== شاشة النتيجة ========
function showResult(type) {
    const resultIcon  = document.getElementById('result-icon');
    const resultTitle = document.getElementById('result-title');
    const resultSub   = document.getElementById('result-sub');

    if (type === 'win') {
        if (gameMode === "ai") {
            if (currentPlayer === HUMAN) {
                resultIcon.innerText  = '🏆';
                resultTitle.innerText = 'فزت! أحسنت! 🎉';
                resultSub.innerText   = 'تغلبت على الكمبيوتر — رائع!';
            } else {
                resultIcon.innerText  = '🤖';
                resultTitle.innerText = 'فاز الكمبيوتر!';
                resultSub.innerText   = 'حاول مرة أخرى وركز أكتر!';
            }
        } else {
            resultIcon.innerText  = currentPlayer === 'X' ? '🔴' : '🔵';
            resultTitle.innerText = `فاز اللاعب ${currentPlayer}! 🎉`;
            resultSub.innerText   = 'أحسنت! استمر في الفوز';
        }
    } else {
        resultIcon.innerText  = '🤝';
        resultTitle.innerText = 'تعادل!';
        resultSub.innerText   = 'جولة صعبة — حاول مرة أخرى';
    }

    document.getElementById('result-screen').style.display = 'flex';
}

// ======== إعادة الجولة ========
function resetRound() {
    currentPlayer = HUMAN;
    gameActive    = true;
    gameState     = ["", "", "", "", "", "", "", "", ""];
    updateTurnUI();
    document.querySelectorAll('.cell').forEach(cell => {
        cell.innerText = "";
        cell.className = 'cell';
    });
}

// ======================================================
//   خوارزمية Minimax — الكمبيوتر لا يخسر أبداً
// ======================================================
function getBestMove() {
    let bestScore = -Infinity;
    let bestIndex = -1;

    for (let i = 0; i < 9; i++) {
        if (gameState[i] !== "") continue;
        gameState[i] = AI;
        const score = minimax(gameState, 0, false);
        gameState[i] = "";
        if (score > bestScore) {
            bestScore = score;
            bestIndex = i;
        }
    }
    return bestIndex;
}

function minimax(state, depth, isMaximizing) {
    const winner = getWinner(state);
    if (winner === AI)    return 10 - depth;
    if (winner === HUMAN) return depth - 10;
    if (!state.includes("")) return 0;

    if (isMaximizing) {
        let best = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (state[i] !== "") continue;
            state[i] = AI;
            best = Math.max(best, minimax(state, depth + 1, false));
            state[i] = "";
        }
        return best;
    } else {
        let best = Infinity;
        for (let i = 0; i < 9; i++) {
            if (state[i] !== "") continue;
            state[i] = HUMAN;
            best = Math.min(best, minimax(state, depth + 1, true));
            state[i] = "";
        }
        return best;
    }
}

function getWinner(state) {
    for (let [a, b, c] of winningConditions) {
        if (state[a] && state[a] === state[b] && state[b] === state[c]) return state[a];
    }
    return null;
}
