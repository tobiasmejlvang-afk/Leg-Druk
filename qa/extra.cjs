const {openBrowser}=require('./party-browser.cjs');
const assert=require('node:assert/strict');
const path=require('node:path');
const url=process.argv[2]||require('node:url').pathToFileURL(path.resolve(__dirname,'../dist/Kvitteringen-tak.html')).href;
const target='leg-druk.kiosk.v1';
(async()=>{
 const browser=await openBrowser();
 try {
  const c=await browser.newContext({viewport:{width:1480,height:924},hasTouch:true,isMobile:true,locale:'da-DK',offline:url.startsWith('file')});
  const p=await c.newPage(),errors=[],requests=[];
  p.setDefaultTimeout(45000);
  p.on('pageerror',err=>{errors.push(err.message);console.log(err.message)});
  p.on('request',req=>{if(/^http/.test(req.url())&&url.startsWith('file'))requests.push(req.url())});
  const b=(a,n)=>p.locator('[data-action="'+a+'"]'+(n==null?'':'[data-value="'+n+'"]'));
  const t=(a,n)=>b(a,n).tap();
  const phase=s=>p.locator('.kiosk[data-stage='+s+']').waitFor();
  const state=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),target);
  const field=i=>p.locator('[data-player="'+i+'"]');
  const capture=async (name,w,h)=>{
    await p.setViewportSize({width:w,height:h});
    await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({path:path.resolve(__dirname,name+'.png'),fullPage:true,animations:'disabled'});
    const dimensions=await p.evaluate(()=>[innerWidth,innerHeight,document.documentElement.scrollWidth,document.documentElement.scrollHeight]);
    console.log(name,dimensions);
    assert.ok(dimensions[0]>=dimensions[2]-1);
  };
  await p.goto(url);
  if(!url.startsWith('file')) {
    await p.locator('[data-page="packs"]').tap();
    assert.equal(await p.locator('article.pack-card').count(),5);
    await t('open-kiosk');
  }
  await phase('setup');
  await capture('s8wide',1480,924);
  await capture('s8portrait',924,1480);
  await capture('mid',768,1024);
  await capture('small',320,640);
  await capture('desktop',1366,768);
  await t('start');assert(await p.locator('#k-error').isVisible());
  await field(0).fill('Tobias');await field(1).fill('Ada');await field(2).fill('  ADA');
  await t('start');assert(await p.locator('#k-error').isVisible());
  await field(2).fill('Oskar');await t('add');await field(3).fill('Mie');await t('remove',3);
  assert.equal(await p.locator('input[data-player]').count(),3);
  await p.locator('.k-length label').last().tap();
  await p.locator('.k-time').tap();
  await p.reload();await phase('setup');
  assert.equal(await field(1).inputValue(),'Ada');
  await t('rules');await p.locator('dialog').waitFor();await p.locator('dialog [data-action=dismiss]').first().tap();
  await t('demo');await phase('handoff');
  assert.equal((await state()).rounds.length,3);assert.equal((await state()).timed,false);
  await t('ready');await phase('secret');
  assert.equal(await p.locator('.k-mission').textContent(),'Red en første date');
  assert(await b('confirm').isDisabled());await t('pick',0);assert(await b('confirm').isDisabled());await t('pick',1);
  assert(await b('pick',5).isDisabled());
  await capture('s8secret',1480,924);
  await t('confirm');await phase('sealed');
  const box=await p.locator('.k-tear').boundingBox();
  const x=box.x+36,y=box.y+55;
  const cdp=await c.newCDPSession(p);
  for(const [type,dx] of [['touchStart',0],['touchMove',67],['touchMove',135],['touchEnd',0]]) {
    await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]});
  }
  await phase('vote');
  await capture('s8vote',1480,924);
  await capture('tallvote',924,1480);
  await capture('smallvote',320,640);
  await capture('datevote',390,844);
  await t('reveal');await phase('story');assert.equal(await p.locator('#k-seconds').textContent(),'Fri taletid');
  await t('timer');assert((await state()).deadline);await p.reload();await phase('story');
  await t('inspire');await p.locator('dialog').waitFor();await p.locator('dialog [data-action=dismiss]').first().tap();
  await p.locator('#k-seconds',{hasText:'Tiden er gået'}).waitFor({timeout:25000});
  await phase('story');await t('mark');await phase('score');await t('guess',1);
  await p.reload();await phase('score');await t('skip');await t('skip-ok');await phase('handoff');
  assert.deepEqual((await state()).scores,[0,0,0]);assert.equal((await state()).index,1);
  await t('back');await b('open-kiosk').waitFor();assert.equal(await p.locator('article.pack-card').count(),5);
  await capture('pack',390,844);
  await t('open-kiosk');await phase('handoff');assert.equal((await state()).index,1);
  await t('ready');await phase('secret');await p.evaluate(()=>window.dispatchEvent(new Event('blur')));await phase('handoff');
  await t('standing');await t('reset');await t('edit');await phase('setup');
  await field(0).fill('København-Århus-Ålborg!!');
  for(let i=3;i<8;i++){await t('add');await field(i).fill('Spiller '+(i+1));}
  assert.equal(await b('add').count(),0);
  await t('start');await phase('handoff');assert.equal((await state()).rounds.length,8);
  await capture('long',320,640);
  for(let i=0;i<8;i++){
   await t('skip'); await t('skip-ok');
   await phase(i===7?'done':'handoff');
  }
  await capture('all',320,640);
  await t('back');await b('open-kiosk').waitFor();
  await p.locator('[data-action="select-pack"][data-id="classic"]').tap();await p.locator('.pack-strip').waitFor();
  assert((await p.locator('.pack-strip').textContent()).includes('Bordets klassikere'));
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
  console.log('PASS swipe, timer, overrun, example, setup, skip, reload, picker, 8 seats and old pack; external requests',requests);
 } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
