const ARENA={x:200,w:360,seatW:17,seatH:11,seatY:182};
const SEAT_X=ARENA.x+ARENA.w/2;
const FOE={x:0,y:0,z:0};
const BOT=[{hit:.03,move:.5,gap:50},{hit:.07,move:.8,gap:26},{hit:.13,move:1,gap:10}];
let seatScore=[0,0],seatDraw=0,itemT=0,itemRand=Math.random,wasDead=[false,false],botWait=0,botDir=0,finalSent=false;
const inSeat=p=>alive(p)&&p.z<2&&Math.abs(p.x-SEAT_X)<ARENA.seatW&&Math.abs(p.y-ARENA.seatY)<ARENA.seatH;
const sitting=p=>inSeat(p)&&p.state==='move'&&p.pose==='idle';
const remote=()=>MP.match&&MP.match.mode!=='ai';
const baseSeat={step,togglePause,updWaves,gagEvent,updCam,updPlayer,strikeP,startPunch,doGrab,updItems,respawn,pollInput,shw,drawWorld,stPlay};

step=()=>{if(!Match.frozen)baseSeat.step()};
togglePause=()=>{if(Match.playing)Match.askQuit();else baseSeat.togglePause()};
updWaves=()=>{if(!Match.playing)baseSeat.updWaves()};
gagEvent=()=>{if(!Match.playing)baseSeat.gagEvent()};
updCam=()=>{
if(!Match.playing){baseSeat.updCam();return}
cam=W>=ARENA.w?ARENA.x-(W-ARENA.w)/2:cl(PL[0].x-W/2,ARENA.x,ARENA.x+ARENA.w-W);
};
const keepIn=p=>{p.x=cl(p.x,ARENA.x+12,ARENA.x+ARENA.w-12)};
updPlayer=p=>{
if(!Match.playing){baseSeat.updPlayer(p);return}
if(p.i===1&&remote()){
p.anim++;p.st++;
if(p.flash>0)p.flash--;
p.x+=(FOE.x-p.x)*.35;p.y+=(FOE.y-p.y)*.35;p.z+=(FOE.z-p.z)*.45;
return;
}
const c=cam;
if(p.i===1)cam=cl(p.x-W/2,ARENA.x-60,ARENA.x+ARENA.w-W+60);
baseSeat.updPlayer(p);
cam=c;keepIn(p);
};
const hitRival=(p,q,dmg,kd)=>{
const dir=q.x>=p.x?1:-1;
p.sp=Math.min(100,p.sp+8);
if(p.i===0&&remote()){
MP.match.send({h:[dmg,dir,kd]});
q.flash=6;fxSpark(q.x,q.y,q.z+26,kd);if(kd)SND.heavy();else SND.hit();
freeze=Math.max(freeze,2);
}else hurtP(q,dmg,dir,kd,p);
};
strikeP=(p,reach,back,yd,zr,dmg,kd,kind)=>{
let n=baseSeat.strikeP(p,reach,back,yd,zr,dmg,kd,kind);
if(!Match.playing)return n;
const q=PL[1-p.i];
if(alive(q)&&q.inv<=0&&q.state!=='down'&&q.state!=='getup'&&p.hl.indexOf(q)<0&&inBox(p,q,reach,back,yd,zr)){p.hl.push(q);hitRival(p,q,dmg,kd);n++}
return n;
};
startPunch=(p,n)=>{
if(Match.playing){const q=PL[1-p.i],dx=q.x-p.x;if(alive(q)&&Math.abs(dx)<62&&Math.abs(q.y-p.y)<20){p.dir=dx>=0?1:-1;if(Math.abs(dx)>18)p.x+=p.dir*3;p.y+=cl(q.y-p.y,-3,3)}}
baseSeat.startPunch(p,n);
};
doGrab=p=>{
if(!Match.playing||IT.some(it=>it.w&&it.landed&&Math.abs(it.x-p.x)<24&&Math.abs(it.y-p.y)<12)){baseSeat.doGrab(p);return}
p.state='throw';p.st=0;p.hl.length=0;SND.grab();
strikeP(p,28,4,13,22,12,1,'big');
};
updItems=()=>{
if(!Match.playing){baseSeat.updItems();return}
const all=PL;
for(const p of all){PL=[p];baseSeat.updItems()}
PL=all;
if(--itemT<=0){
itemT=600;
const kinds=['burger','bat','apple','shield','pipe'];
const kind=kinds[Math.floor(itemRand()*kinds.length)],x=ARENA.x+40+itemRand()*(ARENA.w-80),y=YMIN+8+itemRand()*(YMAX-YMIN-14);
dropItem(x,y,kind);IT[IT.length-1].z=90;
}
};
respawn=p=>{
baseSeat.respawn(p);
if(!Match.playing)return;
p.lives=9;p.inv=90;p.x=(p.i===0)===MP.match.host?ARENA.x+24:ARENA.x+ARENA.w-24;
};
const think=()=>{
const p=PL[1],q=PL[0],o=IN[1],s=BOT[MP.match.level];
const want={l:0,r:0,u:0,d:0,a:0,j:0,gr:0,sp:0};
const near=alive(q)&&Math.abs(q.x-p.x)<34&&Math.abs(q.y-p.y)<12,threat=alive(q)&&(inSeat(q)||near);
if(--botWait<=0){botWait=12+Math.random()*s.gap;botDir=Math.random()<s.move?1:0}
const tx=threat?q.x+(p.x>q.x?22:-22):SEAT_X,ty=threat?q.y:ARENA.seatY;
if(botDir){
if(Math.abs(tx-p.x)>4)want[tx>p.x?'r':'l']=1;
if(Math.abs(ty-p.y)>3)want[ty>p.y?'d':'u']=1;
}
if(near&&Math.random()<s.hit){want.a=1;if((q.x>p.x)!==(p.dir>0))want[q.x>p.x?'r':'l']=1}
if(near&&p.sp>=SPC&&Math.random()<s.hit*.2)want.sp=1;
for(const k of KS){o[k]=want[k];o['b'+k]='lrud'.indexOf(k)<0&&want[k]?7:0}
};
pollInput=()=>{baseSeat.pollInput();if(Match.live&&!remote())think()};
shw=(o,sx,sy)=>{
if(Match.playing&&!seatDraw){seatDraw=1;drawSeat()}
baseSeat.shw(o,sx,sy);
};
drawWorld=()=>{seatDraw=0;baseSeat.drawWorld()};
const drawSeat=()=>{
const x=Math.round(SEAT_X-cam),y=ARENA.seatY,hot=PL.some(sitting)&&(tick>>3)%2;
R(x-20,y-34,40,30,'#0f3b2c');R(x-18,y-32,36,26,hot?'#ffe27a':'#f5b82e');
R(x-20,y-6,40,15,'#0f3b2c');R(x-18,y-5,36,11,hot?'#fff0a8':'#ffcf4a');
R(x-23,y-12,4,20,'#0f3b2c');R(x+19,y-12,4,20,'#0f3b2c');
tx('빈자리',x,y-50,'#ffe14a',8,'center');
};
stPlay=()=>{
baseSeat.stPlay();
if(!Match.live)return;
const m=MP.match,ai=!remote();
IDLE=0;bossDead=0;WS.locked=true;tmr=Math.max(60,Math.ceil(m.timeLeft())*60);
const a=sitting(PL[0]),b=sitting(PL[1]);
if(tick%6===0){
if(a&&!inSeat(PL[1])){seatScore[0]++;if(tick%30===0)txtFx(PL[0].x,PL[0].y,54,'착석','#ffe14a',8)}
if(ai&&b&&!inSeat(PL[0]))seatScore[1]++;
}
for(let i=0;i<2;i++){
const dead=PL[i].state==='dead';
if(dead&&!wasDead[i]&&(i===0||ai)){
if(i===0&&!ai)m.send({k:1});
else seatScore[1-i]+=20;
callout(i===0?'밀려났다!':'밀어냈다!',i===0?'상대 +20':'나 +20','#ffd23f',60);
}
wasDead[i]=dead;
}
m.score=seatScore[0];
if(ai)m.rival.score=seatScore[1];
else if(tick%4===0){
const p=PL[0];
m.send({p:[Math.round(p.x*10)/10,Math.round(p.y*10)/10,Math.round(p.z*10)/10,p.dir,Math.round(p.hp),p.state,p.pose,Math.round(p.ext*100)/100,p.st,p.inv,Math.round(p.sp),p.aw,p.shield|0,p.star|0,p.vd|0,p.weapon?p.weapon.t:'',seatScore[0]]});
}
if(m.host&&m.timeLeft()<=0&&!finalSent){
finalSent=true;
const mine=seatScore[0],foe=ai?seatScore[1]:m.rival.score;
if(!ai)m.send({e:[mine,foe]});
m.result(mine===foe?null:mine>foe);
}
};
const MP=Match.setup({
game:'Mini_CommuteBrawl',title:'빈자리 쟁탈전',desc:'빈자리는 하나입니다. 90초 동안 오래 앉아 있던 쪽이 이깁니다. 상대를 쓰러뜨리면 20점을 받습니다.',
rule:'custom',hudCustom:true,time:90,
theme:{accent:'#ffb020',accentInk:'#14251e',bg:'#eafff3',ink:'#10291f',line:'#10291f',font:FONT},hudTop:Math.round(Math.min(innerWidth,innerHeight)*.72)+10,hudLand:'top:44px'
},{
prepare(m){
seatScore=[0,0];wasDead=[false,false];finalSent=false;itemT=300;itemRand=DPMulti.makeRand(m.seed);botWait=0;
closeOv();paused=false;ovStack=[];curSlot=-1;diff=1;LOOP=0;rotShown=1;
const a=m.seed%CHARS.length,b=(a+1+(m.seed>>3)%(CHARS.length-1))%CHARS.length;
mode=2;SEL[0].c=m.me===0?a:b;SEL[1].c=m.me===0?b:a;
PL=[mkPlayer(0,SEL[0].c),mkPlayer(1,SEL[1].c)];
startStage(1,1);
mode=1;PR=[];HZ=[];STG.fall=0;WS.locked=true;WS.q=[];WS.idx=STG.waves.length;goT=0;banner=null;
PL.forEach((p,i)=>{
const left=(i===0)===m.host;
p.lives=9;p.inv=0;p.x=left?ARENA.x+50:ARENA.x+ARENA.w-50;p.y=ARENA.seatY;p.dir=left?1:-1;p.maxhp=p.hp=110;p.nextLife=Infinity;
});
FOE.x=PL[1].x;FOE.y=PL[1].y;FOE.z=0;
updCam();
},
data(d,m){
const q=PL[1];
if(Array.isArray(d.p)){
const s=d.p;
FOE.x=cl(+s[0]||0,ARENA.x,ARENA.x+ARENA.w);FOE.y=cl(+s[1]||0,YMIN,YMAX);FOE.z=+s[2]||0;
q.dir=s[3]<0?-1:1;q.hp=+s[4]||0;if(q.state!==s[5]){q.state=String(s[5]);q.st=+s[8]||0}
q.pose=String(s[6]);q.ext=+s[7]||0;q.inv=+s[9]||0;q.sp=+s[10]||0;q.aw=+s[11]||0;q.shield=+s[12]||0;q.star=+s[13]||0;q.vd=+s[14]||0;
const w=WEAP[s[15]]?s[15]:'';
if(w&&!q.weapon){const i=IT.findIndex(it=>it.w===w&&Math.abs(it.x-q.x)<50);if(i>=0)IT.splice(i,1)}
q.weapon=w?{t:w,u:1}:null;
m.rival.score=+s[16]||0;
}else if(Array.isArray(d.h))hurtP(PL[0],cl(+d.h[0]||0,0,40),d.h[1]<0?-1:1,d.h[2]?1:0,q);
else if(d.k){seatScore[0]+=20;callout('밀어냈다!','나 +20','#ffd23f',60)}
else if(Array.isArray(d.e)){m.score=seatScore[0]=+d.e[1]||0;m.rival.score=+d.e[0]||0}
},
end(r,m){callout(m.score+' : '+m.rival.score,r.win===null?'무승부':r.win?'자리를 지켰습니다':'서서 갑니다','#ffe14a',200)}
});
