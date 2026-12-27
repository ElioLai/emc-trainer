// Scripted synthetic observations, not a circuit solver. No real units or acceptance limits.
// We store only the round. Replaying the same row never rerolls the result.
export const dispositions = [
 ['保留候选，扩展验证|Keep as candidate and extend checks','问题指数下降，代价未明显升高，还原也回到原水平。仅支持本次对照。|Symptom lower, cost stable, restore matches. Support is limited to this comparison.'],
 ['改善伴随代价，退回优化|Benefit with a penalty. Revise the design','目标虽有改善，但副指标恶化，不能直接采用。先找回功能与安全裕量。|The target improved but the second indicator worsened. Recover function and safety margin before adoption.'],
 ['还原未复现，重建基线|Restore failed. Rebuild the baseline','还原后仍和原样相差很大。核查热状态、模式、位置和记录同步，再做对照。|The original level did not return. Review temperature, mode, position and timing before repeating.'],
 ['差异落在波动内，换线索|Within spread. Pursue another lead','目标读数变化与重复波动相当，当前方案未显示明确收益。保留原始记录，复核路径。|The observed change fits repeat variation. Keep the raw record and revisit the path.']
]
export const verdict=(values,cost)=>{
 if(Math.abs(values[2]-values[0])>3)return 2
 if(values[0]-values[1]<=3)return 3
 return cost[1]-cost[0]>3?1:0
}
export function observations(m,round,methodId){
 const slot=m.choices.indexOf(methodId)
 if(slot<0)throw Error('Unexpected candidate')
 const key=[...m.id].reduce((sum,ch)=>sum+ch.codePointAt(0),0)
 const j=(key+round*13)%17
 const base=72+j,side=12+(j+slot*4)%9
 // Every matched hypothesis encounters all four outcomes over four consecutive rounds.
 const type=slot===0?((m.id==='RE1'?0:m.id==='RE2'?1:key%4)+round)%4:
  slot===2?3:[3,1,3,3][(key+round)%4]
 const drop=type===3?j%5-2:(slot===1?12:32)+j%9
 const values=[base,base-drop,type===2?base-18-j%7:base+1-j%3]
 const cost=[side,type===1?side+27+(j%10):side+1-j%3,side+j%3-1]
 const result=verdict(values,cost)
 return {values,cost,result}
}
export function shuffle(items){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function newRound(m,old){
 return {round:old?old.round+1:0,step:0,seen:[],tried:[],focus:null,mode:'',errors:[],
  order:shuffle(m.choices),options:shuffle([0,1,2,3]),complete:old?.complete||0,note:old?.note||'',log:old?.log||[]}
}
export const canReport=(m,s)=>s.tried.includes(m.choices[0])&&s.tried.length>=2
export function finish(m,s){
 const best=m.choices[0],result=observations(m,s.round,best).result
 s.step=4;s.complete++;s.focus=best
 s.log=[{round:s.round,tried:s.tried.slice(),errors:s.errors.slice(),result},...s.log].slice(0,4)
}

