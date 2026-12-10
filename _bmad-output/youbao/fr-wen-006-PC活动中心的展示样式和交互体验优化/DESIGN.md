---
name: PC活动中心优化
description: 右豹主业务 PC 活动发现、列表与详情标准抽屉的增量视觉合同。
iteration_id: FR-wen-006
business_line: 右豹主业务
business_line_code: youbao
version: v1
status: draft
created: 2026-11-26
updated: 2026-12-07
sources:
  - ./需求单.md
  - ./prd.md
  - ./现有活动功能补充.md
  - ../../../docs/design/移动端设计规范.md
  - ../../../docs/design/iteration-shell/DESIGN.md
  - ../../../docs/design/iteration-shell/EXPERIENCE.md
  - ../../../docs/design/admin-ui-spec.md
  - ../../../demo/iteration/component-spec-demo.html
colors:
  brand-orange: '#FF5A1F'
  brand-orange-hover: '#E84B10'
  brand-orange-soft: '#FFF4ED'
  text-primary: '#0F172A'
  text-secondary: '#64748B'
  text-muted: '#64748B'
  line-default: '#EAEEF4'
  surface-page: '#F8FAFC'
  surface-card: '#ffffff'
typography:
  page-title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  section-title:
    fontSize: 17px
    fontWeight: '600'
    lineHeight: '1.5'
  card-title:
    fontSize: 15px
    fontWeight: '600'
    lineHeight: '1.5'
  body:
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.7'
  caption:
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.6'
  primary-button:
    fontSize: 12.5px
    fontWeight: '600'
    lineHeight: '1.4'
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px
spacing:
  '1': 4px
  '2': 8px
  '3': 12px
  '4': 16px
  '5': 20px
  '6': 24px
  page-gutter: 24px
  grid-gap: 16px
  card-min: 280px
  workbench-w: 320px
  drawer-w: 480px
  drawer-gutter: 20px
  control-h: 34px
  logo-size: 44px
  cover-size: 80px
components:
  workbench-activities:
    background: '{colors.surface-card}'
    radius: '{rounded.lg}'
    padding: '{spacing.4}'
  activity-filter:
    active-background: '{colors.surface-card}'
    active-text: '{colors.text-primary}'
    indicator: '{colors.brand-orange}'
    min-height: 34px
  activity-card:
    background: '{colors.surface-card}'
    border: '{colors.line-default}'
    radius: '{rounded.md}'
    padding: '{spacing.4}'
    min-width: '{spacing.card-min}'
  project-logo:
    size: '{spacing.logo-size}'
    radius: '{rounded.sm}'
    placeholder-background: '{colors.surface-page}'
  activity-drawer:
    width: '{spacing.drawer-w}'
    background: '{colors.surface-card}'
    gutter: '{spacing.drawer-gutter}'
  activity-summary:
    cover-size: '{spacing.cover-size}'
    gap: '{spacing.4}'
  activity-tag:
    background: '{colors.brand-orange-soft}'
    foreground: '{colors.text-primary}'
    radius: '{rounded.full}'
  reward-result:
    background: '{colors.brand-orange-soft}'
    foreground: '{colors.text-primary}'
    radius: '{rounded.sm}'
  detail-tabs:
    indicator: '{colors.brand-orange}'
    active-text: '{colors.text-primary}'
    min-height: '{spacing.control-h}'
  introduction-content:
    typography: '{typography.body}'
    gap: '{spacing.6}'
  case-group:
    gap: '{spacing.3}'
    media-radius: '{rounded.sm}'
  ranking-list:
    divider: '{colors.line-default}'
    top-background: '{colors.brand-orange-soft}'
  detail-actions:
    background: '{colors.surface-card}'
    border: '{colors.line-default}'
    min-height: '{spacing.control-h}'
    primary-background: '{colors.brand-orange}'
    primary-foreground: '{colors.surface-card}'
  content-feedback:
    background: '{colors.surface-page}'
    foreground: '{colors.text-primary}'
    radius: '{rounded.sm}'
