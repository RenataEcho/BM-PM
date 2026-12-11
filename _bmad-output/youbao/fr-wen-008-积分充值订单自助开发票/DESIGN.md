---
name: FR-wen-008 积分充值订单自助开发票
description: 右豹主业务双来源开票申请、记录查询与后台人工审核开票的增量视觉合同。
iteration_id: FR-wen-008
business_line: 右豹主业务
status: final
created: 2026-12-10
updated: 2026-12-11
sources:
  - ./imports/opc官网配色参考.png
  - ./prd.md
  - ./需求单.md
  - ../../../docs/design/移动端设计规范.md
  - ../../../docs/design/iteration-shell/DESIGN.md
  - ../../../docs/design/admin-ui-spec.md
  - ../../../docs/ITERATION-FR-GUIDE.md
  - ../../../demo/iteration/component-spec-demo.html
colors:
  opc-primary: '#4027FF'
  opc-primary-soft: '#F3F1FF'
  opc-page: '#F5F7FA'
  opc-card: '#FFFFFF'
  mobile-primary: '#ff4d22'
  mobile-primary-hover: '#ff6c46'
  mobile-primary-soft: '#fff1ec'
  mobile-text: '#252836'
  mobile-secondary: '#9498a8'
  mobile-muted: '#9aa0ad'
  mobile-line: '#eceef3'
  mobile-page: '#f6f7fb'
  mobile-card: '#ffffff'
  mobile-danger: '#ff3157'
  admin-primary: '#2563eb'
  admin-primary-hover: '#1d4ed8'
  admin-primary-soft: '#eff6ff'
  admin-primary-border: '#bfdbfe'
  admin-text: '#18222f'
  admin-secondary: '#4a5568'
  admin-muted: '#9aa5b4'
  admin-page: '#f0f4f8'
  admin-card: '#ffffff'
  admin-line: '#e8edf3'
  admin-hover: '#f8fafc'
  admin-success: '#16a34a'
  admin-success-bg: '#f0fdf4'
  admin-warning: '#d97706'
  admin-warning-bg: '#fffbeb'
  admin-danger: '#dc2626'
  admin-danger-bg: '#fef2f2'
  shell-gradient-start: '#e0e7ff'
  shell-gradient-end: '#e0f2fe'
  shell-frame: '#1e293b'
typography:
  mobile-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    fontSize: 17px
    fontWeight: '900'
    lineHeight: '1.5'
  mobile-section:
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    fontSize: 15px
    fontWeight: '800'
    lineHeight: '1.5'
  mobile-label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    fontSize: 13px
    fontWeight: '800'
    lineHeight: '1.5'
  mobile-body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.5'
  mobile-amount:
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    fontSize: 16px
    fontWeight: '800'
    lineHeight: '1.5'
  admin-title:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Segoe UI", -apple-system, sans-serif'
    fontSize: 19px
    fontWeight: '700'
    lineHeight: '1.3'
  admin-body:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Segoe UI", -apple-system, sans-serif'
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.6'
  admin-caption:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Segoe UI", -apple-system, sans-serif'
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  mobile-control: 8px
  mobile-card: 12px
  mobile-dialog: 16px
  mobile-sheet: 20px
  admin-control: 7px
  admin-panel: 14px
  full: 9999px
spacing:
  unit: 4px
  small: 8px
  mobile-gutter: 12px
  mobile-gap: 12px
  section: 20px
  mobile-width: 390px
  admin-control-height: 34px
  confirm-width: 400px
  modal-width: 480px
  drawer-width: 480px
  shell-gutter: 20px
components:
  mobile-card:
    background: '{colors.mobile-card}'
    radius: '{rounded.mobile-card}'
    shadow: '0 3px 10px rgba(45,55,85,.025)'
  mobile-action:
    background: '{colors.mobile-primary}'
    radius: '{rounded.mobile-control}'
  mobile-alert:
    background: '{colors.mobile-card}'
    radius: '{rounded.mobile-dialog}'
    mask: 'rgba(0,0,0,.32)'
  admin-action:
    background: '{colors.admin-primary}'
    foreground: '{colors.admin-card}'
    radius: '{rounded.admin-control}'
    height: '{spacing.admin-control-height}'
  admin-modal:
    width: '{spacing.modal-width}'
    radius: '{rounded.admin-panel}'
  admin-drawer:
    width: '{spacing.drawer-width}'
    shadow: '0 16px 48px rgba(30,40,60,.14)'
---

