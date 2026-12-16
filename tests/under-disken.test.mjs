import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, restore, publicSlip, questionFor, missionFor } from '../src/kiosk/engine.js';
import { UNDER_CARDS, EXTRAS } from '../src/kiosk/under-disken.js';

const names = ['Ada', 'Birk', 'Cleo'];
const variants = ['mixed', 'clerk', 'extra'];
const cards = new Map(UNDER_CARDS.map(card => [card.id, card]));
const pack = (variant, mode = 'six', team = names, demo = false) =>
  newGame(team, mode, true, demo, 'cozy', { pack: 'under', variant });
const round = s => s.rounds[s.index];
const reload = s => restore(JSON.stringify(s));
const replace = s => step(s, 'new-slip', s.revision || 0);
const run = (s, ...actions) => actions.reduce((state, a) =>
  Array.isArray(a) ? step(state, ...a) : step(state, a), s);
const buy = s => run(s, 'ready', ['pick', 0], ['pick', 1], 'confirm', 'tear');
const nonempty = s => typeof s === 'string' && s.trim().length > 0;
const distinct = list => list.every(nonempty) && new Set(list.map(s => s.trim().toLowerCase())).size === list.length;

test('Under disken: kort, svar, eksempler og spørgsmål peger på gyldige varer', () => {
  assert.equal(UNDER_CARDS.length, 18);
  assert.equal(cards.size, UNDER_CARDS.length);
  assert.ok(distinct(UNDER_CARDS.map(c => c.id)));
  assert.ok(distinct(UNDER_CARDS.flatMap(c => c.missions.map(m => m.id))));
  assert.ok(distinct(UNDER_CARDS.flatMap(c => c.missions.map(m => m.text))));
  assert.ok(EXTRAS.length >= 24 && distinct(EXTRAS));
  for (const { id, items, missions, questions } of UNDER_CARDS) {
    assert.equal(items.length, 6, id);
    assert.ok(distinct(items), id);
    assert.equal(missions.length, 3, id);
    for (const m of missions) {
      assert.equal(m.examples.length, 2, m.id);
      assert.ok(distinct(m.examples), m.id);
      assert.equal(m.pairs.length, 2, m.id);
      assert.equal(new Set(m.pairs.map(pair => [...pair].sort().join('-'))).size, 2, m.id);
      for (const pair of m.pairs) {
        assert.equal(pair.length, 2);
        assert.notEqual(pair[0], pair[1]);
        assert.ok(pair.every(i => Number.isInteger(i) && items[i]), m.id);
      }
    }
    assert.ok(Object.keys(questions).length > 0, id);
    for (const [key, text] of Object.entries(questions)) {
      assert.match(key, /^[0-5]-[0-5]$/);
      assert.ok(key[0] < key[2] && nonempty(text), id);
    }
  }
});

test('Alle 810 kombinationer af voksenmission og varepar virker i begge korttyper', () => {
  const raw = '  <i>Min vare</i> & "min"\nanden linje  ';
  for (const kind of ['clerk','extra']) {
    const seed = pack(kind);
    for (const card of cards.values()) {
      const order = card.missions.map(m=>m.id).reverse();
      for (const m of card.missions) for (let a=0;a<5;a++) for (let b=a+1;b<6;b++) {
        const r = {...round(seed),scenario:card.id,answer:m.id,order};
        const s = {...seed,rounds:[r,...seed.rounds.slice(1)]};
        const atCounter = run(s,'ready',['pick',b],['pick',a],'confirm','tear');
        assert.equal(atCounter.stage,kind);
        assert.equal(missionFor(atCounter).text,m.text);
        let voted;
        if (kind==='clerk') {
          const question = questionFor(atCounter);
          assert.ok(nonempty(question));
          assert.equal(question,questionFor({...atCounter,picked:[a,b]}));
          const specific = card.questions[a+'-'+b];
          if (specific) assert.equal(question,specific);
          else assert.ok(!Object.values(card.questions).includes(question));
          voted = run(atCounter,'suggest','to-vote');
        } else {
          assert.equal(step(atCounter,'save-extra','  '),atCounter);
          voted = step(atCounter,'save-extra',raw);
          assert.equal(publicSlip(voted).items[2],raw);
          assert.equal(step(voted,'draw-extra'),voted);
        }
        assert.deepEqual(publicSlip(voted).items.slice(0,2),[card.items[b],card.items[a]]);
        assert.equal(publicSlip(voted).options[order.indexOf(m.id)],m.text);
        assert.equal(missionFor(step(voted,'reveal')).id,m.id);
      }
    }
  }
});

