const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

// إعدادات الشاشة
canvas.width = 320;
canvas.height = 480;

// متغيرات اللعبة
let birdY = 200;
let birdX = 50;
let velocity = 0;
let gravity = 0.25;
let jump = -4.5;
let score = 0;
let gameOver = false;

let pipes = [];
let pipeWidth = 50;
let pipeGap = 120;

// التحكم (لمس الشاشة أو مسطرة الكيبورد)
document.addEventListener('keydown', (e) => { if(e.code === 'Space') flap(); });
canvas.addEventListener('touchstart', flap);

function flap() {
    if (gameOver) return;
    velocity = jump;
}

function createPipe() {
    let topHeight = Math.random() * (canvas.height - pipeGap - 100) + 50;
    pipes.push({ x: canvas.width, top: topHeight });
}

function update() {
    if (gameOver) return;

    velocity += gravity;
    birdY += velocity;

    // تحريك الأعمدة
    if (pipes.length === 0 || pipes[pipes.length - 1].x < canvas.width - 150) {
        createPipe();
    }

    pipes.forEach((pipe, index) => {
        pipe.x -= 2;

        // اصطدام العصفور بالأعمدة
        if (birdX + 20 > pipe.x && birdX < pipe.x + pipeWidth) {
            if (birdY < pipe.top || birdY + 20 > pipe.top + pipeGap) {
                endGame();
            }
        }

        // زيادة النقاط
        if (pipe.x === birdX) {
            score++;
            scoreElement.innerText = "النقاط: " + score;
        }

        // مسح الأعمدة الخارجة من الشاشة
        if (pipe.x + pipeWidth < 0) pipes.splice(index, 1);
    });

    // اصطدام بالأرض أو السقف
    if (birdY + 20 > canvas.height || birdY < 0) endGame();

    draw();
    requestAnimationFrame(update);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // رسم العصفور (مربع أصفر مؤقتاً)
    ctx.fillStyle = "#f1c40f";
    ctx.fillRect(birdX, birdY, 25, 25);

    // رسم الأعمدة
    ctx.fillStyle = "#2ecc71";
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top); // العمود العلوي
        ctx.fillRect(pipe.x, pipe.top + pipeGap, pipeWidth, canvas.height); // السفلي
    });
}

function endGame() {
    gameOver = true;
    restartBtn.style.display = 'inline-block';
}

restartBtn.onclick = () => {
    location.reload(); // إعادة تشغيل اللعبة
};

update();