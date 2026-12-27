import {changes} from './changes.js'
// One entry per mechanism. Each row is bilingual, the final line names engineering reading, not a rule.
export const methodGroups=['磁性器件与滤波|Magnetics & filters','屏蔽与接地|Shields & grounding','源头与布线|Source & routing','瞬态与接口|Transients & ports','功能与供电|Function & supply','传感与无线|Sensors & radio','电能质量|Power quality']
export const methods={}
function method(id,group,title,clue,plain,physics,risk,side,refs){
 methods[id]={id,group,title,change:changes[id],clue,plain,physics,risk,side,refs:refs.split(' ')}
}
method('core',0,'整束线匹配磁环|Match a cable ferrite','线束共模电流|Harness common mode',
 '整束线像天线，线位变化时峰值也动。先看同频的整束净电流。|The harness behaves like an antenna. Look for net cable current at the troublesome frequency.',
 '去、回电流在同一磁芯中大致抵消，同向分量留下磁通。选择看目标频段的阻抗与损耗，还取决于路径阻抗和所在位置。|Opposite currents mostly cancel inside the core. Common current leaves flux. Check impedance and loss in the problem band as well as path impedance and position.',
 '若主要是线间差模或机壳孔缝，整束磁环可能收效很小。对比其他频段、线束弯折与固定方式。|A bundle core may do little for differential currents or openings. Check other bands, bend radius and retention.',
 '邻带峰值|Adjacent peak','ring choke scope')
method('turns',0,'调整磁环穿绕方式|Compare ferrite turns','穿绕寄生旁路|Inter-turn bypass',
 '同一只磁环多绕后，低频和高频的趋势可能相反。|Extra turns can help one band while hurting another.',
 '增加穿绕可提高较低频的感性阻抗，但入口与出口靠近会增加分布电容，高频电流可能绕过阻抗。|Extra turns can raise low-band inductive impedance. Stray capacitance between entry and exit can bypass it higher up.',
 '对照同一材质、同一线束和可重复的线位，记录全带而非只摘最低点。别忽略连接器拉力。|Hold material and harness fixed, document routing and the full band. Check connector strain.',
 '低段峰值|Low-band peak','ring')
method('choke',0,'匹配共模扼流圈|Match a common-mode choke','端口共模分量|Common-mode port current',
 '两根线相对参考体一起摆动时，优先看共模阻抗。|When both lines move together, examine common-mode impedance.',
 '共模磁通叠加，差模磁通理想抵消。实际漏感、绕组电容和不平衡会改变效果。|Common flux adds. Differential flux ideally cancels. Leakage inductance, winding capacitance and imbalance matter.',
 '查实际负载、温升与工作频带。高速接口要看差模插损和眼图，电源端另核绝缘。|Check load, temperature and band. Verify differential insertion loss and eye opening on data links, insulation on power ports.',
 '传输损失|Transfer loss','choke c14 crt')
method('dm',0,'评估差模输入滤波|Evaluate a DM input filter','线间差模纹波|Differential line ripple',
 '电流沿一根线出去又沿另一根返回，整束磁环可能看不见它。|A bundle core may not see opposing line currents.',
 '差模滤波在两线之间处理纹波。滤波器与源、负载阻抗共同决定衰减，输入 LC 也可能出现新的峰。|A DM filter addresses line-to-line ripple. Source and load affect attenuation. An input LC can create a new peak.',
 '对照端口、检波与负载阶跃，复核稳定性、启动和电气安全。不能用两个对数读数直接相减得到差模。|Compare ports, detectors and load steps. Recheck stability, startup and electrical safety. Do not subtract logarithmic readings to infer DM.',
 '阶跃过冲|Step overshoot','dm filter')
method('damp',0,'给滤波谐振加阻尼|Damp the filter resonance','输入滤波谐振|Input filter resonance',
 '原峰下去了，旁边却冒出一个新峰。|An old peak falls while a new one appears.',
 '储能元件可能交换能量形成尖峰。阻尼让部分能量耗散，降低谐振放大。|Reactive components exchange energy. Damping dissipates energy and reduces resonance gain.',
 '先确认新峰与滤波网络相关，再核损耗、温升、负载响应和其他工作点。|First correlate the peak with the filter, then check losses, heat, load response and operating points.',
 '损耗|Loss','filter bead')
