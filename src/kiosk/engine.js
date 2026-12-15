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

const all = SCENARIOS.map((_, i) => i);
const theme = id => SCENARIOS[id].theme;
const intensity = id => SCENARIOS[id].level;
export const MOODS = {
  cozy: { label:'Hyggelige', hint:'Skæve hverdagsuheld og søde påfund.', icon:'heart', example:0 },
  cheeky: { label:'Frække', hint:'Flirt, pinlige dates og frække hentydninger.', icon:'flame', example:17 },
  wild: { label:'Grænseoverskridende', hint:'Sex, tabuer og grove røverhistorier.', icon:'bolt', example:13 },
  mixed: { label:'Blandet', hint:'Alle tre niveauer, også de groveste.', icon:'dice', example:0 }
};
export const LEVELS = ['cozy', 'cheeky', 'wild'];
const pools = LEVELS.map(level => all.filter(id => intensity(id) === level));
export const LIMIT = Math.min(...pools.map(pool => pool.length));
export const sum = parts => parts.reduce((a,b) => a+b, 0);
export const validMix = parts => Array.isArray(parts) && parts.length === LEVELS.length &&
  parts.every(n => inRange(n, LIMIT+1)) && sum(parts) > 0;
const preset = level => LEVELS.map(key => Number(level === 'mixed' || key === level));
const validLevel = level => typeof level === 'string' && Object.hasOwn(MOODS,level);

export function lengthFor(mode, teamSize, amount) {
  return mode === 'each' ? teamSize : mode === 'six' ? 6 : amount;
}

// Rescale an exact recipe without introducing a level the host excluded.
// Assign whole rounds by largest remainder, redistributing overflow at the cap.
export function distribute(amount, weights, priority = [0,1,2]) {
  if (!validMix(weights) || !Number.isInteger(amount) || amount < 1 ||
      amount > weights.filter(Boolean).length * LIMIT) return null;
  const result = [0,0,0];
  let left = amount;
  while (left) {
    const active = priority.filter(i => weights[i] && result[i] < LIMIT);
    const total = sum(active.map(i => weights[i]));
    const targets = weights.map(v => left * v / total);
    for (const i of active) {
      const n = Math.min(LIMIT-result[i],Math.floor(targets[i]));
      result[i] += n;
      left -= n;
    }
    active.sort((a,b) => targets[b]%1 - targets[a]%1);
    for (const i of active) {
      if (left && result[i] < LIMIT) { result[i]++; left--; }
    }
  }
  return result;
}

export function preview({mode, level, amount, mix}, teamSize) {
  return distribute(lengthFor(mode,teamSize,amount),level === 'custom' ? mix : preset(level));
}

export function exampleFor(level, mix) {
  return level === 'custom' ? MOODS[LEVELS[mix.findIndex(Boolean)]].example : MOODS[level].example;
}

function prefer(ids, score) {
  const best = Math.max(...ids.map(score));
  return ids.filter(id => score(id) === best);
}

// Each level has its own shuffled bag. A heavily sampled level can refill
// independently without discarding unused scenes from the other two.
function deal(count, demo, previous, level, mix) {
  const weights = level === 'custom' ? mix : preset(level);
  const bags = pools.map((pool,i) => !weights[i] ? [] :
    shuffled(previous ? previous.remaining.filter(id => intensity(id) === LEVELS[i]) : pool));
  const order = shuffled([0,1,2]).sort((a,b) => bags[b].length - bags[a].length);
  const quota = level === 'mixed' ? distribute(count, weights, demo ? [0,1,2] : order)
    : level === 'custom' ? mix : distribute(count, weights);
  const pending = [...quota];
  const rounds = [], drawn = new Set(), themeCounts = {};
  const lastGame = new Set(previous?.rounds.map(r => r.scenario));
  let last = previous?.rounds.at(-1)?.scenario;
  const example = exampleFor(level, quota);
  for (let turn=0;turn<count;turn++) {
    const fixed = demo && turn === 0;
    if (level === 'mixed' && bags.every(bag=>!bag.length)) {
      for (let i=0;i<bags.length;i++) bags[i] = shuffled(pools[i]);
    }
    let active = shuffled([0,1,2]).filter(i => pending[i]);
    // At a mixed-deck boundary finish the old cycle before opening a new bag.
    if (level === 'mixed') active = prefer(active, i => Number(bags[i].length > 0));
    // Give priority to the level furthest behind its share of the game.
    active = prefer(active, i => pending[i]*count - quota[i]*(count-turn-1));
    if (last !== undefined) active = prefer(active, i => Number(intensity(last) !== LEVELS[i]));
    const i = fixed ? LEVELS.indexOf(intensity(example)) : active[0];
    pending[i]--;
    if (!bags[i].length) bags[i] = shuffled(pools[i]);
    let eligible = bags[i].filter(id => !drawn.has(id));
    const fresh = eligible.filter(id => !lastGame.has(id));
    if (fresh.length) eligible=fresh;
    eligible = prefer(eligible, id => -(themeCounts[theme(id)] || 0));
    if (last !== undefined) eligible = prefer(eligible, id => Number(theme(id) !== theme(last)));
    const scenario = fixed ? example : eligible[0];
    bags[i].splice(bags[i].indexOf(scenario),1);
    drawn.add(scenario);
    themeCounts[theme(scenario)] = (themeCounts[theme(scenario)] || 0) + 1;
    const ids = [0,1,2];
    rounds.push({scenario, order:shuffled(ids), answer:fixed ? 0 : shuffled(ids)[0]});
    last = scenario;
  }
  return {rounds,remaining:bags.flat()};
}

