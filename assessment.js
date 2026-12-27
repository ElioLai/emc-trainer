import {shuffle} from './trials.js'
// Same symptom, three independently authored evidence records. One per test in each assessment.
export const packs=[]
function pack(group,title,...rows){
 packs.push({group,title,rows:rows.map(([evidence,action,reason,link])=>({evidence,action,reason,link}))})
}
pack('RE','某个高频峰在改版后抬升|A new high-frequency peak',
 ['固定模式，整束净电流与远处读数一起变化。机盖接触记录稳定。|At fixed mode, net cable current follows the distant peak. Lid contacts stable.',
 '比较同线位的整束磁环|Compare a bundle ferrite at fixed routing',
 '电缆共模有同步证据，仍需看邻频与重复性。|The cable mode is corroborated. Recheck nearby bands and repeatability.','RE1'],
 ['同一根线的电流不变，远端峰随门盖重新装配而改变。近场热点沿缝延伸。|Cable current is steady. Refitting the lid shifts the peak. Near-field pickup follows the seam.',
 '只比较门盖导电搭接|Compare lid bonding alone',
 '装配和局部热点共同指向缝隙。只加磁环会漏掉主要证据。|Assembly and pickup point to the seam. A core alone misses that lead.','RE3'],
 ['A 是待机旧板，B 是运行新板。相同模式的对照还没做。|A is an idle old board. B is a running new board. No matched run.',
 '先补同模式、同布置对照|Obtain a mode- and layout-matched pair',
 '模式和板版次同时变动，现有峰差不能归给改版。|Mode and revision both changed. The revision alone cannot explain the comparison.','RE6'])
pack('CE','接收机有一条突出的谱线|A prominent receiver line',
 ['已校正分离记录显示两线电流相反，整束净电流低。|Calibrated separation shows opposing currents and a low bundle sum.',
 '比较差模输入滤波|Compare differential input filtering',
 '反向分量主导。整束磁环可能几乎看不到它。|The opposing component dominates. A bundle core may barely see it.','CE1'],
 ['反向分量低，整束电流强，端口两线对参考体同向变化。|Weak opposing term. Strong bundle current and common movement to reference.',
 '评估兼容的共模扼流圈|Evaluate a compatible common-mode choke',
 '同向分量指向共模，同时要复核漏感和带载表现。|Common current dominates. Check leakage inductance and loaded behaviour.','CE2'],
 ['无样机贡献的匹配背景与运行谱线同量级。辅助电源一直开启。|Matched background excluding EUT is comparable. An auxiliary supply runs throughout.',
 '先分离辅助源的背景贡献|Isolate auxiliary background first',
 '背景已经足以形成误判，不能马上选择样机滤波器。|The background confounds attribution. A product filter is premature.','CE4'])
pack('ESD','事件中远端黑屏|Remote blackout at an event',
 ['本机持续出数，启动计数未增加。监视接收端单独记到链路丢失。|Local output continues without reboot. Monitor records independent link loss.',
 '核对监视链路，保留本机记录|Check monitoring and retain local evidence',
 '远端看不见不代表主机重启，也不能忽略监视中断。|Loss of visibility does not establish reboot. Keep the interruption on record.','ESD1'],
 ['主机仍工作。间接事件时两个壳段压差先升高，随后面板掉线，供电轨稳定。|Host stays active. Across a chassis joint, voltage rises before panel loss on an indirect event. Rails stable.',
 '比较机壳高频搭接|Compare RF chassis bonding',
 '有先后顺序的机壳压差线索，比单看黑屏更有用。|The preceding chassis voltage is more informative than blackout alone.','ESD3'],
 ['事件后黑屏不恢复，记录同时提示异常发热和潜在损伤。|Persistent blackout with abnormal heating and suspected damage.',
 '停用并转交合格人员评估|Stop use and refer for qualified evaluation',
 '出现疑似损伤，应先停止，不再把该样机用于重复对照。|Suspected damage takes priority. Do not reuse this sample for another comparison.','ESD1'])
pack('EFT','脉冲群期间数据中断|Data gaps during bursts',
 ['芯片本地电压先跌落，随后欠压启动。上游输出稳定。|Local voltage falls before brownout restart. Upstream supply steady.',
 '检查局部供电去耦|Review local decoupling',
 '上游稳定并未排除局部电压扰动。|A steady upstream rail cannot rule out a local dip.','EFT2'],
 ['主机连续运行，线束位置影响远端丢包，错误随平行段长度变化。|Host continues. Remote loss follows parallel harness length.',
 '区分相邻布线耦合|Investigate adjacent-route coupling',
 '监视链也会被扰动。先分离它和控制线的相互影响。|The monitor can pick up bursts. Isolate control-line coupling.','EFT3'],
 ['接口已标出缺帧，应用却把旧时间戳当实时读数显示。|The port flags a lost frame. The app presents a stale timestamp as live.',
 '审查数据时效和失效提示|Review data freshness and invalid flags',
 '物理受扰仍要查，但错误状态必须先能被识别。|Check physical pickup too, but ensure invalid state is recognized.','EFT4'])