method('bead',0,'按偏置重选板上磁珠|Review bead under bias','磁珠带载阻抗下降|Bead impedance under bias',
 '轻载安静，重载又出现噪声，需要查带电流的曲线。|Quiet at light load but noisy under load suggests checking biased impedance.',
 '板上串联磁珠承受直流偏置。磁性材料工作点改变会降低阻抗，和旁路电容组合也会谐振。|A series chip bead carries DC. Its impedance can fall under bias and resonate with bypass capacitors.',
 '与套整束线的磁环分开看。复查直流压降、温升、瞬态与谐振峰。|Distinguish a series bead from a cable core. Check DC drop, heating, transients and peaking.',
 '轨压波动|Rail ripple','bead')
method('leak',0,'比较低漏电滤波方案|Compare low-leakage filters','对地滤波与漏电预算|Earth filter leakage budget',
 '噪声小了，整机漏电流仍可能变大。|Less noise can come with more leakage.',
 '对地电容路径能旁路一部分高频共模电流，也会产生工频位移电流。电源与附加滤波都要计入系统。|Capacitive earth paths shunt RF common current but also conduct displacement current at mains frequency. Include supply and added filters.',
 '医疗设备需分别评估接触、对地和相关患者漏电流及隔离。禁止断开保护地或跨越隔离来换取结果。|Assess touch, earth and applicable patient leakage plus isolation. Never lift protective earth or bridge isolation.',
 '漏电负担|Leakage burden','leak c14 fda')
method('seam',1,'改善壳缝导电搭接|Improve seam bonding','接缝电流不连续|Discontinuous seam current',
 '整片金属本身不一定薄弱。先找长缝、门盖和不稳定接触。|Inspect long seams, covers and inconsistent contacts before blaming sheet thickness.',
 '屏蔽电流需要连续路径。涂层、松动或稀疏接点可能留下长开口，紧固和导电衬垫设计会改变路径。|Shield currents need continuity. Coatings, loose joints or sparse contacts can leave long openings. Fastening or gasket design changes the path.',
 '复核装配公差、接触压力、腐蚀、密封和维修后的重复性。临时遮挡不等于定型。|Recheck assembly tolerance, pressure, corrosion, sealing and service repeatability. A temporary cover is not a production design.',
 '装配偏差|Assembly variation','we shield')
method('vent',1,'优化通风孔分布|Revise vent geometry','长开口泄漏|Long aperture leakage',
 '总开孔面积差不多，长槽和分散小孔的效果也可能不同。|Equal open area can behave differently with long slots and small holes.',
 '开口的长边、位置和场方向会影响耦合，孔阵列还受相互作用影响。|Longest dimension, position and field orientation influence coupling. Arrays can interact.',
 '同时检查散热、清洁、防护和机械强度。不能为降峰直接封死通风。|Recheck cooling, cleaning, ingress and strength. Never block ventilation to chase a peak.',
 '温升|Heat rise','we shield')
method('bond',1,'改善机壳高频搭接|Improve RF chassis bonding','机壳连接高频阻抗|RF chassis impedance',
 '万用表看着导通，快速电流经过长而窄的连接仍会产生压差。|DC continuity can coexist with a transient voltage across a long narrow bond.',
 '高频连接中的电感和环路面积很重要。机壳搭接、信号参考和保护接地承担不同职责。|Inductance and loop area matter at high frequency. Chassis bonding, signal reference and protective earth have distinct jobs.',
 '只比较已审查的机壳连接设计，不改保护接地、患者隔离或安全间距。复核低频环流。|Compare reviewed chassis designs only. Preserve protective earth, patient isolation and safety spacing. Check low-frequency circulation.',
 '低频串扰|LF coupling','we cable esd leak pe mt')
