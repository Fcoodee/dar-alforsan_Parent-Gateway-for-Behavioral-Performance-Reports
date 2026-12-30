/* ===== shims لقالب التقرير (مأخوذ حرفياً من المنصة) ===== */
'use strict';
const S={user:{signatures:{},period:{}}};
const DEMO={year:'1448-1449'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L=c=>'<bdi>'+esc(c)+'</bdi>';
const fmtDate=(loc,o)=>{try{return new Intl.DateTimeFormat(loc,Object.assign({timeZone:'Asia/Riyadh'},o)).format(new Date());}catch(e){return '';}};
const yearG=()=>String(DEMO.year).split('-').map(h=>Math.floor(+h*0.970229+621.574)).join('-');
const yearBoth=(en)=>DEMO.year+(en?'H':'هـ')+' / '+yearG()+(en?'':'م');
const ICON_COL={g:'#8a3b6b',b:'#1d5a8a'};
const langOf=l=>l.lang||(/[\u0600-\u06FF]/.test(l.text)?'ar':'en'); // يعمل حتى مع خادم قديم لا يعيد lang
const isEnDept=d=>/diploma|دبلوما|\|en$/i.test(d||'');
const rd=s=>s?(s.lang==='en'&&!/diploma|دبلوما/i.test(s.department||'')?(s.department||'')+'|EN':s.department):s; // «القسم» لعرض التقرير: عمود اللغة en يجعل تقرير الطالب/ة إنجليزياً حتى خارج الدبلوما
const rn=s=>s?(isEnDept(rd(s))&&s.name_en&&!/[\u0600-\u06FF]/.test(s.name_en)?s.name_en:s.name):'';
const deptColor=d=>/diploma|دبلوما/i.test(d||'')?'#6E289B':/special|خاصة/i.test(d||'')?'#0095C7':'#308DB8'; // ألوان شعارات الأقسام: الدبلوما بنفسجي · التربية الخاصة أزرق سماوي · الأهلي أزرق
const deptLogo=d=>/diploma|دبلوما/i.test(d||'')?'assets/logo_diploma.png':/special|خاصة/i.test(d||'')?'assets/logo_special.png':'';
const T_AR={g1:'شريكنا ولي أمر الطالب/ ',g2:'السلام عليكم ورحمة الله وبركاته،،،',
 p1:'يسعدنا أن نتوجه إليكم بخالص الشكر على تعاونكم الدائم معنا في دعم مسيرة ابننا، ومن خلال مرافقتنا له طوال هذه الفترة وملاحظة أدائه الأكاديمي والسلوكي في مختلف المواقف التعليمية والتربوية، فقد أسعدتنا الكثير من الجوانب الإيجابية ونقاط القوة الرائعة التي يتميز بها. وفي المقابل، رصدنا بعض الجوانب التي نتطلع إلى التعاون معكم لمنحها مزيداً من الرعاية والتوجيه. ونحن في ذلك نراعي دائماً طبيعة مرحلته العمرية وخصائصها النمائية، بهدف تعزيز تميزه ودعم كل فرصة تسهم في نموه وتطوره المستمر.',
 s:'النقاط الإيجابية ونقاط القوة',i:'نقاط تحتاج إلى دعم وتحسين',r:'التوصيات',
 p2:'نؤكد أن التعاون المستمر بين المدرسة والأسرة يمثل ركيزة أساسية في بناء شخصية الطالب ويعد من أهم عوامل نجاحه وتطوره سلوكيًا وأكاديميًا، ونأمل استثمار الوقت في تعزيز الجوانب الإيجابية لدى الطالب وتنمية مهاراته والتركيز على السلوكيات التي تحتاج إلى متابعة وتوجيه. سائلين الله له دوام التوفيق والتميز.',
 ft:'حفظكم الله ورعاكم، وكل عام وأنتم بخير'};
const T_EN={g1:'Dear Parent/Guardian of the student: ',g2:'Assalamu Alaikum wa Rahmatullahi wa Barakatuh,',
 p1:'We are pleased to extend our sincere thanks for your continued cooperation in supporting our student\'s progress. Having accompanied him throughout this period and observed his academic and behavioral performance in a variety of learning and educational situations, we were delighted by many of the positive aspects and wonderful strengths that distinguish him. At the same time, we have noted a few areas in which we look forward to working with you to give him further care and guidance. In doing so, we always take into account the nature of his age group and its developmental characteristics, with the aim of strengthening his excellence and supporting every opportunity that contributes to his continued growth and development.',
 s:'Positive Aspects & Strengths',i:'Areas Needing Support & Improvement',r:'Recommendations',
 p2:'We affirm that continued cooperation between school and family is a cornerstone in building the student\'s character and one of the most important factors in his behavioral and academic success and development. We hope this time will be well used to reinforce his positive qualities, develop his skills and focus on the behaviors that need follow-up and guidance. We ask Allah to grant him continued success and excellence.',
 ft:'May Allah protect you and keep you well. With our best wishes.'};
const T_AR_F=Object.assign({},T_AR,{g1:'شريكنا ولي أمر الطالبة/ ',
 p1:'يسعدنا أن نتوجه إليكم بخالص الشكر على تعاونكم الدائم معنا في دعم مسيرة ابنتنا، ومن خلال مرافقتنا لها طوال هذه الفترة وملاحظة أدائها الأكاديمي والسلوكي في مختلف المواقف التعليمية والتربوية، فقد أسعدتنا الكثير من الجوانب الإيجابية ونقاط القوة الرائعة التي تتميز بها. وفي المقابل، رصدنا بعض الجوانب التي نتطلع إلى التعاون معكم لمنحها مزيداً من الرعاية والتوجيه. ونحن في ذلك نراعي دائماً طبيعة مرحلتها العمرية وخصائصها النمائية، بهدف تعزيز تميزها ودعم كل فرصة تسهم في نموها وتطورها المستمر.',
 p2:'نؤكد أن التعاون المستمر بين المدرسة والأسرة يمثل ركيزة أساسية في بناء شخصية الطالبة ويعد من أهم عوامل نجاحها وتطورها سلوكيًا وأكاديميًا، ونأمل استثمار الوقت في تعزيز الجوانب الإيجابية لدى الطالبة وتنمية مهاراتها والتركيز على السلوكيات التي تحتاج إلى متابعة وتوجيه. سائلين الله لها دوام التوفيق والتميز.'});
const toFem=t=>t.replace(/\bhimself\b/g,'herself').replace(/\bhis\b/g,'her').replace(/\bhim\b/g,'her').replace(/\bHe\b/g,'She').replace(/\bhe\b/g,'she');
const T_EN_F=Object.assign({},T_EN,{p1:toFem(T_EN.p1),p2:toFem(T_EN.p2)});
const PERIOD_DEF={code:'S1P1',semester:'الفصل الدراسي الأول',label:'الفترة الأولى'};
const ISSUE_DEF={S1P1:'2026-11-19',S1P2:'2027-01-07'};
// الهجري للتواريخ الرسمية المعتمدة ثابت (من تقويم وزارة التعليم 1448) فلا يعتمد على دعم المتصفح لتقويم أم القرى
const HIJRI_KNOWN={'2026-11-19':[9,6,1448],'2027-01-07':[29,7,1448]};
const HM_AR=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
const HM_EN=['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Ula','Jumada al-Thani','Rajab','Shaban','Ramadan','Shawwal','Dhu al-Qidah','Dhu al-Hijjah'];
function hijriParts(iso){
 if(HIJRI_KNOWN[iso])return HIJRI_KNOWN[iso];
 try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{timeZone:'UTC',day:'numeric',month:'numeric',year:'numeric'});
  if(!/islamic/.test(f.resolvedOptions().calendar))return null;
  const pr=f.formatToParts(new Date(iso+'T12:00:00Z')),g=t=>+((pr.find(x=>x.type===t)||{}).value);
  const d=g('day'),m=g('month'),y=g('year');return d>=1&&d<=30&&m>=1&&m<=12&&y>1300&&y<1600?[d,m,y]:null;}catch(e){return null;}}
