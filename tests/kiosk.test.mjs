import test from 'node:test';
import assert from 'node:assert/strict';
import { MOODS, LEVELS, LIMIT, distribute, newGame, publicSlip, restore, step } from '../src/kiosk/engine.js';
import { SCENARIOS } from '../src/kiosk/scenarios.js';

const team = ['Tobias', 'Liv', 'Bo'];
const reload = state => restore(JSON.stringify(state));
const buy = state => step(step(step(step(state, 'ready'), 'pick', 0), 'pick', 1), 'confirm');

test('306 distinct scenarios, 918 different missions and 1836 examples use valid goods', () => {
  assert.equal(SCENARIOS.length, 306);
  assert.equal(LIMIT, 102);
  const normalize = s => s.trim().toLocaleLowerCase('da-DK');
  const allMissions = SCENARIOS.flatMap(s=>s.missions);
  assert.equal(new Set(allMissions.map(m=>normalize(m.text))).size,918);
  assert.equal(new Set(allMissions.flatMap(m=>m.examples.map(normalize))).size,1836);
  assert.equal(new Set(SCENARIOS.map(s=>s.items.map(normalize).sort().join('|'))).size,306);
  assert.equal(new Set(SCENARIOS.map(s=>s.theme)).size,4);
  for (const scene of SCENARIOS) {
    assert.equal(scene.items.length, 6);
    assert.equal(new Set(scene.items).size, 6);
    assert.equal(scene.missions.length, 3);
    assert.equal(new Set(scene.missions.map(m => m.text)).size, 3);
    assert.equal(new Set(scene.missions.flatMap(m=>m.pairs.flat())).size,6);
    for (const { pairs, text, examples } of scene.missions) {
      assert.ok(text && text.length <= 38, text);
      assert.equal(pairs.length, 2);
      assert.equal(examples.length, 2);
      assert.ok(examples.every(s=>s && s.trim().length>10));
      assert.ok(new Set(pairs.map(p => [...p].sort().join(','))).size >= 2);
      for (const [a, b] of pairs) {
        assert.ok(scene.items[a] && scene.items[b] && a !== b);
      }
    }
  }
});

test('both normal and demo starts cover 3–8 buyers without repeats', () => {
  assert.throws(() => newGame(team.slice(1)));
  assert.throws(() => newGame([...team, ' liv ']));
  assert.throws(() => newGame([...team, ' ']));
  assert.throws(() => newGame(Array.from({ length: 9 }, (_, i) => String(i))));
  for (let n = 3; n <= 8; n++) {
    const names = Array.from({ length: n }, (_, i) => 'Gæst ' + i);
    for (const demo of [true, false]) {
      const state = newGame(names, 'each', true, demo);
      assert.deepEqual(reload(state), state);
      const { rounds } = state;
      assert.equal(rounds.length, n);
      assert.equal(new Set(rounds.map(r => r.scenario)).size, n);
      assert.equal(new Set(rounds.slice(0,4).map(r=>SCENARIOS[r.scenario].theme)).size,Math.min(n,4));
      assert.equal(new Set(rounds.map(r => [r.scenario, r.answer].join(','))).size, n);
      if (n > 6) assert.notEqual(rounds[5].scenario, rounds[6].scenario);
    }
  }
});

test('the chosen level applies to all options, examples and demo rounds', () => {
  assert.equal(newGame(team).level,'mixed');
  assert.throws(() => newGame(team,'six',true,false,'unknown'));
  for (const level of ['cozy','cheeky','wild','mixed']) {
    const pool = SCENARIOS.filter(s => level==='mixed' || s.level===level);
    assert.equal(pool.length,level==='mixed'?306:102);
    assert.equal(new Set(pool.map(s=>s.theme)).size,4);
    const additions=SCENARIOS.slice(156).filter(s=>level==='mixed'||s.level===level);
    assert.equal(additions.length,level==='mixed'?150:50);
    assert.equal(new Set(additions.map(s=>s.theme)).size,4);
    const game = newGame(team,'six',true,true,level);
    assert.equal(game.rounds[0].scenario,MOODS[level].example);
    assert.equal(game.rounds[0].answer,0);
    assert.deepEqual(reload(game),game);
    assert.ok([...game.rounds.map(r=>r.scenario),...game.remaining].every(id => pool.includes(SCENARIOS[id])));
    if(level==='mixed') continue;
    const other=SCENARIOS.findIndex(s=>s.level!==level);
    assert.equal(reload({...game,remaining:[other]}),null);
    assert.equal(reload({...game,rounds:game.rounds.map((r,i)=>i?r:{...r,scenario:other})}),null);
  }
});

