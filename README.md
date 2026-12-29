# EMC Lab · 实战培训与整改工作台

> [!IMPORTANT]
> **[MIT + Commons Clause 1.0](LICENSE)**
>
> 个人和企业均可免费使用、修改和分享。**禁止直接转售或换名出售**，也不得对价值全部或主要来自本软件功能的产品或服务收费。可以集成到有独立价值的商业产品中，前提是其价值并非全部或主要来自本软件。分发副本或实质性部分时，请保留版权声明和完整许可（含 Commons Clause）。
>
> Free to use, modify and share, including for internal business use. **No direct resale or rebranding for sale.** You may integrate this software into commercial products, but you may not charge for products or services whose value derives entirely or substantially from its functionality. Include the copyright and full license notices, including the Commons Clause, in copies or substantial portions.

**[在线打开实战训练](https://eliolai.github.io/emc-trainer/)** · [按现象速查](https://eliolai.github.io/emc-trainer/%E6%95%B4%E6%94%B9%E9%80%9F%E6%9F%A5.html) · [打印版 PDF](https://eliolai.github.io/emc-trainer/EMC%E6%95%B4%E6%94%B9%E9%80%9F%E6%9F%A5.pdf)

[下载 ZIP](https://github.com/ElioLai/emc-trainer/archive/refs/heads/main.zip) · [MIT + Commons Clause 1.0](LICENSE) · [实战预览](checks/1366-start-v2.png)

[离线单文件](审阅/index.html) · [本地速查页](审阅/整改速查.html) · [20 页打印版](审阅/EMC整改速查.pdf) · [核验记录](checks/核验.md)

可直接双击 `审阅/index.html`，完整训练只需要这一个文件，不用安装。建议在现代 Chrome 或 Edge 打开。速查网页可单独阅读，保留同目录下的 index.html 才能从速查跳转练习。PDF 是原创教学手册，未收录标准、说明书或第三方课程的原页。

## 第一次试学

- 从 RE1 开始。点设备、线束和接收机三个标注，查看哪两条证据一起变化。也可以点右侧的同名条目。拖动旋转，控制条可俯视、缩放、复位。手机向下滑到判题区。没有 WebGL 时使用可点击的简图。
- 先判断路径，再单独试改。至少比较针对该路径的方案和另一个方案。每个方案从同一原样开始，观察 A 原样、B 改动、A′ 还原。试改按钮下方有具体改动和代价说明。读数要看目标和副指标两行。
- 先判断还原可不可比，再判断改善是否超过示例重复波动，同时检查副指标。训练结果分保留候选、退回优化、重建基线、改查其他路径。点“换一组数据重练”，同一方法会遇到不同结果。
- “分层解说”包含现象、布置、原理、整改。原理再分通俗理解、物理机制和技术依据。完成定位后开放本关解释。措施库始终可查。
- “自由实验”可切换 11 个互动模型。点“接任务”可锁定工况、查看目标并逐项调整。左边是当前读数，右边是本练习的上界。结果满足约束时显示完成标记。
- “盲测”每项抽一个证据组合，每轮 13 题。相同现象可能需要不同处理。只计第一次选择，答错会说明什么证据才支持所选行动。结果页可回看并跳转练习。
- “取证入门”保留原有五个教学案例，适合先学识别混杂变量，再进入整改实战。训练界面支持中英文，速查网页及打印手册为中文。

## 建议路线

| 先练什么 | 可直接找的编号 | 学习目标 |
| --- | --- | --- |
| 屏蔽、接地、磁环 | RE1、RE2、RE3、RE9、ESD3、RE6 | 区分缝隙、屏蔽层端接、机壳搭接、板上回流与电缆共模 |
| 传导与滤波 | CE1、CE2、CE3、CE5、CE6 | 分清共模、差模、偏置、谐振、漏电预算 |
| 抗扰误判 | ESD4、EFT2、EFT4、CS1、RS2、PROX2 | 查静默状态、供电、旧数据、射频整流和无线共存 |
| 电源事件 | SUR1、SUR2、DIP1、DIP2、DIP3 | 先排损伤，再看钳位、能量、恢复和补电 |
| 磁场与电能质量 | PFMF1、PFMF3、MAG1、HAR3、FLI2 | 区分磁通拾取、失谐、过零畸变与负载重叠 |

13 个试验项目共有 60 个整改情境，另有 5 个取证入门案例。RE 9 个，CE 7 个，ESD、EFT、CS、RS、无线近场、浪涌、暂降、工频磁场、近场磁场、谐波和闪烁各 4 个。盲测 39 组独立记录，11 个自由实验各有一个挑战。编号是本项目教学代号。

## 资料与适用边界

1. [速查表的原文索引](审阅/整改速查.html#reading0)列出 38 份中英文公开课程、厂商应用笔记、仪器技术说明与 FDA 指导资料。按问题取样，未穷尽网上培训。每条措施从“措施库”可查原文、机理和案例，跳转外部资料才需联网。
2. [families.js](families.js) 记录各项目采用的 IEC/CISPR 公开目录版本、出版物号和范围，训练页点“依据与边界”可查。另参考 [IEC 60601-1-2:2014+AMD1:2020](https://webstore.iec.ch/en/publication/67554) 的医疗背景。基础方法版本和产品适用版本需分别核对，不能直接拼成医疗符合性试验计划。未判断中国具体产品登记、限值、修订过渡或合格结论。
3. 所有案例、计数、指数、挑战目标和复测读数为合成教学内容。章节与链接提供背景，不能推出这些数值。模型不求解真实器件、天线或场强。场景只标注证据区域，绿色局部标记表示设计改动，未画完整电路。回放和仪器曲线为示意，不能读取测试量值。**模拟手接线待确认 · 非比例**，不展示接法，不计分。
4. A/B/A′ 复测用三个虚拟副本。训练规定以 A 为参考，A′ 与 A 相差超过 3 时优先重建基线，B 的下降不超过 3 时不能确认收益，有明确收益时若副指标增加超过 3 则退回优化。±3 不是测量不确定度、规范容差或工程通用阈值。四类结果重复轮换，不估算真实成功概率。
5. 自由实验混合预设与简化计算。磁通按均匀变化场、单环投影演示，供电保持按能量收支演示，谐波按对称单周期正弦投影演示，闪烁只显示电压变化和次数，未计算 Pst 或 Plt。具体参数见 [sandbox.js](sandbox.js) 和 [exercises.js](exercises.js)。
6. 全程离线模拟，无设备接口。勿照图搭台、接线或修改实物。保护接地、隔离、必要的复位和报警始终保留。出现危险或疑似损伤应停用并交由合格人员评估。整机安全、基本性能、受影响的其他试验及最终量产配置需要独立审核。

## 进度与隐私

训练在本机浏览器 localStorage 使用 `emc.lab.fixes.v2` 和 `emc.lab.practice.1`。记录每个整改案例的进度、笔记、通关次数和最近四轮摘要，自由实验已完成任务及最近一次盲测也保存在本机。重开盲测将替换上一套。当前页可下载 TXT 练习记录，含已练案例、笔记和本轮盲测作答。文件不包含用户身份，不填写真实客户、患者或其他敏感资料。

更换浏览器、文件路径、站点来源，或清理网站数据可能导致历史记录不可用。浏览器禁止存储时仅当前页有效。没有账户同步、后台遥测或云端上传。

## 开发与复测

- Node 24，three 0.188.0，rolldown 1.6.0。依赖已在 node_modules 时运行 `node build.mjs`。首次构建可在仓库根目录运行 `npm install` 和 `npm run build`。构建只从该目录读取构建工具、Three.js 与许可。
- `page.html`、`practice.css` 负责样式。主入口为 `main.js`，`practice.js` 管理交互，`lab.js` 负责三维，`intro.js` 和 `cases.js` 负责入门。关卡在 `missions.js`，措施在 `methods.js`、`changes.js` 与 `lookup.js`，复测判定在 `trials.js`，盲测在 `assessment.js`。参考资料在 `sources.js`，`guide.mjs` 生成速查网页。
- 可选 PWA 使用 `python -B -m http.server 8765 --bind 127.0.0.1 --directory 审阅`，浏览器访问 http://127.0.0.1:8765/index.html 。首次完成缓存后可离线使用，更新时关闭旧页再打开。PWA 缓存训练网页、速查网页、图标和清单，不缓存外部原文或 PDF。
- 静态检查运行 `node verify.mjs`。浏览器测试用 Python Playwright、Pillow 与 Chrome，运行方法见[核验记录](checks/核验.md)。需要重新出打印版时运行 `python -B print_guide.py`，还需 PyMuPDF 与 Poppler。PDF 导出和页面渲染检查在本机完成。
- 本项目无网络运行依赖。运行 [Three.js](https://github.com/mrdoob/three.js) 采用 MIT，完整许可保留于单文件。构建用 [Rolldown](https://github.com/rolldown/rolldown) MIT。仅检查和制版使用 [Playwright](https://github.com/microsoft/playwright-python) Apache-2.0、[Pillow](https://github.com/python-pillow/Pillow) MIT-CMU、[PyMuPDF](https://github.com/pymupdf/PyMuPDF) AGPL/商业双许可、[Poppler](https://poppler.freedesktop.org/) GPL 及本机 Chrome，未随包分发这些工具。原图谱只作界面和项目范围参考，不附带其源码、模型、标准资料或截图。

## 在线使用与发布

首次打开后可缓存训练和速查网页。PDF 请单独下载。旧页面关闭后再打开可使用新版本。

更新课程后，请按上面的构建步骤重新生成 `审阅` 目录。将更新后的网页文件提交到 `main` 后，[GitHub Pages 部署流程](https://github.com/ElioLai/emc-trainer/actions/workflows/pages.yml) 会发布本站。

## 免费使用与二次开发

本版本的原创代码、教学图示和配套文档适用[MIT + Commons Clause 1.0](LICENSE)。第三方组件沿用各自许可证。引用的标准、手册、商标及外部资料归各自权利人所有。

## Quick start

[Open the interactive lab](https://eliolai.github.io/emc-trainer/). Investigate interference paths across 13 EMC tests and compare 60 troubleshooting scenarios using synthetic data. [Download the ZIP](https://github.com/ElioLai/emc-trainer/archive/refs/heads/main.zip), extract it and open `审阅/index.html` in a modern browser. No server or account is required. See the [MIT + Commons Clause 1.0 terms](LICENSE). Third-party materials retain their own terms.
