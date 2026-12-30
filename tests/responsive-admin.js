/* اختبار مواءمة لوحة إحصائيات الإدارة مع الأجهزة والأنظمة: جوالات iOS/أندرويد، لوحيات، ويندوز، ماك، بشاشات وكثافات مختلفة.
   الوضع التجريبي ببيانات وهمية فقط (لا خادم ولا بيانات حقيقية). التشغيل: NODE_PATH=<مسار playwright> node tests/responsive-admin.js  (SHOTS=1 لحفظ لقطات في مجلد temp).
   يفحص: لا تمرير أفقي، النافذة داخل الشاشة، الأزرار ظاهرة وبارتفاع ≥40px، لا قصّ للنصوص، ووضع الجدول/البطاقات الصحيح. */
const {chromium,devices}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const os=require('os'),cp=require('child_process');const root=fs.mkdtempSync(path.join(os.tmpdir(),'gw-resp-'));cp.execSync('cp -r "'+path.join(__dirname,'..')+'/." "'+root+'" && rm -rf "'+root+'/.git" "'+root+'/tests"');fs.writeFileSync(path.join(root,'config.js'),"window.GW_URL='';");  /* وضع تجريبي ببيانات وهمية */const mt={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.ttf':'font/ttf'};
const D=n=>({name:n,opt:devices[n]});
const custom=(name,w,h,dsf,mobile,ua)=>({name,opt:{viewport:{width:w,height:h},deviceScaleFactor:dsf,isMobile:mobile,hasTouch:mobile,userAgent:ua||undefined}});
const WIN='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',MAC='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17 Safari/605.1.15';
const list=[D('iPhone SE'),D('iPhone 13'),D('iPhone 13 Pro Max'),D('iPhone 15 Pro Max'),D('Pixel 5'),D('Pixel 7'),D('Galaxy S8'),D('Galaxy S9+'),D('Galaxy A55'),D('Galaxy Tab S4'),D('iPad Mini'),D('iPad (gen 7)'),D('iPad Pro 11'),D('iPad Pro 11 landscape'),D('Galaxy Tab S4 landscape'),
 custom('Android 320 narrow',320,640,2,true),custom('Android 360x640',360,640,3,true),custom('Android foldable 280',280,653,3,true),custom('Windows 1366x768',1366,768,1,false,WIN),custom('Windows 1920x1080',1920,1080,1,false,WIN),custom('Windows 1280x720 125%',1024,576,1.25,false,WIN),custom('Mac 1440x900',1440,900,2,false,MAC),custom('Mac 1728x1117',1728,1117,2,false,MAC),custom('Mac small 1280x800',1280,800,2,false,MAC),custom('Desktop 2560x1440',2560,1440,1,false,WIN),custom('Desktop narrow window 700',700,800,1,false,WIN)];
const Z=process.env.ZOOM?+process.env.ZOOM:1;
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0,async()=>{
const url='http://localhost:'+srv.address().port+'/';const b=await chromium.launch();let bad=0;
for(const {name,opt} of list){const ctx=await b.newContext(opt);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
try{await p.goto(url);await p.waitForSelector('#cls option:nth-child(2)',{state:'attached'});await p.waitForTimeout(300);
if(Z!==1)await p.addStyleTag({content:'html{zoom:'+Z+'}'});
await p.locator('.scopeic').scrollIntoViewIfNeeded();const lg=await p.locator('.scopeic').boundingBox();await p.mouse.move(lg.x+lg.width/2,lg.y+lg.height/2);await p.mouse.down();await p.waitForTimeout(1700);await p.mouse.up();
await p.waitForSelector('.pinov',{timeout:3000});const tap=opt.hasTouch?(s=>p.tap(s)):(s=>p.click(s));
for(const d of '202700')await tap('.pinov [data-k="'+d+'"]');await tap('.pinov .pkc');await p.waitForSelector('.admd[open]',{timeout:5000});await p.waitForTimeout(250);
const m=await p.evaluate(()=>{const d=document.querySelector('.admd'),r=d.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,probs=[];
 if(r.left<-1||r.right>vw+1)probs.push('dlg-x');if(r.top<-1||r.bottom>vh+1)probs.push('dlg-y');
 if(document.documentElement.scrollWidth>vw+1)probs.push('page-x');
 const vis=document.querySelector('.admd .tw').offsetParent!==null,cds=document.querySelector('.admd .cds').offsetParent!==null;if(vis===cds)probs.push('layout-both-or-none');
 d.querySelectorAll('.t,.cd,.ah .sc,.ah h2,.af button,th,td').forEach(e=>{if(e.offsetParent===null)return;const x=e.getBoundingClientRect();if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='visible'&&x.width>0)probs.push('clip:'+e.className+e.tagName)});
 const bt=[...d.querySelectorAll('.af button')];bt.forEach(x=>{const q=x.getBoundingClientRect();if(q.right>vw+1||q.left<-1||q.bottom>vh+1||q.top<0)probs.push('btn-out');if(q.height<40)probs.push('btn-small')});
 const tb=d.querySelector('.tw');if(vis&&tb.scrollWidth>tb.clientWidth+1)probs.push('table-scroll');
 return {vw,vh,mode:vis?'table':'cards',probs:[...new Set(probs)]}});
console.log((m.probs.length?'⚠ ':'✓ ')+name.padEnd(26),m.vw+'x'+m.vh,m.mode,m.probs.join(','));if(m.probs.length)bad++;
if(process.env.SHOTS)await p.screenshot({path:path.join(os.tmpdir(),'gw_mx_'+name.replace(/[ ()]/g,'_')+'.png')});
}catch(e){bad++;console.log('✗ '+name,e.message.split('\n')[0])}
if(errs.length){bad++;console.log('ERR',name,errs.join('|'))}await ctx.close();}
console.log('devices with problems:',bad);process.exitCode=bad?1:0;await b.close();srv.close();});
