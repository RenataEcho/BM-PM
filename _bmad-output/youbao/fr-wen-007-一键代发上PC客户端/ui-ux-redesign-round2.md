---
title: 'FR-wen-007 第二轮批注'
created: '2026-12-08'
status: 'done'
route: 'oneshot'
---

<frozen-after-approval>
## Intent

仅修改FR-wen-007 Demo及对应设计文档。遵照本轮七条批注：时间标签及位置、移动端项目图标、参考配置分成、移除详情回填状态、产品化下载文案、公开与个人详情分离、复刻用户指定的最新PC附件菜单导航。用户提供领取门槛流程图作业务参考，不重建供稿后台。此前授权保留未提交修改继续有效。
</frozen-after-approval>

## Implementation Notes

- navigation.css从用户附件提取，产品DOM继续同文档支持批注；mockups由本FR脚本同步。
- 国内Logo从冻结移动端资源复制；分成30%／70%、下载截止2026-12-09 15:00为原型参考配置。
- 公开稿件与claimed-{recordId}详情独立，不泄露回填状态至公开详情；重复确认仍绑定本次记录。

- 验证完成：round2.cjs 7项、redesign.cjs 11项、demo-smoke.cjs 33项、inline-preview.cjs 13项，共64项。包含公开／个人详情独立、门槛后绑定词选择、同书旧记录保留、相对时间位置、Logo加载、完整菜单、顶栏搜索不挤布局、944×600和1920×1080；无脚本异常及缺失资源。
- 已查看1764×1253广场、已领详情和多稿弹窗截图。截图与本地浏览器日志保留TEMP，不加入仓库。

## Review Triage Log

- medium / patched：独立检查确认顶栏搜索结果缺少定位样式，可能挤压52px顶栏。已从附件复制结果浮层的绝对定位／白底／边框／阴影／层级并限定#client；补测输入前后搜索框Y坐标不变、结果position:absolute，回归通过。
- 独立检查未发现公开作品ID与个人claimed-{recordId}串用；本轮保留原有次数／积分、门槛和定向稿历史规则。
- 只保存本FR工作文件。沿用上轮Git元数据权限限制，不再次请求无关提交审批，不包含其他未提交改动。