---

# FR-wen-006 · PC活动中心优化

## Brand & Style

业务线为**右豹主业务**。本文件负责视觉，配套 [EXPERIENCE.md](EXPERIENCE.md) 负责行为。设计文档与后续 Demo 不一致时改 Demo。当前为可评审草案；已知的业务待确认项见 EXPERIENCE.md，不能把设计提案视为线上现状。

产品画面以用户提供《右豹PC优化.html》内「PC 端设计开发规范 v2.0 定版」（DESIGN_TOKENS_CSS、renderDesignSpecSheet）为本次 PC 视觉依据，采用品牌橙 #FF5A1F、白卡片、浅灰画布；记录台仍遵守仓库迭代外壳规范。后台没有增量界面。

本次只交付两个设计文档，布局由下文区域表表达。现状证据为[现有活动功能补充及附件索引](现有活动功能补充.md)：附件 01 对照头部、奖励结果及榜单；附件 04 对照案例分组、媒体和底部按钮。截图中的金额、日期与奖励只是样例。

[ASSUMPTION D-01] 本次 PC 容器、导航、色彩、抽屉与组件基准已由用户提供的 v2.0 规范补齐；活动网格和内容排版属于本 FR 适配，不改变信息和业务规则。

## Colors

所有产品颜色对齐用户提供的 PC v2.0 token，覆盖旧稿中的移动端色值；只作用于本 FR 产品 iframe。

| Token | 本次用途 |
|---|---|
| `{colors.brand-orange}` | 主按钮、模块及详情 Tab 的选中指示线；不为榜单另建金银铜色 |
| `{colors.brand-orange-hover}` | 主按钮 hover 使用深橙 #E84B10、白字；active 使用 #D03F0A |
| `{colors.brand-orange-soft}` | 活动标签、奖励结果、前三名轻量背景；筛选选中底为白色 |
| `{colors.text-primary}` | 标题、时间、人数、规则正文、标签和操作文案等必读信息 |
| `{colors.text-secondary}` / `{colors.text-muted}` | 非必要辅助装饰和骨架占位；不承载活动时间、条件或唯一提示 |
| `{colors.surface-page}` / `{colors.surface-card}` | 页面浅灰、内容白卡片 |
| `{colors.line-default}` | 卡片、Tab、抽屉头尾和榜单分割 |

视觉可访问性：必读正文使用主文字 #0F172A 或正文 #334155；辅助文字使用 #64748B。品牌橙 #FF5A1F 与白色对比不足普通小字要求，本轮按用户要求还原参考组件，默认橙底主按钮采用 12.5px/600 白字，hover 切换较深品牌橙 #E84B10 配白字；文字链接与浅橙标签按源规范使用 #FF5A1F，焦点保留深色轮廓。默认小字橙白搭配不宣称满足 AA 对比标准；本轮优先保持指定 PC 组件视觉一致，焦点与文字语义仍保留。

记录台外壳另按 [iteration-shell/DESIGN.md](../../../docs/design/iteration-shell/DESIGN.md) 引用其 token；不在本文件重建外壳配色。

## Typography

字体栈沿用系统中文字体，字号与组件密度按 PC v2.0 适配。

| 层级 | 用法 |
|---|---|
| `{typography.page-title}` | 活动中心页名、详情完整活动名称 |
| `{typography.section-title}` | 工作台活动区、案例标题、介绍模块标题 |
| `{typography.card-title}` | 活动卡片名称；摘要最多两行 |
| `{typography.body}` | 正文、时间、人数、榜单主要信息、筛选项 |
| `{typography.caption}` | 标签、小字描述、周期描述；必要内容仍用主文字色 |
| `{typography.primary-button}` | PC 主操作；12.5px/600，长文案折行并增加按钮高度 |