method('screen',1,'改进屏蔽层周向端接|Improve shield termination','屏蔽尾线电感|Shield pigtail inductance',
 '有屏蔽线也要看屏蔽层到了接口以后往哪里走。|Trace the shield through the connector boundary.',
 '高频下长尾线电感可能让屏蔽电流在壳体入口产生压差。合适结构可用周向接触减小回路。|At RF, pigtail inductance can produce voltage at the boundary. Compatible circumferential terminations reduce loop size.',
 '不能把单端或双端接法当通用规则。核对频段、两端电位差、隔离、低频环流和接口规范。|No universal one-end or two-end rule. Review frequency, potential differences, isolation, low-frequency current and interface requirements.',
 '工频串扰|Mains pickup','we cable')
method('magshield',1,'评估低频磁屏蔽|Evaluate a magnetic shield','低频磁通穿透|Low-frequency flux penetration',
 '有金属罩仍怕工频磁场，先看材料是否能引导磁通。|A metal cover may not redirect low-frequency flux effectively.',
 '工频下普通薄导电层的涡流作用可能有限。高磁导结构需要连续磁路，引导磁通绕开敏感区。|Thin conductive sheets can have limited eddy-current action at mains frequency. Permeable structures need a continuous path around the sensitive area.',
 '检查开口、饱和、装配应力和正常传感灵敏度。导电衬垫不能解决所有低频磁问题。|Check gaps, saturation, assembly stress and desired sensitivity. Conductive gaskets alone cannot solve every low-frequency issue.',
 '灵敏度损失|Sensitivity loss','shield wire')

method('return',2,'保持同域回流连续|Keep returns continuous','参考平面绕行|Reference-plane detour',
 '沿信号往回看。跨过平面缺口，回流可能要绕很远。|Follow the return. A plane gap can force a long detour.',
 '快速变化电流的回路电感与场分布有关。走线留在同一完整参考域，可缩小回路和耦合。|Fast current loops depend on inductance and field geometry. Routing within an intact reference domain can reduce coupling.',
 '不得跨接隔离槽或不同安全域。复核阻抗、时序及邻线串扰。|Never bridge an isolation slot or safety domains. Recheck impedance, timing and crosstalk.',
 '时序偏差|Timing error','path ti2 mt')
method('loop',2,'缩小开关热回路|Shrink the hot loop','快速开关电流环|Fast switching current loop',
 '看开关前后电流变化最大的一小圈，别只看最长的线。|Identify the loop whose current changes most at switching.',
 '快速变化的回路电流产生时变磁场。优化局部旁路和换流路径可减小有效面积及寄生电感。|Switched currents generate varying magnetic fields. Local bypass and commutation layout can reduce area and inductance.',
 '保持功率和开关状态可比，复核热分布、纹波、过冲与可制造性。|Match power and switching state. Recheck heat, ripple, overshoot and fabrication.',
 '局部温升|Hotspot rise','ti2 scope')
method('edge',2,'控制开关边沿|Control switching edges','过快的开关边沿|Fast switching edges',
 '主频没变，高频谐波也可能随边沿改变。|Edge changes can affect harmonics even at fixed clock frequency.',
 '降低边沿速率可减小寄生路径的激励。功率器件在过渡区停留更长时，开关损耗可能增加。|Slower edges can excite parasitic paths less but increase switching loss during transitions.',
 '确认频谱变化与过渡沿同步。复查效率、温度、交越与时序。|Correlate the spectrum with edges. Recheck efficiency, temperature, crossover and timing.',
 '开关损耗|Switching loss','ti ti2 spread')
method('snub',2,'针对振铃评估缓冲|Damp switch ringing','寄生振铃|Parasitic ringing',
 '窄峰跟着开关后的振荡走，先验证振铃。|Check whether the narrow peak follows post-switch oscillation.',
 '寄生电感与电容会在开关后交换能量。匹配的缓冲网络能阻尼振荡，同时消耗功率。|Parasitic LC energy exchange can ring. A matched snubber damps oscillation at a power cost.',
 '排除探测回路假振铃，并复核热、效率和器件应力。|Exclude probe-induced ringing. Recheck heat, efficiency and stress.',
 '缓冲损耗|Damping loss','ti wire')
