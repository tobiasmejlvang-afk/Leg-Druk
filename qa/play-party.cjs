'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./party-browser.cjs');

const target = process.argv[2] || pathToFileURL(path.resolve(__dirname, '../dist/Kvitteringen-tak.html')).href;
const key = 'leg-druk.kiosk.v1';
const names = ['Tobias', 'Liv', 'Bo'];
const right = [[1], [2], [0], [1, 2], [0], [0, 1]];
const normalize = str => str.replace(/\s+/gu, ' ').trim().toLocaleLowerCase('da-DK');

async function play(browser) {
  const { SCENARIOS } = await import('../src/kiosk/scenarios.js');
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    locale: 'da-DK', reducedMotion: 'reduce', deviceScaleFactor: 1
  });
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on('pageerror', err => { errors.push(err.message); console.error(err); });
  const root = page.locator('.kiosk');
  const action = (id, value) => root.locator('[data-action="' + id + '"]' +
    (value === undefined ? '' : '[data-value="' + value + '"]'));
  const tap = async (id, value) => {
    // Deliberate taps across screens must clear the 380 ms guard. doubleTapAward still taps twice immediately.
    if (['ready', 'confirm', 'tear', 'reveal', 'mark', 'next', 'again'].includes(id)) await page.waitForTimeout(410);
    await action(id, value).tap();
  };
  const text = async () => normalize(await root.textContent());
  const stage = async name => {
    await page.locator('.kiosk[data-stage="' + name + '"]').waitFor({ state: 'visible' });
    const excess = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(excess <= 1, name + ' overflows by ' + excess + ' pixels');
  };
  const screenshot = async label => {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(__dirname, 'play-' + label + '.png'), fullPage: true, animations: 'disabled' });
  };
  const storage = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
  const gameOf = data => data.game ?? data.state ?? data;
  const state = async () => gameOf(await storage());
  const replaceSave = async data => {
    await page.evaluate(([k, d]) => localStorage.setItem(k, JSON.stringify(d)), [key, data]);
    await page.reload();
    await stage('vote');
  };
  const verifyHidden = async mission => {
    assert.equal(await root.locator('.k-mission').count(), 0);
    assert.ok(!normalize(await root.innerHTML()).includes(normalize(mission)), 'Hidden mission still in game markup');
  };
  const checkPublicMarkup = async () => {
    // Change only the secret answer. A public screen must be invariant even in
    // classes, hidden descendants and accessibility labels. Ignore wall time.
    const markup = async () => (await root.innerHTML()).replace(/\b\d\d?:\d\d(:\d\d)?\b/g, 'TIME');
    const original = await storage();
    const altered = structuredClone(original);
    const s = gameOf(altered);
    const r = s.rounds[s.index];
    r.answer = (r.answer + 1) % 3;
    const before = await markup();
    await replaceSave(altered);
    assert.equal((await state()).rounds[s.index].answer, r.answer);
    const after = await markup();
    await replaceSave(original);
    assert.equal(after, before, 'Public markup changed with secret answer');
    console.log('Public HTML unchanged after changing only the stored answer and reloading.');
  };
  const doubleTapAward = async () => {
    const button = action('award');
    await button.tap({ trial: true });
    const { x, y, width, height } = await button.boundingBox();
    const center = [x + width / 2, y + height / 2];
    await page.touchscreen.tap(...center);
    await page.touchscreen.tap(...center);
  };
  try {
    await page.goto(target);
    await stage('setup');
    await screenshot('setup');
    for (const [i, name] of names.entries()) await root.locator('input[data-player]').nth(i).fill(name);
    await screenshot('team');
    await tap('start');
    const scores = [0, 0, 0];
    const seen = new Set();
    for (const [i, winners] of right.entries()) {
      await stage('handoff');
      const current = await state();
      assert.equal(current.index, i);
      assert.equal(current.rounds.length, 6);
      const round = current.rounds[i];
      seen.add(round.scenario);
      const scene = SCENARIOS[round.scenario];
      const mission = scene.missions[round.answer].text;
      assert.ok((await text()).includes(normalize(names[i % 3])));
      await verifyHidden(mission);
      if (!i) await screenshot('handoff');
      await tap('ready');
      await stage('secret');
      assert.ok(normalize(await root.locator('.k-mission').textContent()).includes(normalize(mission)));
      assert.equal(await action('pick').count(), 6);
      await tap('pick', 0);
      if (!i) {
        await page.reload();
        await stage('handoff');
        await verifyHidden(mission);
        await tap('ready');
        await stage('secret');
        assert.equal(await action('pick', 0).getAttribute('aria-pressed'), 'true');
        // Deterministically simulate backgrounding without relying on headless tab lifecycle.
        await page.evaluate(() => {
          Object.defineProperty(document, 'hidden', { value: true, configurable: true });
          Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
          document.dispatchEvent(new Event('visibilitychange'));
          delete document.hidden;
          delete document.visibilityState;
          document.dispatchEvent(new Event('visibilitychange'));
        });
        await stage('handoff');
        await verifyHidden(mission);
        await tap('ready');
        await stage('secret');
        assert.equal(await action('pick', 0).getAttribute('aria-pressed'), 'true');
        await tap('pick', 5);
        await tap('pick', 5);
        assert.equal(await action('pick', 5).getAttribute('aria-pressed'), 'false');
        console.log('Reload and simulated background both protected the mission and kept the selected item.');
      }
      await tap('pick', 1);
      if (!i) await screenshot('secret');
      await tap('confirm');
      await stage('sealed');
      await verifyHidden(mission);
      if (!i) await screenshot('sealed');
      await tap('tear');
      await stage('vote');
      const receipt = normalize(await root.locator('.k-slip').textContent());
      for (const item of scene.items.slice(0, 2)) assert.ok(receipt.includes(normalize(item)), item);
      const options = (await root.locator('.k-options li').allTextContents()).map(normalize);
      assert.equal(options.length, 3);
      round.order.forEach((id, pos) => assert.ok(options[pos].includes(normalize(scene.missions[id].text))));
      assert.equal(await root.locator('.k-mission').count(), 0);
      if (!i) {
        await screenshot('vote');
        await checkPublicMarkup();
      }
      await tap('reveal');
      await stage('story');
      assert.ok(normalize(await root.locator('.k-mission').textContent()).includes(normalize(mission)));
      if (!i) await screenshot('story');
      await tap('mark');
      await stage('score');
      assert.equal(await action('guess').count(), 2);
      assert.equal(await action('guess', i % 3).count(), 0);
      for (const player of winners) {
        await tap('guess', player);
        assert.equal(await action('guess', player).getAttribute('aria-pressed'), 'true');
        scores[player]++;
      }
      if (!i) await screenshot('score');
      await doubleTapAward();
      if (winners.length === 2) {
        await stage('toast');
        if (i === 3) await screenshot('toast');
        assert.deepEqual((await state()).scores, scores);
        await tap('next');
      }
      await stage(i === 5 ? 'done' : 'handoff');
      assert.deepEqual((await state()).scores, scores);
      console.log('Round', i + 1, names[i % 3], mission, 'answer', round.order.indexOf(round.answer) + 1, 'scores', scores.join('-'));
    }
    assert.equal(seen.size, 6);
    assert.deepEqual(scores, [3, 3, 2]);
    await screenshot('done');
    for (const name of names) assert.ok((await text()).includes(normalize(name)));
    await tap('again');
    await stage('handoff');
    const rematch = await state();
    assert.deepEqual(rematch.names, names);
    assert.deepEqual(rematch.scores, [0, 0, 0]);
    assert.equal(rematch.index, 0);
    assert.deepEqual(errors, []);
    console.log('PASS', browser.version(), 'six rounds, tied leaders, six simulated touch double taps, fresh rematch, no page errors.');
  } catch (error) {
    console.error('Failure at stage', await root.first().getAttribute('data-stage', { timeout: 500 }).catch(() => '(not loaded)'));
    await screenshot('failure').catch(() => {});
    throw error;
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await openBrowser();
  try { await play(browser); } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
