(function(){
function read(k){try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}}
function scores(){const island=read('eai4'),quest=read('wq_meta');document.getElementById('island-stars').textContent=Object.values(island.stars||{}).reduce((a,b)=>a+(Number(b)||0),0);document.getElementById('quest-correct').textContent=Number(quest.correct)||0}
scores();addEventListener('pageshow',scores);
const m=document.getElementById('guide-modal'),open=document.getElementById('guide-open'),bottom=document.getElementById('guide-bottom'),close=document.getElementById('guide-close'),done=document.getElementById('guide-done');
function show(){m.hidden=false;close.focus()}function hide(){m.hidden=true;open.focus()}
open.onclick=bottom.onclick=show;close.onclick=done.onclick=hide;m.onclick=e=>{if(e.target===m)hide()};addEventListener('keydown',e=>{if(!m.hidden&&e.key==='Escape')hide()});
})();