method('route',2,'分开强弱信号路径|Separate coupled routes','邻线耦合|Adjacent path coupling',
 '干扰端与敏感端长距离并排时，先比较走线。|Check long parallel runs between aggressor and victim.',
 '相邻导体通过互容、互感传递干扰。减少平行段或调整分区可改变耦合。|Mutual capacitance and inductance transfer disturbance. Shorter parallel runs or better partitioning can change it.',
 '不能把离开规定布置的结果算正式改善。检查新线位是否靠近其他敏感端。|An out-of-plan setup cannot establish a fix. Check for new neighbours along the route.',
 '邻路串扰|Adjacent pickup','wire eft path')
method('pair',2,'收紧信号与回流线对|Tighten signal–return pair','拾取回路面积|Pickup loop area',
 '去线和回线张开越大，越容易拾取变化磁通。|Separated forward and return paths can pick up changing flux.',
 '缩小有效环面积或使用适配的双绞结构，让相邻小环感应部分抵消。效果随方向和场分布改变。|Reduce loop area or use an appropriate twisted pair for partial cancellation. Orientation and field distribution matter.',
 '确认配对正确、允许改变线缆，复核阻抗、弯折和信号质量。|Verify pairing and permitted wiring. Check impedance, bending and signal quality.',
 '信号失真|Signal distortion','wire path')
method('decouple',2,'改善局部电源去耦|Improve local decoupling','局部电源跌落|Local supply dip',
 '总电源平稳时，芯片附近仍可能发生短暂跌落。|The supply can look stable while a local rail dips.',
 '去耦回路的寄生电感会限制快速供流。优化同域旁路路径可以改变本地电压扰动。|Bypass loop inductance limits fast current delivery. A local path within the same domain can reduce disturbances.',
 '对比芯片端和上游，不盲目增加容量。检查启动冲击、谐振与稳压器稳定性。|Compare the device rail and upstream rail. Check startup, resonance and regulator stability before changing capacitance.',
 '启动冲击|Startup stress','eft ti2 bead')
method('tvs',3,'优化端口瞬态保护路径|Improve TVS current path','保护回路寄生电感|Protection loop inductance',
 '装了保护件，受保护端仍可能看到尖峰。|A protected pin can still see a spike.',
 '电流变化快时，寄生电感会增加残余压差。需同时考虑入口、钳位器件、回流和受保护端的位置关系。|Rapid current changes produce extra voltage across parasitic inductance. Consider entry, clamp, return and victim together.',
 '仅评估虚拟布局。复核参考域、信号完整性、残压和安全隔离，不能把 ESD 额定值当浪涌能力。|Review virtual layout only. Check domain, data integrity, residual stress and isolation. ESD ratings do not establish surge capability.',
 '接口失真|Interface distortion','esd surge2 crt')
method('opening',3,'调整开口内侧防护|Revise opening protection','开口附近放电耦合|Discharge near an opening',
 '只有按键缝附近出问题，要看正后方是否有敏感导体。|At a troublesome key seam, inspect the conductors directly behind it.',
 '外壳几何和导体位置会改变瞬态耦合路径。隔挡与内部布局的影响要与空气放电离散性区分。|Geometry and conductor position affect coupling. Separate effects of barriers and placement from air-discharge variability.',
 '复核绝缘、防护、触感和正常操作，分别记录不同点位和极性。|Review insulation, ingress, tactile response and operation by location and polarity.',
 '操作迟滞|Key lag','air esd')
method('lowcap',3,'评估低电容保护件|Evaluate low-C protection','保护电容负载|Protection capacitance',
 '保护改版后，即使无扰也误码，先查信号余量。|If a protected interface fails even in quiet conditions, check signal margin.',
 '器件电容和布线会改变传输特性，眼图收窄可能降低接收裕量。|Device capacitance and traces change channel response. A narrowed eye reduces receiver margin.',
 '信号好转还需复查静电防护、钳位特性、正常电压和温度范围。|Better data integrity still requires ESD, clamp, operating voltage and thermal checks.',
 '瞬态残压|Residual stress','crt esd')
