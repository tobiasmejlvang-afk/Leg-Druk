'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {openBrowser}=require('./party-browser.cjs');
const url=process.argv[2]||pathToFileURL(path.resolve(__dirname,'../dist/Kvitteringen-tak.html')).href;
const names=['Lise','Adam','Julie'];
const key='leg-druk.kiosk.v1';

async function run(browser) {
  const {SCENARIOS}=await import('../src/kiosk/scenarios.js');
  const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:844},locale:'da-DK',reducedMotion:'reduce'});
  const p=await context.newPage(),errors=[];
  p.setDefaultTimeout(50000);
  p.on('pageerror',err=>errors.push(err.message));
  const field=s=>p.locator(s);
  const tap=s=>field(s).tap();
  const act=id=>tap('[data-action="'+id+'"]');
  const phase=s=>field('.kiosk[data-stage='+s+']').waitFor();
  const open=()=>tap('.k-length [data-action=mix]');
  const total=field('#k-total');
  const parts=()=>field('.k-mix-row input').evaluateAll(ns=>ns.map(n=>Number(n.value)));
  const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const shot=async label=>{
    await p.evaluate(()=>document.fonts.ready);
    assert.ok(await p.evaluate(()=>innerWidth>=document.documentElement.scrollWidth));
    assert.ok(await field('.k-stepper button,.k-include,dialog,.k-round,.k-level').evaluateAll(ns=>
      ns.every(n=>n.getBoundingClientRect().height>=44&&n.scrollWidth<=n.clientWidth+1)));
    await p.screenshot({path:path.resolve(__dirname,'mix-'+label+'.png'),fullPage:true});
  };
  const checkPlan=async expected=>{
    const s=await state();
    assert.deepEqual(s.names,names);
    assert.deepEqual(s.mix,expected);
    assert.deepEqual(['cozy','cheeky','wild'].map(level=>
      s.rounds.filter(r=>SCENARIOS[r.scenario].level===level).length),expected);
    assert.equal(new Set(s.rounds.map(r=>r.scenario)).size,s.rounds.length);
  };
  const reset=async()=>{
    await act('standing');await act('reset');await act('edit');await phase('setup');
  };
  await p.goto(url);
  await phase('setup');
  await act('levels');
  await tap('dialog [data-action=level][data-value="3"]');
  for(const [i,n] of names.entries()) await field('[data-player]').nth(i).fill(n);
  await open();
  assert.deepEqual(await parts(),[2,2,2]);
  await shot('initial');
  await total.fill('11');
  assert.deepEqual(await parts(),[4,4,3]);
  await tap('[data-part="2"]');
  assert.deepEqual(await parts(),[6,5,0]);
  await total.fill('8');
  assert.deepEqual(await parts(),[4,4,0]);
  await tap('#k-cozy + button');
  await tap('.k-mix-row:nth-child(2) [data-delta="-1"]');
  assert.deepEqual(await parts(),[5,3,0]);
  assert.equal(await total.inputValue(),'8');
  await tap('[data-apply]');
  await p.reload();await phase('setup');
  assert.match(await field('.k-level').textContent(),/5 hyggelige · 3 frække/);
  await shot('chosen');
  await open();await total.fill('16');
  assert.deepEqual(await parts(),[10,6,0]);
  await tap('[data-cancel]');
  await act('start');await phase('handoff');
  await checkPlan([5,3,0]);
  await p.reload();await phase('handoff');
  await checkPlan([5,3,0]);
  const first=(await state()).rounds.map(r=>r.scenario);
  for(let i=0;i<8;i++){
    await act('skip');await act('skip-ok');
    await phase(i===7?'done':'handoff');
  }
  await p.waitForTimeout(410);
  await act('again');await phase('handoff');
  await checkPlan([5,3,0]);
  assert.ok(!(await state()).rounds.some(r=>first.includes(r.scenario)));
  console.log('PASS 5+3+0, manual edits, cancel, reload, eight skipped turns and same-team replay');
  await reset();
  await p.setViewportSize({width:320,height:640});
  await act('levels');await tap('dialog [data-action=mix]');
  assert.deepEqual(await parts(),[5,3,0]);
  for (const bad of ['0','-1','1.5','999','']) {
    await total.fill(bad);assert.ok(await field('[data-apply]').isDisabled(),bad);
  }
  await total.fill('8');
  await field('#k-cozy').fill('103');
  assert.ok(await field('[data-apply]').isDisabled());
  await field('#k-cozy').fill('0');await field('#k-cheeky').fill('0');
  assert.ok(await field('[data-apply]').isDisabled());
  await field('#k-wild').fill('1');
  await shot('small');
  await tap('[data-apply]');await act('demo');await phase('handoff');
  await checkPlan([0,0,1]);
  await p.waitForTimeout(410);
  await act('ready');await phase('secret');
  assert.equal(await field('.k-mission').textContent(),SCENARIOS[13].missions[0].text);
  await act('skip');await act('skip-ok');await phase('done');
  assert.equal(await field('.k-final .k-print span').textContent(),'1 runde');
  await p.waitForTimeout(410);
  await act('edit');await phase('setup');
  console.log('PASS single round, wild-only demo, zero, invalid inputs and small display');
  await p.setViewportSize({width:924,height:1480});
  await open();await tap('[data-part="0"]');await tap('[data-part="1"]');
  await total.fill('306');
  assert.deepEqual(await parts(),[102,102,102]);
  await shot('portrait');
  await p.setViewportSize({width:1480,height:924});
  await shot('landscape');
  await tap('[data-apply]');await act('start');await phase('handoff');
  await checkPlan([102,102,102]);
  await p.setViewportSize({width:320,height:640});
  await p.evaluate(k=>{
    const s=JSON.parse(localStorage.getItem(k));s.index=s.rounds.length-1;
    localStorage.setItem(k,JSON.stringify(s));
  },key);
  await p.reload();await phase('handoff');await shot('last');
  assert.match(await field('.k-round').textContent(),/306 \/ 306/);
  await reset();
  await field('.k-length label').last().tap();
  await act('start');await phase('handoff');
  await checkPlan([1,1,1]);
  console.log('PASS 306 unique rounds, last handoff, portrait/landscape tablet, one turn per person');
  assert.deepEqual(errors,[]);
  await context.close();
}
(async()=>{
  const browser=await openBrowser();
  try{await run(browser);}finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
