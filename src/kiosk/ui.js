import { MOODS, LEVELS, LIMIT, preview, sum, validMix, newGame, publicSlip, restore, step, currentScene, missionFor, questionFor } from './engine.js';
import { UNDER_CARDS, EXTRAS } from './under-disken.js';
import { openMixer, roundText } from './mixer.js';
import { SCENARIOS } from './scenarios.js';
import { celebrate, motionAllowed } from './effects.js';

const KEY = 'leg-druk.kiosk.v1';
const DRAFT = KEY + '.setup';
const BON = './public/bon.webp';
const picture = `<img src="${BON}" width="680" height="680" alt="" draggable="false">`;
const num = n => String(n).padStart(2, '0');

// Some mobile browsers have no Danish hyphenation dictionary. Offer breaks
// at compound boundaries on the narrow keys only. Keep the receipt unaltered.
const compounds = new Map(`
  engangs-regnfrakke lakrids-snører toilet-ruller farve-blyanter vingummi-bamser
  strømpe-bukser mikro-fiberklud vingummi-ringe chokolade-muffin cappuc-cinoer
  krydsords-blad selv-klæbende mint-pastiller gummi-handsker hals-pastiller
  våd-servietter engangs-skraber mentol-tyggegummi affalds-poser chokolade-sovs
  papir-lomme-tørklæder papir-servietter chokolade-bar salmiak-bolsjer lomme-tørklæder
  vingummi-mænd honning-pastiller dannebrogs-flag pilot-briller bil-nøglering
  appelsin-juice affalds-sække bade-håndklæde ægge-sandwich marcipan-brød fersken-ringe
  hår-elastikker vingummi-tænder mint-chokolade pebermynte-te gummi-handske
  cocktail-pølser tændstik-æske mini-romkugle tand-stikkere nylon-strømper
  engangs-kamera sko-snørebånd øjenbryns-blyant husholdnings-film bolig-annoncer engangs-handsker
  hus-holdnings-snor fiske-frikadelle sadel-overtrækker jordbær-marmelade chokolade-knapper
  chokolade-linser pap-tallerkener kranse-kage-stænger hylde-blomst-saft appelsin-sodavand
  jordbær-syltetøj lykønsknings-kort chokolade-sauce hindbær-snitter sol-sikke-kerner
  vingummi-hjerter chokolade-stang engangs-håndvarmer fiske-frikadeller chokolade-mønter
  krydsords-blyant chokolade-hjerter klistermærke-ark bogstav-lakrids
  trekant-sandwich lakrids-konfekt kranse-kage-stykke kondolence-kort hånd-ventilator mini-marshmallows
  køleskabs-magnet pålægs-chokolade sodavands-flaske bordtennis-bolde opvaske-børster
  lakrids-stænger rugbrøds-boller chokolade-plade chokolade-frøer sikkerheds-nåle
  mynte-pastiller grøntsags-sandwich chokolade-croissant oplader-ledning aluminiums-folie
  indretnings-blad arbejds-handsker papir-tallerken franskbrøds-bolle kartoffel-kager
  kartoffel-chips fødselsdags-kort sukker-stjerner
  laminerings-maskine label-printer kabel-bindere glide-creme kønummer-display stempel-pude
  reklamations-ret batteri-pakke engangs-kamera fødselsdags-lys
`.trim().split(/\s+/).map(word => [word.replaceAll('-', ''), word.replaceAll('-', '&shy;')]));
const keyLabel = item => item.split(' ').map(word => compounds.get(word) ?? word).join(' ');

