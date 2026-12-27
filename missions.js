import {byGroup} from './families.js'
import {methods} from './methods.js'
export const missions=[]
const counters={}
function task(group,actions,title,unit,path,log,why,contrast,metric=''){
 const choices=actions.split(' ')
 const n=counters[group]=(counters[group]||0)+1
 missions.push({id:group+n,n,group,title,notes:[unit,path,log],why,contrast,choices,metric:metric||byGroup[group].metric,primary:methods[choices[0]]})
}
// Radiated emissions. The near-field log is a clue, never a limit reading.
task('RE','core seam edge','外接线一动，远端峰值就变|Why does moving the cable change the peak?',
 '主机恒速传输。原有和替代线都完成相同任务。|The host sends at a fixed rate. Both harnesses complete the same task.',
 '整束净电流出现同频峰。两次固定线位对比中，电流和远端读数一起升降。|The bundle shows a net current peak at the same frequency. It tracks the remote reading across two documented routes.',
 '背景很低。壳缝扫描无集中热点，板上时钟边沿没变。|Background is low. No seam hotspot. Clock edges unchanged.',
 '线位相关性和整束净电流共同指向电缆共模路径。先在原线位比较匹配磁芯。|Routing sensitivity and net current point to cable common mode. Compare a matched core on the original route.',
 '改边沿可能减轻源激励，却不能直接验证电缆路径。壳缝暂无线索。|Slowing edges may reduce drive but does not isolate the cable path. No seam evidence yet.')
task('RE','turns edge seam','多绕一圈，高频峰反弹|An extra turn makes the high band worse',
 '同一批磁芯、同一模式、同一段外接线。|Same core lot, operating mode and cable segment.',
 '增加穿绕后，磁芯两侧的线贴在一起。样件阻抗曲线在高段提前回落。|Extra turns bring entry and exit together. Sample impedance rolls off earlier at high frequency.',
 '低段峰下降，高段净电流和接收峰反而增大。机内热点不变。|Low-band peak falls. High-band net current and receiver peak rise. Internal hotspot unchanged.',
 '分频段相反的趋势符合绕组寄生旁路。比较不同穿绕时要把其余走线记录清楚。|Opposite trends fit winding bypass. Document all other routing when comparing turns.',
 '改源边沿不能解释同一磁芯的阻抗曲线变化，接缝也没变化。|Edge and seam changes cannot explain the changed impedance curve.',
 '高段峰值|Upper-band peak')
task('RE','seam vent core','同一机盖，装回后峰值忽高忽低|Why does refitting the lid change emissions?',
 '主机运行相同脚本。每次重新装盖后读数分成两组。|Same script. Readings cluster in two groups after lid refits.',
 '门盖长边有断续接触印迹。固定位置近场读数沿接缝集中，孔区不突出。|Intermittent contact marks along the lid. Fixed-probe scans peak at the seam, not the vent.',
 '整束电流相近，远端峰值随装配批次变化。|Bundle current stays similar. The distant peak changes with assembly.',
 '缝隙热点与重复装配差异同时出现，适合比较搭接设计和接触压力的一致性。|Seam hotspots plus assembly variation suggest reviewing consistent bonding and pressure.',
 '改通风孔也许影响壳体场分布，但无法单独检验接触印迹差异。|Vent geometry may change fields but does not isolate intermittent contact.')
task('RE','vent seam core','风口换成长槽以后|A new vent pattern raises the peak',
 '同一板卡、风扇转速及温度。仅面板开孔图样变了。|Same board, fan speed and temperature. Only vent geometry changed.',
 '总开孔面积接近。长槽样件的热点沿槽分布，边框接触均匀。|Similar open area. Strong pickup along the long slot. Even frame contact.',
 '高段特定极化峰抬升，线束净电流没有同步变化。|A polarized high-band peak rises without a net cable current change.',
 '总面积相近仍有差异，长边和方向值得优先验证。比较等通风需求的开孔方案。|With similar total area, check length and orientation. Compare designs meeting the same airflow need.',
 '边框搭接和磁环没有直接改变长槽的有效长度。|Bonding and cable ferrites do not directly change slot length.')
task('RE','loop edge core','变换器附近有一小块强磁场|A small magnetic hotspot on the converter',
 '时钟不变。变换器带载时出现和开关同步的峰簇。|Clock fixed. The loaded converter produces switch-synchronous peaks.',
 '局部磁场集中在换流器件和远置旁路之间，电流路径包围较大面积。|Magnetic pickup is strongest between switching devices and a distant bypass. Large enclosed area.',
 '相同负载、相同边沿的紧凑样板较低。整束净电流接近背景。|A compact prototype is quieter at matched load and edges. Cable current is near background.',
 '局部回路面积是最有区分力的证据。保持功率级和开关条件，单独比较换流布局。|Area distinguishes the samples. Compare commutation layouts at fixed power and switching conditions.',
 '放慢边沿可能有改善，但同时改变开关损耗，不能单独检验布局。|Slower edges may help but also change losses and do not isolate layout.')
task('RE','return screen seam','换层以后，时钟谐波跑到接口|Clock harmonics reach the port after rerouting',
 '新旧板时钟和接口配置相同。新版信号跨过同一参考域内的平面缺口。|Clock and port settings match. The new trace crosses a void within one reference domain.',
 '缺口边缘出现同频热点，回流被迫绕行。此处不涉及隔离边界。|A matching hotspot appears at the detour. This is not an isolation boundary.',
 '外壳和端接没变，接口附近和远端同时出现新峰。|Unchanged enclosure and termination. New peaks at port and receiver.',
 '源未改而参考路径改变，先比较不跨缺口的同域布线。|The source is fixed. Compare routing over an uninterrupted plane within the same domain.',
 '外部端接可影响辐射效率，却不会消除板上回流绕行。|A termination can affect radiation without fixing the plane detour.')
