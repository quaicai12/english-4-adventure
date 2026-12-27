// Grade 4 card and question-family regression checks.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),file=f=>fs.readFileSync(path.join(root,f),'utf8');
const ctx={console,assert,localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:false}),document:{addEventListener(){}},setInterval(){},Image:function(){}};ctx.window=ctx;
vm.createContext(ctx);
for(const f of ['quest-curriculum.js','quest-question-art.js','quest-art.js','quest-action.js'])vm.runInContext(file(f),ctx);
const src=file('quest.js'),program=src.slice(0,src.indexOf('// ---------- BOOT ----------'))+`\nthis.api={GEN,SETTINGS,CARDS,SPECIAL_KINDS,genQuestion,specialQuestion,valid,checkAnswer,CARD_MOVES,CHARS,UNIT_QUIZ,VOCAB,EVENTS,TTS};\n}`;
vm.runInContext(program,ctx);
const a=ctx.api, groups=Object.keys(a.SETTINGS.groups);let samples=0;const totals={},actual={},modes=new Set;
assert.equal(Object.keys(a.CARDS).length,46);
assert.equal(a.EVENTS.length,17);
for(const ch of Object.values(a.CHARS)){assert.equal(ch.deck.length,10);ch.deck.forEach(id=>assert.ok(a.CARDS[id],id));}
for(const c of Object.values(a.CARDS)){assert.ok(c.up);if(a.SPECIAL_KINDS.includes(c.q))assert.ok(ctx.WQ_ART.cards[c.img]||ctx.WQ_ART.sprites[c.img]);}
a.TTS.ok=true;
for(const group of groups.filter(g=>g!=='custom')){
 groups.forEach(g=>a.SETTINGS.groups[g]=g===group);
 for(const k of a.SPECIAL_KINDS)for(let i=0;i<10;i++){
  const q=a.genQuestion(k,{act:3,topic:[group],topicOnly:true});assert.ok(a.valid(q),JSON.stringify(q));assert.ok(q.groups.includes(group),group+' '+k+' '+JSON.stringify(q));assert.ok(a.checkAnswer(q,q.mode==='match'?0:q.answer));samples++;
  totals[k]=(totals[k]||0)+1;if(q.kind===k)actual[k]=(actual[k]||0)+1;
  if(q.kind==='piclisten'){assert.ok(q.listen&&q.picOpts&&q.hideLabels);assert.ok(q.options.every(o=>ctx.WQ_QART.words[o]));}
  if(q.kind==='count')assert.ok(q.visualCount>0);
  if(q.kind==='reading')assert.ok(q.html.includes('class="reading"')&&q.text.length>0);
  modes.add(q.mode);
 }
}
groups.forEach(g=>a.SETTINGS.groups[g]=true);
for(const k of a.SPECIAL_KINDS){let n=0;for(let i=0;i<80;i++){const q=a.genQuestion(k,{act:3});assert.ok(a.valid(q));if(q.kind===k)n++;samples++;}assert.ok(n>=70,k+' accessible only '+n);}
a.SETTINGS.tts=false;for(let i=0;i<300;i++){const q=a.genQuestion('any',{act:3});assert.ok(!q.listen,'listening while muted');samples++;}
console.log('PASS:',samples,'new-family samples;',a.UNIT_QUIZ.length,'original curriculum rows;',a.VOCAB.length,'vocab entries;',Object.keys(a.CARDS).length,'cards;',a.EVENTS.length,'events. Modes:',[...modes].join(', '));
console.log('Exact family results by selected topic:',JSON.stringify(actual));
