import { SCENARIOS } from './scenarios.js';

const skippable = ['handoff', 'secret', 'sealed', 'vote', 'story', 'score'];
const inRange = (n, size) => Number.isInteger(n) && n >= 0 && n < size;
const unique = list => new Set(list).size === list.length;
const toggle = (list, n) => list.includes(n) ? list.filter(i => i !== n) : [...list, n];

function shuffled(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function deal(count, demo) {
  const rounds = [];
  const ids = SCENARIOS.map((_, i) => i);
  let deck = demo ? [0, ...shuffled(ids.slice(1))] : shuffled(ids);
  while (rounds.length < count) {
    if (!deck.length) {
      deck = shuffled(ids);
      if (deck[0] === rounds.at(-1).scenario) deck.push(deck.shift());
    }
    const scenario = deck.shift();
    const used = rounds.filter(r => r.scenario === scenario).map(r => r.answer);
    const missions = SCENARIOS[scenario].missions.map((_, i) => i);
    // Both answer and order refer to original mission IDs, never screen positions.
    const answer = demo && !rounds.length ? 0 : shuffled(missions.filter(i => !used.includes(i)))[0];
    rounds.push({ scenario, order: shuffled(missions), answer });
  }
  return rounds;
}

function validSetup(names, mode, timed) {
  return Array.isArray(names) && names.length >= 3 && names.length <= 8 &&
    names.every(n => typeof n === 'string' && n.trim() && n.length <= 24) &&
    unique(names.map(n => n.trim().toLowerCase())) &&
    ['six', 'each'].includes(mode) && typeof timed === 'boolean';
}

export function newGame(names, mode = 'six', timed = true, demo = false) {
  const team = names.map(name => name.trim());
  if (!validSetup(team, mode, timed)) throw new Error('Skriv 3–8 forskellige navne på højst 24 tegn hver.');
  return {
    names: team, mode, timed, rounds: deal(mode === 'six' ? 6 : team.length, demo),
    index: 0, stage: 'handoff', picked: [], guessed: [], scores: team.map(() => 0), deadline: null
  };
}

// Keep the public view free of answer IDs, flags and example pairings.
export function publicSlip(state) {
  if (!['vote', 'story', 'score'].includes(state.stage)) return null;
  const round = state.rounds[state.index];
  const scene = SCENARIOS[round.scenario];
  return {
    items: state.picked.map(i => scene.items[i]),
    options: round.order.map(i => scene.missions[i].text)
  };
}

function advance(state) {
  const done = state.index === state.rounds.length - 1;
  return {
    ...state, stage: done ? 'done' : 'handoff', index: done ? state.index : state.index + 1,
    picked: [], guessed: [], deadline: null
  };
}

// Only the active stage can handle an action. Point awards and skips must
// also carry the index of the round that rendered the button.
export function step(state, action, value) {
  const { stage, index, names, picked, guessed, timed } = state;
  if (action === 'skip' && value === index && skippable.includes(stage)) return advance(state);
  switch (stage) {
    case 'handoff':
      if (action === 'ready') return { ...state, stage: 'secret' };
      break;
    case 'secret':
      if (action === 'hide') return { ...state, stage: 'handoff' };
      if (action === 'pick' && inRange(value, 6) && (picked.length < 2 || picked.includes(value))) {
        return { ...state, picked: toggle(picked, value) };
      }
      if (action === 'confirm' && picked.length === 2) return { ...state, stage: 'sealed' };
      break;
    case 'sealed':
      if (action === 'tear') return { ...state, stage: 'vote' };
      break;
    case 'vote':
      if (action === 'reveal') return { ...state, stage: 'story', deadline: timed ? Date.now() + 10000 : null };
      break;
    case 'story':
      if (action === 'timer') return { ...state, timed: !timed, deadline: timed ? null : Date.now() + 10000 };
      if (action === 'mark') return { ...state, stage: 'score', deadline: null };
      break;
    case 'score':
      if (action === 'guess' && inRange(value, names.length) && value !== index % names.length) {
        return { ...state, guessed: toggle(guessed, value) };
      }
      if (action === 'award' && value === index) {
        const scores = state.scores.map((n, i) => guessed.includes(i) ? n + 1 : n);
        if (guessed.length === names.length - 1) return { ...state, scores, stage: 'toast' };
        return advance({ ...state, scores });
      }
      break;
    case 'toast':
      if (action === 'next') return advance(state);
      break;
    case 'done':
      if (action === 'again') return newGame(names, state.mode, timed);
      break;
  }
  return state;
}

function validRounds(rounds, count) {
  if (!Array.isArray(rounds) || rounds.length !== count) return false;
  return rounds.every(({ scenario, order, answer }, i) => {
    if (!inRange(scenario, SCENARIOS.length) || !Array.isArray(order) || order.length !== 3 ||
        !unique(order) || !order.every(id => inRange(id, 3)) || !order.includes(answer)) return false;
    const batch = i - i % SCENARIOS.length;
    return unique(rounds.slice(batch, i + 1).map(r => r.scenario)) &&
      !rounds.slice(0, i).some(r => r.scenario === scenario && r.answer === answer);
  });
}

// A reload never reopens a secret screen, even if the browser did not
// fire its background event before closing. Already picked goods survive.
export function restore(raw) {
  if (typeof raw !== 'string') return null;
  try {
    const { names, mode, timed, rounds, index, stage, picked, guessed, scores, deadline } = JSON.parse(raw);
    if (!validSetup(names, mode, timed) || !validRounds(rounds, mode === 'six' ? 6 : names.length) ||
        !inRange(index, rounds.length) || ![...skippable, 'toast', 'done'].includes(stage)) return null;
    if (stage === 'done' && index !== rounds.length - 1) return null;
    if (!Array.isArray(picked) || !unique(picked) || picked.length > 2 || !picked.every(i => inRange(i, 6))) return null;
    if (stage === 'done' && picked.length) return null;
    if (!['handoff', 'secret', 'done'].includes(stage) && picked.length !== 2) return null;
    if (!Array.isArray(guessed) || !unique(guessed) ||
        !guessed.every(i => inRange(i, names.length) && i !== index % names.length)) return null;
    if (guessed.length && !['score', 'toast'].includes(stage)) return null;
    if (stage === 'toast' && guessed.length !== names.length - 1) return null;
    const settled = index + Number(stage === 'done' || stage === 'toast');
    if (!Array.isArray(scores) || scores.length !== names.length || !scores.every((n, i) => {
      const eligible = rounds.slice(0, settled).filter((_, r) => r % names.length !== i).length;
      return inRange(n, eligible + 1) && !(stage === 'toast' && guessed.includes(i) && n === 0);
    })) return null;
    if (stage === 'story' && timed) {
      if (!Number.isSafeInteger(deadline) || deadline <= 0) return null;
    } else if (deadline !== null) return null;
    return {
      names, mode, timed, rounds, index, stage: stage === 'secret' ? 'handoff' : stage,
      picked, guessed, scores, deadline
    };
  } catch {
    return null;
  }
}
