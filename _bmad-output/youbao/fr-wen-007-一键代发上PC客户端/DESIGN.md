---
name: 一键代发上PC客户端
description: FR-wen-007 用户侧 PC 视觉合同，继承右豹 PC 规范 v2.0 定版。
iteration_id: FR-wen-007
business_line: 右豹主业务
business_line_key: youbao
status: final
version: v1
created: 2026-12-08
updated: 2026-12-08
sources:
  - prd.md
  - 需求单.md
  - 附件/右豹PC优化.html
  - ../../../docs/design/yijian-daifa/README.md
  - ../../../docs/design/yijian-daifa/DESIGN.md
  - ../../../docs/design/yijian-daifa/EXPERIENCE.md
  - ../../../docs/design/移动端设计规范.md
  - ../../../docs/design/iteration-shell/DESIGN.md
  - ../../../docs/design/admin-ui-spec.md
  - ../../../demo/iteration/component-spec-demo.html
  - ../fr-wen-004-代发素材类型领取门槛/EXPERIENCE.md
  - ../fr-wen-005-一键代发用户定向约稿；/EXPERIENCE.md
colors:
  primary: '#FF5A1F'
  primary-hover: '#E84B10'
  primary-soft: '#FFF4ED'
  primary-border: '#FFD6C2'
  canvas: '#F8FAFC'
  surface: '#FFFFFF'
  border: '#EAEEF4'
  title: '#0F172A'
  body: '#334155'
  muted: '#64748B'
  nav-title: '#1E293B'
  nav-line: '#EEF2F6'
  success: '#059669'
  danger: '#E11D48'
  warning: '#D97706'
  info: '#2563EB'
typography:
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.5
  nav:
    fontSize: 14px
    fontWeight: 500
  button:
    fontSize: 12.5px
    fontWeight: 600
  number:
    fontFamily: 'ui-monospace, monospace'
    fontWeight: 600
rounded:
  md: 8px
  full: 9999px
spacing:
  page-top: 16px
  page-inline: 24px
  page-bottom: 56px
  gap: 16px
  compact: 8px
  button-inline: 14px
components:
  client-navigation:
    width: 220px
    itemHeight: 34px
    activeColor: '{colors.primary}'
    activeBackground: '{colors.primary-soft}'
  workspace-tab:
    activeColor: '{colors.primary}'
    activeBackground: '{colors.primary-soft}'
  filter-bar:
    background: '{colors.surface}'
    gap: '{spacing.compact}'
  manuscript-card:
    background: '{colors.surface}'
    borderColor: '{colors.border}'
  manuscript-detail:
    background: '{colors.surface}'
  claim-records:
    background: '{colors.surface}'
    borderColor: '{colors.border}'
  button:
    height: 34px
    borderRadius: '{rounded.md}'
    paddingInline: '{spacing.button-inline}'
  state-tag:
    fontSize: 12px
    borderColor: '{colors.border}'
  selection-dialog:
    borderRadius: '{rounded.md}'
    background: '{colors.surface}'
  form-dialog:
    borderRadius: '{rounded.md}'
    background: '{colors.surface}'
  confirm-dialog:
    borderRadius: '{rounded.md}'
    background: '{colors.surface}'
  auxiliary-drawer:
    minWidth: 460px
    maxWidth: 480px
    background: '{colors.surface}'
  request-records:
    background: '{colors.surface}'
  message-card:
    background: '{colors.surface}'
  feedback:
    duration: 2.2s
    color: '{colors.body}'
---

# FR-wen-007 · 一键代发上PC客户端 · 视觉设计

## Brand & Style（品牌与风格）

业务线为右豹主业务，需求名沿用需求单原话。本次为 PC 用户侧一键代发适配，视觉继承附件中 `renderDesignSpecSheet()` 的「右豹xOPC工作台 · PC 端设计开发规范 v2.0 定版」及最终品牌橙覆盖。依据为本需求 [PRD v4](prd.md) §6.2、A-06、Q-01、Q-02；使用浅灰画布、白色内容面、中性分隔和橙色主动作，不另创配色或组件体系。

