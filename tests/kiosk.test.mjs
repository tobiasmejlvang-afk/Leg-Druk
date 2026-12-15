import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, publicSlip, restore, step } from '../src/kiosk/engine.js';
import { SCENARIOS } from '../src/kiosk/scenarios.js';

const team = ['Tobias', 'Liv', 'Bo'];
const reload = state => restore(JSON.stringify(state));
const buy = state => step(step(step(step(state, 'ready'), 'pick', 0), 'pick', 1), 'confirm');

test('six scenarios each contain six goods, three missions and two possible purchases per mission', () => {
  assert.equal(SCENARIOS.length, 6);
  for (const scene of SCENARIOS) {
    assert.equal(scene.items.length, 6);
    assert.equal(new Set(scene.items).size, 6);
    assert.equal(scene.missions.length, 3);
    assert.equal(new Set(scene.missions.map(m => m.text)).size, 3);
    for (const { pairs } of scene.missions) {
      assert.ok(new Set(pairs.map(p => [...p].sort().join(','))).size >= 2);
      for (const [a, b] of pairs) {
        assert.ok(scene.items[a] && scene.items[b] && a !== b);
      }
    }
  }
});

test('each mode covers 3–8 buyers, no repeated scene before six or repeated mission after six', () => {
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
      assert.equal(new Set(rounds.slice(0, 6).map(r => r.scenario)).size, Math.min(n, 6));
      assert.equal(new Set(rounds.map(r => [r.scenario, r.answer].join(','))).size, n);
      if (n > 6) assert.notEqual(rounds[5].scenario, rounds[6].scenario);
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
    { rounds: state.rounds.map(r => ({ ...r, order: [0, 0, 2] })) },
    { rounds: state.rounds.map(r => ({ ...r, answer: 9 })) }
  ]) assert.equal(reload({ ...state, ...invalid }), null);
});
