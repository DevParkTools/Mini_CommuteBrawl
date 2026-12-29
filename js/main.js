OV.addEventListener('click',e=>{
SND.init();SND.resume();
const t=e.target.closest('[data-a]');if(!t)return;
const a=t.dataset.a,v=t.dataset.v;SND.sel();
if(a==='slots')ovGo('slots');
else if(a==='versus')Match.open();
else if(a==='rotate')DPRotate.toggle();
else if(a==='go')ovGo(v);
else if(a==='back')ovBack();
else if(a==='slot'){const d=loadSlot(+v);ovGo(d?'slotmenu':'newgame',+v)}
else if(a==='newg')ovGo('newgame',+v);
else if(a==='newok')startNew(+v,+OV.querySelector('#ng1').value,+OV.querySelector('#ng2').value);
else if(a==='cont')contSlot(+v,+t.dataset.s);
else if(a==='del')ovGo('del',+v);
else if(a==='delok'){delSlot(+v);ovStack.pop();ovBack()}
else if(a==='resume')doResume();
else if(a==='quit')quitToTitle();
else if(a==='shot'){render();cv.toBlob(b=>{if(!b)return;const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='retire_road_'+Date.now()+'.png';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)})}
else if(a==='fs'){const el=document.documentElement;try{document.fullscreenElement?document.exitFullscreen():(el.requestFullscreen&&el.requestFullscreen())}catch(x){}}
});
OV.addEventListener('input',e=>{
const t=e.target,k=t.dataset.c;if(!k)return;
if(t.type==='range'){CFG[k]=+t.value/100;const sp=OV.querySelector('#v_'+k);if(sp)sp.textContent=t.value}
else CFG[k]=t.dataset.f?parseFloat(t.value):+t.value;
applyCfg();
});
window.addEventListener('keydown',e=>{
if(!ovOpen)return;
e.stopImmediatePropagation();
SND.init();SND.resume();
const items=[...OV.querySelectorAll('.nav:not([disabled])')].filter(x=>x.offsetParent);
const i=items.indexOf(document.activeElement);
if(e.code==='ArrowDown'||e.code==='ArrowUp'){
e.preventDefault();
const n=items[(i+(e.code==='ArrowDown'?1:-1)+items.length)%items.length];
if(n){n.focus();n.scrollIntoView({block:'nearest'})}
}else if(e.code==='Escape'||(e.code==='KeyP'&&ovName==='pause')){e.preventDefault();ovBack()}
else if(e.code==='KeyF'&&document.activeElement&&document.activeElement.tagName==='BUTTON'){e.preventDefault();document.activeElement.click()}
else if(e.code==='KeyM'&&document.activeElement&&document.activeElement.tagName!=='SELECT')SND.toggle();
},true);
window.addEventListener('keyup',e=>{if(ovOpen)e.stopImmediatePropagation()},true);
cv.addEventListener('pointerdown',e=>{
SND.init();SND.resume();
if(ovOpen||paused)return;
const r=cv.getBoundingClientRect(),lx=(e.clientX-r.left)/r.width*W-OX(),ly=(e.clientY-r.top)/r.height*H;
if(scene==='select'){
if(ly>=26&&ly<=180){
const i=Math.max(0,Math.min(2,Math.floor((lx-14)/124)));
if(SEL[0].c===i&&selT>10){IN[0].ba=7}else{SEL[0].c=i;SND.sel()}
}else if(ly<20){SEL[0].ok=0;IN[0].bj=7}
}else if(scene==='clear'&&si<2){
const pi=mode===2&&ly>107?1:0,p=PL[pi],u=p&&p.up;
if(u&&!u.ok){const j=Math.max(0,Math.min(2,Math.floor((lx-18)/120)));if(u.s===j)IN[pi].ba=7;else{u.s=j;SND.sel()}}
}else if(scene==='clear'||scene==='over'||scene==='end'){IN[0].ba=7}
});
const stick=document.getElementById('stick'),knob=document.getElementById('knob');
let sid=null;
stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(e.pointerId);stickMove(e);SND.init();SND.resume();e.preventDefault()});
stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)stickMove(e)});
const relStick=e=>{if(e.pointerId===sid){sid=null;T.l=T.r=T.u=T.d=0;knob.style.transform=''}};
stick.addEventListener('pointerup',relStick);
stick.addEventListener('pointercancel',relStick);
document.querySelectorAll('.b').forEach(b=>{
const k=b.dataset.k;
b.addEventListener('pointerdown',e=>{vib(7);T[k]=1;b.classList.add('on');b.setPointerCapture(e.pointerId);SND.init();SND.resume();e.preventDefault()});
const up=()=>{T[k]=0;b.classList.remove('on')};
b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);
});
document.getElementById('bp').addEventListener('click',()=>{if(scene==='play')togglePause()});
document.getElementById('bm').addEventListener('click',()=>{SND.init();SND.resume();SND.toggle()});
SND.music('title');
applyCfg();
let last=0,acc=0;
Promise.all(PICS).then(()=>{BG=buildBG(0);requestAnimationFrame(t=>{last=t;loop(t)})});