PC 产品画面、迭代记录台外壳、管理后台为不同作用域。产品画面使用本文 PC token；记录台继承 [外壳规范](../../../docs/design/iteration-shell/DESIGN.md)；移动端规范仅作已有模块语义参考；后台如需呈现既有页面则遵守 [后台规范](../../../docs/design/admin-ui-spec.md)，本次不新增后台设计。后续实现从 [组件规范 Demo](../../../demo/iteration/component-spec-demo.html) 复制适用按钮、弹窗、抽屉、Tag 的 class 与结构，在本 FR 产品容器内映射到已有 PC token，不把外壳配色覆盖到产品，也不全局回改组件。

本文负责视觉，[EXPERIENCE.md](EXPERIENCE.md) 负责行为。两份设计合同优先于 PRD 和后续 Demo；布局建议标 `[ASSUMPTION]`，不表示用户已逐项确认这些建议。静态交互参考见 [PC 原型](mockups/fr-wen-007-pc.html) 与 [需求记录台](mockups/fr-wen-007-pc-daifa.html)，验证范围见 [Demo 交付记录](demo-build.md)；原型不替代设计合同或真实产品验收。

## Colors（颜色）

| 用途 | 继承 token 与使用方式 |
| --- | --- |
| 主交互 | `{colors.primary}` 用于主按钮、当前标签和选中指示；悬停 `{colors.primary-hover}`；选中底 `{colors.primary-soft}`，强调边 `{colors.primary-border}` |
| 信息底层 | 页面 `{colors.canvas}`，卡片／表格／浮层 `{colors.surface}`，标准边框 `{colors.border}` |
| 阅读层级 | 标题 `{colors.title}`，正文及关键条件 `{colors.body}`，辅助 `{colors.muted}`；费用、截止与错误原因不能仅靠浅色表达 |
| 状态 | 成功 `{colors.success}`、危险 `{colors.danger}`、预警 `{colors.warning}`、信息 `{colors.info}`；同时出现中文状态与原因，不只改变圆点颜色 |
| 导航 | 一级 `{colors.nav-title}`，二级辅助字 `{colors.muted}`，层级线 `{colors.nav-line}`；选中沿用品牌橙 |

信息语义蓝只用于对应信息，不作为全局交互主色。不得回退附件前部旧蓝 `#016BE6`／`#EBF4FF`／`#B3D4FC`，也不把移动端历史 `#ff6b1a` 或通用移动端 `#ff4d22` 替换进本 FR PC 画面。

对比目标：常规文本 4.5:1、必要控件边界与焦点 3:1。现有规范主橙 `#FF5A1F` 配白字约 3.1:1，小字号白字按钮尚不能宣称满足文字 AA；保留规范样式，列为现有 PC 规范统一核验风险，不在本 FR 自行换品牌色。关键费用、条件和禁用原因以深色正文常驻承载，不能只放进橙色按钮。

## Typography（字体）

沿用附件系统字体栈，中文优先 PingFang SC／Microsoft YaHei。正文使用 `{typography.body}`；按钮 `{typography.button}` 对应附件 12.5px／600，不能全页一律放大。金额、次数、积分、日期数字应用 `font-variant-numeric: tabular-nums`；必要金额使用 `{typography.number}`。导航一级 14px／500，二级 13px。

`[ASSUMPTION D-01]` 页标题采用 `{typography.title}`，正文 13px／1.5 作为未在附件逐项指定的新布局排版建议；后续同类组件有现成字号时直接继承。书名最多两行截断并提供可聚焦的完整文本查看；关键词、规则、链接在详情中允许换行，不隐藏关键业务条件。截图中的例值不是默认金额或期限。

## Layout & Spacing（布局与间距）