test('Brudesuiten har det rigtige prøvekøb, og alle ekstravarer trækkes før genbrug', () => {
  let state = pack('extra','six',names,true);
  const seen = new Set();
  for (let i=0;i<EXTRAS.length;i++) {
    const vote = step(buy(state),'draw-extra');
    const {items} = publicSlip(vote);
    if (i===0) {
      assert.equal(missionFor(vote).text,'Gør brudesuiten klar');
      assert.deepEqual(items,['håndjern med plys','glidecreme','et nummerapparat fra slagteren']);
    }
    assert.ok(!seen.has(items[2]));
    seen.add(items[2]);
    state = reload(step(vote,'skip',vote.index));
    if (state.stage==='done') state=step(state,'again');
  }
  assert.deepEqual(seen,new Set(EXTRAS));
});

test('Ny bon i grundpakken virker med en fuldt reserveret bunke og ved genindlæsning', () => {
  let state=newGame(names,'custom',true,false,'custom',{amount:306,mix:[102,102,102]});
  const seen=new Set();
  for (let i=0;i<102;i++) {
    assert.ok(!seen.has(round(state).scenario));
    seen.add(round(state).scenario);
    const previous=state;
    state=reload(replace(buy(state)));
    assert.equal(state.stage,'handoff');
    assert.equal(state.index,0);
    assert.notEqual(round(state).scenario,round(previous).scenario);
    assert.deepEqual(state.scores,[0,0,0]);
    assert.equal(step(state,'new-slip',previous.revision||0),state);
  }
});

test('Under disken: alle varianter bruger egne kort, gyldige facit og en anden hjælper', () => {
  for (let count = 3; count <= 8; count++) {
    const team = Array.from({ length: count }, (_, i) => 'Gæst ' + (i + 1));
    for (const variant of variants) for (const demo of [false, true]) {
      const s = pack(variant, 'each', team, demo);
      assert.equal(s.rounds.length, count);
      assert.equal(new Set(s.rounds.map(r => r.scenario)).size, count);
      for (const [i, r] of s.rounds.entries()) {
        const card = cards.get(r.scenario);
        assert.ok(card, r.scenario);
        assert.equal(r.kind, variant === 'mixed' ? (i % 3 === 2 ? 'extra' : 'clerk') : variant);
        assert.ok(Number.isInteger(r.helper) && team[r.helper]);
        assert.notEqual(r.helper, i % team.length);
        assert.deepEqual([...r.order].sort(), card.missions.map(m => m.id).sort());
        assert.ok(r.order.includes(r.answer));
      }
      assert.deepEqual(reload(s).rounds, s.rounds);
    }
  }
  const clerks = pack('mixed').rounds.filter(r => r.kind === 'clerk').map(r => r.helper);
  assert.equal(new Set(clerks).size, 3, 'Alle tre skal kunne blive ekspedient');
});

test('Under disken: ekspedientens to muligheder og ekstravarens tre veje fører til samme offentlige svar', () => {
  for (const [variant, actions] of [
    ['clerk', ['suggest', 'to-vote']],
    ['clerk', ['own-question', 'to-vote']],
    ['extra', ['draw-extra']],
    ['extra', ['spoken-extra']],
    ['extra', [['save-extra', 'en stribet kuffert']]]
  ]) {
    const s = pack(variant);
    const original = round(s);
    const card = cards.get(original.scenario);
    const atCounter = buy(s);
    assert.equal(atCounter.stage, variant);
    const vote = run(reload(atCounter), ...actions);
    assert.equal(vote.stage, 'vote');
    const printed = publicSlip(vote);
    assert.deepEqual(printed.items.slice(0, 2), card.items.slice(0, 2));
    assert.deepEqual(printed.options, original.order.map(id => card.missions.find(m => m.id === id).text));
    for (const id of original.order) {
      const rounds = vote.rounds.map((r, i) => i === vote.index ? { ...r, answer: id } : r);
      assert.deepEqual(publicSlip({ ...vote, rounds }), printed, 'Facit må ikke påvirke bonen');
    }
    const revealed = run(reload(vote), 'reveal');
    assert.equal(revealed.stage, 'story');
    assert.equal(round(revealed).answer, original.answer);
    const correct = round(revealed).order.indexOf(round(revealed).answer);
    assert.equal(printed.options[correct], card.missions.find(m => m.id === original.answer).text);
    const score = run(revealed, 'mark', ['guess', 1]);
    const next = step(score, 'award', score.index);
    assert.deepEqual(next.scores, [0, 1, 0]);
    assert.equal(step(next, 'award', score.index), next);
  }
});

