function ghostFx(x,y,z){FX.push({t:'ghost',x,y,z,life:60,max:60,p:rnd(0,6)})}
function spawnE(type,side){
const d=ET[type],si2=Math.min(si,2);
const hp=d.hp*STG.hpm*(d.boss?(PL.length>1?1.5:1):1)*(si===0&&LOOP===0&&WS.idx<2&&!d.boss?.5:1);
const e={k:'e',type,x:side>0?cam+W+24:cam-24,y:ri(YMIN+4,YMAX-2),z:0,vx:0,vy:0,vz:0,dir:side>0?-1:1,hp,maxhp:hp,state:'walk',st:0,anim:ri(0,50),cd:ri(30,70),pose:'walk',ext:0,flash:0,inv:0,stunC:0,hl:[],boss:!!d.boss,acc:0,tgt:null,next:null,side:side,in:false,wp:d.wp,pn:1,landed:false,lastSrc:null,spm:1,p2:0,look:Object.assign({},d.look)};
if(d.sh)e.look.shirt=d.sh[si2];
if(!d.boss&&si>=1&&Math.random()<.12){e.elite=1;e.hp*=1.8;e.maxhp=e.hp;e.look.shirt='#d8b020'}
if(d.boss){e.x=cam+W+40;e.side=1}
EN.push(e);
return e;
}
function updEnemy(e){
const d=ET[e.type];
e.anim++;e.st++;
if(e.flash>0)e.flash--;
if(e.inv>0)e.inv--;
if(e.cd>0)e.cd--;
if(e.boss&&!e.p2&&e.hp<e.maxhp*.5&&e.state!=='dead'){
e.p2=1;e.spm=1.3;e.flash=20;SND.boss();banner={tx:d.n+' 급정거!',sub:'',t:80,red:1};ringFx(e.x,e.y,70,'#ff4a4a');
if(e.type==='king'){spawnE('thug',-1);spawnE('thug',1)}
}
if(e.lunch>0&&e.state==='walk'){e.lunch--;e.pose='idle';if(e.lunch%60===30)say(e.x,e.y,e.z+54,pick(['냠냠','종점 어디지','다리 아파']));return}
switch(e.state){
case 'walk':enWalk(e,d);break;
case 'atk':enAtk(e,d);break;
case 'hurt':e.pose='hurt';e.x+=e.vx;e.vx*=.8;if(e.st>=12){e.state='walk';e.st=0;e.vx=0}break;
case 'grabbed':{
e.pose='held';const h=e.holder;
if(!h||h.held!==e||e.st>170){if(h&&h.held===e)h.held=null;e.holder=null;e.state='walk';e.cd=40;e.st=0}
break}
case 'down':enDown(e,d);break;
case 'getup':e.pose='getup';if(e.st>=18){e.state='walk';e.st=0}break;
case 'dizzy':e.pose='hurt';if(e.st>=e.dz){e.state='walk';e.st=0}break;
case 'dead':e.pose='down';if(e.st>=44)e.gone=1;break;
}
e.y=cl(e.y,YMIN,YMAX);
if(!e.in){if(e.x>cam+12&&e.x<cam+W-12)e.in=true;else if(e.state!=='dead')e.x=cl(e.x,cam-30,cam+W+30)}
else if(e.state!=='dead')e.x=cl(e.x,cam+6,cam+W-6);
}
function throwEnemy(p,dr,big){
const e=p.held;
p.held=null;
if(!e)return;
e.holder=null;e.state='down';e.st=0;e.landed=false;e.vx=dr*(big?3.6:4.6);e.vz=big?3.6:2.6;e.z=2;e.thrownBy=p;e.hl.length=0;e.atk=null;
e.hp-=Math.round((big?18:10)*pwr(p)*(p.ci===2?1.5:1));e.flash=5;e.lastSrc=p;lastE=e;lastET=200;
p.score+=100;p.sp=Math.min(100,p.sp+8);
p.state='throw';p.st=0;SND.throw();shake=Math.max(shake,3);
}
function respawn(p){
p.hp=p.maxhp;p.state='move';p.st=0;p.z=0;p.vz=0;p.vx=0;p.landed=false;p.x=cam+30;p.y=ri(YMIN+10,YMAX-10);p.inv=140;p.sp=Math.max(p.sp,30);p.weapon=null;p.held=null;p.stunC=0;
}
function waveRw(){
for(const p of PL)if(alive(p)){p.hp=Math.min(p.maxhp,p.hp+p.maxhp*.22);p.sp=Math.min(100,p.sp+(WS.idx===1?100:30));txtFx(p.x,p.y,70,'HP 회복','#6aff8a',8)}
if(!bossDead&&WS.idx<STG.waves.length){callout(WS.idx===1&&si===0?'첫 웨이브 통과!':'웨이브 통과',WCL[(WS.idx-1)%WCL.length],'#6aff8a',90);SND.tada();vib([18,30,18])}
}
function updWaves(){
const wv=STG.waves[WS.idx];
if(!WS.locked){
if(!wv)return;
camLimit=wv.at;
if(cam>=wv.at-.6){
WS.locked=true;camLimit=wv.at;cam=wv.at;WS.t=0;goT=0;
WS.q=wv.l.map((ty,i)=>({t:i*30,ty,s:i%2?1:-1}));
if(PL.filter(alive).length>1&&!wv.boss)WS.q.push({t:WS.q.length*30,ty:wv.l[0],s:1});
if(wv.boss){banner={tx:'자리 도둑 출현!',sub:ET[wv.l[0]].n,t:120,red:1};SND.music('boss');SND.boss()}
}
}else{
WS.t++;
for(let i=WS.q.length-1;i>=0;i--)if(WS.t>=WS.q[i].t){spawnE(WS.q[i].ty,WS.q[i].s);WS.q.splice(i,1)}
if(!WS.q.length&&EN.every(e=>e.state==='dead')){
WS.locked=false;WS.idx++;tmr+=600;waveRw();
if(WS.idx<STG.waves.length){goT=1;SND.go()}else camLimit=STG.cam;
}
}
}
