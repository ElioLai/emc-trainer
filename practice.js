import {quick,practical,aliases} from './lookup.js'
import {quizPage,freshQuiz,item,score,complete} from './assessment.js'
import {build,draw,view} from './lab.js'
import {groups,byGroup,categories} from './families.js'
import {methods,methodGroups} from './methods.js'
import {missions,missionById} from './missions.js'
import {sources} from './sources.js'
import {newRound,dispositions,observations,finish,canReport} from './trials.js'
import {sandbox,sandboxClick} from './sandbox.js'
const $=s=>document.querySelector(s)
const dlg=$('dialog'),key='emc.lab.fixes.v2'
const sym={
 wave:'M1 12Q6 0 12 12T23 12',list:'M8 5H22M8 12H22M8 19H22M2 5h1M2 12h1M2 19h1',
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 note:'M5 4h4M15 4h4v17H5V4M9 3h6v4H9ZM9 12h6M9 16h4',
 pause:'M8 5V19M16 5V19',play:'M6 4L20 12L6 20Z',reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',plus:'M5 12H19M12 5V19',minus:'M5 12H19',top:'M2 12L12 5L22 12L12 19Z',
 close:'M5 5L19 19M19 5L5 19',tools:'M10 7A5 5 0 0 0 3 2L6 5 5 7 2 4A5 5 0 0 0 8 11L18 21A2 2 0 0 0 21 18L11 8ZM5 15L2 18 5 21 8 18M15 9 21 3 18 2 14 6',
 tick:'M4 12l5 5L20 6',down:'M6 9l6 6 6-6',arrow:'M3 12H21M14 5l7 7-7 7',
 left:'M21 12H3M10 5L3 12l7 7',save:'M12 2V15M6 10l6 6 6-6M3 16V21H21V16',
 info:'M12 11V17M12 7v.2M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12',
 compare:'M4 8H20M4 16H20M9 4L5 8L9 12M15 12L19 16L15 20',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
 lab:'M8 3H16M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16',
 expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',dir:'M3 7V5H10L12 7H21V20H3ZM3 10H21'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+sym[k]+'"/></svg>'
const esc=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const phases=['取证|Inspect','定位|Locate','试改|Change','复测|Verify','复盘|Review']
const sampleLabels=['A 原样|A Base','B 改动|B Trial','A′ 还原|A′ Restore']
const outcomeRule='本题两个指数均越低越好，重复波动按 ±3 判断。先看还原是否回到 A，再看目标是否下降，最后核对副作用。仅为教学规则。|Lower is better for both indices. Use ±3 as the exercise spread. Check restore against A first, then the target drop and any penalty. Exercise rule only.'
const boundary='只读合成档案。没有合格判据或实际接线参数。不得解除保护接地、隔离、报警或其他安全措施。出现危险或疑似损伤先停用评估。模拟手接线待确认 · 非比例。|Synthetic records only. No compliance criteria or wiring parameters. Preserve protective earth, isolation, alarms and safeguards. Stop for hazards or suspected damage. Artificial hand wiring unconfirmed · not to scale.'
export function startPractice(params){
 document.body.className='practice'
 let db={id:'RE1',en:false,runs:{}},limited=false
 try{
  const read=JSON.parse(localStorage.getItem(key))
  if(read?.runs&&missionById[read.id])db=read
 }catch{limited=true}
 if(params.has('lang'))db.en=params.get('lang')==='en'
 if(missionById[params.get('lab')])db.id=params.get('lab')
 let m,g,s,idx,alert='',wrong='',selected=-1,phase=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,
 lastModel='',layer=0,topic=0,filter='all',query='',origin='kit',docId='',board='core',dialogMode='',previousScroll=0
 const t=str=>str.split('|')[db.en?1:0]||str.split('|')[0]
 const btn=(id,label='',cls='',pic='',attr='')=>'<button type="button" data-action="'+id+'" class="'+cls+'" '+attr+'>'+(pic?icon(pic):'')+label+'</button>'
 const tool=(id,pic,label)=>btn(id,'','tool',pic,'aria-label="'+t(label)+'" title="'+t(label)+'"')
 const seg=(id,list,sel,style='')=>'<div class="segments '+style+'">'+list.map((v,j)=>btn(id+':'+j,t(v),sel===j?'sel':'','','aria-pressed="'+(j===sel)+'"')).join('')+'</div>'
 const count=()=>missions.filter(x=>db.runs[x.id]?.complete).length
 const warning=()=>limited?'<div class=warn>'+t('浏览器存储不可用，本次进度仅保留在当前页面。|Browser storage unavailable. Progress lasts until the page closes.')+'</div>':''
 function save(){
  try{localStorage.setItem(key,JSON.stringify(db))}catch{limited=true}
 }
 function change(id,reset=false){
  const first=!m
  m=missionById[id];db.id=m.id;idx=missions.indexOf(m);g=byGroup[m.group]
  if(reset)db.runs[m.id]=newRound(m,db.runs[m.id])
  s=db.runs[m.id]??=newRound(m)
  selected=-1;alert=wrong='';phase=s.focus?1:0;layer=topic=0
  if(!first)playing=!matchMedia('(prefers-reduced-motion: reduce)').matches&&s.step===0
  if(s.step>0)playing=false
  if(!first&&params.has('lab')){try{const u=new URL(location.href);u.searchParams.set('lab',id);history.replaceState(null,'',u)}catch{}}
  save();render();view(0);scrollTo(0,0)
 }
 function render(){
  document.documentElement.lang=db.en?'en':'zh'
  document.title='EMC Lab · '+t(m.title)
  $('header').innerHTML='<div class=brand>'+icon('wave')+'<strong>EMC Lab</strong></div><div class=modes>'+btn('basics',t('取证入门|Basics'))+btn('home',t('整改实战|Practice'),'here')+btn('quiz',t('盲测|Quiz'))+'</div><div class=grow></div>'+
   btn('kit',t('措施库|Fixes'),'kitBtn','tools')+btn('log','<span class=wide>'+t('练习记录|Log')+'</span>','','note','aria-label="'+t('练习记录|Log')+'"')+btn('lang',t('EN|中文'))
  $('#title').innerHTML=btn('dir','<span>'+t('关卡目录|Cases')+'</span>'+icon('down'),'directory','list')+
   '<div class=grow><h1>'+g.id+' <span>'+t(g.name)+'</span></h1><div class=sub>'+t('情境|Case')+' '+String(idx+1).padStart(2,'0')+' / '+missions.length+'　·　'+t('完成|Done')+' '+count()+'</div></div>'+tool('expand','expand','展开场景|Expand scene')
  $('#tags').innerHTML=g.nodes.map((v,i)=>btn('tag:'+i,'<i></i><span>'+(s.seen.includes(i)?'✓ ':'')+t(v)+'</span>','tag '+(i===selected?'active':''))).join('')
  $('footer').innerHTML=btn('guide',t('分层解说|Guide'),'','book')+btn('demo',t('自由实验|Explore'),'','lab')+btn('refs',t('依据与边界|Sources'),'','info')
  frame();panel()
  if(innerWidth>900&&s.step===2&&canReport(m,s))$('aside [data-action=verify]').scrollIntoView({block:'nearest'})
 }
 function frame(){
  const trial=s.focus&&s.step>=2
  const changed=trial&&phase===1
  const model=[m.id,changed?s.focus:'base'].join('-')
  if(model!==lastModel){
   lastModel=model
   build(g.id,false,{id:m.id,method:changed?s.focus:'',changed})
  }else draw()
  $('#lab').classList.toggle('running',playing)
  $('.tools').innerHTML=btn('play','',playing?'round primary':'round',playing?'pause':'play','aria-label="'+t(playing?'暂停|Pause':'播放|Play')+'"')+
   (trial?seg('phase',sampleLabels,phase):'<small>'+t($('#lab').classList.contains('flat')?'示意图|Schematic':'拖动旋转|Drag to rotate')+'</small>')+
   tool('top','top','俯视|Top')+tool('reset','reset','视角复位|Reset view')+tool('less','minus','缩小|Zoom out')+tool('more','plus','放大|Zoom in')
  const plot=$('#plot')
  if(trial){
   plot.className='panel trialPlot'
   plot.innerHTML='<div class=row><b class=grow>'+t(methods[s.focus].title)+'</b><small>'+t('合成 · 越低越好|Synthetic · lower is better')+'</small></div>'+table(s.focus,true)
  }else{
   plot.className='panel signal'
   plot.innerHTML=trace()
  }
 }
 function trace(){
  const initial=observations(m,s.round,m.choices[0]).values[0]
  let v=Array.from({length:129},(_,i)=>{
   const u=i/128,peak=(a,w)=>Math.exp(-(((u-a)/w)**2))
   const noise=.021*Math.sin(i*2.55+idx)+.022*Math.cos(i*1.37)
   if(['RE','CE'].includes(g.id))return .1+noise+.14*peak(.14,.025)+.59*peak(.362,.007)+.15*peak(.49,.008)+.31*peak(.58,.035)+.83*peak(.749,.012)+.26*peak(.87,.009)
   if(g.id==='HAR')return .07+.8*Math.abs(Math.sin(u*4*Math.PI))**7+noise
   if(g.id==='FLI')return .8-.54*Math.exp(-12*((u+.22)%.33))+noise*.2
   if(g.id==='DIP')return .84-((u>.26&&u<.68)?.61:0)+noise*.2
   if(g.id==='SUR')return .1+noise*.1+(u>.29?.97*(1-Math.exp(-(u-.29)*60))*Math.exp(-(u-.29)*5):0)
   if(g.id==='ESD')return .28+noise*.2+peak(.32,.009)*.69+(u>.32?.26*Math.exp(-16*(u-.32))*Math.sin(i*.99):0)
   if(g.id==='EFT')return .11+((i>29&&i<62||i>76&&i<108)&&i%4===0?.76:0)+noise*.3
   return .5+(u>.22&&u<.81?.37:.04)*Math.sin(i*(g.id==='PFMF'?.32:1.64))
  })
  const d=v.map((n,i)=>(i?'L':'M')+(i*4)+' '+Math.round(60-n*54)).join('')
  return '<div class=grow><div class=row><b>'+t('现场回放|Event replay')+'</b><small>'+t('合成示意 · 非比例|Synthetic · not to scale')+'</small></div>'+
   '<div class=trace aria-hidden="true"><svg viewBox="0 0 512 64" preserveAspectRatio="none"><path d="'+d+'"/></svg><i class="'+(playing?'sweeping':'')+'"></i></div></div>'+
   '<div class=readingBox><small>'+t(m.metric)+'</small><strong>'+initial+'</strong><small>'+t('原样指数|Baseline index')+'</small></div>'
 }
 function table(id,selectable=false){
  const r=observations(m,s.round,id)
  const bars=(values,kind)=>values.map((a,i)=>'<div class="cell '+(selectable&&phase===i?'lit':'')+'"><span style="width:'+a+'%"></span><b>'+a+'</b></div>').join('')
  return '<div class=dataGrid><small>'+t('合成指数|Index')+'</small>'+sampleLabels.map((x,i)=>selectable?btn('phase:'+i,t(x),phase===i?'sel':''):'<small>'+t(x)+'</small>').join('')+
   '<div>'+t(m.metric)+'</div>'+bars(r.values)+'<div>'+t(methods[id].side)+'</div>'+bars(r.cost)+'</div>'
 }
 function clues(all=false){
  return g.nodes.map((x,i)=>'<p><b>'+t(x)+'</b>　'+(all||s.seen.includes(i)?t(m.notes[i]):t('尚未查看|Unseen'))+'</p>').join('')
 }
 function option(id,label,i,extra=''){
  return btn(id,'<em>'+('ABCD'[i])+'</em><div>'+label+extra+'</div>','option '+(wrong===id?'wrong':''))
 }
 function panel(){
  let n=s.step
  let h='<div class=phaseLine>'+phases.slice(0,4).map((v,i)=>'<span class="'+(i===n?'current':i<n?'finished':'')+'"><em>'+(i<n?'✓':i+1)+'</em>'+t(v)+'</span>').join('')+'</div>'+
    '<h2>'+t(m.title)+'</h2>'
  if(n===0){
   h+='<p class=sub>'+t('点场景标注或下方条目，收集三处证据。|Inspect all three labels or rows to gather evidence.')+'</p><div class=inspect>'
   h+=g.nodes.map((v,i)=>{
    const seen=s.seen.includes(i)
    return btn('tag:'+i,'<em>'+(seen?'✓':i+1)+'</em><div class=grow>'+t(v)+(seen?'<small>'+t(m.notes[i])+'</small>':'')+'</div>'+(!seen?icon('plus'):''),
     'evidence '+(seen?'open':'')+(selected===i?' focus':''))
   }).join('')+'</div>'
   h+=btn('start',t('判断干扰路径|Identify the path')+'　'+s.seen.length+'/3 '+icon('arrow'),'primary full','',s.seen.length<3?'disabled':'')
  }else{
   h+='<details class=clues '+(n===1?'open':'')+'><summary>'+t('现场证据|Evidence')+'</summary>'+clues(true)+'</details>'
   if(n===1){
    h+='<h3>'+t('哪条线索最值得先查？|Which lead deserves priority?')+'</h3>'
    h+=s.order.map((id,i)=>option('pick:'+id,t(methods[id].clue),i)).join('')
   }else if(n===2){
    h+='<div class=good>'+t(m.why)+'</div>'
    if(g.id==='SUR')h+='<p class=warn>'+t('仅核对封存档案的虚拟副本，疑似受损样机停止使用。|Virtual archive clones only. Stop using any suspect unit.')+'</p>'
    h+='<h3>'+t('试改一处，看两项变化|Try one change, inspect two effects')+'</h3><p class=sub>'+t('每次从原样开始，比较对应方案和另一种措施。|Each trial starts from baseline. Compare the indicated fix and one alternative.')+'</p>'
    h+=s.order.map(id=>btn('trial:'+id,'<span class=grow>'+t(methods[id].title)+'</span>'+icon(s.tried.includes(id)?'tick':'play'),'option action '+(s.focus===id?'sel':''))).join('')
    if(s.focus){
     h+='<div class=miniData>'+table(s.focus)+'</div><div class=proposal><b>'+t('本次改动|Design change')+'</b><p>'+t(methods[s.focus].change)+'</p></div><p class=expect>'+t(s.focus===m.choices[0]?m.primary.risk:m.contrast)+'</p>'
     h+=btn('detail:'+s.focus,t('为什么这样改？|How does this work?'),'textLink','info')
    }
    if(s.tried.length>=2&&!canReport(m,s))h+='<div class=warn>'+t('再试与已定位路径直接相关的那一项。|Also try the change targeting the identified path.')+'</div>'
    h+=btn('verify',t('核对复测记录|Review comparison')+' '+icon('arrow'),'primary full','',canReport(m,s)?'':'disabled')
   }else if(n===3){
    h+='<h3>'+t('归档目标方案|Document the target change')+' · '+t(m.primary.title)+'</h3><p class=sub>'+t(outcomeRule)+'</p><div class=miniData>'+table(m.choices[0])+'</div>'
    h+=s.options.map((j,i)=>option('decide:'+j,t(dispositions[j][0]),i)).join('')
    h+=btn('back',t('回到试改|Back to trials'),'textLink','left')
   }else{
    const r=observations(m,s.round,m.choices[0])
    h+='<div class=miniData>'+table(m.choices[0])+'</div><div class="good summary"><b>'+t(dispositions[r.result][0])+'</b><p>'+t(dispositions[r.result][1])+'</p></div><p>'+t(m.why)+'</p><h3>'+t('下一轮核对|Follow-up')+'</h3><p>'+t(g.review)+'</p><p class=expect>'+t(m.primary.risk)+'</p>'
    h+=btn('recap',t('完整记录与笔记|Record & notes'),'full sel','note')+btn('next',t('下一关|Next case')+' '+icon('arrow'),'primary full')+btn('repeat',t('换一组数据重练|Retry with new data'),'full','reset')
   }
  }
  if(alert)h+='<div class=warn role=status>'+alert+'</div>'
  h+=warning()+'<div class=sideEnd>'+btn('recap',t('本关笔记|Notes'),'textLink','note')+'<small>'+t('虚拟案例 · 不判合规|Synthetic · no compliance verdict')+'</small></div>'
  $('aside').innerHTML=h
 }

 function sourceList(ids){
  return [...new Set(ids)].map(id=>{
   const x=sources[id]
   return '<a class=source target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'"><b>'+x.author+' ↗</b><span>'+esc(x.title)+'</span><small>'+t(x.note)+'</small></a>'
  }).join('')
 }
 function scope(){
  return '<h3>'+t('标准适用范围|Method scope')+'</h3>'+
   '<a class=source target="_blank" rel="noopener noreferrer" href="https://webstore.iec.ch/en/publication/'+g.url+'"><b>'+g.std+' ↗</b><span>'+t(g.scope)+'</span></a>'+
   '<a class=source target="_blank" rel="noopener noreferrer" href="https://webstore.iec.ch/en/publication/67554"><b>IEC 60601-1-2:2014+AMD1:2020 ↗</b><span>'+t('医疗设备与系统的基本安全、基本性能及发射。|Basic safety, essential performance and emissions of medical equipment and systems.')+'</span></a>'+
   '<p>'+t('只核对公开目录范围。适用产品、国家版本、修订、引用版次、试验条件与判据需独立确认。下列资料提供机理背景，不是本题数据的出处。|Public scope summaries only. Verify product, region, amendments, cited editions, conditions and criteria. References support mechanisms, not these invented readings.')+'</p><div class=warn>'+t(boundary)+'</div>'
 }
 function guide(){
  let h=seg('layer',['L1 现象|L1 Symptom','L2 布置|L2 Setup','L3 原理|L3 Why','L4 整改|L4 Action'],layer)
  if(layer===0)h+='<h3>'+t(m.title)+'</h3><p>'+t(g.scope)+'</p>'+g.nodes.map((v,i)=>btn('tag:'+i,t(v),'option','search')).join('')
  if(layer===1)h+='<h3>'+t('哪些条件要保持一致？|What must match?')+'</h3><p>'+t(g.match)+'</p>'+clues()+'<p class=sub>'+t('台面只标出证据所在区域，蓝色波纹代表回放。绿色标记代表设计区域。屏幕和回放曲线均为示意，不能读出量值。|Equipment marks evidence locations. Pulses show replay. Green accents mark a design area. Displays and traces are illustrative, not measurable.')+'</p>'
  if(layer===2){
   h+=seg('topic',['通俗理解|Intuition','物理机制|Physics','技术依据|Sources'],topic)
   if(topic===2)h+=scope()+sourceList([...m.primary.refs,'fda'])
   else if(s.step<2)h+='<p>'+t('请先定位干扰路径，再展开本关解释。你也可以在措施库里自由查阅所有机理。|Identify the path first to unlock this explanation. All mechanisms are also available in the library.')+'</p>'+btn('kit',t('措施库|Library'),'sel','tools')
   else h+='<h3>'+t(m.primary.title)+'</h3><p>'+t(topic===0?m.primary.plain:m.primary.physics)+'</p><p>'+t(m.why)+'</p>'
  }
  if(layer===3)h+=s.step<2?'<p>'+t('完成定位后解锁。|Unlocked after localization.')+'</p>':detail(m.primary.id,false)+'<h3>'+t('如何复测|Verification')+'</h3><p>'+t(g.match)+'</p><p>'+t(g.review)+'</p>'
  return h
 }
 function detail(id,extra=true){
  const x=methods[id]
  return '<div class=mark style="display:inline-block">'+t(methodGroups[x.group])+'</div><h3>'+t(x.clue)+'</h3><p>'+t(x.plain)+'</p><div class=proposal><b>'+t('具体怎么改|Proposed change')+'</b><p>'+t(x.change)+'</p></div><h3>'+t('为什么可能有效|Why it can help')+'</h3><p>'+t(x.physics)+'</p>'+(practical[id]?'<p>'+t(practical[id])+'</p>':'')+'<div class=warn>'+t(x.risk)+'</div>'+
   btn('demo:'+id,t('打开自由实验|Explore interactively'),'sel','lab')+
   (extra?'<h3>'+t('相关训练|Related cases')+'</h3>'+missions.filter(v=>v.choices[0]===id).map(x=>missionButton(x)).join('')+
   '<h3>'+t('原文入口 · 联网|External references')+'</h3>'+sourceList(x.refs):'')
 }
 const normalize=q=>q.toLowerCase().replace(/[\s，。·/。-]+/g,'')
 const searchMatch=(...a)=>a.map(normalize).join(' ').includes(normalize(query))
 function missionButton(x){
  const r=db.runs[x.id]
  return btn('go:'+x.id,'<b>'+x.id+'</b><span class=grow>'+t(x.title)+'</span>'+(r?.complete?icon('tick'):r?.seen.length?'<small>'+t(phases[r.step])+'</small>':''),
   'catalogRow '+(x.id===m.id?'sel':''))
 }
 function results(type){
  let h=''
  if(type==='kit'){
   if(!query&&filter==='all')h+='<div class=quick>'+quick.map(([k,a,b])=>btn('detail:'+k,'<b>'+t(a)+'</b><small>'+t(b)+'</small>')).join('')+'</div>'
   methodGroups.forEach((v,i)=>{
    const a=Object.values(methods).filter(x=>(filter==='all'||i===+filter)&&x.group===i&&searchMatch(v,x.title,x.clue,x.plain,x.physics,x.change,x.risk,x.id,aliases[x.id]||''))
    if(a.length)h+='<h3>'+t(v)+'</h3><div class=deck>'+a.map(x=>btn('detail:'+x.id,'<span class=grow>'+t(x.title)+'<small>'+t(x.clue)+'</small></span>'+icon('arrow'),'catalogRow')).join('')+'</div>'
   })
  }else{
   groups.forEach(v=>{
    const a=missions.filter(x=>x.group===v.id&&(filter==='all'||filter==='todo'&&!db.runs[x.id]?.complete||filter==='wrong'&&db.runs[x.id]?.errors?.length||v.category===+filter)&&
      searchMatch(v.id,v.name,x.id,x.title,...x.notes,x.primary.title,x.primary.clue,x.primary.plain,v.std,aliases[x.primary.id]||''))
    if(a.length)h+='<h3>'+v.id+'　'+t(v.name)+' <small>'+a.filter(x=>db.runs[x.id]?.complete).length+' / '+a.length+'</small></h3><div class=deck>'+a.map(missionButton).join('')+'</div>'
   })
  }
  return h||'<p class=sub>'+t('没有符合条件的条目，试试其他关键词或分类。|No matches. Try another search or category.')+'</p>'
 }
 function list(type){
  const kit=type==='kit',items=kit?methodGroups:categories
  return '<label class=search>'+icon('search')+'<input id=search value="'+esc(query)+'" placeholder="'+t(kit?'搜索磁环、接地、屏蔽、PFC…|Find a ferrite, shield, PFC…':'按现象、措施或项目找，例如掉线、磁环、CE|Find a symptom, fix or test')+'"></label><div class=chips>'+
   [['all','全部|All'],...items.map((x,i)=>[String(i),x]),...(!kit?[['todo','未完成|Unfinished'],['wrong','曾改选|Revised']]:[])].map(([k,v])=>btn('filter:'+k,t(v),filter===k?'sel':'')).join('')+'</div><div id=results>'+results(type)+'</div>'
 }
 function recap(){
  let h='<h3>'+m.id+' · '+t(m.title)+'</h3><small>'+t('合成记录，不能据此判定合规。|Synthetic record. No compliance verdict.')+'</small><p>'+t(g.match)+'</p>'+clues()
  if(s.step>=2)h+='<p class=good>'+t(m.why)+'</p>'
  if(s.tried.length)h+='<p class=sub>'+t(outcomeRule)+'</p>'+s.tried.map(id=>'<h3>'+t(methods[id].title)+'</h3><p>'+t(methods[id].change)+'</p>'+table(id)+(s.step===4?'<p>'+t(dispositions[observations(m,s.round,id).result][0])+'</p>':'')).join('')
  if(s.step===4)h+='<h3>'+t('后续复核|Follow-up')+'</h3><p>'+t(g.review)+'</p><p>'+t(m.primary.risk)+'</p>'
  h+='<h3>'+t('本关笔记|Case notes')+'</h3><textarea maxlength=1500 rows=4 placeholder="'+t('记录判断、反证和下一步。仅存当前浏览器，不填真实客户资料。|Evidence, counterevidence and next step. Local only. No customer data.')+'"></textarea>'+warning()
  if(s.log.length)h+='<h3>'+t('最近四轮结果|Last four results')+'</h3>'+s.log.map(l=>'<p>#'+(l.round+1)+'　'+t(dispositions[l.result][0])+' · '+t('改选|Revised')+' '+l.errors.length+'</p>').join('')
  return h+btn('saveOne',t('保存本关记录|Save case record'),'full sel','save')
 }
 function log(){
  const used=missions.filter(x=>db.runs[x.id]?.seen.length||db.runs[x.id]?.note)
  return btn('demo',t('自由实验任务|Challenges')+' '+Object.keys(db.skills||{}).length+'/11','sel','lab')+' '+(db.quiz?btn('quiz',t('盲测|Quiz')+' · '+(complete(db.quiz)?score(db.quiz)+' / 13':t('继续作答|Resume')),'sel','note'):'')+'<div class=summary><b>'+count()+' / '+missions.length+' '+t('已完成|completed')+'</b><p>'+t('自动保存在这个浏览器。重练保留笔记、通关和最近四轮摘要。导出包括笔记，请勿录入私人内容。|Saved in this browser. Retry keeps notes, progress and four round summaries. Export includes notes. Avoid personal data.')+'</p></div>'+warning()+
   btn('recap',t('本关笔记|Current notes'),'sel','note')+' '+btn('saveAll',t('下载练习记录|Download records'),'sel','save')+'<h3>'+t('练过的情境|Attempted cases')+'</h3>'+used.map(missionButton).join('')
 }
 function modal(type,id=''){
  if(dlg.open&&type==='detail')previousScroll=dlg.scrollTop
  let h='',title='',wide=false,goBack=''
  if(type==='quiz'){db.quiz??=freshQuiz();save();title='实战盲测|Blind assessment';h=quizPage(db.quiz,t,btn)+warning()}
  if(type==='guide'){title='分层解说|Guide';h=guide()}
  if(type==='refs'){title='依据与边界|References';h=scope()+'<h3>'+t('本关扩展阅读 · 联网|Further reading · online')+'</h3>'+sourceList([...m.choices.flatMap(id=>methods[id].refs),'fda','pe'])}
  if(type==='log'){title='练习记录|Practice log';h=log()}
  if(type==='recap'){title='本关记录|Case log';h=recap()}
  if(type==='detail'){
   origin=dialogMode==='kit'?'kit':'';goBack=origin?'returnKit':'';docId=id
   title=methods[id].title;h=detail(id)
  }
  if(type==='demo'){
   board=id||m.primary.id;wide=true;title='自由实验|Explore';h='<div id=bench>'+sandbox(board,t,btn,db,save)+'</div>'
  }
  if(type==='dir'||type==='kit'){
   wide=true;title=type==='kit'?'整改措施库 · 41|Fix library · 41':'关卡目录 · 60|Cases · 60'
   if(id!=='keep'){filter='all';query=''}
   h=list(type)
  }
  dialogMode=type
  dlg.className=wide?'wideModal':''
  dlg.innerHTML='<div class="row modalHead">'+(goBack?tool(goBack,'left','返回|Back'):'')+'<strong class=grow id=modalTitle>'+t(title)+'</strong>'+tool('close','close','关闭|Close')+'</div>'+h
  if($('textarea')){
   $('textarea').value=s.note
   $('textarea').oninput=e=>{s.note=e.target.value;save()}
  }
  if($('#search'))$('#search').oninput=e=>{query=e.target.value;$('#results').innerHTML=results(type)}
  if(!dlg.open)dlg.showModal()
  dlg.scrollTop=0
 }
 function download(all){
  const records=(all?missions:[m]).filter(x=>db.runs[x.id]).map(x=>{
   const r=db.runs[x.id],v=byGroup[x.group]
   const lines=['## '+x.id+' '+t(x.title),v.std+' · https://webstore.iec.ch/en/publication/'+v.url,t(v.match),
    t('本轮|Round')+' '+(r.round+1)+' · '+t(phases[r.step])+' · '+t('改选|Revisions')+' '+r.errors.length,
    ...r.seen.map(i=>'- '+t(v.nodes[i])+' — '+t(x.notes[i]))]
   if(r.step>=2)lines.push(t(x.why))
   for(const id of r.tried){
    const o=observations(x,r.round,id)
    lines.push('### '+t(methods[id].title),t(methods[id].change),t(x.metric)+' '+o.values.join(' → '),t(methods[id].side)+' '+o.cost.join(' → '))
    if(r.step===4)lines.push(t(dispositions[o.result][0]))
   }
   if(r.step===4)lines.push(t(x.primary.risk),t(v.review))
   if(r.log.length)lines.push(...r.log.map(l=>'#'+(l.round+1)+' · '+t(dispositions[l.result][0])+' · '+t('改选|Revisions')+' '+l.errors.length))
   if(r.note)lines.push(t('笔记|Notes'),...r.note.split('\n').map(s=>'    '+s))
   return lines.join('\n\n')
  })
  if(all&&db.quiz){
   const q=db.quiz
   records.unshift(['## '+t('实战盲测|Blind assessment')+' '+q.round,...q.deck.filter(x=>Number.isInteger(x.answer)).map(x=>{
    const p=item(x),f=p.rows[x.index]
    return [p.group+' '+t(p.title),t(f.evidence),t('首选|First choice')+' — '+t(p.rows[x.answer].action),t('复盘|Review')+' — '+t(f.action)+' · '+t(f.reason)].join('\n')
   })].join('\n\n'))
  }
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\ufeff# EMC Lab · '+t('虚拟练习|Practice')+'\n\n'+t(boundary)+'\n\n'+sampleLabels.map(t).join(' → ')+'\n\n'+t(outcomeRule)+'\n\n'+records.join('\n\n')],{type:'text/plain;charset=utf-8'}))
  link.download='EMC-Lab-'+(all?'log':m.id)+'.txt';link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),2000)
 }

 function clear(){alert=wrong=''}
 function step(n){
  s.step=n;clear();selected=-1;playing=false;phase=1
  save();render();$('aside').scrollTop=0
  if(innerWidth<=900)$('aside').scrollIntoView({block:'start'})
 }
 function retry(a,msg){
  wrong=a;s.errors.push(a);alert=msg
  save();panel();$('aside [role=status]').scrollIntoView({block:'nearest'})
 }
 function click(e){
  const el=e.target.closest('button[data-action]')
  if(!el)return
  const a=el.dataset.action,[action,id]=a.split(':'),i=+id
  if(action==='bench'){board=sandboxClick(id);$('#bench').innerHTML=sandbox(board,t,btn,db,save);return}
  if(action==='close'){dlg.close();return}
  if(action==='lang'){db.en=!db.en;save();render();return}
  if(action==='basics'){location.href=location.pathname+'?mode=basics&lang='+(db.en?'en':'zh');return}
  if(action==='home'||action==='dir')return modal('dir')
  if(action==='expand'){
   document.body.classList.toggle('max');draw();return
  }
  if(action==='filter'){filter=id;modal(dialogMode,'keep');return}
  if(action==='returnKit'){modal('kit','keep');dlg.scrollTop=previousScroll;return}
  if(action==='layer'){layer=i;return modal('guide')}
  if(action==='topic'){topic=i;return modal('guide')}
  if(action==='saveOne'||action==='saveAll')return download(action==='saveAll')
  if(action==='go'||action==='next'||action==='repeat'){
   dlg.close();document.body.classList.remove('max')
   return change(action==='next'?missions[(idx+1)%missions.length].id:id||m.id,action==='repeat')
  }
  if(action==='quizAgain'){db.quiz=freshQuiz(db.quiz);return modal('quiz')}
  if(action==='quizPick'||action==='quizNext'){
   const x=db.quiz.deck.find(v=>!v.next)
   if(action==='quizNext'&&Number.isInteger(x.answer))x.next=true
   if(action==='quizPick'&&!Number.isInteger(x.answer))x.answer=i
   modal('quiz');if(action==='quizPick')dlg.scrollTop=dlg.scrollHeight
   return
  }
  if(action==='play'){playing=!playing;frame();return}
  if(['top','reset','less','more'].includes(action))return view({top:2,reset:0,less:-1,more:1}[action])
  if(action==='phase'){playing=false;phase=i;frame();return}
  if(action==='tag'){
   dlg.close();selected=i
   if(!s.seen.includes(i))s.seen.push(i)
   if(document.body.classList.contains('max')||s.step>0){
    save();render()
    if(document.body.classList.contains('max')){
     document.body.classList.remove('max');draw()
    }
    if(s.step>0)modal('recap')
   }else{save();render()}
   if(innerWidth<=900&&s.step===0&&s.seen.length===3)$('aside').scrollIntoView({block:'nearest'})
   return
  }
  if(action==='start')return step(1)
  if(action==='pick'){
   if(id===m.choices[0])return step(2)
   return retry(a,t(methods[id].plain)+' '+t(m.contrast))
  }
  if(action==='trial'){
   s.focus=id;if(!s.tried.includes(id))s.tried.push(id)
   phase=1;playing=false;clear();save();render()
   if(innerWidth<=900)$('aside .action').scrollIntoView({block:'start'})
   return
  }
  if(action==='verify'&&canReport(m,s)){s.focus=m.choices[0];return step(3)}
  if(action==='back')return step(2)
  if(action==='decide'){
   const o=observations(m,s.round,s.focus)
   if(i!==o.result){
    const msg=['只看目标降幅会漏掉副作用或还原漂移。|Checking target reduction alone misses cost or drift.',
     '副作用要和原样对照。先确认还原是否可信。|Compare the cost to baseline only after checking restore.',
     '还原比较的是 A′ 和 A，不是 A′ 和 B。|Compare A′ with A, not B.',
     '先确认还原，再把改动差值与 ±3 比较。|Check restore first, then compare change against ±3.'][i]
    return retry(a,t(msg)+' '+t('再核对两行数据。|Recheck both rows.'))
   }
   finish(m,s);step(4);return
  }
  modal(action,id)
 }
 document.addEventListener('click',click)
 dlg.addEventListener('close',()=>{dialogMode=''})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open)document.body.classList.remove('max')})
 setInterval(()=>{
  if(playing&&s.focus&&s.step===2&&!dlg.open&&!document.hidden){phase=(phase+1)%3;frame()}
 },3200)
 change(db.id)
 if(params.get('show')==='quiz')modal('quiz')
 if(params.get('show')==='kit')modal('kit')
 if(params.get('show')==='demo')modal('demo',params.get('topic'))
}