pack('CS','射频事件中读数漂移|Drifting readout under conducted RF',
 ['输入两臂高频几乎相等，直流误差出现在放大级后，输出平均无效。|RF is equal at both inputs. DC error starts after the amplifier and survives averaging.',
 '比较放大前的射频衰减|Compare pre-amplifier rejection',
 '整流后直流偏差已经进入信号带，输出端很难区分。|Rectification can move error into the wanted band.','CS1'],
 ['两臂网络时间常数不同，增益级之前就有差模信号。|Mismatched time constants create a differential component before gain.',
 '复核差分两臂匹配|Check differential arm matching',
 '差值在非线性环节以前就出现，应先核对传递路径。|The difference begins before nonlinear conversion. Check both paths first.','CS2'],
 ['只有远端采集漂移。独立通道和本机记录都稳定，但通道共用辅助电源。|Only remote acquisition drifts. Local and independent readings agree, but monitors share auxiliary power.',
 '先排查采集与共享路径|Check acquisition and shared paths first',
 '还不能证明实际输出改变，要核对测量链独立性。|Actual output drift remains unproven. Verify channel independence.','CS4'])
pack('RS','某个面向出现显示异常|Display upset on one face',
 ['固定面向，线束方向变化时净电流和故障一起改变。|At one face, bundle current and faults track cable angle.',
 '回到原布置对照共模抑制|Compare CM treatment on the original route',
 '改变线位能帮助定位，正式对照仍需可比布置。|Cable pose guides diagnosis. Keep a matched layout for comparison.','RS2'],
 ['线束净电流低，面板缝局部拾取突出。门盖垫片有缺口。|Low cable current. Local pickup at a panel seam and a gasket gap.',
 '比较面板接缝搭接|Compare panel seam bonding',
 '局部证据支持接缝路径，还要复查不同极化。|The seam has local evidence. Recheck polarizations.','RS1'],
 ['对比图 A 和 B 同时换了极化和受试面，缺少原方向记录。|Both polarization and face changed between A and B. Original direction absent.',
 '补一组固定极化的面向对照|Match polarization when comparing faces',
 '两项一起改变，就分不清哪个是敏感因素。|Two simultaneous changes obscure the sensitive factor.','RS1'])
pack('PROX','邻近发射时告警异常|An alarm changes near a transmitter',
 ['本机报警准时，无线端延迟与同信道重传同步。|Local alarm timely. Remote delay tracks co-channel retries.',
 '独立评价无线共存与延时|Assess coexistence and latency',
 '业务拥塞需要单独评估，不能替代功能抗扰度。|Assess contention separately from functional immunity.','PROX2'],
 ['无线链路未启用时仍出现音频噪声，形状跟发射包络一致。|Noise follows the envelope even when the product radio is inactive.',
 '比较音频前端抗射频设计|Review RF immunity at audio input',
 '即便没有无线数据传输，模拟输入仍可能整流。|Analog rectification can occur without data traffic.','PROX1'],
 ['本机提示画面闪动，无线传输正常。边框搭接压差与闪动同步。|Local display flickers. Wireless traffic is fine. Bezel voltage tracks the flicker.',
 '核对边框的高频连接|Check bezel RF bonding',
 '优先查机壳边界。修改无线重试无法解释局部压差。|Review the enclosure boundary. Retries cannot explain local voltage.','PROX4'])

pack('SUR','浪涌后的记录需要复核|Review a surge archive',
 ['受影响样机疑似过热且不能恢复，档案尚未隔离。|Unit may be overheating and has not recovered. Record not yet isolated.',
 '停用，保全记录并评估损伤|Stop, preserve records and assess damage',
 '疑似损伤优先处置。后续只能讨论独立的虚拟副本。|Suspected damage takes priority. Use independent virtual copies for discussion.','SUR2'],
 ['只读设计副本。相同波形下，保护器件在电流能力内，但钳位电压超过后级设计窗口。|Read-only design clone. Current within pulse rating but clamp voltage exceeds downstream design window.',
 '复核钳位与后级耐受窗口|Review clamp and load compatibility',
 '功率额定值无法说明后级残压是否合适。|Power rating alone cannot establish residual compatibility.','SUR1'],
 ['两份虚拟器件档案标称峰值功率相同，采用的持续时间和源条件不同。|Two virtual components share peak power but differ in duration and source conditions.',
 '归一波形和源条件后比较分流|Match waveforms and sources before comparing currents',
 '不同脉冲下的额定功率无法直接排优劣。|Unlike pulse ratings cannot be ranked directly.','SUR2'])