# FR-wen-008 · 积分充值订单自助开发票 · 视觉设计

## Brand & Style（品牌与风格）

业务线为「右豹主业务」，目录沿用 `youbao/fr-wen-008-积分充值订单自助开发票`。本次完成设计文档编制；U-1～U-5 已由用户于 2026-12-11 确认，见 [EXPERIENCE.md](./EXPERIENCE.md)。PRD v3 的 A-1～A-8 及卡密兑换订单限制已确认，本次不重新打开其业务口径。

本文件只规定该增量如何呈现。右豹应用继承[移动端设计规范](../../../docs/design/移动端设计规范.md)的浅灰底、白卡片、暖橙主操作；后台继承[管理后台规范](../../../docs/design/admin-ui-spec.md)的蓝色操作与玻璃面板；评审外壳继承[迭代外壳设计](../../../docs/design/iteration-shell/DESIGN.md)。OPC 官网按用户提供的[官网配色参考截图](./imports/opc官网配色参考.png)沿用蓝色系、浅灰底和白卡，使用独立官网作用域。各平台按所在画布分层。开票是交易服务子流程，不使用数据页黑金 Hero、营销插画或庆祝动效。

本文件与 EXPERIENCE.md 是配对设计合同；后续 Mock、Demo 与合同冲突时改 Mock、Demo。PRD 中“本次不产出设计”等内容是此前 PRD 阶段范围说明，本轮已由用户明确授权设计文档。

## Colors（色彩）

front matter 中 mobile/admin/shell 颜色继承现有规范；opc 颜色取自用户提供的官网截图，属于已确认的官网视觉继承。截图主按钮实色采样为 #4027FF、页面底为 #F5F7FA、白卡为 #FFFFFF、浅色入口底为 #F3F1FF。截图只作官网配色与表面参考，不新增其中的购买、登录或导航功能。

| 画布 | 色彩用途 |
|---|---|
| 右豹应用 | 页面 `{colors.mobile-page}`，卡片 `{colors.mobile-card}`，正文 `{colors.mobile-text}`，分割线 `{colors.mobile-line}`。主操作、选中控件、金额沿用 `{colors.mobile-primary}`；浅橙提示用 `{colors.mobile-primary-soft}`。 |
| 右豹应用状态 | 四个状态均写完整中文。处理中使用浅橙底与正文深色字，完成用中性白卡与明确“开票完成”文字；驳回原因用正文色，必要错误标记沿用 `{colors.mobile-danger}`。不引入后台绿色/蓝色到手机内。 |
| OPC 官网（手机及桌面） | 页面 `{colors.opc-page}`，白卡 `{colors.opc-card}`；按钮、金额、链接和选中项 `{colors.opc-primary}`，浅选中底 `{colors.opc-primary-soft}`。字段、正文与错误语义保持完整文字，布局沿用官网，不使用后台玻璃效果。 |
| 后台 | 主按钮、链接 `{colors.admin-primary}`；正文 `{colors.admin-text}`；辅助 `{colors.admin-secondary}`；白色内容层叠在 `{colors.admin-page}` 渐变底。 |
| 后台状态 | “审核中”“开票中”复用 `.tag.tag-warn`；“已驳回”用 `.tag.tag-del`；“开票完成”用 `.tag.tag-ok`。两种处理中状态依靠文字区分。 |
| 外壳 | 蓝紫渐变和 `{colors.shell-frame}` 手机边框只在评审画布外，业务来源标签不借用 FR/版本徽章的语义。 |

可读性目标：普通文字对比度至少 4.5:1，大字及必要控件边界至少 3:1。现有橙底白色小字、浅灰辅助字和部分状态 Tag 不能据此宣称达标；白字/品牌橙约 3.31:1，深色正文/品牌橙约 4.41:1，均不足普通小字的 4.5:1；辅助灰/白约 2.87:1。沿用组件不擅改共享色值，正式开发前应由共享设计系统统一处理并验证；正文深色/白约 14.63:1，可用于关键说明。关键信息不使用 `{colors.mobile-muted}` 或 `{colors.admin-muted}`，不靠颜色单独表达错误、必填或状态。此处未完成页面级对比度验收。

## Typography（字体）

C 端页名用 `{typography.mobile-title}`，卡片标题用 `{typography.mobile-section}`，字段名与行标题用 `{typography.mobile-label}`，说明用 `{typography.mobile-body}`。开票金额用 `{typography.mobile-amount}`，应用为橙色、官网为 `{colors.opc-primary}`；显示“¥160.00”并保留“开票金额 / 实付金额”标签，不用巨型资产数字。错误原因、来源、开票方、发票类型和字段值至少按正文展示，不用通用规范的 9px 辅助档承载。

