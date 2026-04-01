// 1. تعريف كل الإيموجي المتاحة لجميع المستويات
const allEmojis = ['🍎', '🚀', '💎', '⚽', '🍕', '🚗', '👻', '🍦', '🌟', '🎸', '🎮', '🍒', '🦁', '🦉', '🌈', '🔥'];

let currentEmojis = [];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let timer = 0;
let timerInterval;
let lockBoard = false;
let currentLevel = '';

// 2. شاشة التحميل (Loading)
window.onload = function() {
    let progress = 0;
    const interval = setInterval(() => {
        progress += 5;
        const percentText = document.getElementById('percent');
        const circle = document.getElementById('circle');
        
        if(percentText) percentText.innerText = progress + "%";
        if(circle) circle.style.setProperty('--progress', progress);
        
        if (progress >= 100) {
            clearInterval(interval);
            document.getElementById('loading-layer').style.display = 'none';
            document.getElementById('game-container').style.display = 'block';
            showLevelScreen(); // إظهار شاشة اختيار المستوى بعد التحميل
        }
    }, 30);
};

// 3. إدارة الشاشات والأرقام القياسية
function showLevelScreen() {
    document.getElementById('win-modal').style.display = 'none';
    document.getElementById('play-screen').style.display = 'none';
    document.getElementById('level-screen').style.display = 'flex';
    
    // تحديث الأرقام القياسية من الذاكرة
    document.getElementById('best-easy').innerText = localStorage.getItem('best-easy') || '-';
    document.getElementById('best-medium').innerText = localStorage.getItem('best-medium') || '-';
    document.getElementById('best-hard').innerText = localStorage.getItem('best-hard') || '-';
}

function chooseLevel(level) {
    currentLevel = level;
    let pairsCount = (level === 'easy') ? 4 : (level === 'medium') ? 8 : 12;
    
    // اختيار إيموجي عشوائية للمستوى
    const selected = allEmojis.sort(() => Math.random() - 0.5).slice(0, pairsCount);
    currentEmojis = [...selected, ...selected]; // مضاعفة الكروت لعمل أزواج
    
    document.getElementById('level-screen').style.display = 'none';
    document.getElementById('play-screen').style.display = 'flex';
    
    // تغيير شكل الشبكة (Grid) لو المستوى صعب عشان المساحة
    const grid = document.getElementById('memory-grid');
    if(level === 'hard') grid.style.gridTemplateColumns = 'repeat(6, 1fr)';
    else grid.style.gridTemplateColumns = 'repeat(4, 1fr)';

    initGame();
}

// 4. بدء اللعب
function initGame() {
    const grid = document.getElementById('memory-grid');
    grid.innerHTML = '';
    moves = 0;
    matchedCount = 0;
    timer = 0;
    flippedCards = [];
    lockBoard = false;
    
    document.getElementById('moves').innerText = moves;
    document.getElementById('timer').innerText = timer;
    
    clearInterval(timerInterval);
    startTimer();
    
    // خلط الكروت بشكل عشوائي
    const shuffled = currentEmojis.sort(() => Math.random() - 0.5);

    shuffled.forEach((emoji) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-front">?</div>
            <div class="card-back">${emoji}</div>
        `;
        card.onclick = () => flipCard(card, emoji);
        grid.appendChild(card);
    });
}

function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        document.getElementById('timer').innerText = timer;
    }, 1000);
}

// 5. منطق اللعب (Flip & Match)
function flipCard(card, emoji) {
    if (lockBoard || card.classList.contains('flipped')) return;

    card.classList.add('flipped');
    flippedCards.push({ card, emoji });

    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('moves').innerText = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    lockBoard = true;

    if (card1.emoji === card2.emoji) {
        matchedCount += 2;
        flippedCards = [];
        lockBoard = false;
        
        if (matchedCount === currentEmojis.length) handleWin();
    } else {
        setTimeout(() => {
            card1.card.classList.remove('flipped');
            card2.card.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false;
        }, 800);
    }
}

// 6. معالجة الفوز وحفظ الأرقام القياسية
function handleWin() {
    clearInterval(timerInterval);
    
    // حفظ الرقم القياسي لو كان أقل من المسجل
    let best = localStorage.getItem('best-' + currentLevel);
    let isNewRecord = false;
    
    if (!best || timer < parseInt(best)) {
        localStorage.setItem('best-' + currentLevel, timer);
        isNewRecord = true;
    }

    // إظهار الرسالة في الـ Modal
    const winDetails = document.getElementById('win-details');
    winDetails.innerHTML = `
        <p>المستوى: <strong>${translateLevel(currentLevel)}</strong></p>
        <p>الوقت: <strong>${timer}</strong> ثانية</p>
        <p>المحاولات: <strong>${moves}</strong></p>
        ${isNewRecord ? '<p style="color: #ff2e63; font-weight: bold;">🔥 رقم قياسي جديد! 🔥</p>' : ''}
    `;
    
    document.getElementById('win-modal').style.display = 'flex';
}

function translateLevel(lvl) {
    if(lvl === 'easy') return 'سهل';
    if(lvl === 'medium') return 'متوسط';
    return 'صعب';
}