'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { openBrowser } = require('./party-browser.cjs');

// Only installed inside a disposable test context. Forward browser calls unchanged.
function observe() {
  const phase = () => document.querySelector('.kiosk')?.dataset.stage;
  const log = window.fxTest = { moves: [], paper: [], sounds: [], tap: null };
  addEventListener('click', () => { log.tap = { stage: phase(), at: performance.now() }; }, true);
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (...args) {
    const result = animate.apply(this, args);
    if (this.closest('.kiosk')) log.moves.push([phase(), this.getAttribute('class') || this.localName]);
    return result;
  };
  const fill = CanvasRenderingContext2D.prototype.fillRect;
  CanvasRenderingContext2D.prototype.fillRect = function (...args) {
    if (this.canvas.matches('.k-confetti') && !log.paper.includes(phase())) log.paper.push(phase());
    return fill.apply(this, args);
  };
  for (const type of [OscillatorNode, AudioBufferSourceNode]) {
    const start = type.prototype.start;
    type.prototype.start = function (...args) {
      const result = start.apply(this, args);
      log.sounds.push([phase(), type.name]);
      return result;
    };
  }
}

async function round(browser, url, mode) {
  const animated = mode === 'on';
  const audible = mode !== 'off';
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'da-DK',
    reducedMotion: mode === 'system' ? 'reduce' : 'no-preference'
  });
  await context.addInitScript(observe);
  const p = await context.newPage();
  p.setDefaultTimeout(45000);
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  const names = ['Ada', 'Birk', 'Cleo'];
  const root = p.locator('.kiosk');
  const button = (id, value) => root.locator('[data-action="' + id + '"]' +
    (value == null ? '' : '[data-value="' + value + '"]')).last();
  const stage = name => p.locator('.kiosk[data-stage="' + name + '"]').waitFor();
  const game = () => p.evaluate(() => JSON.parse(localStorage.getItem('leg-druk.kiosk.v1')));
  const tap = async (id, value) => {
    // Let the intentional double-tap guard expire between two different screens.
    await p.waitForFunction(() => {
      const t = window.fxTest.tap;
      return !t || t.stage === document.querySelector('.kiosk')?.dataset.stage || performance.now() - t.at > 390;
    });
    await button(id, value).tap();
  };
  const capture = async phase => {
    if (!animated) return;
    await p.waitForFunction(s => window.fxTest.paper.includes(s), phase);
    await p.screenshot({path: path.join(__dirname, 'effekt-' + phase + '.png')});
  };
  try {
    await p.goto(url);
    await stage('setup');
    for (const [i, name] of names.entries()) await root.locator('input[data-player]').nth(i).fill(name);
    if (mode === 'off') {
      await tap('rules');
      assert.equal(await button('motion').getAttribute('aria-pressed'), 'true');
      await tap('motion');
      assert.equal(await button('motion').getAttribute('aria-pressed'), 'false');
      await tap('dismiss');
      await p.reload(); // Test the saved preference from the first frame onward.
      await stage('setup');
      assert.ok(await p.locator('html.reduce-motion').count());
    }
    assert.deepEqual(await root.locator('input[data-player]').evaluateAll(list => list.map(el => el.value)), names);
    await tap('start');
    await stage('handoff');
    await tap('ready');
    await stage('secret');
    const mission = await root.locator('.k-mission').textContent();
    const before = await game();
    assert.equal(await button('audio').getAttribute('aria-label'), 'Slå lyd til');
    await tap('audio');
    assert.equal(await button('audio').getAttribute('aria-label'), 'Slå lyd fra');
    await tap('audio');
    assert.equal(await button('audio').getAttribute('aria-label'), 'Slå lyd til');
    if (audible) await tap('audio');
    assert.deepEqual(await game(), before);
    await p.evaluate(() => { window.fxTest.sounds.length = 0; });
    assert.ok(await button('confirm').isDisabled());
    await tap('pick', 0);
    await tap('pick', 1);
    assert.equal(await root.locator('[data-action="pick"]:disabled').count(), 4);
    await tap('confirm');
    await stage('sealed');
    assert.equal(await root.locator('.k-mission').count(), 0);
    await tap('tear');
    await stage('vote');
    await capture('vote');
    assert.equal(await root.locator('.k-options li').count(), 3);
    assert.equal(await root.locator('.k-mission').count(), 0);
    await tap('reveal');
    await stage('story');
    assert.equal(await root.locator('.k-mission').textContent(), mission);
    const fraction = () => p.locator('.k-timebar i').evaluate(el =>
      el.getBoundingClientRect().width / el.parentElement.getBoundingClientRect().width);
    const start = await fraction();
    await p.waitForFunction(() => /^([1-8]) s$/.test(document.querySelector('#k-seconds')?.textContent));
    const end = await fraction();
    assert.ok(start > end && end > 0 && start <= 1.001, 'Timer did not decrease');
    await tap('timer');
    assert.equal(await root.locator('#k-seconds').textContent(), 'Fri taletid');
    assert.equal(await root.locator('.k-timebar').count(), 0);
    await tap('timer');
    assert.ok(await fraction() > end);
    await tap('mark');
    await stage('score');
    await tap('guess', 1);
    await tap('guess', 2);
    await tap('award');
    await stage('toast');
    await capture('toast');
    await root.locator('.k-confetti').waitFor({ state: 'detached' });
    await tap('next');
    await stage('handoff');
    const after = await game();
    assert.deepEqual(after.names, names);
    assert.deepEqual(after.scores, [0, 1, 1]);
    assert.deepEqual(after.rounds, before.rounds);
    assert.equal(after.index, 1);
    const { moves, paper, sounds } = await p.evaluate(() => window.fxTest);
    if (animated) {
      for (const [s, cls] of Object.entries({
        setup:'k-tag', handoff:'img', secret:'k-scan', sealed:'k-sheet',
        vote:'k-slip', story:'k-answer', score:'k-check', toast:'img'
      })) assert.ok(moves.some(([stage, target]) => stage === s && target.includes(cls)), 'Missing effect ' + s);
      assert.deepEqual(paper, ['vote', 'toast']);
    } else {
      assert.deepEqual(moves, []);
      assert.deepEqual(paper, []);
    }
    if (audible) {
      for (const stage of ['secret', 'sealed', 'vote', 'story', 'score', 'toast'])
        assert.ok(sounds.some(([s]) => s === stage), 'No audio node for ' + stage);
    } else assert.deepEqual(sounds, []);
    assert.deepEqual(errors, []);
    console.log('PASS', mode, {animations: moves.length, paper, audioNodes: sounds.length, timer: [start, end], scores: after.scores});
  } catch (error) {
    console.error(mode, await p.evaluate(() => window.fxTest).catch(() => null), errors);
    throw error;
  } finally { await context.close(); }
}

(async () => {
  const url = process.argv[2] || require('node:url').pathToFileURL(path.resolve(__dirname, '../dist/Kvitteringen-tak.html')).href;

  const browser = await openBrowser();
  try {
    for (const mode of ['on', 'off', 'system']) await round(browser, url, mode);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
