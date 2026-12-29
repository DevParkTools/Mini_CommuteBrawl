function burstFx(x,y,z,t,c,sz){FX.push({t:'burst',x:x+rnd(-5,5),y,z,s:t,c,sz,life:24,max:24,rot:rnd(-.35,.35)})}
function hitFx(t,kd,kind){
fxSpark(t.x+t.dir*-2,t.y,t.z+26,kd);
if(kind==='weap'||kd)SND.heavy();else if(kind==='kick')SND.hit();else SND.punch();
freeze=Math.max(freeze,kd?5:2);shake=Math.max(shake,kd?4:1);if(CFG.vib&&kd&&navigator.vibrate)navigator.vibrate(14);
}
function hurtE(e,dmg,dir,kd,src,kind){
if(!hittable(e))return false;
const d=ET[e.type];
e.hp-=dmg;e.flash=5;if(src)e.lastSrc=src;
lastE=e;lastET=200;
if(src&&src.k==='p'){src.sp=Math.min(100,src.sp+(kd?7:4)*(1+src.upSp)*(src.ci===0?1.25:1));src.combo=src.comboT>0?src.combo+1:1;src.comboT=70;src.score+=dmg*10+src.combo*5;if(COMBOL[src.combo]){callout(COMBOL[src.combo][0],src.combo+' HIT',COMBOL[src.combo][1],80);ZM=Math.max(ZM,.05);SND.pop();comboRw(src);vib([14,24,14])}}
if(e.lunch>0){e.lunch=0;say(e.x,e.y,e.z+54,'김밥 드시는 중인데!')}
else if(Math.random()<.16)say(e.x,e.y,e.z+54,pick(HITL));
hitFx(e,kd,kind);if(kd||Math.random()<.4){burstFx(e.x,e.y,e.z+34,pick(kd?ONOB:ONO),kd?'#ffe14a':'#fff',kd?11:8);if(kd){FLASH=Math.max(FLASH,.12);ZM=Math.max(ZM,.025)}}else CFG.dmg&&txtFx(e.x,e.y,e.z+46,String(dmg),'#fff',8);
let dn=kd||e.hp<=0;
if(e.boss){e.acc+=dmg;if(e.acc>=70){dn=true;e.acc=0}}
else if(!dn){e.stunC++;if(e.stunC>=3){dn=true;e.stunC=0}}
if(e.hp<0)e.hp=0;
if(dn){
e.state='down';e.st=0;e.vx=dir*(2.2+(kd?.6:0));e.vz=3.1;e.z=Math.max(e.z,1);e.landed=false;e.atk=null;e.air=0;e.thrownBy=null;
}else if(!(d.armor&&e.state==='atk')&&!e.boss){
e.state='hurt';e.st=0;e.vx=dir*1.2;e.atk=null;e.air=0;
}
return true;
}
function hurtP(p,dmg,dir,kd,src){
if(p.inv>0||p.hp<=0||p.out)return false;
const s=p.state;
if(s==='down'||s==='dead'||s==='getup'||s==='sp')return false;
if(p.star>0)return false;
if(p.shield>0){p.shield--;p.inv=24;txtFx(p.x,p.y,50,'자리 있어요!','#8ae8ff',8);ringFx(p.x,p.y,26,'#8ae8ff');SND.land();return false}
p.taken=(p.taken||0)+1;vib(kd?[30,20,30]:18);if(Math.random()<.5)say(p.x,p.y,58,pick(TNT));
p.hp=Math.max(0,p.hp-dmg);p.flash=6;
if(p.held){p.held.state='walk';p.held.cd=40;p.held.holder=null;p.held=null}
fxSpark(p.x,p.y,p.z+26,kd);CFG.dmg&&txtFx(p.x,p.y,p.z+46,String(dmg),'#ff5a5a',9);
if(kd)SND.heavy();else SND.hit();
freeze=Math.max(freeze,kd?6:3);shake=Math.max(shake,kd?5:3);
if(s==='hurt'&&p.stunC>=2)kd=1;
p.stunC++;
if(kd||p.hp<=0||s==='air'||s==='jkick'){
p.state='down';p.landed=false;p.vz=3;p.vx=dir*2.2;p.z=Math.max(p.z,1);p.st=0;p.stunC=0;
}else{p.state='hurt';p.st=0;p.vx=dir;}
return true;
}
function mHit(e,reach,back,yd,zr,dmg,kd){
let n=0;
for(const p of PL){
if(p.out||e.hl.indexOf(p)>=0||!inBox(e,p,reach,back,yd,zr))continue;
e.hl.push(p);
if(hurtP(p,dmg,p.x>=e.x?1:-1,kd,e))n++;
}
return n;
}
function hitProp(b,p){
b.hp--;b.shk=6;SND.hit();fxSpark(b.x,b.y,16,0);freeze=Math.max(freeze,2);
if(b.hp<=0){
b.dead=1;SND.brk();debFx(b.x,b.y,10,10,'#8a5a2a');debFx(b.x,b.y,10,5,'#4a4a52');
if(b.t==='car'){for(const k of ['gold','cash','cash','chicken','shield'])dropItem(b.x+ri(-24,24),b.y+ri(-4,4),k);p.score+=1000;txtFx(b.x,b.y,50,'+1000','#ffd23f',10);ringFx(b.x,b.y,50,'#ffe14a')}
else if(b.t==='crate')dropItem(b.x,b.y,['knife','pipe','bat','chicken','burger','shield','katana'][ri(0,7)]);
else dropItem(b.x,b.y,ITEMS[ri(0,ITEMS.length-1)]);
}
}
function comboRw(p){
const k=p.combo,x=p.x+p.dir*22,y=p.y;
if(k===5){p.sp=Math.min(100,p.sp+20);txtFx(p.x,p.y,66,'게이지 +20','#40e8ff',8)}
else if(k===10){p.hp=Math.min(p.maxhp,p.hp+18);txtFx(p.x,p.y,66,'HP +18','#6aff8a',8);dropItem(x,y,'cash')}
else if(k===15){dropItem(x,y,'gold')}
else if(k===20){dropItem(x,y,'chicken');p.sp=Math.min(100,p.sp+30)}
else if(k===30){p.sp=100;dropItem(x,y,'gold');dropItem(x+10,y,'gold')}
}
function rewardKill(e){
KL++;
const early=si===0&&LOOP===0;
if(e.lastSrc&&e.lastSrc.k==='p')txtFx(e.x,e.y,66,'+'+ET[e.type].sc,'#ffd23f',9);
if(KL===1&&early){dropItem(e.x,e.y,'gold');callout('첫 승객 하차!','빈자리까지 조금 가까워졌습니다','#ffd23f',90);SND.tada();vib([20,30,20])}
else if(KL===3&&early){dropItem(e.x,e.y,'bat');callout('손잡이 봉 획득','길이가 넉넉합니다','#7aff9a',90);SND.pop()}
else if(KL===6&&early){dropItem(e.x,e.y,'chicken');callout('치킨 획득','체력이 회복됩니다','#ffa05a',90);SND.pop()}
else if(early&&KL%5===0)dropItem(e.x,e.y,'cash');
vib(10);
}
function killE(e){
e.state='dead';e.st=0;SND.die();
if(e.lastSrc)e.lastSrc.score+=ET[e.type].sc;
rewardKill(e);
ghostFx(e.x,e.y,e.z+16);
if(e.boss){callout('하차 완료!',ET[e.type].n+' 하차','#ffd23f',150);FLASH=.7;ZM=.14;SND.tada();say(e.x,e.y,e.z+70,'이번 역에 내립니다…')}
else if(e.intern){dropItem(e.x,e.y,'gold');say(e.x,e.y,e.z+54,'자리 고맙습니다!');SND.tada()}
else if(Math.random()<.5)say(e.x,e.y,e.z+54,pick(DIEL));
debFx(e.x,e.y,20,6,'#fff');
if(e.boss){
bossDead=1;freeze=14;shake=8;
for(const o of EN)if(o!==e&&o.state!=='dead'){o.hp=0;o.state='dead';o.st=0}
for(const p of PL)p.inv=600;
}else if(e.elite){dropItem(e.x,e.y,'gold');dropItem(e.x+12,e.y,Math.random()<.3?'star':'chicken')}else if(Math.random()<.16)dropItem(e.x,e.y,ITEMS[ri(0,ITEMS.length-1)]);
}
function endAtk(e,d){
e.state='walk';e.st=0;e.atk=null;e.air=0;e.next=null;e.ext=0;
e.cd=e.boss?Math.round((d.cdb||50)*(e.p2?.55:1)):ri(45,95);
}
function enAtk(e,d){
const A=AT[e.atk],t=e.st;
if(A.melee){
e.pose=A.pose;
let near=999;
for(const h of A.hits){const dd=t-h.t;if(Math.abs(dd)<Math.abs(near))near=dd}
e.ext=near<0?(near>-14?-1:0):Math.max(0,1-near/10);
e.pn=(A.hits.length>2&&t>=38)?3:1;
for(const h of A.hits){
if(t>=h.t-4&&t<h.t&&h.step)e.x+=e.dir*h.step/4;
if(t===h.t){e.hl.length=0;mHit(e,h.reach,4,13,26,Math.round(h.dmg*STG.dm),h.kd)}
}
if(t>=A.total)endAtk(e,d);
}else A.run(e,d,t);
}
function throwWeapon(p){
const w=p.weapon;p.weapon=null;
BL.push({k:'bl',o:'p',src:p,x:p.x+p.dir*12,y:p.y,z:24,vx:p.dir*4.4,dmg:Math.round(14*pwr(p)),t:0,kind:w.t});
p.state='throw';p.st=0;SND.throw();
}
function updBullets(){
for(let i=BL.length-1;i>=0;i--){
const b=BL[i];
b.t++;b.x+=b.vx;
let rm=b.x<cam-30||b.x>cam+W+30||b.t>200;
if(b.o==='e'){
for(const p of PL){
if(alive(p)&&Math.abs(b.x-p.x)<9&&Math.abs(b.y-p.y)<11&&Math.abs(b.z-p.z-14)<26){if(hurtP(p,b.dmg,b.vx>0?1:-1,0,null)){rm=true;break}}
}
}else{
for(const e of EN){
if(hittable(e)&&Math.abs(b.x-e.x)<10&&Math.abs(b.y-e.y)<12&&Math.abs(b.z-e.z-14)<26){if(hurtE(e,b.dmg,b.vx>0?1:-1,1,b.src,'weap')){rm=true;break}}
}
}
if(rm)BL.splice(i,1);
}
}