task('RE','edge snub core','开关频率没变，宽带底噪却高了|Same switching rate, higher broadband floor',
 '新驱动版上升和下降更快，负载与开关频率相同。|The new driver has faster edges at the same load and frequency.',
 '开关节点周围电场变强，没有持续的窄带振铃。|Electric pickup around the switching node rises without sustained ringing.',
 '多个高次分量一起抬升。固定线位的整束电流接近背景。|Multiple higher harmonics rise. Bundle current is near background.',
 '宽带变化与边沿对应。对照转换速率时还要记录效率和温升。|Broad changes follow the edges. Compare slew rates and log efficiency and temperature.',
 '缓冲更适合有明确振铃的情形。本案没发现集中的振荡频点。|A snubber targets identifiable ringing. No distinct oscillation is seen here.')
task('RE','snub edge seam','开关后的一串振荡对应哪个峰？|A burst of ringing after each transition',
 '每次切换后都有衰减振荡，两个独立采集通道频率一致。|A decaying oscillation follows each transition. Two independent channels agree on frequency.',
 '改变样板寄生参数，振荡频率跟着动。壳缝记录稳定。|The ring frequency shifts with prototype parasitics. Seam readings are stable.',
 '远端窄峰和振荡同步移频，开关基频固定。|A narrow distant peak shifts with the ringing at fixed switching frequency.',
 '窄峰的移动与振铃对应。先做针对振荡的阻尼对照，记录额外热耗。|The moving peak tracks ringing. Compare targeted damping and capture additional heat.',
 '减慢整个边沿也能减小激励，但不能说明是哪个振荡模态造成的。|Slowing the whole edge may reduce drive without identifying the resonant mode.')
task('RE','screen core return','屏蔽线换了，接口处还是很亮|A shielded cable still has a hot connector',
 '控制器不变。机内参考面连续，换成屏蔽线后远端只略有变化。|Controller unchanged. Continuous internal reference. A shielded cable barely changed the distant peak.',
 '编织层终止于长尾线。固定扫描显示入口压差随尾线长度改变。|The braid ends in a long pigtail. Entry voltage tracks pigtail length.',
 '同一频点沿外表面有电流，差分业务正常。|Surface current is present at the same frequency. Differential traffic is healthy.',
 '屏蔽层在边界的连接本身成为高频阻抗。先比较兼容的周向端接。|The shield termination introduces RF impedance. Compare a compatible circumferential bond.',
 '磁环可能改变表面电流，但不能验证端接连续性。|A cable core may change surface current without testing termination quality.')

task('CE','dm choke core','套上磁环，端口纹波几乎不变|A cable core barely changes the port peak',
 '变换器输出相同。输入电流脉动跟随开关周期。|Matched output. Input ripple follows switching.',
 '已校正的线性分离记录以反向分量为主，整束净电流低。|Calibrated linear separation shows opposing currents dominate. Low net current.',
 '同一检波下线间峰明显。整束磁环对照差异落在重复波动内。|Strong line-to-line peak with the same detector. Bundle-core effect is within spread.',
 '去回方向相反使整束磁芯中的磁通大致抵消。优先验证差模滤波及负载动态。|Opposing currents largely cancel flux in a bundle core. Check differential filtering and load steps.',
 '共模扼流圈漏感也可能影响差模，因此少量变化不等于查明了共模。|Choke leakage can affect DM. A small change does not prove CM.')
task('CE','choke dm bead','两线同时相对参考体跳动|Both lines move together',
 '隔离电源工作时端口峰出现，输出负载和温度一致。|Port peak appears with the isolated converter running. Load and temperature match.',
 '独立分离记录同向分量占主，反向分量低。|Independent separation shows mostly in-phase current and little differential contribution.',
 '整束电流与端口峰同频。线间纹波变化很小。|Bundle current matches the port peak. Line-to-line ripple barely changes.',
 '两路证据支持共模路径。评估适配端口的共模扼流圈并保留隔离。|Both records point to common mode. Evaluate a compatible choke with isolation intact.',
 '单纯加强线间滤波不直接处理主要同向分量。|More line-to-line filtering misses the dominant common current.')
task('CE','damp dm core','滤波器压住旧峰，又冒出新峰|The new filter introduces a peak',
 '输入 LC 版本压低原开关峰。新峰在更低的频点。|The LC version lowers the switching line but creates a lower-frequency peak.',
 '负载阶跃后的振荡与新峰同频，更换滤波样件后两者同时移动。|Load-step ringing matches the new peak. Both shift with the filter sample.',
 '同端口反向分量突出，背景和同向分量稳定。|Differential component dominates. Background and common component stable.',
 '阶跃振荡和谱线同步变化，先检验输入网络谐振。|Step ringing and the line move together. Check input-network resonance first.',
 '继续叠加无阻尼滤波可能又改变谐振位置。|Adding an undamped stage may just move the resonance.')
task('CE','route choke seam','台架滤波有效，装机后却失效|A filter works alone but fails in the chassis',
 '相同滤波组件在独立夹具中表现可重复。|The same filter is repeatable in its fixture.',
 '装机后输入和输出线束长段平行。改变线间距，滤后拾取明显改变。|Long parallel input and output runs in the enclosure. Pickup tracks separation.',
 '接收峰随线位改变。壳盖保持原位，滤波元件温度稳定。|Receiver peak follows routing at fixed cover and component temperature.',
 '相邻路径可能绕过滤波器。先比较满足装配要求的分区布线。|Adjacent routes can bypass the filter. Compare compliant internal partitioning.',
 '继续堆器件并未隔开已有耦合路径。|More parts do not separate the coupling paths.')
task('CE','bead damp core','满载后板上磁珠失去效果|A chip bead stops helping at full load',
 '同一供电支路串有磁珠，满载直流电流增加。|A series bead carries higher DC at full load.',
 '带偏置曲线在目标频段明显下降。没有出现新的阶跃振铃。|The biased curve falls in the problem band. No new step ringing.',
 '满载时磁珠两端的高频衰减变小。整束电流未明显增大。|Under load, bead attenuation falls while net cable current changes little.',
 '同负载下比较偏置特性和轨压。额定电流不能替代目标频段的带偏置阻抗。|Compare biased curves and rail voltage at matched load. A current rating does not give biased impedance.',
 '如果新峰与电容组合相关，才应再查谐振阻尼。|Look into damping if a new peak tracks the capacitor combination.')
