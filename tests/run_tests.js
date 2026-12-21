// Unit Tests for Robin Hood: Abenteuer in Sherwood
// Run with: node tests/run_tests.js

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

let passed = 0;
let failed = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`  ✅ ${name}`);
        passed++;
    } catch (err) {
        console.error(`  ❌ ${name}\n     ${err.message}`);
        failed++;
    }
}

console.log('\n🧪 Robin Hood — Unit Tests\n');

// 1. Questions pool (assets/js/questions.js)
test('questions.js defines window.QUIZ_DATA for grades 1–4 with valid items', () => {
    const qSrc = fs.readFileSync(path.join(ROOT, 'assets/js/questions.js'), 'utf8');
    const sandbox = { window: {} };
    new Function('window', qSrc)(sandbox.window);
    assert.ok(sandbox.window.QUIZ_DATA, 'QUIZ_DATA must be defined');
    for (let g = 1; g <= 4; g++) {
        const list = sandbox.window.QUIZ_DATA[g];
        assert.ok(Array.isArray(list) && list.length >= 10, `Grade ${g} should have >= 10 questions`);
        list.forEach((item, i) => {
            assert.ok(item.q && typeof item.q === 'string', `Grade ${g}[${i}] missing question text`);
            assert.ok(Array.isArray(item.options) && item.options.length >= 2, `Grade ${g}[${i}] invalid options`);
            assert.ok(item.answer >= 0 && item.answer < item.options.length, `Grade ${g}[${i}] answer index out of range`);
            assert.ok(['deutsch', 'mathe', 'sachkunde'].includes(item.subject), `Grade ${g}[${i}] invalid subject: ${item.subject}`);
        });
    }
});

// 2. Sticker book (assets/js/sticker-book.js)
test('sticker-book.js defines valid STICKER_BOOK entries', () => {
    const sSrc = fs.readFileSync(path.join(ROOT, 'assets/js/sticker-book.js'), 'utf8');
    const sandbox = { window: {} };
    new Function('window', sSrc)(sandbox.window);
    assert.ok(Array.isArray(sandbox.window.STICKER_BOOK) && sandbox.window.STICKER_BOOK.length >= 5);
    sandbox.window.STICKER_BOOK.forEach(s => {
        assert.ok(s.id && s.title && s.icon && s.stat && s.goal > 0, `Invalid sticker entry: ${JSON.stringify(s)}`);
    });
});

// 3. Levels & Assets exist on disk
test('All 4 levels have required background assets on disk', () => {
    for (let i = 1; i <= 4; i++) {
        assert.ok(fs.existsSync(path.join(ROOT, `assets/level${i}/bg.jpg`)), `Missing assets/level${i}/bg.jpg`);
    }
    for (let i = 1; i <= 3; i++) {
        assert.ok(fs.existsSync(path.join(ROOT, `assets/level${i}/exit.png`)), `Missing assets/level${i}/exit.png`);
    }
    assert.ok(fs.existsSync(path.join(ROOT, 'assets/level4/tree.jpeg')), 'Missing assets/level4/tree.jpeg');
    assert.ok(fs.existsSync(path.join(ROOT, 'assets/level4/sprite_holiday_objects.png')), 'Missing sprite_holiday_objects.png');
    assert.ok(fs.existsSync(path.join(ROOT, 'assets/general/tower.jpeg')), 'Missing general/tower.jpeg');
    assert.ok(fs.existsSync(path.join(ROOT, 'assets/level4/tower.jpeg')), 'Missing level4/tower.jpeg');
});

// 4. Core game invariants in index.html
test('No permanent villager soft-lock (uses dialogCooldown, not dialogOpened)', () => {
    assert.ok(html.includes('v.dialogCooldown = 3.5'), 'Expected dialogCooldown to prevent soft-lock');
    assert.ok(!html.includes('v.dialogOpened = true'), 'Must not permanently lock villager dialog with dialogOpened');
});

test('Villagers have solid collision (cannot walk through)', () => {
    assert.ok(html.includes('const vHalfW = 16;'), 'Expected solid villager collision half-width');
});

test('Key E interaction is fully removed', () => {
    assert.ok(!html.includes("code === 'KeyE'"), 'KeyE listener should be removed');
    assert.ok(!html.includes('id="touchTalkBtn"'), 'touchTalkBtn should be removed');
});

test('Difficulty levels include allies and starting ammo', () => {
    assert.ok(html.includes('allies: 2'), 'Easy difficulty should include 2 allies');
    assert.ok(html.includes('allies: 1'), 'Medium difficulty should include 1 ally');
    assert.ok(html.includes('allies: 0'), 'Hard difficulty should include 0 allies');
    assert.ok(!html.includes('id="startAllyRow"'), 'Separate ally selection row should be removed');
});

test('No external Google Fonts requests remain', () => {
    assert.ok(!html.includes('fonts.googleapis.com'), 'Google Fonts link should be removed');
});

test('GoatCounter script is included', () => {
    assert.ok(html.includes('codingmaster.goatcounter.com/count'), 'GoatCounter script should be present');
});

test('Mobile viewport fix (100dvh + safe-area-inset-bottom) is present', () => {
    assert.ok(html.includes('100dvh'), 'Expected 100dvh for mobile browsers');
    assert.ok(html.includes('safe-area-inset-bottom'), 'Expected safe-area-inset-bottom on touch-bar');
});

console.log(`\nResults: ${passed} passed, ${failed} failed.\n`);
process.exit(failed > 0 ? 1 : 0);