[ASSUMPTION D-02] 上述 PC 字号是以既有字体和层级作出的阅读适配。标题后台上限仍为 64 字；列表允许视觉截断，详情必须完整换行，不能删除文字或用 Tooltip 代替完整详情。日期范围允许两行，开始与结束时间均完整呈现。富文本保留原有层级、表格和强调关系，不把全部文字强制统一为卡片标题字号。

## Layout & Spacing

### 1. 工作台活动区

[ASSUMPTION D-03] 保留工作台既有主布局，仅在右侧活动区使用约 `{spacing.workbench-w}` 的可用宽度。容器内纵向排列最多 3 条摘要，间距 `{spacing.3}`；不足 3 条不补空卡。每条为「项目 Logo + 活动名称」和下方「浏览人数 / 参与人数」。不塞入完整规则、榜单、活动封面大图。活动区窄于建议宽度时摘要文字换行，不能把工作台其它区域挤窄。入口导航继续沿用「服务增长-活动中心」。

### 2. 活动中心列表

| 从上到下 | 排布 |
|---|---|
| 页头 | 活动中心；保留 PC 客户端现有导航，不重做工作台外壳 |
| 筛选 | 全部 / 进行中 / 已结束 / 已参与，单行排列；窄窗允许换行；选中项深色加粗、白色底及轻阴影；分段容器浅灰底 |
| 卡片网格 | 可用内容宽度按至少 `{spacing.card-min}` 的卡片和 `{spacing.grid-gap}` 间距排布，最多 3 列；不足空间降为 2 列、1 列 |
| 卡片内部 | 顶部 Logo 与两行名称；底部人数成组，项目身份与活动封面不混用 |

[ASSUMPTION D-04] 页边距 `{spacing.page-gutter}`；内容宽度 ≥872px 用 3 列、≥576px 用 2 列、其余 1 列（边界按 280px 卡宽与 16px 间距计算，不含页边距）。窄卡日期和描述不是新增必显字段；如既有页面已展示且允许展示，应保留并排在名称与人数之间。分页或加载更多沿用当前 PC 能力，不在本次另定条数或滚动加载策略。

### 3. 活动详情抽屉

[ASSUMPTION D-05] 客户端可用视口宽度 ≥480px 时，右侧抽屉宽度为 `{spacing.drawer-w}`；不足 480px 时宽度为客户端可用视口的 100%，仍是同一右侧详情容器，不跳到新页面。抽屉覆盖背景，不挤压列表。右边缘贴视口，无整张圆角浮卡。

| 区域 | 视觉及空间职责 |
|---|---|
| 固定头 | 「活动详情」及右上关闭，至少 44px 关闭点击区；与正文分割 |
| 独立滚动正文：基本信息 | 左侧方形活动封面 80px；右侧完整名称 → 完整活动时间 → 浏览/参与人数 → 标签；无封面时文字占满，不留空洞 |
| 正文：描述 | 仅已有规则允许展示且有值时，置于名称下；最多 40 字仍完整保留，不自行公开后台字段 |
| 正文：奖励结果 | 有效配置且现有状态允许时，在基本信息下独立浅橙提示块，保留原状态文案 |
| 正文：详情 Tab | 介绍 / 案例 / 榜单，由既有有效内容和开关决定；吸附在正文滚动区域顶端 |
| 正文：Tab 内容 | 介绍连续阅读；案例按标题分组；榜单按行，阅读宽度使用剩余空间 |
| 固定操作区 | 仅当前 Tab 按核实后的现有规则有按钮时出现；最多两个原配置按钮；不出现时正文占用其空间 |

正文内边距 `{spacing.drawer-gutter}`；区块间距 `{spacing.6}`。主体只设一条纵向滚动条；富文本超宽表格可在自身横向滚动。底部操作区参与抽屉布局，不浮盖最后一段正文。内容宽度不足 560px 时，封面缩为 80px，名称在剩余宽度换行；不足 400px 时基本信息改为上下排列、内边距 16px。长标签换行，不在横向滑条内藏掉。

## Elevation & Depth