task('CE','leak choke seam','传导降了，漏电预算却收紧|Conducted noise falls but leakage rises',
 '整机原本含医疗电源滤波，新增模块后组合漏电记录上升。|The medical supply already has filtering. System leakage rises with an additional module.',
 '附加滤波版本的对地电容路径不同，保护接地状态未变。|The added versions differ in capacitive paths to earth. Protective earth unchanged.',
 '同向噪声降低，独立安规审查要求保留现有隔离和漏电裕量。|Common noise falls. Safety review requires isolation and leakage margins to be maintained.',
 '降噪与对地位移电流需一起看，比较低漏电方案，保留独立安规验证。|Treat noise and displacement current together. Compare a low-leakage option with independent safety review.',
 '扼流圈可能参与方案，但只看其衰减会漏掉整机安全预算。|A choke may help but its attenuation alone ignores the system safety budget.')
task('CE','loop dm screen','同样滤波器，换板后差模峰升高|Same filter, higher DM peak on a new board',
 '改版只移动了旁路与功率开关位置，电源设置相同。|Only bypass and switch positions changed. Same supply settings.',
 '新版换流环面积变大。局部磁场与输入脉冲同步增强。|The new commutation loop is larger. Local magnetic pickup rises with input pulses.',
 '差模峰增加，共模分量与屏蔽状态稳定。目标是先找改版引入的源头。|DM peak rises with stable CM and shield. Identify the design change first.',
 '同一滤波条件下，回路几何和源端脉动同时改变。优先比较紧凑布局。|The filter is fixed while geometry and source ripple changed. Compare a compact layout.',
 '加差模滤波可能降低读数，却没有定位改版导致的差异。|Extra DM filtering can lower readings without explaining the revision.')

task('ESD','tvs reset core','接触事件后，接口芯片掉线|The port drops after a contact event',
 '接口报错早于通信中断，主机启动计数未变。|Port errors precede link loss. No host reboot.',
 '同一保护件的样板中，长支路版在受保护端记录更高尖峰。|With the same protector, the long-stub version shows a higher pin spike.',
 '同步记录无复位脚事件，电源轨稳定。|No reset-pin event. Supply rail stable.',
 '器件相同而布局和残压不同，应先比较保护路径的寄生电感。|Identical protectors with layout-dependent residuals point to path inductance.',
 '复位脚和外部共模没有对应证据。按重启处理会漏查接口。|No reset or cable-current evidence. Treating this as reboot misses the port.')
task('ESD','opening screen decouple','只有按键边缘附近误触|False keys near one opening',
 '空气事件集中于一个按键缝。相邻封闭区记录正常。|Air events cluster at one key gap. Adjacent solid area is quiet.',
 '壳内有一条感应导体紧邻该缝，距离更大的同版样件较少异常。|A sensing trace runs behind the seam. A more distant sample shows fewer events.',
 '本机出现异常按键码，端口链路和电源轨稳定。|Spurious local key codes with stable link and rails.',
 '先区分开口附近的局部耦合。比较各位置的重复分布，避免只看一次空气事件。|Investigate local coupling by the gap. Compare repeated distributions rather than a single air event.',
 '外部端接与电源去耦不能单独解释点位集中。|Termination and decoupling alone do not explain the localization.')
task('ESD','bond tvs pair','间接事件让面板瞬间熄灭|The panel blanks on an indirect event',
 '邻近物体事件时面板熄灭，任务计数仍递增。|An event at a nearby object blanks the panel while the task counter advances.',
 '机壳两段之间只有细长搭接。瞬态压差先于面板掉线。|A long narrow chassis bond shows a transient voltage before panel dropout.',
 '面板接口的输入尖峰低，板间供电正常，保护接地检查记录一致。|Low input spikes and normal inter-board supply. Protective earth records match.',
 '机壳不同区域的快速电位差与现象一致。比较机壳搭接设计而不改变保护接地。|The transient between chassis sections matches the fault. Compare bonding designs with protective earth unchanged.',
 '仅增加端口保护没有针对机壳两个位置之间的压差。|Port protection alone does not target the chassis voltage difference.')
task('ESD','lowcap tvs validate','静电保护改版后，静默也误码|Quiet errors after ESD redesign',
 '接口位速率不变。新保护版在无事件时已有误码。|Same bit rate. The revised protection shows errors even without events.',
 '保护件输入电容增加，走线和端接保持原版。|Protector capacitance increased. Routing and termination unchanged.',
 '同码型下眼图收窄，事件计数为零时仍可复现。|Eye opening shrinks at the same pattern even with no events.',
 '基线已经失真。先恢复信号余量，再独立验证保护水平。|The baseline is impaired. Restore signal margin, then verify protection independently.',
 '单看钳位残压无法解释静默失败，重试会掩盖原始误码。|Clamping alone cannot explain quiet errors. Retries can mask raw errors.',
 '静默误码|Quiet errors')
task('EFT','reset decouple validate','脉冲群期间，启动计数增加|Boot count rises during bursts',
 '复位原因寄存器指向外部复位。看门狗没有超时记录。|Reset cause points to an external reset. No watchdog timeout.',
 '较长的复位输入与干扰路径靠近，事件中出现窄脉冲。|A long reset input near the disturbance route shows narrow pulses.',
 '本地供电没有跌落，脉冲先于重新启动。|No local rail dip. The pulse precedes reboot.',
 '时间线和复位原因都支持输入误触发，先验证该路径的抗扰性。|Timing and reset cause point to a false pin event. Check that input first.',
 '加去耦不能直接消除复位线拾取，软件重试也无法阻止硬件复位。|Decoupling cannot directly remove reset pickup. Retries cannot prevent hardware reset.')
task('EFT','decouple reset core','主电源稳，芯片却报欠压|A local brownout with a stable supply',
 '芯片记录为欠压复位。外部复位脚稳定。|Chip reports brownout. External reset pin is steady.',
 '本地去耦回路绕远，芯片旁轨压下降，主电源出口稳定。|A long bypass path accompanies a local dip while the supply output is steady.',
 '独立记录显示本地轨压先跌落，再出现重启。|An independent trace shows a local rail drop before reboot.',
 '上游和芯片端不同步，先查本地去耦回路而非只看电源出口。|The local rail diverges from the upstream supply. Inspect bypass geometry.',
 '只改变复位输入可能把真实欠压误当引脚噪声。|Treating the pin can misclassify genuine brownout.')
