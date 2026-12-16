import { SCENARIOS } from './scenarios.js';
import { UNDER_CARDS, EXTRAS } from './under-disken.js';

const skippable = ['handoff', 'secret', 'sealed', 'clerk', 'extra', 'vote', 'story', 'score'];
const under = new Map(UNDER_CARDS.map(card => [card.id,card]));
const variants = ['mixed','clerk','extra'];
const kindAt = (variant,i) => variant === 'mixed' ? (i%3===2 ? 'extra':'clerk') : variant;
const underIds = [...under.keys()];
const extraIds = EXTRAS.map((_,i)=>i);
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
    rounds.push(cardFor(scenario,fixed));
    last = scenario;
  }
  return {rounds,remaining:bags.flat()};
}

function cardFor(scenario, fixed=false) {
  const scene = under.get(scenario) ?? SCENARIOS[scenario];
  const ids = scene.missions.map(m=>m.id);
  return {scenario, order:shuffled(ids), answer: fixed ? ids[0] : shuffled(ids)[0]};
}

export function currentScene(state) {
  const id = state.rounds[state.index].scenario;
  return state.pack==='under' ? under.get(id) : SCENARIOS[id];
}

export function missionFor(state) {
  return currentScene(state).missions.find(m=>m.id===state.rounds[state.index].answer);
}

export function questionFor(state) {
  const [a,b] = [...state.picked].sort((a,b)=>a-b);
  const specific = currentScene(state).questions[a+'-'+b];
  if (specific) return specific;
  const fallback = [
    'Skal jeg tage dem på hver sin bon, eller har du allerede opgivet at forklare det til revisoren?',
    'Hvad står der på den indkøbsseddel, og hvem fanden har skrevet under på den?',
    'Hvilken af de to ting skal jeg pakke ind, hvis din svigermor kommer ind ad døren?',
    'Hvilken af de her to varer fik dig til at tænke »så mangler jeg bare den anden«?',
    'Hvis du kommer tilbage med en reklamation i morgen, hvad skal jeg så advare dagvagten om?'
  ];
  return fallback[(state.index+a+b)%fallback.length];
}

// Count each role separately so a third-round special doesn't lock someone
// out of being the clerk when three people play.
function nextHelper(rounds,kind,size,start) {
  const history = rounds.filter(r=>r.kind===kind);
  const last = history.at(-1)?.helper ?? start ?? rounds.at(-1)?.helper ?? 0;
  const candidates = Array.from({length:size},(_,i)=>(i+last+1)%size)
    .filter(i=>i!==rounds.length%size);
  const available = candidates.filter(i=>i!==last);
  const byRole = prefer(available,i=>-history.filter(r=>r.helper===i).length);
  return prefer(byRole,i=>-rounds.filter(r=>r.helper===i).length)[0];
}

function underDeal(size,amount,variant,demo,previous) {
  if (!variants.includes(variant) || !['six','each'].includes(previous.mode)) {
    throw new Error('Vælg en korttype og et antal runder.');
  }
  const rounds = [];
  let remaining = demo || !previous.remaining ? shuffled(underIds) : [...previous.remaining];
  const prior = previous.rounds ?? [];
  for (let i=0;i<amount;i++) {
    const kind = kindAt(variant,i);
    const helper = nextHelper(rounds,kind,size,prior.findLast(r=>r.kind===kind)?.helper);
    const fixed = demo && i===0;
    if (!remaining.length) {
      const recent = new Set([...prior,...rounds].slice(-8).map(r=>r.scenario));
      remaining = shuffled(underIds).sort((a,b)=>Number(recent.has(a))-Number(recent.has(b)));
    }
    const index = fixed ? remaining.indexOf(UNDER_CARDS[Number(kind==='extra')].id) : 0;
    rounds.push({...cardFor(remaining.splice(index,1)[0],fixed),kind,helper});
  }
  const extras = demo ? [0,...shuffled(extraIds.slice(1))] : previous.extras ?? shuffled(extraIds);
  return {pack:'under',variant,rounds,remaining,extras,extra:null,question:null};
}

