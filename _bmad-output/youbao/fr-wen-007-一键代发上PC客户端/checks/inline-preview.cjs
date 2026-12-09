const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.FR007_BASE_URL||'http://127.0.0.1:19889';
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errors=[];let passed=0;
 page.on('pageerror',e=>errors.push(e.message));
 const action=(name,id)=>page.locator(`#fr007-product [data-action="${name}"]${id?`[data-id="${id}"]`:''}`).filter({visible:true}).first();
 const scene=async name=>{await page.locator(`[data-scene="${name}"]`).click();};
 const check=async(name,fn)=>{await fn();console.log('PASS',name);passed++;};
 try{
  await page.goto(base+'/fr-wen-007-pc-daifa.html?tab=fe');
  await check('产品为主文档普通DOM，无iframe或shadowRoot',async()=>{
   await page.locator('#fr007-product #page-content h1').waitFor();
   assert.equal(await page.locator('iframe').count(),0);
   assert.equal(await page.evaluate(()=>document.querySelector('#fr007-product').shadowRoot),null);
   await page.locator('.card-title').first().scrollIntoViewIfNeeded();
   const hit=await page.locator('.card-title').first().evaluate(n=>{const r=n.getBoundingClientRect();const el=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return el===n||n.contains(el);});assert(hit);
  });
  await check('产品与记录台配色作用域隔离',async()=>{
   assert.equal(await page.locator('#review-button').evaluate(n=>getComputedStyle(n).getPropertyValue('--primary').trim()),'#2563eb');
   assert.equal(await page.locator('#fr007-product .btn-primary').first().evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(255, 90, 31)');
  });
  await check('场景切换和领取弹窗正常',async()=>{await scene('gate');assert.equal(await page.locator('#fr007-product [name=account]:checked').count(),0);await page.locator('#account-a1').check();await action('account-next').click();if(await page.locator('[name=keyword]').count()){await page.locator('[name=keyword]').first().check();await action('keyword-next').click();}await action('finish-claim').click();assert.equal(await action('download').count(),1);});
  await check('原生DOM卡片事件可冒泡至主文档',async()=>{await scene('plaza');await page.evaluate(()=>{document.documentElement.dataset.productClick='no';document.addEventListener('click',()=>document.documentElement.dataset.productClick='yes',{once:true});});await action('detail','w6').first().click();assert.equal(await page.locator('html').getAttribute('data-product-click'),'yes');assert.match(await page.locator('#workspace-tabs').innerText(),/闪婚大佬/);});
  await check('产品浮层限制在产品容器，不覆盖记录台',async()=>{await action('preview','w6').click();const root=await page.locator('#fr007-product').boundingBox(),modal=await page.locator('#modal-overlay .modal').boundingBox();assert(modal.x>=root.x&&modal.y>=root.y&&modal.x+modal.width<=root.x+root.width+.5);assert.equal(await page.locator('#shell-content').getAttribute('inert'),null);await action('close-modal').click();});
  await check('宿主规则抽屉不被产品事件处理',async()=>{await page.locator('#rule-button').click();assert.equal(await page.locator('#rule-drawer').isVisible(),true);await page.locator('[data-rule=admin]').click();assert.match(await page.locator('#rule-admin').innerText(),/不新增后台页面/);await page.keyboard.press('Escape');assert.equal(await page.locator('#rule-drawer').isVisible(),false);});
  await check('回填草稿和确认弹窗隔离',async()=>{await scene('claims');await action('record-filter','已回填').click();await action('backfill','r1').click();await page.locator('#work-url').fill('https://example.com/inline-retain');await action('close-modal').click();await action('cancel-confirm').click();assert.equal(await page.locator('#work-url').inputValue(),'https://example.com/inline-retain');await action('submit-backfill').click();assert.equal(await action('backfill-details','r1').innerText(),'2');});
  await check('全屏Esc先关产品浮层，再退出全屏',async()=>{await page.locator('#review-button').click();await action('backfill','r1').click();await page.locator('#publish-platform').focus();await page.keyboard.press('Escape');assert.equal(await page.locator('#modal-overlay').isVisible(),false);assert.match(await page.locator('html').getAttribute('class'),/is-tab-review/);await page.locator('#fr007-product #page-content').click({position:{x:1,y:1}});await page.keyboard.press('Escape');assert.equal(await page.locator('#review-exit').isVisible(),false);});
  await check('业务流程页签与前端互斥',async()=>{await page.locator('[data-tab=flow]').click();assert.equal(await page.locator('#view-fe').isVisible(),false);assert.equal(await page.locator('#view-flow svg').isVisible(),true);await page.locator('[data-tab=fe]').click();});
  await check('全屏产品可扩展超过1440px',async()=>{await page.setViewportSize({width:1920,height:1080});await page.locator('#review-button').click();assert((await page.locator('#fr007-product').boundingBox()).width>1440);await page.locator('#review-exit').click();});
  await check('宿主批注输入事件不被业务快捷提交拦截',async()=>{await scene('claims');await action('record-filter','已回填').click();await action('backfill','r1').click();const result=await page.evaluate(()=>{const field=document.createElement('input');document.body.append(field);const e=new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true});field.dispatchEvent(e);field.remove();return e.defaultPrevented;});assert.equal(result,false);assert.equal(await page.locator('#form-error').innerText(),'');await action('close-modal').click();});
  await check('同页消息与约稿仍正确关联',async()=>{await scene('messages');await action('notice-detail','notice-q3').click();assert.match(await page.locator('#drawer-body').innerText(),/Q3/);assert.match(await page.locator('#drawer-body').innerText(),/当前档期/);await action('close-drawer').click();await page.screenshot({path:process.env.TEMP+'/fr-wen-007-inline-final.png'});});
  await check('窄高度预览中长选择弹窗不越出产品容器',async()=>{await page.setViewportSize({width:1440,height:760});await scene('gate');const root=await page.locator('#fr007-product').boundingBox(),modal=await page.locator('#modal-overlay .modal').boundingBox();assert(modal.y>=root.y&&modal.y+modal.height<=root.y+root.height+.5);assert.equal(await action('account-next').isVisible(),true);await action('close-modal').click();await action('tab','module').click();await action('detail','w6').first().click();await action('preview','w6').click();assert.equal(await page.locator('#preview-video').count(),1);await action('close-modal').click();});
  assert.deepEqual(errors,[]);console.log(`完成 ${passed} 项同文档兼容与交互验证。`);
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