task('EFT','route choke reset','控制线与监视线并行后丢包|Packet loss after a routing change',
 '源端发送总数一致，内部任务和启动计数正常。|Source totals match. Task and boot count normal.',
 '改版将监视线和控制线并排。仅改变平行段长度时，远端错误跟着变化。|Monitor and control leads run together. Errors track the length of the parallel run.',
 '独立输出记录稳定，监视接收端出现帧校验错误。|Independent output stable. Monitor receives invalid frames.',
 '优先区分监视路径的邻线耦合和主机真实中断。|Separate monitor-path crosstalk from a genuine host interruption.',
 '共模措施可能改变监视线响应，却不能单独解释对平行长度的依赖。|Common-mode treatment may affect response but not isolate parallel-run coupling.')
task('EFT','validate route reset','丢帧后界面继续显示旧值|The display silently keeps stale data',
 '本机计数和独立输出连续，无启动记录。|Local count and independent output continue. No reboot.',
 '错帧已经由接口标记，之后收到有效新帧。|The interface flags corrupt frames and later receives valid ones.',
 '应用层把旧时间戳当新数据发布，失效提示没有出现。|The app publishes old timestamps as new data with no invalid-data flag.',
 '物理受扰要另查。当前危险来自陈旧记录被当成有效数据，先验证时效与失效处理。|Investigate pickup separately. The immediate risk is stale data presented as valid. Test freshness handling.',
 '改善走线可减少错帧，但仍要证明发生错帧时软件行为正确。|Routing can reduce errors without fixing invalid-data handling.',
 '陈旧数据|Stale data')

task('CS','rfi balance validate','射频一来，模拟零点就漂|RF shifts the analog zero',
 '传感器替代源固定，本机模拟放大器输出在事件期间出现直流偏移。|Fixed sensor substitute. The local analog amplifier develops a DC offset during RF.',
 '两输入臂测得相近的高频幅度，前端之后才出现低频偏差。|The two inputs see similar RF amplitudes. Baseband error begins after the front end.',
 '独立通道确认偏移。输出平均改变后偏移仍在。|Independent channel confirms the offset. Output averaging does not remove it.',
 '高频在输入非线性处转成低频后，输出低通无法清除直流误差。先验证前端抑制。|After nonlinear conversion, an output low-pass cannot remove the DC error. Compare RF rejection at the input.',
 '若测出两臂传递不等，再查共模转换。这里不是数据帧丢失。|Investigate imbalance if the two paths differ. This is not frame loss.')
task('CS','balance rfi core','同向受扰，差分通道为何跳变？|A differential channel jumps under common drive',
 '相同的输入源替代记录。只有阻抗不匹配的样板有明显差值。|Same substitute source. Only the mismatched sample develops a strong difference.',
 '两臂入口同向，经过不相等的滤波时间常数后幅度和相位分开。|Common drive becomes unequal in amplitude and phase after mismatched time constants.',
 '放大器前已有差分分量。整束电流在两块板上相近。|A differential term exists before amplification. Bundle current matches across boards.',
 '差值早于放大级出现，先比较两臂匹配性，再看非线性转换。|The difference starts before gain. Compare arm matching before rectification.',
 '只减小共模幅度可能改善表象，无法单独检验两臂不对称。|Reducing common amplitude may help without testing the asymmetry.')
task('CS','screen rfi route','只换连接器，敏感频段就移动|The sensitive band shifts with connector type',
 '电路、任务和负载一致。换连接器后局部漂移。|Same circuit, task and load. Drift follows a connector change.',
 '旧款有周向接触，新款用一截引线延伸屏蔽层。入口压差随频率变化。|A circumferential contact became an extension lead. Boundary voltage varies with frequency.',
 '同端口测得屏蔽入口电流变化，内部走线未动。|Shield entry current changes at the same port. Internal routing unchanged.',
 '接口的高频边界发生改变。复核屏蔽连续性与低频电位差。|The RF boundary changed. Review shield continuity and low-frequency potentials.',
 '前端滤波不能解释端接更换时的入口压差。|Front-end filtering does not explain the termination-dependent voltage.')
task('CS','choke balance route','某一条数字线一受扰就掉帧|One digital port drops frames',
 '只在该端口事件时丢帧，独立本机功能正常。|Only this port drops frames during its events. Local operation normal.',
 '端口两线同向分量突出。走线对称，无长段平行邻线。|Strong common component on the pair. Symmetric routing and no long adjacent run.',
 '多个兼容线束复现。静默眼图有余量，需保留速率。|Several compatible harnesses reproduce it. Quiet eye margin exists. Keep the rate.',
 '优先比较信号用共模器件，在固定速率下同时核对插损和误码。|Compare a signal-line choke at fixed rate and check both loss and errors.',
 '没有明显的两臂失配或邻线关联，不能靠降低速率证明整改。|No clear imbalance or crosstalk. A slower link would not validate the change.',
 '缺帧|Frame loss')
task('RS','seam core balance','换个面照射，显示就抖|One face is sensitive',
 '朝门盖一面时显示抖动，内部任务连续。|Display jitters with the lid facing the field. Internal task continues.',
 '盖边垫片有中断，局部场沿这条缝分布，线束位置固定。|A gasket gap coincides with local field pickup. Harness fixed.',
 '不同极化下响应不同。线束电流没有同步增加。|Polarization matters. Cable current does not rise in step.',
 '敏感面、极化和壳缝热点一致。对照接缝连续性，同时保留其他方向复核。|Face, polarization and seam pickup align. Compare seam continuity and recheck other directions.',
 '没有整束电流或两臂不对称的同步证据。|No matching bundle current or arm mismatch.')
task('RS','core seam rfi','外场中，外接线方向决定故障|Harness orientation predicts upset',
 '无外接线的功能等效记录稳定，接入线束后有错误。|A functionally equivalent cable-free record is stable. Errors appear with the harness.',
 '固定朝向，整束电流峰和故障频点一致。线束方向变化时两者一起变。|At a fixed face, net current and fault share a frequency. Both follow harness orientation.',
 '本机接口前出现错误。合盖记录稳定，无明显缝隙热点。|Errors begin near the host interface. No distinct seam hotspot.',
 '先在原布置对照线束共模衰减。不能把更有利的线位当成设计修复。|Compare cable common-mode suppression on the original layout. A favourable pose is not a redesign.',
 '外壳和前端可能影响最终响应，但现有变化最贴近线束。|The enclosure and front end may influence response but the strongest evidence tracks the harness.')