test('each level uses the whole bag before repeats, through two cycles with 3–8 players', () => {
  for (const level of Object.keys(MOODS)) {
    const size = level === 'mixed' ? 306 : 102;
    for (const n of [3,4,5,6,7,8]) {
      const names = Array.from({length:n},(_,i)=>'Ven '+i);
      let s = newGame(names,n===6?'six':'each',true,false,level);
      const history=[];
      while (history.length<2*size) {
        const current=s.rounds.map(r=>r.scenario);
        history.push(...current);
        assert.equal(new Set(current).size,n);
        assert.equal(s.level,level);
        const levels=current.map(i=>SCENARIOS[i].level);
        if (level==='mixed') {
          for(const v of ['cozy','cheeky','wild']) {
            const count=levels.filter(l=>l===v).length;
            assert.ok(count>=Math.floor(n/3) && count<=Math.ceil(n/3),levels.join(','));
          }
        } else assert.ok(levels.every(l=>l===level));
        for (let i=0;i<n;i++) s=step(s,'skip',i);
        s=step(reload(s),'again');
        assert.ok(!s.rounds.some(r=>current.includes(r.scenario)));
      }
      assert.equal(new Set(history.slice(0,size)).size,size);
      assert.equal(new Set(history.slice(size,2*size)).size,size);
    }
  }
});

test('a saved 56-scene game adds the new stock once without replacing its current round', () => {
  const old = { ...newGame(team), level:undefined, catalogSize:undefined, remaining:[9,10,14,30],
    rounds:[17,20,45,38,12,52].map(scenario=>({scenario,answer:1,order:[2,0,1]})),
    stage:'vote', picked:[2,3], scores:[0,1,1], index:1 };
  const migrated=reload(old);
  assert.deepEqual(migrated.rounds,old.rounds);
  assert.deepEqual(migrated.scores,old.scores);
  assert.deepEqual(publicSlip(migrated),publicSlip(old));
  assert.equal(migrated.level,'mixed');
  assert.deepEqual(migrated.remaining,[...old.remaining,...Array.from({length:250},(_,i)=>56+i)]);
  assert.deepEqual(reload(migrated),migrated);
});

test('a saved eight-player v1 game still has the same clue, receipt, answer and points', () => {
  const names = Array.from({length:8},(_,i)=>'Ven '+i);
  const legacy={names,mode:'each',timed:false,stage:'vote',index:6,deadline:null,
    picked:[0,1],guessed:[],scores:[1,1,1,0,0,0,0,0],
    rounds:[0,1,2,3,4,5,0,2].map((scenario,i)=>({scenario,answer:i<6?1:0,order:[2,0,1]}))};
  const saved=reload(legacy);
  assert.deepEqual(publicSlip(saved),{items:['gaffatape','makrel i tomat'],
    options:['Bliv venner med naboens kat','Red en første date','Lap en utæt campingvogn']});
  assert.deepEqual(saved.scores,legacy.scores);
  assert.equal(saved.remaining.length,300);
  assert.deepEqual(reload(saved),saved);
  assert.equal(reload({...legacy,stage:'secret'}).stage,'handoff');
});

test('every one of the 15 choices for every scenario works for each possible mission', () => {
  const base = step(newGame(team),'ready');
  for (const [scenario,scene] of SCENARIOS.entries()) {
    for(let answer=0;answer<3;answer++) {
      const order=[(answer+1)%3,(answer+2)%3,answer];
      const game={...base,rounds:[{scenario,answer,order},...base.rounds.slice(1)]};
      for(let a=0;a<5;a++) for(let b=a+1;b<6;b++){
        const sealed=step(step(step(game,'pick',a),'pick',b),'confirm');
        const printed=publicSlip(step(sealed,'tear'));
        assert.deepEqual(printed.items,[scene.items[a],scene.items[b]]);
        assert.equal(printed.options[2],scene.missions[answer].text);
        assert.deepEqual(Object.keys(printed),['items','options']);
      }
    }
  }
});

test('secret selection requires exactly two, allows changes and hides on reload or loss of focus', () => {
  const game = newGame(team, 'six', true, true);
  assert.equal(step(game, 'confirm'), game);
  const one = step(step(game, 'ready'), 'pick', 0);
  assert.equal(step(one, 'confirm'), one);
  assert.equal(step(one, 'pick', 6), one);
  assert.equal(step(one, 'pick', '1'), one);
  const two = step(one, 'pick', 4);
  assert.equal(step(two, 'pick', 1), two);
  const changed = step(step(two, 'pick', 4), 'pick', 1);
  assert.deepEqual(two.picked, [0, 4]);
  const neutral = step(changed, 'hide');
  assert.equal(neutral.stage, 'handoff');
  assert.deepEqual(reload(changed), neutral);
  assert.deepEqual(step(neutral, 'ready'), changed);
  const sealed = step(changed, 'confirm');
  assert.equal(sealed.stage, 'sealed');
  assert.equal(step(sealed, 'reveal'), sealed);
  for (const phase of [changed, neutral, sealed]) assert.equal(publicSlip(phase), null);
  const slip = publicSlip(step(sealed, 'tear'));
  assert.deepEqual(slip.items, ['gaffatape', 'makrel i tomat']);
  const { order, answer } = game.rounds[0];
  assert.equal(slip.options[order.indexOf(answer)], 'Red en første date');
});