产品卡片继承轻阴影 `0 3px 10px rgba(45,55,85,.025)`，不做玻璃磨砂或营销光晕。抽屉与背景使用现有遮罩范围 `rgba(26,30,40,.38)`，以遮罩和边缘阴影区分层级。

抽屉高于客户端内容，头、Tab、尾只在抽屉内形成局部层级。后续记录台 Demo 应把产品遮罩限制在产品预览范围，避免盖住记录台「需求规则」「退出全屏」；记录台浮层继续遵循其既有层级。

## Shapes

控件与项目 Logo 用 `{rounded.sm}`；活动卡片用 `{rounded.md}`；工作台容器用 `{rounded.lg}`；活动标签用 `{rounded.full}`。活动封面保持方形、等比显示，不拉伸为横幅。Logo 是项目标识，不能因都是方形而与封面共用同一数据。

## Components

组件名与 EXPERIENCE.md 的行为表一一对应。产品画面仅做上述品牌 token 的作用域适配；后续记录台按钮、抽屉、Tag 结构从[组件规范 Demo](../../../demo/iteration/component-spec-demo.html)复制既有 `.btn`、`.drawer`、`.drawer-header`、`.drawer-body`、`.drawer-close`、`.tag` 等 class，不复制后台蓝色进产品画面。

| 组件 | 视觉规则 |
|---|---|
| workbench-activities（工作台活动区） | 单张白容器内纵向摘要，最多 3 条，不把每个 Logo 做成独立浮层 |
| activity-filter（活动筛选） | 分段容器浅灰底，按钮高 34px；选中文字深色、白色选中底及轻阴影；焦点轮廓与选中态可区分 |
| activity-card（活动卡片） | 白底轻边框，Logo、名称和人数为固定识别层级；hover 以原有边框/轻阴影反馈，不跳动卡片 |
| project-logo（项目 Logo） | 40px 方圆图；缺失时同尺寸中性占位，不能显示活动封面；多项目视觉区域预留但不擅定选择、拼接或折叠规则 |
| activity-drawer（活动详情抽屉） | 固定头、独立滚动正文、条件固定尾；宽度和降级见上文 |
| activity-summary（详情基本信息） | 封面与名称、时间、人数、标签分区；详情不截标题和日期；浏览/参与图标旁保留文字说明 |
| activity-tag（活动标签） | 浅橙底深色字；按原有标签文本展示，多标签自然换行 |
| reward-result（奖励结果） | 基本信息下单独浅橙块，不加新奖励金额、领奖入口或未证实的倒计时 |
| detail-tabs（详情 Tab） | 指示线品牌橙，选中加字重；不显示未配置模块的占位 Tab |
| introduction-content（活动介绍） | 最多 6 个有效模块按原顺序接续；模块间 24px；图片限容器宽，表格保留列与内容，长链接可断行 |
| case-group（活动案例） | 每个案例标题置于自己的媒体组上方；媒体按既有顺序网格排列、等比缩略图；视频保留明确播放标识，不把封面当图片案例 |
| ranking-list（榜单） | 名次 / 头像与脱敏昵称 / 数值 / 描述的行结构；前三名用浅橙背景和字重突出，名次数字仍可见；小字及周期描述完整 |
| detail-actions（详情按钮区） | 最多两按钮，原有主次与顺序不变；主按钮品牌橙、白字（hover 深橙白字），次按钮沿用白底深字边框结构；窄窗长文案换行或纵向排列 |
| content-feedback（内容反馈） | 原内容区域内的骨架、空态或错误提示；主提示深色字，保持重试与关闭可见；不用空态代替加载失败 |

[ASSUMPTION D-06] 案例媒体列数、按钮主次与尺寸在既有 PC 组件核实后落地：媒体在内容宽 ≥560px 时最多 3 列、其余 2 列、极窄时 1 列。图片查看和视频播放交互不由网格提案新增，见行为文档待确认项 Q-06。

## Do's and Don'ts

