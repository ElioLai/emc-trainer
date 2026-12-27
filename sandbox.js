import {exercises,checkTargets} from './exercises.js'
import {sources} from './sources.js'
// Qualitative presets are made up to teach counterexamples. They are not device models.
const blue='#086bdb',aqua='#008b86',gold='#cd6f1a',gray='#7b94ae',ink='#214165',light='#e1edfd'
const path=(d,c=blue,w=2,f='none',style='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" '+style+'/>'
const line=(a,b,x,y,c=blue,w=2)=>path('M'+a+' '+b+'L'+x+' '+y,c,w)
const text=(x,y,str,c=ink,anchor='middle',size=14)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+anchor+'" font-size="'+size+'">'+str+'</text>'
const rect=(x,y,w,h,c=light,r=6,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'"/>'
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const arrow=(x,y,dir,c=blue)=>path('M'+x+' '+y+'l'+(-dir*9)+' -5v10z',c,1,c)
const trace=(fn,y,color,scale=38)=>path('M'+Array.from({length:241},(_,i)=>(20+i*1.625).toFixed(2)+' '+(y-scale*fn(i/240)).toFixed(2)).join('L'),color,2.3)
const grid=()=>rep(5,i=>line(20,20+i*30,410,20+i*30,'#dce9f7',1))+rep(14,i=>line(20+i*30,20,20+i*30,140,'#e8effa',1))
const chart=(base,now,y=90,k=40)=>grid()+trace(base,y,gray,k)+trace(now,y,blue,k)
const board=(x,y,label)=>rect(x,y,90,64,light,10,'#a7caf7')+text(x+45,y+38,label)
const pair=(y,c,d=1)=>line(86,y,344,y,c,3)+arrow(d===1?150:125,y,d,c)+arrow(d===1?320:290,y,d,c)
const collection=[]
function lab(name,ids,controls,fn,refs,ask){collection.push({name,ids:ids.split(' '),controls,fn,refs:refs.split(' '),ask})}
lab('磁环|Ferrite','core turns',
 [['模式|Mode','共模|Common','差模|Differential'],['磁芯|Core','偏低段|Lower band','偏高段|Upper band'],['穿绕|Passes','无磁芯|None','单次|One','多次|Multiple']],
 ([d,z,n],t)=>{
  const data=[[[80,80],[42,62],[25,78]],[[80,80],[61,32],[39,58]]]
  const [low,high]=d?[80,80]:data[z][n]
  const svg=board(5,39,t('接口|Port'))+board(335,39,t('负载|Load'))+
   (n?rect(175,23,80,99,ink,14)+rect(186,43,58,59,'white',8):'')+
   pair(60,blue)+pair(85,d?gold:blue,d?-1:1)+
   (n?rect(198,23,36,99,z?'#4388ce':'#527483',6)+line(215,33,215,112,light,2):'')+
   (n>1?path('M270 60C316 -11 101 -11 160 60M270 85C316 154 101 154 160 85',blue,2):'')+
   text(215,153,t(d?'去回磁通大致抵消|Flux largely cancels':'同向磁通叠加|Flux reinforces'))
  return [svg,[['较低频段残余|Lower-band residual',low],['较高频段残余|Upper-band residual',high]],d?
   '去、回电流同穿一芯，理想差模磁通抵消。此处忽略漏感和不平衡，不能把整束磁环当线间滤波。|Opposite currents share the core. This ideal example ignores leakage and imbalance. A bundle ferrite is a poor DM test.':
   n===2?'多次穿绕让低段更低，但高段比单次差。入口与出口的寄生电容可能旁路高频。|More passes help the lower band here, but the upper band loses ground to stray capacitance.':
   '同向分量会在磁芯中产生净磁通。两种预设磁芯各有优势频带，实际还要看阻抗曲线、安装位置与负载。|Common current creates net flux. Compare band-specific impedance, position and loading.']
 },'ring choke','同一根线多绕几次，两个频段都会下降吗？|Do extra passes help both bands?')
lab('屏蔽|Shield','seam screen vent opening',
 [['主要路径|Main path','壳缝|Seam','屏蔽层|Cable shield'],['壳体接缝|Seam','长缝|Open','连续搭接|Bonded'],['屏蔽端接|Termination','长尾线|Pigtail','周向接触|Around shell']],
 ([source,joint,term],t)=>{
  let svg=rect(26,27,218,103,'#ebf3fc',8,ink)+rect(65,56,84,48,'#fff',7,blue)+text(107,85,t('电路|Circuit'))
  svg+=line(80,27,202,27,joint?aqua:'white',7)+line(244,75,408,75,'#aac3df',22)+line(222,75,410,75,blue,4)
  if(!joint)svg+=rep(3,i=>path('M'+(96+i*36)+' 41q16 -14 15 -34',source===0?gold:gray))
  else svg+=rep(7,i=>circle(86+i*18,27,3,'#fff'))
  svg+=term?rect(236,54,18,42,aqua,3):path('M300 87Q293 134 245 112',source?gold:gray,3)
  svg+=text(128,153,t(joint?'搭接连续|Bonded':'开口|Opening'))+text(329,153,t(term?'周向|Circumferential':'尾线|Pigtail'))
  return [svg,[['壳缝泄漏|Seam leakage',(source?20:85)*(joint?.35:1)],['入口压差|Entry voltage',(source?90:21)*(term?.31:1)]],
   source?'入口是主要路径。改善壳缝不会自动恢复屏蔽层连续性。端接方案还受低频电流、电位差和安全边界制约。|The entry dominates. A seam fix cannot restore the cable shield. Consider low-frequency currents, potentials and safety boundaries.':
   '开口是主要路径。让缝两侧有连续搭接后再看现场读数，同时验证装配公差，不能直接把散热孔封死。|The opening dominates. Check continuity and tolerance. Do not block cooling.']
 },'we cable air','外壳搭接和电缆端接，哪一个能解决这次泄漏？|Which boundary matters in this case?')
lab('回流|Returns','return bond loop decouple route',
 [['同一参考域|One domain','平面有缺口|Plane gap','连续参考|Continuous'],['机壳搭接|Chassis','细长|Long','短宽|Short & wide'],['变化速度|Edge','快速|Fast','较慢|Slow']],
 ([plane,bond,slow],t)=>{
  let svg=rect(16,14,296,113,'#e1f3ee',8,'#a3cfc4')+rect(42,29,42,44,ink)+rect(247,29,42,44,ink)
  if(!plane)svg+=rect(153,14,23,83,'#fff',0)
  svg+=line(84,41,247,41,blue,3)+arrow(200,41,1)
  svg+=path(plane?'M247 62H84':'M247 62H187V109H139V62H84',gold,3)+arrow(102,62,-1,gold)
  svg+=rect(370,14,40,113,ink,4)+path(bond?'M312 69H370':'M312 69H331V21H351V69H370',aqua,bond?12:2)
  svg+=text(160,150,t('蓝：信号　橙：回流|Blue signal · orange return'))+text(361,150,t('机壳|Chassis'))
  return [svg,[['回路拾取|Loop pickup',(plane?23:83)*(slow?.56:1)],['搭接压差|Bond voltage',(bond?18:75)*(slow?.45:1)]],
  '板上回路和机壳压差是两件事。这里的平面只代表同一信号域，机壳只比较高频搭接。保护接地和隔离始终保留。|The signal loop and chassis drop are distinct. One signal domain only. Only RF bonding is compared. Protective earth and isolation remain intact.']
 },'path we ti2','换机壳搭接能消除板内回流绕行吗？|Will a better chassis bond remove a PCB detour?')
lab('滤波|Filters','dm damp choke bead leak',
 [['端口电流|Port','同向|Common','反向|Differential'],['方案|Design','原样|Baseline','共模扼流|CM choke','差模 LC|DM LC','LC 加阻尼|Damped LC','对地滤波|Earth path']],
 ([d,n],t)=>{
  const [peak,resonance,leak]=[[82,16,13],[d?76:24,19,13],[d?29:76,62,13],[d?32:76,21,13],[d?75:31,19,65]][n]
  const curve=(p,r)=>x=>.08+.012*Math.sin(79*x)+r/100*Math.exp(-(((x-.26)/.04)**2))+p/100*Math.exp(-(((x-.7)/.073)**2))
  const svg=chart(curve(82,16),curve(peak,resonance),128,100)+text(120,16,t('邻频|Adjacent'))+text(293,16,t('目标|Target'))+text(395,154,'f →')
  return [svg,[['目标残余|Target',peak],['谐振峰|New peak',resonance],['漏电负担|Leakage',leak]],
  n===4?'对地路径改善本例共模，但增加漏电负担。医疗应用必须做整机安规评估。|This earth path helps CM at a leakage cost. Assess system safety in medical applications.':
  '灰色为原样，蓝色为选择方案。选错模式可能几乎不降。LC 还会引入谐振，阻尼则需要复查损耗和启动。|Grey is baseline. Blue is selected. A mode mismatch can be ineffective. LC may resonate. Check loss and startup after damping.']
 },'dm filter c14 leak','压低一个频点，旁边会不会冒出新峰？|Does a lower target create another peak?')
lab('瞬态|Transient','tvs lowcap reset clamp energy snub edge',
 [['保护路径|Path','绕行|Detour','紧凑|Compact'],['寄生电容|Capacitance','较低|Lower','较高|Higher'],['边沿|Edge','较快|Faster','较慢|Slower']],
 ([path,c,slow],t)=>{
  const peak=25+(path?9:55)*(slow?.56:1),err=(c?68:14)*(slow?.56:1)
  const curve=p=>x=>x>.18?.21*Math.exp(-3*(x-.18))+(p/125)*Math.exp(-(((x-.216)/.021)**2))+.06*Math.sin(96*x)*Math.exp(-8*(x-.18)):0
  return [chart(curve(80),curve(peak),115,101)+text(280,28,t('保护端瞬态示意|Protected node sketch'))+text(390,153,'t →'),
   [['瞬态残压|Residual',peak],['信号失真|Signal loss',err]],
   '灰线为快沿长路径。保护回路电感可增加瞬态压差，额外电容会加载数据线。两者分开检查。这里不推导浪涌能量或绝缘能力。|Grey shows a long path and fast edge. Inductance adds residual voltage. Capacitance loads the channel. This does not model surge energy or insulation.']
 },'esd crt surge2','装了保护件，信号和残压都会好吗？|Can protection affect signal integrity?')

lab('模拟前端|RF input','rfi balance',
 [['输入匹配|Input arms','不平衡|Unequal','平衡|Matched'],['抑制位置|Filter','无|None','输出端|Output','输入端|Input','输入过强|Narrow input']],
 ([b,k],t)=>{
  const shift=(b?41:81)*[1,1,.32,.18][k],delay=[7,34,19,78][k]
  let svg=board(12,42,t('共模|Common'))+board(170,42,t('前级|Input'))+board(328,42,t('读数|Output'))
  svg+=line(102,60,170,60,blue,3)+line(102,87,170,87,b?blue:gold,b?3:1.5)+line(260,74,328,74,blue,3)
  if(k>0)svg+=rect(k===1?286:126,31,k===3?25:15,87,aqua,4)
  return [svg+text(218,143,t('绿色为抑制环节|Green marks filtering'),aqua),
   [['直流偏移|DC shift',shift],['响应延迟|Lag',delay]],
   '前级已把射频转成直流后，输出平均不能消除偏移。抑制放到前端也要保留有效带宽，并检查两臂对称性。|Once RF becomes DC, output averaging cannot remove it. Preserve input bandwidth and balance both arms.']
 },'rf','读数变平了，零点偏移消失了吗？|Does smoothing remove the offset?')
lab('磁通|Flux','pair magshield hall nfc',
 [['回路面积|Area','原样|Full','一半|Half','四分之一|Quarter'],['法线与场方向|Axis','0°','45°','90°'],['变化速率|Rate','原样|Full','一半|Half']],
 ([a,angle,rate],t)=>{
  const scalar=Math.abs(Math.cos(angle*Math.PI/4)),v=80*(.5**a)*scalar*(rate?.5:1),w=212*(.5**a)*scalar
  let svg=rep(3,i=>rep(8,j=>circle(66+j*42,39+i*38,11,'#e6f2ff')+circle(66+j*42,39+i*38,3,blue)))
  svg+=rect(215-w/2,17,Math.max(w,2),118,'#008e7f16',9,aqua)+text(215,155,t('沿磁场方向看回路投影|Loop projected along the field'))
  return [svg,[['感应幅度|Induced amplitude',v]],
   '均匀变化磁场的单环简化。相对感应幅度随面积、变化速率和法线夹角余弦的绝对值变化。90° 的理想零值不代表实际装置完全免疫。|Ideal single loop in a uniform varying field. Amplitude scales with area, rate of change and absolute cosine of the normal angle. An ideal null is not immunity.']
 },'wire shield hall2','同一个磁场，转个方向为什么变了？|How does loop orientation affect pickup?')
lab('供电保持|Ride-through','hold recharge sequence',
 [['可用能量|Energy','原样|Base','更多|More'],['负载|Load','轻载|Light','满载|Full'],['补电|Refill','快|Fast','限流|Limited','适中|Moderate']],
 ([e,p,r],t)=>{
  const capacity=e?92:58,need=p?78:39,remain=Math.max(0,capacity-need),refill=[90,38,75][r]
  const curve=(x)=>x<.24?capacity:x<.64?Math.max(0,capacity-need*(x-.24)/.4):Math.min(capacity,remain+(x-.64)*refill*3)
  return [grid()+rect(114,20,156,120,'#ffdd8738')+trace(x=>curve(x)/100,137,blue,114)+text(193,14,t('输入中断|Input lost'))+text(386,153,'t →'),
   [['保持缺口|Energy shortfall',Math.max(need-capacity,0)],['补电冲击|Refill stress',refill],['下轮缺额|Next deficit',capacity-curve(1)]],
   '理想能量账本。中断期间容量减去负载消耗，恢复后按固定速率补充。加大可用能量不等于解决恢复时序，限流也可能影响下一轮。|Energy bookkeeping only. Consumption is fixed during a loss and replenishment is linear. Storage does not fix sequencing. Limiting refill can leave a deficit.']
 },'an super','第一次能撑过去，第二次也一定可以吗？|Will storage be ready for the next event?')
lab('电流谐波|Harmonics','pfc zero voltage sense',
 [['电流形状|Shape','脉冲|Peaked','近正弦|Sine-like'],['过零畸变|Crossover','无|Off','有|On'],['周期调制|Modulation','无|Off','有|On']],
 ([shape,z,m],t)=>{
  const fn=x=>{const a=Math.sin(x*2*Math.PI);return (shape?a:a**7)*(1+(m?.26:0)*Math.cos(4*Math.PI*x))+(z?.52:0)*Math.sign(a)*Math.exp(-((a/.24)**2))}
  const component=n=>Math.abs(Array.from({length:512},(_,i)=>fn(i/512)*Math.sin(i*n*Math.PI/256)).reduce((a,b)=>a+b,0))
  const ratio=n=>component(n)/component(1)*100
  return [chart(x=>Math.sin(x*2*Math.PI),fn,80,45)+text(385,154,'t →'),
   [['3 次 / 基波|3rd / 1st',ratio(3)],['5 次 / 基波|5th / 1st',ratio(5)],['7 次 / 基波|7th / 1st',ratio(7)]],
   '灰色为正弦参考。蓝色为合成电流，按一个周期的正弦投影算出各次幅值占基波的百分比。仅适用于这里的对称示例，未实现标准测量窗口和分组。|Grey is a sine reference. Blue is synthetic current. Sine projections over one cycle give percent of fundamental for these symmetric examples only. No standard grouping or window.']
 },'pf fli4','改变波形后，各次谐波会一起下降吗？|Do harmonic orders move together?')
lab('电压波动|Flicker','ramp stagger cycle',
 [['负载时序|Starts','重合|Together','错开|Staggered'],['起动|Start','直接|Step','缓升|Ramp'],['周期|Cycles','一次|One','重复|Repeated']],
 ([gap,r,rep],t)=>{
  const loads=x=>{
   const part=k=>{
    const u=(x*(rep?2:1))%1-.08-k
    if(u<0||u>.35)return 0
    return r?Math.min(.49,u*5)*.62:.19+.3*Math.exp(-u*19)
   }
   return part(0)+part(gap?.43:0)
  }
  const samples=Array.from({length:240},(_,i)=>loads(i/240))
  return [grid()+trace(x=>1-loads(x),134,blue,107)+text(200,17,t('同一阻抗下的供电变化|Voltage at fixed impedance'))+text(382,154,'t →'),
   [['最大跌落|Peak dip',Math.max(...samples)*90],['起动事件数|Start events',(rep?2:1)*(gap?2:1)]],
   '固定阻性供电路径的示意。分开启动可减小最大跌落，也可能增加变化次数。事件数与单次跌落都不是标准闪烁值。|Illustrative fixed resistive feed. Staggering can reduce peak drop and increase event count. Neither quantity is a standardized flicker value.']
 },'fli fli5 soft','单次压降小了，就能断定闪烁减轻吗？|Does a smaller step settle flicker?')
lab('数据时效|Freshness','validate radio',
 [['链路|Link','通畅|Clear','拥塞|Busy'],['丢帧处理|Lost frame','保持旧值|Hold old','明确失效|Flag invalid'],['重试|Retry','少|Few','多|More']],
 ([busy,flag,retry],t)=>{
  const lost=busy?(retry?[3,4]:[3,4,5,6]):[4]
  return [text(56,43,t('源端|Source'))+text(56,112,t('显示|Display'))+
    rep(8,i=>{
     const x=90+i*41,ok=!lost.includes(i)
     return rect(x,23,34,31,light)+text(x+17,44,i+1)+line(x+17,55,x+17,89,ok?gray:gold,1)+rect(x,90,34,31,ok?'#d4f6ef':'#fff1cf')+text(x+17,111,ok?i+1:flag?'?':lost[0],ok?aqua:gold)
    })+text(227,148,t('序号示意，橙色表示缺帧|Frame IDs · orange marks loss')),
    [['过期显示数|Stale frames',flag?0:lost.length],['等待负担|Delay cost',(busy?34:9)+(retry?39:0)]],
    '老数据伪装成当前值会掩盖中断。标记失效不会修复链路，多重试还会增加等待。功能与报警能否接受需按风险另核。|Stale values conceal interruption. Invalid flags do not repair the link. More retries add delay. Verify functional and alarm risk separately.']
 },'wireless eft fda','画面不闪，是否就表示数据有效？|Can a stable display conceal stale data?')
export const benches=collection

let cfg=[],active=-1,job=false,hint=false
export function sandboxClick(id){
 const [op,u,v]=id.split('-')
 if(op==='select'){active=Number(u);cfg=[];job=false;hint=false}
 if(op==='job'){job=!job;hint=false;cfg=job?[...exercises[active][0]]:[]}
 if(op==='hint')hint=!hint
 if(op==='set')cfg[Number(u)]=Number(v)
 if(op==='reset')cfg=job?[...exercises[active][0]]:[]
 return '@'
}
export function sandbox(id,t,btn,db,save){
 if(id!=='@'||active<0){
  active=Math.max(0,collection.findIndex(x=>x.ids.includes(id)))
  cfg=[];job=false;hint=false
 }
 const o=collection[active]
 cfg=o.controls.map((_,j)=>cfg[j]??0)
 const [picture,values,note]=o.fn(cfg,t)
 const [,locked,limits,question,tip]=exercises[active],won=job&&checkTargets(active,cfg,values)
 if(won){db.skills??={};db.skills[active]=[...cfg];save()}
 return '<div class="chips boardtabs">'+collection.map((x,i)=>btn('bench:select-'+i,(db.skills?.[i]?'✓ ':'')+t(x.name),active===i?'sel':'')).join('')+'</div>'+
 '<div class="row jobTitle"><div class=grow>'+t(job?question:o.ask)+'</div>'+btn('bench:job',t(job?'自由调整|Free mode':'接任务|Challenge'),'sel')+'</div>'+
 (job?'<p class="sub drillInfo">'+t('灰色项锁定。各读数需不高于右侧目标。仅为虚拟练习。|Grey controls locked. Keep each value at or below the target. Training only.')+'</p>':'')+
 '<div class=experiment><div class=apparatus><svg role="img" aria-label="'+t(o.name)+'" viewBox="0 0 430 164">'+picture+'</svg>'+
 values.map(([v,n],j)=>'<div class="reading '+(job?'target':'')+'"><span>'+t(v)+'</span><div class=bar><div style="width:'+Math.min(100,n)+'%"></div></div><b class="'+(job&&Math.round(n)>limits[j]?'over':'')+'">'+Math.round(n)+(job?(Math.round(n)>limits[j]?' > ':' ≤ ')+limits[j]:'')+'</b></div>').join('')+
 '<small>'+t(active===8?'合成波形 · 相对幅值 %|Synthetic · relative %':'教学预设 · 相对指数或计数|Teaching model · relative index or count')+'</small></div><div class=adjust>'+
 o.controls.map(([name,...opts],i)=>'<b>'+t(name)+'</b><div class=segments>'+opts.map((v,j)=>btn('bench:set-'+i+'-'+j,t(v),cfg[i]===j?'sel':'','','aria-pressed="'+(cfg[i]===j)+'"'+(job&&locked.includes(i)?' disabled':''))).join('')+'</div>').join('')+'</div></div>'+
 (job&&!won?'<div class=chips>'+btn('bench:hint',t('提示|Hint'),'','info')+(hint?'<small>'+t(tip)+'</small>':'')+'</div>':'<div class=good>'+(won?'<b>'+t('完成任务 · |Complete · ')+'</b>':'')+t(note)+'</div>')+'<div class=chips>'+btn('bench:reset',t('恢复预设|Reset'),'','reset')+btn('dir',t('选择关卡|Cases'),'sel','list')+'</div>'+
 '<small>'+t('机理背景 · 外部资料需联网|Mechanisms · online reading')+'</small><div class=chips>'+o.refs.map((v,i)=>'<a target="_blank" rel="noopener noreferrer" title="'+sources[v].title+'" href="'+sources[v].url+'">'+(i+1)+'. '+sources[v].author+' ↗</a>').join(' ')+'</div>'
}