function validSetup(names, mode, timed) {
  return Array.isArray(names) && names.length >= 3 && names.length <= 8 &&
    names.every(n => typeof n === 'string' && n.trim() && n.length <= 24) &&
    unique(names.map(n => n.trim().toLowerCase())) &&
    ['six', 'each', 'custom'].includes(mode) && typeof timed === 'boolean';
}

export function newGame(names, mode = 'six', timed = true, demo = false, level = 'mixed', options = {}) {
  const team = names.map(name => name.trim());
  if (!validSetup(team, mode, timed)) throw new Error('Skriv 3–8 forskellige navne på højst 24 tegn hver.');
  const amount = lengthFor(mode,team.length,options.amount);
  const mix = level === 'custom' ? options.mix : null;
  if (level === 'custom' ? !validMix(mix) || sum(mix) !== amount : !validLevel(level)) {
    throw new Error('Vælg en gyldig fordeling af missionerne.');
  }
  if (!preview({mode,level,amount,mix},team.length)) throw new Error('Vælg mindst én runde og højst ' + LIMIT + ' pr. niveau.');
  const prior = !demo && options.level === level && options.remaining ? options : null;
  return {
    names: team, mode, timed, level, amount, mix, catalogSize:all.length, ...deal(amount,demo,prior,level,mix),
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
      if (action === 'again') return newGame(names,state.mode,timed,false,state.level,state);
      break;
  }
  return state;
}

function validRounds(rounds, count) {
  if (!Array.isArray(rounds) || rounds.length !== count) return false;
  // A v1 game for seven or eight players recycled the first six scenes.
  const batchSize = count > 6 && rounds.every(r => inRange(r.scenario,6)) ? 6 : SCENARIOS.length;
  return rounds.every(({ scenario, order, answer }, i) => {
    if (!inRange(scenario, SCENARIOS.length) || !Array.isArray(order) || order.length !== 3 ||
        !unique(order) || !order.every(id => inRange(id, 3)) || !order.includes(answer)) return false;
    const batch = i - i % batchSize;
    return unique(rounds.slice(batch, i + 1).map(r => r.scenario)) &&
      !rounds.slice(0, i).some(r => r.scenario === scenario && r.answer === answer);
  });
}

// A reload never reopens a secret screen, even if the browser did not
// fire its background event before closing. Already picked goods survive.
export function restore(raw) {
  if (typeof raw !== 'string') return null;
  try {
    const saved = JSON.parse(raw);
    const { names, mode, timed, rounds, index, stage, picked, guessed, scores, deadline, remaining, level = 'mixed' } = saved;
    if (!validSetup(names,mode,timed)) return null;
    const amount = lengthFor(mode,names.length,saved.amount);
    const mix = saved.mix ?? null;
    if (saved.amount !== undefined && saved.amount !== amount) return null;
    if (level === 'custom' ? !validMix(mix) || sum(mix) !== amount : !validLevel(level) || mix !== null) return null;
    if (!preview({mode,level,amount,mix},names.length) || !validRounds(rounds,amount) ||
        !inRange(index, rounds.length) || ![...skippable, 'toast', 'done'].includes(stage)) return null;
    if (stage === 'done' && index !== rounds.length - 1) return null;
    const allowed = mix ?? preset(level);
    const pool = pools.flatMap((ids,i) => allowed[i] ? ids : []);
    const stockSize = saved.catalogSize ?? (saved.level === undefined ? 56 : 156);
    if (![56,156,all.length].includes(stockSize)) return null;
    const eligible = id => id < stockSize && pool.includes(id);
    if (!rounds.every(r => eligible(r.scenario))) return null;
    if (mix && mix.some((n,i)=>n !== rounds.filter(r=>intensity(r.scenario)===LEVELS[i]).length)) return null;
    if (remaining !== undefined && (!Array.isArray(remaining) || !unique(remaining) ||
        !remaining.every(eligible))) return null;
    // Keep already dealt rounds intact and add each newly eligible scene once.
    const unused = remaining ?? pool.filter(id => !rounds.some(r => r.scenario === id));
    if (remaining !== undefined && stockSize < all.length) unused.push(...pool.filter(id=>id>=stockSize).sort((a,b)=>a-b));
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
      level, amount, mix, catalogSize:all.length, remaining:unused,
      picked, guessed, scores, deadline
    };
  } catch {
    return null;
  }
}