method('reset',3,'改善复位输入抗扰|Harden the reset input','复位脚误触发|False reset input',
 '先区分引脚触发、欠压复位与软件看门狗。|Separate reset-pin events, brownout and watchdog triggers.',
 '高阻或长复位路径容易拾取短脉冲。参考器件要求评估走线及输入抗扰设计。|Long or high-impedance reset paths can capture pulses. Evaluate layout and conditioning against device requirements.',
 '不得取消必要复位。复查上电、掉电、编程和真实故障的响应时间。|Preserve necessary resets. Recheck power-up, power-down, programming and fault response.',
 '复位延迟|Reset delay','eft super')
method('clamp',3,'复核浪涌钳位窗口|Review surge clamp window','钳位残压偏高|Excess clamp voltage',
 '器件尚未损坏，不代表后级受得住残压。|The clamp may survive while downstream parts see excessive voltage.',
 '工作电压、击穿和规定电流下的钳位电压含义不同。把源条件、波形和实际分流一并纳入。|Stand-off, breakdown and clamping voltage at a stated current differ. Consider source, waveform and diverted current.',
 '残压、正常工作裕量、温度、后级承受能力与隔离都需审查。疑似损坏即停。|Review residual stress, operating margin, temperature, load tolerance and isolation. Stop for suspected damage.',
 '正常态漏流|Off-state leakage','surge surge2 analog')
method('energy',3,'复核浪涌能量配合|Review surge coordination','保护器件脉冲负担|Pulse stress on protection',
 '相同的标称峰值功率，能承受的实际脉冲可能不同。|Equal peak power ratings can conceal different pulse capabilities.',
 '源阻抗、持续时间和钳位电压影响峰值电流与能量分配。按相同波形审查分级保护。|Source impedance, duration and clamp voltage affect current and energy sharing. Review coordination for matching waveforms.',
 '不能把不同波形的功率数字直接排序。审查失效模式、过热与后级残压。|Never rank unlike pulse ratings by power alone. Check failure modes, heat and residual voltage.',
 '后级残压|Load stress','surge2 surge')

method('validate',4,'校验异常数据与恢复状态|Validate data and recovery','异常帧被当成有效值|Invalid frame accepted',
 '上一帧正确，不保证下一帧或恢复时的状态也正确。|The next frame or the recovery state can still be wrong.',
 '校验、序号、时效和状态机能识别部分损坏或陈旧数据。软件容错不能替代对物理路径的整改。|Integrity checks, sequence, freshness and state logic can catch corrupt or stale data. They do not fix the physical path.',
 '必须显示数据失效并保留报警。不得用平滑、冻结或无限重试掩盖关键功能异常。|Flag invalid data and preserve alarms. Never conceal critical faults by smoothing, freezing or endless retries.',
 '报警延迟|Alarm delay','eft fda')
method('hold',4,'评估供电保持能力|Evaluate energy hold-up','可用储能不足|Insufficient usable energy',
 '同一电源事件下，重载比轻载更容易掉电。|A heavy load may drop out earlier on the same input profile.',
 '可用能量取决于电压窗口、储能和效率，负载功率决定消耗速度。|Usable energy depends on voltage range, storage and efficiency. Load power sets depletion rate.',
 '复核充电冲击、温升、寿命和故障安全。不得以删减关键任务换保持时间。|Check recharge stress, heating, life and fault safety. Never trade critical tasks for hold-up.',
 '补电冲击|Recharge stress','an fda')
method('sequence',4,'校核电源与复位时序|Coordinate power and reset','电源未稳就启动|Premature release',
 '输入恢复以后，内部各路电源不一定同时正常。|Rails may settle at different times after input returns.',
 '监控阈值、迟滞与释放延时影响重复复位。比较就绪、复位释放和任务启动的先后。|Thresholds, hysteresis and release delays affect repeated resets. Compare rail readiness, release and startup.',
 '真实故障仍须及时响应，复核全部启动路径和基本性能恢复时间。|Preserve real fault response. Recheck every startup path and essential performance recovery time.',
 '恢复用时|Recovery time','super fda')
