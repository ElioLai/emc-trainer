import {cases,details} from './cases.js'
import {build,draw,view} from './lab.js'
export function startIntro(){
const $=s=>document.querySelector(s),dlg=$('dialog'),key='emc.lab.practice.1'
let data={i:0,en:false,s:{}},volatile=false
try{data=JSON.parse(localStorage.getItem(key))||data}catch{volatile=true}
let c,s,ab=1,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,active=-1,feedback='',wrong=-1,layer=0,sub=0
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{volatile=true}}
if(new URLSearchParams(location.search).has('lang'))data.en=new URLSearchParams(location.search).get('lang')==='en'
function t(str){return str.split('|')[+data.en]||str.split('|')[0]}
const paths={wave:'M1 12Q6 0 12 12T23 12',list:'M8 5H22M8 12H22M8 19H22M2 5h1M2 12h1M2 19h1',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',pause:'M8 5V19M16 5V19',play:'M6 4L20 12L6 20Z',reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',plus:'M5 12H19M12 5V19',minus:'M5 12H19',top:'M2 12L12 5L22 12L12 19Z',close:'M5 5L19 19M19 5L5 19',note:'M5 3H19V21H5ZM8 8H16M8 12H16M8 16H12'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
function btn(act,label,cls='',pic='',extra=''){return '<button data-a="'+act+'" class="'+cls+'" '+extra+'>'+(pic?icon(pic):'')+label+'</button>'}
const tabs=(a,i,fn)=>'<div class=tabs>'+a.map((v,j)=>btn(fn+j,t(v),j===i?'sel':'')).join('')+'</div>'
const phases=['现场取证|Inspect','证据判断|Assess','设计复测|Retest','记录结论|Report','完成复盘|Review']
const count=()=>Object.values(data.s).filter(x=>x.done).length
function load(){
 c=cases[data.i];s=data.s[c.id]??={step:0,seen:[],v:Math.floor(Math.random()*2),miss:0,done:false}
 active=-1;feedback='';wrong=-1;ab=1;save();render()
}
function render(){
 document.documentElement.lang=data.en?'en':'zh'
 $('header').innerHTML=icon('wave')+'<strong>EMC Lab</strong><span class="sub wide"> / '+t('实战训练|Practice')+'</span><div class=grow></div>'+btn('fixes',t('整改实战|Fixes'),'sel')+btn('dir',t('关卡|Cases')+' '+count()+'/5','','list')+btn('std',t('依据|Scope'),'','book')+btn('lang',t('EN|中文'))
 $('#tags').innerHTML=c.nodes.map((v,i)=>btn('tag'+i,'<i></i><span>'+(s.seen.includes(i)?'✓ ':'')+t(v)+'</span>','tag '+(active===i?'active':''))).join('')
 $('footer').innerHTML=btn('guide',t('组件解说|Guide'),'','book')+'<small>'+t('非比例 · 纯仿真|Virtual · NTS')+'</small>'+btn('record',t('练习记录|Log'),'','note')
 frame();panel()
}
function frame(){
 $('#title').innerHTML='<div class=grow><h1>'+c.id+'　'+t(c.name)+'</h1><div class=sub>'+t('案例|Case')+' 0'+(data.i+1)+' / 05　·　'+t('记录|Record')+' '+ 'AB'[ab]+' · '+t(details[c.id][ab])+'</div></div>'+tabs(['A','B'],ab,'ab')
 $('.tools').innerHTML=btn('play',t(playing?'暂停|Pause':'播放|Play'),' ',playing?'pause':'play')+'<small>'+t('拖动旋转|Drag')+'</small>'+['top','reset','minus','plus'].map((p,i)=>btn('view'+i,'','',p,'aria-label="'+t(['俯视|Top','复位|Reset','缩小|Out','放大|In'][i])+'"')).join('')
 $('#plot').innerHTML='<div class=row><b class=grow>'+t(c.metric)+'</b><small>'+t('合成数据 · 无量纲或计数|Synthetic · index or count')+'</small></div>'+c.ab.map((v,i)=>'<div class=reading style="opacity:'+(i===ab?1:.64)+'"><b>'+'AB'[i]+'</b><div class=bar><div class="'+(i?'second':'')+'" style="width:'+v/Math.max(...c.ab)*92+'%"></div></div><span>'+v+'</span></div>').join('')
 build(c.id,ab)
}
function evidence(){return c.nodes.map((v,i)=>'<p><b>'+t(v)+'</b>　'+(s.seen.includes(i)?t(c.notes[i]):t('尚未查看|Unseen'))+'</p>').join('')}
function result(){return '<div class=good>'+t(c.desc)+'<br><strong>C　'+t(c.cm||c.metric)+'　'+c.c[s.v]+'</strong></div>'}
function panel(){
 let n=s.step,h='<div class=row><b class=grow>'+t(phases[n])+'</b><span class=mark>'+(n===4?'✓':(n+1)+' / 4')+'</span></div><div class=steps>'+[0,1,2,3].map(i=>'<i class="'+(i<=n?'done':'')+'"></i>').join('')+'</div><h2>'+t(c.title)+'</h2>'
 if(n===0){
 h+='<p class=sub>'+t('点场景中的三个标注，核对 A、B 记录。|Inspect three labels to compare A and B.')+'</p>'
 h+=c.nodes.map((v,i)=>{let seen=s.seen.includes(i);return btn('tag'+i,'<em>'+(seen?'✓':i+1)+'</em><div>'+t(v)+'<small>'+(seen?t(c.notes[i]):t('点击查看|Inspect'))+'</small></div>','evidence '+(seen?'open':''))}).join('')
 h+=btn('start',t('判断证据|Assess')+'　'+s.seen.length+'/3 →','primary full','',s.seen.length<3?'disabled':'')
 }else{
 h+='<details '+(n===1?'open':'')+'><summary>'+t('现场记录|Observations')+'</summary>'+evidence()+'</details>'
 if(n>=2)h+='<p class=good>'+t(c.a[0])+(n>=3?'<br>'+t(c.ret[0]):'')+'</p>'
 if(n>=3)h+=result()
 if(n<4){
 h+='<h3>'+t([null,c.q,'下一步，选哪组对照？|Which comparison next?','哪句可以写进记录？|Which statement belongs in the log?'][n])+'</h3>'
 let opts=n===1?c.a:n===2?c.ret:[c.out[s.v],c.out[1-s.v],'已证明整机符合标准|Product compliance proven']
 h+=s.order.map((j,i)=>btn('pick'+j,'<em>'+'ABC'[i]+'</em>'+t(opts[j]),'option '+(j===wrong?'wrong':''))).join('')
 if(feedback)h+='<div class=warn>'+t(feedback)+' '+t('再选一次。|Try again.')+'</div>'
 }else{
 h+='<h3>'+t(c.out[s.v])+'</h3><p>'+t(c.next)+'</p><p class=sub>'+t('本轮改选次数|Revisions')+' '+s.miss+'</p>'+btn('record',t('查看记录与补充笔记|Review and annotate'),'full sel')+btn('next',t('下一关|Next case')+' →','primary full')+btn('again',t('换一组数据重练|Retry with new data'),'full')
 }}
 if(volatile)h+='<small>'+t('存储不可用，仅本页有效。|Storage unavailable. Session only.')+'</small>'
 $('aside').innerHTML=h
}
function advance(){
 s.step++;s.order=[0,1,2]
 for(let i=2;i;i--){let j=Math.floor(Math.random()*(i+1));[s.order[i],s.order[j]]=[s.order[j],s.order[i]]}
 feedback='';wrong=-1;if(s.step===4)s.done=true
 save();render()
 if(innerWidth<=900)$('aside').scrollIntoView()
}
function scope(){return '<h3>'+c.std+'</h3><p>'+t(c.scope)+'</p><a target="_blank" rel="noopener noreferrer" href="https://webstore.iec.ch/en/publication/'+c.url+'">'+t('IEC 官方摘要（联网）↗|IEC summary (online) ↗')+'</a><p>'+t('方法范围参考。题目、场景、波动和判断均为教学假设，不含标准限值。产品适用版次及判据需另核。医疗设备还需核对基本安全与基本性能。|Method scope only. Cases, variability and decisions are synthetic. Verify product editions and criteria separately, including basic safety and essential performance for medical equipment.')+'</p><a target="_blank" rel="noopener noreferrer" href="https://webstore.iec.ch/en/publication/2590">IEC 60601-1-2:2014 ↗</a><p>'+t('模拟手接线待确认 · 非比例。未纳入评分。请勿按图搭台。|Artificial hand wiring unconfirmed · not to scale. Excluded from grading. Do not replicate.')+'</p>'}
function modal(type){
 let h='',title=''
 if(type==='dir'){title='训练目录|Cases';h=cases.map((x,i)=>btn('case'+i,'<b>'+x.id+'</b> '+t(x.name)+'<span class=grow></span>'+(data.s[x.id]?.done?'✓':t(phases[data.s[x.id]?.step||0])),'option '+(i===data.i?'sel':''))).join('')}
 if(type==='std'){title='适用范围|Scope';h=scope()}
 if(type==='guide'){
 title='组件解说|Guide'
 h=tabs(['L1 入门|L1 Intro','L2 布置|L2 Setup','L3 原理|L3 Why','L4 复盘|L4 Review'],layer,'layer')
 if(layer===0)h+='<p>'+t(['RE','CE'].includes(c.id)?'观察样机向外产生的骚扰，先核对背景和工作模式。|Check outgoing disturbance against background and mode.':'观察受扰期间的功能变化，区分主机表现和监视链路。|Check function under disturbance and separate host from readout.')+'</p><p>'+t(details[c.id][2])+'</p>'+c.nodes.map((v,i)=>btn('tag'+i,t(v),'option')).join('')
 if(layer===1)h='<p>'+h+'</p>'+evidence()+'<small>'+t('示意布局只标注证据位置，未画完整路径。|Schematic evidence locations. Paths incomplete.')+'</small>'
 if(layer===2)h+=tabs(['通俗理解|Intuition','物理机制|Physics','标准依据|Standard'],sub,'sub')+(sub===2?scope():'<p>'+t(sub?c.physics:c.simple)+'</p>')
 if(layer===3)h+=s.step>=3?'<p>'+t(c.ret[0])+'</p>'+result()+(s.step===4?t(c.next):''):t('完成复测选择后查看。|Available after retest selection.')
 }
 if(type==='record'){
 title='练习记录|Practice log'
 h='<b>'+c.id+' · '+t(phases[s.step])+'</b><p>'+t('合成数据|Synthetic')+' · '+t(c.metric)+' A '+c.ab[0]+' / B '+c.ab[1]+'</p>'+evidence()+(s.step>=3?'<p>'+t(c.ret[0])+'</p>'+result():'')+(s.step===4?t(c.out[s.v])+'<p>'+t(c.next)+'</p>':'')+'<p>'+t('改选次数|Revisions')+' '+s.miss+'</p><textarea rows=3 maxlength=800 placeholder="'+t('本关笔记，自动保存在当前浏览器|Case notes saved in browser')+'"></textarea><small>'+t('重练保留笔记与通关标记，替换本轮数据。|Retry keeps notes and completion, replaces this round.')+'</small>'
 }
 dlg.innerHTML='<div class=row><strong class=grow>'+t(title)+'</strong>'+btn('close','','','close','aria-label="Close"')+'</div>'+h
 if($('textarea')){$('textarea').value=s.note||'';$('textarea').oninput=e=>{s.note=e.target.value;save()}}
 if(!dlg.open)dlg.showModal()
}
document.addEventListener('click',e=>{
 let a=e.target.closest('button')?.dataset.a;if(!a)return
 let i=+a.slice(-1)
 if(a==='fixes'){location.href=location.pathname+'?mode=practice'+(data.en?'&lang=en':'');return}
 if(a==='close')return dlg.close()
 if(a==='lang'){data.en=!data.en;save();render();return}
 if(a==='play'){playing=!playing;frame();return}
 if(a.startsWith('view'))return view([2,0,-1,1][i])
 if(a.startsWith('ab')){playing=false;ab=i;frame();return}
 if(a.startsWith('layer')){layer=i;return modal('guide')}
 if(a.startsWith('sub')){sub=i;return modal('guide')}
 if(a.startsWith('case')||a==='next'||a==='again'){
 dlg.close()
 if(a==='again')data.s[c.id]={step:0,seen:[],v:1-s.v,miss:0,done:s.done,note:s.note}
 else data.i=a==='next'?(data.i+1)%5:i
 layer=sub=0;load();scrollTo(0,0);return
 }
 if(a.startsWith('tag')){
 dlg.close();playing=false;active=i
 if(!s.seen.includes(i))s.seen.push(i)
 save();render()
 if(s.step>0)modal('record')
 else if(innerWidth<=900&&s.seen.length===3)$('aside').scrollIntoView({block:'nearest'})
 return
 }
 if(a==='start')return advance()
 if(a.startsWith('pick')){
 if(i===0)return advance()
 s.miss++;wrong=i
 feedback=s.step===1?c.why[i-1]:s.step===2?c.bad[i-1]:i===2?'单次对照没有覆盖产品判据。|One comparison cannot establish compliance.':'该说法与 C 的独立记录或匹配对照不符。|This conflicts with C or the matched control.'
 save();panel();$('.warn').scrollIntoView({block:'nearest'});return
 }
 modal(a)
})
load()
setInterval(()=>{if(playing&&!dlg.open&&!document.hidden){ab=1-ab;frame()}},3200)

}