export function createKiosk({app, storage, btn, icon, esc, toast, team, hasSound, toggleSound, hasMotion, toggleMotion, leave}) {
  let game, draft, active = false, volatile = false, tickId, drag, lastTap;
  const read = key => { try { return storage.getItem(key); } catch { volatile = true; return null; } };
  function write(key, value) {
    try { storage.setItem(key, JSON.stringify(value)); }
    catch {
      volatile = true;
      toast('Lagring er slået fra. Hold spillet åbent, så I ikke mister jeres point.');
    }
  }
  function setup(names = [], mode = 'six', timed = true, level = 'cozy', options = {}) {
    names = names.slice(0,8);
    while (names.length < 3) names.push('');
    const mix = level==='custom' && validMix(options.mix) ? options.mix : null;
    if (!mix && (typeof level !== 'string' || !Object.hasOwn(MOODS,level))) level = 'mixed';
    const data = {names, mode, timed, level, mix, amount:options.amount, pack:'base', variant:'mixed'};
    if (!['six','each','custom'].includes(mode) || !preview(data,names.length)) data.mode='six';
    return data;
  }
  function loadDraft() {
    try {
      const d = JSON.parse(read(DRAFT));
      if (Array.isArray(d?.names) && d.names.every(n => typeof n === 'string' && n.length <= 24))
        return setup(d.names, d.mode, d.timed !== false, d.pack==='base'?d.level:'cozy', d);
    } catch { /* Start on an empty slip after a bad save. */ }
    const names = team();
    return setup(names.length <= 8 ? names : []);
  }
  const action = (id, label, ico = '', css = '', attrs = '') =>
    btn(id, label, ico, 'button k-btn ' + css, 'type="button" ' + attrs);
  const primary = (id, label, attrs = '') => action(id, label + icon('arrow'), '', 'k-primary', attrs);
  const check = () => `<span class="k-check">${icon('check')}</span>`;
  const heading = label => `<h1 tabindex="-1">${label}</h1>`;
  const buyer = () => esc(game.names[game.index % game.names.length]);
  const tag = `<span class="k-tag">tak!</span>`;

  function card() {
    const saved = volatile ? game : restore(read(KEY));
    return `<article class="selection-card pack-card k-card">
      <div class="pack-card-art">${picture}<strong>Kvitteringen,<br>${tag}</strong></div>
      <div class="pack-card-body"><span class="eyebrow">DØGNKIOSKEN · 18+</span>
        <h2>Kvitteringen, tak!</h2><p>To varer og tre forklaringer. Kan I gætte, hvad indkøberen er ude på?</p>
        <div class="pack-meta"><span>${icon('cards')} ${SCENARIOS.length + UNDER_CARDS.length} scenarier</span><span>${icon('users')} 3–8 spillere</span></div>
        ${btn('open-kiosk', saved ? (saved.stage === 'done' ? 'Se resultat' : 'Fortsæt spillet') : 'Spil med pakken', 'arrow', 'button primary')}
      </div></article>`;
  }

  function header() {
    const playing = game && game.stage !== 'done';
    return `<header class="k-bar">
      ${playing && game.stage!=='toast'
        ? action('new-slip','Ny bon','','k-redraw',`data-value="${game.revision||0}" title="Nyt kort til samme indkøber uden point"`)
        : action('back','<span>Spilpakker</span>','back','k-link','aria-label="Tilbage til spilpakker"')}
      ${playing ? `<button type="button" class="k-round" data-action="standing" aria-label="Runde ${game.index+1} af ${game.rounds.length}. Se stillingen">${icon('trophy')} Runde ${game.index+1} / ${game.rounds.length}</button>`
        : `<div class="k-brand">Druk!<span>Når festen skal have et pift!</span></div>`}
      <div class="k-tools">
        ${action('audio','',hasSound() ? 'volume' : 'mute','k-link',`aria-label="${hasSound()?'Slå lyd fra':'Slå lyd til'}"`)}
        ${action('rules','<span>Spilleregler</span>','book','k-link','aria-label="Spilleregler"')}
      </div></header>`;
  }
  function inputRow(name, i) {
    const removable = draft.names.length > 3;
    return `<div class="k-person">
      <label for="p-${i}">${num(i+1)}</label>
      <input id="p-${i}" data-player="${i}" value="${esc(name)}" maxlength="24" autocomplete="off" autocapitalize="words"
        enterkeyhint="${i < draft.names.length-1 ? 'next' : 'done'}" placeholder="Spiller ${i+1}" aria-label="Spiller ${i+1}">
      ${removable ? action('remove','','close','k-remove',`data-value="${i}" aria-label="Fjern spiller ${i+1}"`) : ''}
    </div>`;
  }
  const recipe = () => preview(draft,Math.max(3,draft.names.filter(n=>n.trim()).length));
  const describeMix = mix => mix.map((n,i)=>{
    const word = n===1 ? ['hyggelig','fræk','grænseoverskridende'][i] : MOODS[LEVELS[i]].label.toLowerCase();
    return n ? n+' '+word : '';
  }).filter(Boolean).join(' · ');
  function levelLabel() {
    const mix = recipe();
    if (draft.level==='custom') {
      return `<span><small>Egen blanding · ${roundText(sum(mix))}</small><strong>${describeMix(mix)}</strong></span><b>Skift ${icon('arrow')}</b>`;
    }
    const mood = MOODS[draft.level];
    const count = SCENARIOS.filter(s => draft.level === 'mixed' || s.level === draft.level).length;
    const title = draft.level === 'mixed' ? 'Blandet · alle niveauer' : mood.label;
    return `${icon(mood.icon)}<span><small>Missioner · ${count} scenarier</small>${title}</span><b>Skift ${icon('arrow')}</b>`;
  }
  function demoLabel() {
    if (draft.pack==='under') return draft.variant==='extra' ? 'Prøv brudesuiten' : 'Prøv kortet med sugekoppen';
    const level = draft.level==='custom' ? LEVELS[recipe().findIndex(Boolean)] : draft.level;
    if (level === 'cheeky') return 'Prøv eksemplet med desserten';
    if (level === 'wild') return 'Prøv eksemplet fra swingerklubben';
    return 'Prøv eksemplet med en første date';
  }
  const choices = Object.keys(MOODS);
  function chooseLevel() {
    modal('Vælg missioner', `<div class="k-moods">${choices.map((key,i) => {
      const {label, hint, icon: symbol} = MOODS[key];
      return action('level', `${icon(symbol)}<span>${label}<small>${hint}</small></span>${check()}`,'','k-mood',
        `data-value="${i}" aria-pressed="${draft.level === key}"`);
    }).join('')}</div>${action('mix','Bland selv','dice','k-blend','aria-haspopup="dialog"')}`);
  }
  function openBlend() {
    openMixer(app.querySelector('.kiosk'), recipe(), icon, mix=>{
      draft.mode='custom';
      draft.amount=sum(mix);
      draft.level='custom';
      draft.mix=mix;
      write(DRAFT,draft);
      draw(true);
      app.querySelector('.k-length [data-action="mix"]').focus({preventScroll:true});
    });
  }
  function refreshSetup() {
    app.querySelector('[data-action="demo"]').textContent=demoLabel();
    if (draft.pack==='under') return;
    app.querySelector('[data-action="levels"]').innerHTML=levelLabel();
    const custom = app.querySelector('.k-length [data-action="mix"]');
    custom.setAttribute('aria-pressed',String(draft.mode==='custom'));
    custom.textContent=draft.mode==='custom' ? roundText(draft.amount) : 'Vælg selv';
  }
  const stamp = '<span class="k-under-stamp">UNDER DISKEN</span>';
  function variants() {
    const choices = [
      ['mixed','Begge korttyper','Ekstravare hver tredje runde'],
      ['clerk','Forklar det lort','Ét spørgsmål fra ekspedienten'],
      ['extra','Kunden har selv medbragt …','En ekstra vare på hver bon']
    ];
    return `<fieldset class="k-variants"><legend>Korttype</legend>${choices.map(([id,label,hint])=>
      `<label><input type="radio" name="variant" value="${id}" ${draft.variant===id?'checked':''}>
        <span>${label}<small>${hint}</small></span></label>`).join('')}</fieldset>`;
  }
  function startPage() {
    const adult = draft.pack==='under';
    return `<div class="k-intro">
      <div class="k-art">${picture}
        <h1 tabindex="-1">Kvitteringen, <span class="k-line">${tag}</span></h1>
      </div>
      <p>To varer. Tre forklaringer.<br>Kan I gætte den hemmelige mission?</p>
      ${adult ? stamp : ''}
      <div class="k-stock">${adult ? `${UNDER_CARDS.length} scenarier · ${EXTRAS.length} ekstravarer` : `${SCENARIOS.length} scenarier · ${SCENARIOS.length*3} missioner`}</div>
    </div>
    <div class="k-sheet"><form class="k-paper k-form">
      <div class="k-formtop"><h2>Hvem er med?</h2><span>3–8 spillere · 18+</span></div>
      <div class="k-names">${draft.names.map(inputRow).join('')}</div>
      ${draft.names.length < 8 ? action('add','Tilføj spiller','plus','k-add') : ''}
      <div class="k-packs" role="group" aria-label="Vælg pakke">
        ${action('base','Grundpakken','','k-pack',`aria-pressed="${!adult}"`)}
        ${action('adult','Under disken · 18+','','k-pack',`aria-pressed="${adult}"`)}
      </div>
      ${adult ? variants() : action('levels',levelLabel(),'','k-level','aria-haspopup="dialog"')}
      <fieldset class="k-length"><legend>Antal runder</legend>
        <div class="${adult?'k-two':''}">${[['six','6 runder'],['each','Én tur til hver']].map(([value,label]) =>
          `<label><input type="radio" name="mode" value="${value}" ${draft.mode===value?'checked':''}><span>${label}</span></label>`).join('')}
          ${adult ? '' : action('mix',draft.mode==='custom'?roundText(draft.amount):'Vælg selv','','k-choose',
            `aria-pressed="${draft.mode==='custom'}" aria-haspopup="dialog" aria-label="Vælg antal runder og bland selv"`)}
        </div>
      </fieldset>
      <label class="k-time">${icon('clock')} 10 sekunders taletid<input type="checkbox" role="switch" name="timed" ${draft.timed?'checked':''}><span></span></label>
      <div id="k-error" role="alert" hidden></div>
      <button class="button k-btn k-primary" type="submit" data-action="start">Start spillet ${icon('arrow')}</button>
      <div class="k-bottom">${action('demo',demoLabel(),'','k-link')}</div>
    </form></div>`;
  }
  function shopping() {
    const scene = currentScene(game), count = game.picked.length;
    return `<div class="k-secret">
      <div class="k-mini">${icon('shield')} Kun for ${buyer()}</div>
      ${heading(`<span class="k-mission">${esc(missionFor(game).text)}</span>`)}
      <p>Vælg to varer, du kan forklare bagefter.</p>
      <div class="k-goods">${scene.items.map((item, i) => {
        const picked = game.picked.includes(i);
        return action('pick',check()+`<span>${keyLabel(item)}</span>`,'','k-choice',
          `data-value="${i}" aria-label="${esc(item)}" aria-pressed="${picked}" ${!picked && count===2 ? 'disabled' : ''}`);
      }).join('')}</div>
      <div class="k-hint" role="status">${count} af 2 valgt${count ? ' · Tryk igen for at fjerne' : ''}</div>
      ${primary('confirm','Godkend køb',count===2?'':'disabled')}
    </div>`;
  }
  function goods(items) {
    return `<ul class="k-items">${items.map(item => `<li><span>1 ×</span> <bdi>${esc(item)}</bdi></li>`).join('')}</ul>`;
  }
  function slipTop() {
    return `<div class="k-print">${game.pack==='under' ? stamp : '<b>Døgnkiosken</b>'}<span>Bon nr. ${num(game.index+1)}</span></div>`;
  }
  function sealed() {
    return `<div class="k-sealed">
      ${heading('Købet er i hus!')}
      <p>Din mission er skjult. Stryg hen over bonen, og vend så skærmen mod bordet.</p>
      <div class="k-printer"><div class="k-tear">
        <div class="k-sheet"><div class="k-paper">${slipTop()}
          ${goods(game.picked.map(i => currentScene(game).items[i]))}
          <div class="k-barcode" aria-hidden="true"></div>
          <div class="k-drag">Stryg her ${icon('arrow')}</div>
        </div></div>
      </div></div>
      ${primary('tear','Riv bonen af')}
    </div>`;
  }
  function counter() {
    const clerk = game.stage==='clerk';
    const name = esc(game.names[game.rounds[game.index].helper]);
    const who = `<strong class="k-helper">${name}</strong>`;
    const question = game.question==='suggest'
      ? `<p>${who}, her er et forslag</p><blockquote>“${esc(questionFor(game))}”</blockquote>`
      : `<p>${who}, stil dit eget spørgsmål højt.</p>`;
    const actions = clerk ? (game.question
      ? `${question}<p>${buyer()}, svar uden at røbe missionen.</p>${primary('to-vote','Videre til afstemning')}`
      : `<p>${who} er ekspedient. Stil ${buyer()} ét mistænksomt spørgsmål om købet.</p>
        ${primary('suggest','Se et forslag')}
        ${action('own-question','Jeg har et værre spørgsmål','','k-alternative')}`)
      : `<p>${who}, tilføj én vare. ${buyer()} skal forsvare alle tre, når vi har stemt.</p>
        ${primary('draw-extra','Træk en lortevare')}
        ${action('write-extra','Skriv noget værre','','k-alternative')}
        ${action('spoken-extra','Sig den højt','','k-alternative')}`;
    return `<div class="k-sheet"><article class="k-paper k-slip k-desk">
      ${slipTop()}${goods(publicSlip(game).items)}
      ${heading(clerk?'Forklar det lort':'Kunden har selv medbragt …')}
      ${actions}
    </article></div>`;
  }
  // The vote template only receives the printed shopping list and unmarked options.
  function vote({items, options}) {
    return `<div class="k-sheet"><article class="k-paper k-slip">${slipTop()}${goods(items)}
      ${heading('Hvad var missionen?')}
      <ol class="k-options${options.some(t=>t.length>70)?' k-long':''}">${options.map((text,i)=>`<li><b>${i+1}</b><span>${esc(text)}</span></li>`).join('')}</ol>
      <p>Alle undtagen ${buyer()} stemmer samtidig.<br><strong>Vis 1, 2 eller 3 fingre, eller sig pas.</strong></p>
    </article></div>${primary('reveal','Afslør')}`;
  }
  function story() {
    const r = game.rounds[game.index], mission = missionFor(game);
    const number = r.order.indexOf(r.answer)+1;
    return `<div class="k-story">
      <div class="k-mini">${buyer()}, ${game.extra?'forklar alle tre varer!':'forsvar dit køb!'}</div>
      ${heading(`<span class="k-answer">${number}</span><span class="k-mission">${mission.text}</span>`)}
      <div class="k-sheet"><div class="k-paper">${goods(publicSlip(game).items)}
        <div class="k-counter">
          <div id="k-seconds" role="timer">${game.timed?'10 s':'Fri taletid'}</div>
          ${action('timer',game.timed?'Slå timer fra':'Start 10 sekunder','clock','k-link')}
        </div>
        ${game.timed ? '<div class="k-timebar" aria-hidden="true"><i></i></div>' : ''}
        <p>En god røverhistorie må gerne gå over tid.</p>
      </div></div>
      ${primary('mark','Giv point')}
      ${action('inspire',game.pack==='under'?'Lidt inspiration':'Se to bud på et køb','sparkles','k-link')}
    </div>`;
  }
  function scoring() {
    const n = game.guessed.length;
    return `<div class="k-score">${heading('Hvem gættede rigtigt?')}
      <p>Værten markerer de rigtige gæt. Ét point til hver.</p>
      <div class="k-guesses">${game.names.map((name,i)=>i===game.index%game.names.length?'':
        action('guess',`${check()}<span>${esc(name)}</span><b>${game.guessed.includes(i)?'+1':''}</b>`,'','k-choice',
          `data-value="${i}" aria-pressed="${game.guessed.includes(i)}"`)).join('')}</div>
      ${primary('award',n ? `Godkend point (${n})` : 'Godkend uden point',`data-value="${game.index}"`)}
    </div>`;
  }
  function table() {
    let place = 0, prev;
    return `<ol class="k-list">${game.names.map((name,i)=>({name,points:game.scores[i]}))
      .sort((a,b)=>b.points-a.points).map(({name,points},i)=>{
        if (points!==prev) place=i+1;
        prev=points;
        return `<li><span>${place}.</span> ${esc(name)} <b>${points} point</b></li>`;
      }).join('')}</ol>`;
  }
  function stage() {
    switch(game.stage) {
      case 'handoff': return `<div class="k-handoff">${picture}
        ${heading(`Giv telefonen til <strong>${buyer()}</strong>`)}
        <p>Sørg for, at kun du kan se skærmen.</p>
        ${primary('ready','Jeg er klar')}</div>`;
      case 'secret': return shopping();
      case 'sealed': return sealed();
      case 'clerk': case 'extra': return counter();
      case 'vote': return vote(publicSlip(game));
      case 'story': return story();
      case 'score': return scoring();
      case 'toast': return `<div class="k-handoff">${picture}${heading('Alle gættede rigtigt!')}
        <p>${buyer()} kan byde på en fællesskål. Øl, sodavand eller et løftet glas er lige godt. Det er altid okay at sige pas.</p>
        ${primary('next',game.index+1===game.rounds.length?'Se resultat':'Næste runde')}</div>`;
      case 'done': {
        const leaders = game.names.filter((_,i)=>game.scores[i]===Math.max(...game.scores));
        return `<div class="k-sheet"><article class="k-paper k-final">${icon('trophy')}
          ${heading(leaders.length===1 ? esc(leaders[0])+' vinder!' : 'Delt førsteplads!')}
          ${table()}<div class="k-print"><b>Tak for i aften!</b><span>${roundText(game.rounds.length)}</span></div>
        </article></div>${primary('again','Spil igen med samme hold')}
        ${action('edit','Skift missioner, hold eller spillængde','users','k-link')}`;
      }
    }
  }

  function updateTimer() {
    const field = app.querySelector('#k-seconds');
    if (!field || !game?.deadline) return;
    const remaining = Math.max(0,game.deadline-Date.now());
    const left = Math.ceil(remaining/1000);
    const label = left ? left+' s' : 'Tiden er gået';
    if (field.textContent !== label) field.textContent = label;
    const fill = app.querySelector('.k-timebar i');
    fill.style.transform = `scaleX(${Math.min(1,remaining/10000)})`;
    fill.classList.toggle('k-last', left<=3);
    if (!left) clearInterval(tickId);
  }
  function draw(stay = false) {
    clearInterval(tickId);
    drag = null;
    const phase = game?.stage || 'setup';
    const skip = game && !['done','toast'].includes(phase);
    app.innerHTML = `<div class="kiosk" data-stage="${phase}" data-pack="${(game||draft).pack==='under'?'under':'base'}">${header()}
      ${volatile ? '<p class="k-warning">Lokal lagring er slået fra. Hold spillet åbent.</p>' : ''}
      <main class="${game?'k-turn':'k-start'}">
        ${game ? stage() : startPage()}
        ${skip ? `<footer class="k-escape">${action('back','Spilpakker','back','k-link')}${action('skip','Spring runden over','arrow','k-link k-skip')}</footer>` : ''}
      </main></div>`;
    if (game?.deadline) {
      tickId = setInterval(updateTimer,200);
      updateTimer();
    }
    if (!stay) {
      window.scrollTo(0,0);
      app.querySelector('h1')?.focus({preventScroll:true});
    }
  }
  function modal(title, content, ok = '', label = '') {
    app.querySelector('dialog')?.remove();
    const dialog = document.createElement('dialog');
    dialog.className = 'modal k-modal';
    dialog.setAttribute('aria-labelledby','k-title');
    dialog.innerHTML = `<div class="k-dialoghead"><h2 id="k-title">${title}</h2>
      ${action('dismiss','','close','k-link','aria-label="Luk"')}</div>${content}
      ${ok ? primary(ok,label,`data-value="${game.index}"`) : ''}
      ${action('dismiss',ok?'Annuller':'Tilbage til spillet','','k-dismiss')}`;
    app.querySelector('.kiosk').append(dialog);
    dialog.onclose = () => dialog.remove();
    dialog.showModal();
  }
  function rules() {
    const mood = MOODS[(game||draft).level ?? 'cozy'];
    const detail = mood ? `<b>${mood.label}.</b> ${mood.hint}` :
      `<b>Egen blanding</b> · ${describeMix(game?.mix ?? recipe())}.`;
    const adult = (game||draft).pack==='under';
    const intro = adult ? '<b>Under disken · 18+</b> Alt er opdigtet. I vælger selv, hvor grov historien bliver.' :
      detail+' Brug »Vælg selv« til at blande niveauer og tilpasse antallet af runder.';
    modal('Spilleregler',`<p>${intro} Ved genkamp fortsætter I med ubrugte kort.</p>
    <ol class="k-rules">
      <li>Giv telefonen til indkøberen. Kun indkøberen må se missionen og vælge to varer.</li>
      <li>Godkend købet og riv bonen af. Vend nu skærmen mod bordet.</li>
      ${adult?'<li>Ekspedienten stiller ét spørgsmål. Svar uden at afsløre missionen. På kort med en ekstra vare får en anden i stedet lov at sætte en tredje ting på bonen.</li>':''}
      <li>Alle andre viser samtidig 1, 2 eller 3 fingre for deres bud. Man kan altid sige pas.</li>
      <li>Afslør missionen. Indkøberen forsvarer købet med sin bedste røverhistorie. Timeren er frivillig.</li>
      <li>Værten giver ét point for hvert rigtigt gæt. Gætter alle rigtigt, kan indkøberen udbringe en frivillig fællesskål.</li>
    </ol><p>»Ny bon« giver samme indkøber et nyt kort uden point. »Spring runden over« giver turen videre. Øl, sodavand og et løftet glas er lige gode.</p>
    ${action('motion',hasMotion()?'Slå animationer fra':'Slå animationer til','sparkles','k-dismiss',`aria-pressed="${hasMotion()}"`)}
    ${game && game.stage!=='done' ? action('reset','Start et nyt spil','users','k-dismiss') : ''}`);
  }
  function commit(next, sameScreen = false) {
    if (!next || next === game) return;
    game = next;
    // The persisted phase is never private. Even a crash must resume at handoff.
    write(KEY,step(game,'hide'));
    draw(sameScreen);
  }
  function start(demo) {
    try {
      const names = draft.names.map(n=>n.trim()).filter(Boolean);
      const next = newGame(names,draft.mode,draft.timed,demo,draft.level,{
        pack:draft.pack, variant:draft.variant, amount:draft.amount, mix:draft.level==='custom' ? recipe() : null
      });
      write(DRAFT,setup(names,draft.mode,draft.timed,draft.level,next));
      commit(next);
      celebrate(app.querySelector('.kiosk'),'pass',false);
    } catch (error) {
      const box = app.querySelector('#k-error');
      box.hidden = false;
      box.textContent = error.message;
      const seen = new Set();
      const index = draft.names.findIndex(n=>{
        const key = n.toLocaleLowerCase('da-DK').trim();
        if (!key || seen.has(key)) return true;
        seen.add(key);
        return false;
      });
      app.querySelector(`[data-player="${Math.max(index,0)}"]`)?.focus();
    }
  }
  function protect() {
    if (!active || game?.stage !== 'secret') return;
    game = step(game,'hide');
    draw();
  }
  window.addEventListener('blur',protect);
  window.addEventListener('pagehide',protect);
  window.addEventListener('pageshow',event=>{ if (event.persisted) protect(); });
  document.addEventListener('freeze',protect);
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden || document.visibilityState === 'hidden') protect();
    else if (active) updateTimer();
  });
  function act(id,value) {
    switch (id) {
      case 'back': protect(); leave(); return;
      case 'rules': rules(); return;
      case 'base': case 'adult':
        draft.pack = id==='adult'?'under':'base';
        if (draft.pack==='under' && draft.mode==='custom') draft.mode='six';
        write(DRAFT,draft);draw(true);
        app.querySelector('[data-action="'+id+'"]').focus({preventScroll:true});
        return;
      case 'write-extra':
        modal('Skriv noget værre',`<label class="k-write">Hvad skal der stå på bonen?
          <textarea id="k-extra-text" rows="3" spellcheck="false" autocomplete="off"></textarea></label>
          ${primary('save-extra','Sæt på bonen')}`);
        app.querySelector('#k-extra-text').focus();
        return;
      case 'save-extra': {
        const field=app.querySelector('#k-extra-text');
        value=field.value;
        if (!value.trim()) {field.focus();toast('Skriv en vare, eller vælg »Sig den højt«.');return;}
        break;
      }
      case 'levels': chooseLevel(); return;
      case 'mix': openBlend();return;
      case 'level': {
        if (draft.mode==='custom' && draft.amount>LIMIT && choices[value]!=='mixed') {
          toast(`Kun ${LIMIT} scenarier på ét niveau. Antallet er sat til ${LIMIT}.`);
          draft.amount=LIMIT;
        }
        draft.level = choices[value];
        draft.mix = null;
        write(DRAFT,draft);
        refreshSetup();
        app.querySelector('dialog').close();
        return;
      }
      case 'motion': {
        toggleMotion();
        const button = app.querySelector('[data-action="motion"]');
        button.innerHTML = icon('sparkles')+(hasMotion()?'Slå animationer fra':'Slå animationer til');
        button.setAttribute('aria-pressed',String(hasMotion()));
        if (!motionAllowed()) {
          app.querySelectorAll('.kiosk *').forEach(el => el.getAnimations?.().forEach(a=>a.cancel()));
        }
        return;
      }
      case 'audio': {
        toggleSound();
        const button = app.querySelector('[data-action="audio"]');
        button.innerHTML = icon(hasSound()?'volume':'mute');
        button.setAttribute('aria-label',hasSound()?'Slå lyd fra':'Slå lyd til');
        return;
      }
      case 'dismiss': app.querySelector('dialog')?.close(); return;
      case 'standing': modal('Stillingen',table()+action('reset','Start et nyt spil','users','k-dismiss')); return;
      case 'reset': modal('Begynd forfra?', '<p>Pointene fra denne omgang forsvinder. I beholder navnene.</p>','edit','Start forfra'); return;
      case 'edit':
        draft = setup(game.names,game.mode,game.timed,game.level,game);
        write(DRAFT,draft);write(KEY,null);game=null;draw();return;
      case 'add': case 'remove':
        if (id==='add' && draft.names.length < 8) draft.names.push('');
        else if (id==='remove' && draft.names.length > 3) draft.names.splice(value,1);
        write(DRAFT,draft);draw(true);
        if (id==='add') app.querySelector(`[data-player="${draft.names.length-1}"]`)?.focus();
        return;
      case 'start': case 'demo': start(id==='demo');return;
      case 'inspire': {
        const scene = currentScene(game), m = missionFor(game);
        const added = game.extra?.text.trim().toLowerCase();
        const pair = game.picked.includes(0) && game.picked.includes(1);
        let line = '';
        if (pair && m.id==='brudesuiten' && /^(et )?nummerapparat fra slagteren$/.test(added))
          line='Bruden har otte ekskærester. Sidste gang stod de bare og råbte i entréen.';
        if (pair && scene.items[0]==='strap-on' && /^(et )?vaterpas$/.test(added))
          line='Jeg blandede mig ikke, da du ville have navneskilte på. Men hvem fanden har krævet, at den skal hænge i vater?';
        modal('Sådan kunne det gå',(line?`<p>“${line}”</p>`:'')+m.pairs.map((pair,i)=>
          `<p><b>${pair.map(n=>scene.items[n]).join(' + ')}</b><br>“${m.examples[i]}”</p>`).join(''));
        return;
      }
      case 'skip': modal('Spring runden over?', '<p>Ingen får point for denne runde.</p>','skip-ok','Ja, spring over');return;
      case 'skip-ok': id='skip';break;
    }
    const next = step(game,id,value);
    if (next === game) return;
    let cue = {confirm:'print',tear:'tear',reveal:'stamp'}[id];
    if (id==='pick' && next.picked.includes(value)) cue='pick';
    if (id==='guess' && next.guessed.includes(value)) cue='coin';
    if (next.stage==='handoff') cue='pass';
    if (next.stage==='toast' || (next.stage==='done' && next.scores.some(Boolean))) cue='win';
    if (id==='again') write(DRAFT,setup(next.names,next.mode,next.timed,next.level,next));
    const local = ['pick','guess','timer'].includes(id);
    commit(next,local);
    const choice = local ? app.querySelector(`[data-action="${id}"]${Number.isInteger(value)?`[data-value="${value}"]`:''}`) : null;
    choice?.focus({preventScroll:true});
    celebrate(app.querySelector('.kiosk'),cue,hasSound(),choice);
  }
  function tap(id,value,event) {
    // Ignore a second physical tap landing on a newly mounted control at the same spot.
    const now = performance.now();
    const previous = lastTap;
    if (previous && event.detail!==0 && now-previous.time < 380 &&
        Math.hypot(previous.x-event.clientX,previous.y-event.clientY)<25 &&
        (previous.stage!==game?.stage || ['award','skip-ok','new-slip'].includes(previous.id))) return;
    lastTap = {time:now,x:event.clientX,y:event.clientY,stage:game?.stage,id};
    act(id,value);
  }
  app.addEventListener('click',event=>{
    if (!active) return;
    event.stopImmediatePropagation();
    const b = event.target.closest('button[data-action]');
    if (!b || b.disabled || !app.contains(b)) return;
    event.preventDefault();
    tap(b.dataset.action,Number(b.dataset.value),event);
  });
  app.addEventListener('input',event=>{
    if (!active || game) return;
    const input=event.target;
    if (input.hasAttribute('data-player')) draft.names[Number(input.dataset.player)] = input.value;
    if (input.name==='mode') {draft.mode = input.value;refreshSetup();}
    if (input.name==='variant') {draft.variant=input.value;refreshSetup();}
    if (input.hasAttribute('data-player') && draft.mode==='each' && draft.level==='custom') refreshSetup();
    if (input.name==='timed') draft.timed = input.checked;
    app.querySelector('#k-error').hidden = true;
    write(DRAFT,draft);
  });
  app.addEventListener('keydown',event=>{
    if (active && !game && event.key==='Enter' && event.target.hasAttribute('data-player')) {
      const next = app.querySelector(`[data-player="${Number(event.target.dataset.player)+1}"]`);
      if (next) { event.preventDefault(); next.focus(); }
    }
  });
  app.addEventListener('submit',event=>{
    if (!active) return;
    event.stopImmediatePropagation();
    event.preventDefault();
    if (!game) start(false);
  });
  app.addEventListener('pointerdown',event=>{
    const paper = event.target.closest('.k-tear');
    if (!active || !paper || !event.isPrimary || event.button!==0) return;
    paper.setPointerCapture(event.pointerId);
    drag={paper,id:event.pointerId,x:event.clientX,y:event.clientY,motion:motionAllowed()};
  });
  app.addEventListener('pointermove',event=>{
    if (drag?.id!==event.pointerId || !drag.motion) return;
    const dx = Math.min(115,Math.max(-115,event.clientX-drag.x));
    const dy = Math.min(95,Math.max(-35,event.clientY-drag.y));
    drag.paper.style.transform=`translate(${dx*.45}px, ${dy*.45}px) rotate(${dx*.045}deg)`;
  });
  function endDrag(event) {
    if (drag?.id!==event.pointerId) return;
    const {paper,x,y}=drag;
    drag=null;
    paper.style.transform='';
    if (event.type==='pointerup' && Math.hypot(event.clientX-x,event.clientY-y)>58) tap('tear',null,event);
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture']) app.addEventListener(name,endDrag);

  return {card,open(){
    active=true;
    if (!volatile) game=restore(read(KEY));
    if (!game && (!volatile || !draft)) draft=loadDraft();
    document.title='Kvitteringen, tak! · Druk!';
    document.documentElement.classList.add('k-open');
    document.querySelector('meta[name=theme-color]').content='#073e34';
    draw();
    if (!game) celebrate(app.querySelector('.kiosk'),'open',false);
  }, close(){
    protect();
    active=false;lastTap=null;drag=null;clearInterval(tickId);
    document.documentElement.classList.remove('k-open');
    document.querySelector('meta[name=theme-color]').content='#0d0d12';
  }};
}
