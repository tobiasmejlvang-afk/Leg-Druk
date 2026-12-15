// Short, input-driven register sounds. The game also works with audio blocked.
let audio;
function playSound(cue) {
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    if (!audio || audio.state === 'closed') audio = new Context();
    const ctx = audio;
    if (ctx.state === 'suspended') ctx.resume().catch(()=>{});
    const note = (hz,delay=0,length=.09,level=.038,end=hz) => {
      const t = ctx.currentTime+delay, voice = ctx.createOscillator(), gain = ctx.createGain();
      voice.frequency.setValueAtTime(hz,t);
      voice.frequency.exponentialRampToValueAtTime(end,t+length);
      gain.gain.setValueAtTime(.0001,t);
      gain.gain.exponentialRampToValueAtTime(level,t+.006);
      gain.gain.exponentialRampToValueAtTime(.0001,t+length);
      voice.connect(gain);gain.connect(ctx.destination);
      voice.start(t);voice.stop(t+length+.01);
    };
    if (cue==='tear' || cue==='print') {
      const printing=cue==='print', length=printing ? .35 : .23;
      const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*length),ctx.sampleRate);
      const samples=buffer.getChannelData(0);
      for (let i=0;i<samples.length;i++) {
        const f=i/samples.length;
        const pulse=printing ? ((f*9)%1<.52 ? 1 : .08) : .6+.4*Math.sin(f*140);
        samples[i]=(Math.random()*2-1)*Math.sin(f*Math.PI)*pulse*(printing ? .071 : .14);
      }
      const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
      src.buffer=buffer;filter.type='bandpass';filter.frequency.value=printing ? 1150 : 3100;
      filter.frequency.exponentialRampToValueAtTime(printing?950:1350,ctx.currentTime+length);
      src.connect(filter);filter.connect(ctx.destination);src.start();
      if (printing) note(300,0,.32,.018,240);
    } else if (cue==='pick') note(1210,0,.088);
    else if (cue==='stamp') {note(175,0,.13,.12,55);note(740,.085,.18);}
    else if (cue==='coin') {note(830);note(1245,.058,.22);}
    else if (cue==='win') [523,659,784,1047].forEach((hz,i)=>note(hz,.084*i,.28,.05));
  } catch { /* Audio is an enhancement only. */ }
}

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export function motionAllowed() {
  return !motionQuery.matches && !document.documentElement.classList.contains('reduce-motion');
}

