const cfgSwitch=(tab,label,k,hint)=>({tab,type:'toggle',label,hint,get:()=>!!CFG[k],set:v=>{CFG[k]=v?1:0}});
const cfgRange=(tab,label,k,min,max)=>({tab,type:'range',label,min,max,step:.05,get:()=>CFG[k],set:v=>{CFG[k]=v}});
const cfgChoice=(tab,label,k,options)=>({tab,type:'choice',label,options,get:()=>CFG[k],set:v=>{CFG[k]=v}});
DPQuality.seed(['auto','max','mid','low'][CFG.q]);
DPQuality.onChange(layout);
DPSettings.setup({
theme:{bg:'#eafff3',text:'#10291f',accent:'#ffb020',accentText:'#14251e',line:'#10291f',off:'#a9c4b7'},
onChange:applyCfg,
rows:[
cfgRange('sound','배경음','bgm',0,1),
cfgRange('sound','효과음','sfx',0,1),
cfgChoice('screen','글자 크기','ts',[[.9,'작게'],[1,'보통'],[1.2,'크게']]),
DPFX.row,
cfgChoice('screen','화면 흔들림','shk',[[0,'끔'],[.5,'약하게'],[1,'보통']]),
cfgSwitch('screen','데미지 숫자','dmg'),
cfgSwitch('screen','녹화 모드','rec','점수와 버튼 안내를 숨깁니다'),
cfgChoice('control','조이스틱과 버튼','pad',[[0,'자동'],[1,'항상 표시'],[2,'숨김']]),
cfgRange('control','버튼 크기','ps',.6,1.5),
cfgRange('control','버튼 진하기','po',.2,1),
cfgSwitch('control','왼손 모드','lefty'),
cfgSwitch('control','진동','vib'),
cfgSwitch('game','초보 힌트','hint')
]
});
