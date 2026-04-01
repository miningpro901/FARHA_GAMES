/* =========================================
   ثوابت اللعبة
   ========================================= */
const CW        = 360;    // عرض الكانفاس الداخلي
const CH        = 620;    // ارتفاع الكانفاس الداخلي
const GROUND_H  = 80;     // ارتفاع الأرض
const BIRD_X    = 70;     // موضع العصفور الأفقي (ثابت)
const BIRD_W    = 38;
const BIRD_H    = 30;
const PIPE_W    = 56;
const PIPE_GAP  = 152;    // الفتحة بين الأنابيب
const GRAVITY   = 0.30;
const JUMP      = -6.4;
const PIPE_INT  = 88;     // فريمات بين كل أنبوب وآخر

/* =========================================
   متغيرات عامة
   ========================================= */
const canvas = document.getElementById('gameCanvas');
const ctx    = canvas.getContext('2d');

let state;         // 'start' | 'playing' | 'dead'
let birdY, birdVel;
let pipes, score, frame, groundOff;
let wingAngle, deathTimer;
let clouds;
let best = parseInt(localStorage.getItem('flappyBest') || '0');

/* =========================================
   ضبط حجم الكانفاس حسب الشاشة
   ========================================= */
function sizeCanvas() {
    const vw = window.innerWidth;
    const vh = window.innerHeight - 50;   // اترك مسافة لرابط الرئيسية
    const scale = Math.min(vw / CW, vh / CH);
    canvas.style.width  = Math.floor(CW * scale) + 'px';
    canvas.style.height = Math.floor(CH * scale) + 'px';
}

/* =========================================
   تهيئة اللعبة
   ========================================= */
function gameInit() {
    canvas.width  = CW;
    canvas.height = CH;
    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);
    resetGame();
    bindInput();
    loop();
}

function resetGame() {
    birdY     = CH / 2 - 60;
    birdVel   = 0;
    pipes     = [];
    score     = 0;
    frame     = 0;
    groundOff = 0;
    wingAngle = 0;
    deathTimer = 0;
    state     = 'start';
    clouds    = [
        { x: 40,  y: 65,  s: 1.2 },
        { x: 160, y: 42,  s: 1.5 },
        { x: 270, y: 95,  s: 0.9 },
        { x: 100, y: 140, s: 0.8 },
        { x: 230, y: 160, s: 1.1 },
        { x: 330, y: 55,  s: 0.7 },
    ];
}

/* =========================================
   أحداث الإدخال
   ========================================= */
function bindInput() {
    document.addEventListener('keydown', e => {
        if (e.code === 'Space') { e.preventDefault(); handleTap(); }
    });
    document.addEventListener('touchstart', e => {
        // تجاهل النقر على رابط الرئيسية
        if (e.target.classList.contains('home-link')) return;
        e.preventDefault();
        handleTap();
    }, { passive: false });
    canvas.addEventListener('mousedown', handleTap);
}

function handleTap() {
    if (state === 'start') {
        state   = 'playing';
        birdVel = JUMP;
    } else if (state === 'playing') {
        birdVel   = JUMP;
        wingAngle = Math.PI;
    } else if (state === 'dead' && deathTimer > 35) {
        resetGame();
        state   = 'playing';
        birdVel = JUMP;
    }
}

/* =========================================
   حلقة اللعبة
   ========================================= */
function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