pack('DIP','供电波动后又出现启动画面|A restart near a power dip',
 ['重载在恢复前就跌出能量窗口，轻载保持。|Heavy load exhausts energy before recovery. Light load holds.',
 '复核可用储能与负载|Check available energy and load',
 '失效在跌落期间，延迟启动无法补足能量。|Failure begins during the dip. Delay cannot supply energy.','DIP1'],
 ['供电恢复后，辅助轨尚未就绪就释放复位。第二次启动正常。|Reset releases before the auxiliary rail is ready. Second boot succeeds.',
 '核对就绪与复位释放次序|Check readiness and reset sequence',
 '恢复次序直接影响外设初始化。|Recovery order affects peripheral initialization.','DIP2'],
 ['已撑过中断，补电电流突然升高后出现第二次欠压。|The unit rides through, then a recharge spike precedes a second undervoltage.',
 '比较补电限流与再充时间|Compare recharge limit and refill time',
 '补电冲击可能是第二次跌落起因，还要保留下次恢复能力。|Recharge may cause the second drop. Check readiness for another event.','DIP3'])
pack('PFMF','出现工频误差|Power-frequency error appears',
 ['方向固定，张开的传感往返线比紧邻配对样件误差高。|Same axis. Separated sensor leads show more error than a tight pair.',
 '比较有效环面积|Compare effective loop area',
 '时变磁通与回路相交，配对能改变拾取。|Changing flux threads the loop. Pairing changes its area.','PFMF1'],
 ['两路磁敏元件的目标信号方向相反，外场偏移却近似相等。|Opposite desired signals across sensors but nearly equal stray offsets.',
 '评估差分磁感测|Evaluate differential sensing',
 '共同偏移有机会在差值中减小，仍要验证失配。|Common offsets can cancel in the difference. Check mismatch.','PFMF2'],
 ['本机与光学记录一致，只有采集线靠近引出区域时辅助读数异常。|Local and optical records agree. Only the auxiliary lead near the feed shows error.',
 '排查辅助监视回路|Check the auxiliary monitor loop',
 '尚不能把采集误差算作受试设备的故障。|The monitor error is not yet attributable to the unit.','PFMF4'])
pack('MAG','靠近局部线圈时功能下降|Function degrades near a local loop',
 ['更换金属背板以后，无扰读距也下降。线圈谐振点已有偏移。|New metal backing. Quiet range fell and antenna resonance shifted.',
 '先恢复功能天线基线|Recover the functional antenna baseline',
 '正常功能已经改变，先区分失谐和抗扰度。|Separate pre-existing detuning from immunity.','MAG1'],
 ['基线稳定。局部场移近往返线分开区域时引起尖峰，移近传感器本体反而弱。|Stable baseline. Stronger spikes near separated leads than the sensor body.',
 '比较紧凑线对布局|Compare paired routing',
 '局部敏感区与感应回路位置吻合。|The affected area matches the pickup loop.','MAG2'],
 ['差分元件能抵消均匀场，但局部干扰源更靠近其中一个磁敏点。|Differential elements reject uniform fields. A local source is closer to one sensor.',
 '比较内部分区，核对场梯度|Review internal spacing and gradient',
 '局部场不再是两个通道共同的量。|Local field is no longer a common quantity.','MAG3'])
pack('HAR','低次谐波偏高|Elevated low harmonics',
 ['每半周只在波峰附近发生明显的充电脉冲。|Narrow charging pulses at each half-cycle crest.',
 '评估输入电流整形|Review input current shaping',
 '先改取电形状，高频磁环对这种基波周期现象针对性弱。|Look at line current shape. An RF core is poorly targeted.','HAR1'],
 ['独立采集确认畸变集中在过零换相附近，其余电流跟踪良好。|Independent trace confirms distortion at commutation near zero. Otherwise good tracking.',
 '比较过零控制|Compare zero-crossing control',
 '局部换相异常与整段电流变窄不同。|Local commutation distortion differs from narrow crest charging.','HAR3'],
 ['独立记录无尖峰，但控制采样与开关边沿重合，随后指令抖动。|Independent trace clean. Samples coincide with edges before the command jitters.',
 '核对反馈采样窗口|Review feedback sampling',
 '错误反馈发生在控制输出变化前。|False feedback precedes changing control output.','HAR2'])
