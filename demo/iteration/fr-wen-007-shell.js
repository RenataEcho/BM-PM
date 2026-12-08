(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const scenes = [
    ['plaza','作品广场','项目 / 搜索 / 素材筛选','选择项目并查找稿件；点击稿件另开站内标签，手动切回保留列表上下文。'],
    ['tools','工具详情入口','立即使用 → 变现','工具详情「立即使用」与变现菜单承接同一模块，使用同一套业务记录。'],
    ['gate','账号领取门槛','选择 / 添加 / 删除账号','有门槛先选择满足全部要求的本人账号；不满足账号禁选，添加先识别，删除先确认。'],
    ['account-empty','首次无媒体账号','添加后重新判断门槛','确无账号时提示添加；读取失败不能作为空列表处理，保存后不自动预选或领取。'],
    ['points','自定义积分领取','次数用尽后积分确认','演示次数已用尽，选择关键词后确认积分领取；取消不扣减。'],
    ['points-short','积分不足','阻断并给出原有承接','演示积分不足，不产生领取和扣减；真实产品沿用原有积分购买入口，本例不支付。'],
    ['exchange','平台兑换','保留独立兑换分支','先选关键词，按平台现有兑换逻辑领取；不与自定义积分确认合并。'],
    ['hold','先领后填','占用不等于可下载','账号门槛通过后进入任务协作选词，可先领后填；占用期间不可下载，补词后按规则开放。'],
    ['claims','已回填与追加','收益排序 / 约稿筛选','默认已回填，排序使用下拉；任意历史申请含拒绝、撤销均计入已约稿。回填数量和收益可查看明细。'],
    ['fill','补词与首次回填','未回填 / 待补词','补词只限当前书籍，成功关联关键词后可下载；外部发布后回填，追加保留原作品。'],
    ['requests','关键词定向约稿','全部申请 / 继续约稿','当前关键词下查看全部申请；待审核可撤销，接受后不可取消。领取沿用次数积分，不新增未回填。'],
    ['multi-directed','多份定向稿下载','已领 / 待领取分别操作','选择当前关键词下合法稿件；待领取按既有费用领取，已领取直接下载，完成后同步申请状态。'],
    ['request-making','约稿已接受','查看进度 / 不可取消','已接受的约稿沿用当前处理状态，不再提供撤销操作；仍可从来源继续发起独立申请。'],
    ['messages','既有通知承接','通过 / 拒绝 / 待领取','前往查看直达对应申请；包含既有拒绝通知，不新增本次通知节点。'],
    ['timeout','超时记录','保留历史关联','已超时动作受限。示例不硬编码历史一小时、72小时或重置业务期限。'],
    ['loading','加载状态','不冒充空态','稿件读取中使用骨架；可切换其他场景查看加载完成、空态与失败的区别。'],
    ['empty','搜索无结果','可重置筛选','无结果明确提示，重置筛选可恢复稿件；不将加载失败显示为零数据。'],
    ['network','读取失败','原条件保留 / 重试','局部错误支持重新加载；重试不清除当前项目和输入。'],
    ['rule-error','规则读取失败','不能当作无门槛','点击领取后展示读取失败，重试规则后再分流，不能绕过门槛。'],
    ['update-error','账号更新失败','部分失败保留原值','主动点击单项或一键更新，更新中禁止确认领取。示例首个账号更新失败，保留原指标并可重试。'],
    ['download-error','下载失败','可重试 / 不重新扣费','在未回填记录点击下载，首次发起失败有明确反馈；重试不重走领取计费。'],
    ['submit-error','回填提交失败','保留输入后重试','已回填记录点击追加回填，首次提交失败保留表单；再次提交成功后累计数量，保留原作品。'],
    ['conflict','跨端领取冲突','显示已有结果 / 不重复扣减','当前稿件另一端已领取，确认时显示已有结果，本次不再次扣费或重置时限。'],
    ['expired','稿件失效','明确禁用原因','已失效稿件保留详情与原因，领取和下载按钮禁用，不能通过重试绕过。']
  ];
  let activeScene = 'plaza', tab = 'fe', ruleOpen = false, ready = false, lastFocus;
  function sendScene(){if(ready)$('product-frame').contentWindow.postMessage({type:'fr-wen-007-scene',screen:activeScene},location.origin);}
  function selectScene(name){activeScene=scenes.some(s=>s[0]===name)?name:'plaza';const s=scenes.find(s=>s[0]===activeScene);$('scenes').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.scene===activeScene));$('scene-description').innerHTML=`<strong>${s[1]}</strong>　${s[3]}`;sendScene();}
  function selectTab(name){tab=name==='flow'?'flow':'fe';document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);b.setAttribute('aria-selected',b.dataset.tab===tab);});$('view-fe').hidden=tab!=='fe';$('view-flow').hidden=tab!=='flow';const u=new URL(location.href);u.searchParams.set('tab',tab);history.replaceState(null,'',u);}
  function ruleTab(which){document.querySelectorAll('[data-rule]').forEach(b=>b.classList.toggle('active',b.dataset.rule===which));$('rule-fe').classList.toggle('active',which==='fe');$('rule-admin').classList.toggle('active',which==='admin');}
  function closeRule(){ruleOpen=false;$('rule-drawer').hidden=true;$('rule-overlay').hidden=true;$('rule-button').setAttribute('aria-expanded','false');$('rule-button').classList.remove('active');$('shell-content').inert=false;lastFocus?.focus();}
  function openRule(){if(ruleOpen)return closeRule();lastFocus=document.activeElement;ruleOpen=true;ruleTab('fe');$('rule-drawer').hidden=false;$('rule-overlay').hidden=false;$('rule-drawer').classList.add('open');$('rule-overlay').classList.add('open');$('rule-button').setAttribute('aria-expanded','true');$('rule-button').classList.add('active');$('shell-content').inert=true;$('rule-title').focus();}
  function setParentReview(on){try{if(parent!==window)parent.document.documentElement.classList.toggle('fr-review',on);}catch{}parent.postMessage({type:'fr-review',active:on},location.origin);}
  function exitReview(){if(!document.documentElement.classList.contains('is-tab-review'))return;document.documentElement.classList.remove('is-tab-review');setParentReview(false);$('review-button').focus();}
  $('scenes').innerHTML='<h2>本次交互场景</h2>'+scenes.map(s=>`<button data-scene="${s[0]}">${s[1]}<small>${s[2]}</small></button>`).join('');
  $('scenes').onclick=e=>{const b=e.target.closest('[data-scene]');if(b)selectScene(b.dataset.scene);};document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>selectTab(b.dataset.tab));document.querySelectorAll('[data-rule]').forEach(b=>b.onclick=()=>ruleTab(b.dataset.rule));
  $('rule-button').onclick=openRule;$('rule-close').onclick=closeRule;$('rule-overlay').onclick=closeRule;$('review-button').onclick=()=>{if(ruleOpen)closeRule();document.documentElement.classList.add('is-tab-review');setParentReview(true);$('review-exit').focus();};$('review-exit').onclick=exitReview;
  $('reset-demo').onclick=()=>{if(ready)$('product-frame').contentWindow.postMessage({type:'fr-wen-007-reset'},location.origin);activeScene='plaza';selectScene('plaza');};
  window.addEventListener('message',e=>{if(e.source!==$('product-frame').contentWindow||e.origin!==location.origin)return;if(e.data?.type==='fr-wen-007-ready'){ready=true;sendScene();}if(e.data?.type==='fr-wen-007-escape'){if(ruleOpen)closeRule();else exitReview();}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(ruleOpen)closeRule();else exitReview();}if(e.key==='Tab'&&ruleOpen){const all=[...$('rule-drawer').querySelectorAll('button')];if(e.shiftKey&&(document.activeElement===all[0]||!all.includes(document.activeElement))){e.preventDefault();all.at(-1).focus();}else if(!e.shiftKey&&(document.activeElement===all.at(-1)||!all.includes(document.activeElement))){e.preventDefault();all[0].focus();}}});
  selectTab(new URLSearchParams(location.search).get('tab'));selectScene(new URLSearchParams(location.search).get('screen')||'plaza');
})();