task('RS','return rfi screen','一条内排线改版后，某方向容易复位|A revised internal flex causes directional resets',
 '新排线跨参考层缺口，复位日志仅在该版增加。|A new internal flex crosses a plane void. Only this version logs resets.',
 '敏感极化与缺口附近拾取同步。外部屏蔽连接按原设计复核。|Local pickup by the void tracks polarization. External shield termination unchanged.',
 '两版供电和模拟通道稳定，缺口在普通数字参考域内。|Both supplies and analog channels remain stable. The gap lies within a digital domain.',
 '不跨隔离，比较连续参考的排线，确认复位输入与邻近回路是否减小拾取。|Compare a flex over a continuous same-domain reference. Check reset and adjacent pickup.',
 '外部端接或模拟滤波不能单独解释内部改板差异。|External termination and analog filtering do not isolate this internal change.')
task('RS','rfi validate seam','场开启时，本机读数平滑地偏移|A smooth bias appears with the field',
 '输入恒定，偏移从模拟前级开始，模拟带宽需保留。|Input fixed. Bias begins in the analog stage. Preserve bandwidth.',
 '前端可测到与场同步的高频信号，换壳样件无明显差异。|RF reaches the front end. Alternative covers behave similarly.',
 '独立输出确认偏差。通信序号连续，没有缺帧。|Independent output confirms bias. Frame sequence intact.',
 '实际误差早于通信出现。比较同带宽下的输入射频抑制和正常信号响应。|The error precedes communication. Compare RF rejection while retaining signal bandwidth.',
 '数字补帧或改外壳并不直接验证射频整流。|Frame recovery or cover changes do not directly test rectification.')
task('PROX','rfi radio core','发射靠近音频口，扬声器嗡响|A transmitter near the audio port makes it buzz',
 '声音跟着源的包络变化，停发后消失。|The sound follows the source envelope and stops with it.',
 '音频前级有低频包络，数字输入数据不变。|Baseband envelope appears at the audio front end. Digital input intact.',
 '同一位置，设备无线链路关闭的对照记录仍有嗡声。|At the same location the buzz persists in a recorded radio-off control.',
 '模拟输入可能对射频检波。比较前端抑制并保留本来的提示音质量。|The analog input may demodulate RF. Compare input rejection while preserving intended tones.',
 '无线共存策略不能解释未使用设备无线链路时的模拟嗡声。|Coexistence controls cannot explain analog buzz with the device radio off.',
 '音频干扰|Audio noise')
task('PROX','radio seam validate','仅在同信道业务繁忙时告警送达变慢|Busy-channel alarm delays',
 '本机报警准时，独立有线记录也准时，只有远端无线通知延迟。|Local and wired alarms are timely. Only wireless notification is late.',
 '相近的场源强弱下，同信道拥塞时重传升高。不同信道业务对照正常。|At similar exposure, retries rise with same-channel traffic. Other-channel traffic is quiet.',
 '包序号连贯，排队时长跟信道占用相关。|Sequence intact. Queue delay tracks occupancy.',
 '优先作为共存和服务质量问题评估，保留独立的抗扰度核查。|Investigate coexistence and quality of service while retaining a separate immunity review.',
 '仅增加重试还可能扩大延迟，封住功能天线会影响正常无线链路。|More retries can worsen delay. Covering an intended antenna may harm the desired link.',
 '排队积压|Queue backlog')
task('PROX','route seam radio','只有靠近内部排线的区域触控异常|A small region causes false touches',
 '触控错误只在某个狭窄区域出现，任务与无线通信稳定。|False touches occur in one small region. Task and radio remain stable.',
 '触控高阻线与内部无线馈线并排，改变内部分区的样板热点位置跟着移动。|A high-impedance touch trace follows a feed line. Hotspots move with internal partitioning.',
 '换相同外壳没有差异。错误不随信道占用率变化。|Changing identical covers has no effect. Occupancy does not predict errors.',
 '目标是减少机内路径之间的耦合。保持外部源位置不变，对比内部走线。|Reduce internal coupling. Compare internal routes at fixed external source position.',
 '移动外部源绕开敏感点不能证明触控路径已改善。|Moving the external source away would not validate the touch design.')
task('PROX','bond rfi radio','近场源靠近金属边框时闪屏|Blanking near the metal bezel',
 '闪屏事件不伴随启动计数变化。|Blanking without a boot.',
 '边框通过狭长弹片搭接，事件中边框与主壳压差升高。|A narrow spring bonds the bezel. Voltage across it rises during the event.',
 '弹片接触状态与闪屏相关。无线链路和模拟采集都稳定。|Spring contact tracks blanking. Radio and analog readout stable.',
 '优先验证机壳高频搭接，记录接触状态和不同组装样本。|Review chassis bonding and repeat across assemblies.',
 '发射源在附近不等于无线数据拥塞。|A nearby transmitter does not imply traffic contention.')


task('SUR','clamp energy core','保护件还在，后级却记录过压|The clamp survives but the load sees overvoltage',
 '只读虚拟档案。后级过压记录与事件同步，样机状态待评估。|Read-only virtual archive. Load overvoltage aligns with the event. Unit status pending.',
 '相同波形下保护器件分流记录在其脉冲能力内，钳位电压却高于后级设计窗口。|At the same waveform the protector current is within its pulse capability but clamp voltage exceeds the load design window.',
 '保护件端与后级记录接近，没有明显额外布线尖峰。|Clamp and load readings match with little added routing spike.',
 '先暂停受影响样机的任何操作。用独立虚拟副本核对钳位窗口，器件存活不足以证明后级受保护。|Stop work on the affected unit. Review the clamp window on a virtual clone. Protector survival is insufficient.',
 '更高的峰值功率不一定有更低的残压。|Higher peak power does not guarantee lower residual voltage.',
 '后级过冲|Load overshoot')