function update() {
    frame++;

    // الأرض تتحرك دائماً أثناء اللعب
    if (state === 'playing') {
        groundOff = (groundOff + currentSpeed() * 0.9) % 24;
    }

    // السحاب يتحرك ببطء دائماً
    clouds.forEach(c => {
        c.x -= 0.45;
        if (c.x < -130) c.x = CW + 80;
    });

    if (state === 'start') {
        // طائر يتأرجح للأعلى والأسفل
        birdY     = CH / 2 - 60 + Math.sin(frame * 0.06) * 10;
        wingAngle = frame * 0.15;
        return;
    }

    if (state === 'dead') {
        deathTimer++;
        birdVel  += GRAVITY * 1.6;
        birdY    += birdVel;
        if (birdY >= CH - GROUND_H - BIRD_H) {
            birdY   = CH - GROUND_H - BIRD_H;
            birdVel = 0;
        }
        return;
    }

    // حالة اللعب
    birdVel   += GRAVITY;
    birdY     += birdVel;
    wingAngle += 0.28;

    // توليد الأنابيب
    if (frame % PIPE_INT === 0) {
        const minTop = 70;
        const maxTop = CH - GROUND_H - PIPE_GAP - 70;
        pipes.push({
            x:      CW,
            top:    Math.floor(Math.random() * (maxTop - minTop)) + minTop,
            scored: false
        });
    }

    // تحريك الأنابيب وفحص التصادم
    const spd = currentSpeed();
    pipes = pipes.filter(p => {
        p.x -= spd;

        // نقطة
        if (!p.scored && p.x + PIPE_W < BIRD_X) {
            p.scored = true;
            score++;
            if (score > best) {
                best = score;
                localStorage.setItem('flappyBest', best);
            }
        }

        // تصادم (مع هامش)
        const bL = BIRD_X + 5,  bR = BIRD_X + BIRD_W - 5;
        const bT = birdY + 4,   bB = birdY + BIRD_H - 4;
        if (bR > p.x && bL < p.x + PIPE_W) {
            if (bT < p.top || bB > p.top + PIPE_GAP) die();
        }

        return p.x > -PIPE_W - 30;
    });

    // حدود الشاشة
    if (birdY + BIRD_H >= CH - GROUND_H) { birdY = CH - GROUND_H - BIRD_H; die(); }
    if (birdY <= 0)                       { birdY = 0; die(); }
}

function currentSpeed() {
    return Math.min(2.2 + score * 0.05, 4.0);
}

function die() {
    if (state === 'dead') return;
    state   = 'dead';
    birdVel = -4;
}

/* =========================================
   الرسم الكامل
   ========================================= */
function draw() {
    drawSky();
    drawClouds();
    pipes.forEach(drawPipe);
    drawGround();
    drawBird();

    if (state === 'playing' || state === 'dead') drawScoreHUD();
    if (state === 'start')                       drawStartScreen();
    if (state === 'dead' && deathTimer > 12)     drawGameOver();
}

