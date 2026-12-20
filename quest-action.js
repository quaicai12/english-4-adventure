// Word Quest combat animation and pixel effects, no change to combat rules.
(function () {
  'use strict';
  const base = './assets/quest/action/';
  const poses = ['idle-a','idle-b','blink','windup','attack','follow','hurt','guard','victory'];
  const heroes = ['hero','monitor','runner','teacher'];
  const effects = ['slash','impact','shield','fire','vortex','wave','lightning','heal','rune'];
  const loaded = new Map();
  const urls = (name, pose) => base + name + '-' + pose + '.png';
  const effectURL = name => base + 'fx-' + name + '.png';
  function warm(url) {
    if (loaded.has(url)) return;
    const image = new Image();
    loaded.set(url, image);
    image.src = url;
  }
  function available(url) {
    warm(url); const image = loaded.get(url);
    return image && image.complete && image.naturalWidth > 0 ? url : null;
  }
  function warmHero(name) {
    if (heroes.indexOf(name) < 0) return;
    poses.forEach(pose => warm(urls(name, pose)));
  }
  function frame(name, pose) {
    if (heroes.indexOf(name) < 0 || poses.indexOf(pose) < 0) return null;
    return available(urls(name, pose));
  }
  function point(target) {
    if (Array.isArray(target)) return { x: target[0], y: target[1], size: 120 };
    if (!target || !target.getBoundingClientRect) return null;
    const sprite = target.querySelector('.esp,.hsp') || target;
    const r = sprite.getBoundingClientRect();
    return r.width && r.height ? { x:r.left+r.width/2, y:r.top+r.height/2, size:Math.min(260, Math.max(85,r.width)) } : null;
  }
  function effect(name, target, options) {
    const o = options || {}, p = point(target), layer = document.getElementById('fx');
    if (!p || !layer || effects.indexOf(name)<0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const url = available(effectURL(name));
    if (!url) return false;
    const img = document.createElement('img');
    img.src = url; img.alt = ''; img.draggable = false;
    img.className = 'wq-vfx wq-vfx-' + name + (o.motion ? ' wq-vfx-' + o.motion : '');
    const size = Math.round(Math.min(o.max || 360, p.size*(o.scale || 1.25)));
    img.style.setProperty('--size', size+'px');
    img.style.setProperty('--duration', (o.ms || 580)+'ms');
    img.style.setProperty('--angle', (o.angle || 0)+'deg');
    img.style.setProperty('--delay', (o.delay || 0)+'ms');
    img.style.left = (p.x + (o.dx||0))+'px';
    img.style.top = (p.y + (o.dy||0))+'px';
    layer.appendChild(img);
    setTimeout(()=>img.remove(),(o.ms||580)+(o.delay||0)+140);
    return true;
  }
  function particles(target, color, count, strength) {
    const p = point(target), layer = document.getElementById('fx');
    if (!p || !layer || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const n = Math.min(28, count), scale = Math.max(.6,p.size/150)*(strength||1);
    for (let i=0;i<n;i++) {
      const d=document.createElement('i'), a=Math.random()*Math.PI*2, r=(28+Math.random()*75)*scale;
      d.className='wq-chip';
      d.style.left=p.x+'px'; d.style.top=p.y+'px';
      d.style.setProperty('--dx', Math.round(Math.cos(a)*r)+'px');
      d.style.setProperty('--dy', Math.round(Math.sin(a)*r)+'px');
      d.style.setProperty('--pcolor',i%4===0?'#fff8d6':color);
      d.style.setProperty('--psize', (i%5===0?9:3+Math.round(Math.random()*4))+'px');
      d.style.setProperty('--pr', Math.round(Math.random()*240)+'deg');
      layer.appendChild(d); setTimeout(()=>d.remove(),740);
    }
  }
  effects.forEach(name=>warm(effectURL(name)));
  window.WQ_ACTION={warmHero,frame,effect,particles,effectURL};
})();
