/* ======================================================
   WORD CONNECT — تكوين الكلمات
   100 مستوى - ألفاظ عربية حقيقية
   ====================================================== */

/* ==================== 100 LEVELS ====================
   كل مجموعة: كلمات تشترك بحروف لبناء الكلمات المتقاطعة
   الكلمات تتدرج من 3 حروف (مستوى سهل) إلى 6+ حروف (مستوى صعب)
   ====================================================== */
const LEVELS = [
/* 01 */ ['بيت','تاب'],
/* 02 */ ['نور','ورد'],
/* 03 */ ['قمر','رمح'],
/* 04 */ ['بحر','رمل'],
/* 05 */ ['شمس','سور'],
/* 06 */ ['كتب','تعب'],
/* 07 */ ['علم','لمح'],
/* 08 */ ['جمل','ملح'],
/* 09 */ ['ذهب','هبط'],
/* 10 */ ['سمك','كمل'],
/* 11 */ ['بيت','تاب','باب'],
/* 12 */ ['نور','ورد','دار'],
/* 13 */ ['قمر','رمح','حمل'],
/* 14 */ ['شمس','سمك','كلم'],
/* 15 */ ['علم','لمس','سهل'],
/* 16 */ ['بحر','رمل','لبن'],
/* 17 */ ['كتب','تعب','بعد'],
/* 18 */ ['جبل','لجأ','قلب'],
/* 19 */ ['قلب','بلح','حلق'],
/* 20 */ ['سمك','كمل','لمس'],
/* 21 */ ['فرح','رحب','حبل'],
/* 22 */ ['نجم','جمع','علم'],
/* 23 */ ['ولد','دلو','وعد'],
/* 24 */ ['حكم','كمن','نهج'],
/* 25 */ ['طير','ربط','طلع'],
/* 26 */ ['بيت','تاب','باب','بحر'],
/* 27 */ ['نور','ورد','دار','ربط'],
/* 28 */ ['قمر','رمح','حمل','لقب'],
/* 29 */ ['شمس','سمك','كلم','ملح'],
/* 30 */ ['علم','لمس','سهل','لبن'],
/* 31 */ ['نهار','ربيع','عيون'],
/* 32 */ ['كتاب','باحث','ثبات'],
/* 33 */ ['جميل','ليمن','نجيل'],
/* 34 */ ['صباح','حديث','ثمار'],
/* 35 */ ['كبير','ربيع','عريق'],
/* 36 */ ['قمري','يرمح','حقيق'],
/* 37 */ ['سماء','ماطر','رياح'],
/* 38 */ ['نجاح','حديقة','قصيدة'],
/* 39 */ ['بيوت','توقف','فرحة'],
/* 40 */ ['قلوب','بيان','نهار'],
/* 41 */ ['نهار','ربيع','عيون','نجيل'],
/* 42 */ ['كتاب','باحث','ثبات','تراب'],
/* 43 */ ['جميل','ليمن','نجيل','لجاج'],
/* 44 */ ['صباح','حديث','ثمار','رياح'],
/* 45 */ ['كبير','ربيع','عريق','قمري'],
/* 46 */ ['سلام','مدرس','سكان','نجاح'],
/* 47 */ ['منزل','لسان','نبات','تفاح'],
/* 48 */ ['أحلام','مساء','ءاخر','رياح'],
/* 49 */ ['نجوم','مطار','ربيع','عيون'],
/* 50 */ ['جبال','لسهل','لبحر','رنهر'],
/* 51 */ ['بيت','تاب','باب','بحر','رمح','حبل'],
/* 52 */ ['نور','ورد','دار','ربط','طير','يوم'],
/* 53 */ ['قمر','رمح','حمل','لقب','بلح','حكم'],
/* 54 */ ['شمس','سمك','كلم','ملح','حبة','بكاء'],
/* 55 */ ['علم','لمس','سهل','لبن','نبع','علاج'],
/* 56 */ ['ولد','دلو','وعد','دقيق','قمر','رمح'],
/* 57 */ ['فرح','رحب','حبل','لقاء','ءاسر','رمضان'],
/* 58 */ ['نجم','جمع','علم','مدرس','سلام','محبة'],
/* 59 */ ['طير','ربط','طلع','علوم','مطار','رحلة'],
/* 60 */ ['حكم','كمن','نهج','جبال','لسان','نبات'],
/* 61 */ ['كتاب','باحث','ثبات','تراب','ربيع','عيون'],
/* 62 */ ['نهار','ربيع','عيون','نجيل','لجاج','جميل'],
/* 63 */ ['قلوب','بيوت','توقف','فرحة','حديقة','قصيدة'],
/* 64 */ ['سلام','مدرس','سكان','نجاح','حديث','ثمار'],
/* 65 */ ['أحلام','مساء','ءاسر','رياح','حديقة','قمر'],
/* 66 */ ['مطار','ربيع','عيون','نجوم','مدرسة','سلام'],
/* 67 */ ['قصيدة','شعري','يجمال','لنهار','ربيع','عيد'],
/* 68 */ ['شجرة','ثمار','رخضرة','سماء','ماطر','ربيع'],
/* 69 */ ['عصفور','رقصيد','دجميل','لسلام','محبة','بيت'],
/* 70 */ ['جبال','لسهول','لبحار','رأنهار','ربيع','عيون'],
/* 71 */ ['كتاب','باحث','ثبات','تراب','ربيع','عيون','نهار'],
/* 72 */ ['نهار','ربيع','عيون','نجيل','لجاج','جميل','لسان'],
/* 73 */ ['قلوب','بيوت','توقف','فرحة','حديقة','قصيدة','دراسة'],
/* 74 */ ['سلام','مدرس','سكان','نجاح','حديث','ثمار','رياح'],
/* 75 */ ['أحلام','مساء','ءاسر','رياح','حديقة','قمري','يرمح'],
/* 76 */ ['ريحانة','بنفسج','جداول','لساحل','لشاطئ','ءاسر'],
/* 77 */ ['بستان','نبات','تراب','بيئة','جميلة','لسان'],
/* 78 */ ['درجات','تسلسل','لمراحل','لتطور','رتقدم','مسار'],
/* 79 */ ['عصفور','رسالة','جميلة','كبيرة','صغيرة','دراسة'],
/* 80 */ ['منارة','بحيرة','جبلية','طيور','طواف','فراش'],
/* 81 */ ['تفاحة','برتقال','مشمش','عنب','رمان','جوافة'],
/* 82 */ ['مانجو','كمثرى','خوخ','جوز','بليل','ليمون'],
/* 83 */ ['شجرة','تفاح','زهور','نبات','بذور','ثمار'],
/* 84 */ ['قرنفل','بنفسج','ريحانة','زعتر','روزماري','نعناع'],
/* 85 */ ['محيط','بحر','نهر','شلال','واحة','جزيرة'],
/* 86 */ ['قاهرة','رياض','بيروت','عمان','تونس','دمشق'],
/* 87 */ ['رياضة','كرة','سباحة','دراجة','عدو','جري'],
/* 88 */ ['مكتبة','كتاب','قلم','دفتر','لوح','حقيبة'],
/* 89 */ ['أسرة','والد','والدة','أخ','أخت','أبناء'],
/* 90 */ ['ربيع','صيف','خريف','شتاء','مطر','ثلج'],
/* 91 */ ['حضارة','تاريخ','ثقافة','علوم','أدب','فنون'],
/* 92 */ ['مستشفى','طبيب','ممرضة','دواء','صيدلية','عملية'],
/* 93 */ ['طائرة','قطار','سيارة','سفينة','دراجة','مترو'],
/* 94 */ ['شمس','نور','قمر','نجوم','سحاب','سماء'],
/* 95 */ ['بحر','موج','رمل','صخور','شعاب','أسماك'],
/* 96 */ ['جبل','قمة','وادي','سهل','تلة','غابة'],
/* 97 */ ['طائر','حديقة','زهور','أشجار','أعشاش','بيضة'],
/* 98 */ ['موسيقى','آلات','إيقاع','ألحان','نغم','أغاني'],
/* 99 */ ['رسالة','حروف','كلمات','جمل','معنى','أفكار'],
/*100 */ ['كلمات','جمل','معنى','أفكار','يعبر','عن','مشاعر'],
];

