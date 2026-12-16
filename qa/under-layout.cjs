'use strict';
// node qa/under-layout.cjs [path to portable HTML or URL opening the kiosk]
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./party-browser.cjs');

const source = process.argv[2] || path.resolve(__dirname, '../dist/Kvitteringen-tak.html');
const target = /^(https?|file):/i.test(source) ? source : pathToFileURL(path.resolve(source)).href;
const sizes = [[320, 640], [390, 844], [924, 1480], [1480, 924]];
const players = ['Alexandertestpersonsen', 'Benediktetestpersonsen', 'Christinetestpersonsen'];
const compound = 'Specialdesignetfødselsdagslagkageudskæringsmaskinereservedelsleverandør';
const clean = str => str.replace(/[\u00ad\u200b]/g, '').replace(/\s+/gu, ' ').trim().toLowerCase();

// Check actual text lines against their containers. A page may fit the viewport
// even when overflow:hidden on a choice is concealing part of a word.
async function measure(width) {
  await document.fonts.ready;
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const issues = [];
  const root = document.querySelector('.kiosk');
  const wide = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - width;
  if (wide > 1) issues.push('document +' + wide + 'px');
  const targets = root.querySelectorAll(
    '.k-goods .k-choice, .k-items li, .k-options li, .k-helper, .k-turn h1, .k-primary, .k-guesses .k-choice, .k-round, .k-pack, [data-action="new-slip"]'
  );
  for (const el of targets) {
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height) continue;
    const desc = (el.dataset.action || el.className || el.tagName) + ' «' + el.textContent.trim().slice(0, 64) + '»';
    const paper = el.closest('.k-paper')?.getBoundingClientRect();
    const left = Math.max(0, box.left, paper?.left ?? 0);
    const right = Math.min(width, box.right, paper?.right ?? width);
    if (box.left < left - 2 || box.right > right + 2) issues.push(desc + ' crosses page or paper edge');
    let excessX = el.scrollWidth - el.clientWidth;
    let excessY = el.scrollHeight - el.clientHeight;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node; (node = walker.nextNode());) {
      if (!node.textContent.trim()) continue;
      range.selectNodeContents(node);
      for (const line of range.getClientRects()) {
        if (line.width <= 0) continue;
        excessX = Math.max(excessX, left - line.left, line.right - right);
        excessY = Math.max(excessY, box.top - line.top, line.bottom - box.bottom);
      }
    }
    // Display type can have small ascender/descender overhangs. Only count a
    // vertical overhang if the parent actually clips, not ordinary line height.
    const clipped = /hidden|clip/.test(getComputedStyle(el).overflowY);
    if (excessX > 2 || (clipped && excessY > 4)) {
      issues.push(desc + ' overflow x=' + Math.ceil(excessX) + 'px y=' + Math.ceil(excessY) + 'px');
    }
  }
  return { issues, height: document.documentElement.scrollHeight };
}

async function check(browser, extra, problems) {
  const context = await browser.newContext({
    viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true,
    locale: 'da-DK', reducedMotion: 'reduce', deviceScaleFactor: 1
  });
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  page.on('pageerror', err => problems.push('pageerror: ' + err.message));
  const root = page.locator('.kiosk');
  const button = (action, i) => root.locator('[data-action="' + action + '"]' +
    (i == null ? '' : '[data-value="' + i + '"]'));
  const phase = name => page.locator('.kiosk[data-stage="' + name + '"]').waitFor();
  const prefix = extra ? 'extra' : 'clerk';
  const shot = label => page.screenshot({
    path: path.join(__dirname, 'under-layout-' + prefix + '-' + label + '.png'),
    animations: 'disabled', fullPage: true
  });
  const inspect = async (label, capture = false) => {
    const log = [];
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const result = await page.evaluate(measure, width);
      const id = width + 'x' + height + '-' + label;
      log.push(width + '→' + result.height + 'px');
      if (result.issues.length || capture) await shot(id);
      for (const issue of result.issues) {
        const detail = prefix + '-' + id + ' ' + issue;
        problems.push(detail);
        console.error(detail);
      }
    }
    console.log(prefix, label, 'viewport width → content height', log.join(' / '));
    await page.setViewportSize({ width: 320, height: 640 });
  };
  let allowed = 0;
  const press = async (id, value) => {
    const delay = allowed - Date.now();
    if (delay > 0) await page.waitForTimeout(delay);
    await button(id, value).tap();
    // Respect the game's protection against a second tap on the next screen.
    allowed = Date.now() + (id === 'pick' ? 0 : 410);
  };
  try {
    await page.goto(target);
    await phase('setup');
    await press('adult');
    for (const [i, name] of players.entries()) await root.locator('input[data-player]').nth(i).fill(name);
    const radio = root.locator('input[name="variant"][value="' + prefix + '"]');
    await radio.locator('..').tap();
    assert.ok(await radio.isChecked());
    if (!extra) await inspect('setup', true);
    await press('demo');
    await phase('handoff');
    if (!extra) await inspect('handoff');
    await press('ready');
    await phase('secret');
    const choices = button('pick');
    assert.equal(await choices.count(), 6);
    const labels = await choices.evaluateAll(nodes => nodes.map(n => [n.getAttribute('aria-label'), n.textContent]));
    for (const [aria, visible] of labels) {
      assert.ok(aria);
      assert.equal(clean(visible), clean(aria), 'Truncated product label on ' + aria);
    }
    // The clerk demo's first pair has a bespoke question. In the other demo
    // choose the two longest visible goods to stress the printed receipt.
    const indices = extra ? labels.map((_, i) => i).sort((a, b) => labels[b][0].length - labels[a][0].length).slice(0, 2) : [0, 1];
    for (const i of indices) await press('pick', i);
    await inspect('secret', !extra);
    await press('confirm');
    await phase('sealed');
    await inspect('sealed');
    await press('tear');
    await phase(prefix);
    let written;
    if (!extra) {
      await press('suggest');
      await inspect('suggest', true);
      await press('to-vote');
    } else {
      await press('write-extra');
      const input = root.locator('#k-extra-text');
      const limit = await input.evaluate(el => el.maxLength);
      written = compound.slice(0, limit > 0 ? limit : compound.length);
      await input.fill(written);
      await inspect('write');
      await press('save-extra');
    }
    await phase('vote');
    assert.equal(await root.locator('.k-options li').count(), 3);
    assert.equal(await root.locator('.k-items li').count(), extra ? 3 : 2);
    const receipt = clean(await root.locator('.k-items').textContent());
    for (const i of indices) assert.ok(receipt.includes(clean(labels[i][0])), labels[i][0]);
    if (written) assert.ok(receipt.includes(clean(written)), 'Custom purchase missing or shortened');
    await inspect('vote', true);
    await press('reveal');
    await phase('story');
    await inspect('story');
    if (written) assert.ok(clean(await root.locator('.k-items').textContent()).includes(clean(written)));
  } catch (error) {
    await shot('failure').catch(() => {});
    throw error;
  } finally { await context.close(); }
}

(async () => {
  const browser = await openBrowser();
  const problems = [];
  try {
    for (const extra of [false, true]) await check(browser, extra, problems);
    assert.deepEqual(problems, []);
    console.log('PASS Under disken layouts: 320×640, 390×844, 924×1480, 1480×924');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