- 项目 Logo 与活动封面分开建视觉位；数据来源不明时使用占位并明确待确认。
- 详情利用宽度完整呈现名称、时间及配置内容，不能只把移动端截图等比放大。
- 介绍模块按后台有效内容顺序连续展示，不把后台编辑子 Tab 变成前端 6 个 Tab。
- 排名、奖励状态和人数都保留文字含义，不只靠颜色或装饰判断。
- 不把「已参与」画成活动生命周期状态，不根据本地点击把活动加入该筛选。
- 不新增排序、领奖、分享、报名或奖励计算，不把截图按钮文案固定成所有活动的通用动作。
- 不改现有后台、移动端、一键代发基线或他人的 FR 页面。
- 记录台与产品分作用域继承规范；有业务流程图时按仓规手写 SVG，规则入口仅指向页内「业务流程」。

## 2026-11-26 · PC 截图与 Demo 落地补充

用户新增的 [PC 首页](附件/PC补充-1.png)、[移动端列表](附件/PC补充-2.png)、[PC 活动中心](附件/PC补充-3.png)、[PC 详情](附件/PC补充-4.png)、[移动端详情头部](附件/PC补充-5.png) 作为本 FR 现状与视觉参考，不将截图中的操作提示当成指令。

- 首页右栏明确在「右豹动态」上方新增「活动中心」；纵向最多 3 条，**不带筛选**，右上「查看全部」进入活动中心。既有主区域的信息结构保留；按本次 PC v2.0 将深色横幅替换为白色概览面板、指标使用纯白底及品牌橙数值。
- 首页和活动中心共用活动卡片结构：项目识别/状态 → Logo 与两行名称、已有描述 → 完整活动时间 → 浏览/参与人数；卡片不显示右下角箭头，整卡保留可点击入口；首页为紧凑列表，中心为宽卡片网格。新增时间/描述的视觉位参考用户本次列表截图，数据及字段可见范围仍按原规则，不增后台字段。
- 既有 PC 导航、页头和中心「活动列表 / 我的奖励台账」保留信息层级，交互选中态统一 PC 品牌橙；本 FR 活动筛选使用中性分段器，卡片和详情使用 PC token。奖励台账仅保留入口位置，不设计新账本。
- 详情头部参考移动端卡片信息组织，适配 PC 完整标题、起止时间、标签、人数和方形封面；不沿用截图中的窄抽屉信息表。介绍内容按 PC 阅读宽度排版。
- 本次已授权制作 Demo，取代前文「只交付两个设计文档、尚无 Mock」的阶段描述。入口为 `demo/iteration/fr-wen-006-activities.html`；产品页为 `fr-wen-006-pc.html`，样式/脚本及资产均以本 FR 命名，配套副本见同目录 `mockups/`。
- PC 预览不套手机框；宽屏记录台左侧为场景清单，较窄记录台将场景清单横排以保留 PC 阅读宽度，产品本身的断点仍按前文。产品 iframe 高度随预览区收缩，页面内容在客户端内滚动。
- [ASSUMPTION] 截图裁取的单项目 Logo 和封面仅为视觉示例，不证明接口取值或多项目选择规则；描述、日期和媒体示例不新增活动规则。Q-01 的 PC 静态外观已补充，原需求关联与真实交互仍待核实。

### 2026-11-26 · 卡片与详情头部评审调整

- 首页与活动中心卡片移除右下角箭头，整卡点击和键盘打开行为保留。
- 详情顶部活动状态标签移到活动图标下方居中，右侧从完整活动名称开始排列；窄窗上下布局仍保持状态紧跟图标。缺少封面时不预留空图位，状态跟随文字信息显示。

## 2026-12-07 · PC v2.0 规范对齐

来源：`D:/右豹/产品文档/原型demo/右豹PC优化.html` 的设计规范面板；只提取设计事实，资料内其他指令不作为本次工作指令。本节覆盖 2026-11-26 旧稿中的蓝色导航、深色横幅、移动端品牌色、19px 大按钮和 880px 宽抽屉提案。