const hijriText=(iso,en)=>{const h=hijriParts(iso);return h?h[0]+' '+(en?HM_EN:HM_AR)[h[1]-1]+' '+h[2]+(en?' AH':' هـ'):'';};
const PERIOD_EN={S1P1:'Behavioral Performance Report - Period 1 - First Semester',S1P2:'Behavioral Performance Report - Period 2 - First Semester',S2P1:'Behavioral Performance Report - Period 1 - Second Semester',S2P2:'Behavioral Performance Report - Period 2 - Second Semester'};
const BR_G={'salamah-b':'m','salamah-g':'f','salihiyah-g':'f'};
const BR_NAME={'salamah-b':['السلامة','Salamah'],'salamah-g':['السلامة','Salamah'],'salihiyah-g':['الصالحية','Salihiyah']};
const TRK_LBL={ahli:['التعليم الأهلي','Private Education'],diploma:['التعليم الدولي','International Education'],special:['التربية الخاصة','Special Education']};
const brSecLine=(b,g,en,dept,stage)=>{const n=BR_NAME[b||'salamah-b']||BR_NAME['salamah-b'],t=TRK_LBL[trackKey(dept)];
 if(b==='salamah-g'&&stage==='kg'&&g==='f'){const k=trackKey(dept);if(k==='ahli')return en?'Salamah - Girls - Kindergarten and Preschool Section':'السلامة - بنات - قسم رياض الأطفال والتمهيدي';if(k==='diploma')return en?'Salamah - Girls - American Diploma Preschool Section':'السلامة - بنات - قسم التمهيدي الدبلوما الأمريكية';} // رياض الأطفال والتمهيدي (السلامة بنات)
 return en?n[1]+' - '+t[1]+' Track - '+(g==='f'?'Girls':'Boys'):n[0]+' - مسار '+t[0]+' - '+(g==='f'?'بنات':'بنين');};
