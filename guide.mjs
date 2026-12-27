import fs from 'node:fs'
import {methods,methodGroups} from './methods.js'
import {missions} from './missions.js'
import {groups} from './families.js'
import {sources} from './sources.js'
const zh=x=>x.split('|')[0]
const keys=Object.keys(sources)
const link=(id,text)=>'<a href="index.html?lab='+id+'&amp;lang=zh">'+text+' ↗</a>'
const ref=id=>'<a class=ref href="#ref-'+id+'">['+(keys.indexOf(id)+1)+']</a>'
const head=(id,title,sub)=>'<div class=head id="'+id+'"><div class=small>EMC Lab　 /　整改速查</div><h2>'+title+'</h2><p>'+sub+'</p></div>'
const group=(name,title,sub,content)=>'<section data-name="'+name+'">'+head(name,title,sub)+content+'<p class=tail>合成培训案例 · 只作方案评审练习 · 独立核对安全与合规</p></section>'
const cards=groups.map(g=>{
 const a=missions.filter(x=>x.group===g.id)
 const chunks=a.length>4?[a.slice(0,Math.ceil(a.length/2)),a.slice(Math.ceil(a.length/2))]:[a]
 return chunks.map((chunk,j)=>group(g.id+(j?'-2':''),g.id+'　'+zh(g.name)+(j?' · 续':''),zh(g.match),
 chunk.map(x=>'<article><div class=row><h3>'+zh(x.title)+'</h3>'+link(x.id,'练习 '+x.id)+'</div><p><b>看证据</b>'+zh(x.why)+'</p><p><b>试一处</b>'+zh(x.primary.change)+'</p><p><b>查代价</b>'+zh(x.primary.risk)+'</p><small>'+zh(x.primary.title)+'　'+x.primary.refs.map(ref).join(' ')+'</small></article>').join('')+
 '<div class=rule><b>复测</b>'+zh(g.review)+'<br><a href="https://webstore.iec.ch/en/publication/'+g.url+'" target="_blank" rel="noopener noreferrer">'+g.std+' ↗</a>　'+zh(g.scope)+'</div>')).join('')
}).join('')
const toc=groups.map(g=>'<a href="#'+g.id+'">'+g.id+' '+zh(g.name)+'</a>').join('')
const refPages=Array.from({length:Math.ceil(keys.length/10)},(_,i)=>group('reading'+i,'原文索引 · '+(i+1),'外部链接需联网。厂商资料只说明机理与特定样件，数值、适用范围和判据不能直接转用。',
 keys.slice(i*10,i*10+10).map(id=>{const v=sources[id];return '<article id="ref-'+id+'"><a href="'+v.url+'" target="_blank" rel="noopener noreferrer">['+(keys.indexOf(id)+1)+'] '+v.author+' · '+v.title+' ↗</a><small>'+zh(v.note)+'</small></article>'}).join(''))).join('')
const lead=group('start','EMC 整改从哪里开始？','13 项试验　 /　60 个情境　 /　41 种措施　 /　'+keys.length+' 份工程资料',
 '<div class=rule>先确认现象和基线，再区分干扰源、传播路径与敏感端。同一模式只比较一处改动，同时保留原样、试改和还原记录。下文是虚拟评审练习，没有实际设备操作步骤。</div>'+
 [['整束线电流与远端峰同步','先分清共模和差模。若同向电流突出，可比较匹配频段的整束磁环。若是反向线间纹波，先查差模路径。','RE1','CE1'],
 ['机盖、开口或接头附近有热点','先分清泄漏来自壳缝、孔阵列还是屏蔽层入口，分别比较连续搭接、短开口和周向端接。不要一口气改三处。','RE3','RE9'],
 ['导通正常，快速事件仍有压差','接地先分职责。机壳看高频搭接，板内看本域回流，保护接地始终保留。禁止跨接隔离槽。','ESD3','RE6'],
 ['板上热点跟开关活动走','看热回路、过快边沿和寄生振铃。源头减弱后，再查效率、热和其他频段。','RE5','RE8'],
 ['设备受扰，显示或读数出错','先核对本机与独立通道。是供电、复位、接口还是采集链误读？不能用平均或冻结隐藏功能异常。','EFT2','CS1'],
 ['怀疑损伤、报警失效或隔离变化','先停用并交由合格人员评估。不可用保护接地或患者隔离作变量。医疗系统另核基本安全、基本性能和适用漏电要求。','SUR2','CE6']].map(([title,p,a,b])=>'<article><div class=row><h3>'+title+'</h3><span>'+link(a,a)+'　'+link(b,b)+'</span></div><p>'+p+'</p></article>').join('')+
 '<nav>'+toc+'</nav>')
