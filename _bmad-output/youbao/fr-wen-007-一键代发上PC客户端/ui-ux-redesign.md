---
title: 'FR-wen-007 批注 UI 与 UX 调整'
type: 'feature'
created: '2026-12-08'
status: 'done'
route: 'oneshot'
---

<frozen-after-approval reason="用户已授权按七条批注继续，仅修改本 FR">

## Intent

业务线：右豹主业务。根据用户七条批注，使用《右豹PC优化.html》中 renderDesignSpecSheet 的 v2.0 定版规范，修正本需求 PC Demo 与移动端内容的不一致。只改 FR-wen-007 独立文件及同目录设计文档、mockups 副本；保留其他未提交修改。

广场支持国内／海外项目、项目搜索、运营模式（全部／任务协作／账号运营）、剪辑师、后台配置的素材类型、稿件类型（全部／图集／视频／压缩包）的组合筛选。移除模块内消息、使用规则入口。稿件卡片仅含 3:4 封面、稿件类型、剩余数量、运营模式、标题、项目、上传时间。

详情复用有效移动端 detailHead/manuscriptDetail/detailGuide 的内容层级：预览、作者、关键词、分成、书籍信息、领取步骤／剪辑师提醒，已领后的发布技巧。底栏只含适用剩余次数、快捷提词与领取／补词／下载动作，保留 PC 下载边界。已领默认未回填，顺序未回填／已回填／已超时。约稿记录复用 FR-wen-005-native.js 的缩览、书名、项目／剪辑手、编号／时间、状态说明和原有操作，按时间倒序。

保留详情站内新标签、上下文恢复、次数积分共用、取消不扣减、定向稿不新增未回填等已有流程。仅内存示例，不新增接口、权限或持久化。枚举和数值仅示例，不虚构后台配置能力；未确定分成和期限仍标待确认。

</frozen-after-approval>

## Implementation Notes

- 范围为现有 FR 的局部静态展示与筛选，无不可逆操作、无未决业务选择，采用 oneshot。设计依据是附件最终 v2.0，不是前置历史蓝色样式。
- 核心修改：demo/iteration/fr-wen-007-pc.js、fr-wen-007-pc.css、fr-wen-007-shell.js；使用本 FR checks/sync-preview.py 生成同文档样式并同步 mockups。文档更新 DESIGN、EXPERIENCE 及当前规则描述。
- 来源：移动端 fr-wen-005-mobile.html:871 的 detailHead、:908 的 manuscriptDetail、:940 的 detailGuide；fr-wen-005-native.js:42 的 record。冻结源提交 e8c1de4cf5f916359cfa6f44cdbe20ff93aa5a77，不修改基线或其他 FR。

- 已完成三组浏览器回归：checks/redesign.cjs 11项、demo-smoke.cjs 33项、inline-preview.cjs 13项，共57项；无页面脚本异常和缺失资源。核验944×600与1920×1080、主文档DOM批注命中、宿主与产品浮层隔离及焦点恢复。截图已人工查看，保存在TEMP，不入仓。
- 附件规范适用产品样式；记录台保持当前仓蓝色外壳。计费类型与运营模式分离，快捷提词复用原表单。新增海外示例、素材类型静态配置快照、申请时间仅作演示。

## Review Triage Log

本轮按 oneshot 执行一个独立 Blind Hunter；没有启用其他评审层。全部10项反馈逐项核对，没有遗留实现缺陷。

| # | 判定 | 证据与处理 |
| --- | --- | --- |
| 1 | medium / patched | 新申请排序created超过100时拼成无效小时；新增独立appliedAt，卡片与详情同用requestTime，并测试新申请时间格式。 |
| 2 | medium / patched | 已领仅有国内项目，海外领取无法按项目定位；项目选项从作品及本人记录项目去重生成，新增海外领取筛选验证。 |
| 3 | medium / patched | select重绘导致焦点丢失；重绘后恢复同ID焦点，验证Tab可继续到下一控件。 |
| 4 | low / patched | 说明切换移除聚焦按钮；render按原data-action/data-id恢复，验证焦点停留于所选说明。 |
| 5 | medium / patched | 发布技巧曾复用提醒；改用移动端publishTipText的书名、成片与话题文案，单独验证与提醒不同。 |
| 6 | false | 核对005-model.js的deadline，当前呈现状态（待审核／制作中／待领取／已领取稿件）均为状态说明，不包含固定业务期限。原稿真实期限未获确认，详情继续明确待确认，不虚构截止日期。 |
| 7 | low / patched | 非视频曾显示播放三角；按类型提供视频说明、图集封面、ZIP说明，压缩包明确不支持在线播放。 |
| 8 | low / patched | 区域和select变化未统一复位滚动；筛选提交后滚回顶部，详情返回仍保留来源上下文。 |
| 9 | medium / patched | EXPERIENCE旧合同有卡片费用和不新增分类描述；已直接更新原组件合同，避免正文与补充冲突。 |
| 10 | medium / patched | 回归缺少有效时间、发布技巧独立、海外已领与键盘验证；已补行为断言并通过。 |

另核验并修正普通领取的剩余库存演示、运营模式与原计费分支分离、最小窗口底栏1px溢出。原测试中不再存在的余额／消息入口、原默认已回填和无限宽断言已按本轮要求调整；重复下载不扣次数积分仍通过下一笔领取确认验证。