后台用 `{typography.admin-title}`、`{typography.admin-body}`、`{typography.admin-caption}`。税号、用户 ID、订单编号、银行账号使用既有等宽字体栈，长值可换行并允许选取复制。抬头名称、邮箱、驳回原因和文件名不能只靠截断省略号阅读；卡片换行，列表可省略但详情须完整。

## Layout & Spacing（布局与间距）

### C 端页面构成

手机逻辑宽 `{spacing.mobile-width}`，左右留白 `{spacing.mobile-gutter}`，模块间距 `{spacing.mobile-gap}`。所有开票页是子页，隐藏应用主底栏；每页最多一个置底操作区，内容底部预留操作区及安全区高度。输入键盘弹出时，当前字段与主操作可滚动到可见范围，不能遮住必填四项。

| 表面 | 自上而下布局 |
|---|---|
| S1 订单入口 | 沿用对应平台订单列表；每条原订单信息之后放“开发票”或“开票记录”，不改成每单独立申请页。已退款（含部分退款）及右豹卡密兑换订单无这两个入口；OPC 官网实付购买兑换码订单仍按资格显示。 |
| S2 选择订单 | 返回/“选择订单” → 当前申请来源与开票方 → 同来源合格订单卡（多选控件、原订单信息、实付金额）→ 置底左侧金额汇总、右侧“下一步”。 |
| S3 填写发票信息 | 返回/页名 → 来源、开票方、订单数量及金额摘要 → 固定发票内容 → 抬头类型 → 发票类型 → 抬头字段 → 收票邮箱 → 企业更多信息 → 置底“申请开票”。 |
| S4 所有开票记录 | 返回/完整页名 → 当前平台账号范围说明 → 申请卡片 → 置底“申请开发票”。卡片顺序为状态与金额、抬头名称、申请时间、来源/开票方、条件性驳回原因、操作。 |
| S5 抬头信息弹窗 | 标题“抬头信息” → 该次发票类型、抬头类型及申请快照字段 → 关闭。内容超高时在弹窗内部滚动，不放可编辑输入框。 |
| S6 提交异常弹窗 | 中性标题 → 具体异常与下一步 → “检查信息”“重新核对订单”或“我知道了”等对应按钮；不放警告三角。 |

三种表单组合共享同一白卡结构，不另开三套主题。个人只展示普票与个人字段；企业普票保留“更多选填信息”折叠行；企业专票的四项增加必填标记，展开呈现见 U-2。企业候选列表紧随公司名称字段，置于表单层内，不遮挡单位税号输入。

### 后台页面构成

后台只设一个统一申请列表，不按来源拆两套页面。顶部搜索区包含抬头名称、申请用户昵称、申请用户 ID 和查询/重置；表格紧随其后，不加财务大盘。

| 表面 | 布局 |
|---|---|
| B1 开票申请列表 | 抬头名称、申请用户昵称/ID、申请来源、开票方、发票类型、开票金额、申请状态、申请时间、操作。来源与开票方相邻；金额右对齐；操作按“详情 → 当前可用业务动作”排列。 |
| B2 申请详情抽屉 | 顶部抬头名称、状态 → 来源与用户 → 订单与金额 → 发票主体信息 → 处理信息。订单明细表与文件信息属于相应分组，不扩展新报表字段。 |
| B3 审核弹窗 | 审核通过确认用 400px `.modal`；审核驳回用 480px `.modal.modal-md`，展示申请摘要与必填原因；驳回确认遮罩不可点关。 |
| B4 上传发票弹窗 | 480px `.modal.modal-md`；顶部突出来源、开票方、发票类型、金额和抬头；中部单文件选择区、格式说明及选中文件名；底部取消/“上传发票”。 |

详情抽屉复用 `.drawer-overlay + .drawer`，Demo 宽 `{spacing.drawer-width}`，浮层覆盖而不挤压表格；正式后台默认抽屉宽度沿用其全局规范的 520px，不把 Demo 尺寸覆盖生产系统。空值以“未填写”表达，个人不适用字段写“不适用”或不展示，不伪造企业字段值。

### 后续 Demo 外壳约定