最小 **944×600px 指整个客户端窗口**。左导航宽 `{components.client-navigation.width}`，内容必须在扣除导航、客户端顶部和站内标签栏后的可用区内布局，不能把 944px 当作内容最小宽。主内容 `padding:16px 24px 56px`，全屏随可用工作区伸展，不设置 1440px 限宽。

| 表面 | 布局合同 | 最小窗口与滚动 |
| --- | --- | --- |
| S0 双入口／客户端框架 | 变现下新增一键代发；工具详情保留原结构增加「立即使用」；顶部站内标签承载工作区 | 左侧一级14px／500，二级左缩进20px＋1.5px层级线、项高34px；导航与标签独立可访问 |
| S1 作品广场 | 页头、广场／已领导航、选择项目、搜索与素材筛选、稿件内容区 | `[ASSUMPTION D-02]` 筛选可换行；卡片采用 `repeat(auto-fit,minmax(min(260px,100%),1fr))`，间距16px；不强迫固定四列 |
| S2 稿件详情 | 新站内标签；预览、标题及类型、运营模式／分成／费用、书籍／剧、发布说明与领取要求、动作区 | `[ASSUMPTION D-03]` 可用宽≥960px时内容与规则摘要双栏，低于960px改一列；动作随详情工作区底部粘附，预留等高底部空间；不出现返回操作 |
| S3 账号／关键词／多稿选择 | 居中选择弹窗，标题和关闭、可滚动列表、底部选择动作；不照搬手机底部Sheet | `[ASSUMPTION D-04]` 宽560px，上限 `calc(100% - 32px)`，最高 `calc(100% - 32px)`；账号指标可换行，底部动作常驻 |
| S4 添加账号／回填／约稿申请 | 来源摘要、带标签表单、就近错误和底部动作；复用居中表单弹窗 | 继承D-04尺寸策略；长表单仅正文滚动，不把提交按钮滚出可用区 |
| S5 已领记录 | 页头与项目／搜索、状态切换、已回填排序下拉及约稿筛选、记录列表与操作 | `[ASSUMPTION D-05]` 桌面列表使用紧凑表格：稿件／书籍、关键词、状态、回填数量、收益、领取时间、操作；宽表自身横滚，操作列固定，长名称换行；不固定整页最小宽 |
| S6 关键词约稿记录／申请详情 | 来源摘要、独立申请卡片、状态、申请时间和适用动作；继续约稿固定于记录面底部 | `[ASSUMPTION D-06]` 记录与申请详情使用辅助抽屉内分层视图；底部操作保留空间，正文滚动；查看稿件仍另开S2站内标签 |
| S7 回填明细／收益明细／规则 | 右侧辅助抽屉，宽460–480px；按来源显示信息 | 不挤压后层页；宽数据表在抽屉自身横滚，行内容完整可达 |
| S8 既有消息承接 | 既有消息列表中的白色消息卡，系统／活动／钱包分类和搜索不重建 | 长通知换行；前往查看与日期置于底行；目标内容在本次PC站内场景打开 |

上述新增布局建议不改业务、入口和用户已确认尺寸。抽屉以工作区为覆盖边界；在944px整体窗口下，460–480px仍不得超出剩余工作区。客户端顶部／标签栏高度沿用原客户端，不虚构统一数值。全屏增加列数或可用列宽，详情内容随工作区伸展，不放大所有字体。

### 基线、源场景与本次差异

冻结基线提交 **`e8c1de4cf5f916359cfa6f44cdbe20ff93aa5a77`**；出处与哈希见 [基线说明](../../../docs/design/yijian-daifa/README.md) 和 [SOURCE.json](../../../demo/iteration/baselines/yijian-daifa/SOURCE.json)。同场景以3.0优先，其他版本仅补缺失场景。

