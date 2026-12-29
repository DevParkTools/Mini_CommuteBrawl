function stTitle(){
tcam+=.35;return;
if(took(IN[0],'u')||took(IN[1],'u')){menuSel=(menuSel+2)%3;SND.sel()}
if(took(IN[0],'d')||took(IN[1],'d')){menuSel=(menuSel+1)%3;SND.sel()}
if(menuSel===2){
if(took(IN[0],'l')||took(IN[1],'l')){diff=(diff+2)%3;SND.sel()}
if(took(IN[0],'r')||took(IN[1],'r')){diff=(diff+1)%3;SND.sel()}
}
if(took(IN[0],'a')||took(IN[1],'a')){
if(menuSel<2){mode=menuSel+1;scene='select';SEL[0].ok=0;SEL[1].ok=0;selT=0;startT=0;SND.ok()}
else{diff=(diff+1)%3;SND.sel()}
}
}
function drawHUD(){
if(scene==='clear'||scene==='over'||scene==='end')return;
if(scene==='play'){
const tl=tmr<1800,ty=W<340&&PL.length>1?41:0;
pn(W/2-34,2+ty,68,17,tl&&(tick>>3)%2?'#ff5a5a':'#ffd23f','rgba(11,23,19,.9)');
tx('⏰',W/2-30,5+ty,'#fff',8);
tx(String(Math.ceil(tmr/60)).padStart(2,'0'),W/2+30,4+ty,tl?'#ff5a5a':'#fff',11,'right');
R(W/2-60,H-7,120,5,'#000');R(W/2-59,H-6,118,3,'#222');R(W/2-59,H-6,118*cl(cam/STG.cam,0,1),3,'#ffd23f');
for(const wv of STG.waves)R(W/2-60+120*wv.at/STG.cam-1,H-9,2,7,wv.boss?'#ff4a4a':'#fff');
const mx=W/2-60+118*cl(cam/STG.cam,0,1);R(mx-1,H-8,3,7,'#fff');
}
for(let i=0;i<PL.length;i++){
const p=PL[i],x0=i?W-134:4,ac=i?'#ff5a5a':'#4a8aff';
pn(x0-2,2,132,36,ac,'rgba(13,25,21,.88)');
face(x0+1,5,p.look);
R(x0+1,22,18,2,ac);
tx(p.c.name,x0+22,4,i?'#ffb0b0':'#b0ccff',8);
tx('♥'+Math.max(0,p.lives),x0+124,4,'#ff8a8a',8,'right');
const r=p.hp/p.maxhp;
const hc=r>.5?'#4ae04a':r>.25?'#e0c030':((tick>>3)%2?'#ff5a5a':'#e03030');
bar(x0+22,14,102,7,r,hc,'#2a1010');
R(x0+23,15,100*cl(r,0,1),2,'rgba(255,255,255,.35)');
for(let s=10;s<100;s+=10)R(x0+22+s,14,1,7,'rgba(0,0,0,.5)');
if(p.aw>0)bar(x0+22,23,102,4,p.aw/600,'#ffa020','#123');else{
const rd=p.sp>=SPC;
bar(x0+22,23,102,4,p.sp/100,rd?((tick>>3)%2?'#fff27a':'#ffd23f'):'#2a9ac0','#102030');
if(rd)tx('필살!',x0+124,19,'#ffe14a',7,'right');
}
tx(String(p.score).padStart(7,'0'),x0+22,28,'#fff',8);
if(p.weapon)tx(WEAP[p.weapon.t].n+' '+p.weapon.u,x0+3,28,'#ffe14a',7);
if(p.shield>0)tx('SH'+p.shield,x0+3,40,'#8ae8ff',7);
if(p.comboT>0&&p.combo>=2){
const k=p.combo,sz=Math.min(18,10+k*.6),pop=p.comboT>50?1+(p.comboT-50)*.01:1;
tx(k+' HIT!',x0+(i?124:22),41,k>=10?'#ff4a4a':k>=5?'#ffb040':'#fff',sz*pop,i?'right':'left');
}
}
let be=null;
for(const e of EN)if(e.boss&&e.state!=='dead')be=e;
if(!be&&lastE&&lastET>0&&lastE.state!=='dead'&&EN.indexOf(lastE)>=0)be=lastE;
if(be){
const w=be.boss?160:96,cx=W<340||PL.length>1?W/2-w/2:Math.max(W/2-w/2,158),y=W<340?PL.length>1?62:42:be.boss?22:24;
if(be.lag===undefined||be.lag<be.hp)be.lag=be.hp;
be.lag=Math.max(be.hp,be.lag-be.maxhp*.004);
pn(cx-3,y-2,w+6,be.boss?19:16,be.boss?'#ff4a4a':'#e0a030','rgba(13,25,21,.88)');
tx((be.elite?'ELITE ':'')+ET[be.type].n,cx,y-1,be.boss?'#ffb0b0':'#fff',be.boss?8:7);
const bw=w,by=y+9;
R(cx-1,by-1,bw+2,be.boss?8:6,'#000');R(cx,by,bw,be.boss?6:4,'#2a1010');
R(cx,by,bw*cl(be.lag/be.maxhp,0,1),be.boss?6:4,'#fff');
R(cx,by,bw*cl(be.hp/be.maxhp,0,1),be.boss?6:4,be.boss?'#e03030':'#e0a030');
R(cx,by,bw*cl(be.hp/be.maxhp,0,1),1,'rgba(255,255,255,.4)');
}
if(banner){
const t0=banner.t0||(banner.t0=banner.t),age=t0-banner.t;
const a=Math.min(1,banner.t/20),sl=Math.pow(Math.max(0,1-age/12),2);
g.globalAlpha=a;
const bc=banner.red?'#ff4a4a':'#ffd23f',hh=banner.sub?58:42,y=62-(banner.sub?4:0);
R(0,y,W,hh,banner.red?'rgba(40,0,0,.82)':'rgba(9,23,18,.82)');
R(0,y,W,2,bc);R(0,y+hh-2,W,2,bc);
for(let s=-20;s<W+20;s+=16)R(s+((tick*.5)%16),y+2,6,1,bc);
tx(banner.tx,W/2+sl*W,y+6,banner.red?'#ff7a7a':'#ffe14a',banner.red?24:22,'center');
if(banner.sub)tx(banner.sub,W/2-sl*W,y+36,'#fff',10,'center');
g.globalAlpha=1;
}
}
function drawTitle(){
const mx=STAGES[0].cam-W;
let c=tcam%(mx*2);if(c>mx)c=mx*2-c;
g.drawImage(BG.far,Math.floor(c*BG.pf*BG.s),0,W*BG.s,150*BG.s,0,0,W,150);
drawAmb();
g.drawImage(BG.near,Math.floor(c*BG.s),0,W*BG.s,H*BG.s,0,0,W,H);
R(0,0,W,H,'rgba(7,19,15,.42)');
g.save();g.globalAlpha=.16;g.translate(W/2,52);
for(let k=0;k<10;k++){g.rotate(Math.PI/5);g.fillStyle=k%2?'#ffd23f':'#ff7a4a';g.beginPath();g.moveTo(0,0);g.lineTo(-18,-W);g.lineTo(18,-W);g.closePath();if(k<2||k>=0)g.fill()}
g.restore();
const fk={dir:1,pose:'idle',anim:tick,ext:0,z:0,pn:1};
const fy=H-26+Math.sin(tick*.07)*0;
const pos=[[W*.14,fy,1,0],[W*.27,fy+6,1,1],[W*.86,fy,-1,2]];
for(const [x,y,d,ci] of pos){
fk.dir=d;fk.anim=tick+ci*20;
const lk=Object.assign({},CHARS[ci].look,{s:CHARS[ci].look.s*1.35});
R(x-14,y-1,28,3,'rgba(0,0,0,.35)');
drawFig(fk,x,y,lk,false);
}
confetti(26,.45);
stars(14,7,'#fff6b0');
g.save();
const bob=Math.sin(tick*.06)*1.6,pu=1+Math.max(0,Math.sin(tick*.06))*.015;
g.translate(W/2,0);g.rotate(-.03);g.scale(pu,pu);
g.textAlign='center';g.textBaseline='top';g.lineJoin='round';
if(!LGT){LGT=[g.createLinearGradient(0,0,0,46),g.createLinearGradient(0,0,0,40)];
LGT[0].addColorStop(0,'#fff6a0');LGT[0].addColorStop(.5,'#ffd23f');LGT[0].addColorStop(1,'#ff9a1a');
LGT[1].addColorStop(0,'#ff8a8a');LGT[1].addColorStop(.5,'#ff4a4a');LGT[1].addColorStop(1,'#b81818')}
g.font='900 46px '+FONT;g.lineWidth=9;g.strokeStyle='#101916';
g.save();g.translate(2,3+bob);g.strokeText('빈자리',0,16);g.restore();
g.strokeText('빈자리',0,16+bob);
g.save();g.translate(0,16+bob);g.fillStyle=LGT[0];g.fillText('빈자리',0,0);g.restore();
g.font='900 40px '+FONT;
g.save();g.translate(2,3-bob);g.strokeText('대난투!!',0,62);g.restore();
g.strokeText('대난투!!',0,62-bob);
g.save();g.translate(0,62-bob);g.fillStyle=LGT[1];g.fillText('대난투!!',0,0);g.restore();
g.restore();
const sx=((tick*2.2)%(W+160))-80;
g.save();g.beginPath();g.rect(W/2-86,14,172,92);g.clip();
g.globalAlpha=.28;g.fillStyle='#fff';g.translate(sx,0);g.transform(1,0,-.4,1,0,0);g.fillRect(0,10,10,100);g.restore();
const TG=['빈자리 하나, 서 있는 사람 48명','먼저 앉는 사람이 이긴다','가방은 승객이 아닙니다','종점까지 23개 역','엉덩이가 닿아야 인정됩니다','다리 꼬기는 반칙이 아닙니다'];
R(W/2-82,108,164,15,'#000');R(W/2-81,109,162,13,'#b8322a');R(W/2-81,109,162,2,'#ff7a5a');
tx(TG[Math.floor(tick/180)%TG.length],W/2,110,'#fff',9,'center');
tx('HI '+String(hi).padStart(7,'0'),8,6,'#ffd23f',8);
}
function drawOverlay(){
if(scene==='clear'||scene==='end'||scene==='over'){
R(0,0,W,H,scene==='over'?'rgba(30,0,0,.72)':'rgba(1,11,7,.62)');
}
if(scene==='clear'){
R(0,0,W,30,'rgba(0,0,0,.5)');R(0,30,W,2,'#ffd23f');
tx('이번 칸 통과!',W/2,5,'#ffe14a',20,'center');
const rc=RK==='S'?'#ffd23f':RK==='A'?'#ff9a4a':RK==='B'?'#8ac8ff':'#aaa';
if(si<2){
tx('강화 선택  ◀ ▶ 이동 / ⚔ 확정',W/2,38,'#cddcd7',8,'center');
PL.forEach((p,i)=>{
const u=p.up,y0=72+i*70,ac=i?'#ff8a8a':'#8ab8ff';
tx((i?'P2 ':'P1 ')+p.c.name+'  '+String(p.score).padStart(7,'0'),OX()+18,y0-14,ac,9);
tx(p.bt||'',W-OX()-18,y0-13,'#ffd23f',8,'right');
if(!u)return;
u.o.forEach((o,j)=>{
const x=OX()+18+j*120,on=u.s===j&&!u.ok,ok=u.ok&&u.s===j;
pn(x,y0,110,32,on?'#ffe14a':ok?'#6aff8a':'#4c7667',ok?'#1f5a30':on?'#305648':'#1d2f28');
tx(o.n,x+55,y0+11,ok?'#fff':on?'#fff':'#bccbc6',8,'center');
});
if(u.ok)tx('✔ OK',W/2,y0+36,'#6aff8a',8,'center');
});
tx('RANK',W-OX()-48,8,'#cddcd7',8,'right');tx(RK,W-OX()-28,5,rc,16,'right');
}else{
pn(W/2-110,40,220,84,'#ffd23f','rgba(13,29,23,.92)');
PL.forEach((p,i)=>{tx((i?'P2 ':'P1 ')+p.c.name+'  '+String(p.score).padStart(7,'0'),W/2-96,52+i*18,i?'#ff8a8a':'#8ab8ff',10)});
stamp(W/2+72,92,22,rc,Math.max(0,selT-10));
tx('남은 시간 '+Math.ceil(tmr/60)+'초',W/2-96,98,'#cddcd7',8);tx('맞은 횟수 '+PL.reduce((n,p)=>n+(p.taken||0),0)+'번',W/2-96,110,'#cddcd7',8);
if(selT>90&&(tick>>5)%2)tx('PRESS 공격',W/2,146,'#fff',10,'center');
}
}else if(scene==='end'){
confetti(40,1.1);
g.save();g.globalAlpha=.2;g.translate(W/2,50);
for(let k=0;k<12;k++){g.rotate(Math.PI/6);g.fillStyle=k%2?'#ffd23f':'#fff';g.beginPath();g.moveTo(0,0);g.lineTo(-14,-W);g.lineTo(14,-W);g.closePath();g.fill()}
g.restore();
R(0,26,W,38,'rgba(0,0,0,.6)');R(0,26,W,2,'#ffd23f');R(0,62,W,2,'#ffd23f');
tx('착석 성공!',W/2,30,'#ffe14a',24+Math.sin(tick*.1)*1.5,'center');
tx('앉자마자 내릴 역입니다',W/2,76,'#fff',10,'center');
pn(W/2-90,94,180,PL.length*16+10,'#ffd23f','rgba(13,29,23,.9)');
PL.forEach((p,i)=>{tx((i?'P2 ':'P1 ')+p.c.name+'  '+String(p.score).padStart(7,'0'),W/2,99+i*16,i?'#ff8a8a':'#8ab8ff',10,'center')});
if(selT>120&&(tick>>5)%2)tx('PRESS 공격',W/2,150,'#fff',10,'center');
}else if(scene==='over'){
const sk=conT>240?Math.sin(tick*2)*2:0;
R(0,40,W,54,'rgba(0,0,0,.65)');R(0,40,W,2,'#ff4a4a');R(0,92,W,2,'#ff4a4a');
tx('착석 실패',W/2+sk,48,'#ff4a4a',24,'center');
tx(OVT[PT%OVT.length],W/2,78,'#fff',9,'center');
tx('다음 열차를 타시겠습니까?',W/2,106,'#fff',12,'center');
tx(String(Math.max(0,Math.ceil(conT/60))),W/2,122,'#ffe14a',24,'center');
if((tick>>5)%2)tx('PRESS 공격',W/2,156,'#ffe14a',10,'center');
}
if(paused){R(0,0,W,H,'rgba(0,0,0,.55)')}
}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>{e.style.display='none'},3800)}
function showOv(n,a){
ovName=n;ovArg=a;ovOpen=true;
OV.className=n;OV.innerHTML=SCR[n](a);OV.style.display='flex';
document.body.classList.add('ovo');
for(const k in KEYS)KEYS[k]=0;
const f=OV.querySelector('.nav:not([disabled])');if(f)f.focus({preventScroll:true});
const pn=OV.querySelector('.pn');if(pn)pn.scrollTop=0;
}
function closeOv(){OV.style.display='none';OV.innerHTML='';ovOpen=false;ovStack=[];document.body.classList.remove('ovo');for(const k in KEYS)KEYS[k]=0;clearBuf()}
function openTitle(){ovStack=[];showOv('title')}
function quitToTitle(){saveNow();closeOv();paused=false;curSlot=-1;scene='title';SND.music('title');lastSc='';}
