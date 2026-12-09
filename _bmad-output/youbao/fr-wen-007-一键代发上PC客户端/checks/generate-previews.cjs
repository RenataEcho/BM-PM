// 本地封面动效预览夹具，不冒充实际业务视频。生成6段5秒WebM，不访问外网。
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const page=await browser.newPage();await page.goto('http://127.0.0.1:19889/fr-wen-007-pc.html');
  const clips=await page.evaluate(async()=>Promise.all(Array.from({length:6},async(_,i)=>{
   const img=new Image();img.src=`fr-wen-007-assets/cover-m0${i+1}.jpg`;await img.decode();
   const canvas=document.createElement('canvas');canvas.width=360;canvas.height=480;const ctx=canvas.getContext('2d');
   const stream=canvas.captureStream(20),rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:360000}),chunks=[];
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   const done=new Promise(resolve=>rec.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.readAsDataURL(new Blob(chunks,{type:'video/webm'}));});
   let start;const draw=t=>{if(start===undefined)start=t;const progress=Math.min(1,(t-start)/5000),scale=Math.max(360/img.width,480/img.height)*(1+.05*progress),w=img.width*scale,h=img.height*scale;ctx.fillStyle='#18212f';ctx.fillRect(0,0,360,480);ctx.drawImage(img,(360-w)/2,(480-h)/2,w,h);ctx.fillStyle='#0f172a99';ctx.fillRect(0,438,360,42);ctx.fillStyle='#fff';ctx.font='13px Microsoft YaHei';ctx.fillText('前5秒预览 · 演示片段',16,463);if(progress<1)requestAnimationFrame(draw);else rec.stop();};
   rec.start();requestAnimationFrame(draw);return done;
  })));
  const repo=path.resolve(__dirname,'../../../..');
  clips.forEach((base64,i)=>{const name=`preview-m0${i+1}.webm`,buffer=Buffer.from(base64,'base64');fs.writeFileSync(path.join(repo,'demo/iteration/fr-wen-007-assets',name),buffer);fs.writeFileSync(path.join(__dirname,'../mockups/fr-wen-007-assets',name),buffer);});
  console.log('已生成6段本地5秒预览夹具并同步mockups。');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