test('Under disken: ny bon i alle åbne faser bevarer runde, hjælper og point og nulstiller valget', () => {
  for (const variant of ['clerk', 'extra']) {
    const first = buy(pack(variant));
    const via = variant === 'clerk' ? ['suggest', 'to-vote'] : ['draw-extra'];
    const handoff = run(first, ...via, 'reveal', 'mark', ['guess', 1], ['award', 0]);
    const secret = run(handoff, 'ready', ['pick', 1]);
    assert.equal(reload(secret).stage, 'handoff');
    const sealed = run(secret, ['pick', 0], 'confirm');
    const counter = step(sealed, 'tear');
    const vote = run(counter, ...via);
    const story = step(vote, 'reveal');
    const score = run(story, 'mark', ['guess', 0]);
    for (const prev of [handoff, secret, sealed, counter, vote, story, score]) {
      const next = replace(prev);
      assert.equal(next.stage, 'handoff', prev.stage);
      assert.notEqual(round(next).scenario, round(prev).scenario);
      assert.equal(round(next).kind, round(prev).kind);
      assert.equal(round(next).helper, round(prev).helper);
      assert.equal(next.index, 1);
      assert.deepEqual(next.scores, [0, 1, 0]);
      assert.deepEqual(next.picked, []);
      assert.deepEqual(next.guessed, []);
      assert.equal(next.deadline, null);
      const saved = reload(next);
      assert.deepEqual(round(saved), round(next));
      assert.equal(step(saved, 'new-slip', prev.revision || 0), saved, 'Et gammelt tryk må ikke trække igen');
    }
  }
});

test('Under disken: ny bon og revanche holder hele bunken fri for gentagelser', () => {
  for (const variant of variants) {
    let s = pack(variant);
    const seen = new Set();
    while (seen.size < cards.size) {
      const id = round(s).scenario;
      assert.ok(cards.has(id));
      assert.ok(!seen.has(id), 'Kortet kom igen inden hele bunken var brugt: ' + id);
      seen.add(id);
      // A discarded card counts as seen, including when a new game starts.
      s = seen.size === 1 ? replace(s) : step(s, 'skip', s.index);
      if (s.stage === 'done') {
        assert.equal(replace(s), s);
        s = step(reload(s), 'again');
        assert.equal(s.index, 0);
        assert.deepEqual(s.names, names);
        assert.deepEqual(s.scores, [0, 0, 0]);
      }
      s = reload(s);
      assert.ok(s);
    }
    for (let i = 0; i < cards.size * 2; i++) {
      const old = round(s).scenario;
      const next = reload(replace(s));
      assert.ok(next, 'Ny bon skal kunne genindlæses, også efter genopfyldning');
      assert.notEqual(round(next).scenario, old);
      s = next;
    }
  }
});

test('Under disken: genindlæsning afviser ukendt kort, forkert facit, dublerede svar og køber som hjælper', () => {
  const s = pack('clerk');
  const r = round(s);
  for (const invalid of [
    { scenario: 'ikke-et-kort' }, { answer: 'ikke-en-mission' },
    { order: [r.answer, r.answer, r.answer] }, { helper: 0 }, { helper: names.length }
  ]) {
    assert.equal(reload({ ...s, rounds: [{ ...r, ...invalid }, ...s.rounds.slice(1)] }), null);
  }
});
