import { MOODS, LEVELS, LIMIT, distribute, sum, validMix } from './engine.js';

export const roundText = n => `${n} ${n === 1 ? 'runde' : 'runder'}`;

// Editing is local to the dialog. Only the red button commits changes.
export function openMixer(root, initial, icon, save) {
  root.querySelector('dialog')?.remove();
  const dialog = document.createElement('dialog');
  dialog.className = 'modal k-modal k-mixer';
  dialog.setAttribute('aria-labelledby','k-mix-title');
  function control(id,label,value) {
    return `<div class="k-stepper">
      <button type="button" data-delta="-1" aria-label="Færre ${label}">−</button>
      <input id="k-${id}" aria-label="${label}" type="text" inputmode="numeric" pattern="[0-9]*"
        enterkeyhint="done" autocomplete="off" value="${value}">
      <button type="button" data-delta="1" aria-label="Flere ${label}">+</button>
    </div>`;
  }
  dialog.innerHTML = `<div class="k-dialoghead">
    <h2 id="k-mix-title">Bland selv</h2>
    <button type="button" aria-label="Annuller" class="button k-btn k-link" data-cancel>${icon('close')}</button>
  </div>
  <div class="k-mix-total"><label for="k-total">Antal runder</label>${control('total','Runder i alt',sum(initial))}</div>
  <p>Vælg niveauer, eller skriv et antal ud for hvert. Sæt tallet til 0 for at springe et niveau over.</p>
  <div class="k-parts">${LEVELS.map((key,i)=>{
    const mood = MOODS[key];
    return `<div class="k-mix-row">
      <button type="button" class="k-include" data-part="${i}">
        <span>${icon('check')}</span>${mood.label.replace('Grænseoverskridende','Grænse&shy;overskridende')}
      </button>
      ${control(key,mood.label,initial[i])}
    </div>`;
  }).join('')}</div>
  <div class="k-mix-note" role="status"></div>
  <button type="button" class="button k-btn k-primary" data-apply></button>`;
  root.appendChild(dialog);
  dialog.onclose = () => dialog.remove();
  const inputs = [...dialog.querySelectorAll('input')];
  const [total,...fields] = inputs;
  const labels = [...dialog.querySelectorAll('[data-part]')];
  const note = dialog.querySelector('.k-mix-note');
  const apply = dialog.querySelector('[data-apply]');
  const value = input => /^\d+$/.test(input.value) ? Number(input.value) : NaN;
  const parts = () => fields.map(value);
  let weights = initial.slice();
  function update() {
    const mix = parts(), n = value(total);
    const badParts = mix.some(x=>!Number.isInteger(x) || x<0 || x>LIMIT);
    const valid = validMix(mix) && sum(mix) === n;
    labels.forEach((label,i)=>label.setAttribute('aria-pressed',String(mix[i] > 0)));
    const max = weights.filter(Boolean).length * LIMIT;
    for (const input of inputs) {
      input.previousElementSibling.disabled = value(input) <= (input===total ? 1 : 0);
      input.nextElementSibling.disabled = value(input) >= (input===total ? max : LIMIT);
    }
    note.classList.toggle('k-invalid',!valid);
    note.textContent = badParts ? `Skriv et helt tal fra 0 til ${LIMIT} ved hvert niveau.` :
      valid ? `Op til ${LIMIT} runder pr. niveau. Vi blander rækkefølgen.` :
      n > max ? `Vælg flere niveauer, eller sænk antallet til højst ${max}.` :
      'Vælg mindst én runde. Brug kun hele tal.';
    apply.disabled = !valid;
    apply.textContent = valid ? `Brug ${roundText(n)}` : 'Brug blandingen';
  }
  function fill(mix) {
    if (mix) fields.forEach((field,i)=>field.value=mix[i]);
    update();
  }
  function change(input) {
    if (input === total) {
      // Preserve proportions while typing a multi-digit total.
      fill(distribute(value(total),weights));
    } else {
      const mix = parts();
      total.value = mix.every(Number.isSafeInteger) ? sum(mix) : '';
      if (validMix(mix)) weights = mix;
      update();
    }
  }
  dialog.addEventListener('input',event=>{event.stopPropagation();change(event.target);});
  dialog.addEventListener('focusin',event=>{if (inputs.includes(event.target)) event.target.select();});
  dialog.addEventListener('keydown',event=>{
    if (event.key==='Enter' && inputs.includes(event.target)) {
      event.preventDefault();
      event.target.blur();
    }
  });
  dialog.addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button.hasAttribute('data-cancel')) { dialog.close(); return; }
    if (button === apply) {
      const mix = parts();
      if (!validMix(mix) || sum(mix)!==value(total)) return;
      dialog.close();
      save(mix);
      return;
    }
    if (button.hasAttribute('data-delta')) {
      const input = button.parentElement.querySelector('input');
      input.value = Math.max(input===total ? 1 : 0,(value(input)||0)+Number(button.dataset.delta));
      change(input);
      return;
    }
    if (button.hasAttribute('data-part')) {
      const index = Number(button.dataset.part);
      const enabled = parts().map((n,i)=>Number(i===index ? !(n>0) : n>0));
      const count = sum(enabled);
      if (!count) { total.value=0;fill([0,0,0]);return; }
      weights = enabled;
      const n = Math.min(count*LIMIT, Math.max(count,value(total)||count));
      total.value=n;
      fill(distribute(n,weights));
    }
  });
  update();
  dialog.showModal();
}
