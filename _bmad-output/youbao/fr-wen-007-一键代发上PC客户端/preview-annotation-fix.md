---
title: FR-wen-007 批注兼容修复
type: bugfix
created: 2026-12-08
status: done
route: oneshot
---

<frozen-after-approval>

## Intent

解决用户在Codex内置浏览器不能批注本Demo的问题，保留同页原型与交互、现有视觉和内存状态，给出证据充分的原因解释。仅改本FR运行文件、同步mockups和验证记录；不修改其他FR或客户端设置。

</frozen-after-approval>

## Implementation Notes

- 现场URL：`http://127.0.0.1:19889/fr-wen-007-pc-daifa.html?tab=fe`。主页面含立即加载的`product-frame` iframe，产品元素位于独立document。
- Codex现场错误：2026-12-08 17:06:24北京时间，`Uncaught TypeError: Failed to execute 'observe' on 'MutationObserver': parameter 1 is not of type 'Node'.`；来源URL为本FR，没有调用堆栈。业务脚本未调用MutationObserver，不能断言客户端内部具体出错函数。
- 同仓004、005曾有同结构问题及加载时机/批注副本兼容方案。本次直接取消主预览的iframe层级，产品改用同文档普通DOM，复用原业务JS、根内事件与CSS作用域，保留独立产品预览页供已有验证使用。避免让用户每次手动冻结副本。
- 验收：同文档elementFromPoint命中产品元素且事件可冒泡；菜单、表单、浮层/滚动与全屏保持；客户端顶部实际选取与打开评论输入框复验，不发送测试评论。

## 原因与证据

### 页面侧已确认原因

原主页面用`<iframe id="product-frame" src="fr-wen-007-pc.html?...">`承载完整产品。产品标题、按钮、浮层属于子document；顶层document的命中只能得到iframe元素，顶层事件不会自然冒泡到产品文档。主页面没有同文档可选取产品DOM，重现了004/005曾处理过的嵌套预览兼容问题。

原iframe为默认`loading=auto`，加载时会创建并替换子document。现场开启批注后，Codex捕获了`MutationObserver.observe`非Node异常；本FR业务代码没有MutationObserver调用。由于错误未提供调用堆栈，不能声称已定位到Codex某个内部函数，也不能仅凭它断定是权限或版本问题。可靠结论为：本页的iframe文档边界及初始化时机与当前批注环境存在兼容问题。

### 本次处理

1. 取消主预览中的iframe；使用`#fr007-product`普通light DOM承载同一份产品结构，既不使用shadowRoot也不复制成图片或canvas，批注直接选择真实元素。
2. 复用原产品脚本，把查询和业务事件限定在产品根节点。外壳与产品用同页CustomEvent联动，不让业务Enter/Esc处理宿主评论输入框。
3. 原产品CSS生成带根选择器的隔离样式；品牌变量只在产品容器生效，保持记录台组件原有配色。固定浮层约束在产品工作区，仍覆盖后层而不挤窄。
4. 原独立产品页继续可用；`checks/sync-preview.py`从该页与原CSS生成主预览结构、隔离CSS，随后同步mockups。外壳及业务资源统一带修复版本参数，刷新取得新版。

### 验证

- Codex内置浏览器原地址刷新后，现场读取：iframeCount=0，inlineProduct=true。
- 使用Codex顶部「提出修改要求」，选取稿件标题「团宠日常」，实际出现蓝色选框及原生「添加评论…」输入框。已关闭测试输入框，未发送测试评论。
- 修复后刷新读取控制台只保留17:06:24那条历史错误，没有新增同类错误；未把历史日志仍存在误判成再次报错。
- 原有33项业务浏览器回归通过；新增13项同文档兼容与交互检查通过：顶层命中真实产品元素、事件可冒泡、配色隔离、场景与领取、浮层边界、宿主规则、草稿、Esc层级、页签、全屏宽度、宿主输入不被拦截及通知关联。
- 验证覆盖原生选取和打开输入框，不声称已经测试评论发送、所有客户端版本或总览中再次嵌套本页的路径。

## 使用

原地址不变：`http://127.0.0.1:19889/fr-wen-007-pc-daifa.html?tab=fe`。刷新一次，在所需场景直接开启Codex顶部「提出修改要求」并点击产品元素；不必额外切换只读批注副本。继续演示前关闭顶部批注模式。

## Review Triage Log

| 候选项 | 判定与证据 | 处理 |
| --- | --- | --- |
| 同文档长弹窗越出较小产品容器 | medium，1366×768下旧100vh限高使弹窗超出产品根 | inline样式按overlay容器100%限高，补窄高度测试并通过 |
| 宿主抽屉标题字号泄入产品 | low，inline 14px而独立页15px | 根内明确继承组件原15px，补计算样式测试并通过 |
| 固定缓存版本后续可能复用旧资源 | low，当前未复现，但生成器写死版本 | 资源内容SHA-256生成版本后缀；连续生成幂等检查通过 |
| 窄高度验证覆盖不足 | medium，上述裁切未被初始大视口测试发现 | 新增窄高度弹窗边界验证 |
| 模拟宿主输入不等于完整原生批注验证 | false，测试未作此宣称；原生选取另有实际客户端证据，且明确未测试发送 | 保留证据边界，不向当前聊天发送测试评论 |
| 产品HTML副本漂移 | false，挂载内容与源body一致 | 静态检查通过 |
| mockups遗漏 | false，7份文件逐字节一致 | 同步验证通过 |
| ID冲突 | false，静态ID无重复，查询限定产品根 | 静态与浏览器检查通过 |
| reset缩减 | false，scenario本身重建完整示例状态 | 33项业务与同页重置验证维持 |
| Esc冒泡提前退出全屏 | false，产品preventDefault后宿主检查defaultPrevented | 浏览器验证先关闭浮层、再次退出全屏 |

本轮无延期的已确认代码缺陷；不对无堆栈的客户端内部实现或未操作的评论发送作结论。