task('SUR','energy clamp tvs','标称功率更大，保护裕量却更小|A higher wattage rating leaves less margin',
 '事件后出现疑似过热标记，档案已封存。只评审副本。|Suspected overheating flagged. Archive isolated. Review clones only.',
 '候选件的功率标注基于不同波形。相同事件模型下其中一件分流超出设计窗口。|Power ratings refer to different waveforms. One part exceeds its current window on the same event model.',
 '两件钳位记录接近，后级压差也接近。|Similar clamp values and load voltage differences.',
 '必须先停用并评估。只在副本中比较相同波形下的分流、热应力和级间配合。|Stop and assess first. Compare current, thermal stress and coordination for the same waveform on clones only.',
 '只挑低钳位电压可能增加保护器件负担。|A lower clamp voltage alone can increase protector stress.',
 '脉冲负担|Pulse burden')
task('SUR','tvs clamp energy','保护件端正常，远端多出尖峰|A spike appears beyond the clamp',
 '同一低压信号端口样板，改版后保护件和后级距离变长。|The same low-voltage signal port now has a longer path between clamp and load.',
 '器件端波形相同，长支路版本在前沿出现附加压差。|Same clamp trace. The long branch develops an extra leading-edge voltage.',
 '同步差分记录已复核采样回路，峰值差异仅集中在快速变化阶段。|Independent differential recording checks the pickup path. The extra spike occurs only during fast change.',
 '残压差随路径和前沿改变，先复核寄生电感。浪涌与静电仍分别核定。|Residual differences follow geometry and edge speed. Review parasitic inductance. Qualify surge and ESD separately.',
 '若器件端也偏高才更支持钳位窗口不适配。|A high reading at the protector itself would better support a clamp-window issue.',
 '附加尖峰|Added spike')
task('SUR','bond energy validate','只有共模事件时，两个壳段之间出现压差|Chassis voltage during common-mode events',
 '同一工作模式，事件档案内只有共模组出现界面中断。|At the same mode, only archived common-mode events interrupt the interface.',
 '两壳段间的高频搭接路径狭长。事件时压差升高，保护地完整。|A long narrow bond links the chassis sections. Voltage rises across it. PE intact.',
 '线间记录和保护件热评估无对应异常，本机启动计数稳定。|Differential voltage and protector thermal review are quiet. Boot count stable.',
 '区分共模与差模事件。评审机壳路径而不改变任何安全连接。|Separate common and differential events. Review chassis paths without changing safety connections.',
 '仅增加线间保护或软件重试，不能验证壳体路径。|Differential protection or retries do not test the chassis path.')
task('DIP','hold sequence core','同一暂降，满载先重启|Full load reboots first',
 '轻载能维持，满载在输入恢复前就重启。|Light load rides through. Full load reboots before input recovery.',
 '同一输入轨迹和起始电压，满载时储能节点下降更快。|Matched input trajectory and initial voltage. Energy node falls faster at full load.',
 '欠压记录先于重启，复位释放发生在供电恢复以后。|Undervoltage precedes restart. Reset releases after recovery.',
 '故障起点在事件内，先比较可用能量和实际消耗，不能靠复位延迟提供能量。|The fault begins during the dip. Compare usable energy and demand. Reset delay cannot supply energy.',
 '磁环也不能补充这段缺失的能量。|A ferrite cannot replenish the missing energy.')
task('DIP','sequence hold recharge','电源恢复后连续启动两次|Two boots after supply recovery',
 '电压下降阶段没有异常启动，恢复后启动计数增加两次。|No extra boot during the fall. Two boots after recovery.',
 '复位释放早于辅助轨就绪，期间没有明显补电电流峰。|Reset releases before the auxiliary rail is ready. No recharge surge.',
 '第一次启动缺少外设，第二次启动才完成自检。|A peripheral is missing on the first boot. The second completes self-test.',
 '问题出现在释放和就绪次序，优先比较受监控的启动时序。|Release order is the clue. Compare supervised startup sequences.',
 '只增加储能不能保证多个电源轨的就绪顺序。|More energy alone does not coordinate rail readiness.')
task('DIP','recharge hold edge','第一次恢复时又跌了一次|A second sag at recovery',
 '主机挺过了原始暂降，恢复瞬间却出现一次额外欠压。|The host survives the initial dip. Another undervoltage occurs at recovery.',
 '补电电流峰与供电压降同步，断续任务尚未重启。|Recharge current spikes with supply sag before intermittent tasks restart.',
 '同样储能、补电较缓的档案中没有第二次跌落。|The same storage with gentler recharge avoids the second dip.',
 '比较补电限制设计，检查下一次事件前能否恢复足够能量。|Compare recharge limiting and check available energy before a subsequent event.',
 '盲目加大储能会改变补电量，未必改善恢复瞬间。|More storage changes recharge demand without necessarily improving recovery.')
task('DIP','validate sequence hold','启动正常，恢复的任务状态却不完整|A clean boot restores an inconsistent state',
 '电压恢复后只启动一次。任务记录的序号回退。|One reboot after recovery. Task sequence moves backwards.',
 '所有供电就绪记录早于任务恢复，写入日志显示中断发生在状态更新中间。|All rails are ready before task restoration. The interruption split a state update.',
 '恢复逻辑接受了不完整记录，未触发失效提示。|Recovery accepts a partial record with no invalid-state warning.',
 '优先验证状态完整性、版本一致和明确的安全恢复。异常时不能静默沿用旧数据。|Verify state integrity, version consistency and explicit safe recovery. Never reuse stale data silently.',
 '增加保持时间并不能保证任何中断时刻都能读到完整状态。|Longer hold-up cannot guarantee consistency for every interruption.',
 '恢复错误|Recovery faults')

task('PFMF','pair magshield core','工频毛刺随线圈方向变化|Hum changes with field orientation',
 '差分传感输入恒定。改变方向时工频误差显著改变。|Fixed differential input. Hum varies with field direction.',
 '去线与回线在机内分开绕行。缩小环面积的历史样件拾取较低。|Forward and return leads diverge. A smaller-loop sample has less pickup.',
 '独立测量链本身稳定。供电纹波没有对应变化。|Independent measurement stable. No matching supply ripple change.',
 '方向与环面积共同指向磁通拾取。先比较紧凑配对路径。|Direction and loop area suggest flux pickup. Compare tightly paired paths.',
 '普通射频磁环针对的频率和电流模式都不匹配。|A general RF core does not match this frequency or mode.')