test('all six permutations keep the answer correct and the public receipt is identical for any answer', () => {
  const vote = step(buy(newGame(team)), 'tear');
  const { scenario } = vote.rounds[0];
  const scene = SCENARIOS[scenario];
  for (const order of [[0,1,2], [0,2,1], [1,0,2], [1,2,0], [2,0,1], [2,1,0]]) {
    const expected = { items: scene.items.slice(0, 2), options: order.map(i => scene.missions[i].text) };
    for (const answer of [0, 1, 2]) {
      const state = reload({ ...vote, rounds: [{ scenario, order, answer }, ...vote.rounds.slice(1)] });
      assert.deepEqual(publicSlip(state), expected);
      const story = step(state, 'reveal');
      assert.equal(story.rounds[0].answer, answer);
      assert.equal(publicSlip(story).options[order.indexOf(answer)], scene.missions[answer].text);
    }
  }
});

test('a complete six-round game, two tied winners, repeated taps and a clean rematch', () => {
  let state = newGame(team);
  assert.equal(state.rounds.length, 6);
  const winners = [[1], [2], [0], [1, 2], [0], [0, 1]];
  for (const [round, correct] of winners.entries()) {
    assert.equal(state.stage, 'handoff');
    assert.equal(state.index, round);
    const vote = step(reload(buy(state)), 'tear');
    const story = step(reload(vote), 'reveal');
    assert.equal(story.stage, 'story');
    state = step(reload(story), 'mark');
    assert.equal(step(state, 'guess', round % 3), state);
    assert.equal(step(state, 'guess', 3), state);
    for (const i of correct) state = step(state, 'guess', i);
    assert.deepEqual(reload(state), state);
    assert.equal(step(state, 'award'), state);
    assert.equal(step(state, 'award', round - 1), state);
    const before = state.scores;
    state = step(state, 'award', round);
    assert.equal(step(state, 'award', round), state);
    assert.deepEqual(state.scores, before.map((v, i) => v + Number(correct.includes(i))));
    assert.deepEqual(reload(state), state);
    if (correct.length === 2) {
      assert.equal(state.stage, 'toast');
      assert.equal(step(state, 'skip', round), state);
      state = step(reload(state), 'next');
    }
  }
  assert.equal(state.stage, 'done');
  assert.deepEqual(state.scores, [3, 3, 2]);
  const again = step(reload(state), 'again');
  assert.deepEqual(again.names, team);
  assert.deepEqual(again.scores, [0, 0, 0]);
  assert.equal(again.index, 0);
  assert.equal(again.stage, 'handoff');
});

test('passing at any playable stage advances once, without points, including the final round', () => {
  let state = newGame(team);
  const stages = ['handoff', 'secret', 'sealed', 'vote', 'story', 'score'];
  const path = [['ready'], ['pick', 2], ['pick', 5], ['confirm'], ['tear'], ['reveal'], ['mark']];
  for (const [i, stage] of stages.entries()) {
    for (const args of path) {
      if (state.stage === stage) break;
      state = step(state, ...args);
    }
    if (stage === 'score') state = step(state, 'guess', 0);
    assert.equal(state.stage, stage);
    assert.equal(step(state, 'skip'), state);
    state = step(state, 'skip', i);
    assert.equal(step(state, 'skip', i), state);
    assert.deepEqual(reload(state), state);
    assert.deepEqual(state.scores, [0, 0, 0]);
    assert.equal(state.stage, i === 5 ? 'done' : 'handoff');
  }
});

test('timer is optional, uses a ten-second absolute deadline and never blocks a longer story', () => {
  const story = step(step(buy(newGame(team, 'each', false)), 'tear'), 'reveal');
  assert.equal(story.deadline, null);
  const start = Date.now();
  const timed = step(story, 'timer');
  assert.ok(timed.deadline >= start + 10000 && timed.deadline <= Date.now() + 10000);
  assert.deepEqual(step(timed, 'timer'), story);
  const expired = reload({ ...timed, deadline: Date.now() - 500 });
  assert.equal(expired.stage, 'story');
  assert.equal(step(expired, 'mark').stage, 'score');
});