| 文件／screen或Tab | 继承内容 | 本次差异 |
| --- | --- | --- |
| `../../../demo/iteration/baselines/yijian-daifa/yijian-daifa-iter3-demo.html`：`plaza` | 项目、搜索、素材筛选、稿件信息层级 | PC流式卡片与桌面筛选；加入双入口和站内标签；不放大手机画布 |
| 同文件：`detail-platform`／`detail-pack` | 对应运营模式、文件与领取语义 | 新站内标签承载详情，取消手机返回和整页详情抽屉；使用本FR品牌橙 |
| 同文件：`detail-charge`／`detail-charge-points`／`detail-charge-short`／`detail-exchange` | 次数、积分确认、不足与兑换的分支区别 | PC居中确认，金额与扣减沿用当前有效配置，不照抄例值 |
| 同文件：`detail-own-pick`／`detail-own-hold` | 选词／先领后填 | 关键词选择适配PC弹窗；先过账号门槛，补词前不可下载 |
| 同文件：`claims-fill`／`claims-fill-sheet`／`claims-fill-block`／`claims-timeout`／`claims` | 补词、下载阻断、超时、回填数量、默认已回填 | PC已领列表、居中补词与回填，叠加后续有效约稿和账号规则 |
| `../fr-wen-004-代发素材类型领取门槛/mockups/fr-wen-004-mobile.html`及`.js`：`detail`／`select`／`add`／`keyword`／`claimed`／`backfill` | 11-11生效的账号门槛、手动更新、历史关联 | 用户侧选择与表单适配PC；不继承其后台新增模块旧稿，不新增账号独立页 |
| `../fr-wen-005-一键代发用户定向约稿；/mockups/fr-wen-005-native.js`：`claimed`／`claims`／`apply`／`records`／`detail`／`manuscript`／`notifications` | 当前关键词约稿、下拉排序／筛选、既有费用与最新通知 | 来源记录在PC关联；稿件另开站内标签；手机Sheet改PC选择弹窗；不恢复全局约稿或收益菜单 |
| `../../../demo/iteration/baselines/yijian-daifa/fr-yijian-daifa-iter3.html`：`fe`／`flow` | 场景索引和历史流程参考 | 后续Demo仅本FR场景；流程手写SVG；不复制旧仓整套导航 |

`earn`收益日历、`editor`剪辑手工作台、管理后台整页及站外H5内流程不构成本次PC用户侧设计。来源中“1小时”“72小时”、例示积分／分成均不能自动变为本次规则。FR-wen-005的旧 `mobile.js` 存在已取消全局菜单与免费领取等历史实现，行为以最新修订和`native.js`核对，不照搬。

## Elevation & Depth（层级与深度）

画布、白色内容面、覆盖浮层依次分层，沿用附件和组件原有阴影与遮罩，不另设阴影体系。默认内容卡靠边框分组，不给每条稿件叠加重阴影。辅助抽屉覆盖工作区，后层不可操作且布局不收缩；轻量确认覆盖来源表单时只允许最顶层交互。Toast位于顶部可见区域，不遮站内标签与核心提交。

## Shapes（形状）

按钮圆角 `{rounded.md}`，高34px，水平内距14px。组件内部卡片、弹窗、输入框直接继承PC规范对应形状；未规定的新容器 `[ASSUMPTION D-07]` 使用8px，与既有组件保持一致。圆形仅用于原有图标／头像，不将所有状态改成胶囊。

## Components（组件）

