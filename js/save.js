function saveCfg(){try{localStorage.setItem('sb_cfg',JSON.stringify(CFG))}catch(e){}}
function saveHi(){let m=0;for(const p of PL)m=Math.max(m,p.score);if(m>hi){hi=m;try{localStorage.setItem('sb_hi',String(hi))}catch(e){}}}
function loadSlot(i){try{return JSON.parse(localStorage.getItem(sk(i)))}catch(e){return null}}
function putSlot(i,d){try{localStorage.setItem(sk(i),JSON.stringify(d))}catch(e){}}
function delSlot(i){try{localStorage.removeItem(sk(i))}catch(e){}}
function saveNow(){
if(curSlot<0)return;
const d=loadSlot(curSlot)||{};
Object.assign(d,{mode,diff,ch:[SEL[0].c,SEL[1].c],si,un:Math.max(d.un||0,si),loop:LOOP,pt:Math.floor(PT/60),pl:PL.map(p=>({ci:p.ci,score:p.score,lives:p.lives,maxhp:p.maxhp,upPow:p.upPow,upSpd:p.upSpd,upSp:p.upSp,upDur:p.upDur,nextLife:p.nextLife})),ts:Date.now()});
if(!d.rank)d.rank=[null,null,null];
putSlot(curSlot,d);
}
function slotInfo(d){
const nm=d.pl.map(p=>CHARS[p.ci].name).join(' + '),sc=d.pl.reduce((a,p)=>a+p.score,0);
return '<b>'+esc(nm)+' · STAGE '+(d.si+1)+(d.loop?' · '+(d.loop+1)+'회차':'')+'</b><small>'+String(sc).padStart(7,'0')+'점 · '+DIFFS[d.diff].n+' · '+d.mode+'P · '+fmtT(d.pt||0)+'</small><small>랭크 '+rankHtml(d)+'</small>';
}
function contSlot(i,st){
const d=loadSlot(i);if(!d)return;
curSlot=i;mode=d.mode;diff=d.diff;LOOP=d.loop||0;PT=(d.pt||0)*60;
SEL[0].c=d.ch[0];SEL[1].c=d.ch[1];
PL=[];
for(let k=0;k<mode;k++){const p=mkPlayer(k,d.pl[k].ci);Object.assign(p,d.pl[k]);p.hp=p.maxhp;if(p.lives<1)p.lives=1;PL.push(p)}
closeOv();paused=false;SND.ok();
startStage(Math.max(0,Math.min(2,st)),0);
}