/* ==================== CROSSWORD GENERATOR ====================
   اصطلاح الاتجاهات:
   - 'h' أفقي: letter[i] في (row, startCol - i)  ← العربية يمين لشمال
   - 'v' رأسي: letter[i] في (startRow + i, col)  ↓ من أعلى لأسفل
   ====================================================== */
function generateCrossword(words) {
    const grid   = new Map();
    const placed = [];

    const key = (r, c) => r + ',' + c;
    const get  = (r, c) => grid.get(key(r, c));

    function putWord(word, sr, sc, dir, wi) {
        for (let i = 0; i < word.length; i++) {
            const r = dir === 'v' ? sr + i : sr;
            const c = dir === 'h' ? sc - i : sc;
            grid.set(key(r, c), { letter: word[i], wordIdx: wi, posInWord: i });
        }
        placed.push({ word, row: sr, col: sc, dir, wordIdx: wi });
    }

    function canPut(word, sr, sc, dir, ir, ic) {
        for (let i = 0; i < word.length; i++) {
            const r = dir === 'v' ? sr + i : sr;
            const c = dir === 'h' ? sc - i : sc;
            const ex = get(r, c);
            if (ex) {
                if (r !== ir || c !== ic) return false;
                if (ex.letter !== word[i])   return false;
            }
        }
        // طرفا الكلمة يجب أن يكونا فارغَين
        if (dir === 'v') {
            if (get(sr - 1, sc) || get(sr + word.length, sc)) return false;
        } else {
            if (get(sr, sc + 1) || get(sr, sc - word.length)) return false;
        }
        return true;
    }

    // وضع الكلمة الأولى أفقياً
    putWord(words[0], 0, words[0].length - 1, 'h', 0);

    for (let wi = 1; wi < words.length; wi++) {
        const word   = words[wi];
        const newDir = placed[placed.length - 1].dir === 'h' ? 'v' : 'h';
        let   done   = false;

        for (let pi = 0; pi < placed.length && !done; pi++) {
            const pw = placed[pi];
            const nd = pw.dir === 'h' ? 'v' : 'h';

            for (let ni = 0; ni < word.length && !done; ni++) {
                for (let pli = 0; pli < pw.word.length && !done; pli++) {
                    if (word[ni] !== pw.word[pli]) continue;

                    const ir = pw.dir === 'v' ? pw.row + pli : pw.row;
                    const ic = pw.dir === 'h' ? pw.col - pli : pw.col;

                    let nr, nc;
                    if (nd === 'v') { nr = ir - ni; nc = ic; }
                    else            { nr = ir;       nc = ic + ni; }

                    if (canPut(word, nr, nc, nd, ir, ic)) {
                        putWord(word, nr, nc, nd, wi);
                        done = true;
                    }
                }
            }
        }

        if (!done) {
            // fallback: رأسي بجانب آخر كلمة
            const lp  = placed[placed.length - 1];
            const sr  = lp.dir === 'v' ? lp.row : lp.row - Math.floor(word.length / 2);
            const sc  = lp.dir === 'h' ? lp.col - lp.word.length - 1 : lp.col + 2;
            putWord(word, sr, sc, 'v', wi);
        }
    }

    // تطبيع الإحداثيات → تبدأ من (0,0)
    const allKeys = [...grid.keys()];
    const minR = Math.min(...allKeys.map(k => +k.split(',')[0]));
    const minC = Math.min(...allKeys.map(k => +k.split(',')[1]));

    const normGrid = new Map();
    for (const [k, v] of grid) {
        const [r, c] = k.split(',').map(Number);
        normGrid.set((r - minR) + ',' + (c - minC), v);
    }

    const normPlaced = placed.map(p => ({
        ...p, row: p.row - minR, col: p.col - minC,
    }));

    const allNormKeys = [...normGrid.keys()];
    const gridRows = Math.max(...allNormKeys.map(k => +k.split(',')[0])) + 1;
    const gridCols = Math.max(...allNormKeys.map(k => +k.split(',')[1])) + 1;

    return { grid: normGrid, placements: normPlaced, rows: gridRows, cols: gridCols };
}

