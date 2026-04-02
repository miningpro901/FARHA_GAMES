// --- 1. تعريف العناصر (شاشة التحميل والواجهة) ---
const loadingLayer = document.getElementById('loading-layer');
const percentText = document.getElementById('percent');
const circle = document.getElementById('circle');
const mainInterface = document.getElementById('main-interface'); // لو غيرت الـ ID في الـ HTML اتأكد إنه متطابق

// --- 2. منطق العداد (التحميل) ---
let progress = 0;

function startLoading() {
    const loadingInterval = setInterval(() => {
        progress += 1;
        
        // تحديث الرقم في الشاشة
        if(percentText) percentText.innerText = progress + "%";
        
        // تحديث شكل الدائرة (لو مستخدم CSS Variables)
        if(circle) circle.style.setProperty('--progress', progress + '%');

        if (progress >= 100) {
            clearInterval(loadingInterval);
            finishLoading();
        }
    }, 30); // التحميل هياخد حوالي 3 ثواني
}

function finishLoading() {
    setTimeout(() => {
        // إخفاء شاشة التحميل بـ Fade
        if(loadingLayer) {
            loadingLayer.style.opacity = '0';
            setTimeout(() => {
                loadingLayer.style.display = 'none';
                // إظهار الواجهة الرئيسية (المربعات الأربعة والزر)
                showMainContent();
            }, 500);
        }
    }, 500);
}

function showMainContent() {
    const mainContent = document.querySelector('.main-content');
    const backgroundGrid = document.querySelector('.background-grid');
    
    // التأكد من إظهار العناصر المخفية
    if(mainContent) mainContent.style.display = 'block';
    if(backgroundGrid) backgroundGrid.style.display = 'grid';
}

// --- 3. تشغيل العداد عند فتح الصفحة ---
window.onload = startLoading;

// --- 4. منطق لعبة لودو (لو قررت تشغلها في نفس الصفحة) ---
const board = document.getElementById('ludo-board');
const diceDisplay = document.getElementById('dice-result');
const rollBtn = document.getElementById('roll-btn');
const currentPlayerDisplay = document.getElementById('current-player');

let currentPlayer = "الأحمر";
let isRolling = false;

function createBoard() {
    if(!board) return; 
    board.innerHTML = ""; 
    for (let i = 0; i < 225; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        if (i < 90 && i % 15 < 6) cell.classList.add('red');
        if (i < 90 && i % 15 > 8) cell.classList.add('green');
        if (i > 135 && i % 15 < 6) cell.classList.add('blue');
        if (i > 135 && i % 15 > 8) cell.classList.add('yellow');
        board.appendChild(cell);
    }
}

if(rollBtn) {
    rollBtn.addEventListener('click', () => {
        if (isRolling) return;
        isRolling = true;
        rollBtn.disabled = true;
        
        let count = 0;
        const interval = setInterval(() => {
            diceDisplay.innerText = Math.floor(Math.random() * 6) + 1;
            count++;
            if (count > 10) {
                clearInterval(interval);
                const finalResult = Math.floor(Math.random() * 6) + 1;
                diceDisplay.innerText = finalResult;
                processTurn(finalResult);
            }
        }, 100);
    });
}

function processTurn(result) {
    setTimeout(() => {
        currentPlayer = (currentPlayer === "الأحمر") ? "الأزرق" : "الأحمر";
        if(currentPlayerDisplay) currentPlayerDisplay.innerText = currentPlayer;
        isRolling = false;
        rollBtn.disabled = false;
    }, 1000);
}

// بناء اللوحة
createBoard();