本轮所有 S1～S6、B1～B4 以本文及 EXPERIENCE.md 的表格为布局参考（spine-only），未生成视觉 Mock，也未声称已进行页面验收。后续 Demo 的前端场景建议依次覆盖“双来源入口、同源选单、个人普票、企业普票、企业专票、提交异常、全部记录与取票”；场景细节按 EXPERIENCE.md 的状态表扩展。

外壳使用横向场景 Tab，下方左规则表、右侧约 390px C 端画面居中。规则表两列“功能/模块、规则说明”，展示和编辑共用一张表；后台和业务流程各用页内 Tab。规则抽屉只写本 FR，流程说明只指向页内“业务流程”Tab。后续流程图手写 SVG，复用 `.flow-page`、`flow-edges`、`flow-nodes`，一菱形一问题，驳回与重提回到起点。本轮不落 HTML 或 SVG。

外壳全局导航按用户提供的 AGENTS.md 保持业务线顶部一级菜单、当前业务线页头及左侧同组“概览 / 组件规范”；不照搬外壳旧文档中禁止顶部业务线导航的历史描述。

## Elevation & Depth（层级与阴影）

C 端卡片用 `{components.mobile-card.shadow}`；手机弹窗用 `{components.mobile-alert.mask}`，限制在手机画布内，背景不可操作。后台面板继承 `rgba(255,255,255,.72)`、14px 圆角与轻玻璃阴影，按钮和输入框保持实底。后台详情抽屉低于审核/上传弹窗，关闭最上层后恢复到原上下文，不能把规则抽屉与业务详情共用 DOM。

外壳沿用既有层级和全屏预览模式，不调用浏览器 Fullscreen API。全屏仅铺满当前页签内容，固定右上“退出全屏”；不另起顶栏、配色或规则栏。

## Shapes（形状）

C 端控件 `{rounded.mobile-control}`，卡片 `{rounded.mobile-card}`，弹窗 `{rounded.mobile-dialog}`；底部 Sheet 若继承使用则顶角 `{rounded.mobile-sheet}`。本需求的“抬头信息”按需求采用弹窗，不擅自换成详情页面。后台控件 `{rounded.admin-control}`、面板 `{rounded.admin-panel}`，状态 Tag 沿用胶囊；不新增发票专属装饰形状。

## Components（组件）

组件名称与 EXPERIENCE.md 一致。下表定义组合方式，通用样式不重做。

| 组件 | 视觉合同与复用 |
|---|---|
| 订单入口行 | 原订单行内追加次要按钮，文案完整；两种平台各保留其订单上下文。 |
| 同源选单卡 | `{components.mobile-card}`，左多选框、右原订单信息和实付金额；选中时应用用橙色描边或浅橙底，官网用 `{colors.opc-primary}` 或 `{colors.opc-primary-soft}`，并有勾选标志。 |
| 来源与金额摘要 | 白卡内两行来源/开票方、订单数量/金额，金额加粗；来源和收票抬头分组，避免混淆开票方。 |
| 发票表单 | 白卡分组、持久字段标签、文本输入；两种单选组分开命名。必填用文字或星号并辅以说明。 |
| 企业候选列表 | 跟随公司名称字段的白色列表，候选公司全称可换行，加载/无结果文案占相同区域。 |
| 更多信息折叠组 | 普票标题“更多选填信息”和展开箭头；专票标题“更多信息（必填）”，四项与其他必填字段同等级。 |
| 置底操作区 | 白底、上分割线，应用按钮 `{components.mobile-action}`、官网按钮使用 `{colors.opc-primary}` 配白字；选单左金额右“下一步”，表单“申请开票”，记录“申请开发票”。 |
| 申请记录卡 | 状态、金额和抬头为第一阅读层；来源/开票方、时间为第二层；驳回原因独立正文区，操作在底部。 |
| 抬头信息弹窗 | `{components.mobile-alert}`，只读标签/值，长内容内部滚动、关闭入口始终可见。 |
| 提交异常弹窗 | `{components.mobile-alert}`，标题深色，异常原因和可恢复动作清晰；不套后台固定 400px 弹窗。 |
| 状态标签 | 应用使用橙/灰/正文组合，官网使用蓝/浅蓝/正文组合；后台 `.tag.tag-warn / .tag-del / .tag-ok`，状态全称不缩写。 |
| 后台搜索与申请表 | 既有玻璃筛选卡和表格，字段/列见布局表；操作链接 `.link`，不新增批量动作。 |
| 申请详情抽屉 | `.drawer-overlay + .drawer`，分组标签/值与订单表，宽 `{components.admin-drawer.width}`。 |
| 审核弹窗 | `.modal-overlay + .modal` 或 `.modal.modal-md`；驳回原因文本域，底部 `.btn.btn-ghost` 与 `.btn.btn-primary`。 |
| 上传发票弹窗 | `.modal-overlay + .modal.modal-md`，复用既有文件控件，选择区下列出文件名与 PDF/jpg/png 说明。 |
| 空态与加载反馈 | 复用卡片/表格骨架及正文提示，不画新插画；短后台成功反馈复用 `.toast`，关键失败保留在弹窗内。 |
| 评审外壳 | 复用 `.btn.btn-rule`、`.drawer.rule`、`.scene-rule-table`、`.btn.btn-ghost`；页头“全屏预览”在“需求规则”左边。 |