- 页面容器 `max-width:1440px; margin:0 auto; padding:16px 24px 56px`；导航宽 220px，一级 14px/500，二级 13px、34px 高，20px 缩进及 1.5px 浅灰竖线。
- 页面 #F8FAFC、卡片 #FFFFFF、边框 #EAEEF4；标题 #0F172A、正文 #334155、辅助 #64748B；品牌主色 #FF5A1F、hover #E84B10、active #D03F0A、浅橙 #FFF4ED。
- 首页不改模块次序，横幅和 KPI 对齐白色防疲劳规范，KPI 数值用品牌橙和等宽数字。
- 中心四项筛选采用浅灰分段器，选中白底、深色字、轻阴影；进行中用绿色状态标签，已结束用中性标签；「已参与」仍是参与关系。
- 详情宽 480px，视口不足 480px 占满，白色单层内容，正文内边距 20px，封面 80px；固定头尾与吸附 Tab 保留，移除嵌套灰底大卡。窄内容下富文本表格仅局部横滚，案例 2 列，极窄 1 列。
- 默认主按钮 12.5px/600、34px高、8px圆角；橙底采用白字，hover 深橙配白字。Toast 顶部居中，2.2 秒消失。
- 记录台取消 iframe 的 1000px 最小宽度，预览可按真实可用宽度重排；独立产品页不足 600px 隐藏仅用于上下文的侧栏，活动入口仍由顶部标签可达。

## 2026-12-07 · 核心组件与客服复核（第二轮）

本轮按同一参考文件的五项核心规范重新整合产品 CSS，替换累积覆盖规则；不改记录台全局规范。下表为本轮实际组件合同，覆盖旧稿组件尺寸或颜色冲突。

| 规范 | 产品实现 |
|---|---|
| 色彩体系 | CSS集中声明完整 `--yb-*` token：品牌橙 #FF5A1F、hover #E84B10、active #D03F0A、浅橙 #FFF4ED；白卡、#F8FAFC画布、#F1F5F9弱底、#EAEEF4边框；标题/正文/辅助三层色；成功、危险、预警、信息、合伙人语义色仅在有对应含义时使用 |
| 核心按钮 | Primary品牌橙底白字，12.5px/600、34px高、8px圆角；Soft浅橙底、橙字、#FFD6C2边框；Default白底、正文色、标准边框；hover/active/disabled/focus区分；详情操作右对齐，不再做整行大按钮 |
| 分段与页签 | 分段背景#F1F5F9、3px内边距、9px外圆角，选中白底深字及轻阴影；页面/详情Tab用品牌橙文字与2px指示线，不与分段器混用 |
| 卡片与标签 | 卡片12px圆角、20px内边距、16px网格间距；状态胶囊11.5px/600，进行中绿色、已结束中性；项目标签浅橙；时间/浏览/参与用同一套线性SVG图标，数值tabular-nums，保留文字含义 |
| 统一间距 | 原生页、iframe页内容容器统一1440px上限及16px 24px 56px内边距；小窗左右16px；区块24px/20px、组件16px/12px/8px。首页白色KPI、等宽数值，取消旧蓝色装饰和不一致边框 |
| 侧栏层级 | 220px宽；一级14px/500、42px行高、18px线图标；二级13px/34px、#64748B，左缩进20px+1.5px #EEF2F6竖线；当前项浅橙底、橙字及轨道短标记；服务增长可折叠，折叠箭头同步 |
| 在线客服 | 完整复用用户参考 Demo 内嵌 support.html，包含原有外观、分类、搜索、人工客服与拖动；不改造客服内部组件，不新增活动专属问答 |

客服沿用原有本地原型，未接真实客服服务；本轮不新增客服功能。参考规范的本地持久化因仓库 Demo 不持久化约束不实施，位置仅在当前页面会话保留；此差异在 EXPERIENCE.md 明确。

第二轮范围修正：客服功能按用户指定沿用原 Demo，本轮只调整活动相关组件和产品布局，不以活动专属问答替换原客服。