/* --- السماء --- */
function drawSky() {
    const g = ctx.createLinearGradient(0, 0, 0, CH - GROUND_H);
    g.addColorStop(0,   '#64b3f4');
    g.addColorStop(0.6, '#a8d8f0');
    g.addColorStop(1,   '#c8ecff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, CW, CH - GROUND_H);
}

/* --- السحاب --- */
function drawClouds() {
    clouds.forEach(({ x, y, s }) => {
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        [
            [x,       y,        22 * s],
            [x + 26*s, y + 6*s,  17 * s],
            [x - 20*s, y + 7*s,  15 * s],
            [x + 9*s,  y - 13*s, 18 * s],
            [x - 7*s,  y - 9*s,  13 * s],
        ].forEach(([cx, cy, r]) => {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
        });
    });
}

/* --- الأنابيب --- */
function drawPipe(pipe) {
    const CAP_H = 24;
    const CAP_W = PIPE_W + 10;
    const capX  = pipe.x - 5;

    // لون الأنبوب
    const drawBody = (x, y, w, h) => {
        // جسم
        ctx.fillStyle = '#73bf2e';
        ctx.fillRect(x, y, w, h);
        // لمعة يسار
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(x + 5, y, 10, h);
        // ظل يمين
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.fillRect(x + w - 10, y, 10, h);
    };

    const drawCap = (x, y, w, h) => {
        ctx.fillStyle = '#5a9e20';
        roundRectFill(ctx, x, y, w, h, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        roundRectFill(ctx, x + 4, y + 3, w * 0.3, h - 6, 3);
    };

    // الأنبوب العلوي
    if (pipe.top > CAP_H) drawBody(pipe.x, 0, PIPE_W, pipe.top - CAP_H);
    drawCap(capX, pipe.top - CAP_H, CAP_W, CAP_H);

    // الأنبوب السفلي
    const botY = pipe.top + PIPE_GAP;
    drawCap(capX, botY, CAP_W, CAP_H);
    drawBody(pipe.x, botY + CAP_H, PIPE_W, CH - botY - CAP_H);
}

/* --- الأرض --- */
function drawGround() {
    const gY = CH - GROUND_H;

    // طبقة العشب
    ctx.fillStyle = '#7ec850';
    ctx.fillRect(0, gY, CW, 24);

    // خط فاصل داكن
    ctx.fillStyle = '#5fa832';
    ctx.fillRect(0, gY + 20, CW, 4);

    // التربة
    const dirtGrad = ctx.createLinearGradient(0, gY + 24, 0, CH);
    dirtGrad.addColorStop(0, '#e8c98a');
    dirtGrad.addColorStop(1, '#d4a96a');
    ctx.fillStyle = dirtGrad;
    ctx.fillRect(0, gY + 24, CW, GROUND_H - 24);

    // نمط التربة المتحرك
    ctx.fillStyle = 'rgba(0,0,0,0.07)';
    for (let i = 0; i < CW + 24; i += 24) {
        const x = ((i - groundOff + CW * 100) % (CW + 48)) - 24;
        ctx.fillRect(x, gY + 28, 12, 5);
    }

    // تفاصيل العشب
    ctx.fillStyle = '#6ab040';
    for (let i = 0; i < CW + 32; i += 20) {
        const x = ((i - groundOff * 0.7 + CW * 100) % (CW + 40)) - 20;
        // ثلاث شرائح عشب
        ctx.fillRect(x,     gY - 6, 3, 8);
        ctx.fillRect(x + 6, gY - 9, 3, 11);
        ctx.fillRect(x + 12, gY - 5, 3, 7);
    }
}

/* --- العصفور --- */
function drawBird() {
    const bx = BIRD_X + BIRD_W / 2;
    const by = birdY  + BIRD_H / 2;

    let angle;
    if (state === 'start') {
        angle = 0;
    } else if (state === 'dead') {
        angle = Math.min(Math.PI / 2, angle + 0.1);
        angle = Math.PI / 2;
    } else {
        angle = Math.max(-0.45, Math.min(Math.PI / 2.5, birdVel * 0.085));
    }

    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(angle);

    // الجناح (خلف الجسم)
    const wOff = Math.sin(wingAngle) * 6;
    ctx.fillStyle = '#e8900a';
    ctx.beginPath();
    ctx.ellipse(-6, 3 + wOff, 13, 7, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // الجسم
    ctx.fillStyle = '#f5c518';
    ctx.beginPath();
    ctx.ellipse(0, 0, BIRD_W / 2, BIRD_H / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // البطن (أفتح)
    ctx.fillStyle = '#fce37a';
    ctx.beginPath();
    ctx.ellipse(4, 5, 10, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // بياض العين
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(8, -4, 7, 0, Math.PI * 2);
    ctx.fill();

    // البؤبؤ
    ctx.fillStyle = '#1a1a2e';
    ctx.beginPath();
    ctx.arc(9.5, -4, 3.8, 0, Math.PI * 2);
    ctx.fill();

    // بريق العين
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(11, -5.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // المنقار
    ctx.fillStyle = '#ff8c00';
    ctx.beginPath();
    ctx.moveTo(13, -2.5);
    ctx.lineTo(21, 1);
    ctx.lineTo(13, 5.5);
    ctx.closePath();
    ctx.fill();

    // حافة المنقار
    ctx.fillStyle = '#e07000';
    ctx.beginPath();
    ctx.moveTo(13, 0.5);
    ctx.lineTo(21, 1);
    ctx.lineTo(13, 1.5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

/* --- النقاط أثناء اللعب --- */
function drawScoreHUD() {
    ctx.textAlign = 'center';
    ctx.font = 'bold 46px sans-serif';
    // ظل
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillText(score, CW / 2 + 2, 66);
    // النص
    ctx.fillStyle = 'white';
    ctx.fillText(score, CW / 2, 64);
}

/* --- شاشة البداية --- */
function drawStartScreen() {
    ctx.textAlign = 'center';

    // بطاقة شفافة
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    roundRectFill(ctx, 40, CH / 2 - 100, CW - 80, 200, 24);

    // العنوان
    ctx.font = 'bold 38px sans-serif';
    ctx.fillStyle = '#f4845f';
    ctx.fillText('فلابي بيرد', CW / 2, CH / 2 - 50);

    // أعلى نقطة
    if (best > 0) {
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = '#555';
        ctx.fillText('أعلى نقطة', CW / 2, CH / 2 - 10);
        ctx.font = 'bold 32px sans-serif';
        ctx.fillStyle = '#ffc200';
        ctx.fillText('🏆 ' + best, CW / 2, CH / 2 + 28);
    }

    // "اضغط للبدء" يومض
    const pulse = 0.55 + 0.45 * Math.abs(Math.sin(frame * 0.06));
    ctx.globalAlpha = pulse;
    ctx.font = 'bold 21px sans-serif';
    ctx.fillStyle = '#f4845f';
    ctx.fillText(best > 0 ? 'اضغط للبدء' : '🐦  اضغط للبدء', CW / 2, CH / 2 + 74);
    ctx.globalAlpha = 1;
}

/* --- شاشة Game Over --- */
function drawGameOver() {
    // خلفية شفافة مائلة للأبيض
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillRect(0, 0, CW, CH);

    // البطاقة
    const pw = CW - 60, ph = 240;
    const px = 30, py = CH / 2 - ph / 2 - 20;

    ctx.fillStyle = 'white';
    roundRectFill(ctx, px, py, pw, ph, 22);

    // ظل البطاقة
    ctx.shadowColor = 'rgba(0,0,0,0.1)';
    ctx.shadowBlur  = 20;
    ctx.fillStyle   = 'white';
    roundRectFill(ctx, px, py, pw, ph, 22);
    ctx.shadowBlur  = 0;

    // عنوان
    ctx.textAlign = 'center';
    ctx.font      = 'bold 34px sans-serif';
    ctx.fillStyle = '#e74c3c';
    ctx.fillText('انتهت اللعبة! 😢', CW / 2, py + 52);

    // فاصل
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(px + 20, py + 68, pw - 40, 2);

    // نقاطك
    ctx.font      = 'bold 15px sans-serif';
    ctx.fillStyle = '#999';
    ctx.fillText('نقاطك', CW / 2 - 65, py + 98);
    ctx.fillText('أعلى نقطة', CW / 2 + 65, py + 98);

    ctx.font      = 'bold 42px sans-serif';
    ctx.fillStyle = '#f4845f';
    ctx.fillText(score, CW / 2 - 65, py + 148);

    ctx.fillStyle = '#ffc200';
    ctx.fillText(best, CW / 2 + 65, py + 148);

    // خط فاصل عمودي
    ctx.fillStyle = '#eee';
    ctx.fillRect(CW / 2 - 1, py + 80, 2, 80);

    // رسالة رقم قياسي
    if (score > 0 && score === best) {
        ctx.font      = 'bold 16px sans-serif';
        ctx.fillStyle = '#ffc200';
        ctx.fillText('✨ رقم قياسي جديد!', CW / 2, py + 168);
    }

    // زر إعادة المحاولة
    const btnY   = py + ph - 58;
    const canTap = deathTimer > 35;
    ctx.fillStyle = canTap ? '#f4845f' : '#ddd';
    roundRectFill(ctx, px + 20, btnY, pw - 40, 48, 24);

    const pulse  = canTap ? (0.7 + 0.3 * Math.abs(Math.sin(frame * 0.07))) : 1;
    ctx.globalAlpha = pulse;
    ctx.font      = 'bold 19px sans-serif';
    ctx.fillStyle = 'white';
    ctx.fillText('اضغط للمحاولة مرة أخرى 🔄', CW / 2, btnY + 29);
    ctx.globalAlpha = 1;
}

/* =========================================
   دالة مساعدة: مستطيل بزوايا مدورة
   ========================================= */
function roundRectFill(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y,     x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h,     x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y,         x + r, y);
    ctx.closePath();
    ctx.fill();
}