// Consume one card at the front of the buyer's own queue. Future deals
// move forward, while the role, buyer and chosen level stay in their slots.
function replaceCard(state) {
  const {index,rounds} = state;
  const adult = state.pack==='under';
  const old = rounds[index].scenario;
  const pool = adult ? underIds : pools[LEVELS.indexOf(intensity(old))];
  const queue = rounds.slice(index+1).filter(r=>pool.includes(r.scenario)).map(r=>r.scenario);
  const remaining = [...state.remaining];
  let candidates = remaining.filter(id=>pool.includes(id));
  if (!candidates.length) {
    const recent = new Set(rounds.map(r=>r.scenario));
    candidates = shuffled(pool).sort((a,b)=>Number(recent.has(a))-Number(recent.has(b)));
    remaining.push(...candidates);
  }
  const tail = queue.at(-1) ?? old;
  const refill = candidates.find(id=>id!==tail) ?? candidates[0];
  queue.push(refill);
  remaining.splice(remaining.indexOf(refill),1);
  const next = rounds.map((r,i)=>i<index || !pool.includes(r.scenario) ? r :
    {...r,...cardFor(queue.shift())});
  return {...state, ...cleanTurn(state), stage:'handoff', rounds:next, remaining,
    revision:(state.revision??0)+1};
}

function cleanTurn(state) {
  return {picked:[],guessed:[],deadline:null,...(state.pack==='under' ? {extra:null,question:null} : {})};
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
  if (options.pack==='under') {
    return {
      names:team, mode, timed, amount, index:0, stage:'handoff', scores:team.map(()=>0),
      picked:[], guessed:[], deadline:null,
      ...underDeal(team.length,amount,options.variant??'mixed',demo,{...options,mode})
    };
  }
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
  if (!['clerk', 'extra', 'vote', 'story', 'score'].includes(state.stage)) return null;
  const round = state.rounds[state.index];
  const scene = currentScene(state);
  const items = state.picked.map(i => scene.items[i]);
  if (state.extra) items.push(state.extra.text);
  return {
    items, options: round.order.map(id => scene.missions.find(m=>m.id===id).text)
  };
}

function advance(state) {
  const done = state.index === state.rounds.length - 1;
  return {
    ...state, stage: done ? 'done' : 'handoff', index: done ? state.index : state.index + 1,
    ...cleanTurn(state)
  };
}

