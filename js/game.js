function down(i,k){
const ms=i===0?((mode===1||scene==='title')?[MAPS[0],MAPS[1],MAPS[2]]:[MAPS[0]]):[MAPS[1]];
for(const m of ms)if(KEYS[m[k]]||KT[m[k]])return 1;
return i===0&&(T[k]||(T.rl&&(k==='d'||k==='j')))?1:0;
}
function took(o,k){const b='b'+k;if(o[b]>0){o[b]=0;return 1}return 0}
function clearBuf(){for(const o of IN)for(const k of KS)o['b'+k]=0}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function ri2(rn,a,b){return a+Math.floor(rn()*(b-a+1))}
function disc(c,cx,cy,r,col){for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y));bgR(c,cx-w,cy+y,w*2,1,col)}}
function buildBG(n){const k=S,ss=Math.max(2,Math.min(4,Math.floor(8192/(STAGES[n].cam+W+4))));S=ss;let r;try{r=buildBG0(n)}finally{S=k}r.s=ss;r.w=W;return r}
function bim(c,n,x,y,w,h){c.drawImage(BI[n],x,y,w,h)}
function buildBG0(n){
const ST=STAGES[n],rn=rng(n*7919+101),pf=.35;
const fw=Math.ceil(ST.cam*pf)+W+4,nw=ST.cam+W+4;
const far=mkc(fw*S,150*S),near=mkc(nw*S,H*S),a=far.getContext('2d'),b=near.getContext('2d');a.scale(S,S);b.scale(S,S);
a.imageSmoothingQuality=b.imageSmoothingQuality='high';
sky(a,fw,ST.sky,150);
if(n===0){
disc(a,200,62,30,'#ffd08a');disc(a,200,62,22,'#ffe6b0');
for(let x=0;x<fw;x+=480)bim(a,'far0',x,40,480,110);
}else if(n===1){
for(let i=0;i<10;i++)bgR(a,ri2(rn,0,fw),ri2(rn,10,60),ri2(rn,30,70),5,'rgba(255,255,255,.25)');
for(let x=0;x<fw;x+=480)bim(a,'far1',x,30,480,120);
}else{
for(let i=0;i<90;i++)bgR(a,ri2(rn,0,fw),ri2(rn,0,90),1,1,'#fff');
disc(a,260,30,16,'#e9fef6');disc(a,254,26,14,'#14382b');disc(a,262,32,13,'#d9f3e9');
for(let x=0;x<fw;x+=480)bim(a,'far2',x,40,480,110);
}
if(n===0){
let x=-10,last=-1;
while(x<nw){
let i=ri2(rn,0,3);if(i===last)i=(i+1)%4;last=i;
bim(b,'f'+i,x-2,24,116,122);
x+=112+(rn()<.25?ri2(rn,10,22):0);
}
for(let x2=0;x2<nw;x2+=144)bim(b,'road',x2,146,144.5,70);
for(let x2=100;x2<nw;x2+=230){bim(b,'lamp',x2-12,66,20,80);const gl=b.createRadialGradient(x2-8,76,2,x2-8,76,30);gl.addColorStop(0,'rgba(255,230,140,.35)');gl.addColorStop(1,'rgba(255,230,140,0)');b.fillStyle=gl;b.fillRect(x2-38,46,60,60)}
}else if(n===1){
for(let x2=0;x2<nw;x2+=150)bim(b,'wall1',x2,56,150.5,90);
for(let x2=ri2(rn,0,60);x2<nw;x2+=ri2(rn,150,260)){
const st=ri2(rn,1,2);
for(let k=0;k<st;k++)bim(b,'ct'+ri2(rn,0,3),x2-1,146-(k+1)*24-1,66,25.5);
}
for(let x2=0;x2<nw;x2+=160)bim(b,'floor1',x2,146,160.5,70);
}else{
for(let x2=0;x2<nw;x2+=200)bim(b,'wall2',x2,50,200.5,96);
for(let x2=60;x2<nw;x2+=210)bim(b,'neon'+ri2(rn,0,2),x2-1,66,62,18);
for(let x2=120;x2<nw;x2+=320){bgR(b,x2,6,3,44,'#2c483e');bgR(b,x2-1,4,5,5,'#ff3030')}
for(let x2=0;x2<nw;x2+=128)bim(b,'floor2',x2,146,128.5,70);
bgR(b,ST.cam-60,150,W+80,H-150,'#6e1626');
bgR(b,ST.cam-60,150,W+80,2,'#e0b030');bgR(b,ST.cam-60,H-2,W+80,2,'#e0b030');
for(let x2=ST.cam-60;x2<nw;x2+=24)bgR(b,x2,160,12,H-160,'rgba(0,0,0,.12)');
}
return{far,near,pf};
}
function poseOf(f){
const Q=PQ,t=f.anim,e=f.ext||0;
Q.lean=0;Q.cr=0;Q.hd=0;Q.wa=-78;
s4(Q.hf,8,-24);s4(Q.hb,-5,-22);s4(Q.ff,4,0);s4(Q.fb,-4,0);
switch(f.pose){
case 'idle':{const b=Math.sin(t*.09);Q.hf[1]+=b;Q.hb[1]+=b;Q.cr=b>.3?1:0;break}
case 'walk':{const a=Math.sin(t*.3),c=Math.cos(t*.3);s4(Q.ff,a*7,-Math.max(0,c)*3);s4(Q.fb,-a*7,-Math.max(0,-c)*3);s4(Q.hf,6-a*4,-24);s4(Q.hb,-3+a*4,-23);break}
case 'punch':{
const n=f.pn||1;
if(e<0){s4(Q.hf,1,n===3?-14:-25);Q.lean=-1}
else{if(n===3)s4(Q.hf,6+8*e,-24-18*e);else s4(Q.hf,8+12*e,n===2?-22:-29);Q.lean=3*e;s4(Q.ff,6+e*3,0)}
break}
case 'weapon':{
if(e<0){s4(Q.hf,0,-34);Q.wa=-125;Q.lean=-2}
else{s4(Q.hf,6+8*e,-32+4*e);Q.wa=-70+120*e;Q.lean=3*e;s4(Q.ff,6,0)}
break}
case 'smash':{
if(e<0){s4(Q.hf,3,-50);s4(Q.hb,-2,-48);Q.lean=-3}
else{s4(Q.hf,10+6*e,-30+14*e);s4(Q.hb,8+5*e,-28+14*e);Q.lean=5*e;Q.cr=Math.round(3*e)}
break}
case 'jump':s4(Q.ff,7,-8);s4(Q.fb,-5,-5);s4(Q.hf,8,-34);s4(Q.hb,-3,-33);break;
case 'jkick':s4(Q.ff,18,-14);s4(Q.fb,-6,-5);s4(Q.hf,-3,-26);s4(Q.hb,-8,-24);Q.lean=-2;break;
case 'hurt':Q.lean=-5;s4(Q.hf,3,-22);s4(Q.hb,-7,-20);Q.hd=1;Q.cr=1;s4(Q.ff,3,0);s4(Q.fb,-7,0);break;
case 'held':Q.lean=-3;s4(Q.hf,0,-20);s4(Q.hb,-6,-18);Q.hd=2;break;
case 'grab':s4(Q.hf,13,-28);s4(Q.hb,10,-24);Q.lean=2;Q.cr=1;break;
case 'knee':s4(Q.hf,13,-28);s4(Q.hb,10,-24);Q.lean=2;s4(Q.ff,11,-16);break;
case 'throw':s4(Q.hf,17,-30);s4(Q.hb,14,-26);Q.lean=4;s4(Q.ff,8,0);break;
case 'getup':Q.cr=7;s4(Q.ff,6,-3);s4(Q.fb,-4,0);s4(Q.hf,6,-14);s4(Q.hb,-3,-12);break;
case 'spin':s4(Q.hf,16,-28);s4(Q.hb,-14,-26);s4(Q.ff,11,-11);s4(Q.fb,-8,-5);break;
case 'dash':Q.lean=5;s4(Q.hf,18,-24);s4(Q.hb,14,-20);s4(Q.ff,12,-3);s4(Q.fb,-8,-5);Q.cr=2;break;
case 'dashE':Q.lean=5;s4(Q.hf,20,-30);Q.wa=10;s4(Q.ff,12,-3);s4(Q.fb,-8,-5);Q.cr=2;break;
case 'slamUp':s4(Q.hf,4,-50);s4(Q.hb,-4,-48);s4(Q.ff,5,-8);s4(Q.fb,-4,-6);break;
case 'slamDown':Q.cr=6;s4(Q.hf,9,-8);s4(Q.hb,3,-6);Q.lean=3;s4(Q.ff,8,0);s4(Q.fb,-3,0);break;
case 'crouch':Q.cr=6;s4(Q.hf,8,-14);s4(Q.hb,-2,-12);s4(Q.ff,8,0);s4(Q.fb,-5,0);break;
case 'kickE':s4(Q.ff,12+8*Math.max(0,e),-14);s4(Q.fb,-5,0);Q.lean=-2;break;
case 'charge':{const a=Math.sin(t*.5);Q.lean=5;Q.cr=3;s4(Q.ff,a*8,-Math.max(0,Math.cos(t*.5))*3);s4(Q.fb,-a*8,0);s4(Q.hf,14,-22);s4(Q.hb,10,-20);break}
case 'throwE':{if(e<0){s4(Q.hf,-6,-42);Q.lean=-3}else{s4(Q.hf,14,-32);Q.lean=3}break}
case 'win':{const b=Math.sin(t*.2);s4(Q.hf,8,-46+b*2);s4(Q.hb,-4,-44-b*2);break}
}
}
function pic(src){const i=new Image();PICS.push(new Promise(r=>{i.onload=i.onerror=r}));i.src=src;return i}
function prop(n,x,y,sc,rot,flip){
const r=ART.p.f[n],o=ART.p.o[n],k=(sc||1)/ART.p.R;
g.save();g.translate(q(x),q(y));
if(flip)g.scale(-1,1);
if(rot)g.rotate(rot);
g.drawImage(PIMG,r[0],r[1],r[2],r[3],o[0]*k,o[1]*k,r[2]*k,r[3]*k);
g.restore();
}
function propC(n,x,y,sc,rot){
const r=ART.p.f[n],k=(sc||1)/ART.p.R;
g.save();g.translate(q(x),q(y));
if(rot)g.rotate(rot);
g.drawImage(PIMG,r[0],r[1],r[2],r[3],-r[2]*k/2,-r[3]*k/2,r[2]*k,r[3]*k);
g.restore();
}
function face(x,y,look){
const A=ART.c[look.id],r=A.f.idle0,u=A.R*A.s,side=22*u;
const x0=-r[4]+2*u-side/2,y0=-r[5]-41*u-side/2;
const ax=Math.max(0,x0),ay=Math.max(0,y0),bx=Math.min(r[2],x0+side),by=Math.min(r[3],y0+side),k=16/side;
R(x-1,y-1,18,18,'#101916');R(x,y,16,16,'#3b4f48');
g.drawImage(atlasOf(look),r[0]+ax,r[1]+ay,bx-ax,by-ay,x+(ax-x0)*k,y+(ay-y0)*k,(bx-ax)*k,(by-ay)*k);
}
function dustFx(x,y,n){for(let i=0;i<n;i++)FX.push({t:'dust',x:x+rnd(-6,7),y,z:rnd(0,3),vx:rnd(-.6,.6),vz:rnd(.2,.8),life:16,max:16})}
function debFx(x,y,z,n,c){for(let i=0;i<n;i++)FX.push({t:'deb',x,y,z,vx:rnd(-2,2),vz:rnd(1.5,4),life:30,max:30,c,sz:ri(2,4)})}
function vib(n){if(CFG.vib&&navigator.vibrate)try{navigator.vibrate(n)}catch(e){}}
function say(x,y,z,t,c){if(sayCD>0)return;sayCD=14;FX.push({t:'say',x,y,z,s:t,life:80,max:80,c:c||'#111'})}
function callout(t,sub,col,d){CALL={tx:t,sub:sub||'',col:col||'#ffe14a',t:d||90,max:d||90}}
function ambInit(n){AMB={n,cl:[],bd:[],st:[]};const r=rng(n*31+7);for(let i=0;i<7;i++)AMB.cl.push({x:r()*W*1.4,y:8+r()*66,s:.05+r()*.1,w:26+r()*40});for(let i=0;i<4;i++)AMB.bd.push({x:r()*W,y:22+r()*58,s:.35+r()*.35,p:r()*6});for(let i=0;i<46;i++)AMB.st.push({x:r()*W,y:r()*105,p:r()*6})}
function gagEvent(){
const wv=STG.waves[WS.idx];
if(!wv||wv.boss||bossDead)return;
const live=EN.filter(e=>!e.boss&&e.state==='walk');
const k=FIRSTG?(FIRSTG=0,1):ri(0,4);
if(k===0&&live.length){
callout('간식 카트 등장!','먹고 다시 서 있기','#7aff9a',110);SND.boing();
for(const e of live)e.lunch=300;
}else if(k===1){
callout('떨어진 동전!','주인을 찾습니다','#ffd23f',100);SND.tada();
for(let i=0;i<3;i++){dropItem(cam+ri(50,W-50),ri(YMIN+6,YMAX-4),i===1?'gold':'cash');IT[IT.length-1].z=100+i*18}
}else if(k===2){
callout('치킨 배달!','칸 전체에 냄새가 퍼집니다','#ffa05a',100);SND.boing();
dropItem(cam+ri(80,W-80),ri(YMIN+6,YMAX-4),'chicken');IT[IT.length-1].z=110;
}else if(k===3){
callout('새 승객 탑승!','빈자리를 보고 뛰어옵니다','#8ae8ff',100);SND.pop();
const e=spawnE('thug',Math.random()<.5?1:-1);e.hp=e.maxhp=1;e.intern=1;e.look.s=.86;e.look.shirt='#ffffff';e.look.cap='#3a6ae0';e.look.pants='#222';
say(e.x,e.y,50,'저 앉아도 되나요!');
}else{
callout('통화 소리!','칸 전체가 내용을 압니다','#ff6a6a',100);SND.boing();shake=Math.max(shake,5);
for(const p of PL)if(alive(p)){say(p.x,p.y,56,'나 지금 지하철이야…');break}
}
}
function updFx(){
if(sayCD>0)sayCD--;
for(let i=FX.length-1;i>=0;i--){
const f=FX[i];
f.life--;
if(f.t==='say')f.z+=.25;else if(f.t==='ghost')f.z+=.45;else if(f.t==='line')f.x+=f.vx;
if(f.t==='dust'){f.x+=f.vx;f.z+=f.vz*.5}
else if(f.t==='ring')f.r+=(f.rm-f.r)*.25;
else if(f.t==='txt')f.z+=.45;
else if(f.t==='deb'){f.x+=f.vx;f.z+=f.vz;f.vz-=.25;if(f.z<0){f.z=0;f.vz*=-.4}}
if(f.life<=0)FX.splice(i,1);
}
}
function strikeP(p,reach,back,yd,zr,dmg,kd,kind){
let n=0;
for(const e of EN){
if(p.hl.indexOf(e)>=0||!hittable(e)||!inBox(p,e,reach,back,yd,zr))continue;
p.hl.push(e);
if(hurtE(e,dmg,e.x>=p.x?1:-1,kd,p,kind))n++;
}
for(const b of PR){
if(b.dead||p.hl.indexOf(b)>=0||!inBox(p,b,reach+b.hw,back+b.hw,yd+4,zr))continue;
p.hl.push(b);hitProp(b,p);n++;
}
return n;
}
function dropItem(x,y,kind){
IT.push({k:'it',x,y,z:14,vz:2.5,kind,landed:false,t:0,f:FOOD[kind]?kind:null,w:WEAP[kind]?kind:null,b:BONUS[kind]||0,u:(kind==='shield'||kind==='star')?kind:null});
}
function shockE(e){
ringFx(e.x,e.y,76,'#ffe14a');shake=Math.max(shake,7);freeze=Math.max(freeze,4);SND.heavy();dustFx(e.x,e.y,8);
for(const p of PL)if(!p.out&&Math.abs(p.x-e.x)<76&&Math.abs(p.y-e.y)<30&&p.z<14)hurtP(p,Math.round(13*STG.dm),p.x>=e.x?1:-1,1,e);
}
function nearestP(e){
let b=null,bd=1e9;
for(const p of PL){if(!alive(p))continue;const d=Math.abs(p.x-e.x)+Math.abs(p.y-e.y)*2;if(d<bd){bd=d;b=p}}
return b;
}
function enWalk(e,d){
let t=e.tgt;
if(!t||!alive(t)||e.anim%50===0){const n=nearestP(e);if(n!==t){e.tgt=t=n;if(t)e.side=e.x>=t.x?1:-1}}
if(!t){e.pose='idle';return}
const dx=t.x-e.x,dy=t.y-e.y,adx=Math.abs(dx),ady=Math.abs(dy);
e.dir=dx>=0?1:-1;
if(e.type==='thrower'){if(e.cd<=0)e.next=adx<44?'punch':'throw'}
else if(!e.next&&e.cd<=0){const l=d.atk;e.next=l[ri(0,l.length-1)]}
const A=e.next?AT[e.next]:null;
const want=A?A.want:d.rng+16;
let gx=t.x+e.side*want;
if(gx<cam+14||gx>cam+W-14)e.side=-e.side;
gx=t.x+e.side*want;
const sp=d.spd*e.spm*(1+si*.06);
let mx=0,my=0;
const ex=gx-e.x,ey=t.y-e.y;
if(Math.abs(ex)>3)mx=Math.sign(ex)*sp;
if(Math.abs(ey)>2)my=Math.sign(ey)*sp*.7;
e.x+=mx;e.y+=my;
e.pose=(mx||my)?'walk':'idle';
for(const o of EN){
if(o===e||o.state==='dead')continue;
const ox=e.x-o.x,oy=e.y-o.y;
if(Math.abs(ox)<12&&Math.abs(oy)<5){e.x+=(ox>=0?.4:-.4);e.y+=(oy>=0?.3:-.3)}
}
if(A&&e.cd<=0&&adx>=(A.minx||0)&&adx<=A.maxx&&ady<=A.yd&&(e.boss||atkN()<2)){startEAtk(e,e.next)}
}
function enDown(e,d){
e.pose='down';
if(!e.landed){
e.x+=e.vx;e.z+=e.vz;e.vz-=GRAV;
if(e.thrownBy){
for(const o of EN){
if(o===e||e.hl.indexOf(o)>=0||!hittable(o))continue;
if(Math.abs(o.x-e.x)<16&&Math.abs(o.y-e.y)<12&&Math.abs(o.z-e.z)<26){e.hl.push(o);hurtE(o,8,e.vx>=0?1:-1,1,e.thrownBy,'kick')}
}
}
if(e.z<=0&&e.vz<0){e.z=0;e.vz=0;e.landed=true;e.st=0;e.vx*=.5;e.thrownBy=null;e.hl.length=0;dustFx(e.x,e.y,5);SND.land();shake=Math.max(shake,2)}
}else{
e.x+=e.vx;e.vx*=.85;
if(e.hp<=0){if(e.st>=14)killE(e)}
else if(e.st>=48){e.state='getup';e.st=0;e.inv=40}
}
}
function assist(p){
const o=IN[p.i];
let b=null,bd=70;
for(const e of EN){if(!hittable(e)||e.state==='dead')continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.abs(dx)+Math.abs(dy)*1.6;if(d<bd&&((o.r-o.l)===0||(dx>=0)===(o.r-o.l>0))){bd=d;b=e}}
if(!b)return;
const dx=b.x-p.x,dy=b.y-p.y;
if(!(o.r-o.l))p.dir=dx>=0?1:-1;
if(Math.abs(dx)>14&&Math.abs(dx)<62&&((dx>=0)===(p.dir>0)))p.x+=p.dir*2.4;
if(Math.abs(dy)<20)p.y=cl(p.y+cl(dy,-3,3),YMIN,YMAX);
}
function doGrab(p){
if(p.weapon){throwWeapon(p);return}
for(let i=0;i<IT.length;i++){
const it=IT[i];
if(it.w&&it.landed&&Math.abs(it.x-p.x)<24&&Math.abs(it.y-p.y)<12){
p.weapon={t:it.w,u:Math.round(WEAP[it.w].uses*(1+p.upDur))};IT.splice(i,1);SND.pick();return;
}
}
let best=null,bd=99;
for(const e of EN){
if(e.boss||(e.state!=='walk'&&e.state!=='atk'&&e.state!=='hurt'&&e.state!=='dizzy'))continue;
const dx=(e.x-p.x)*p.dir;
if(dx<-6||dx>26||Math.abs(e.y-p.y)>10||e.z>6)continue;
if(dx<bd){bd=dx;best=e}
}
if(best){
p.state='grab';p.held=best;p.st=0;p.knee=0;p.kneeT=0;
best.state='grabbed';best.holder=p;best.st=0;best.atk=null;best.air=0;
SND.grab();
}else{SND.swing()}
}
function pMove(p,o,mx,my){
const c=p.c;
if(took(o,'l')||took(o,'r')){const dd=o.l?-1:1;if(p.lastD===dd&&p.anim-p.lastT<16)p.run=1;p.lastD=dd;p.lastT=p.anim}
if(!mx)p.run=0;
if(mx||my){const rf=p.run?(p.ci===1?1.9:1.6):1;p.x+=mx*spdOf(p)*1.35*rf;p.y+=my*spdOf(p)*.85*(p.run?1.2:1);if(p.run)p.anim++;if(mx)p.dir=mx;p.pose='walk'}else p.pose='idle';
p.ext=0;
if(p.stunC>0&&p.anim%40===0)p.stunC--;
if(took(o,'sp')){if(p.sp>=SPC){startSpecial(p);return}SND.deny()}
if(took(o,'j')){if(my>0)startRoll(p,mx);else startJump(p,mx,my);return}
if(took(o,'gr')){doGrab(p);return}
if(took(o,'a')){if(p.weapon)startSwing(p);else startPunch(p,1)}
}
function pPunch(p,o){
const n=p.pn,hitT=4,tot=n===3?18:11,dd=p.st-hitT;
p.pose='punch';
p.ext=dd<0?-1:Math.max(0,1-dd/8);
if(p.st===hitT)strikeP(p,n===3?27:24,2,12,22,Math.round([0,6,7,11][n]*pwr(p)),n===3?1:0,n===3?'big':'punch');
if(p.st>hitT&&took(o,'sp')&&p.sp>=SPC){startSpecial(p);return}
if(p.st>hitT&&n<3&&took(o,'a')){startPunch(p,n+1);return}
if(p.st>hitT+1&&took(o,'j')){if(o.d-o.u>0)startRoll(p,o.r-o.l);else startJump(p,o.r-o.l,o.d-o.u);return}
if(p.st>=tot){p.state='move';p.st=0}
}
function pSwing(p,o){
const w=WEAP[p.weapon.t],dd=p.st-w.hit;
p.pose='weapon';
p.ext=dd<0?-1:Math.max(0,1-dd/8);
if(p.st===w.hit){
const n=strikeP(p,w.reach,2,13,24,Math.round(w.dmg*pwr(p)),w.kd,'weap');
if(n)p.weapon.u--;
if(p.weapon.u<=0){debFx(p.x,p.y,24,6,w.col);p.weapon=null;SND.brk();p.state='move';p.st=0;return}
}
if(p.st>=w.total){p.state='move';p.st=0}
}
function pAir(p,o){
p.x+=p.jvx;p.y=cl(p.y+p.jvy,YMIN,YMAX);p.z+=p.vz;p.vz-=GRAV;
if(p.state==='air'){
p.pose='jump';p.ext=0;
if(took(o,'a')){p.state='jkick';p.st=0;p.hl.length=0;SND.swing()}
}else{
p.pose='jkick';p.ext=1;
if(p.st>=2)strikeP(p,28,2,13,26,Math.round(10*pwr(p)),1,'kick');
}
if(p.z<=0&&p.vz<0){p.z=0;p.vz=0;p.state='move';p.st=0;dustFx(p.x,p.y,4);SND.land()}
}
function pGrab(p,o,mx){
const e=p.held;
if(!e||e.state!=='grabbed'){p.held=null;p.state='move';return}
p.pose=p.kneeT>0?'knee':'grab';p.ext=0;
if(p.kneeT>0)p.kneeT--;
e.x=p.x+p.dir*14;e.y=p.y;e.dir=-p.dir;
if(took(o,'a')){
if(mx!==0&&mx===-p.dir){throwEnemy(p,-p.dir);return}
p.knee++;p.kneeT=8;
e.hp-=Math.round(5*pwr(p));e.flash=4;lastE=e;lastET=200;
fxSpark(e.x,e.y,22,0);SND.hit();freeze=Math.max(freeze,2);p.score+=50;p.sp=Math.min(100,p.sp+3);
if(p.knee>=3||e.hp<=0){throwEnemy(p,p.dir);return}
}else if(took(o,'gr')){throwEnemy(p,p.dir);return}
else if(took(o,'j')){throwEnemy(p,-p.dir,1);return}
if(p.st>=170){e.state='walk';e.cd=40;e.holder=null;p.held=null;p.state='move';p.st=0}
}
function endSp(p){p.state='move';p.st=0;p.vd=0;p.ph=0;p.inv=Math.max(p.inv,10)}
function pSpecial(p,o){
const k=p.spk,t=p.st,pw=pwr(p);
if(k==='spin'){
p.pose='spin';p.ext=1;p.vd=((t>>2)&1)?1:-1;
if(t===6||t===16||t===26){p.hl.length=0;strikeP(p,46,46,24,32,Math.round((t===26?12:8)*pw),t===26?1:0,t===26?'big':'punch');ringFx(p.x,p.y,48,'#7ab8ff');SND.swing()}
if(t>=36)endSp(p);
}else if(k==='dash'){
p.pose='dash';p.ext=1;
if(t<4){return}
if(t<24){p.x+=p.dir*3.4;if(t%5===0)p.hl.length=0;strikeP(p,28,2,14,26,Math.round(5*pw),0,'punch');if(t%6===0)SND.swing()}
else if(t===24){p.hl.length=0;strikeP(p,30,2,14,26,Math.round(10*pw),1,'big');ringFx(p.x+p.dir*20,p.y,30,'#ff7ab0')}
if(t>=32)endSp(p);
}else{
if(p.ph===0){
p.pose='slamDown';p.ext=0;
if(t===10){p.vz=5.6;p.ph=1;p.z=1;p.jvx=0}
}else if(p.ph===1){
p.pose='slamUp';p.z+=p.vz;p.vz-=GRAV;
if(p.z<=0&&p.vz<0){
p.z=0;p.vz=0;p.ph=2;p.st2=t;
p.hl.length=0;strikeP(p,68,68,30,40,Math.round(17*pw),1,'big');
ringFx(p.x,p.y,70,'#ffe14a');shake=Math.max(shake,8);freeze=Math.max(freeze,5);SND.heavy();dustFx(p.x,p.y,8);
}
}else{p.pose='slamDown';if(t-p.st2>=14)endSp(p)}
}
}
function pDown(p){
p.pose='down';
if(!p.landed){
p.x+=p.vx;p.z+=p.vz;p.vz-=GRAV;
if(p.z<=0&&p.vz<0){p.z=0;p.vz=0;p.landed=true;p.st=0;p.vx*=.4;dustFx(p.x,p.y,5);SND.land()}
}else{
p.x+=p.vx;p.vx*=.85;
if(p.hp<=0&&p.st>=20){p.state='dead';p.st=0;p.lives--;SND.die()}
else if(p.hp>0&&p.st>=44){p.state='getup';p.st=0;p.inv=80}
}
}
function updPlayer(p){
if(p.out)return;
const o=IN[p.i];
p.anim++;p.st++;
if(p.inv>0)p.inv--;
if(p.flash>0)p.flash--;
if(p.aw>0)p.aw--;
if(p.star>0)p.star--;
if(p.comboT>0)p.comboT--;
const mx=o.r-o.l,my=o.d-o.u;
switch(p.state){
case 'move':pMove(p,o,mx,my);break;
case 'punch':pPunch(p,o);break;
case 'swing':pSwing(p,o);break;
case 'air':case 'jkick':pAir(p,o);break;
case 'grab':pGrab(p,o,mx);break;
case 'throw':p.pose='throw';p.ext=1;if(p.st>=14){p.state='move';p.st=0}break;
case 'sp':pSpecial(p,o);break;
case 'roll':p.pose='dash';p.ext=0;p.x+=p.dir*3.2;if(p.anim%4===0)dustFx(p.x,p.y,1);if(p.st>=18){p.state='move';p.st=0}break;
case 'hurt':p.pose='hurt';p.x+=p.vx;p.vx*=.8;if(p.st>=14){p.state='move';p.st=0}break;
case 'down':pDown(p);break;
case 'getup':p.pose='getup';if(p.st>=18){p.state='move';p.st=0}break;
case 'dead':p.pose='down';if(p.st>=70){if(p.lives>0)respawn(p);else p.out=true}break;
case 'win':p.pose='win';break;
}
p.x=cl(p.x,cam+10,cam+W-10);
p.y=cl(p.y,YMIN,YMAX);
}
function updItems(){
for(let i=IT.length-1;i>=0;i--){
const it=IT[i];
it.t++;
if(!it.landed){it.z+=it.vz;it.vz-=.2;if(it.z<=0){it.z=0;it.landed=true}}
if((it.f||it.b||it.u)&&it.landed){
for(const p of PL){
if(!alive(p))continue;
if(Math.abs(it.x-p.x)<15&&Math.abs(it.y-p.y)<10){
if(it.f){p.hp=Math.min(p.maxhp,p.hp+FOOD[it.f]);p.score+=50;SND.eat();for(const q of PL)if(q!==p&&alive(q))q.hp=Math.min(q.maxhp,q.hp+FOOD[it.f]*.5)}else if(it.u){if(it.u==='shield')p.shield=3;else p.star=480;txtFx(p.x,p.y,50,it.u==='shield'?'가방 방패!':'자리 맡기!','#8ae8ff',9);SND.pick()}else{p.score+=it.b;txtFx(p.x,p.y,50,'+'+it.b,'#ffd23f',9);SND.pick()}
for(let k=0;k<6;k++)FX.push({t:'deb',x:p.x,y:p.y,z:20,vx:rnd(-1,1),vz:rnd(1,3),life:24,max:24,c:'#6aff8a',sz:2});
IT.splice(i,1);break;
}
}
}
}
}
function updProps(){
for(let i=PR.length-1;i>=0;i--){const b=PR[i];if(b.shk>0)b.shk--;if(b.dead)PR.splice(i,1)}
}
function updFall(){
if(!STG.fall)return;
fallT--;
if(fallT<=0&&FL.length<2){
const ps=PL.filter(alive);
if(ps.length){const q=ps[ri(0,ps.length-1)];FL.push({x:cl(q.x+ri(-30,30),cam+20,cam+W-20),y:cl(q.y+ri(-8,8),YMIN+4,YMAX-2),t:0})}
fallT=ri(200,320);
}
for(let i=FL.length-1;i>=0;i--){
const f=FL[i];
f.t++;
if(f.t===60){
ringFx(f.x,f.y,34,'#e8c080');shake=Math.max(shake,5);SND.heavy();dustFx(f.x,f.y,8);debFx(f.x,f.y,10,8,'#a8763a');
for(const p of PL)if(alive(p)&&Math.abs(p.x-f.x)<24&&Math.abs(p.y-f.y)<14&&p.z<20)hurtP(p,Math.round(14*STG.dm),p.x>=f.x?1:-1,1,null);
for(const e of EN)if(Math.abs(e.x-f.x)<24&&Math.abs(e.y-f.y)<14&&e.z<20)hurtE(e,18,e.x>=f.x?1:-1,1,null);
}
if(f.t>70)FL.splice(i,1);
}
}
function updHaz(){
for(const h of HZ){
h.t=(h.t+1)%260;
if(h.t>=200&&h.t<240&&h.t%20===0){
if(h.t===200)SND.special();
for(const p of PL)if(alive(p)&&p.z<8&&Math.abs(p.x-h.x)<h.w/2)hurtP(p,Math.round(8*STG.dm),p.x>=h.x?1:-1,0,null);
for(const e of EN)if(Math.abs(e.x-h.x)<h.w/2&&e.z<8)hurtE(e,10,e.x>=h.x?1:-1,0,null);
}
}
}
function stPlay(){
PT++;stF++;
{const p0=PL[0];if(p0&&alive(p0)&&p0.pose==='idle'&&!WS.locked&&!banner&&!CALL){if(++IDLE>420){IDLE=0;callout(pick(IDLT),'공격하면 게이지가 찹니다','#ff8a8a',80)}}else IDLE=0}
if(tick%10===0){if(!SPB)SPB=document.querySelector('.b[data-k=sp]');if(SPB)SPB.classList.toggle('rdy',!!(PL[0]&&PL[0].sp>=SPC))}
if(CALL&&--CALL.t<=0)CALL=null;
ZM*=.88;if(FLASH>0)FLASH=Math.max(0,FLASH-.035);
if(!paused&&!bossDead&&--evT<=0){evT=(16+ri(0,10))*60;gagEvent()}
for(const p of PL)if(alive(p)&&p.run&&tick%3===0)FX.push({t:'line',x:p.x-p.dir*14,y:p.y,z:ri(4,30),vx:-p.dir*1.5,len:ri(5,9),life:8,max:8});
if(freeze>0){freeze--;updFx();return}
for(const p of PL)updPlayer(p);
for(const e of EN)updEnemy(e);
updHaz();updFall();
if(!bossDead){if(tmr>0)tmr--;else if(tick%60===0){for(const p of PL)if(alive(p)&&p.state==='move'){p.hp=Math.max(0,p.hp-4);p.flash=4;txtFx(p.x,p.y,50,'급정거!','#ff5a5a',8);if(p.hp<=0){p.state='down';p.landed=false;p.vz=3;p.vx=0;p.z=1;p.st=0}}}}
for(const p of PL)if(p.score>=p.nextLife){p.nextLife+=30000;p.lives++;txtFx(p.x,p.y,60,'1UP!','#6aff8a',10);SND.eat()}
for(let i=EN.length-1;i>=0;i--)if(EN[i].gone)EN.splice(i,1);
updItems();updProps();updBullets();updFx();
updCam();updWaves();
if(shake>0)shake=Math.max(0,shake-.4);
if(banner){banner.t--;if(banner.t<=0)banner=null}
if(lastET>0)lastET--;
if(bossDead){clearWait++;if(clearWait===1)SND.music(null);if(clearWait>230){scene='clear';calcRank();selT=0;startT=0;SND.music('clear');saveHi();for(const p of PL){p.aw=0;p.up=null;{const tb=Math.floor(tmr/60)*20,nd=!p.taken&&!p.out?5000:0;p.score+=tb+nd;p.bt='TIME +'+tb+(nd?'  NO DAMAGE +'+nd:'');p.taken=0}if(!p.out){p.state='win';p.pose='win';p.inv=999}if(si<2)p.up={o:pickUps(),s:0,ok:p.out?1:0}}}}
else if(PL.every(p=>p.out)){scene='over';conT=660;SND.music(null);SND.sad();saveHi()}
}
function stSelect(){
selT++;
for(let i=0;i<mode;i++){
const o=IN[i],s=SEL[i];
if(!s.ok){
if(took(o,'l')){s.c=(s.c+2)%3;SND.sel()}
if(took(o,'r')){s.c=(s.c+1)%3;SND.sel()}
if(took(o,'a')&&selT>10){s.ok=1;SND.ok()}
if(took(o,'j')&&i===0&&selT>10){scene='title';SND.sel();return}
}else if(took(o,'j')){s.ok=0;SND.sel()}
}
if(SEL.slice(0,mode).every(s=>s.ok)){if(++startT>40)startGame()}else startT=0;
}
function pickUps(){const a=UPG.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a.slice(0,3)}
function stClear(){
selT++;tick++;
for(const p of PL)p.anim++;
if(si<2){
for(const p of PL){
const u=p.up,o=IN[p.i];
if(!u||u.ok)continue;
if(took(o,'l')){u.s=(u.s+2)%3;SND.sel()}
if(took(o,'r')){u.s=(u.s+1)%3;SND.sel()}
if(selT>40&&took(o,'a')){u.o[u.s].f(p);u.ok=1;SND.ok()}
}
if(selT>40&&PL.every(p=>!p.up||p.up.ok)){
if(++startT>30){startT=0;for(const p of PL){if(!p.out)p.hp=Math.min(p.maxhp,p.hp+40);p.state='move'}startStage(si+1,0)}
}
}else if(selT>90&&(took(IN[0],'a')||took(IN[1],'a'))){saveHi();scene='end';selT=0;SND.music('title');SND.ok()}
}
function stOver(){
conT--;
if(conT%60===0&&conT>0)SND.sel();
if(took(IN[0],'a')||took(IN[1],'a')){
SND.ok();
for(const p of PL){p.lives=2;p.hp=p.maxhp;p.out=false;p.sp=50}
startStage(si,2);
}else if(conT<=0){scene='title';SND.music('title')}
}
function stEnd(){
selT++;
if(selT===1){LOOP++;const s0=si;si=0;saveNow();si=s0;if(curSlot>=0){const d=loadSlot(curSlot);if(d){d.cl=(d.cl||0)+1;putSlot(curSlot,d)}}}
for(const p of PL)p.anim++;
if(selT>120&&(took(IN[0],'a')||took(IN[1],'a'))){scene='title';SND.music('title');SND.ok()}
}
function step(){
if(scene!==lastSc){lastSc=scene;layout();document.body.dataset.sc=scene;if(scene==='title'&&!ovOpen){paused=false;openTitle()}}
pollInput();
tick++;
if(paused)return;
switch(scene){
case 'title':stTitle();break;
case 'select':stSelect();break;
case 'play':stPlay();break;
case 'clear':stClear();break;
case 'over':stOver();break;
case 'end':stEnd();break;
}
}
function shw(o,sx,sy){
let w=16;
if(o.k==='pr')w=o.hw?o.hw*2+4:18;else if(o.k==='it')w=10;else if(o.k==='bl')w=6;else w=16*o.look.s*(o.look.w>1.2?1.2:1);
w=Math.max(4,w-(o.z||0)/6);
g.globalAlpha=.35;g.fillStyle='#000';g.beginPath();g.ellipse(q(sx),q(sy+1),w/2,2.2,0,0,7);g.fill();g.globalAlpha=1;
}
function bar(x,y,w,h,v,col,bg){
R(x-1,y-1,w+2,h+2,'#000');R(x,y,w,h,bg||'#400');R(x,y,Math.max(0,w*cl(v,0,1)),h,col);
}
function pn(x,y,w,h,a,fill){
R(x-1,y-1,w+2,h+2,'#000');R(x,y,w,h,fill||'#1c2f28');
R(x,y,w,2,a||'#5d8d7b');R(x,y+h-1,w,1,'rgba(0,0,0,.5)');
}
function stars(n,seed,col){
for(let i=0;i<n;i++){
const x=(i*97+seed)%W,y=(i*53+seed*3)%(H*.6),f=Math.sin(tick*.07+i*1.7);
if(f>.55){R(x-1,y,3,1,col);R(x,y-1,1,3,col)}
}
}
function confetti(n,sp){
for(let i=0;i<n;i++){
const x=(i*41+Math.sin(tick*.02+i)*14+W)%W,y=((i*29+tick*(sp+(i%4)*.25))%(H+20))-10;
R(x,y,2,3,CF[i%6]);
}
}
function stamp(x,y,r,col,t){
const s=Math.min(1,t/12),k=1+(1-s)*1.6;
g.save();g.translate(x,y);g.rotate(-.22);g.scale(k,k);g.globalAlpha=s;
g.lineWidth=3;g.strokeStyle=col;g.beginPath();g.arc(0,0,r,0,7);g.stroke();
g.lineWidth=1;g.beginPath();g.arc(0,0,r-5,0,7);g.stroke();
g.restore();
g.globalAlpha=s;tx(RK,x,y-r*.5,col,r*1.2,'center');g.globalAlpha=1;
}
function applyCfg(){SND.vol(CFG.bgm,CFG.sfx);layout();saveCfg()}
function calcRank(){
if(si===0&&!CFG.tutd){CFG.tutd=1;saveCfg()}
const tot=(150+si*30)*60,f=tmr/tot;let sc=0;
if(!PL.some(p=>p.taken))sc+=2;
if(f>.5)sc+=2;else if(f>.25)sc+=1;
if(PL.every(p=>!p.out))sc+=1;
RK=sc>=5?'S':sc>=4?'A':sc>=2?'B':'C';
if(curSlot>=0){const d=loadSlot(curSlot);if(d){d.rank=d.rank||[null,null,null];if('CBAS'.indexOf(RK)>'CBAS'.indexOf(d.rank[si]||'C')||!d.rank[si])d.rank[si]=RK;putSlot(curSlot,d)}}
}
function fmtT(t){const h=Math.floor(t/3600),m=Math.floor(t%3600/60);return h?h+'시간 '+m+'분':m+'분'}
function esc(t){return String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}
function rankHtml(d){return [0,1,2].map(i=>'<span class="rk '+(d.rank&&d.rank[i]||'')+'">'+(i+1)+'-'+((d.rank&&d.rank[i])||'–')+'</span>').join('')}
function ovGo(n,a){ovStack.push([ovName,ovArg]);showOv(n,a)}
function ovBack(){
if(ovStack.length){const t=ovStack.pop();showOv(t[0],t[1])}
else if(ovName==='pause')doResume();
}
function doResume(){closeOv();paused=false}
function togglePause(){if(scene!=='play')return;if(paused)doResume();else{paused=true;ovStack=[];showOv('pause')}}
function loop(ts){
requestAnimationFrame(loop);
const dt=Math.min(100,ts-last);last=ts;acc+=dt;
while(acc>=16.667){step();acc-=16.667}
render();
}
function pollInput(){
for(let i=0;i<2;i++){
const o=IN[i];
for(const k of KS){
const v=down(i,k),bk='b'+k,pk='p'+k;
if(o[bk]>0)o[bk]--;
if(v&&!o[pk])o[bk]='lrud'.indexOf(k)>=0?2:7;
o['h'+k]=v?(o['h'+k]||0)+1:0;
if(k==='a'&&v&&o.ha>16&&o.ha%9===0)o[bk]=7;
o[pk]=v;o[k]=v;
}
}
for(const c in KT)delete KT[c];
}
function fkey(f){
const t=f.anim,e=f.ext||0,p=f.pose;
switch(p){
case 'idle':return Math.sin(t*.09)>0?'idle1':'idle0';
case 'walk':return 'walk'+md(Math.round(t*.3/(Math.PI/4)),8);
case 'punch':return e<0?'punch_w':'punch'+cl(f.pn||1,1,3)+(e<.75?'a':'b');
case 'weapon':case 'smash':return p+(e<0?'_w':e<.65?'a':'b');
case 'throwE':return e<0?'throwE_w':'throwEb';
case 'kickE':return e<.5?'kickEa':'kickEb';
case 'charge':return 'charge'+md(Math.round(t*.5/(Math.PI/2)),4);
case 'win':return Math.sin(t*.2)>0?'win1':'win0';
}
return FSPEC[p]?p:'idle0';
}
function stickMove(e){
const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,rad=r.width/2;
let dx=(e.clientX-cx)/rad,dy=(e.clientY-cy)/rad;
const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
T.l=dx<-.3?1:0;T.r=dx>.3?1:0;T.u=dy<-.3?1:0;T.d=dy>.3?1:0;
knob.style.transform='translate('+(dx*rad*.5)+'px,'+(dy*rad*.5)+'px)';
}
