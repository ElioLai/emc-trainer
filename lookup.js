// Search terms include field shorthand. A match is a study lead, not a recommendation.
export const aliases={
 core:'加磁环 套磁环 卡扣磁环 卡磁环 磁夹 磁芯 ferrite clamp common mode CM',
 turns:'绕几圈 加磁环 穿心 多绕 线圈 磁芯 turns parasitics',
 choke:'共模电感 共模滤波器 CMC 磁性器件',
 dm:'差模电感 差模滤波器 X电容 安规电容 EMI filter DM',
 leak:'Y电容 安规电容 对地电容 保护地 PE 接地 医疗 滤波器 漏电',
 screen:'屏蔽接地 屏蔽层接地 单端接地 两端接地 双端接地 360度 环接 屏蔽线 猪尾巴 辫子线 接头 braid drain pigtail',
 seam:'屏蔽罩 机箱 导电布 导电泡棉 簧片 衬垫 缝隙',
 bond:'接地 搭接 屏蔽接地 机壳地 地线 接地带 地环路 保护地 PE chassis ground',
 return:'接地 地平面 地回路 地线 数字地 模拟地 单点接地 多点接地 接地环路 PCB 过孔 地分割 GND AGND DGND ground split',
 pair:'双绞线 对绞 信号回路 回流路径',
 rfi:'放大器 运放 滤波器 低通 RFI 解调 ADC',
 edge:'慢边沿 栅极 栅电阻 驱动强度 slew rate',
 snub:'RC吸收 吸收电路 阻尼 吸收网络 snubber',
 decouple:'旁路 去耦电容 退耦 掉电',
 tvs:'ESD管 防静电 保护二极管 钳位 静电二极管',
 clamp:'钳位电压 TVS 二极管 残压 过压',
 energy:'浪涌保护 TVS 脉冲功率 保护配合',
 lowcap:'信号完整性 眼图 USB ESD保护',
 magshield:'工频屏蔽 磁场 屏蔽材料 磁路',
 hold:'储能电容 保持时间 暂降 掉电 断电',
 validate:'软件 误码 丢包 重试 误报警',
 sequence:'欠压 棕断 BOD 掉电复位 重启',
 route:'串扰 走线 布局 强弱电 布线',
 loop:'开关电源 DC/DC 变换器 旁路电容 PCB布局',
 radio:'WiFi 蓝牙 无线 干扰 共存 延迟',
 ramp:'软启动 缓启动 电机 起动电流'
}
export const quick=[
 ['core','加磁环|Ferrite','整束净电流跟峰值一起变？|Does net cable current track the peak?'],
 ['seam','做屏蔽|Shield','热点集中在门盖长缝？|Is the lid seam a hotspot?'],
 ['bond','查接地|Bonding','机壳导通却有瞬态压差？|DC continuity but a fast voltage drop?'],
 ['return','看回流|Return','快速走线跨过参考缺口？|Does a fast trace cross a plane void?']
]
export const practical={
 core:'先定目标频段，再固定线位。套整束主要比较共模，改变单根导线会改变电流条件。磁环与板上磁珠不能互相替代。|Choose the problem band and fix routing. A whole bundle mainly addresses common current. A single conductor changes current conditions. Cable cores and chip beads are not interchangeable.',
 screen:'周向端接描述接口接触方式，单端或双端描述整个系统的连接拓扑。二者不是同一个问题。|A circumferential bond describes local contact. One-ended or two-ended describes system topology. Decide them separately.',
 bond:'保护地 PE 用于安全，机壳搭接处理壳段间的高频压差，信号参考承载本域回流。保留保护地，先画清电流往哪儿回。|PE is protective. Chassis bonds address voltage between sections. Signal references carry local returns. Preserve PE and identify the current path.',
 return:'星形连接可能减少低频共阻抗耦合，高频下长支路却有额外电感。模拟与数字分区先理清电流路径，不能见到 AGND 和 DGND 就割平面。|A star can reduce shared low-frequency impedance but long branches add inductance. Plan the return paths before interpreting AGND and DGND labels.',
 leak:'常见的对地 Y 类电容涉及安全与漏电预算。此处只比较已评审的模块，不给电容量、接线或跨隔离方案。|Y capacitors affect safety and leakage. Compare reviewed modules only. No wiring or barrier changes are prescribed.',
 dm:'线间滤波与对地滤波作用不同。交流入口的安规器件类别、额定和保护另行核定，不能按本题替换器件。|Line-to-line and earth paths differ. AC safety classes, ratings and protection require separate assessment. Do not replace hardware from this example.',
 seam:'壳体有孔缝和线缆穿出。先定位哪条边界泄漏，再比较设计。临时包覆不能替代通风、耐久和最终配置验证。|Identify which boundary leaks, including cables and openings. Temporary covers cannot replace ventilation, durability and final-configuration verification.'
}
