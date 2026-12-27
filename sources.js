// Public links for background reading, not data feeds.
export const sources = {
  "ring": {
    "author": "村田 Murata",
    "title": "噪声对策的基础 8 · Ferrite Cores",
    "note": "图 2–4，频率、穿绕与共模|Figs. 2–4, turns, frequency and common mode",
    "url": "https://article.murata.com/zh-cn/article/basics-of-noise-countermeasures-lesson-8"
  },
  "choke": {
    "author": "村田 Murata",
    "title": "Basics of Noise Countermeasures 6 · Common Mode Choke Coils",
    "note": "共模与差模、磁通方向|Common vs differential flux",
    "url": "https://article.murata.com/en-global/article/basics-of-noise-countermeasures-lesson-6"
  },
  "c14": {
    "author": "村田 Murata",
    "title": "噪声对策的基础 14 · Power Line Chokes",
    "note": "电源共模扼流圈及漏感|Power chokes and leakage inductance",
    "url": "https://article.murata.com/zh-cn/article/basics-of-noise-countermeasures-lesson-14"
  },
  "we": {
    "author": "Würth Elektronik",
    "title": "EMC Shielding – a practical guide · V1.3",
    "note": "第 17–18、38–39 页，孔缝、尾线与周向连接|pp. 17–18, 38–39, apertures and termination",
    "url": "https://www.we-online.com/files/pdf1/wrth2me.pdf"
  },
  "shield": {
    "author": "LearnEMC",
    "title": "Introduction to Practical Electromagnetic Shielding",
    "note": "Magnetic-Field Shields，不同材料与频段|Magnetic-Field Shields, materials vs frequency",
    "url": "https://learnemc.com/practical-em-shielding"
  },
  "cable": {
    "author": "LearnEMC",
    "title": "EMC Question of the Week · 2025-06-16",
    "note": "屏蔽泄流线和尾线的频率限制|Drain wires and pigtail limitations",
    "url": "https://learnemc.com/qotw-250616"
  },
  "wire": {
    "author": "Analog Devices",
    "title": "Ask the Applications Engineer—10 · About Wire",
    "note": "感应面积、双绞、距离|Induction, twisted pairs and spacing",
    "url": "https://www.analog.com/en/resources/analog-dialogue/articles/about-wire.html"
  },
  "path": {
    "author": "Texas Instruments",
    "title": "SLLA414A · High-Speed Layout Guidelines for Signal Conditioners and USB Hubs",
    "note": "第 6–8 页，参考平面与回流|pp. 6–8, reference planes and returns",
    "url": "https://www.ti.com/lit/an/slla414a/slla414a.pdf"
  },
  "ti2": {
    "author": "Texas Instruments",
    "title": "SNVA721A · Low Radiated EMI Layout Made SIMPLE with LM4360x and LM4600x",
    "note": "§2.2–2.3，快速变化的电流回路|§2.2–2.3, fast current loops",
    "url": "https://www.ti.com/lit/an/snva721a/snva721a.pdf"
  },
  "ti": {
    "author": "Texas Instruments",
    "title": "SLYY208 · An Engineer’s Guide to Low EMI in DC/DC Regulators",
    "note": "第 33 页，边沿、缓冲及损耗|p. 33, edge rate, snubbers and loss",
    "url": "https://www.ti.com/lit/eb/slyy208/slyy208.pdf"
  },
  "dm": {
    "author": "Analog Devices",
    "title": "A Practical Method for Separating Common-Mode and Differential-Mode Emissions in Conducted Emissions Testing",
    "note": "图 5–6，特定稳压器的共差模分离|Figs. 5–6, converter example",
    "url": "https://www.analog.com/en/resources/analog-dialogue/articles/separating-common-mode-and-differential-mode-emissions-in-conducted-emissions-testing.html"
  },
  "filter": {
    "author": "Analog Devices",
    "title": "Speed Up the Design of EMI Filters for Switch-Mode Power Supplies",
    "note": "图 7–8，差模输入滤波与谐振|Figs. 7–8, DM filter and resonance",
    "url": "https://www.analog.com/en/resources/analog-dialogue/articles/2020/03/23/15/02/speed-up-the-design-of-emi-filters-for-switch-mode-power-supplies.html"
  },
  "bead": {
    "author": "Analog Devices",
    "title": "AN-1368 · Ferrite Bead Demystified",
    "note": "直流偏置、谐振峰和阻尼|DC bias, resonance and damping",
    "url": "https://www.analog.com/en/resources/app-notes/an-1368.html"
  },
  "rf": {
    "author": "Analog Devices",
    "title": "MT-070 · In-Amp Input RFI Protection",
    "note": "第 1–3 页，整流、输入对称性与带宽|pp. 1–3, rectification, balance and bandwidth",
    "url": "https://www.analog.com/media/en/training-seminars/tutorials/mt-070.pdf"
  },
  "esd": {
    "author": "Texas Instruments",
    "title": "SLVA680A · ESD Protection Layout Guide",
    "note": "第 2 节，寄生电感与保护路径|§2, layout inductance and protection path",
    "url": "https://www.ti.com/lit/an/slva680a/slva680a.pdf"
  },
  "air": {
    "author": "Texas Instruments",
    "title": "SLAA530B · MSP430 System-Level ESD Considerations",
    "note": "§2.1，机壳、开孔与线缆|§2.1, enclosures, openings and cables",
    "url": "https://www.ti.com/lit/an/slaa530b/slaa530b.pdf"
  },
  "crt": {
    "author": "Texas Instruments",
    "title": "SLVA793A · Capacitance Requirements for High Speed Signals",
    "note": "第 2–3 节，眼图与保护器件电容|§§2–3, eye diagrams and capacitance",
    "url": "https://www.ti.com/lit/an/slva793a/slva793a.pdf"
  },
  "eft": {
    "author": "Microchip",
    "title": "AN2587 · EMI, EMC, EFT, and ESD Circuit Design Considerations for 32-bit MCUs",
    "note": "§5、11、12，布局、软件防护与复位|§§5, 11, 12, layout, firmware and reset",
    "url": "https://ww1.microchip.com/downloads/en/AppNotes/00002587A.pdf"
  },
  "surge": {
    "author": "Texas Instruments",
    "title": "SLYY152 · Demystifying surge protection",
    "note": "第 6–7 页，源条件和保护器件能力|pp. 6–7, surge source and protection capability",
    "url": "https://www.ti.com/lit/wp/slyy152/slyy152.pdf"
  },
  "super": {
    "author": "Analog Devices",
    "title": "How Voltage Supervisors Address Power Supply Noise and Glitches",
    "note": "电压监控、迟滞和延时|Supervision, hysteresis and delay",
    "url": "https://www.analog.com/en/resources/analog-dialogue/articles/voltage-supervisors-address-power-supply-noise-and-glitches.html"
  },
  "pf": {
    "author": "Texas Instruments",
    "title": "SSZTDA2 · How to Reduce THD of a PFC",
    "note": "采样、过零尖峰和电压环|Sensing, zero crossing and voltage loop",
    "url": "https://www.ti.com/document-viewer/lit/html/SSZTDA2/GUID-A52B0A72-B6F3-4F7F-89A8-0748B331042F"
  },
  "fli": {
    "author": "Pacific Power Source",
    "title": "Programmable Output Impedance · Simulating Grid Impedance",
    "note": "第 5 页，供电阻抗与闪烁测试|p. 5, grid impedance in flicker tests",
    "url": "https://pacificpower.com/wp-content/uploads/2025/11/Programmable-Output-Impedance-App-Note.pdf"
  },
  "soft": {
    "author": "ABB",
    "title": "1SFC132060M0201 · Softstarter Handbook",
    "note": "启动电流、转矩和斜坡|Starting current, torque and ramps",
    "url": "https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf"
  },
  "an": {
    "author": "Analog Devices",
    "title": "Low Profile Supercapacitor Power Backup with Input Current Limiting",
    "note": "储能、负载和补充充电限制|Storage, load and recharge limit",
    "url": "https://www.analog.com/en/resources/technical-articles/low-profile-supercapacitor-power-backup-with-input-current-limiting.html"
  },
  "nfc": {
    "author": "NXP",
    "title": "AN13219 · PN7160 Antenna Design and Matching Guide · Rev. 1.5",
    "note": "§3，金属环境、铁氧体片与调谐|§3, metal, ferrite sheets and tuning",
    "url": "https://www.nxp.com/docs/en/application-note/AN13219.pdf"
  },
  "leak": {
    "author": "TDK-Lambda",
    "title": "Key Points to Consider When Managing EMI in Medical Equipment",
    "note": "医疗电源滤波、对地漏电流和接触电流|Medical filters, earth leakage and touch current",
    "url": "https://blog.uk.tdk-lambda.com/uk/2017/11/15/key-points-to-consider-when-managing-emi-in-medical-equipment/"
  },
  "scope": {
    "author": "Rohde & Schwarz",
    "title": "Understanding EMI Debugging",
    "note": "近场定位的用途与限制|Near-field probes and localization",
    "url": "https://www.rohde-schwarz.com/us/products/test-and-measurement/essentials-test-equipment/rs-essentials-digital-oscilloscopes/understanding-emi-debugging_254516.html"
  },
  "fda": {
    "author": "US FDA",
    "title": "Electromagnetic Compatibility (EMC) of Medical Devices · 2022",
    "note": "第 11–12、16 页，基本性能、判据与变更，属美国指导文件|pp. 11–12, 16, performance, criteria and changes. US guidance",
    "url": "https://www.fda.gov/media/94758/download"
  },
  "wireless": {
    "author": "US FDA",
    "title": "Wireless Medical Devices",
    "note": "无线共存、服务质量与风险|Coexistence, quality of service and risk",
    "url": "https://www.fda.gov/medical-devices/digital-health-center-excellence/wireless-medical-devices"
  },
  "hall2": {
    "author": "Texas Instruments",
    "title": "SLOA237 · Bus Bar Theory of Operation",
    "note": "差分霍尔传感与外部杂散磁场|Differential Hall sensing and stray fields",
    "url": "https://www.ti.com/lit/an/sloa237/sloa237.pdf"
  },
  "surge2": {
    "author": "Texas Instruments",
    "title": "SLVAE53 · TVS Surge Rating: Power vs. Current",
    "note": "波形、峰值电流与钳位|Waveform, peak current and clamp",
    "url": "https://www.ti.com/lit/ab/slvae53/slvae53.pdf"
  },
  "fli4": {
    "author": "Yokogawa",
    "title": "IEC Harmonic and Voltage Fluctuation/Flicker Test",
    "note": "谐波和波动测试的区别|Harmonics vs voltage fluctuations",
    "url": "https://tmi.yokogawa.com/library/resources/application-notes/iec-harmonic-and-voltage-fluctuationflicker-test/"
  },
  "fli5": {
    "author": "Yokogawa",
    "title": "WP FLICKER-01EN · Voltage Fluctuation / Flicker",
    "note": "电压变化量和闪烁评估|Voltage change vs flicker evaluation",
    "url": "https://cdn.tmi.yokogawa.com/1/9105/files/Voltage_Fluctuation_Flicker_International_Standards_and_Measurement_Techniques_-_Standard.pdf"
  },
  "mt": {
    "author": "Analog Devices",
    "title": "MT-031 · Grounding Data Converters and Solving the Mystery of AGND and DGND",
    "note": "第 2–3 页，共阻抗、星形回流与连续参考面|pp. 2–3, common impedance, star returns and reference planes",
    "url": "https://www.analog.com/media/en/training-seminars/tutorials/MT-031.pdf"
  },
  "pe": {
    "author": "Tektronix",
    "title": "Floating Oscilloscope Measurements and Operator Protection",
    "note": "测量安全，保持仪器保护接地|Measurement safety and protective grounding",
    "url": "https://www.tek.com/en/documents/technical-brief/floating-oscilloscope-measurements-and-operator-protection"
  },
  "adc": {
    "author": "Texas Instruments",
    "title": "SBAA548A · EMC Compliance Testing for Precision ADC Systems",
    "note": "§2.1、3，精密 ADC 参考板和抗扰记录实例|§§2.1, 3, precision ADC example and immunity records",
    "url": "https://www.ti.com/lit/an/sbaa548a/sbaa548a.pdf"
  },
  "analog": {
    "author": "Texas Instruments",
    "title": "TIDU299 · Low Cost Loop-Powered 4–20 mA Transmitter, EMC/EMI Tested",
    "note": "§2.3，工业发送端参考设计，不能照搬参数|§2.3, industrial transmitter example. Do not transfer ratings",
    "url": "https://www.ti.com/lit/ug/tidu299/tidu299.pdf"
  },
  "spread": {
    "author": "Texas Instruments",
    "title": "SNVA813 · Using the LP8860-Q1 for Low EMI Automotive Designs",
    "note": "图 44–47，特定驱动器的扩频前后比较|Figs. 44–47, device-specific spread-spectrum comparisons",
    "url": "https://www.ti.com/lit/an/snva813/snva813.pdf"
  }
}