method('recharge',4,'复核储能补充限流|Review recharge limiting','恢复时补电冲击|Recharge surge',
 '一次掉电能撑过去，恢复时大电流补电却可能拖低输入。|Ride-through can succeed but recharge can pull the input down.',
 '限制补电电流可缓和上游压降，同一储能恢复需要更长时间。|Limiting recharge may reduce upstream sag while increasing time to refill.',
 '复查连续事件间隔、下一次可用储能与正常负载供电。|Check repeated events, available energy before the next event and normal load power.',
 '补电用时|Recharge time','an super')
method('rfi',5,'优化前端射频抑制|Review input RF rejection','模拟前端射频整流|RF rectification at input',
 '射频事件期间出现直流偏移，输出端平均可能没用。|A DC shift during RF may survive output averaging.',
 '输入非线性可把高频转换成低频甚至直流。应在非线性环节之前评估对称的射频衰减。|Input nonlinearities can create baseband or DC errors. Evaluate balanced RF attenuation before that stage.',
 '复核源阻抗、实际带宽、脉冲响应、噪声和报警时延。不得用压低有效信号换取安静。|Verify source impedance, bandwidth, pulses, noise and alarm delay. Do not suppress the wanted signal.',
 '响应延迟|Response lag','rf fda adc')
method('balance',5,'平衡差分输入两臂|Balance both input arms','共模转差模|Common-to-differential conversion',
 '两路一起受扰，进入放大器前却出现了差值。|Equal pickup can become a difference before amplification.',
 '两臂的源阻抗、寄生和时间常数不匹配，导致共模信号在两端衰减不同。|Unequal source impedances, parasitics or time constants cause unequal common-mode attenuation.',
 '复核元件容差、输入负载、增益、频响及最差不匹配。|Check tolerances, loading, gain, response and worst-case mismatch.',
 '增益误差|Gain error','rf wire')
method('hall',5,'比较差分磁感测|Compare differential sensing','共同杂散磁场|Common stray field',
 '目标在两个位置方向相反，外部磁场却近似同向时，可以比较两路的差。|If the useful field has opposite signs while stray field is common, compare differential sensing.',
 '差分结构能抵消近似均匀的外场，目标梯度仍可保留。局部强梯度和器件失配会留下误差。|Subtraction can reject a uniform field while retaining a useful gradient. Gradients and mismatch leave residual error.',
 '标定零点、温漂和全量程；若目标也同向，可能一并被消除。|Calibrate zero, drift and full scale. A common desired signal can cancel too.',
 '量程误差|Span error','hall2 shield')
method('nfc',5,'连同整机重新评估天线|Retune in the final enclosure','功能线圈失谐|Functional coil detuning',
 '换金属背板以后，正常读卡也变差，先查天线本身。|A metal backplate can degrade normal reading even without interference.',
 '附近金属中的涡流会改变线圈电感与品质因数。铁氧体片、结构和匹配需按最终装配一起验证。|Eddy currents alter inductance and Q. Verify ferrite sheets, geometry and matching in the final assembly.',
 '核对正常读距、不同标签、方向、温升和发射。铁氧体片与套线磁环用途不同。|Check read range, tags, orientation, heating and emissions. A magnetic sheet is distinct from a cable core.',
 '读距损失|Range loss','nfc')
method('radio',5,'评估无线共存策略|Evaluate radio coexistence','同频业务竞争|Co-channel competition',
 '设备本地功能没变，丢包只在信道忙的时候出现。|Local function remains stable and packets drop on a busy channel.',
 '把占用率、重试和延时与独立功能同步比较。经允许的信道规划或调度可能减少冲突。|Compare occupancy, retries and delay with local function. Permitted channel planning or scheduling may reduce collisions.',
 '共存评估不能替代抗扰度。检查最差延迟、丢失、报警送达及法规允许的配置。|Coexistence does not replace immunity assessment. Check worst delay, loss, alarm delivery and permitted settings.',
 '送达延迟|Delivery delay','wireless fda')