| 组件名 | 视觉规格与状态 |
| --- | --- |
| client-navigation（客户端导航） | 220px白底；变现／一键代发层级与选中橙色明确；不可用时保留可读原因 |
| workspace-tab（站内标签） | 当前标签橙字与浅橙底，标题含稿件可辨识名称；可聚焦关闭图标有可读名称；长标签截断可查看全名 |
| filter-bar（筛选栏） | 项目、搜索、筛选按顺序对齐，紧凑8px间距、换行不遮挡；输入与select继承原PC样式 |
| manuscript-card（稿件卡片） | 白底中性边、预览／标题／项目类型／现行费用与条件层级；加载占位与无结果文字区分，不靠封面传递全部信息 |
| manuscript-detail（稿件详情） | 白色阅读面分组，标题和规则摘要清晰；长规则换行；领取／下载动作与现行条件相邻 |
| claim-records（已领记录） | 紧凑列表与可读表头，状态、回填数量、收益和操作不合并成模糊入口；收益右上／对应列用浅橙强调，正文金额深色可读 |
| button（操作按钮） | 主橙白字、悬停深橙；次级浅橙底橙字；常规白底中性边；危险用危险语义。加载显示进行中文案，禁用有原因，不只降低透明度 |
| state-tag（状态Tag） | 继承现有Tag class；文字明确区分占用、待补词、已超时、约稿状态和稿件状态；不可用不伪装为成功绿 |
| selection-dialog（选择弹窗） | 账号／关键词／多稿共用PC选择容器，列表独立滚动、单选标识清晰；未满足账号保留身份指标及常驻原因；账号删除／更新为独立动作 |
| form-dialog（表单弹窗） | 标签、只读来源、输入、就近错误、提交与取消；添加账号识别结果只读；回填不增加领取账号控件 |
| confirm-dialog（确认弹窗） | 标题说明后果，明确对象；积分确认展示当前费用和余额；危险确认与常规确认沿用既有组件区别 |
| auxiliary-drawer（辅助抽屉） | 460–480px右侧覆盖层，标题／关闭、正文和适用底部动作分层；仅承载规则、记录等辅助内容，不承载整页稿件详情 |
| request-records（约稿记录） | 每申请独立白卡、右上状态、继承来源与申请时间；无状态筛选；底部继续约稿固定；已拒绝原因清晰换行 |
| message-card（消息卡片） | 既有白色通知卡、标题与正文、底行查看及日期；系统分类承接约稿进度，不增加品牌外新样式 |
| feedback（反馈） | 顶部Toast 2.2秒；长期错误／禁用原因留在对应内容区；空态、加载与失败使用现有组件，不能只Toast后清空内容 |

所有组件的交互见 EXPERIENCE 同名组件表。未来实现复制现有class，不新造全局组件包；未定义的视觉细节查附件对应组件，不以本文示例推翻现行系统。

## Do's and Don'ts（使用约束）

- 保留新标签详情、原列表上下文与完整规则。不得用手机375px画布放大、整页抽屉或「返回列表」替代本次确认。
- 最小窗口和超过1440px全屏都能访问所有动作。长表只在自身横滚，不让固定操作覆盖最后一列内容。
- 所有金额／次数／期限来自现行规则；示例明确标注，不硬编码来源历史值。
- 不增加收益日历、全局约稿、用户分享二维码、账号独立管理页、统计看板、供稿端或后台页面。
- 不修改冻结基线及他人FR；未来Demo数据仅内存演示，不接真实接口、登录、权限或持久化。

### 非阻塞设计建议与核验项

| 编号 | 状态与边界 | 后续核验 |
| --- | --- | --- |
| D-01～D-07 | `[ASSUMPTION]` 未由用户逐项确认的排版、列布局、容器和次级圆角建议 | 按944×600及全屏布局复核，不改变已确认业务和尺寸 |
| V-01 | 规范主橙小字号白字对比风险 | 交现有PC规范统一核验，不能宣称已达到文字AA |
| V-02 | 系统版本、缩放组合未指定 | 沿用客户端既有兼容约束；本文件不新增未经确认的支持承诺 |

### 2026-12-08 预览批注兼容补充

产品构图、尺寸与业务控件保持本文定义。需求记录台中的PC画面改为同文档普通DOM容器，产品CSS限定到`#fr007-product`，原固定浮层限制在该工作区。此项仅消除批注器面对的iframe文档边界，不增加产品功能或改变详情站内标签规则。原独立产品页保留。来源、故障证据与原生选取验证见[批注兼容修复记录](preview-annotation-fix.md)。
