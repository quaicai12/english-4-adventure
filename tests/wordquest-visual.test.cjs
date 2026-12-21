// Run: node tests/wordquest-visual.test.cjs
// Tests the actual generators and event handlers using an isolated VM, without browser or game state.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = fs.existsSync(path.resolve(__dirname,'../quest.js')) ? path.resolve(__dirname,'..') : path.resolve(__dirname,'../dist');
const file = name=>fs.readFileSync(path.join(root,name),'utf8');
const ctx={console,localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:false}),assert};ctx.window=ctx;
vm.createContext(ctx);
for(const name of ['quest-curriculum.js','quest-question-art.js'])vm.runInContext(file(name),ctx);
const src=file('quest.js');
const slice=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const program = src.slice(0,src.indexOf('function lev(')) + slice('const PIC_WORDS =','// ===== HERO ANIMATION') + slice('const ACT_INFO =','const ASC =') + slice('const mcq =','async function showEvent()') + `
let captures=[], intros=[];
const RUN={hp:100,max:100,deck:[],gold:0};
const SPR={};
const AU={sfx(){}};
const esc=s=>String(s);
function evScreen(s,t,h,c){intros.push(h);return Promise.resolve(0)}
function ask(q){captures.push(q);return Promise.resolve({ok:false})}
function evResult(){return Promise.resolve()}
function nodeDone(){}
let passed=0;
const fail=(q,msg)=>assert.ok(false,msg+': '+JSON.stringify(q));
const check=q=>{assert.ok(visualComplete(q),'visualComplete '+JSON.stringify(q));assert.ok(valid(q),'valid '+JSON.stringify(q));passed++;return q};
const count=h=>(h.match(/class="count-item"/g)||[]).length;
const all=Object.keys(SETTINGS.groups);
const enabled=()=>all.forEach(g=>SETTINGS.groups[g]=true);
const assets=new Set();
function collect(h){for(const m of String(h||'').matchAll(/(?:url\\(\\.\\/|src="\\.\\/)(assets\\/[^)" ]+)/g))assets.add(m[1]);}
async function event(id,seq){captures=[];intros=[];RNG=()=>seq.length?seq.shift():.45;await EVENTS.find(e=>e.id===id).run();assert.equal(captures.length,1,id);const q=check(captures[0]);assert.ok(q.html,id+' context missing');collect(q.html);assert.ok(intros[0].includes(q.html)||['timetable','postcard','ghost'].includes(id),id+' context changed');return q}
(async()=>{
 // Every possible farm type/number combination.
 for(let n=3;n<=9;n++)for(let j=0;j<3;j++){const q=await event('farm',[(n-3+.1)/7,(j+.1)/3]);assert.equal(count(q.html),n);assert.ok(q.answer.includes(numWord(n)));assert.ok(q.text.includes(['cows','pigs','chickens'][j]));}
 for(let j=0;j<3;j++)await event('weather',[(j+.1)/3]);
 for(let j=0;j<5;j++)await event('timetable',[(j+.1)/5]);
 for(let j=0;j<4;j++)await event('postcard',[(j+.1)/4]);
 for(let j=0;j<3;j++)await event('ghost',[(j+.1)/3]);
 enabled();
 // Exhaust every object and number in regular count questions.
 const pluralNames=Object.keys(PLURAL);
 for(let i=0;i<pluralNames.length;i++)for(let n=1;n<=9;n++){let seq=[(i+.1)/pluralNames.length,(n-1+.1)/9];RNG=()=>seq.length?seq.shift():.4;const q=check(GEN.find(g=>g.id==='count').gen({}));assert.equal(count(q.html),n);collect(q.html)}
 // Every atlas key resolves to a local resource; test generated visuals directly.
 for(const key of Object.keys(WQ_QART.words)){const html=picTag(key);assert.ok(html,key);collect(html)}
 RNG=Math.random;
 for(const id of ['pic','picspell','listenpic','picsent','flag','clock','weekact','isday','wherewere','qa']){
  for(let j=0;j<500;j++){const q=GEN.find(g=>g.id===id).gen({});if(!q)continue;if(!visualComplete(q))fail(q,id);collect(q.html);if(q.picOpts)for(const o of q.options)collect(picTag(PIC_WORDS[o]));passed++;}
 }
 for(let u=1;u<=20;u++){all.forEach(g=>SETTINGS.groups[g]=g==='u'+u);for(let j=0;j<150;j++){const q=check(genQuestion('any',{act:3,topic:['u'+u],topicOnly:true}));collect(q.html);if(q.picOpts)for(const o of q.options)collect(picTag(PIC_WORDS[o]));}}
 enabled();for(let j=0;j<1500;j++){const q=check(genQuestion('any',{act:j%3+1}));collect(q.html)}
 assert.equal(visualComplete({prompt:'Đếm số con vật',html:''}),false);
 assert.equal(visualComplete({prompt:'Nhìn hình và trả lời',html:''}),false);
 assert.equal(visualComplete({prompt:'Nhìn lá cờ và trả lời',html:''}),false);
 assert.equal(visualComplete({prompt:'Đọc bưu thiếp',html:''}),false);
 assert.equal(visualComplete({visualCount:6,html:countArt('chick',5)}),false);
 assert.equal(visualComplete({picOpts:true,options:['not-a-picture']}),false);
 return {passed,assets:[...assets]};
})()
}`;
(async()=>{const result=await vm.runInContext(program,ctx,{timeout:120000});for(const asset of result.assets)assert.ok(fs.existsSync(path.join(root,asset)),asset+' missing');console.log('PASS:',result.passed,'question / event cases; all',result.assets.length,'local image assets found.');})().catch(e=>{console.error(e);process.exitCode=1});