task('PFMF','hall pair bond','零电流时，两个霍尔读数一起摆|Two Hall readings move together at zero load',
 '校准记录显示，目标电流在两个位置产生方向相反的有效信号。|Calibration shows the desired current gives opposite signals at two positions.',
 '外部工频场在两处近似同向同幅。传感器引线短且配对。|The external mains field is nearly common to both. Leads short and paired.',
 '零电流时两路一起偏移，差值明显更稳定。|Both channels drift together at zero current. Their difference is steadier.',
 '均匀外场和目标梯度可分离。核对差分感测的增益与失配。|Uniform interference differs from the desired gradient. Check gain and mismatch in differential sensing.',
 '仅收紧引线无法消除传感器本体对外场的响应。|Tighter leads cannot remove the sensor response to stray field.')
task('PFMF','magshield seam core','铝罩改善了射频，却挡不住工频|The RF cover does little at mains frequency',
 '敏感磁性元件位置固定。相同铝罩在射频项目中有改善。|Sensitive magnetic part fixed. The same aluminium cover helped at RF.',
 '工频场记录显示磁通仍穿过敏感区，壳体接缝导电性稳定。|Mains flux still crosses the sensitive region with stable seam conductivity.',
 '短接替代输入的独立记录排除了外部采集线的主要影响。|A substitute input record rules out dominant external lead pickup.',
 '低频磁场的屏蔽机制不同。比较能引导磁通的闭合结构，同时核查正常磁功能。|Low-frequency shielding works differently. Compare a continuous flux path and recheck intended sensing.',
 '继续补导电缝隙或增加射频磁环不一定改变低频磁通。|Conductive seams and RF cores may do little to low-frequency flux.')
task('PFMF','route pair decouple','只有辅助采集通道有工频波动|Only the auxiliary channel shows hum',
 '本机传感值与独立光学记录都稳定。|Local sensing and independent optical record are stable.',
 '辅助采集线有一长段贴着磁场源引出区域，线对绞合未变。|A paired auxiliary lead follows the field-source feed region for a long section. Twist unchanged.',
 '同线对不同监视走线档案中，波动只跟相邻区段变化。|With the same pair, variation follows only the adjacent monitoring run.',
 '先核监视链路。监视路径复核属于排除误判，不能声称样机获得了改善。|Check monitoring first. Resolving a measurement artifact is not a product fix.',
 '收紧线对可能减小拾取，但本案要先隔离邻近路径变量。|Pairing may help. Isolate the adjacent route variable first.',
 '监视偏差|Monitor error')
task('MAG','nfc magshield core','加了背板，正常读卡也变近|A metal plate shortens normal read range',
 '新外壳加入金属背板，静默时读距已下降。|A metal backing plate reduced range even without an event.',
 '功能线圈附近测得电感与谐振位置变化。外部线缆未改。|Coil inductance and resonance shift near the plate. Cables unchanged.',
 '同一标签和方向下，改变背板间隔的样件读距跟着变。|With matched tag and axis, read range follows plate spacing.',
 '先解决功能线圈失谐。静默功能不稳定时，不能直接把事件失败归于抗扰度。|Address coil detuning first. A bad baseline prevents a clean immunity claim.',
 '盲目加金属或套线磁环都可能错过真正变化的谐振条件。|More metal or a cable core may miss the resonance change.',
 '谐振偏差|Tuning error')
task('MAG','pair seam radio','线圈移到传感线旁，才出现尖峰|A local field near sensor leads creates spikes',
 '仅传感通道偏移，通信链路和无线占用没有变化。|Only the sensor deviates. Radio and traffic unchanged.',
 '局部场覆盖一段张开的往返线，最大误差与该段方向相关。|The local field overlaps a separated pair. Worst error follows its orientation.',
 '传感器本体处的同类事件反而较弱，独立采集证实偏差。|At the sensor body the response is weaker. Independent channel confirms the error.',
 '敏感区与回路重合，先检验有效环面积和回流配对。|The affected area overlaps the loop. Check area and return pairing.',
 '无线共存和机壳缝隙无法解释沿这段线定位的误差。|Coexistence and seams do not explain the localized response.')
task('MAG','route hall core','差分磁传感器遇到局部场仍漂移|A local field defeats differential sensing',
 '远处近似均匀场能抵消，局部线圈靠近其中一路时偏差大。|Uniform fields cancel. A local loop near one element causes large error.',
 '机内干扰源与一个磁敏点更近，另一点记录的杂散场很低。|An internal source is much closer to one element. Stray field at the other is weak.',
 '两路增益已校准。峰值随内部相对距离变化。|Gains calibrated. Peak follows internal separation.',
 '干扰有明显空间梯度。保持外部暴露条件，先对照可调整的内部相对位置。|The disturbance has a spatial gradient. Hold external exposure fixed. Compare allowed internal placement.',
 '差分结构本身不能消除两点完全不同的外场。|Differential sensing cannot cancel greatly different fields.')
task('MAG','balance rfi screen','局部事件只让一侧输入偏移|Only one arm shifts under a local event',
 '传感器替代源保持恒定，没有功能无线链路。|The substitute source is fixed. No intentional radio link.',
 '两路引线靠近线圈时拾取相近，两臂的输入网络容差差异较大。|Similar local pickup. Input networks have a large tolerance mismatch.',
 '差值在进入增益级以前出现。匹配较好的样板误差小。|The difference begins ahead of gain. A better matched sample has less error.',
 '同样拾取经过两种传递路径才变成差值。比较匹配网络并复查有效信号。|Similar pickup becomes unequal across the two networks. Compare matched paths and verify the desired signal.',
 '屏蔽外接线无法单独检验已记录的两臂容差。|External shielding cannot isolate input tolerances.')