test('damaged saves fail closed', () => {
  const state = newGame(team);
  for (const raw of [null, '{}', '{', 'null', 1]) assert.equal(restore(raw), null);
  for (const invalid of [
    { stage: 'vote' }, { index: 6 }, { picked: [1, 1] }, { picked: [-1] }, { scores: [1, 2, 3] },
    { deadline: 'bad' }, { rounds: [] }, { stage: 'done' }, { guessed: [1] }, { mode: 'other' },
    { remaining:[1,1] }, { remaining:[-1] }, { remaining:[306] }, { remaining:'bad' },
    { level:'invalid' }, { level: ['mixed'] }, { level:'__proto__' },
    { rounds: state.rounds.map(r => ({ ...r, order: [0, 0, 2] })) },
    { rounds: state.rounds.map(r => ({ ...r, answer: 9 })) }
  ]) assert.equal(reload({ ...state, ...invalid }), null);
});

test('156-scene saves retain the exact round and gain only the allowed new scenes', () => {
  for (const level of Object.keys(MOODS)) {
    const stock = SCENARIOS.slice(0,156).map((s,id)=>({s,id})).filter(({s})=>level==='mixed'||s.level===level);
    const old = {names:team, mode:'six', level, timed:false, index:1, stage:'vote', deadline:null,
      picked:[0,1], guessed:[], scores:[0,1,1], remaining:stock.slice(-3).map(({id})=>id),
      rounds:stock.slice(0,6).map(({id})=>({scenario:id,order:[2,0,1],answer:1}))};
    const updated=reload(old);
    assert.deepEqual(updated.rounds,old.rounds);
    assert.deepEqual(publicSlip(updated),publicSlip(old));
    assert.equal(updated.remaining.length,level==='mixed'?153:53);
    assert.ok(updated.remaining.every(id=>level==='mixed'||SCENARIOS[id].level===level));
    assert.deepEqual(reload(updated),updated);
  }
});

test('a custom length is exact for every integer from 1 to 306', () => {
  for (let amount=1; amount<=306; amount++) {
    const s = newGame(team,'custom',true,false,'mixed',{amount});
    assert.equal(s.rounds.length,amount);
    assert.equal(new Set(s.rounds.map(r=>r.scenario)).size,amount);
    assert.deepEqual(reload(s),s);
  }
});

test('exact mixes survive a handoff, demo, rematches and independent per-level refills', () => {
  for (const mix of [[1,0,0],[0,2,1],[0,0,1],[5,3,0],[0,0,102],[13,0,3],[1,17,96],[43,24,7],[102,102,102]]) {
    const amount=mix.reduce((a,b)=>a+b);
    let s = newGame(team,'custom',true,true,'custom',{amount,mix});
    const seen=LEVELS.map(()=>[]);
    for(let n=0;n<6;n++) {
      assert.deepEqual(s.mix,mix);
      assert.equal(s.amount,amount);
      assert.equal(new Set(s.rounds.map(r=>r.scenario)).size,amount);
      const actual=LEVELS.map((level,i)=>{
        const ids=s.rounds.map(r=>r.scenario).filter(id=>SCENARIOS[id].level===level);
        seen[i].push(...ids);
        return ids.length;
      });
      assert.deepEqual(actual,mix);
      s=reload(step(step(s,'ready'),'pick',2));
      assert.equal(s.stage,'handoff');
      assert.deepEqual(s.picked,[2]);
      for (let i=0;i<amount;i++) s=step(s,'skip',i);
      assert.equal(s.stage,'done');
      s=step(reload(s),'again');
      assert.deepEqual(s.scores,[0,0,0]);
    }
    for(const history of seen) {
      for(let i=0;i<history.length;i+=LIMIT) {
        const cycle=history.slice(i,i+LIMIT);
        assert.equal(new Set(cycle).size,cycle.length);
      }
    }
  }
});

test('total changes respect excluded levels, integer rounding and the capacity of each level', () => {
  assert.deepEqual(distribute(8,[1,1,0]),[4,4,0]);
  assert.deepEqual(distribute(16,[5,3,0]),[10,6,0]);
  assert.deepEqual(distribute(120,[100,0,1]),[102,0,18]);
  assert.deepEqual(distribute(306,[1,102,10]),[102,102,102]);
  assert.equal(distribute(205,[0,1,1]),null);
  for(const amount of [0,-1,1.3,307,'10',undefined]) {
    assert.throws(()=>newGame(team,'custom',true,false,'mixed',{amount}));
  }
  for(const mix of [[0,0,0],[-1,4,0],[1,0,1],[3,0],[0,1.5,1.5],['3',0,0],[],null]) {
    assert.throws(()=>newGame(team,'custom',true,false,'custom',{mix,amount:3}));
  }
  const game=newGame(team,'custom',false,false,'custom',{amount:3,mix:[3,0,0]});
  assert.equal(reload({...game,amount:2}),null);
  assert.equal(reload({...game,mix:[0,0,3]}),null);
  assert.equal(reload({...game,catalogSize:-1}),null);
});
