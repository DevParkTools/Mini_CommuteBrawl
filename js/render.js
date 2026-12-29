function tx(s,x,y,c,sz,al){
sz=sz*TS;
g.font='800 '+sz+'px '+FONT;
g.textAlign=al||'left';g.textBaseline='top';
g.lineJoin='round';g.lineWidth=Math.max(1.4,sz*.24);g.strokeStyle='#000';
g.strokeText(s,q(x),q(y));
g.fillStyle=c;g.fillText(s,q(x),q(y));
}
function bgR(c,x,y,w,h,col){c.fillStyle=col;const x0=q(x),y0=q(y);c.fillRect(x0,y0,q(x+w)-x0,q(y+h)-y0)}
function sky(c,w,cols,hh){const gr=c.createLinearGradient(0,0,0,hh);cols.forEach((col,i)=>gr.addColorStop(i/(cols.length-1),col));c.fillStyle=gr;c.fillRect(0,0,w,hh)}
function skyline(c,w,col,hmin,hmax,wmin,wmax,base,lit,rn){
let x=-4;
while(x<w){
const bw=ri2(rn,wmin,wmax),bh=ri2(rn,hmin,hmax);
bgR(c,x,base-bh,bw,bh,col);
if(lit)for(let wy=base-bh+4;wy<base-4;wy+=6)for(let wx=x+3;wx<x+bw-3;wx+=5)if(rn()<.28)bgR(c,wx,wy,2,3,lit);
x+=bw+(rn()<.3?ri2(rn,2,8):0);
}
}
function drawFig(f,sx,sy,look,fl){
const d=f.vd||f.dir,A=ART.c[look.id],key=fkey(f),r=A.f[key],k=look.s/A.s,R0=A.R;
let img=atlasOf(look),ix=r[0],iy=r[1];
if(fl){
if(WHT.width<r[2]||WHT.height<r[3]){WHT.width=Math.max(WHT.width,r[2]);WHT.height=Math.max(WHT.height,r[3])}
WG.globalCompositeOperation='source-over';WG.clearRect(0,0,WHT.width,WHT.height);WG.drawImage(img,ix,iy,r[2],r[3],0,0,r[2],r[3]);
WG.globalCompositeOperation='source-in';WG.fillStyle='#fff';WG.fillRect(0,0,r[2],r[3]);
img=WHT;ix=0;iy=0;
}
g.save();g.translate(q(sx),q(sy));g.scale(d*k,k);
g.drawImage(img,ix,iy,r[2],r[3],r[4]/R0,r[5]/R0,r[2]/R0,r[3]/R0);
g.restore();
if(f.pose==='down')return;
const wt=f.weapon?f.weapon.t:f.wp;
if(wt){
poseOf(QF[key]);
const s=look.s,hx=sx+d*PQ.hf[0]*look.w*s,hy=sy+PQ.hf[1]*s;
prop('w_'+wt,hx,hy,s,PQ.wa*Math.PI/180,d<0);
}
}
function fxSpark(x,y,z,big){FX.push({t:'spark',x,y,z,life:big?12:8,max:big?12:8,big})}
const roR=[new DPFX.Ribbon(16),new DPFX.Ribbon(16)],ROC=['#6ab8ff','#ff8ad0'];
function drawAmb(){
const n=scene==='title'?0:si;
if(!AMB||AMB.n!==n||!AMB.cl.length)ambInit(n);
const cx=scene==='title'?tcam:cam;
if(n===2){
for(const a of AMB.st){const v=Math.sin(tick*.08+a.p);if(v>0){g.globalAlpha=v*.9;R(a.x,a.y,1,1,'#fff')}}
g.globalAlpha=1;
}else{
if(DPFX.on){g.globalAlpha=.8;for(let i=0;i<AMB.cl.length;i++){const c=AMB.cl[i],w=c.w*1.7,P=W+240,x=(((c.x+tick*c.s-cx*.06)%P)+P)%P-w;g.drawImage(DPFX.cloud(i%3,n===0?'#ffe2cc':'#eef6fb',n===0?'#b08aa0':'#7f93a8'),x,c.y-w*.21,w,w*.42)}g.globalAlpha=1}
else{g.fillStyle=n===0?'rgba(255,196,160,.32)':'rgba(225,238,245,.28)';
for(const c of AMB.cl){
const P=W+120,x=(((c.x+tick*c.s-cx*.06)%P)+P)%P-60;
g.beginPath();g.ellipse(x,c.y,c.w*.5,c.w*.12,0,0,6.3);g.ellipse(x-c.w*.18,c.y-c.w*.07,c.w*.28,c.w*.1,0,0,6.3);g.ellipse(x+c.w*.2,c.y-c.w*.05,c.w*.24,c.w*.09,0,0,6.3);g.fill();
}}
for(const b of AMB.bd){
const P=W+60,x=(((b.x+tick*b.s)%P)+P)%P-30,y=b.y+Math.sin(tick*.04+b.p)*4,w=Math.sin(tick*.25+b.p)*2;
R(x-3,y+w,3,1,'#2a1a2a');R(x,y,1,1,'#2a1a2a');R(x+1,y+w,3,1,'#2a1a2a');
}
}
}
function drawCall(){
if(!CALL)return;
const p=1-CALL.t/CALL.max,pop=p<.12?.4+p/.12*.9:p<.22?1.3-(p-.12)/.1*.3:1,al=Math.min(1,CALL.t/12);
g.save();g.globalAlpha=al;g.translate(W/2,50);g.rotate(-.05);g.scale(pop,pop);
tx(CALL.tx,0,-12,CALL.col,22,'center');
if(CALL.sub)tx(CALL.sub,0,12,'#fff',9,'center');
g.restore();
}
function txtFx(x,y,z,s,c,sz){FX.push({t:'txt',x,y,z,s,c,sz:sz||8,life:40,max:40})}
function drawFx(){
for(const f of FX){
const sx=f.x-cam,sy=f.y-f.z,k=f.life/f.max;
if(f.t==='spark'){
const r=2+(1-k)*(f.big?12:8),sz=Math.max(1,Math.round(k*(f.big?5:3)));
for(let a=0;a<8;a++){const an=a*Math.PI/4;R(sx+Math.cos(an)*r-sz/2,sy+Math.sin(an)*r-sz/2,sz,sz,a%2?'#ffe14a':'#fff')}
if(k>.4)R(sx-sz-1,sy-sz-1,sz*2+2,sz*2+2,'#fff');
}else if(f.t==='ring'){
g.globalAlpha=k;
for(let a=0;a<24;a++){const an=a*Math.PI/12;R(sx+Math.cos(an)*f.r,sy+Math.sin(an)*f.r*.38,3,2,f.c)}
g.globalAlpha=1;
}else if(f.t==='dust'){
g.globalAlpha=k;R(sx,sy,3,3,'#d8d0c0');g.globalAlpha=1;
}else if(f.t==='deb'){
R(sx,sy,f.sz,f.sz,f.c);
}else if(f.t==='txt'){
tx(f.s,sx,sy,f.c,f.sz,'center');
}else if(f.t==='say'){
const p=1-k,pop=p<.12?p/.12:1,al=Math.min(1,f.life/14);
g.font='800 '+(7.5*TS)+'px '+FONT;
const w=g.measureText(f.s).width+6,h=10;
g.save();g.globalAlpha=al;g.translate(sx,sy);g.scale(pop,pop);
R(-w/2-1,-h-1,w+2,h+2,'#000');R(-w/2,-h,w,h,'#fff');R(-1,0,3,3,'#000');R(0,-1,1,3,'#fff');
g.textAlign='center';g.textBaseline='middle';g.fillStyle=f.c;g.fillText(f.s,0,-h/2+.5);
g.restore();
}else if(f.t==='burst'){
if(k>.6&&f.sz>=10)DPFX.flare(g,sx,sy,46,W/2,H/2,(k-.6)*1.7,'#ffe08a');
const p=1-k,sc=p<.18?.3+p/.18*1.0:1.3-(p-.18)*.35,al=Math.min(1,f.life/8),r=f.sz*1.3;
g.save();g.globalAlpha=al;g.translate(sx,sy);g.rotate(f.rot);g.scale(sc,sc);
g.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7,rr=i%2?r*.62:r;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();
g.fillStyle='#e03030';g.fill();g.lineWidth=1.4;g.strokeStyle='#000';g.stroke();
g.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7,rr=(i%2?r*.62:r)*.78;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fillStyle=f.c;g.fill();
tx(f.s,0,-f.sz*.5,'#c01818',f.sz*.9,'center');
g.restore();
}else if(f.t==='ghost'){
const al=Math.min(1,f.life/20),wb=Math.sin(tick*.15+f.p)*2.5;
g.globalAlpha=al*.9;
R(sx-4+wb,sy-9,8,9,'#fff');R(sx-3+wb,sy-11,6,2,'#fff');R(sx-4+wb,sy,2,2,'#fff');R(sx-1+wb,sy,2,2,'#fff');R(sx+2+wb,sy,2,2,'#fff');
R(sx-2+wb,sy-8,1,2,'#000');R(sx+1+wb,sy-8,1,2,'#000');R(sx-1+wb,sy-4,2,1,'#000');
g.globalAlpha=1;
}else if(f.t==='line'){
g.globalAlpha=k*.7;R(sx,sy,f.len,1,'#fff');g.globalAlpha=1;
}
}
}
function updCam(){
let sx=0,n=0;
for(const p of PL)if(alive(p)){sx+=p.x;n++}
if(n){const tg=sx/n-W*.42;if(tg>cam)cam+=(Math.min(tg,camLimit)-cam)*.2}
if(cam>camLimit)cam=camLimit;
}
function drawProp(b,sx,sy){
const j=b.shk>0?(b.shk%2?2:-2):0;
prop(b.t==='crate'?'crate':b.t==='car'?(b.hp<9?'car1':'car0'):'barrel',sx+j,sy+1);
}
function drawItem(it,sx,sy){
const bob=it.landed?Math.sin(it.t*.1)*1.5:0,y=sy-it.z-bob;
if(it.w){
propC('w_'+it.w,sx,y-5,1,-.12);
if(it.landed&&it.t%40<8)R(sx-1,y-14,3,3,'#fff');
return;
}
const n=it.f==='apple'||it.f==='burger'||it.f==='chicken'?it.f:it.u==='shield'||it.u==='star'?it.u:it.b===500?'cash':it.b?'gold':null;
if(n)prop(n,sx,y);
}
function drawBL(b,sx,sy){
const y=sy-b.z;
propC(b.kind==='bottle'?'bottle':'w_'+b.kind,sx,y,1,b.t*.35);
}
function drawFighter(f){
const sx=f.x-cam,sy=f.y-f.z;
if((f.aw>0||f.elite||f.star>0||f.shield>0)&&f.pose!=='down'){const q=f.look.s;g.globalAlpha=.2+.1*Math.sin(tick*.3);R(sx-14*q,sy-52*q,28*q,54*q,f.k==='p'?(f.star>0?['#ff5a5a','#ffe14a','#5aff8a','#5ac8ff'][(tick>>2)&3]:(f.shield>0&&!(f.aw>0)?'#60c0ff':'#ff8a20')):'#ffd23f');g.globalAlpha=1}
if(f.k==='p'){
if(f.out)return;
if(f.inv>0&&f.state!=='dead'&&Math.floor(f.inv/3)%2===0&&f.state!=='sp'&&f.inv<500)return;
if(f.state==='dead'&&f.st>30&&(f.st>>2)%2)return;
const rb=roR[f.pi===1?1:0];if(f.state==='roll'||f.state==='sp')rb.push(f.x,f.y-f.z-26*f.look.s,70);else rb.fade();
rb.draw(g,cam,0,34*f.look.s,f.aw>0?'#ff8a20':ROC[f.pi===1?1:0],.5);
drawFig(f,sx,sy,f.look,f.flash>0&&(f.flash&1));
}else{
if(f.state==='dead'&&(f.st>>2)%2)return;
drawFig(f,sx,sy,f.look,f.flash>0);
}
}
function drawWorld(){
const sk=Math.round(shake*CFG.shk*.4),ox=sk>0?ri(-sk,sk):0,oy=sk>0?ri(-sk,sk):0;
g.save();g.translate(Math.round(ox),Math.round(oy));
if(ZM>.006){g.translate(W/2,H/2);g.scale(1+ZM*.3,1+ZM*.3);g.translate(-W/2,-H/2)}
g.drawImage(BG.far,Math.floor(cam*BG.pf*BG.s),0,W*BG.s,150*BG.s,0,0,W,150);
drawAmb();
g.drawImage(BG.near,Math.floor(cam*BG.s),0,W*BG.s,H*BG.s,0,0,W,H);
for(const h of HZ){const hx=h.x-cam;if(hx<-60||hx>W+60)continue;
if(h.t>=150&&h.t<200){if((h.t>>2)&1){g.globalAlpha=.35;R(hx-h.w/2,YMIN-2,h.w,YMAX-YMIN+10,'#ffd23f');g.globalAlpha=1}}
else if(h.t>=200&&h.t<240){g.globalAlpha=.55;R(hx-h.w/2,YMIN-2,h.w,YMAX-YMIN+10,'#40e8ff');g.globalAlpha=1;for(let k=0;k<10;k++)R(hx-h.w/2+ri(0,h.w),YMIN+ri(0,YMAX-YMIN),2,ri(4,10),'#fff')}
R(hx-h.w/2,YMIN-2,h.w,1,'#e8c020');R(hx-h.w/2,YMAX+8,h.w,1,'#e8c020')}
for(const f of FL){const fx=f.x-cam;if(f.t<60){const k=f.t/60;g.globalAlpha=.25+.3*k;R(fx-6-k*8,f.y-1,12+k*16,4,'#000');g.globalAlpha=1;const yy=f.y-(60-f.t)*4-4;prop('crate',fx,yy)}}
DR.length=0;
for(const o of PR)DR.push(o);
for(const o of IT)DR.push(o);
for(const o of BL)DR.push(o);
for(const o of EN)DR.push(o);
for(const o of PL)if(!o.out)DR.push(o);
DR.sort((a,b)=>a.y-b.y);
for(const o of DR)if(!(o.state==='dead'&&o.k==='e'))shw(o,o.x-cam,o.y);
for(const o of DR){
switch(o.k){
case 'pr':drawProp(o,o.x-cam,o.y);break;
case 'it':drawItem(o,o.x-cam,o.y);break;
case 'bl':drawBL(o,o.x-cam,o.y);break;
default:drawFighter(o);
}
}
drawFx();
if(si===1){for(let i=0;i<46;i++){const rx=(i*53+tick*3)%W,ry=(i*37+tick*9)%H;R(rx,ry,1,5,'rgba(190,210,255,.5)')}}
if(goT&&!WS.locked&&!bossDead&&WS.idx<STG.waves.length&&scene==='play'){
if((tick>>4)%2){const ax=W-40+((tick>>3)%2)*3;R(ax,86,16,10,'#ffe14a');R(ax+16,80,6,22,'#ffe14a');R(ax+22,84,4,14,'#ffe14a');R(ax+26,88,2,6,'#ffe14a');tx('GO!',W-36,100,'#ffe14a',12)}
}
g.restore();
if(!VG){VG=mkc(W,H);const v=VG.getContext('2d'),r=v.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.0);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,10,6,.38)');v.fillStyle=r;v.fillRect(0,0,W,H)}
g.drawImage(VG,0,0,W,H);
if(CFG.shk>0)DPFX.rise(shake,7,10,lastE&&lastET>0?(lastE.x-cam)/W:.5,.62);
DPFX.radial(g,cv);
}
function drawSelect(){
const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a3e31');gr.addColorStop(1,'#0d1713');
g.fillStyle=gr;g.fillRect(0,0,W,H);
for(let k=-H;k<W;k+=18){g.fillStyle='rgba(255,255,255,.025)';g.beginPath();g.moveTo(k+(tick*.3)%18,H);g.lineTo(k+(tick*.3)%18+10,H);g.lineTo(k+(tick*.3)%18+H+10,0);g.lineTo(k+(tick*.3)%18+H,0);g.fill()}
stars(16,11,'#9ab8ff');
R(0,0,W,24,'rgba(0,0,0,.45)');R(0,24,W,2,'#ffd23f');
tx('함께 서 갈 승객을 고르세요',W/2,5,'#ffe14a',14,'center');
const fk={dir:1,pose:'idle',anim:tick,ext:0,z:0,pn:1};
for(let i=0;i<3;i++){
const c=CHARS[i],x=OX()+14+i*124,y=32;
let hot=0;
for(let k=0;k<mode;k++)if(SEL[k].c===i)hot|=k+1;
const col=hot===1?'#4a8aff':hot===2?'#ff5a5a':hot===3?'#71f8c6':'#3b564d';
const yy=hot?y-2+Math.sin(tick*.15)*1:y;
pn(x,yy,112,144,col,hot?'#28483c':'#1b2d26');
if(hot){g.globalAlpha=.22;R(x+2,yy+4,108,86,col);g.globalAlpha=1}
R(x+2,yy+92,108,50,'#131d19');
const look=Object.assign({},c.look,{s:c.look.s*1.5});
fk.anim=tick;fk.dir=hot?1:1;
R(x+30,yy+90,52,3,'rgba(0,0,0,.4)');
drawFig(fk,x+56,yy+90,look,false);
tx(c.name,x+56,yy+95,hot?'#fff':'#cddcd7',11,'center');
tx(c.desc,x+56,yy+108,'#abbab5',8,'center');
const st=[['HP',c.hp/150],['SPD',c.spd/1.5],['POW',c.pow/1.35]];
st.forEach((s,j)=>{tx(s[0],x+6,yy+118+j*8,'#cddcd7',7);bar(x+30,yy+119+j*8,72,4,s[1],j===0?'#4ae04a':j===1?'#4ac8ff':'#ff7a4a','#222')});
for(let k=0;k<mode;k++)if(SEL[k].c===i){
const ok=SEL[k].ok;
const bx=k?x+112-36:x+2,cc=k?'#ff5a5a':'#4a8aff';
R(bx,yy+2,34,11,'#000');R(bx+1,yy+3,32,9,ok?'#2a8a3a':cc);
tx((k?'P2':'P1')+(ok?' OK':''),bx+17,yy+3,'#fff',7,'center');
}
}
R(0,H-34,W,34,'rgba(0,0,0,.5)');
const sp=CHARS[SEL[0].c];
tx('필살기 · '+sp.spn+'  (게이지 '+SPC+'%)',W/2,H-31,'#ffe14a',8,'center');
tx('◀ ▶ 선택    ⚔ 공격 확인    ⤴ 점프 취소',W/2,H-19,'#cddcd7',8,'center');
if(startT>0){R(0,H/2-14,W,28,'rgba(0,0,0,.75)');R(0,H/2-14,W,2,'#ffd23f');R(0,H/2+12,W,2,'#ffd23f');tx('승차!',W/2,H/2-9,'#fff',16,'center')}
}
function drawHints(){
if(si!==0||LOOP>0||CFG.tutd||!CFG.hint||paused)return;
const t=stF/60,tc=document.body.classList.contains('touch');
const HS=[[0,7,'🕹',tc?'조이스틱으로 이동':'WASD로 이동'],[8,15,'👊',tc?'공격 버튼을 연속으로 누르세요':'F를 연속으로 누르세요'],[16,23,'🦘',tc?'점프 후 공격 = 점프킥':'G 점프 후 공격 = 점프킥'],[24,32,'✋',tc?'붙어서 잡기 → 던지기':'붙어서 H 잡기 → 던지기'],[33,41,'⚡',tc?'게이지가 차면 필살 버튼':'게이지가 차면 T 필살'],[42,50,'🌀',tc?'구르기로 회피':'↓+점프 구르기']];
for(const h of HS)if(t>=h[0]&&t<h[1]){
const a=Math.min(1,(t-h[0])*3,(h[1]-t)*3);
g.save();g.globalAlpha=a;
g.font='800 '+(9*TS)+'px '+FONT;
const w=g.measureText(h[3]).width+30*TS;
const x=W/2-w/2,y=H-34;
R(x-1,y-1,w+2,19,'#000');R(x,y,w,17,'rgba(31,58,49,.92)');R(x,y,w,1,'#ffd23f');
g.textBaseline='middle';g.textAlign='left';g.fillStyle='#fff';
g.font=(10*TS)+'px sans-serif';g.fillText(h[2],x+4,y+9);
g.font='800 '+(9*TS)+'px '+FONT;g.fillStyle='#fff';g.fillText(h[3],x+22*TS,y+9);
g.restore();break}
}
function drawLow(){
if(scene!=='play')return;
let lo=0;for(const p of PL)if(!p.out&&p.hp>0&&p.hp/p.maxhp<.25)lo=1;
if(!lo)return;
if(!LV){LV=g.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.05);LV.addColorStop(0,'rgba(255,0,0,0)');LV.addColorStop(1,'rgba(255,20,20,.55)')}
g.globalAlpha=.4+.12*Math.sin(tick*.05);g.fillStyle=LV;g.fillRect(0,0,W,H);g.globalAlpha=1;
}
function render(){
g.setTransform(S,0,0,S,0,0);
g.fillStyle='#000';g.fillRect(0,0,W,H);
if(scene==='title')drawTitle();
else if(scene==='select')drawSelect();
else{drawWorld();drawLow();if(!CFG.rec){drawHUD();drawHints()}drawCall();if(FLASH>0){g.globalAlpha=Math.min(.18,FLASH*.4);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalAlpha=1}}
if(scene!=='title'&&scene!=='select')drawOverlay();
else if(paused)drawOverlay();
}
function layout(){
const w=window.innerWidth,h=window.innerHeight;
let cw,ch,x,y,nW=384;
if(h>w){if(scene==='play')nW=300;cw=w;ch=Math.floor(w*H/nW);x=0;y=0}
else{nW=Math.max(384,Math.min(480,Math.round(H*w/h)));const k=Math.min(w/nW,h/H);cw=Math.floor(nW*k);ch=Math.floor(H*k);x=Math.floor((w-cw)/2);y=Math.floor((h-ch)/2)}
if(nW!==W){W=nW;VG=null;LV=null;if(BG&&W>BG.w)BG=buildBG(Math.max(0,Math.min(2,si)))}
const dpr=DPQuality.ratio,cap=6;
const ns=Math.max(1,Math.min(cap,cw*dpr/W)),nw=Math.round(W*ns),nh=Math.round(H*ns);
if(cv.width!==nw||cv.height!==nh){cv.width=nw;cv.height=nh;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'}
S=cv.width/W;
TS=Math.max(1,Math.min(1.12,560/cw))*CFG.ts;
cvw.style.width=cw+'px';cvw.style.height=ch+'px';cvw.style.left=x+'px';cvw.style.top=y+'px';
const b=document.body.classList;
b.toggle('padon',CFG.pad===1);b.toggle('padoff',CFG.pad===2);b.toggle('lefty',!!CFG.lefty);b.toggle('port',h>w);b.toggle('land',h<=w);
const pd=document.getElementById('pad');pd.style.setProperty('--ps',CFG.ps);pd.style.setProperty('--po',CFG.po);
}