/* ==================== GAME ==================== */
const WC = (() => {
    let currentLevel  = 0;
    let crosswordData = null;
    let foundWords    = new Set();
    let selectedNodes = [];
    let isDragging    = false;
    let pointerXY     = null;
    let circleSize    = 200;
    let levelWords    = [];
    let nodeEls       = [];  // NodeList of .letter-node

    const gridEl     = document.getElementById('crossword-grid');
    const previewEl  = document.getElementById('preview-text');
    const previewWrp = document.getElementById('word-preview');
    const circleEl   = document.getElementById('letter-circle');
    const linePath   = document.getElementById('line-path');
    const lineDot    = document.getElementById('line-dot');
    const foundRow   = document.getElementById('found-row');
    const progressF  = document.getElementById('progress-fill');
    const levelNumEl = document.getElementById('level-num');
    const winScreen  = document.getElementById('win-screen');
    const winSub     = document.getElementById('win-sub');
    const nextBtn    = document.getElementById('next-btn');
    const hintBtn    = document.getElementById('hint-btn');

    /* ─── بدء ─── */
    function start() {
        currentLevel = Math.min(
            parseInt(localStorage.getItem('wc-level') || '0'),
            LEVELS.length - 1
        );
        loadLevel(currentLevel);

        nextBtn.addEventListener('click', () => {
            currentLevel = (currentLevel + 1) % LEVELS.length;
            localStorage.setItem('wc-level', currentLevel);
            winScreen.style.display = 'none';
            loadLevel(currentLevel);
        });
        hintBtn.addEventListener('click', useHint);
    }

    /* ─── تحميل مستوى ─── */
    function loadLevel(idx) {
        gridEl.innerHTML   = '';
        foundRow.innerHTML = '';
        selectedNodes      = [];
        isDragging         = false;
        foundWords         = new Set();
        previewEl.innerText = '';
        linePath.setAttribute('d', '');
        lineDot.setAttribute('cx', '-200');

        levelNumEl.innerText = idx + 1;
        levelWords = (LEVELS[idx] || LEVELS[0]).filter(w => w && w.length >= 2);

        crosswordData = generateCrossword(levelWords);
        renderGrid();
        buildCircle();
        updateProgress();
        bindPointer();
    }

    /* ─── رسم الشبكة ─── */
    function renderGrid() {
        const { grid, rows, cols } = crosswordData;
        const avW = Math.min(window.innerWidth - 24, 420);
        const avH = Math.max(window.innerHeight * 0.36, 120);
        const cs  = Math.max(28, Math.min(
            Math.floor((avW - (cols - 1) * 4) / cols),
            Math.floor((avH - (rows - 1) * 4) / rows),
            48
        ));

        gridEl.style.setProperty('--cs', cs + 'px');
        gridEl.style.gridTemplateColumns = `repeat(${cols}, ${cs}px)`;
        gridEl.style.gridTemplateRows    = `repeat(${rows}, ${cs}px)`;
        gridEl.style.gap = '4px';

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = document.createElement('div');
                const data = grid.get(r + ',' + c);
                if (data) {
                    cell.className = 'cell hidden';
                    cell.dataset.r       = r;
                    cell.dataset.c       = c;
                    cell.dataset.letter  = data.letter;
                    cell.dataset.wordIdx = data.wordIdx;
                    cell.innerText = data.letter;
                } else {
                    cell.className = 'cell empty';
                }
                gridEl.appendChild(cell);
            }
        }
    }

    /* ─── بناء دائرة الحروف ─── */
    function buildCircle() {
        const letters = [...new Set(levelWords.join(''))];
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        circleSize = Math.max(140, Math.min(vw * 0.70, 220, vh * 0.26));

        circleEl.style.width  = circleSize + 'px';
        circleEl.style.height = circleSize + 'px';
        circleEl.querySelectorAll('.letter-node').forEach(n => n.remove());

        const nCount   = letters.length;
        const nodeSize = Math.max(32, Math.min(Math.floor(circleSize / (nCount < 5 ? 3.2 : nCount < 8 ? 4 : 5.5)), 54));
        const radius   = circleSize / 2 - nodeSize / 2 - 6;

        nodeEls = [];
        letters.forEach((letter, i) => {
            const angle = (i * 2 * Math.PI / nCount) - Math.PI / 2;
            const cx = circleSize / 2 + radius * Math.cos(angle);
            const cy = circleSize / 2 + radius * Math.sin(angle);

            const node = document.createElement('div');
            node.className      = 'letter-node';
            node.dataset.letter = letter;
            node.dataset.idx    = i;
            node.style.left     = cx + 'px';
            node.style.top      = cy + 'px';
            node.style.width    = nodeSize + 'px';
            node.style.height   = nodeSize + 'px';
            node.style.fontSize = Math.floor(nodeSize * 0.50) + 'px';
            node.innerText      = letter;
            circleEl.appendChild(node);
            nodeEls.push(node);
        });

        const svg = document.getElementById('line-svg');
        svg.setAttribute('viewBox', `0 0 ${circleSize} ${circleSize}`);
    }

    /* ─── أحداث اللمس/الفأرة ─── */
    let _boundMove, _boundUp;
    function bindPointer() {
        if (_boundMove) {
            document.removeEventListener('pointermove', _boundMove);
            document.removeEventListener('pointerup',   _boundUp);
        }
        _boundMove = onMove;
        _boundUp   = onUp;

        circleEl.addEventListener('pointerdown', onDown, { passive: false });
        document.addEventListener('pointermove', _boundMove, { passive: false });
        document.addEventListener('pointerup',   _boundUp);
    }

    function onDown(e) {
        e.preventDefault();
        const nd = hitNode(e.clientX, e.clientY);
        if (!nd) return;
        isDragging    = true;
        selectedNodes = [];
        addNode(nd);
    }

    function onMove(e) {
        if (!isDragging) return;
        e.preventDefault();
        pointerXY = { x: e.clientX, y: e.clientY };
        const nd  = hitNode(e.clientX, e.clientY);
        if (nd && !selectedNodes.includes(nd)) addNode(nd);
        drawLine();
    }

    function onUp() {
        if (!isDragging) return;
        isDragging = false;
        const word = selectedNodes.map(n => n.dataset.letter).join('');
        checkWord(word);
        clearSel();
    }

    function addNode(nd) {
        selectedNodes.push(nd);
        nd.classList.add('selected');
        previewEl.innerText = selectedNodes.map(n => n.dataset.letter).join('');
        drawLine();
    }

    function clearSel() {
        selectedNodes.forEach(n => n.classList.remove('selected'));
        selectedNodes  = [];
        previewEl.innerText = '';
        linePath.setAttribute('d', '');
        lineDot.setAttribute('cx', '-200');
    }

    function hitNode(cx, cy) {
        for (const nd of nodeEls) {
            const r = nd.getBoundingClientRect();
            const dx = cx - (r.left + r.width  / 2);
            const dy = cy - (r.top  + r.height / 2);
            if (Math.hypot(dx, dy) < r.width / 2 + 10) return nd;
        }
        return null;
    }

    /* ─── رسم الخطوط ─── */
    function drawLine() {
        if (!selectedNodes.length) return;
        const cr     = circleEl.getBoundingClientRect();
        const scale  = circleSize / cr.width;
        let d = '';

        selectedNodes.forEach((nd, i) => {
            const r = nd.getBoundingClientRect();
            const x = ((r.left + r.width  / 2) - cr.left) * scale;
            const y = ((r.top  + r.height / 2) - cr.top)  * scale;
            d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
        });

        if (isDragging && pointerXY) {
            const px = (pointerXY.x - cr.left) * scale;
            const py = (pointerXY.y - cr.top)  * scale;
            d += 'L' + px.toFixed(1) + ',' + py.toFixed(1);
            lineDot.setAttribute('cx', px.toFixed(1));
            lineDot.setAttribute('cy', py.toFixed(1));
        } else {
            lineDot.setAttribute('cx', '-200');
        }
        linePath.setAttribute('d', d);
    }

    /* ─── التحقق من الكلمة ─── */
    function checkWord(word) {
        if (!word || word.length < 2) return;

        if (levelWords.includes(word) && !foundWords.has(word)) {
            foundWords.add(word);
            revealWord(word);
            addChip(word);
            updateProgress();
            flashPreview('#4ade80');
            if (foundWords.size >= levelWords.length) setTimeout(showWin, 700);
        } else if (word.length > 1) {
            shakePreview();
        }
    }

    /* ─── كشف كلمة في الشبكة ─── */
    function revealWord(word) {
        const wi = levelWords.indexOf(word);
        if (wi < 0) return;
        const pl = crosswordData.placements.find(p => p.wordIdx === wi);
        if (!pl) return;

        for (let i = 0; i < word.length; i++) {
            const r = pl.dir === 'v' ? pl.row + i : pl.row;
            const c = pl.dir === 'h' ? pl.col - i : pl.col;
            const el = gridEl.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
            if (el) {
                const delay = i * 90;
                setTimeout(() => {
                    el.classList.remove('hidden', 'hint-cell');
                    el.classList.add('revealed');
                }, delay);
            }
        }
    }

    /* ─── إضافة شريحة الكلمة ─── */
    function addChip(word) {
        const chip = document.createElement('div');
        chip.className = 'found-chip';
        chip.innerText = word;
        foundRow.appendChild(chip);
    }

    /* ─── تحديث التقدم ─── */
    function updateProgress() {
        const pct = levelWords.length ? (foundWords.size / levelWords.length) * 100 : 0;
        progressF.style.width = pct + '%';
    }

    /* ─── تأثيرات المعاينة ─── */
    function shakePreview() {
        previewWrp.style.animation = 'none';
        void previewWrp.offsetWidth;
        previewWrp.style.animation = '';
        previewWrp.classList.remove('preview-shake');
        void previewWrp.offsetWidth;
        previewWrp.classList.add('preview-shake');
    }

    function flashPreview(color) {
        previewWrp.style.background = color;
        setTimeout(() => { previewWrp.style.background = ''; }, 350);
    }

    /* ─── تلميح ─── */
    function useHint() {
        for (const word of levelWords) {
            if (foundWords.has(word)) continue;
            const wi = levelWords.indexOf(word);
            const pl = crosswordData.placements.find(p => p.wordIdx === wi);
            if (!pl) continue;

            for (let i = 0; i < word.length; i++) {
                const r = pl.dir === 'v' ? pl.row + i : pl.row;
                const c = pl.dir === 'h' ? pl.col - i : pl.col;
                const el = gridEl.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
                if (el && el.classList.contains('hidden')) {
                    el.classList.replace('hidden', 'hint-cell');
                    return;
                }
            }
        }
    }

    /* ─── شاشة الفوز ─── */
    function showWin() {
        winSub.innerText = `اكتشفت ${foundWords.size} كلمة 🎉`;
        winScreen.style.display = 'flex';
    }

    return { start };
})();
