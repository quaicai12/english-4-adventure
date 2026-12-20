(function(){
'use strict';
var root=document.documentElement, vv=window.visualViewport;
function fit(){
 var height=(vv&&vv.height)||window.innerHeight||root.clientHeight;
 root.style.setProperty('--app-height', Math.round(height)+'px');
 root.style.setProperty('--viewport-top', Math.max(0,Math.round(vv&&vv.offsetTop||0))+'px');
}
fit();window.addEventListener('resize',fit,{passive:true});window.addEventListener('orientationchange',function(){setTimeout(fit,180)},{passive:true});if(vv){vv.addEventListener('resize',fit,{passive:true});vv.addEventListener('scroll',fit,{passive:true});}
if(!Object.fromEntries){Object.fromEntries=function(entries){var obj={};Array.from(entries).forEach(function(e){obj[e[0]]=e[1]});return obj}}
if(!Array.prototype.flat){Array.prototype.flat=function(){return [].concat.apply([],this)}}
if(!Array.prototype.flatMap){Array.prototype.flatMap=function(f){return [].concat.apply([],this.map(f))}}
if(!window.ResizeObserver){window.ResizeObserver=function(cb){this.cb=cb;this.items=[];this.listener=()=>this.cb(this.items.map(target=>({target})));this.observe=(target)=>{this.items.push(target);this.listener();window.addEventListener('resize',this.listener)};this.disconnect=()=>{window.removeEventListener('resize',this.listener);this.items=[]}}}
window.addEventListener('error',function(e){
 var old=document.getElementById('startup-error');
 if(old)return;
 var app=document.getElementById('app');
 if(app&&(!app.children.length||app.textContent.includes('Đang tải...'))){
 var msg=document.createElement('div');msg.id='startup-error';msg.className='js-warning';msg.textContent='Không tải được trò chơi. Hãy mở lại đường link trong Safari hoặc Chrome và thử tải lại trang.';app.prepend(msg);
 }
});
if('serviceWorker' in navigator && location.protocol==='https:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
})();