按钮、弹窗、抽屉、Tag、流程图的外壳与后台 class 从[组件规范页](../../../demo/iteration/component-spec-demo.html)复制；该页不是 C 端控件库，应用内浮层与按钮继承移动端规范；官网沿用相同交互结构，使用截图确认的官网色彩，不重做组件体系。

## Do's and Don'ts（使用边界）

| 应当 | 避免 |
|---|---|
| 在选单、表单、记录与后台突出申请来源和开票方 | 仅靠抬头名称推断开票主体 |
| 展示实付金额合计与完整状态文案 | 把积分数、兑换面值作为开票金额 |
| 专票必填项与其他字段同等可见 | 将必填字段长期藏在选填折叠区 |
| 所有记录按申请成卡，各平台分别展示当前账号记录 | 每笔订单复制一张同申请卡片 |
| 应用沿用移动端规范，官网沿用截图蓝色系，后台及外壳各继承自身规范 | 将后台玻璃或黑金资产视觉套到用户开票页 |
| 在后续实现实测对比度、长文和键盘遮挡 | 声称文档或未生成的 Mock 已通过视觉验收 |

## 2026-12-11 Demo 阶段补充确认

本次用户以三张截图明确入口，还原范围采用：[移动端购买记录](./imports/移动端购买记录参考.jpg)、[OPC 购买记录弹窗](./imports/OPC购买记录弹窗参考.jpg)、[后台对公管理](./imports/后台对公管理参考.png)。图片只作视觉参考，不将图中其他业务当成本需求功能。

- S1 应用保留“积分明细 / 购买记录”的灰底白卡、订单号、卡密、时间及既有复制/激活呈现，在支付购买订单追加开票操作；具体卡密兑换订单无开票入口。
- S1 官网沿用商品页背景与居中购买记录弹窗；订单中追加开票动作。官网开票流程在新浏览器标签页承接，蓝色系居中单栏；该明确授权仅适用于官网，不改变手机嵌入页内约定。
- B1 继承截图的窄业务栏、财务二级菜单、面包屑和页面标签结构。在“财务 / 对公管理”组中，原“对公管理”菜单下面增加“开票审核”，承载统一申请表；按钮、Tag、抽屉和弹窗仍复用组件规范，不带入截图中的提现、打款或财务报表功能。
- 本次已授权生成静态交互 Demo；前文“仅文档、未生成页面”描述的是 UX 编写阶段。应用预览宽约390px，内容在画面内滚动；官网购买记录在桌面画布预览。


## 2026-12-11 账号与开票记录范围更新

用户明确确认右豹与 OPC 官网账号不是一套：两边分别展示当前平台当前账号的开票记录，不跨平台汇总或关联身份；后台仍统一受理，用申请来源与平台用户标识联合区分。此确认覆盖此前 A-3 的跨来源记录汇总口径，其余已定开票规则不变。


## 2026-12-11 本轮原型补充

- 提交申请后的状态为“审核中”，审核通过为“开票中”；另两种状态为“已驳回”“开票完成”。
- 官网激活码展示“待核销、已核销、已冻结”，退款后已冻结；未兑换使用（待核销）的订单不支持申请开票，不显示申请开票操作，选单与提交同样限制为已核销订单。
- 独立积分商品管理工具后台中：积分订单承载右豹购买积分订单，取码订单承载官网购买积分订单。两张列表的状态右侧增加“开票状态”；积分订单详情“幂等键”右侧增加“开票状态”。取码订单无详情页。订单未申请显示“未申请”，已申请显示最新关联申请状态。
- 本轮仅静态产品原型，快速呈现，不接真实接口或持久化。
