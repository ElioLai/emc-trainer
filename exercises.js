// A pass is earned from the displayed values under a fixed virtual condition.
// entry = [starting positions, locked positions, upper bounds, mission, hint]
export const exercises=[
 [[0,0,0],[0],[40,60],
 '同一共模干扰。两段残余都要压低。|Keep the same common drive. Reduce residuals in both bands.',
 '多绕对高段未必有利。先比较两种材料，再看穿绕。|More passes may hurt the upper band. Compare materials first.'],
 [[1,0,0],[0],[22,32],
 '主要路径在屏蔽层。降低入口压差，尽量少改。|The cable shield dominates. Reduce entry voltage with minimal change.',
 '看看入口尾线在高频下是否引入了电感。|Check inductance at the shield entry.'],
 [[0,0,0],[2],[25,22],
 '不能放慢边沿。既要降低回路拾取，也要降低机壳搭接压差。|Keep edge speed. Reduce both loop pickup and chassis voltage.',
 '这两个问题分别在板内和机壳边界。|One path is on the board, the other at the chassis boundary.'],
 [[1,0],[0],[35,28,20],
 '保持差模工况。降低目标峰，不允许出现明显的新峰或漏电负担。|Under DM drive, lower the peak without a new resonance or excess leakage.',
 '试过差模 LC 后，还要看谐振点是否需要阻尼。|After DM filtering, check if resonance needs damping.'],
 [[0,1,0],[2],[40,20],
 '保持快速边沿。复核保护路径，同时保留数据信号质量。|Keep the fast edge. Review protection and maintain signal integrity.',
 '保护路径决定附加压差，数据质量还受电容影响。|Path affects overshoot. Capacitance loads the signal.'],
 [[0,0],[],[15,25],
 '既要抑制直流偏移，也要保留正常响应速度。|Reject DC offset while preserving response speed.',
 '检查两臂是否对称，避免输入滤波过度。|Check arm balance and avoid excessive input filtering.'],
 [[0,1,0],[1,2],[15],
 '方向和变化速率固定。只比较回路面积。|Keep axis and rate fixed. Compare only loop area.',
 '投影角不变时，感应幅度与面积成正比。|At fixed angle, amplitude scales with area.'],
 [[0,1,0],[1],[0,77,3],
 '满载中断后，下一轮前补足能量，同时控制补电冲击。|After a full-load interruption, refill before the next event and control stress.',
 '最大补电速度冲击大，最慢时下一轮又可能没充足。|Fast refill is stressful. Slow refill can leave the next cycle short.'],
 [[0,1,1],[],[5,5,5],
 '检查 3、5、7 次相对幅值。各次都要满足本题目标。|Check the relative 3rd, 5th and 7th components individually.',
 '看波峰形状、过零尖峰和周期调制分别影响了哪些次数。|Compare crest shape, zero spikes and modulation separately.'],
 [[0,0,1],[2],[30,4],
 '保留两个工作周期，减轻最大跌落，并记录启动次数。|Keep both cycles. Reduce peak drop and check start count.',
 '先看叠加，再看单次斜坡。变化次数并不会随跌落一起降低。|Check overlap and then ramp. Count may not fall with peak drop.'],
 [[1,0,1],[0],[0,50],
 '繁忙链路不能静默沿用旧值，同时控制等待负担。|On a busy link avoid stale values and control delay.',
 '明确标记失效和大量重试的作用不同。|Invalid flags and repeated retries serve different purposes.']
]
export function checkTargets(i,config,readings){
 const [start,locked,limits]=exercises[i]
 return locked.every(j=>config[j]===start[j])&&limits.every((max,j)=>Math.round(readings[j][1])<=max)
}

