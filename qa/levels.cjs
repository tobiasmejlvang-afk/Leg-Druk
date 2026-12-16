'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./party-browser.cjs');
const url = process.argv[2] || pathToFileURL(path.resolve(__dirname, '../dist/Kvitteringen-tak.html')).href;
const names = ['Inge', 'Thomas', 'Pia'];
const key = 'leg-druk.kiosk.v1';

async function run(browser) {
  const { SCENARIOS } = await import('../src/kiosk/scenarios.js');
  const { MOODS } = await import('../src/kiosk/engine.js');
  const context = await browser.newContext({hasTouch:true, isMobile:true, locale:'da-DK',
    reducedMotion:'reduce', viewport:{width:390,height:844}});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(45000);
  const stage = name => page.locator('.kiosk[data-stage="' + name + '"]').waitFor();
  const state = () => page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const action = id => page.locator('.kiosk [data-action="' + id + '"]');
  const tap = async id => action(id).tap();
  async function capture(label) {
    await page.evaluate(()=>document.fonts.ready);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
    assert.ok(await page.locator('.k-level,.k-mood').evaluateAll(nodes =>
      nodes.every(el=>el.scrollWidth<=el.clientWidth+1 && el.getBoundingClientRect().height>=44)));
    await page.screenshot({path:path.join(__dirname, 'levels-'+label+'.png'),fullPage:true});
  }
  await page.goto(url);
  await stage('setup');
  assert.match(await action('levels').textContent(),/Hyggelige/);
  for (const [i,n] of names.entries()) await page.locator('[data-player]').nth(i).fill(n);
  await capture('phone');
  for(const [level,w,h] of [['cozy',390,844],['cheeky',924,1480],['wild',320,640],['mixed',1480,924]]) {
    await page.setViewportSize({width:w,height:h});
    await tap('levels');
    await page.locator('dialog[open]').waitFor();
    assert.equal(await action('level').count(),4);
    assert.equal(await page.locator('.k-mood[aria-pressed=true]').count(),1);
    assert.ok(await page.locator('.k-mood[aria-pressed=true] .k-check .icon').isVisible());
    await capture(level+'-menu');
    const label=MOODS[level].label;
    await action('level').filter({hasText:label}).tap();
    await page.reload();
    await stage('setup');
    assert.ok((await action('levels').textContent()).includes(label));
    await capture(level);
    await tap('start');
    await stage('handoff');
    const game=await state();
    assert.equal(game.level,level);
    assert.deepEqual(game.names,names);
    const levels = game.rounds.map(r=>SCENARIOS[r.scenario].level);
    if(level==='mixed') assert.deepEqual(levels.slice().sort(),['cheeky','cheeky','cozy','cozy','wild','wild']);
    else assert.ok(levels.every(l=>l===level));
    await page.waitForTimeout(410);
    await tap('ready');
    await stage('secret');
    const first=game.rounds[0], scene=SCENARIOS[first.scenario];
    assert.equal(await page.locator('.k-mission').textContent(),scene.missions[first.answer].text);
    assert.deepEqual(await action('pick').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('aria-label'))),scene.items);
    await page.reload();
    await stage('handoff');
    assert.equal((await state()).level,level);
    assert.equal(await page.locator('.k-mission').count(),0);
    await tap('standing');
    await tap('reset');
    await tap('edit');
    await stage('setup');
    assert.ok((await action('levels').textContent()).includes(label));
    console.log('PASS',level,w,h,levels.join(' '));
  }
  assert.deepEqual(errors,[]);
  await context.close();
}
(async()=>{
  const browser=await openBrowser();
  try { await run(browser); } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
