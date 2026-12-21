# Simulation Zero — V3.0 Final Feature Completion QA

基线：Signature V2.9.3。批准范围：F01、F02、F04–F08。F03 明确排除。

## 功能状态

| 项目 | 结果 |
|---|---|
| F01 完整结算 | 数字与文字两协议报告，包括难度、胜负、尝试次数、提示、游戏内时间、人格及 ECHO 评价 |
| F02 成就 | 10 项触发条件；持久化、去重；纯粹逻辑与静默胜利会排除使用辅助的局 |
| F03 个人统计 | 未开发；无总局数、胜率、平均次数或个人统计页 |
| F04 分享成绩 | 仅复制本局报告字段，不包含谜底、原始猜测或明文答案；无法访问剪贴板时显示可手动复制的文字 |
| F05 音效 | 本地 Web Audio 合成，默认关闭；不含背景音乐 |
| F06 存档 | 自动保存各难度当前局、个人设置、人格、成就和通讯；JSON 导入验证、导出、清除确认；可用文本备份作为下载替代 |
| F07 动画 | 轻量页面过渡、按键响应、报告/成就及移动端模式选择动画；支持游戏与系统减少动态效果 |
| F08 关于 | 版本、原创项目署名、离线和隐私说明 |

## 测试执行

- 37 项 V2.9.3 兼容回归 + 19 项 V3.0 专项测试，均通过。
- 使用 Node.js VM 模拟 DOM、事件、储存、计时和音频接口，未使用真实浏览器。
- HTML 中未检出外部资源引用或 inline onclick。
- 浏览器二进制缺失，无法进行本地 Chromium 渲染。本次不宣称 T14 通过。

### 测试清单

- PASS 1 L01 first launch language choice after opening
- PASS 2 L02 Chinese button sets language before guide
- PASS 3 A01 guide opens Play selector
- PASS 4 A02 number independent page + localized status
- PASS 5 A03 cipher separate, hint and draft preserved
- PASS 6 L03 settings language changes immediately
- PASS 7 L04 switch preserves number guess and history
- PASS 8 L05 switch preserves cipher draft, hint and translated result
- PASS 9 L06 all main screens and AI Lab mode choice localized
- PASS 10 L07 preference persists in session reload
- PASS 11 L08 storage unavailable does not break either language
- PASS 12 No inline event handlers, no remote resources; mobile CSS present
- PASS 13 repeat, loss, reset
- PASS 14 tone independence, subtitles, persistence
- PASS 15 level 0
- PASS 16 level 1
- PASS 17 level 2
- PASS 18 level 3
- PASS 19 level 4
- PASS 20 level 5
- PASS 21 HT 0
- PASS 22 HT 1
- PASS 23 HT 2
- PASS 24 HT 3
- PASS 25 HT 4
- PASS 26 HT 5
- PASS 27 HT limit and loss
- PASS 28 random weights and repeat exclusion
- PASS 29 round lock, manual, independence
- PASS 30 hidden discovery and archive persistence
- PASS 31 daily identity persists
- PASS 32 Silent
- PASS 33 Minimal
- PASS 34 Balanced
- PASS 35 Detailed
- PASS 36 On Demand
- PASS 37 defaults override legacy only
- PASS 38 F01 result report fields and fixed completion time
- PASS 39 F01 active time pauses outside game
- PASS 40 F01 cipher success/loss report parity
- PASS 41 F02 first, pure, silent; no duplicate award after restore
- PASS 42 F02 assistance disqualifies Pure Logic and Silent Victory
- PASS 43 F02 last chance and nightmare awards
- PASS 44 F02 cipher + daily operator awards
- PASS 45 F02 real visible unlocks all transmissions and all seven personas
- PASS 46 F04 spoiler-free share; copy fallback available
- PASS 47 F05 sound is opt-in and audio calls are guarded
- PASS 48 F06 restore active Number exact secret, guesses, hints, persona by difficulty
- PASS 49 F06 restore active Cipher draft, history, hint count, persona
- PASS 50 F06 import restores settings and progress across devices
- PASS 51 F06 invalid data never replaces live state, including XSS strings
- PASS 52 F06 export JSON fallback valid and does not leak via share
- PASS 53 F06 cancellation, confirmed clear, clean reload
- PASS 54 F06 backward migration: V2 daily progress
- PASS 55 F06 blocked storage still permits backups and play
- PASS 56 F07 reduced motion and F08 About, no F03 statistics

## 约定和局限

- 时间以打开对应游戏页且页面可见的实际经过时间计算；离开游戏、隐藏页面和关闭页面暂停。
- 声音默认关闭。浏览器的音频允许策略、实际音量、下载、剪贴板和触屏行为尚需 T14。
- JSON 存档为本地可编辑数据，包含可恢复未完成局所需的答案；请仅分享成绩文字。没有服务器认证或防作弊。
- 导入会替换当前进度和设置。恢复旧 V2.9.3 每日记录依赖两个文件能够读取同一浏览器储存；若浏览器隔离 file:// 地址，旧记录不一定可迁移。V3.0 可通过 JSON 在同源限制之外转移。
- 每个难度/玩法仅保留当前局，日挑战只保留当日，不保存历史个人统计。暂停后 ECHO 对话选择可由已提交的证据重建，未保证逐字恢复对话内部状态。
- 成就从本版本后的完成事件开始计算；已解锁人格和通讯可满足收集型成就。
- 同时打开多个副本的储存并发同步尚未实现；建议一次使用一个游戏页面。
- T14 强制验收仍待完成。此版本是功能冻结候选，非正式发布。

## 校验

HTML SHA-256: 67d42284ceb58398a8a06ba3e98b51f2fe8974e9459ca7dc59941b5a64c3483b
