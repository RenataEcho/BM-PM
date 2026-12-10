---
title: 'FR-wen-007 第三轮批注：逐稿领取'
created: '2026-12-08'
status: 'done'
route: 'oneshot'
---

<frozen-after-approval>
## Intent

仅改FR-wen-007 Demo与对应设计文档。账号平台改Tag；账号运营只用剪辑手绑定词，无任何提词入口，单稿自动绑定、多稿选择序号后使用所选绑定词。多稿显示剩余素材／数字选择，已领／占用禁选。所有类型支持前5秒播放预览。保持最新PC附件菜单及上一轮其它有效设计。
</frozen-after-approval>

## Implementation Notes

- 稿件独立itemId／状态／keyword；费用和账号上下文快照保留itemId。单稿示例闪婚大佬、多稿示例假千金双版本，另含已领取与占用禁选示例。
- 所有类型预览使用本地5秒WebM演示夹具，视频明确标演示片段；无真实业务稿件视频，不访问外网。
- 同文档预览与mockups由原本FR脚本同步，其他FR和基线保持不变。

## Review Triage Log

- medium / patched：跨端冲突分支新增领取记录遗漏itemId与accountId，可能使个人详情回落到首稿；已与正常领取分支保持相同快照，补充冲突稿件2的个人详情验证。
- medium / patched：场景重置直接隐藏播放器但未暂停；现在重置前pause、移除src并load释放媒体，补充播放中切场景的暂停及src清除验证。


## Verification

- round3.cjs：7项，通过；含真实video.currentTime推进、5秒暂停、重播、切场景清理及多稿账号／关键词／费用快照。
- demo-smoke.cjs 33项、inline-preview.cjs 13项、round2.cjs 7项、redesign.cjs 11项均通过；共71项浏览器检查，无页面脚本异常、无缺失资源。
- 既有测试中账号运营选词步骤已按新规则更新为直接确认；任务协作关键词搜索和提词仍独立验证。压缩包旧“不支持预览”的测试已按本轮统一前5秒预览规则更新。
- 已查看多稿选择与禁用数字排版；工作区添加scroll-padding-bottom避免自动定位控件时被粘性底栏遮挡。截图与浏览器日志保存在TEMP。
- 本地预览与对应mockups副本同步；仅修改FR-wen-007范围，保留其他未提交内容。
