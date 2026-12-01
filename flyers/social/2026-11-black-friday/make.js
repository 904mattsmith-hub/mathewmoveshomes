const { chromium } = require('playwright');
const fs = require('fs');
const P='/home/user/mathewmoveshomes/25-coquina-ave/';
const img=f=>'data:image/jpeg;base64,'+fs.readFileSync(P+f).toString('base64');
const GOLD='#e8b04a';
const page=(w,h,story,kicker,head)=>`<!doctype html><html><head><style>
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;position:relative;overflow:hidden;background:#0a0a0a;color:#fff;font-family:Montserrat,Helvetica,Arial,sans-serif}
.photo{position:absolute;left:0;right:0;top:0;height:${story?900:640}px;background:url(${img('exterior-front.jpg')}) center/cover}
.fade{position:absolute;left:0;right:0;top:${story?420:260}px;height:${story?480:380}px;background:linear-gradient(180deg,rgba(10,10,10,0),#0a0a0a)}
.ribbon{position:absolute;top:${story?170:50}px;left:60px;background:#0a0a0a;border:3px solid ${GOLD};color:${GOLD};font-weight:900;letter-spacing:6px;font-size:34px;padding:12px 24px}
.box{position:absolute;left:70px;right:70px;bottom:${story?330:170}px}
.k{color:${GOLD};font-weight:800;letter-spacing:8px;font-size:${story?40:34}px}
h1{font-size:${story?140:104}px;font-weight:900;line-height:.92;margin-top:10px;letter-spacing:-2px}
h1 span{color:${GOLD}}
.deal{display:flex;gap:26px;align-items:flex-end;margin-top:${story?40:28}px;flex-wrap:wrap}
.was{font-size:${story?46:40}px;color:#999;text-decoration:line-through;font-weight:700}
.now{font-size:${story?110:96}px;font-weight:900;line-height:1}
.credit{display:inline-block;margin-top:18px;background:${GOLD};color:#0a0a0a;font-weight:900;font-size:${story?44:38}px;padding:10px 22px;border-radius:6px}
.feat{font-size:${story?36:31}px;margin-top:${story?34:24}px;color:#ddd;line-height:1.35}
.foot{position:absolute;left:70px;right:70px;bottom:${story?200:50}px;font-size:${story?28:24}px;color:#bbb;border-top:1px solid #333;padding-top:16px}
</style></head><body><div class="photo"></div><div class="fade"></div>
<div class="ribbon">${kicker}</div>
<div class="box"><div class="k">25 COQUINA AVE · DAVIS SHORES</div>
<h1>${head}</h1>
<div class="deal"><div class="was">$539,000</div><div class="now">$515,000</div></div>
<div class="credit">+ $5,000 SELLER CREDIT</div>
<div class="feat">4 bed · 2 bath block home · 0.28-acre fenced lot<br>Minutes to downtown St. Augustine &amp; the beach</div></div>
<div class="foot">Mathew Smith, Realtor® · 904-334-2295<br>Khristi V. Cummings, Realtor® · 704-280-7277<br>United Real Estate Gallery · MLS #2167258</div>
</body></html>`;
(async()=>{const b=await chromium.launch();
for(const [n,w,h,s,k,hd] of [
 ['BF-Feed.jpg',1080,1350,false,'BLACK FRIDAY','The Best <span>Black Friday</span> Buy in St. Augustine'],
 ['BF-Story.jpg',1080,1920,true,'BLACK FRIDAY','The Best <span>Black Friday</span> Buy in St. Augustine'],
 ['CM-Feed.jpg',1080,1350,false,'CYBER MONDAY','Skip the Cart. <span>Buy the House.</span>']]){
 const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(page(w,h,s,k,hd));await p.waitForTimeout(300);
 await p.screenshot({path:'25-Coquina-'+n,type:'jpeg',quality:90});}
await b.close();})();