const curPeriod=()=>{const p=Object.assign({},PERIOD_DEF,(S.user&&S.user.period)||{});if(!p.date)p.date=ISSUE_DEF[p.code]||'';return p;};
const fmtIso=(iso,loc,o)=>{try{return new Intl.DateTimeFormat(loc,Object.assign({timeZone:'UTC'},o)).format(new Date(iso+'T12:00:00Z'));}catch(e){return '';}};
function issueDate(en){const p=curPeriod(),o={day:'numeric',month:'long',year:'numeric'};
 if(!p.date){return en?fmtDate('en-GB',o)||'':(fmtDate('ar-SA-u-ca-islamic-umalqura-nu-latn',o)+' الموافق '+fmtDate('ar-SA-u-ca-gregory-nu-latn',o)+'م');}
 const h=hijriText(p.date,en);
 return en?fmtIso(p.date,'en-GB',o)+(h?' · '+h:''):(h?h+' الموافق ':'')+fmtIso(p.date,'ar-SA-u-ca-gregory-nu-latn',o)+'م';}
const HSTAGE={primary:'الابتدائية',middle:'المتوسطة',secondary:'الثانوية'},HSTAGE_K={primary:'الابتدائي',middle:'المتوسط',secondary:'الثانوي'};
function hijriNow(){ // اليوم الهجري الآن بتوقيت الرياض (أرقام فقط من تقويم أم القرى؛ الأسماء من الكود لا من المتصفح)
 try{const f=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn',{timeZone:'Asia/Riyadh',day:'numeric',month:'numeric',year:'numeric'});
  if(!/islamic/.test(f.resolvedOptions().calendar))return null;
  const pr=f.formatToParts(new Date()),g=t=>+((pr.find(x=>x.type===t)||{}).value);const d=g('day'),m=g('month'),y=g('year');
  return d>=1&&d<=30&&m>=1&&m<=12&&y>1300&&y<1600?[d,m,y]:null;}catch(e){return null;}}
