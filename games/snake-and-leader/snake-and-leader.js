/* =========================================
   1. المتغيرات والمسارات الاحترافية (مطابقة للصورة الملونة)
   ========================================= */
let gameMode = '', playerCount = 0, currentPlayer = 1;
let positions = [0, 1, 1, 1, 1]; 
let isRolling = false;

// تحديث المسارات بناءً على تفاصيل الصورة الملونة اللي بعتها
const paths = {
    // السلالم (Ladders)
    2: [12, 23],
    5: [15, 26, 34],
    9: [20, 31],
    21: [32, 43, 58, 62], 
    45: [55, 66, 76],
    52: [62, 71, 89],
    80: [81, 91, 100],

    // الثعابين (Snakes)
    27: [17, 16, 6],
    40: [30, 21, 12, 3],
    43: [33, 23, 13],
    54: [45, 36, 31],
    66: [56, 47, 35],
    89: [79, 69, 58, 41],
    95: [85, 75, 76],
    99: [89, 79, 69, 59, 41]
};

/* =========================================
   2. التحميل والتشغيل
   ========================================= */
window.onload = function() {
    let prog = 0;
    const pText = document.getElementById('percent');
    const circ = document.getElementById('circle');
    
    let interval = setInterval(() => {
        prog += 5;
        if(pText) pText.innerText = prog + "%";
        if(circ) circ.style.setProperty('--progress', prog);

        if (prog >= 100) {
            clearInterval(interval);
            document.getElementById('loading-layer').style.opacity = "0";
            setTimeout(() => {
                document.getElementById('loading-layer').style.display = 'none';
                document.getElementById('game-container').style.display = 'block';
            }, 500);
        }
    }, 40);
};

/* =========================================
   3. نظام القوائم
   ========================================= */
function showSubMenu(mode) {
    gameMode = mode;
    document.getElementById('main-menu').style.display = 'none';
    document.getElementById('players-menu').style.display = 'flex';
}

function goBack() {
    document.getElementById('players-menu').style.display = 'none';
    document.getElementById('main-menu').style.display = 'flex';
}

function setupGame(count) {
    playerCount = count;
    document.getElementById('players-menu').style.display = 'none';
    document.getElementById('play-screen').style.display = 'block';
    
    for(let i=1; i<=4; i++) {
        let piece = document.getElementById(`piece-${i}`);
        if(piece) piece.style.display = (i <= count) ? 'block' : 'none';
    }
    updatePiecesUI();
}

/* =========================================
   4. منطق الحركة والأنيميشن
   ========================================= */
async function handleRoll() {
    if (isRolling) return;
    isRolling = true;
    document.getElementById('roll-btn').disabled = true;

    let dice = document.getElementById('dice-view');
    let faces = ['⚀','⚁','⚂','⚃','⚄','⚅'];
    let val = 0;
    
    for(let i=0; i<10; i++) {
        val = Math.floor(Math.random() * 6) + 1;
        dice.innerText = faces[val-1];
        dice.style.transform = `rotate(${i*36}deg)`;
        await new Promise(r => setTimeout(r, 60));
    }

    await movePlayerStepByStep(currentPlayer, val);
}

async function movePlayerStepByStep(pNum, steps) {
    for (let i = 0; i < steps; i++) {
        if (positions[pNum] < 100) {
            positions[pNum]++;
            updatePiecesUI();
            await new Promise(r => setTimeout(r, 300)); 
        }
    }
    // نمرر قيمة الزهر (steps) عشان نعرف لو جاب 6
    await checkSpecialPaths(pNum, steps);
}

async function checkSpecialPaths(pNum, diceVal) {
    let currentPos = positions[pNum];
    
    if (paths[currentPos]) {
        let pathNodes = paths[currentPos];
        for (let node of pathNodes) {
            positions[pNum] = node;
            updatePiecesUI();
            await new Promise(r => setTimeout(r, 450)); 
        }
    }

    if (positions[pNum] === 100) {
        showWinner(pNum);
    } else {
        nextTurn(diceVal);
    }
}

function nextTurn(diceVal) {
    // قاعدة الـ 6: لو اللاعب جاب 6 يلعب تاني
    if (diceVal === 6) {
        isRolling = false;
        document.getElementById('roll-btn').disabled = false;
        let turnDisp = document.getElementById('p-turn');
        if(turnDisp) turnDisp.innerText = currentPlayer + " (دور إضافي! 🎲)";
        
        if (gameMode === 'vs-computer' && currentPlayer > 1) {
            setTimeout(handleRoll, 1000);
        }
        return;
    }

    currentPlayer = (currentPlayer % playerCount) + 1;
    let turnDisp = document.getElementById('p-turn');
    if(turnDisp) {
        turnDisp.innerText = currentPlayer;
        turnDisp.className = `p${currentPlayer}-color`;
    }

    isRolling = false;
    document.getElementById('roll-btn').disabled = false;

    if (gameMode === 'vs-computer' && currentPlayer > 1) {
        setTimeout(handleRoll, 1000);
    }
}

/* =========================================
   5. تحديث الواجهة (X, Y) بدقة
   ========================================= */
function updatePiecesUI() {
    for (let i = 1; i <= playerCount; i++) {
        let pos = positions[i];
        if (pos === 0) pos = 1;

        let row = Math.floor((pos - 1) / 10);
        let col = (pos - 1) % 10;
        
        if (row % 2 === 1) col = 9 - col;

        const piece = document.getElementById(`piece-${i}`);
        if(piece) {
            piece.style.bottom = (row * 33 + 5) + 'px';
            piece.style.left = (col * 33 + 5) + 'px';
        }
    }
}

function showWinner(num) {
    const modal = document.getElementById('win-modal');
    const winText = document.getElementById('winner-name');
    if(winText) winText.innerText = `🏆 مبروك! اللاعب ${num} هو البطل!`;
    if(modal) modal.style.display = 'flex';
}