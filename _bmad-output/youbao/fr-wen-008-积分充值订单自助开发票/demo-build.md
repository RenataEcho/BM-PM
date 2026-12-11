---
title: FR-wen-008 积分充值订单自助开发票 Demo
created: 2026-12-11
status: done
route: oneshot
baseline_commit: ebfb31aa4e2c9f22ab6cabbfec8a3c266038d1fd
---

<frozen-after-approval>
## Intent

依据同目录 SPEC、PRD 与已确认 UX，新建本需求静态交互 Demo。保留需求原名和业务线，尽可能还原用户三张参考图；官网购买记录为弹窗，开票操作打开新的官网流程标签；手机卡密兑换记录无开票按钮；后台对公管理下增加开票审核。移动端流程嵌在页内。
</frozen-after-approval>

## Implementation Notes

- 用户已授权直接制作 Demo，现有同需求未跟踪文档来自此前连续工作，继续以这些输入新增页面；不动无关 .tmp-publish-wen007、已有页或总览登记。
- 可逆静态新文件：外壳 fr-wen-008-invoice.html、C端 fr-wen-008-invoice-demo.html、后台 fr-wen-008-invoice-admin.html、初始 frontend-rules.json 与同需求 mockups 副本。复用组件规范 class，按配对 UX 同步本次新确认入口。
- 无真实接口、登录、权限、持久化或发布。仅内存模拟申请审核上传；两个 iframe 通过同源 postMessage 同步示例数据。
- 验证：JS语法、相对链接、副本一致；浏览器检查三页签、场景切换、同表编辑、全屏规则层、申请校验及后台审核上传路径；独立审查修复实际发现。

- 用户要求静态产品原型以快捷输出呈现为主，不扩展测试。已完成三页签、9个场景、规则编辑/导出、全屏与独立规则抽屉；官网新标签、审核必填和前端后台状态联动已实际查看。
- 最新口径：两平台账号独立，记录按来源+当前账号分别展示，后台统一受理。同步PRD v4、UX与SPEC；无提交、推送或总览改动。

## Review Triage Log

- medium/patch：官网新标签与后台内存同步、离线拦截、提交快照固定、旧候选失效、初始订单完整编号、手机Esc转交、官网浮层焦点、候选键盘选择、触控区已修正。
- low/reject：后台重置不自动查询符合既有后台规范，保留重置后手动查询行为。

- 本轮原型更新：五项同级页签；记录操作复用购买记录按钮；审核中支持批量通过/必填原因批量驳回；两类工具订单分别支持开票状态筛选。四文件JS语法通过。
