'use strict';
// node qa/under-disken.cjs [path to portable HTML or URL opening the kiosk]
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./party-browser.cjs');

const source = process.argv[2] || path.resolve(__dirname, '../dist/Kvitteringen-tak.html');
const target = /^(https?|file):/i.test(source) ? source : pathToFileURL(path.resolve(source)).href;
const key = 'leg-druk.kiosk.v1';
const names = ['Mikkel', 'Hanne', 'Jørgen', 'Astrid', 'Søren', 'Maja', 'Viggo', 'Dorthe'];
const winners = [[1, 7], [0], [0, 1], [], [2, 3], [0, 1], [4, 5], [0, 1, 2, 3, 4, 5, 6]];
const literal = 'Et <i>skilt</i> & "kaffe"';
const clean = str => str.replace(/\s+/gu, ' ').trim().toLocaleLowerCase('da-DK');

async function play(browser, spokenOnly) {
  // A separate context makes the second opt-in independent of the rematch.
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    locale: 'da-DK', reducedMotion: 'reduce', deviceScaleFactor: 1
  });
  const page = await context.newPage();
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on('pageerror', err => { errors.push(err.message); console.error(err); });
  const root = page.locator('.kiosk');
  const state = () => page.evaluate(k => {
    const data = JSON.parse(localStorage.getItem(k));
    return data.game ?? data.state ?? data;
  }, key);
  const button = (id, value) => root.locator(`[data-action="${id}"]` +
    (value === undefined ? '' : `[data-value="${value}"]`));
  const phase = async name => {
    await page.locator(`.kiosk[data-stage="${name}"]`).waitFor({ state: 'visible' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(overflow <= 1, name + ' overflows by ' + overflow + ' px');
  };
  const shot = async name => {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(__dirname, 'under-' + name + '.png'), fullPage: true, animations: 'disabled' });
  };
  // Only delay the first action after a screen change. Scores deliberately
  // bypass this helper with two consecutive taps at identical coordinates.
  let allowed = 0;
  const settle = async () => {
    const wait = allowed - Date.now();
    if (wait > 0) await page.waitForTimeout(wait);
  };
  const press = async (id, value, touch = false) => {
    await settle();
    await button(id, value)[touch ? 'tap' : 'click']();
    if (!['pick', 'guess', 'add', 'suggest', 'own-question', 'write-extra'].includes(id)) {
      allowed = Date.now() + 410;
    }
  };
  const doubleAward = async () => {
    await settle(); // Also when nobody guessed and there were no intervening taps.
    const award = button('award');
    await award.tap({ trial: true });
    const { x, y, width, height } = await award.boundingBox();
    const center = [x + width / 2, y + height / 2];
    await page.touchscreen.tap(...center);
    await page.touchscreen.tap(...center);
    allowed = Date.now() + 410;
  };
  const scores = names.map(() => 0);
  const handoff = async i => {
    await phase('handoff');
    const game = await state();
    assert.equal(game.index, i);
    assert.deepEqual(game.names, names);
    assert.deepEqual(game.scores, scores);
    assert.equal(game.rounds.length, names.length);
    assert.ok((await root.locator('.k-handoff').textContent()).includes(names[i]));
    assert.equal(await root.locator('.k-mission').count(), 0);
    return game.rounds[i];
  };
  const hidden = async mission => {
    assert.equal(await root.locator('.k-mission, .k-answer').count(), 0);
    assert.ok(!clean(await root.innerHTML()).includes(clean(mission)), 'Secret mission leaked');
  };
  const choose = async (name, value) => {
    const radio = root.locator(`input[name="${name}"][value="${value}"]`);
    await radio.locator('..').click();
    assert.ok(await radio.isChecked());
  };
  try {
    await page.goto(target);
    await phase('setup');
    await press('adult', undefined, true);
    const fields = root.locator('input[data-player]');
    for (let n = await fields.count(); n < names.length; n++) await press('add');
    assert.equal(await fields.count(), names.length);
    for (const [i, name] of names.entries()) await fields.nth(i).fill(name);
    await choose('mode', 'each');
    if (spokenOnly) await choose('variant', 'extra');
    const timer = root.locator('.k-time input[name="timed"]');
    if (await timer.isChecked()) await root.locator('.k-time').click();
    assert.ok(!(await timer.isChecked()));
    if (!spokenOnly) await shot('setup');
    await press('demo');

    for (let i = 0; i < (spokenOnly ? 1 : names.length); i++) {
      let round = await handoff(i);
      if (i === 1) {
        if (!(await button('new-slip').isVisible())) {
          await press('ready');
          await phase('secret');
        }
        await press('new-slip');
        const fresh = await handoff(i);
        assert.notEqual(fresh.scenario, round.scenario, 'Expected a new receipt for the same buyer');
        round = fresh;
      }
      await press('ready', undefined, true);
      await phase('secret');
      const mission = await root.locator('.k-mission').textContent();
      const choices = button('pick');
      assert.equal(await choices.count(), 6);
      const items = await choices.evaluateAll(nodes => nodes.slice(0, 2).map(node => node.getAttribute('aria-label')));
      if (spokenOnly) {
        assert.equal(mission, 'Gør brudesuiten klar');
        assert.deepEqual(items, ['håndjern med plys','glidecreme']);
      } else if (!i) {
        assert.match(clean(mission), /glemmekasse.*hvem fanden ejer den med sugekoppen/);
        assert.match(clean(items.join(' ')), /buttplug.*sugekop/);
        assert.match(clean(items.join(' ')), /lamineringsmaskine/);
      }
      await press('pick', 0);
      if (!i && !spokenOnly) {
        await page.reload();
        await handoff(i);
        await hidden(mission);
        await press('ready');
        await phase('secret');
        assert.equal(await button('pick', 0).getAttribute('aria-pressed'), 'true');
        assert.equal(await root.locator('.k-mission').textContent(), mission);
      }
      await press('pick', 1);
      if (!i && !spokenOnly) await shot('secret');
      await press('confirm');
      await phase('sealed');
      await hidden(mission);
      await press('tear', undefined, true);
      const extra = spokenOnly || (i + 1) % 3 === 0;
      await phase(extra ? 'extra' : 'clerk');
      await hidden(mission);
      const helper = await root.locator('.k-helper').textContent();
      const helpers = names.filter(name => helper.includes(name));
      assert.equal(helpers.length, 1, 'Expected one assistant in ' + helper);
      assert.notEqual(helpers[0], names[i]);
      if (!extra) {
        await press(i % 2 ? 'own-question' : 'suggest');
        if (!i) {
          assert.match(clean(await root.textContent()), /fem års garanti.*slide op først/);
          await shot('clerk');
        } else if (i === 1) await shot('own-question');
        await press('to-vote');
      } else if (spokenOnly) {
        await press('spoken-extra');
      } else if (i === 2) {
        await press('write-extra');
        await root.locator('#k-extra-text').fill(literal);
        await shot('write-extra');
        await press('save-extra');
      } else {
        await press('draw-extra');
      }
      await phase('vote');
      const options = () => root.locator('.k-options li').allTextContents();
      const goods = () => root.locator('.k-items').textContent();
      const before = { goods: await goods(), options: await options() };
      if (spokenOnly) assert.match(before.goods,/Varen, der blev sagt højt/);
      if (!spokenOnly && (i === 0 || i === 2)) {
        await page.evaluate(() => {
          window.dispatchEvent(new Event('blur'));
          window.dispatchEvent(new Event('pagehide'));
          document.dispatchEvent(new Event('freeze'));
        });
        await phase('vote');
        assert.deepEqual({ goods: await goods(), options: await options() }, before);
        await page.reload();
        await phase('vote');
        assert.deepEqual({ goods: await goods(), options: await options() }, before);
      }
      const persisted = (await state()).rounds[i];
      assert.equal(persisted.answer, round.answer);
      assert.deepEqual(persisted.order, round.order);
      const pos = round.order.indexOf(round.answer);
      assert.ok(pos >= 0);
      assert.equal(before.options.length, 3);
      assert.deepEqual(before.options.map(clean).map(t => t.includes(clean(mission))), round.order.map(n => n === round.answer));
      assert.equal(await root.locator('.k-mission, .k-answer').count(), 0);
      for (const item of items) assert.ok(clean(before.goods).includes(clean(item)), item);
      if (extra && !spokenOnly) assert.equal(await root.locator('.k-items li').count(), 3);
      if (i === 2) {
        assert.ok(before.goods.includes(literal), 'Receipt must print the literal string');
        assert.equal(await root.locator('.k-items i').count(), 0);
      }
      if (extra || !i) await shot(spokenOnly ? 'spoken' : ({ 0: 'vote', 2: 'written', 5: 'drawn' })[i]);
      await press('reveal', undefined, true);
      await phase('story');
      assert.equal(clean(await root.locator('.k-mission').textContent()), clean(mission));
      assert.equal(Number(await root.locator('.k-answer').textContent()), pos + 1);
      assert.equal(await root.locator('#k-seconds').textContent(), 'Fri taletid');
      if (i === 2) {
        assert.ok((await goods()).includes(literal), 'Story must print the literal string');
        assert.equal(await root.locator('.k-items i').count(), 0);
        await shot('story');
      }
      if (spokenOnly) {
        console.log('PASS spoken-extra, fresh opt-in, correct reveal');
        break;
      }
      await press('mark');
      await phase('score');
      assert.equal(await button('guess').count(), names.length - 1);
      assert.equal(await button('guess', i).count(), 0);
      for (const player of winners[i]) {
        await press('guess', player);
        assert.equal(await button('guess', player).getAttribute('aria-pressed'), 'true');
        scores[player]++;
      }
      await doubleAward();
      if (winners[i].length === names.length - 1) {
        await phase('toast');
        assert.deepEqual((await state()).scores, scores);
        await press('next');
      }
      await phase(i === names.length - 1 ? 'done' : 'handoff');
      assert.deepEqual((await state()).scores, scores);
      console.log(i + 1, names[i], extra ? 'extra' : 'clerk', helpers[0], '#' + (pos + 1), scores.join('-'));
    }
    if (!spokenOnly) {
      assert.deepEqual(scores, [4, 4, 2, 2, 2, 2, 1, 1]);
      assert.match(await root.textContent(), /delt førsteplads/i);
      const standings = await root.locator('.k-list li').allTextContents();
      assert.equal(standings.length, names.length);
      for (const [i, name] of names.entries()) {
        const row = standings.find(line => line.includes(name));
        assert.ok(row?.includes(scores[i] + ' point'), name);
        if (i < 2) assert.match(row.trim(), /^1\./);
      }
      await shot('done');
      await press('again', undefined, true);
      scores.fill(0);
      await handoff(0);
      console.log('PASS eight rounds, new-slip, two leaders, double taps, fresh rematch');
    }
    assert.deepEqual(errors, []);
  } catch (error) {
    console.error('Failure at stage', await root.first().getAttribute('data-stage', { timeout: 500 }).catch(() => '(not loaded)'));
    await shot('failure').catch(() => {});
    throw error;
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await openBrowser();
  try {
    await play(browser, false);
    await play(browser, true);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
