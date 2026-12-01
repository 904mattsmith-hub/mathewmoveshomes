const { chromium } = require('playwright');
const fs = require('fs');
const P='/home/user/mathewmoveshomes/25-coquina-ave/';
const img=f=>'data:image/jpeg;base64,'+fs.readFileSync(P+f).toString('base64');
const qr='data:image/svg+xml;base64,'+fs.readFileSync('qr-listing.svg').toString('base64');
const NAVY='#0E2A47', GOLD='#e8b04a';
const base=`*{margin:0;box-sizing:border-box}body{font-family:Montserrat,Helvetica,Arial,sans-serif;color:${NAVY}}`;

const flyer=`<!doctype html><html><head><style>${base}
@page{size:8.5in 11in;margin:0}body{width:8.5in;height:11in;position:relative;overflow:hidden}
.hero{height:4.6in;background:url(${img('exterior-front.jpg')}) center/cover;position:relative}
.band{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(0deg,rgba(14,42,71,.95),rgba(14,42,71,0));color:#fff;padding:.9in .5in .3in}
.tag{display:inline-block;background:${GOLD};color:${NAVY};font-weight:800;letter-spacing:3px;font-size:13pt;padding:4px 12px;border-radius:4px}
h1{font-size:40pt;font-weight:900;margin-top:8px;line-height:1}
.when{font-size:17pt;font-weight:700;margin-top:6px}
.body{padding:.3in .5in 0;display:flex;gap:.35in}
.left{flex:1}
.addr{font-size:20pt;font-weight:800}
.sub{font-size:11.5pt;color:#44607d;margin-top:2px}
.price{font-size:34pt;font-weight:900;margin-top:.12in}
.credit{display:inline-block;border:2px solid ${GOLD};background:#fff6e3;color:#8a5a00;font-weight:800;font-size:13pt;padding:4px 10px;border-radius:5px;margin-top:4px}
ul{margin:.16in 0 0 .2in;font-size:11pt;line-height:1.55}
.ins{margin-top:.12in;font-size:10.5pt;background:#EAF7FE;padding:8px 10px;border-radius:6px}
.right{width:2.35in}
.thumbs img{width:100%;height:1.15in;object-fit:cover;border-radius:6px;margin-bottom:.08in;display:block}
.qrbox{text-align:center;margin-top:.04in}.qrbox img{width:1.55in;height:1.55in}
.qrbox p{font-size:9pt;font-weight:700}
.foot{position:absolute;left:0;right:0;bottom:0;background:${NAVY};color:#fff;padding:.18in .5in;display:flex;align-items:center;gap:.25in;font-size:10pt}
.foot img{width:1.45in;height:.95in;object-fit:cover;border-radius:6px}
.foot b{font-size:12pt}.small{font-size:7.5pt;opacity:.8;margin-top:4px}
</style></head><body>
<div class="hero"><div class="band"><span class="tag">OPEN HOUSE TODAY · PRICE REDUCED</span><h1>Welcome to 25 Coquina Ave</h1><div class="when">Saturday, November 21 · 10 AM – 1 PM</div></div></div>
<div class="body"><div class="left">
<div class="addr">25 Coquina Ave, St. Augustine, FL 32080</div>
<div class="sub">Davis Shores · just over the Bridge of Lions · MLS #2167258</div>
<div class="price">$515,000</div><div class="credit">+ $5,000 seller credit to buyer at closing</div>
<ul><li>4 bedrooms · 2 full baths · 1954 concrete block</li>
<li>Open kitchen: granite, stainless, breakfast bar</li>
<li>Tile throughout · Florida room + home office</li>
<li>Primary suite with double vanity</li>
<li>0.28-acre fully fenced lot</li>
<li>Designer paver driveway · garage · outdoor shower</li>
<li>Minutes to the Plaza, lighthouse &amp; A1A beaches</li></ul>
<div class="ins"><b>Insurance:</b> ask us for the actual homeowners &amp; flood quotes on file. They come in well under the online estimates.</div>
</div><div class="right"><div class="thumbs"><img src="${img('kitchen-living.jpg')}"><img src="${img('living-room.jpg')}"></div>
<div class="qrbox"><img src="${qr}"><p>Scan for all photos &amp; details</p></div></div></div>
<div class="foot"><img src="${img('agents.jpg')}"><div><b>Mathew Smith, Realtor®</b> · 904-334-2295 · 904mattsmith@gmail.com<br><b>Khristi V. Cummings, Realtor®</b> · 704-280-7277<br>United Real Estate Gallery · 1262-1 S McDuff Ave, Jacksonville, FL 32205
<div class="small">Information deemed reliable but not guaranteed. Buyer to verify all details. Equal Housing Opportunity.</div></div></div>
</body></html>`;