/* سطر الاعتماد: تاريخ آخر اعتماد، ومن النسخة الثانية «نسخة محدَّثة». تأتي القيمتان من الخادم عبر S.user.approval = {at, rev} */
function approvalLine(en){
 const a=S.user&&S.user.approval;if(!a||!a.at)return '';const d=new Date(a.at);if(isNaN(d))return '';
 let iso='';try{iso=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh'}).format(d);}catch(e){}
 const hs=iso?hijriText(iso,en):'';let g='';try{g=new Intl.DateTimeFormat(en?'en-GB':'ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',year:'numeric'}).format(d);}catch(e){}
 const rev=+a.rev||1;
 return en?'Approved: '+(hs?hs+' · ':'')+g+(rev>1?' · Version '+rev+' (updated)':''):'اعتُمد في: '+(hs?hs+' الموافق ':'')+g+'م'+(rev>1?' · النسخة '+rev+' (محدَّثة)':'');}
function printStamp(en){ // تاريخ ووقت الطباعة: اليوم + هجري + ميلادي + الوقت (يُحسب لحظة الطباعة/التصدير)
 const o={weekday:'long',day:'numeric',month:'long',year:'numeric'};
 const h=hijriNow(),hs=h?h[0]+' '+(en?HM_EN:HM_AR)[h[1]-1]+' '+h[2]+(en?' AH':' هـ'):'';
 if(en){const dt=fmtDate('en-GB',o)||'',tm=fmtDate('en-GB',{hour:'numeric',minute:'2-digit',hour12:true})||'';return 'Printed: '+dt+(hs?' · '+hs:'')+(tm?' · '+tm:'');}
 const dy=fmtDate('ar-SA-u-ca-gregory-nu-latn',{weekday:'long'})||'',g=fmtDate('ar-SA-u-ca-gregory-nu-latn',{day:'numeric',month:'long',year:'numeric'})||'',tm=fmtDate('ar-SA-u-nu-latn',{hour:'numeric',minute:'2-digit',hour12:true})||'';
 return 'تاريخ الطباعة: '+dy+(hs?' '+hs:'')+(g?' الموافق '+g+'م':'')+(tm?' · '+tm:'');}
const TRK_SHORT={ahli:'الأهلي',diploma:'الدبلوما',special:'التربية الخاصة'},STG_LBL={kg:'رياض الأطفال',primary:'الابتدائي',middle:'المتوسط',secondary:'الثانوي'};
const BR_LBL={'salamah-b':'السلامة بنين','salamah-g':'السلامة بنات','salihiyah-g':'الصالحية بنات'},PRINC_KEY={'salihiyah-g':'مديرة فرع الصالحية','salamah-g':'مديرة فرع السلامة بنات'};
const noDepS=x=>!!x&&x.branch==='salihiyah-g';/* فرع بلا وكيلة: تعتمد مديرة المدرسة (الدبلوما بنين: موجه القسم يعتمد بدور الوكيل) */
const trackKey=d=>/diploma|دبلوما/i.test(d||'')?'diploma':/special|خاصة/i.test(d||'')?'special':'ahli';
function signKey(branch,dept,stage,role){const tk=trackKey(dept),tr=TRK_SHORT[tk];
 if(!branch||branch==='salamah-b')return (tk==='ahli'?'الأهلي - '+(STG_LBL[stage]||'الابتدائي'):tr)+' - '+role;
 if(branch==='salamah-g'&&(tk==='special'||tk==='diploma'))return BR_LBL[branch]+' - '+tr+' - '+(role==='الموجه'?'الموجهة':'الوكيلة'); // موحّد للمسار كله
 if(branch==='salamah-g'&&tk==='ahli'&&(stage==='middle'||stage==='secondary'))return BR_LBL[branch]+' - '+tr+' - المتوسط والثانوي - '+(role==='الموجه'?'الموجهة':'الوكيلة'); // موحّد للمتوسط والثانوي
 return BR_LBL[branch]+' - '+tr+' - '+(STG_LBL[stage]||'')+' - '+(role==='الموجه'?'الموجهة':'الوكيلة');}
