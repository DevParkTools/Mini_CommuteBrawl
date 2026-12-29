function mkc(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function atlasOf(look){
const a=AI[look.id];
const base=CHARS.find(c=>c.look.id===look.id);
if(!a.mask||base&&base.look.shirt===look.shirt)return a.img;
const k=look.id+look.shirt;
let c=AT2[k];
if(!c){
const w=a.img.width,h=a.img.height,t=mkc(w,h),tg=t.getContext('2d');
tg.drawImage(a.mask,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle=look.shirt;tg.fillRect(0,0,w,h);
c=mkc(w,h);const cg=c.getContext('2d');cg.drawImage(a.img,0,0);if(base){const u=mkc(w,h),ug=u.getContext('2d');ug.drawImage(a.mask,0,0);ug.globalCompositeOperation='source-in';ug.fillStyle='#808080';ug.fillRect(0,0,w,h);cg.globalCompositeOperation='saturation';cg.drawImage(u,0,0);cg.globalCompositeOperation='screen';cg.globalAlpha=.25;cg.drawImage(u,0,0);cg.globalAlpha=1}cg.globalCompositeOperation='multiply';cg.drawImage(t,0,0);
AT2[k]=c;
}
return c;
}
function ringFx(x,y,r,c){FX.push({t:'ring',x,y,z:0,r:6,rm:r,life:16,max:16,c})}
function mkPlayer(i,ci){
const c=CHARS[ci],look=Object.assign({},c.look);
if(i===1&&mode===2&&SEL[1].c===SEL[0].c)look.shirt=c.look.shirt2;
return{k:'p',i,ci,c,look,x:40,y:176,z:0,vx:0,vy:0,vz:0,dir:1,hp:c.hp,maxhp:c.hp,state:'move',st:0,anim:0,pose:'idle',ext:0,flash:0,inv:90,lives:DIFFS[diff].lives,score:0,sp:70,upPow:0,upSpd:0,upSp:0,upDur:0,aw:0,nextLife:30000,up:null,pn:1,hl:[],held:null,weapon:null,knee:0,kneeT:0,jvx:0,jvy:0,landed:false,out:false,stunC:0,combo:0,comboT:0,ph:0,landT:0};
}
function startEAtk(e,k){
e.state='atk';e.atk=k;e.st=0;e.hl.length=0;e.ext=0;
const t=e.tgt;if(t)e.dir=t.x>=e.x?1:-1;
}
function startPunch(p,n){assist(p);p.state='punch';p.pn=n;p.st=0;p.hl.length=0;SND.swing()}
function startSwing(p){assist(p);p.state='swing';p.st=0;p.hl.length=0;SND.swing()}
function startJump(p,mx,my){p.state='air';p.vz=4.3;p.jvx=mx*spdOf(p)*1.5*(p.run?1.4:1);p.jvy=my*spdOf(p)*.7;p.st=0;p.hl.length=0;SND.jump()}
function startRoll(p,mx){p.state='roll';p.st=0;if(mx)p.dir=mx;p.inv=Math.max(p.inv,22);SND.jump()}
function startSpecial(p){
if(p.sp>=100){p.sp=0;p.aw=600;txtFx(p.x,p.y,60,'쩍벌 각성!','#ffa020',10);ringFx(p.x,p.y,60,'#ffa020')}else p.sp-=SPC;p.state='sp';p.st=0;p.ph=0;p.hl.length=0;p.inv=Math.max(p.inv,70);p.spk=p.c.sp;SND.special();freeze=Math.max(freeze,4);
}
function startStage(n,fresh){
si=n;STG=Object.assign({},STAGES[n],{dm:STAGES[n].dm*DIFFS[diff].dm*(1+.3*LOOP),hpm:STAGES[n].hpm*DIFFS[diff].hm*(1+.4*LOOP)});BG=buildBG(n);
EN=[];IT=[];BL=[];FX=[];PR=[];
cam=0;camLimit=STG.waves[0].at;WS.idx=0;WS.q=[];WS.t=0;WS.locked=false;
bossDead=0;clearWait=0;lastE=null;lastET=0;goT=1;freeze=0;shake=0;
PL.forEach((p,i)=>{
if(p.out&&!fresh){p.lives=1;p.hp=p.maxhp}
p.aw=0;p.out=false;p.state='move';p.x=40+i*26;p.y=172+i*14;p.z=0;p.vx=0;p.vz=0;p.inv=90;p.held=null;p.st=0;p.stunC=0;p.vd=0;
if(fresh){p.hp=p.maxhp;p.lives=fresh===2?2:DIFFS[diff].lives}
if(p.hp<=0)p.hp=p.maxhp;
});
const mp=(x,t,hp,hw)=>PR.push({k:'pr',t,x,y:ri(YMIN+8,YMAX-6),z:0,hp,dead:0,shk:0,hw});
for(const x of STG.props)mp(x,'barrel',3,0);
for(const x of STG.crates||[])mp(x,'crate',4,4);
for(const x of STG.cars||[])mp(x,'car',16,30);
HZ=(STG.haz||[]).map((x,i)=>({x,w:76,t:i*70}));FL=[];fallT=200;tmr=(150+n*30)*60;
banner={tx:STG.name,sub:STG.sub+(LOOP?'  ·  '+(LOOP+1)+'회차':''),t:130};
clearBuf();
SND.music(STG.bgm);
scene='play';stF=0;evT=(si===0&&LOOP===0?7:16+ri(0,8))*60;FIRSTG=si===0&&LOOP===0;KL=0;IDLE=0;CALL=null;saveNow();
if(document.body.classList.contains('port')&&!rotShown){rotShown=1;toast('📱↻ 가로로 돌리면 더 넓게 보입니다')}
}
function startGame(){
if(NEWG){delSlot(curSlot);NEWG=0}
PL=[];
for(let i=0;i<mode;i++)PL.push(mkPlayer(i,SEL[i].c));
startStage(0,1);
}
function startNew(i,m,df){
curSlot=i;mode=m;diff=df;LOOP=0;PT=0;NEWG=1;
SEL[0].ok=0;SEL[1].ok=0;SEL[0].c=0;SEL[1].c=1;
closeOv();scene='select';selT=0;startT=0;SND.ok();
}