const doc=`<!doctype html><html lang=zh><meta charset=utf-8><link rel="icon" href="data:,"><meta name=viewport content="width=device-width, initial-scale=1"><title>EMC Lab · 整改速查</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#eff4fa;font:15px/1.7 system-ui,"Microsoft YaHei",sans-serif;color:#183452}header,.row,nav{display:flex;align-items:center;gap:12px;flex-wrap:wrap}header{position:sticky;top:0;background:white;padding:14px 4vw;border-bottom:1px solid #deebfb}a,b{color:#0467c9;font-weight:600;text-decoration:none}a:hover{text-decoration:underline}a.ref{margin-left:4px}b{margin-right:12px}p{margin:5px 0}input,button,select{font:inherit;color:inherit;padding:7px 11px;border:1px solid #d4e2f4;border-radius:10px;background:white;max-width:100%}button{cursor:pointer;color:#0066c9}input{flex:1;min-width:175px;background:#f3f7fc}main{width:min(900px,100%);margin:auto}section{background:white;padding:35px 48px;margin:22px 0;border-radius:18px}h2{font-size:27px;line-height:1.3;margin:8px 0}h3{font-size:17px;margin:0}.row{justify-content:space-between}article{padding:16px 0;border-bottom:1px solid #e1eaf7;break-inside:avoid}small,.small,.head p,.tail{color:#59758e;font-size:13px;display:block}.small{font-weight:bold;color:#0067d0}.rule{margin:15px 0;padding:12px 17px;background:#edf6ff;border-radius:10px}nav{margin-top:16px;gap:8px 18px}nav a{font-size:13px}.tail{padding-top:16px}div[id],article[id],section{scroll-margin-top:90px}article:target{background:#ffeeca}
@media(max-width:640px){header{gap:5px;padding:9px 12px;font-size:13px}header a{order:-2}section{padding:20px;margin:8px 0;border-radius:0}header input{order:2;flex-basis:100%}h2{font-size:23px}header select{max-width:32vw}div[id],article[id],section{scroll-margin-top:110px}.row{gap:5px}}
@page{size:A4;margin:14mm 16mm 16mm;@bottom-right{content:counter(page)"  /  "counter(pages);font:9pt Arial;color:#57728e}}
@media print{header,#empty{display:none!important}body{background:white;font:11pt/1.52 "Microsoft YaHei",sans-serif}section{break-before:page;margin:0;padding:0;border-radius:0}section:first-child{break-before:auto}article{padding:7pt 0}h2{font-size:18pt}h3{font-size:12.5pt}p{margin:3pt 0}.rule{padding:8pt;background:#f0f7ff;print-color-adjust:exact}.small,small,.tail,.head p,nav a{font-size:9pt}.tail{padding-top:9pt}section[data-name=RE]{font-size:10.5pt;line-height:1.48}section[data-name^=reading]{font-size:10.5pt}section[data-name=CE-2]{font-size:11.5pt}section[data-name=start] article{padding:11pt 0}nav{gap:5pt 10pt}}
</style>
<header><a href=index.html>EMC Lab ↗</a><select aria-label="跳转项目"><option value=start>速查首页</option>${groups.map(g=>'<option value="'+g.id+'">'+g.id+' '+zh(g.name)+'</option>').join('')}<option value=reading0>原文索引</option></select><input type=search aria-label="按现象搜索" placeholder="按现象或措施检索，如磁环、复位、开口"><button id=clear>全部</button><button id=print>打印</button></header>
<main><p id=empty hidden>没有匹配项，请换一个关键词。</p>${lead+cards+refPages}</main>
<script>
const field=document.querySelector('input')
function refresh(q=''){
 field.value=q
 let found=0
 document.querySelectorAll('section').forEach(s=>{
 const whole=!q||s.querySelector('.head').textContent.toLowerCase().includes(q.toLowerCase())
 let n=0
 s.querySelectorAll('article').forEach(a=>{a.hidden=!whole&&!a.textContent.toLowerCase().includes(q.toLowerCase());if(!a.hidden)n++})
 s.hidden=!whole&&!n
 if(!s.hidden)found++
 })
 document.querySelector('#empty').hidden=!!found
}
field.oninput=()=>{refresh(field.value);scrollTo(0,0)}
function jump(id){refresh();document.getElementById(id)?.scrollIntoView()}
document.querySelector('select').onchange=e=>jump(e.target.value)
document.querySelector('#clear').onclick=()=>jump('start')
document.querySelector('#print').onclick=()=>window.print()
document.addEventListener('click',e=>{if(e.target.getAttribute('href')?.startsWith('#'))refresh()})
</script></html>`
fs.writeFileSync('审阅/整改速查.html',doc)