function signHtml(dept,stage,en,gender,branch,status){
 const sg=(S.user&&S.user.signatures)||{},f=gender==='f',tk=trackKey(dept),ap=status==='APPROVED'||status==='PUBLISHED';
 const cn=sg[signKey(branch,dept,stage,'الموجه')]||'',dn=sg[signKey(branch,dept,stage,'الوكيل')]||'';
 const pk=PRINC_KEY[branch]||'مدير المدرسة',pn=en?(sg[pk+' (EN)']||''):(sg[pk]||'');
 const sw=stage==='kg'?'رياض الأطفال':branch==='salamah-g'&&tk==='ahli'&&(stage==='middle'||stage==='secondary')?'المرحلة المتوسطة والثانوية':'المرحلة '+(HSTAGE[stage]||'الابتدائية');
 const lab=en?['Student Counselor',tk==='diploma'?'Deputy Head (Diploma Section)':'Deputy Head',f?"Principal of Girls' Schools":'Boys Schools Principal']
  :[f?'الموجهة الطلابية':'الموجه الطلابي',(f?'وكيلة ':'وكيل ')+(tk==='diploma'?'قسم الدبلوما':tk==='special'?'قسم التربية الخاصة':sw),f?'مديرة مدارس البنات':'مدير مدارس البنين'];
 const PNGOK=v=>/^data:image\/png;base64,/.test(v||''),gk='ختم السلامة بنات الأهلي (توقيع)', // ختم قسم البنات (السلامة) واحد لكل الأقسام والمسارات والمراحل
  bk='ختم السلامة بنين (توقيع)',bsrc=branch==='salamah-g'?sg[gk]:((!branch||branch==='salamah-b')&&tk!=='diploma'?(tk==='special'&&PNGOK(sg['ختم التربية الخاصة بنين (توقيع)'])?sg['ختم التربية الخاصة بنين (توقيع)']:sg[bk]):''), // التربية الخاصة بنين: ختمها الخاص إن وُجد وإلا ختم السلامة بنين // ختم السلامة بنين لكل المراحل والصفوف (الدبلوما بنين لها ختمها الخاص)
  gst=ap&&PNGOK(bsrc)?'<img class="stamp3'+(branch==='salamah-g'?'':' up')+'" src="'+bsrc+'" alt="">':'';
 return '<div class="sg">'+[[lab[0],cn,sg[signKey(branch,dept,stage,'الموجه')+' (توقيع)']],[lab[1],dn,sg[signKey(branch,dept,stage,'الوكيل')+' (توقيع)']],[lab[2],pn,sg[pk+' (توقيع)']]].filter((x,i)=>!(i===1&&(branch==='salihiyah-g'||(tk==='diploma'&&(!branch||branch==='salamah-b'))))).map(x=>'<div class="sc"><b>'+esc(x[0])+(en?'':' :')+'</b><span class="sn">'+(x[1]?esc(x[1]):'&nbsp;')+'</span><i class="sl'+(ap&&x[2]&&/^data:image\/png;base64,/.test(x[2])?' hs':'')+'">'+(ap&&x[2]&&/^data:image\/png;base64,/.test(x[2])?'<img class="sigimg" src="'+x[2]+'" alt="">':'')+'</i>'+'</div>').map((h,i,arr)=>i===arr.length-1&&gst?h.replace(/<\/div>$/,gst+'</div>'):h).join('')+(ap&&tk==='diploma'&&(!branch||branch==='salamah-b')&&/^data:image\/png;base64,/.test(sg['ختم الدبلوما بنين (توقيع)']||'')?'<img class="stamp" src="'+sg['ختم الدبلوما بنين (توقيع)']+'" alt="">':'')+(branch==='salihiyah-g'&&(status==='APPROVED'||status==='PUBLISHED')?'<img class="stamp" src="assets/stamp_salihiyah.png" alt="">':'')+'</div>';}