task('HAR','pfc choke edge','只在电压波峰附近取电|Input current clusters near voltage crests',
 '输出功率相同。输入整流充电在每半周形成窄脉冲。|Same output power. Narrow charging pulses repeat each half-cycle.',
 '电源端基线电压接近预期，未见明显削顶。|Source voltage is near its reference without visible clipping.',
 '多项低次谐波升高，高频端口记录却相近。|Multiple low orders rise while RF port records remain similar.',
 '先看输入电流波形的形成方式。评估电流整形，复核逐次电流和转换损耗。|Inspect how input current is shaped. Evaluate waveform control and check individual orders and losses.',
 '高频磁性滤波或开关边沿调整不等于改善低次电流。|An RF choke or edge control is not a direct remedy for low orders.')
task('HAR','zero sense dm','过零附近出现窄脉冲|Narrow spikes near zero crossings',
 'PFC 在换相时出现短促电流突变，其余区间跟踪较好。|The PFC has brief commutation spikes. Tracking elsewhere is good.',
 '输入电压过零标记稳定，独立电流采集也看到该尖峰。|Stable voltage zero markers. Independent current acquisition confirms the spike.',
 '多次记录的尖峰锁定过零，而非固定的高频采样时刻。|Repeated spikes lock to zero crossing, not a single switching sample.',
 '先对照换相前后的控制行为，观察各次谐波是否一起改善。|Compare commutation control around zero and recheck individual orders.',
 '采样噪声可能误导控制，但当前独立记录确认了真实尖峰。|Sampling noise can mislead control, but the independent channel confirms a real spike.')
task('HAR','sense voltage bead','电流采样总在开关沿跳动|Current samples jump at switching edges',
 'PFC 反馈样本中反复出现尖峰，控制器随后修正占空比。|PFC feedback spikes trigger duty-cycle corrections.',
 '独立采集没有相同尖峰。误差与开关沿相位一致。|Independent trace lacks those spikes. Error locks to switch edges.',
 '输入电流包络随后变形，母线周期纹波保持相近。|The actual envelope distorts later. Bus ripple remains similar.',
 '错误样本在前，波形失真在后。先检验反馈采样窗口，保留保护和响应速度。|Bad samples precede distorted current. Review sampling while maintaining protection and response.',
 '单纯放慢电压环无法消除同步采样误差。|Slower voltage feedback does not remove sampling error.')
task('HAR','voltage zero core','跟踪越快，低次谐波反而越高|Faster tracking, larger low-order harmonics',
 '快速电压环版本的输入电流给定带有母线纹波形状。|The faster voltage loop imprints bus ripple on the current command.',
 '同负载下母线纹波与给定调制同步，过零附近无孤立尖峰。|Bus ripple and command modulation track at fixed load. No isolated zero-crossing spikes.',
 '功率因数变化很小，某一次谐波却明显上升。|Power factor barely changes while an individual order rises.',
 '电压反馈中的周期成分进入电流指令。比较电压环响应时兼顾负载阶跃。|Periodic feedback enters the command. Evaluate voltage-loop response together with load steps.',
 '功率因数接近不代表所有谐波都相同。过零控制没有明显线索。|Similar power factor does not imply equal harmonics. No strong zero-crossing clue.')
task('FLI','ramp core cycle','每次电机起动，电压都短暂下陷|Motor starts create short voltage drops',
 '任务启动时电机电流阶跃最大，持续运行稳定。|The largest current step occurs at motor startup. Running is steady.',
 '供电参考阻抗固定，压降与起动电流同步。|Reference impedance fixed. Drop follows starting current.',
 '单次启动记录重复一致，其他负载没有一起切换。|Individual starts repeat. No other loads switch together.',
 '优先看启动过程的电流变化，比较软启动时复核转矩、时间和温升。|Review starting current. Check torque, time and heat with a candidate ramp.',
 '磁环主要处理高频分量。改变重复周期不直接检验单次启动冲击。|A ferrite targets higher frequencies. Changing repetition does not test a single start.')
task('FLI','stagger ramp choke','两个负载单独起动都正常|Two benign starts coincide',
 '两个可调度的辅助机构同时开启时电流阶跃叠加。|Two flexible auxiliary drives start together and their steps add.',
 '同一参考阻抗下分别启动，单次变化小。总工作量相同。|Separate starts produce smaller changes at the same impedance and total work.',
 '最大压降总是出现在两个起动时刻重合时。|Largest drop always coincides with both starts.',
 '先验证任务重叠。错开起动也可能增加事件次数，需检查完整周期。|Check overlap first. Staggering may increase event count, so assess the whole cycle.',
 '软启动也可能降低峰值，但没有单独检验时间重叠。|A ramp can reduce peaks without isolating overlap.')
task('FLI','cycle stagger dm','加热器频繁切换，波动加重|A heater cycles more often',
 '单一路辅助加热，总能量接近，改版启停更频繁。|One auxiliary heater, similar energy, more switching cycles after revision.',
 '参考阻抗和单次电压变化相近，起动时没有额外浪涌。|Reference impedance and individual changes match. No extra startup surge.',
 '完整窗口中变化次数明显增加。温度控制允许在评审范围内调整。|More changes occur in the full window. Thermal control has a reviewed adjustment range.',
 '比较同能量下的控制周期和波动分布，保留温控要求与所有保护。|Compare cycling and fluctuation distribution at equal energy. Retain temperature control and safeguards.',
 '单个负载没有其他任务可错峰，不能只拿某次电压变化下结论。|There is no second load to stagger. One voltage change cannot represent the window.')
task('FLI','recharge ramp core','每次补充储能时都有压降|Each storage refill causes a dip',
 '电机已稳定运行，储能模块开始补电后输入电流升高。|Motor steady. Input current rises with storage refill.',
 '补电启动对应电压变化，其余运行阶段平稳。参考阻抗固定。|Voltage changes at refill onset. Other phases are steady at fixed impedance.',
 '同一工作周期，限制补电冲击的历史版本波动较小，但补电更慢。|With the same work cycle, a limited recharge version fluctuates less but refills slowly.',
 '补电带来的供电变化应与下一周期的储能需要一起评估。|Evaluate supply changes alongside energy required for the next cycle.',
 '电机并未在该时刻启动。改变它的起动曲线不能验证补电假设。|The motor was already running. Its start ramp cannot test the refill hypothesis.')
export const missionById=Object.fromEntries(missions.map(m=>[m.id,m]))