const social=(w,h,story)=>`<!doctype html><html><head><style>${base}
body{width:${w}px;height:${h}px;position:relative;overflow:hidden;color:#fff;background:${NAVY}}
.bg{position:absolute;inset:0;background:url(${img('exterior-front.jpg')}) ${story?'38% center':'center'}/cover}
.sh{position:absolute;inset:0;background:linear-gradient(0deg,rgba(14,42,71,.97) 0%,rgba(14,42,71,.88) ${story?52:48}%,rgba(14,42,71,.1) ${story?75:78}%,rgba(14,42,71,.35) 100%)}
.top{position:absolute;top:${story?180:60}px;left:70px;right:70px}
.tag{display:inline-block;background:${GOLD};color:${NAVY};font-weight:900;letter-spacing:5px;font-size:40px;padding:12px 26px;border-radius:8px}
.box{position:absolute;left:70px;right:70px;bottom:${story?230:70}px}
h1{font-size:${story?150:132}px;font-weight:900;line-height:.95}
.when{font-size:${story?62:54}px;font-weight:800;margin-top:22px;color:#ffd78a}
.addr{font-size:${story?50:44}px;font-weight:700;margin-top:30px}
.sub{font-size:${story?34:30}px;opacity:.85;margin-top:6px}
.price{font-size:${story?96:84}px;font-weight:900;margin-top:30px}
.credit{display:inline-block;margin-top:10px;font-size:${story?42:38}px;font-weight:800;border:3px solid ${GOLD};color:#ffd78a;padding:8px 20px;border-radius:8px}
.foot{font-size:${story?28:24}px;opacity:.85;margin-top:${story?40:26}px}
</style></head><body><div class="bg"></div><div class="sh"></div>
<div class="top"><span class="tag">PRICE REDUCED</span></div>
<div class="box"><h1>Open House<br>Today</h1><div class="when">10 AM – 1 PM</div>
<div class="addr">25 Coquina Ave · St. Augustine</div><div class="sub">4 bed · 2 bath · 0.28-acre fenced lot · Davis Shores</div>
<div class="price">$515,000</div><div class="credit">+ $5,000 Seller Credit</div>
<div class="foot">Mathew Smith, Realtor® · 904-334-2295 · United Real Estate Gallery</div></div></body></html>`;

(async()=>{const b=await chromium.launch();
let p=await b.newPage();await p.setContent(flyer);await p.waitForTimeout(300);
await p.pdf({path:'25-Coquina-Open-House-Flyer.pdf',width:'8.5in',height:'11in',printBackground:true});
await p.setViewportSize({width:816,height:1056});await p.screenshot({path:'flyer-preview.png'});
for(const [n,w,h,s] of [['25-Coquina-OH-Today-Feed.jpg',1080,1350,false],['25-Coquina-OH-Today-Story.jpg',1080,1920,true]]){
 p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(social(w,h,s));await p.waitForTimeout(300);await p.screenshot({path:n,type:'jpeg',quality:90});}
await b.close();})();