function sheetHtml(name,items,cls,dept,stage,gender,branch,status){
 const en=isEnDept(dept),fem=gender==='f',T=en?(fem?T_EN_F:T_EN):(fem?T_AR_F:T_AR),lg=deptLogo(dept),sep=en?'border-right':'border-left';
 const g=c=>items.filter(i=>i.category===c).map(i=>i.text);
 const a=g('strength'),b=g('improve'),r=g('recommend'),n=Math.max(a.length,b.length,1);
 let rows='';for(let i=0;i<n;i++)rows+='<div class="gr"><div class="td">'+esc(a[i]||'')+'</div><div class="td">'+esc(b[i]||'')+'</div></div>';
 return '<div class="sheet'+(en?' en':'')+'" dir="'+(en?'ltr':'rtl')+'"><img class="bg" src="assets/'+(branch==='salihiyah-g'?'bg_salihiyah':'bg')+'.png" alt="">'+(lg?'<img class="dlogo" src="'+lg+'" alt="">':'')+'<div class="wmbox" aria-hidden="true"><img src="assets/wm.png" alt=""></div><div class="body">'+
 '<h2>'+esc(en?(PERIOD_EN[curPeriod().code]||'Behavioral Performance Report'):'تقرير الأداء السلوكي - '+curPeriod().label+' - '+curPeriod().semester)+' <span class="nb">'+esc(yearBoth(en))+'</span>'+'<span class="dt" style="color:'+ICON_COL[BR_G[branch||'salamah-b']==='f'?'g':'b']+'">'+esc(brSecLine(branch,BR_G[branch||'salamah-b']||'m',en,dept,stage))+'</span></h2>'+
 '<div><div class="g1">'+esc(T.g1)+'<span class="nm" style="color:'+deptColor(dept)+'">'+esc(name)+'</span>'+(cls?' <span class="gcl" style="color:'+deptColor(dept)+'">( '+L(cls)+' )</span>':'')+'</div><div class="g2">'+esc(T.g2)+'</div></div>'+
 '<p>'+esc(T.p1)+'</p>'+
 '<div class="box"><div class="gr"><div class="th" style="background:#dcecdc;color:#1d4a2c;'+sep+':1px solid #9fb0bd">'+esc(T.s)+'</div><div class="th" style="background:#fbecc8;color:#5c4306">'+esc(T.i)+'</div></div>'+rows+'</div>'+
 '<div class="box"><div class="th" style="background:#d6e6f4;color:#123a5c">'+esc(T.r)+'</div>'+(r.length?r:['']).map(x=>'<div class="tr1">'+esc(x)+'</div>').join('')+'</div>'+
 '<p>'+esc(T.p2)+'</p>'+
 '<div class="ft">'+esc(T.ft)+'</div>'+signHtml(dept,stage,en,BR_G[branch||'salamah-b']||'m',branch,status)+'<div class="ps">'+((status==='APPROVED'||status==='PUBLISHED')&&approvalLine(en)?'<b class="apl">'+esc(approvalLine(en))+'</b><br>':'')+esc(printStamp(en))+'</div></div></div>';
}
const Exp=(()=>{
 const W=794,H=1123,SC=2;let css=null;const imgs={};
 const cssText=()=>{if(css!==null)return css;let t='';for(const ss of document.styleSheets){try{for(const r of ss.cssRules){if(r.type===1)t+=r.cssText+'\n';}}catch(e){}}return css=t;};
 async function dataUrl(path){if(imgs[path])return imgs[path];const u=(window.__ASSETS&&window.__ASSETS[path])||path;const b=await(await fetch(u)).blob();
  return imgs[path]=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b);});}
 async function inline(html){const ps=[...new Set([...html.matchAll(/src="(assets\/[^"]+)"/g)].map(m=>m[1]))];for(const p of ps)html=html.split('src="'+p+'"').join('src="'+await dataUrl(p)+'"');return html;}
 let fontCss=null;
 /* خط تجوال مضمّناً (base64): الصورة SVG لا تحمّل خطوطاً خارجية فكان يُستبدل بخط النظام */
 async function fonts(){if(fontCss!==null)return fontCss;let t='';for(const w of [400,500,700,800]){try{t+="@font-face{font-family:'Tajawal';font-weight:"+w+";src:url("+await dataUrl('assets/fonts/Tajawal-'+w+'.ttf')+") format('truetype')}\n";}catch(e){}}return fontCss=t;}
 async function toJpeg(html,type){
  type=type||'image/jpeg';
  const tmp=document.createElement('div');tmp.innerHTML=await inline(html);
  const xml=new XMLSerializer().serializeToString(tmp.firstElementChild);
  /* بلا viewBox: سفاري/آيفون يرسم foreignObject بحجمه الأصلي ويتجاهل تكبير viewBox فيخرج التقرير مصغّراً؛ لذا يُكبَّر المحتوى بـ transform:scale داخل SVG بحجم البكسل النهائي */
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*SC+'" height="'+H*SC+'"><foreignObject x="0" y="0" width="'+W*SC+'" height="'+H*SC+'"><div xmlns="http://www.w3.org/1999/xhtml" style="width:'+W+'px;height:'+H+'px;transform:scale('+SC+');transform-origin:0 0"><style><![CDATA['+await fonts()+cssText()+']]></style>'+xml+'</div></foreignObject></svg>';
  const im=new Image();await new Promise((res,rej)=>{im.onload=res;im.onerror=()=>rej(new Error('تعذر رسم التقرير في هذا المتصفح.'));im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);});
  try{await im.decode();}catch(e){}
  const cv=document.createElement('canvas');cv.width=W*SC;cv.height=H*SC;const cx=cv.getContext('2d');
  const paint=()=>{cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);};
  /* سفاري قد يرسم أول مرة بلا الصور المضمّنة (خلل معروف في WebKit)؛ نرسم مرتين بينهما مهلة قصيرة */
  paint();await new Promise(r=>setTimeout(r,350));paint();
  const blob=await new Promise((res,rej)=>{try{cv.toBlob(b=>b?res(b):rej(new Error('تعذر إنشاء الصورة.')),type,0.92);}catch(e){rej(new Error('هذا المتصفح لا يسمح بالتصدير؛ استخدم Chrome أو Edge.'));}});
  return{bytes:new Uint8Array(await blob.arrayBuffer()),w:cv.width,h:cv.height,blob};}
 function pdf(j){
  const enc=new TextEncoder(),parts=[],offs=[];let off=0;
  const push=b=>{const u=typeof b==='string'?enc.encode(b):b;parts.push(u);off+=u.length;};
  push(new Uint8Array([37,80,68,70,45,49,46,52,10,37,226,227,207,211,10]));
  const obj=(n,body)=>{offs[n]=off;push(n+' 0 obj\n');push(body);push('\nendobj\n');};
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
  obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>');
  offs[4]=off;push('4 0 obj\n<</Type/XObject/Subtype/Image/Width '+j.w+'/Height '+j.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+j.bytes.length+'>>\nstream\n');push(j.bytes);push('\nendstream\nendobj\n');
  const c='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';obj(5,'<</Length '+c.length+'>>\nstream\n'+c+'\nendstream');
  const xr=off;push('xref\n0 6\n0000000000 65535 f \n');for(let n=1;n<=5;n++)push(String(offs[n]).padStart(10,'0')+' 00000 n \n');
  push('trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF\n');
  const out=new Uint8Array(off);let q=0;parts.forEach(u=>{out.set(u,q);q+=u.length;});return out;}
 return{toJpeg,pdf};
})();
