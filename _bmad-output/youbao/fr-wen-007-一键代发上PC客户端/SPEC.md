---
title: FR-wen-007 一键代发上PC客户端 Demo
type: feature
created: 2026-12-08
status: done
route: oneshot
review_loop_iteration: 0
---

<frozen-after-approval reason="human-owned intent">

## Intent

为右豹主业务 FR-wen-007「一键代发上PC客户端」新增独立静态交互 Demo，依据本目录 DESIGN.md、EXPERIENCE.md 与 docs/ITERATION-FR-GUIDE.md。页头使用原编号、原需求名及 v1 当前，仅前端交互和业务流程页签；需求规则独立抽屉含前端需求、后台需求。稿件复杂详情遵守本 FR 已确认新站内标签页且不设返回；其他详情右侧抽屉、表单居中、删除确认，均覆盖而不挤压后层。PC 用户画面页内嵌入，944×600整体窗口至全屏；外壳复用组件规范class，产品映射既有PC品牌橙。流程手写SVG，单菱形单问题，失败回起点，图例底部，规则只指向流程。场景覆盖广场、详情模式、账号门槛、选词、先领后填、补词、下载、已领回填追加、关键词定向约稿及消息与异常。仅内存示例，刷新重置，无真实接口、登录、权限、持久化；未定数值写[待确认]。新建独立文件及同步mockups，不修改已有页面、总览、README或其他FR。

</frozen-after-approval>

## Implementation Notes

- 单一静态预览目标；现有设计合同可直接执行，布局假设沿用不重开确认，无外部副作用。
- 代码范围：demo/iteration/fr-wen-007-{pc-daifa.html,pc.html,pc.css,pc.js,components.css,shell.js}，本FR mockups同名产品文件副本、验证记录与本SPEC。
- 原样提取component-spec-demo.html主style作为本FR组件副本；仅本FR产品CSS覆盖品牌变量、按钮圆角和顶部Toast。
- 已有未提交修改属于原工作区，本轮只新增本FR路径，不修改或提交无关文件；用户明确要求已有页面不改优先于通用登记要求。
- 验收：Given各场景内存数据，When鼠标/键盘操作，Then状态与关联符合两份合同；Given最小窗口与全屏，When浮层打开或切换标签，Then核心动作可达、后层不变宽、原列表上下文保留；Given异常，When重试/取消，Then不重复扣减并保留有效输入。

- 已实现24个可重置场景，覆盖双入口、主流程及加载、空态、失败、超时、失效与跨端冲突；切换评审场景重置示例，站内标签保留会话上下文。
- 完成33项系统Edge无头浏览器验证及截图复核；既有跟踪文件哈希逐个对比未变。

## Review Triage Log

| 复核项 | 判定与证据 | 处理 |
| --- | --- | --- |
| 广场与已领共用筛选 | medium，切换会覆盖原上下文 | 按视图保存project/query/queryDraft等；回归验证 |
| 新领取日期格式 | low，排序序号被拼接进日期 | 排序序号与示例日期拆开；回归验证 |
| 多步弹窗关闭焦点 | medium，步骤替换会丢原触发项，成功重绘也会删除已恢复焦点 | 保留会话初始触发项，断开对象按action/id恢复；成功在重绘后恢复或设标题回退；回归验证 |
| 站内标签切回焦点 | medium，标签按钮覆盖内容焦点 | 仅记录内容区触发项并提供回退；回归验证 |
| 关键词隐藏选择 | medium，搜索后可提交不可见词 | 隐藏时清空选择并禁用确认；回归验证 |
| 原稿实际关键词 | medium，详情读到占位而非当前记录 | 详情统一读取原稿或定向关联；回归验证 |
| 通知随申请状态消失 | medium，历史消息按当前申请筛选 | 独立内存通知记录，保留历史与已读状态；回归验证 |
| select的Enter被劫持 | medium，确认选项也会触发表单 | Enter快速提交仅用于INPUT，保留原生select行为；回归验证 |
| 搜索草稿随筛选丢失 | medium，未提交值没有入状态 | queryDraft按输入保存、按视图保留；回归验证 |
| 多稿领取后抽屉旧状态 | medium，覆盖层未刷新，刷新时也会丢最初来源 | 成功刷新来源约稿列表或申请详情；抽屉会话首次保存来源，刷新不覆盖；回归验证 |
| 关闭标签只有叉号 | low，关闭对象无可读名称 | 增加包含具体标题的aria-label；回归验证 |
| 流程页签显示前端内容 | medium，ID display:grid覆盖hidden | hidden!important，测试页签互斥 |
| 最小窗口底部动作下移 | medium，sticky bottom负偏移 | bottom:0，并验证整体动作矩形在600px内 |

本轮发现均已修复，无延期项。静态图不驱动业务状态，示例下载不生成真实业务文件，真实跨端与后台链路不在本次Demo验证范围。
