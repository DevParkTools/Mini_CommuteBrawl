let S=3,W=384;
const cv=document.getElementById('c'),g=cv.getContext('2d'),cvw=document.getElementById('cvw');
g.imageSmoothingEnabled=true;
g.imageSmoothingQuality='high';
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const q=v=>Math.round(v*S)/S;
const R=(x,y,w,h,c)=>{g.fillStyle=c;const x0=q(x),y0=q(y);g.fillRect(x0,y0,q(x+w)-x0,q(y+h)-y0)};
let TS=1;
try{document.fonts.load('800 12px "Pretendard Variable"');document.fonts.load('900 12px "Noto Sans KR"')}catch(e){}
const SND=(()=>{
let bus=null,mgM=null,mgS=null,vm=.7,vs=1,ac=null,mg=null,nb=null,mute=false,tr=null,want=null,step=0,nxt=0,tm=null;
const fr=m=>440*Math.pow(2,(m-69)/12);
const L=s=>s.split(' ').concat(Array(32).fill('.')).slice(0,32);
const TR={
title:{bpm:100,root:57,ch:[0,-4,-2,-5],bs:[0,null,0,null,7,null,5,null],ld:L('12 . 15 . 19 . 15 . 17 . 15 . 12 . . . 14 . 17 . 21 . 17 . 19 . 17 . 14 . . .'),dr:0},
s1:{bpm:136,root:57,ch:[0,0,-4,-2],bs:[0,0,12,0,0,12,7,5],ld:L('12 . 15 12 . 10 . 12 17 . 15 12 . 10 . . 15 . 17 15 . 12 . 10 7 . 10 12 . 7 . .'),dr:0},
s2:{bpm:128,root:50,ch:[0,0,-2,-4],bs:[0,null,0,12,0,null,7,10],ld:L('12 . 10 . 7 . 10 12 15 . 12 . 10 . . . 14 . 12 . 10 . 7 . 5 . 7 10 . 12 . .'),dr:0},
s3:{bpm:144,root:52,ch:[0,-2,-4,-5],bs:[0,0,12,0,7,0,12,0],ld:L('19 . 15 . 12 . 15 19 22 . 19 . 15 . . . 17 . 14 . 17 . 21 . 19 . 15 12 . 15 . .'),dr:1},
boss:{bpm:162,root:48,ch:[0,0,-2,-4],bs:[0,0,12,0,0,12,0,10],ld:L('15 14 12 . 15 14 12 10 12 . 10 . 7 . 10 . 15 14 12 . 15 17 19 . 17 . 15 . 14 . 12 .'),dr:1},
clear:{bpm:120,root:60,ch:[0,5,7,0],bs:[0,null,7,null,0,null,7,null],ld:L('12 . 16 . 19 . 24 . 23 . 19 . 16 . . . 17 . 21 . 24 . 28 . . . . . . . . .'),dr:0}
};
function init(){
if(ac)return;
const C=window.AudioContext||window.webkitAudioContext;
if(!C)return;
ac=new C();
mg=ac.createGain();mg.gain.value=mute?0:.5;mg.connect(ac.destination);mgM=ac.createGain();mgS=ac.createGain();mgM.connect(mg);mgS.connect(mg);mgM.gain.value=vm;mgS.gain.value=vs;
nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
tm=setInterval(sched,30);
if(want)music(want);
}
function resume(){if(ac&&ac.state==='suspended')ac.resume()}
function tone(f,d,type,v,to,t0){
if(!ac)return;
const t=t0||ac.currentTime;
const o=ac.createOscillator(),gn=ac.createGain();
o.type=type;o.frequency.setValueAtTime(f,t);
if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);
o.connect(gn);gn.connect(bus||mgS);o.start(t);o.stop(t+d+.03);
}
function noise(d,v,fq,t0){
if(!ac)return;
const t=t0||ac.currentTime;
const s=ac.createBufferSource(),gn=ac.createGain(),fl=ac.createBiquadFilter();
s.buffer=nb;fl.type='highpass';fl.frequency.value=fq||800;
gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);
s.connect(fl);fl.connect(gn);gn.connect(bus||mgS);s.start(t);s.stop(t+d+.03);
}
const now=()=>ac?ac.currentTime:0;
const S={
swing(){noise(.08,.14,2500)},
punch(){noise(.07,.3,1200);tone(180,.08,'square',.16,90)},
hit(){noise(.1,.45,600);tone(130,.12,'sawtooth',.2,55)},
heavy(){noise(.2,.6,300);tone(95,.22,'sawtooth',.32,35)},
jump(){tone(260,.12,'square',.1,520)},
land(){noise(.06,.18,300)},
grab(){tone(200,.07,'square',.14,320)},
throw(){tone(520,.16,'sawtooth',.13,150);noise(.1,.18,1500)},
special(){tone(300,.4,'sawtooth',.18,900);noise(.3,.25,800)},
pick(){const t=now();tone(660,.08,'square',.13,0,t);tone(990,.12,'square',.13,0,t+.07)},
eat(){const t=now();[523,659,784,1047].forEach((f,i)=>tone(f,.1,'square',.12,0,t+i*.07))},
brk(){noise(.25,.5,400);tone(110,.2,'square',.2,50)},
die(){tone(400,.5,'sawtooth',.2,60);noise(.3,.3,500)},
boss(){tone(90,.9,'sawtooth',.3,40);noise(.6,.3,200)},
go(){const t=now();tone(880,.1,'square',.12,0,t);tone(1175,.16,'square',.12,0,t+.1)},
sel(){tone(700,.05,'square',.1)},
ok(){const t=now();tone(500,.08,'square',.12,0,t);tone(800,.12,'square',.12,0,t+.07)},
deny(){tone(120,.1,'square',.15)},
boing(){tone(180,.3,'sine',.25,640);const t=now();tone(640,.15,'sine',.2,0,t+.28)},
sad(){const t=now();[330,311,294,262].forEach((f,i)=>tone(f,.38,'sawtooth',.14,f*.96,t+i*.34))},
tada(){const t=now();[392,523,659,784].forEach((f,i)=>tone(f,.16,'square',.12,0,t+i*.09));tone(1047,.5,'square',.12,0,t+.4)},
pop(){tone(900,.05,'square',.1,1400)}
};
function play(i,t){bus=mgM;try{play0(i,t)}finally{bus=null}}
function play0(i,t){
const T=tr,bar=(i>>3)&3,c=T.ch[bar],b=T.bs[i&7];
if(b!==null)tone(fr(T.root-12+c+b),.2,'triangle',.3,0,t);
const l=T.ld[i];
if(l!=='.')tone(fr(T.root+(+l)),.17,'square',.06,0,t);
if(i%4===0||(T.dr&&i%4===2))tone(150,.12,'sine',.45,40,t);
if(i%8===4)noise(.1,.22,1500,t);
if(i%2===1)noise(.03,.07,6000,t);
}
function sched(){
if(!ac||!tr)return;
while(nxt<ac.currentTime+.15){
play(step,nxt);
nxt+=60/tr.bpm/2;
step=(step+1)%32;
}
}
function music(n){
want=n;
if(!ac)return;
tr=n?TR[n]:null;step=0;nxt=ac.currentTime+.1;
}
return Object.assign({init,resume,music,vol(m,x){vm=m;vs=x;if(mgM){mgM.gain.value=m;mgS.gain.value=x}},toggle(){mute=!mute;if(mg)mg.gain.value=mute?0:.5;return mute}},S);
})();
const mkIn=()=>({l:0,r:0,u:0,d:0,a:0,j:0,gr:0,sp:0,pl:0,pr:0,pu:0,pd:0,pa:0,pj:0,pgr:0,psp:0,bl:0,br:0,bu:0,bd:0,ba:0,bj:0,bgr:0,bsp:0});
const IN=[mkIn(),mkIn()];
let scene='title',mode=1,menuSel=0,tick=0,paused=false,freeze=0,shake=0,cam=0,camLimit=0,si=0,STG=null,BG=null,lastE=null,lastET=0,banner=null,clearWait=0,bossDead=0,goT=0,conT=0,tcam=0,selT=0,startT=0,overT=0;
let PL=[],EN=[],IT=[],PR=[],BL=[],FX=[],HZ=[],FL=[];
let tmr=0,fallT=200;
let diff=1,hi=0;
const CFG=Object.assign({},CFGD);
try{Object.assign(CFG,JSON.parse(localStorage.getItem('sb_cfg')||'{}'))}catch(e){}
let LOOP=0,PT=0,RK='C',curSlot=-1,NEWG=0,stF=0,rotShown=0;
try{hi=+localStorage.getItem('sb_hi')||0}catch(e){}
const mkMelee=(pose,total,hits,extra)=>Object.assign({melee:1,pose,total,hits,want:26,maxx:34,yd:9},extra||{});
const AT={
punch:mkMelee('punch',36,[{t:16,reach:26,dmg:6,kd:0}],{maxx:30,want:22}),
slash:mkMelee('weapon',28,[{t:12,reach:30,dmg:8,kd:0}],{maxx:34,want:26}),
smash:mkMelee('smash',64,[{t:30,reach:34,dmg:14,kd:1}],{maxx:38,want:28,yd:10}),
hook:mkMelee('smash',58,[{t:26,reach:42,dmg:15,kd:1}],{maxx:46,want:32,yd:11}),
combo3:mkMelee('weapon',74,[{t:12,reach:34,dmg:8,kd:0,step:6},{t:28,reach:34,dmg:8,kd:0,step:6},{t:44,reach:40,dmg:12,kd:1,step:8}],{maxx:40,want:30}),
kcombo:mkMelee('punch',76,[{t:12,reach:34,dmg:8,kd:0,step:4},{t:28,reach:34,dmg:8,kd:0,step:4},{t:44,reach:40,dmg:13,kd:1,step:6}],{maxx:40,want:30}),
leap:{minx:50,maxx:140,want:90,yd:12,run(e,d,t){
if(t<12){e.pose='crouch';e.ext=-1;return}
if(t===12){e.vz=3.7;e.vx=e.dir*3.1;e.air=1;e.hl.length=0;SND.jump()}
if(e.air){
e.pose='jkick';e.ext=1;e.x+=e.vx;e.z+=e.vz;e.vz-=GRAV;
mHit(e,22,6,14,26,Math.round(9*STG.dm),0);
if(e.z<=0&&e.vz<0){e.z=0;e.vz=0;e.vx=0;e.air=0;e.lt=t;dustFx(e.x,e.y,4);SND.land()}
}else{e.pose='idle';e.ext=0;if(t-e.lt>=18)endAtk(e,d)}
}},
charge:{minx:90,maxx:250,want:150,yd:11,run(e,d,t){
e.pose='charge';
if(t<20){e.ext=-1;return}
e.ext=1;
e.x+=e.dir*(e.type==='king'?3.9:3.4);
mHit(e,24,8,14,28,Math.round(15*STG.dm),1);
if(t>=58||e.x<cam+8||e.x>cam+W-8){e.state='dizzy';e.dz=e.boss?44:30;e.st=0;e.cd=20;e.atk=null;e.next=null}
}},
dash:{minx:70,maxx:240,want:130,yd:10,run(e,d,t){
if(t<14){e.pose='weapon';e.ext=-1;return}
if(t<30){e.pose='dashE';e.ext=1;e.x+=e.dir*5.8;mHit(e,26,6,14,28,Math.round(12*STG.dm),1);return}
e.pose='weapon';e.ext=0;
if(t>=44)endAtk(e,d);
}},
stomp:{minx:0,maxx:150,want:70,yd:60,run(e,d,t){
if(t<18){e.pose='crouch';e.ext=-1;return}
if(t===18){e.vz=5.8;e.z=1;e.air=1;const tg=e.tgt;e.vx=tg?cl((tg.x-e.x)/34,-2.4,2.4):0;SND.jump()}
if(e.air){
e.pose='slamUp';e.x+=e.vx;e.z+=e.vz;e.vz-=GRAV;
if(e.z<=0&&e.vz<0){e.z=0;e.vz=0;e.vx=0;e.air=0;e.lt=t;shockE(e)}
}else{e.pose='slamDown';if(t-e.lt>=26)endAtk(e,d)}
}},
throw:{minx:60,maxx:190,want:110,yd:10,run(e,d,t){
e.pose='throwE';
if(t<16){e.ext=-1;return}
if(t===16){BL.push({k:'bl',o:'e',x:e.x+e.dir*10,y:e.y,z:26,vx:e.dir*3.2,dmg:Math.round(7*STG.dm),t:0,kind:'bottle'});SND.throw()}
e.ext=1;
if(t>=36)endAtk(e,d);
}}
};
const s4=(a,x,y)=>{a[0]=x;a[1]=y};
for(const k in ART.c){const a=ART.c[k];AI[k]={img:pic(a.src),mask:a.mask?pic(a.mask):null}}
const PIMG=pic(ART.p.src),BI={};
for(const k in ART.b)BI[k]=pic(ART.b[k]);
for(let i=0;i<8;i++)FSPEC['walk'+i]=['walk',i*Math.PI/1.2,0];
for(const n of[1,2,3]){FSPEC['punch'+n+'a']=['punch',0,.5,n];FSPEC['punch'+n+'b']=['punch',0,1,n]}
for(let i=0;i<4;i++)FSPEC['charge'+i]=['charge',i*Math.PI,0];
for(const p of['jump','jkick','hurt','held','grab','knee','throw','getup','spin','dash','dashE','slamUp','slamDown','crouch','down'])FSPEC[p]=[p,0,0];
for(const k in FSPEC){const v=FSPEC[k];QF[k]={pose:v[0],anim:v[1],ext:v[2],pn:v[3]||1}}
const md=(a,n)=>((a%n)+n)%n;
const WHT=mkc(8,8),WG=WHT.getContext('2d');
const pick=a=>a[Math.floor(Math.random()*a.length)];
let KL=0,FIRSTG=0,IDLE=0,SPB=null;
let CALL=null,ZM=0,FLASH=0,sayCD=0,evT=1200,AMB=null;
const inBox=(a,t,reach,back,yd,zr)=>{const dx=(t.x-a.x)*a.dir;return dx>-back&&dx<reach&&Math.abs(t.y-a.y)<yd&&Math.abs(t.z-a.z)<zr};
const hittable=e=>e.inv<=0&&(e.state==='walk'||e.state==='atk'||e.state==='hurt'||e.state==='dizzy');
const alive=p=>!p.out&&p.state!=='dead';
const pwr=p=>p.c.pow*(1+p.upPow)*(p.aw>0?1.5:1);
const spdOf=p=>p.c.spd*(1+p.upSpd)*(p.aw>0?1.2:1);
const atkN=()=>{let n=0;for(const e of EN)if(e.state==='atk'&&!e.boss)n++;return n};
const UPG=[{n:'공격력 +12%',f:p=>{p.upPow+=.12}},{n:'최대체력 +20',f:p=>{p.maxhp+=20;p.hp+=20}},{n:'이동속도 +8%',f:p=>{p.upSpd+=.08}},{n:'게이지 획득 +30%',f:p=>{p.upSp+=.3}},{n:'무기 내구도 +50%',f:p=>{p.upDur+=.5}},{n:'체력 회복 +60',f:p=>{p.hp=Math.min(p.maxhp,p.hp+60)}}];
let VG=null;
let LGT=null;
let LV=null;
const OX=()=>(W-384)/2;
window.addEventListener('resize',layout);
window.addEventListener('orientationchange',()=>setTimeout(layout,120));
layout();
if('ontouchstart' in window||(navigator.maxTouchPoints||0)>0)document.body.classList.add('touch');
window.addEventListener('touchstart',()=>document.body.classList.add('touch'),{passive:true});
document.addEventListener('touchmove',e=>{if(e.target.closest&&e.target.closest('.pn'))return;e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('keydown',e=>{if(ovOpen)return;
SND.init();SND.resume();
if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Slash','Quote'].indexOf(e.code)>=0)e.preventDefault();
if(e.repeat)return;
KEYS[e.code]=1;KT[e.code]=1;
if(e.code==='Enter'&&scene!=='play')IN[0].ba=7;
if(e.code==='KeyM')SND.toggle();
if((e.code==='KeyP'||e.code==='Escape')&&scene==='play')togglePause();
});
window.addEventListener('keyup',e=>{KEYS[e.code]=0});
window.addEventListener('blur',()=>{for(const k in KEYS)KEYS[k]=0});
let lastSc='',ovOpen=false,ovName='',ovArg=null,ovStack=[];
const OV=document.getElementById('ov');
const sk=i=>'sb_slot'+i;
const SCR={
title(){return '<div class="pn"><button class="nav mb pr" data-a="slots">▶ 자리 잡으러 가기</button><button class="nav mb vsb" data-a="versus">⚔ 온라인 대전</button><button class="nav mb" data-a="go" data-v="settings">⚙ 설정</button><button class="nav mb" data-a="go" data-v="help">？ 조작법</button>'+(DPRotate.can?'<button class="nav mb" data-a="rotate">🔄 화면 회전</button>':'')+'<div class="ft">HI '+String(hi).padStart(7,'0')+'</div></div>'},
slots(){let h='<div class="pn"><h2>세이브 슬롯 선택</h2>';for(let i=0;i<3;i++){const d=loadSlot(i);h+='<button class="nav sl'+(d?'':' em')+'" data-a="slot" data-v="'+i+'"><b>SLOT '+(i+1)+'</b>'+(d?slotInfo(d):'<small>비어 있음 — 새 게임 시작</small>')+'</button>'}return h+'<button class="nav mb" data-a="back">← 뒤로</button></div>'},
slotmenu(i){const d=loadSlot(i);let h='<div class="pn"><h2>SLOT '+(i+1)+'</h2><div class="sl em">'+slotInfo(d)+'</div><button class="nav mb pr" data-a="cont" data-v="'+i+'" data-s="'+d.si+'">▶ 이어하기 (STAGE '+(d.si+1)+')</button>';
if(d.un>0){h+='<h3>스테이지 선택</h3><div class="stg">';for(let k=0;k<=Math.min(2,d.un);k++)h+='<button class="nav sm" data-a="cont" data-v="'+i+'" data-s="'+k+'">STAGE '+(k+1)+(d.rank&&d.rank[k]?' ['+d.rank[k]+']':'')+'</button>';h+='</div>'}
return h+'<button class="nav mb" data-a="newg" data-v="'+i+'">새로 시작 (덮어쓰기)</button><button class="nav mb dg" data-a="del" data-v="'+i+'">슬롯 삭제</button><button class="nav mb" data-a="back">← 뒤로</button></div>'},
del(i){return '<div class="pn"><h2>SLOT '+(i+1)+' 삭제</h2><p class="help">저장된 진행 상황이 사라집니다. 정말 삭제할까요?</p><button class="nav mb dg" data-a="delok" data-v="'+i+'">삭제</button><button class="nav mb" data-a="back">취소</button></div>'},
newgame(i){return '<div class="pn"><h2>새 게임 · SLOT '+(i+1)+'</h2><div class="row"><label for="ng1">플레이 인원</label><select class="nav" id="ng1"><option value="1">1P</option><option value="2">2P 협동 (키보드)</option></select></div><div class="row"><label for="ng2">난이도</label><select class="nav" id="ng2">'+DIFFS.map((d,k)=>'<option value="'+k+'"'+(k===1?' selected':'')+'>'+d.n+'</option>').join('')+'</select></div><div style="height:10px"></div><button class="nav mb pr" data-a="newok" data-v="'+i+'">캐릭터 선택 ▶</button><button class="nav mb" data-a="back">← 뒤로</button></div>'},
settings(){
const sel=(k,arr)=>'<select class="nav" data-c="'+k+'">'+arr.map((t,v)=>'<option value="'+v+'"'+(CFG[k]===v?' selected':'')+'>'+t+'</option>').join('')+'</select>';
const rng=(k,mn,mx,st)=>'<input class="nav" type="range" data-c="'+k+'" min="'+mn+'" max="'+mx+'" step="'+st+'" value="'+Math.round(CFG[k]*100)+'"><span class="v" id="v_'+k+'">'+Math.round(CFG[k]*100)+'</span>';
const tg=k=>sel(k,['끔','켬']);
return '<div class="pn"><h2>설정</h2><h3>사운드</h3><div class="row"><label>배경음</label>'+rng('bgm',0,100,5)+'</div><div class="row"><label>효과음</label>'+rng('sfx',0,100,5)+'</div>'+
'<h3>화면</h3><div class="row"><label>화질 (해상도)</label>'+sel('q',['자동 (최대 5배)','최고 (6배)','중간 (3배)','낮음 (2배)'])+'</div><div class="row"><label>글자 크기</label><select class="nav" data-c="ts" data-f="1"><option value="0.9"'+(CFG.ts===.9?' selected':'')+'>작게</option><option value="1"'+(CFG.ts===1?' selected':'')+'>보통</option><option value="1.2"'+(CFG.ts===1.2?' selected':'')+'>크게</option></select></div><div class="row"><label>화면 흔들림</label><select class="nav" data-c="shk" data-f="1"><option value="0"'+(CFG.shk===0?' selected':'')+'>끔</option><option value="0.5"'+(CFG.shk===.5?' selected':'')+'>약하게</option><option value="1"'+(CFG.shk===1?' selected':'')+'>보통</option></select></div><div class="row"><label>데미지 숫자</label>'+tg('dmg')+'</div><div class="row"><label>진동 (모바일)</label>'+tg('vib')+'</div><div class="row"><label>초보 힌트</label>'+tg('hint')+'</div><div class="row"><label>녹화 모드 (UI 숨김)</label>'+tg('rec')+'</div><div class="row"><label>전체화면</label><button class="nav sm" style="width:auto;margin:0" data-a="fs">전환</button></div>'+
''+(DPRotate.can?'<button class="nav mb" data-a="rotate">🔄 화면 회전</button>':'')+'<h3>터치 조작</h3><div class="row"><label>조이스틱·버튼</label>'+sel('pad',['자동','항상 표시','숨김'])+'</div><div class="row"><label>크기</label>'+rng('ps',60,150,5)+'</div><div class="row"><label>투명도</label>'+rng('po',20,100,5)+'</div><div class="row"><label>왼손 모드</label>'+tg('lefty')+'</div>'+
'<div style="height:12px"></div><button class="nav mb" data-a="back">← 닫기</button></div>'},
help(){const k=t=>'<span class="kb">'+t+'</span>';return '<div class="pn"><h2>조작법</h2><h3>키보드 (PC)</h3><div class="gd"><div><i>🕹</i><span>이동<small>P1 '+k('WASD')+' · P2 '+k('방향키')+'</small></span></div><div><i>👊</i><span>공격<small>'+k('F')+' · '+k(',')+'</small></span></div><div><i>🦘</i><span>점프<small>'+k('G')+' · '+k('.')+'</small></span></div><div><i>✋</i><span>잡기<small>'+k('H')+' · '+k('/')+'</small></span></div><div><i>⚡</i><span>필살<small>'+k('T')+' · '+k('Shift')+'</small></span></div><div><i>⏸</i><span>일시정지<small>'+k('P')+' '+k('ESC')+'</small></span></div></div><h3>모바일</h3><div class="gd"><div><i>🕹</i><span>왼쪽 조이스틱<small>이동 · 두 번 밀면 질주</small></span></div><div><i>🌀</i><span>구르기 버튼<small>무적 회피</small></span></div></div><h3>팁</h3><div class="gd"><div><i>🏃</i><span>질주<small>방향 더블탭</small></span></div><div><i>🔥</i><span>각성<small>게이지 100%에서 필살</small></span></div><div><i>🤼</i><span>배후투척<small>잡고 점프</small></span></div><div><i>🏅</i><span>랭크 S~C<small>시간·무피해·생존</small></span></div><div><i>🔁</i><span>N회차<small>엔딩 후 더 강한 적</small></span></div></div><div style="height:12px"></div><button class="nav mb" data-a="back">← 닫기</button></div>'},
pause(){return '<div class="pn"><h2>일시정지</h2><button class="nav mb pr" data-a="resume">▶ 계속하기</button><button class="nav mb" data-a="go" data-v="settings">⚙ 설정</button><button class="nav mb" data-a="go" data-v="help">？ 조작법</button><button class="nav mb" data-a="shot">📸 화면 저장</button><button class="nav mb dg" data-a="quit">저장하고 나가기</button></div>'}
};
