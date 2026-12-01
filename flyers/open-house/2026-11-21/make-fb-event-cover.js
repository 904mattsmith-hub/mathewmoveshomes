const { chromium } = require('playwright');
const fs = require('fs');
const P = '/home/user/mathewmoveshomes/25-coquina-ave/';
const b = f => 'data:image/jpeg;base64,' + fs.readFileSync(P + f).toString('base64');
const html = `<!doctype html><html><head><style>
*{margin:0;box-sizing:border-box}
body{width:1920px;height:1005px;font-family:Montserrat,Helvetica,Arial,sans-serif;position:relative;overflow:hidden;background:#0b2a3c}
.bg{position:absolute;inset:0;background:url(${b('exterior-front.jpg')}) center/cover}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,28,42,.92) 0%,rgba(6,28,42,.80) 42%,rgba(6,28,42,.15) 72%,rgba(6,28,42,0) 100%)}
.box{position:absolute;left:110px;top:120px;width:900px;color:#fff}
.tag{display:inline-block;background:#e8b04a;color:#0b2a3c;font-weight:800;font-size:34px;letter-spacing:4px;padding:12px 26px;border-radius:6px}
h1{font-size:118px;line-height:1;font-weight:900;margin:34px 0 18px;letter-spacing:-1px}
.when{font-size:56px;font-weight:700;color:#EAF7FE}
.addr{font-size:44px;margin-top:30px;font-weight:600}
.sub{font-size:32px;margin-top:8px;opacity:.85}
.price{margin-top:44px;font-size:64px;font-weight:900}
.credit{display:inline-block;margin-top:14px;font-size:36px;font-weight:800;background:rgba(232,176,74,.18);border:3px solid #e8b04a;color:#ffd78a;padding:10px 22px;border-radius:8px}
.foot{position:absolute;left:110px;bottom:46px;color:#fff;font-size:26px;opacity:.9}
</style></head><body><div class="bg"></div><div class="shade"></div>
<div class="box"><span class="tag">PRICE REDUCED</span>
<h1>Open House</h1>
<div class="when">Saturday, Nov 21 · 10 AM – 1 PM</div>
<div class="addr">25 Coquina Ave, St. Augustine</div>
<div class="sub">4 bed · 2 bath · 0.28-acre fenced lot · Davis Shores</div>
<div class="price">$515,000</div>
<div class="credit">+ $5,000 Seller Credit</div></div>
<div class="foot">Mathew Smith, Realtor® · 904-334-2295 · United Real Estate Gallery · MLS 2167258</div>
</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1005}});
await p.setContent(html);await p.waitForTimeout(300);await p.screenshot({path:'25-Coquina-Open-House-FB-Event-Cover.jpg',type:'jpeg',quality:90});await br.close();})();
