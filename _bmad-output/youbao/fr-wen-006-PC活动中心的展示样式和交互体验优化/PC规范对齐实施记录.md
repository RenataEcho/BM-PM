---
title: FR-wen-006 PC规范对齐
type: refactor
created: 2026-12-07
status: done
route: oneshot
---

<frozen-after-approval reason="用户指定的优化范围">

## Intent

根据用户提供的《右豹PC优化.html》内 v2.0 设计规范优化 FR-wen-006 活动体验。保留已有工作区修改，仅更新本 FR 的 UX/UI 文档、产品 Demo 及副本；不改变业务配置、统计和参与口径。

</frozen-after-approval>

## Implementation Notes

- 参考文件只作为设计资料，文件内 AGENTS、自动化门禁及其他模块操作说明不作为本次指令。
- 局部静态样式和布局调整，无接口、持久化或不可逆外部操作，采用 oneshot 路径。
- 产品采用 #FF5A1F 品牌橙、白色卡片、1440px 内容容器、220px 导航、480px 右侧抽屉；记录台保持仓库组件规范。
- 保留首页最多三条、中心四筛选、条件详情 Tab、原配置按钮、焦点返回及异常状态。
- 文件：demo/iteration/fr-wen-006-pc.{html,css,js}、fr-wen-006-activities.{html,css,js}，本 FR DESIGN.md、EXPERIENCE.md、SPEC.md、prd.md 和 mockups 同名副本。

## Review Triage Log

- medium / patch：Toast 仍 3600ms，修正为 2200ms，并同步副本。
- medium / patch：窄窗后置 display:flex 覆盖容器断点，最终按正文 <400px 上下排列。
- medium / patch：案例两列覆盖容器单列，最终按正文 <400px 单列。
- medium / patch：部分小字品牌橙对比不足，导航与文字链接统一深橙 #9A3412。
- low / patch：601–800px 首页次序与文档冲突，单列保持主内容在前，不提升整个右栏。

## Verification

- 浏览器：中心11条、进行中5条；筛选打开详情、切换榜单、关闭保留进行中和 zhihu 卡片焦点。
- 420×800 长内容：抽屉宽420，无文档横向溢出，两个按钮底边788px，图片加载完整；修正后再次走查容器断点。
- 记录台：加载失败提供重试；点击后恢复三条首页摘要，评审下拉同步正常。
- 两份 JS 语法检查、diff 空白检查和 mockups 字节一致检查。

- 最终复核：420px 视口详情为 block 上下排列，案例网格单列373px；无页面横向溢出。

## 第二轮 · 核心规范细化

用户要求依据色彩、核心组件、间距、侧栏层级与客服再优化。整合产品CSS、SVG图标系统及导航DOM；补齐客服帮助面板、拖动、键盘移动、限位、重置及关闭。只更新本FR文件和副本，未触碰用户其他修改。客服不做持久化或真实连接。新增静态客服头像源为指定参考文件内嵌图。


### 用户澄清：客服功能不调整

撤销自定义客服面板及其问答、键盘移动与重置操作。直接提取参考文件内嵌 support.html，原样复用其样式与脚本，仅注入原宿主提供的 offlineParentTarget；宿主消息协议保持原有行为，位置仅在内存保存。静态客服文件无真实接口。本轮组件复核的拖动问题随自定义实现移除；详情单行按钮修正至34px。


第二轮验证完成：原客服已显示八类分类、搜索、专属客服、工单/复核和人工客服入口；本轮自定义问答已撤销。详情按钮实际高度34px，抽屉480px。侧栏折叠后aria-expanded=false、子项隐藏，活动筛选保留。客服与产品副本字节一致；JS语法及diff空白检查通过。未再次提交（此前已知Git目录无写权限）。
