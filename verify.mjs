import assert from 'node:assert/strict'
import fs from 'node:fs'
import {methods} from './methods.js'
import {missions} from './missions.js'
import {groups} from './families.js'
import {sources} from './sources.js'
import {benches} from './sandbox.js'
import {newRound,canReport,finish,observations,verdict} from './trials.js'
const t=x=>x.split('|')[0]
function bilingual(v,label){
 const a=v.split('|')
 assert.equal(a.length,2,label+' '+v)
 assert(/[\u4e00-\u9fa5]/.test(a[0])&&a[1].length>1&&!/[\u4e00-\u9fa5]/.test(a[1]),v)
}
assert.equal(missions.length,60)
assert.equal(groups.length,13)
assert.equal(new Set(missions.map(x=>x.id)).size,missions.length)
assert.equal(new Set(missions.map(x=>x.title)).size,missions.length)
assert.equal(new Set(missions.map(x=>x.primary.id)).size,Object.keys(methods).length)
let tests=0,combinations=0,totals=[0,0,0,0]
for(const g of groups){
 const cases=missions.filter(x=>x.group===g.id)
 assert(cases.length>=4)
 for(const text of [g.name,g.match,g.scope,g.review,g.metric,...g.nodes])bilingual(text,g.id)
}
for(const m of Object.values(methods)){
 for(const prop of ['title','change','clue','plain','physics','risk','side'])bilingual(m[prop],m.id)
 for(const k of m.refs)assert(sources[k],m.id+' '+k)
 assert(benches.some(x=>x.ids.includes(m.id)),m.id)
}
for(const v of Object.values(sources)){
 assert.equal(new URL(v.url).protocol,'https:')
 assert(!v.url.includes('?'),v.url)
 bilingual(v.note,v.title)
}
for(const m of missions){
 assert.equal(new Set(m.choices).size,3,m.id)
 assert(m.choices.every(k=>methods[k]))
 for(const text of [m.metric,m.title,...m.notes,m.why,m.contrast])bilingual(text,m.id)
 const outcomes=new Set()
 let s
 for(let i=0;i<4;i++){
  s=newRound(m,s)
  assert.equal(s.round,i)
  assert(!canReport(m,s))
  assert.deepEqual(new Set(s.order),new Set(m.choices))
  s.tried=m.choices.slice(1)
  assert(!canReport(m,s))
  s.tried.push(m.primary.id)
  assert(canReport(m,s))
  for(const k of s.order){
   const a=observations(m,i,k)
   assert.deepEqual(a,observations(m,i,k))
   assert([...a.values,...a.cost].every(v=>v>=0&&v<=100))
   let [x,y,z]=a.values,[q,r]=a.cost
   const code=z<x-3||z>x+3?2:y>=x-3?3:r>q+3?1:0
   assert.equal(a.result,code)
   if(k===m.primary.id){outcomes.add(code);totals[code]++}
   tests++
  }
  finish(m,s)
  assert.equal(s.log.length,i+1)
 }
 assert.equal(outcomes.size,4)
}
assert.equal(verdict([60,57,63],[20,21,20]),3)
assert.equal(verdict([60,56,63],[20,23,20]),0)
assert.equal(verdict([60,56,63],[20,24,20]),1)
assert.equal(verdict([60,56,64],[20,24,20]),2)
for(const b of benches){
 for(const k of b.refs)assert(sources[k])
 const product=b.controls.reduce((res,row)=>res.flatMap(prefix=>row.slice(1).map((_,i)=>prefix.concat(i))),[[]])
 for(const cfg of product){
  const [svg,readings,feedback]=b.fn(cfg,t)
  assert(svg&&!/undefined|NaN|Infinity/.test(svg))
  for(const [name,v] of readings)assert(Number.isFinite(v)&&v>=0&&v<101,name+v)
  bilingual(feedback,b.name)
  combinations++
 }
}
let html=fs.readFileSync('审阅/index.html','utf8')
assert(html.includes('Permission is hereby granted'))
assert(!html.includes('/*APP*/')&&!html.includes('/*EXTRA*/'))
assert(!/(E:|C:)[\\/](Projects|Users|GitHub)|<script\s+src=|<link[^>]+href="https?:|drive\.google\.com/.test(html))
console.log(JSON.stringify({cases:missions.length,groups:groups.length,methods:Object.keys(methods).length,engineeringSources:Object.keys(sources).length,profiles:tests,conclusions:totals,sandboxes:benches.length,controlCombinations:combinations},null,2))
import {packs,freshQuiz,complete,score} from './assessment.js'
assert.equal(packs.length,groups.length)
for(const p of packs){
 bilingual(p.title,p.group)
 assert.equal(p.rows.length,3)
 for(const x of p.rows){
  assert(missions.some(m=>m.id===x.link&&m.group===p.group))
  for(const prop of ['action','evidence','reason'])bilingual(x[prop],p.group)
 }
}
let previous
for(let i=0;i<100;i++){
 const q=freshQuiz(previous)
 assert.equal(new Set(q.deck.map(x=>x.group)).size,13)
 assert(!complete(q))
 for(const x of q.deck){
  if(previous)assert.notEqual(x.index,previous.deck.find(a=>a.group===x.group).index)
  assert.equal(new Set(x.order).size,3)
  x.answer=x.index
 }
 assert.equal(score(q),13)
 assert(complete(q))
 previous=q
}
console.log('Blind assessment: 39 records, 100 randomized rounds OK')
import {exercises,checkTargets} from './exercises.js'
const solutions=[]
for(const [idx,b] of benches.entries()){
 const [start,locked,limits,question,hint]=exercises[idx]
 bilingual(question,b.name);bilingual(hint,b.name)
 const configs=b.controls.reduce((res,row)=>res.flatMap(prefix=>row.slice(1).map((_,i)=>prefix.concat(i))),[[]])
 assert(!checkTargets(idx,start,b.fn(start,t)[1]),b.name+' starts solved')
 const wins=configs.filter(c=>locked.every(i=>c[i]===start[i])&&b.fn(c,t)[1].every(([,v],i)=>Math.round(v)<=limits[i]))
 assert(wins.length>0,b.name+' unsolved')
 assert(wins.every(c=>checkTargets(idx,c,b.fn(c,t)[1])))
 solutions.push(wins[0])
}
console.log('Solutions checked',solutions)