pack('FLI','记录到供电电压波动|Supply voltage fluctuations',
 ['两个辅助机构的启动总是重合，各自单独动作时压降较小。|Two auxiliary starts coincide. Individual drops are smaller.',
 '比较允许的错峰调度|Compare permitted staggering',
 '先分离重叠影响，复核变化次数和任务时限。|Isolate overlap. Recheck event count and deadlines.','FLI2'],
 ['只有一台电机，单次启动时电流陡增，运行中无明显波动。|One motor. A large current step only at startup.',
 '比较启动斜坡并复核转矩|Compare a ramp and verify torque',
 '对单次冲击要保留起动能力的检查。|Reducing a step still requires starting capability.','FLI1'],
 ['总能量相近，同一加热器启停更频繁，单次电压变化几乎不变。|Same heater and similar energy. More cycles with similar individual changes.',
 '检查负载周期与完整观察窗|Review cycling over the full window',
 '单次变化不足以判断反复波动的影响。|A single change cannot represent repeated fluctuation.','FLI3'])
export function freshQuiz(previous){
 const deck=shuffle(packs).map(p=>{
  const prev=previous?.deck.find(x=>x.group===p.group)
  return {group:p.group,index:shuffle([0,1,2].filter(i=>i!==prev?.index))[0],order:shuffle([0,1,2])}
 })
 return {deck,round:(previous?.round||0)+1}
}
export const item=x=>packs.find(p=>p.group===x.group)
export const score=q=>q.deck.filter(x=>x.answer===x.index).length
export const complete=q=>q.deck.every(x=>Number.isInteger(x.answer))
export function quizPage(q,t,btn){
 const index=q.deck.findIndex(x=>!Number.isInteger(x.answer)||!x.next)
 const progress=q.deck.map(x=>'<i class="'+(!Number.isInteger(x.answer)?'':x.answer===x.index?'pass':'miss')+'"></i>').join('')
 const h='<div class=quizRow>'+t('第|Round')+' '+q.round+' '+t('轮 · 已答|· Answered')+' '+q.deck.filter(x=>Number.isInteger(x.answer)).length+' / '+packs.length+'</div><div class=quizProgress>'+progress+'</div>'
 if(index<0){
  const mistakes=q.deck.filter(x=>x.index!==x.answer)
  return h+'<h2>'+t('首选正确|Correct on first try')+'　'+score(q)+' / '+packs.length+'</h2><p>'+t('每项抽取一种证据组合，新一轮会换线索。结果只用于个人练习。|One evidence set per test. New rounds change the clues. For practice only.')+'</p>'+btn('quizAgain',t('换一套线索|Try new evidence'),'full primary')+
   (mistakes.length?'<h3>'+t('需要复盘|Review')+'</h3>'+mistakes.map(x=>{
    const p=item(x),a=p.rows[x.index]
    return '<details class=clues><summary>'+p.group+'　'+t(p.title)+'</summary><p>'+t(a.evidence)+'</p><p>'+t('当时选择 · |Your choice · ')+t(p.rows[x.answer].action)+'</p><p><b>'+t(a.action)+'</b>　'+t(a.reason)+'</p>'+btn('go:'+a.link,t('练习|Practice')+' '+a.link,'sel','arrow')+'</details>'
   }).join(''):'')
 }
 const x=q.deck[index],p=item(x),a=p.rows[x.index],answered=Number.isInteger(x.answer)
 return h+'<h2>'+t(p.title)+'</h2><p class=sub>'+t('合成档案 · 哪一步最有依据？只记第一次选择。|Synthetic record. Which next step is best supported? First choice counts.')+'</p><div class=proposal>'+t(a.evidence)+'</div>'+
 x.order.map((i,n)=>btn('quizPick:'+i,'<em>'+'ABC'[n]+'</em>'+t(p.rows[i].action),'option quizOpt '+(answered?(i===x.index?'correct':i===x.answer?'wrong':''):''),'',answered?'disabled':'')).join('')+
 (answered?'<div class="'+(x.answer===x.index?'good':'warn')+'">'+t(x.answer===x.index?'证据吻合。|Supported. ':'这个方向证据不足。|Insufficient support. ')+t(a.reason)+(x.answer===x.index?'':'<p>'+t('你选的方向更符合以下记录。|Your choice would fit this evidence instead.')+' '+t(p.rows[x.answer].evidence)+'</p>')+'</div>'+btn('quizNext',t(index===packs.length-1?'查看结果|Results':'下一题|Next'),'primary full','arrow'):'')
}

