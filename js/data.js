const H=216,YMIN=150,YMAX=207,GRAV=.26,SPC=35;
const FONT='"Pretendard Variable",Pretendard,"Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo","NanumGothic",system-ui,sans-serif';
const KEYS={},KT={};
const MAPS=[
{l:'KeyA',r:'KeyD',u:'KeyW',d:'KeyS',a:'KeyF',j:'KeyG',gr:'KeyH',sp:'KeyT'},
{l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',d:'ArrowDown',a:'Comma',j:'Period',gr:'Slash',sp:'ShiftRight'},
{l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',d:'ArrowDown',a:'KeyZ',j:'KeyX',gr:'KeyC',sp:'KeyV'}
];
const T={l:0,r:0,u:0,d:0,a:0,j:0,gr:0,sp:0};
const KS=['l','r','u','d','a','j','gr','sp'];
const WS={idx:0,q:[],t:0,locked:false};
const SEL=[{c:0,ok:0},{c:1,ok:0}];
const DIFFS=[{n:'EASY',dm:.7,hm:.8,lives:5},{n:'NORMAL',dm:1,hm:1,lives:3},{n:'HARD',dm:1.3,hm:1.3,lives:2}];
const CFGD={bgm:.7,sfx:1,shk:1,dmg:1,q:0,ts:1,pad:0,ps:1,po:1,lefty:0,vib:1,hint:1,tutd:0,rec:0};
const WEAP={
knife:{n:'접은 신문',reach:30,dmg:13,uses:14,hit:4,total:15,kd:0,len:11,th:3,col:'#7ad86a'},
pipe:{n:'슬리퍼',reach:36,dmg:12,uses:11,hit:7,total:23,kd:1,len:17,th:4,col:'#ff9ac0'},
bat:{n:'손잡이 봉',reach:38,dmg:17,uses:8,hit:9,total:28,kd:1,len:18,th:4,col:'#b8803c'},
katana:{n:'장우산',reach:40,dmg:18,uses:8,hit:7,total:24,kd:1,len:24,th:3,col:'#70dab3'}
};
const FOOD={apple:15,burger:35,chicken:70};
const BONUS={cash:500,gold:2000};
const ITEMS=['apple','apple','apple','burger','burger','chicken','knife','knife','pipe','pipe','bat','bat','cash','katana'];
const CHARS=[
{name:'김대리',desc:'균형형·게이지↑',sp:'spin',spn:'회전 엉덩이 착석',hp:120,spd:1.15,pow:1,look:{id:'kim',skin:'#f1b488',shirt:'#2f6fe0',shirt2:'#e8f0ed',pants:'#2d6752',shoe:'#e8e8e8',hair:'#3a2418',style:'spike',s:1,w:1}},
{name:'오주임',desc:'스피드형·질주↑',sp:'dash',spn:'환승 돌진',hp:98,spd:1.5,pow:.85,look:{id:'oh',skin:'#f3c29b',shirt:'#e0407a',shirt2:'#40c0a0',pants:'#2c483e',shoe:'#ffd23f',hair:'#c02050',style:'pony',s:.96,w:.95}},
{name:'박부장',desc:'파워형·투척↑',sp:'slam',spn:'가방 던져 자리 맡기',hp:150,spd:.88,pow:1.35,look:{id:'park',skin:'#d89a6a',shirt:'#3a8a4a',shirt2:'#c08030',pants:'#5a4a3a',shoe:'#2a2a2a',hair:'#1a1a1a',style:'bald',s:1.1,w:1.2}}
];
const ET={
thug:{n:'쩍벌 승객',hp:34,spd:.8,sc:100,rng:26,atk:['punch'],sh:['#8a8a96','#4a8a6a','#a06aa0'],look:{id:'thug',skin:'#e0a070',pants:'#3b5149',shoe:'#1a221f',hair:'#5a3a1a',style:'cap',cap:'#a03030',s:1,w:1}},
knife:{n:'신문 펼친 승객',hp:26,spd:1.1,sc:150,rng:30,atk:['slash'],wp:'knife',sh:['#c04040','#c07030','#46ba8f'],look:{id:'knife',skin:'#e8b080',pants:'#2a2a2a',shoe:'#111',hair:'#d0c030',style:'mohawk',s:.98,w:.95}},
heavy:{n:'봉 턱걸이 승객',hp:95,spd:.55,sc:300,rng:32,atk:['smash'],armor:1,sh:['#7a5a3a','#5a6a8a','#8a3a3a'],look:{id:'heavy',skin:'#d89870',pants:'#4a3a2a',shoe:'#222',hair:'#222',style:'bald',s:1.2,w:1.45}},
ninja:{n:'큰 짐 승객',hp:28,spd:1.35,sc:200,rng:60,atk:['leap','punch'],sh:['#2b463d','#2a463c','#202825'],look:{id:'ninja',skin:'#e0b090',pants:'#1d372d',shoe:'#111',hair:'#111',style:'mask',mask:'#263f36',s:.98,w:.95}},
thrower:{n:'음료 든 승객',hp:24,spd:.85,sc:150,rng:110,atk:['throw'],sh:['#3a8a8a','#8a8a3a','#8a4a8a'],look:{id:'thrower',skin:'#e8b890',pants:'#3a4a3a',shoe:'#222',hair:'#222',style:'band',band:'#e8e8e8',s:1,w:1}},
brute:{n:'다리 꼰 아저씨',hp:340,spd:.85,sc:2000,rng:40,boss:1,cdb:55,atk:['hook','charge','stomp','hook'],look:{id:'brute',skin:'#c88860',shirt:'#8a2a2a',pants:'#2b3934',shoe:'#111',hair:'#222',style:'bald',s:1.38,w:1.4,arm:'#c88860'}},
blade:{n:'가방으로 자리 맡은 분',hp:280,spd:1.5,sc:3000,rng:42,boss:1,cdb:42,wp:'katana',atk:['dash','combo3','dash','leap','combo3'],look:{id:'blade',skin:'#eec8a0',shirt:'#e8f0ed',pants:'#212f2a',shoe:'#111',hair:'#c2ded4',style:'long',s:1.05,w:1}},
king:{n:'빈자리의 주인',hp:560,spd:1.1,sc:6000,rng:40,boss:1,cdb:46,atk:['kcombo','charge','stomp','kcombo'],look:{id:'king',skin:'#d8a078',shirt:'#2f8566',pants:'#1a221f',shoe:'#e0b030',hair:'#e0b030',style:'crown',s:1.3,w:1.3}}
};
const STAGES=[
{name:'STAGE 1',sub:'환승역 통로',cam:1250,bgm:'s1',hpm:1,dm:1,boss:'brute',
sky:['#1c4838','#2c5848','#8a3a5a','#c85a50','#f08a50','#ffb868'],
waves:[{at:40,l:['thug','thug']},{at:380,l:['thug','knife','thug']},{at:700,l:['knife','thrower','thug','thug']},{at:1000,l:['thug','knife','knife','thrower']},{at:1250,l:['brute'],boss:1}],
props:[250,540,860,1120],crates:[420,980],cars:[700]},
{name:'STAGE 2',sub:'2호선 객차',cam:1500,bgm:'s2',hpm:1.2,dm:1.15,boss:'blade',
sky:['#14284a','#1f3a62','#2f5a82','#4a80a0','#78a8b8','#b0cfd0'],
waves:[{at:40,l:['knife','knife','ninja']},{at:380,l:['heavy','thug','thug']},{at:720,l:['ninja','ninja','thrower','knife']},{at:1050,l:['heavy','knife','thrower','ninja']},{at:1300,l:['heavy','heavy','thug']},{at:1500,l:['blade'],boss:1}],
props:[240,520,840,1180,1400],crates:[330,700,1000,1300],cars:[1130],fall:1},
{name:'STAGE 3',sub:'맨 끝 칸 빈자리',cam:1700,bgm:'s3',hpm:1.4,dm:1.3,boss:'king',
sky:['#060e0b','#0b1d16','#14382b','#1f4d3c','#2d634f','#32745c'],
waves:[{at:40,l:['ninja','thug','knife','thrower']},{at:380,l:['heavy','ninja','ninja']},{at:740,l:['thrower','thrower','heavy','knife']},{at:1060,l:['heavy','heavy','ninja','knife','thrower']},{at:1380,l:['ninja','ninja','ninja','heavy']},{at:1700,l:['king'],boss:1}],
props:[300,640,980,1300,1560],crates:[480,820,1180,1450],cars:[1000],haz:[560,930,1230,1560]}
];
const PQ={hf:[0,0],hb:[0,0],ff:[0,0],fb:[0,0],lean:0,cr:0,hd:0,wa:-78};
const AI={},AT2={},PICS=[];
const FSPEC={idle0:['idle',0,0],idle1:['idle',17,0],punch_w:['punch',0,-1],weapon_w:['weapon',0,-1],weapona:['weapon',0,.35],weaponb:['weapon',0,1],smash_w:['smash',0,-1],smasha:['smash',0,.35],smashb:['smash',0,1],throwE_w:['throwE',0,-1],throwEb:['throwE',0,1],kickEa:['kickE',0,0],kickEb:['kickE',0,1],win0:['win',0,0],win1:['win',8,0]};
const QF={};
const HITL=['먼저 봤어요','여기 자리 있어요','일행 있어요','가방 자리예요','다음 역에 내려요','밀지 마세요','저도 서서 왔어요','발 밟으셨어요','노약자석 저쪽이에요','다리가 아파요'];
const TNT=['제 자리입니다','어깨 조심하세요','두 정거장만 더','손잡이 잡으세요','문이 닫힙니다','급정거!','비켜 주세요','뒤로 가 주세요'];
const IDLT=['빈자리가 보입니다','다른 승객이 다가옵니다','열차가 곧 출발합니다','서 계신 지 42분째입니다'];
const OVT=['빈자리에 다른 분이 앉았습니다','내릴 역을 지나쳤습니다','종점까지 서서 갑니다','앉은 분이 종점까지 가신다고 합니다','다음 열차는 14분 뒤입니다'];
const DIEL=['다음 역에 내릴게요','서서 갈게요','여기 앉으세요','환승하러 갑니다','버스 탈게요','택시 부를게요','문 옆에 설게요','저 이번에 내려요'];
const ONO=['퍽!','빡!','딱!','짝!','헉!','탁!'],ONOB=['쾅!','퍼엉!','와장창!','쿵!','철썩!'];
const COMBOL={5:['빈자리가 가까워집니다','#fff'],10:['엉덩이가 먼저 도착했습니다','#ffe14a'],15:['다리가 아직 버팁니다','#7aff9a'],20:['옆 칸 승객이 구경 중입니다','#ff8ad8'],30:['환승역까지 세 정거장','#ff6a6a'],40:['신문이 접혔습니다','#8ae8ff'],50:['무릎이 자리를 기억합니다','#ffd23f']};
const WCL=['다음 역에서 더 탑니다','문이 열렸다 닫혔습니다','빈자리는 아직 비어 있습니다','체력을 조금 회복했습니다','환승 승객이 몰려옵니다'];
const DR=[];
const CF=['#ffd23f','#ff4a4a','#4ae0ff','#6aff8a','#ff8ad8','#fff'];