method('pfc',6,'优化输入电流跟踪|Review current shaping','输入电流集中在波峰|Peaked input current',
 '输出功率相同，整流输入只在波峰取电时仍可产生较强谐波。|At equal output power, narrow charging pulses can produce strong harmonics.',
 '功率因数校正（PFC）可使输入电流更接近期望波形。逐次谐波和功率因数描述不同。|Power factor correction can shape current toward the intended waveform. Harmonic orders and power factor describe different things.',
 '复核各次电流、效率、温升、开关发射与全部工作模式。|Review individual currents, efficiency, temperature, switching emissions and modes.',
 '开关发射|Switching EMI','pf fli4')
method('sense',6,'核对电流采样时刻|Review current sampling','开关噪声进入采样|Switching noise in samples',
 '实际电流平滑，控制器采样上却有尖峰。|Real current looks smooth while the sampled signal contains spikes.',
 '对齐采样和开关波形，区分噪声、滤波延时与真实变化。改变采样时机可能减少对控制的误导。|Align samples and switching events. Separate noise, delay and real variation. Timing can reduce false feedback.',
 '复核控制稳定性、响应速度、过流保护及负载突变。|Verify stability, response, overcurrent protection and load transients.',
 '动态误差|Transient error','pf')
method('zero',6,'复核过零换相控制|Review zero-crossing control','过零附近电流尖峰|Zero-crossing spike',
 '先看电流畸变是否只在电压过零一带。|Check whether distortion clusters around voltage zero crossings.',
 '换相过程与调制切换可能产生局部电流尖峰，改变逐次谐波。|Commutation and modulation transitions can create local spikes and alter harmonic orders.',
 '核对不同负载、器件应力、效率及控制保护，禁止绕开硬件保护。|Check loads, device stress, efficiency and protection. Keep hardware safeguards intact.',
 '换相应力|Commutation stress','pf')
method('voltage',6,'调整电压环响应|Review voltage-loop response','母线纹波调制电流指令|Bus ripple modulating command',
 '电压环追着周期纹波跑，电流指令也会跟着变形。|A loop chasing periodic ripple can distort the current command.',
 '电压反馈中的周期分量进入电流给定时，可能带来附加低次谐波。|Periodic components in voltage feedback can enter current commands and add low-order harmonics.',
 '减弱纹波影响也可能拖慢负载响应，检查母线过冲、欠冲和保护。|Ripple rejection can slow load response. Check bus overshoot, undershoot and protection.',
 '母线过冲|Bus overshoot','pf')
method('ramp',6,'比较软启动方案|Compare a soft start','启动电流阶跃|Starting current step',
 '启动瞬间电流突增，通过供电阻抗形成压降。|A current step produces a voltage drop through supply impedance.',
 '适配负载的启动斜坡可能缓和冲击，但也会改变可用起动转矩和启动时间。|An appropriate ramp can reduce the step but also alter torque and startup duration.',
 '检查最重负载能否按时启动，复核温升、欠压、反复启停和闪烁。|Check timely startup under load, temperature, undervoltage, cycling and flicker.',
 '启动用时|Startup time','soft fli fli5')
method('stagger',6,'错开可调度负载|Stagger flexible loads',
 '多路同时启动|Simultaneous starts',
 '单独开都正常，一起启动才出现较大的压降。|Starting together creates a larger drop than starting separately.',
 '负载阶跃叠加会放大供电阻抗上的变化。错峰可改变瞬时幅度，也会改变发生次数。|Coincident steps increase the supply excursion. Staggering changes both size and repetition.',
 '只讨论允许调整的非关键任务，保持工作总量，核对完整周期和任务时限。|Only flexible noncritical loads qualify. Keep work equal. Check full cycles and deadlines.',
 '任务延期|Task delay','fli fli5 fda')
method('cycle',6,'优化非关键负载周期|Review noncritical cycling',
 '反复大幅启停|Repeated load swings',
 '单次变化不大，重复出现仍可能成为主要问题。|Repeated changes can matter even if each one is modest.',
 '调节策略决定幅度、形状和重复节奏。总能量相同不能保证闪烁表现相同。|Control shapes step size, waveform and repetition. Equal energy does not imply equal flicker.',
 '核对控温或速度品质、总能量、谐波及完整观察窗口。保留所有限值保护。|Check temperature or speed accuracy, energy, harmonics and full windows. Preserve all safety limits.',
 '控制误差|Control error','fli5 fli4')