// Only the active stage can handle an action. Point awards and skips must
// also carry the index of the round that rendered the button.
export function step(state, action, value) {
  const { stage, index, names, picked, guessed, timed } = state;
  if (action==='new-slip' && value===(state.revision??0) && skippable.includes(stage)) return replaceCard(state);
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
      if (action === 'tear') return { ...state, stage: state.pack==='under' ? state.rounds[index].kind : 'vote' };
      break;
    case 'clerk':
      if (!state.question && ['suggest','own-question'].includes(action)) return {...state,question:action};
      if (action==='to-vote' && state.question) return {...state,stage:'vote',question:null};
      break;
    case 'extra': {
      if (action==='draw-extra') {
        const [id,...extras] = state.extras.length ? state.extras : shuffled(extraIds);
        return {...state,stage:'vote',extras,extra:{kind:'draw',text:EXTRAS[id]}};
      }
      if (action==='spoken-extra') return {...state,stage:'vote',extra:{kind:'spoken',text:'Varen, der blev sagt højt'}};
      if (action==='save-extra' && typeof value==='string' && value.trim()) {
        return {...state,stage:'vote',extra:{kind:'written',text:value}};
      }
      break;
    }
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

function validRounds(rounds, count, revision) {
  if (!Array.isArray(rounds) || rounds.length !== count) return false;
  // A v1 game for seven or eight players recycled the first six scenes.
  const batchSize = count > 6 && rounds.every(r => inRange(r.scenario,6)) ? 6 : SCENARIOS.length;
  return rounds.every(({ scenario, order, answer }, i) => {
    if (!inRange(scenario, SCENARIOS.length) || !Array.isArray(order) || order.length !== 3 ||
        !unique(order) || !order.every(id => inRange(id, 3)) || !order.includes(answer)) return false;
    // Discarded cards count as draws. Two recorded turns can have the same
    // scene if the player exhausted the bag between them.
    if (revision) return true;
    const batch = i - i % batchSize;
    return unique(rounds.slice(batch, i + 1).map(r => r.scenario)) &&
      !rounds.slice(0, i).some(r => r.scenario === scenario && r.answer === answer);
  });
}

function validUnder(saved, amount) {
  const { names,mode,rounds,remaining,index,stage,extra,extras,variant,question } = saved;
  if (mode==='custom' || !variants.includes(variant) || rounds.length!==amount) return false;
  if (!Array.isArray(extras) || !unique(extras) || !extras.every(i=>inRange(i,EXTRAS.length))) return false;
  if (!Array.isArray(remaining) || !unique(remaining) || !remaining.every(id=>under.has(id))) return false;
  if (!rounds.every(({scenario,helper,kind,answer,order},i)=>
    under.has(scenario) && (saved.revision || scenario!==rounds[i-1]?.scenario) && inRange(helper,names.length) &&
    helper!==i%names.length && kind===kindAt(variant,i) && Array.isArray(order) && order.length===3 &&
    unique(order) && order.includes(answer) && under.get(scenario).missions.every(m=>order.includes(m.id))
  )) return false;
  const kind = rounds[index].kind;
  if (['clerk','extra'].includes(stage) && stage!==kind) return false;
  if (question!==null && (stage!=='clerk' || !['suggest','own-question'].includes(question))) return false;
  if (kind==='extra' && ['vote','story','score','toast'].includes(stage)) {
    if (!extra || typeof extra.text!=='string' || !extra.text.trim()) return false;
    if (extra.kind==='draw') return EXTRAS.includes(extra.text);
    if (extra.kind==='spoken') return extra.text==='Varen, der blev sagt højt';
    return extra.kind==='written';
  }
  return extra===null;
}

function restoreBase(saved, amount, level) {
    const {rounds,remaining,stage} = saved;
    const mix = saved.mix ?? null;
    if (['extra','clerk'].includes(stage) || saved.pack!==undefined) return null;
    if (level === 'custom' ? !validMix(mix) || sum(mix) !== amount : !validLevel(level) || mix !== null) return null;
    if (!preview({mode:saved.mode,level,amount,mix},saved.names.length) || !validRounds(rounds,amount,saved.revision)) return null;
    const allowed = mix ?? preset(level);
    const pool = pools.flatMap((ids,i) => allowed[i] ? ids : []);
    const stockSize = saved.catalogSize ?? (saved.level === undefined ? 56 : 156);
    if (![56,156,all.length].includes(stockSize)) return null;
    const eligible = id => id < stockSize && pool.includes(id);
    if (!rounds.every(r => eligible(r.scenario))) return null;
    if (mix && mix.some((n,i)=>n !== rounds.filter(r=>intensity(r.scenario)===LEVELS[i]).length)) return null;
    if (remaining !== undefined && (!Array.isArray(remaining) || !unique(remaining) ||
        !remaining.every(eligible))) return null;
    const unused = remaining ?? pool.filter(id => !rounds.some(r => r.scenario === id));
    if (remaining !== undefined && stockSize < all.length) unused.push(...pool.filter(id=>id>=stockSize).sort((a,b)=>a-b));
    return { level, mix, catalogSize:all.length, remaining:unused };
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
    if (saved.amount !== undefined && saved.amount !== amount) return null;
    if (!Array.isArray(rounds) || !inRange(index,rounds.length) || ![...skippable,'toast','done'].includes(stage)) return null;
    if (saved.revision!==undefined && (!Number.isSafeInteger(saved.revision) || saved.revision<1)) return null;
    if (stage === 'done' && index !== rounds.length - 1) return null;
    let deck;
    if (saved.pack==='under') {
      if (!validUnder(saved,amount)) return null;
      const {pack,variant,extras,extra,question} = saved;
      deck = {pack,variant,remaining,extras,extra,question};
    } else {
      deck = restoreBase(saved,amount,level);
      if (!deck) return null;
    }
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
      ...deck, amount, ...(saved.revision ? {revision:saved.revision} : {}),
      picked, guessed, scores, deadline
    };
  } catch {
    return null;
  }
}