// Paper chaff scatters at the tear. Two party poppers fire for a clean sweep
// and at the end of the game. A single canvas is removed when the burst ends.
function paperBurst(root, tear) {
  const canvas=document.createElement('canvas');
  canvas.className='k-confetti';canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  const w=innerWidth,h=innerHeight,dpr=Math.min(2,window.devicePixelRatio || 1);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  ctx.scale(dpr,dpr);
  root.appendChild(canvas);
  const lip=root.querySelector('.k-slip')?.getBoundingClientRect();
  const colors=tear?['#fff4d9','#e5cc98','#ffebc4']:['#ffc457','#e94a32','#fff4d9','#70d4a0','#f58e48'];
  const rnd=Math.random;
  const bits=Array.from({length:tear ? 36 : 86},(_,i)=>{
    const fromLeft=i%2===0;
    return {
      x:tear ? lip.left+rnd()*lip.width : fromLeft?0:w,
      y:tear ? lip.top+3 : h*(.63+rnd()*.16),
      vx:tear ? (rnd()-.5)*245 : (fromLeft?1:-1)*Math.min(920,w)*(.22+rnd()*.85),
      vy:tear ? -55-rnd()*170 : -Math.sqrt(h*1800)*(.62+rnd()*.44),
      angle:rnd()*6, spin:(rnd()-.5)*19, size:(tear?3:5)+rnd()*5, color:colors[i%colors.length]
    };
  });
  const start=performance.now(),duration=tear ? .54 : 1.75;
  function paint(now) {
    const t=Math.max(0,(now-start)/1000);
    if (!canvas.isConnected || t>=duration || document.hidden || !motionAllowed()) {
      canvas.remove();return;
    }
    ctx.clearRect(0,0,w,h);
    ctx.globalAlpha=Math.min(1,(duration-t)*4);
    for(const bit of bits) {
      const x=bit.x+bit.vx*(1-Math.exp(-1.36*t))/1.36;
      const y=bit.y+bit.vy*t+545*t*t;
      ctx.save();ctx.translate(x,y);ctx.rotate(bit.angle+bit.spin*t);
      ctx.scale(Math.cos(8*t+bit.angle),1);
      ctx.fillStyle=bit.color;ctx.fillRect(-bit.size/2,-bit.size*.8,bit.size,bit.size*1.6);
      ctx.restore();
    }
    requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}

export function celebrate(root, cue, sound, choice) {
  if (!root || !cue || document.hidden) return;
  if (sound) playSound(cue);
  if (!motionAllowed() || !root.animate) return;
  const tween=(node,frames,duration,delay=0)=>node?.animate(frames,{
    duration, delay, easing:'cubic-bezier(.19,.8,.3,1)', fill:'backwards'
  });
  const find=s=>root.querySelector(s);
  const pop=[{transform:'scale(.64) rotate(-12deg)'},{transform:'scale(1.13) rotate(4deg)'},{transform:'none'}];
  if (cue==='open') {
    tween(find('.k-art .k-tag'),[
      {transform:'rotate(17deg)'},{transform:'rotate(-11deg)'},{transform:'rotate(0deg)'},{transform:'rotate(-4deg)'}
    ],760,100);
    tween(find('.k-art img'),[{transform:'translate(-14%,4%) rotate(-9deg)'},{transform:'translate(2%,-4%) rotate(3deg)'},{transform:'none'}],570);
  } else if (cue==='pass') {
    tween(find('.k-handoff img'),[{transform:'translateX(-22%) rotate(-12deg)',opacity:.6},{transform:'translateX(4%) rotate(3deg)'},{transform:'none'}],460);
  } else if (cue==='pick' || cue==='coin') {
    tween(choice?.querySelector('.k-check'),pop,300);
    tween(choice?.querySelector('b'),[{transform:'translateY(9px)',opacity:0},{transform:'translateY(-3px)'},{transform:'none',opacity:1}],330);
    if (choice?.matches('.k-goods .k-choice')) {
      const scan=document.createElement('i');scan.className='k-scan';scan.setAttribute('aria-hidden','true');
      choice.appendChild(scan);
      const run=tween(scan,[{transform:'translateX(-100%)'},{transform:'translateX(100%)'}],350);
      run.onfinish=()=>scan.remove();
    }
  } else if (cue==='print') {
    tween(find('.k-tear .k-sheet'),[
      {transform:'translateY(-98%)'},{transform:'translateY(-60%)',offset:.27},
      {transform:'translateY(-55%)',offset:.42},{transform:'translateY(-18%)',offset:.77},
      {transform:'translateY(-17%)',offset:.84},{transform:'none'}
    ],440);
    tween(find('.k-drag .icon'),[{transform:'none'},{transform:'translateX(16px)'},{transform:'none'}],720,440);
  } else if (cue==='tear') {
    paperBurst(root,true);
    tween(find('.k-slip'),[{transform:'translateY(-24px) rotate(-3deg)'},{transform:'translateY(4px) rotate(.6deg)'},{transform:'none'}],380);
  } else if (cue==='stamp') {
    tween(find('.k-answer'),[{transform:'scale(2.1) rotate(16deg)',opacity:.15},{transform:'scale(.88) rotate(-12deg)',opacity:1,offset:.55},{transform:'none'}],370);
    tween(find('.k-story .k-mission'),[{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],260,105);
  } else if (cue==='win') {
    paperBurst(root,false);
    tween(find('.k-final>.icon, .k-handoff img'),pop,450);
    root.querySelectorAll('.k-final .k-list li').forEach((row,i)=>{
      tween(row,[{transform:'translateY(7px)',opacity:.5},{transform:'none',opacity:1}],260,42*i);
    });
  }
}
