/* AvtoyulResurs.uz — «Muhandislik vositalari» (#tools): 8 ta deterministik kalkulyator.
   Hech qanday tashqi API yo‘q. Barcha namunaviy qiymatlar «namunaviy/ta’limiy» deb belgilangan:
   loyiha hisobi uchun amaldagi me’yor va loyiha topshirig‘idan foydalaning. */
(function(root){
"use strict";
const r=(x,d)=>{const m=Math.pow(10,d==null?2:d);return Math.round((x+Number.EPSILON)*m)/m};
const C={
 /* 1. Asfaltbeton */
 asphalt(v){const S=v.L*v.B,V=S*v.h/100,M=V*v.rho,Mr=M*(1+v.res/100);
  return{S:r(S),V:r(V),M:r(M),Mres:r(Mr),extra:r(Mr-M)}},
 /* 2. Yer ishlari (to‘kma / transheya ko‘ndalang kesimi bo‘yicha) */
 earth(v){const A=(v.b+v.m*v.H)*v.H,Vin=A*v.L,Vloose=Vin*v.kr,trips=Math.ceil(Vloose/v.cap-1e-9);
  return{A:r(A),V:r(Vin),Vloose:r(Vloose),trips}},
 /* 3. Bitum sarfi */
 bitumen(v){const S=v.L*v.B,V=S*v.h/100,M=V*v.rho,Mb=M*v.p/100,tack=S*v.q;
  return{S:r(S),M:r(M),Mb:r(Mb),tack:r(tack,1),tackT:r(tack/1000,3),total:r(Mb+tack/1000,3)}},
 /* 4. Yo‘l nishabligi */
 slope(v){const i=v.dh/v.L,pct=i*100,pm=i*1000,ang=Math.atan(i)*180/Math.PI,
  dhFromI=v.i2/100*v.L2,ratio=v.dh!==0?v.L/v.dh:Infinity;
  return{pct:r(pct,3),pm:r(pm,2),ang:r(ang,3),ratio:isFinite(ratio)?r(ratio,1):0,dhFromI:r(dhFromI,3)}},
 /* 5. Texnika soni */
 machines(v){const cap=v.P*v.shifts*v.days,n=Math.ceil(v.V/cap-1e-9),days=v.V/(v.P*v.shifts*v.n);
  return{cap:r(cap),n,days:r(days,1)}},
 /* 6. Transport oqimi */
 traffic(v){const peak=v.aadt*v.K,dir=peak*v.D,perLane=dir/v.lanes,vc=perLane/v.cap,
  fut=v.aadt*Math.pow(1+v.g/100,v.years);
  return{peak:r(peak,0),dir:r(dir,0),perLane:r(perLane,0),vc:r(vc,3),fut:r(fut,0)}},
 /* 7. Material hajmi (zichlanishga qarab) */
 material(v){const S=v.L*v.B,Vc=S*v.h/100,Vl=Vc*v.ky,M=Vc*v.rho;
  return{S:r(S),Vc:r(Vc),Vl:r(Vl),M:r(M)}},
 /* 8. Yoqilg‘i */
 fuel(v){const l1=v.rate*v.hours*v.n,l2=v.per100*v.km/100*v.trips*v.n2,tot=l1+l2,cost=tot*v.price;
  return{l1:r(l1),l2:r(l2),tot:r(tot),cost:r(cost,0)}}
};
const D=[ /* k: kalit, u: birlik, d: boshlang‘ich, min, max, step */
{id:"asphalt",ti:"Asfaltbeton hajmi va massasi",f:"S = L·B;  V = S·h/100;  M = V·ρ;  M_zaxira = M·(1 + z/100)",
 src:"Geometrik hisob (ta’limiy). ρ — loyihadagi qiymat; 2,4 t/m³ — namunaviy/ta’limiy.",
 in:[["L","Uzunligi","m",1000,.001,1e7],["B","Kengligi","m",7.5,.001,200],["h","Qatlam qalinligi","sm",5,.01,100],["rho","Zichligi ρ","t/m³",2.4,.5,4],["res","Zaxira (yo‘qotish)","%",5,0,50]],
 out:[["S","Maydon","m²"],["V","Hajm","m³"],["M","Massa","t"],["Mres","Zaxira bilan massa","t"],["extra","shundan zaxira","t"]],fn:"asphalt"},
{id:"earth",ti:"Yer ishlari hajmi (to‘kma/transheya)",f:"A = (b + m·H)·H;  V = A·L;  V_bo‘sh = V·Kr;  reyslar = V_bo‘sh / q",
 src:"Trapetsiya kesimi bo‘yicha geometrik hisob (ta’limiy). Kr (bo‘shashish/zichlanish koeffitsiyenti) va q — loyihadan oling; boshlang‘ich qiymatlar namunaviy/ta’limiy.",
 in:[["b","Pastki/yuqori kenglik b","m",12,.1,200],["H","Balandlik (chuqurlik) H","m",2,.01,50],["m","Nishab koeffitsiyenti m (1:m)","—",1.5,0,10],["L","Uzunligi","m",500,.1,1e7],["kr","Koeffitsiyent Kr","—",1.1,.5,2],["cap","Samosval sig‘imi q","m³",15,.5,100]],
 out:[["A","Ko‘ndalang kesim yuzi","m²"],["V","Tabiiy hajm","m³"],["Vloose","Tashiladigan hajm (Kr bilan)","m³"],["trips","Reyslar soni","dona"]],fn:"earth"},
{id:"bitumen",ti:"Bitum sarfi",f:"M = L·B·h/100·ρ;  M_bitum = M·p/100;  yopishtiruvchi qatlam = L·B·q",
 src:"p (bitum miqdori, massa %) — retsept/laboratoriya natijasidan; q (kg/m²) — loyihadan. 5,5 % va 0,3 kg/m² — namunaviy/ta’limiy.",
 in:[["L","Uzunligi","m",1000,.001,1e7],["B","Kengligi","m",7.5,.001,200],["h","Qatlam qalinligi","sm",5,.01,100],["rho","Zichligi ρ","t/m³",2.4,.5,4],["p","Bitum miqdori p (aralashma massasidan)","%",5.5,0,15],["q","Yopishtiruvchi qatlam sarfi q","kg/m²",.3,0,5]],
 out:[["S","Maydon","m²"],["M","Aralashma massasi","t"],["Mb","Aralashmadagi bitum","t"],["tack","Yopishtiruvchi qatlam bitumi","kg"],["tackT","shu tonnada","t"],["total","Jami bitum","t"]],fn:"bitumen"},
{id:"slope",ti:"Yo‘l nishabligi",f:"i = Δh / L;  % = i·100;  ‰ = i·1000;  burchak = arctg(i)",
 src:"Geometrik ta’rif. Ruxsat etilgan nishablik — loyiha toifasi bo‘yicha amaldagi me’yordan olinadi (bu yerda tekshirilmaydi).",
 in:[["dh","Balandliklar farqi Δh","m",3,-1e5,1e5],["L","Gorizontal masofa L","m",100,.001,1e7],["i2","Teskari: berilgan nishablik","%",2,-100,100],["L2","Teskari: masofa","m",250,.001,1e7]],
 out:[["pct","Nishablik","%"],["pm","Nishablik","‰"],["ang","Burchak","°"],["ratio","1 : n  (n =)","—"],["dhFromI","Teskari: Δh","m"]],fn:"slope"},
{id:"machines",ti:"Yo‘l texnikalari soni",f:"Sig‘im = P·smena·kun;  n = ⌈V / (P·smena·kun)⌉;  muddat = V / (P·smena·n)",
 src:"P (unumdorlik) — texnika pasporti yoki loyiha me’yorlari bo‘yicha. 400 m³/smena — namunaviy/ta’limiy.",
 in:[["V","Ish hajmi","m³",50000,.001,1e9],["P","Bitta texnika unumdorligi P","m³/smena",400,.001,1e6],["shifts","Kuniga smena","dona",2,1,3],["days","Berilgan muddat","kun",30,1,3650],["n","Teskari: texnika soni","dona",4,1,1000]],
 out:[["cap","Bitta texnika muddatda bajaradi","m³"],["n","Kerakli texnika soni","dona"],["days","Teskari: ish muddati","kun"]],fn:"machines"},
{id:"traffic",ti:"Transport oqimi",f:"Q_soat = AADT·K;  Q_yo‘n = Q_soat·D;  Q_polosa = Q_yo‘n / n;  v/c = Q_polosa / C;  AADT_t = AADT·(1+g)^t",
 src:"K, D va C — loyiha/me’yordan olinadi. K = 0,10, D = 0,55, C = 1800 avt/soat/polosa — namunaviy/ta’limiy; natija yakuniy loyiha qarori emas.",
 in:[["aadt","Yillik o‘rtacha sutkalik intensivlik","avt/sut",12000,0,1e6],["K","Eng band soat ulushi K","—",.1,.01,.3],["D","Yo‘nalish ulushi D","—",.55,.4,1],["lanes","Bir yo‘nalishdagi polosalar","dona",2,1,6],["cap","Polosa o‘tkazish qobiliyati C","avt/soat",1800,100,3000],["g","O‘sish sur’ati g","%/yil",3,-10,20],["years","Prognoz muddati t","yil",10,0,50]],
 out:[["peak","Eng band soat oqimi","avt/soat"],["dir","Asosiy yo‘nalishda","avt/soat"],["perLane","Bir polosada","avt/soat"],["vc","v/c nisbati","—"],["fut","t yildan keyin AADT","avt/sut"]],fn:"traffic"},
{id:"material",ti:"Materiallar (shag‘al, qum va h.k.)",f:"S = L·B;  V_zich = S·h/100;  V_bo‘sh = V_zich·Ky;  M = V_zich·ρ",
 src:"Ky (zichlanish koeffitsiyenti) va ρ — material pasporti/loyihadan. 1,25 va 2,0 t/m³ — namunaviy/ta’limiy.",
 in:[["L","Uzunligi","m",1000,.001,1e7],["B","Kengligi","m",7.5,.001,200],["h","Qatlam qalinligi (zichlangan)","sm",20,.01,200],["ky","Zichlanish koeffitsiyenti Ky","—",1.25,1,2],["rho","Zich holatdagi zichlik ρ","t/m³",2,.3,4]],
 out:[["S","Maydon","m²"],["Vc","Zichlangan hajm","m³"],["Vl","Keltirish kerak bo‘lgan bo‘sh hajm","m³"],["M","Massa","t"]],fn:"material"},
{id:"fuel",ti:"Yoqilg‘i sarfi",f:"Texnika: l = q·soat·n;  Transport: l = (q100/100)·km·reys·n;  Xarajat = l·narx",
 src:"Sarf me’yorlari — texnika pasporti/korxona me’yori bo‘yicha. 18 l/soat, 35 l/100 km — namunaviy/ta’limiy.",
 in:[["rate","Texnika sarfi q","l/soat",18,0,500],["hours","Ish soati (har birida)","soat",160,0,1e5],["n","Texnika soni","dona",3,0,1000],["per100","Avtotransport sarfi","l/100 km",35,0,200],["km","Bir reys masofasi","km",40,0,1e4],["trips","Reyslar soni","dona",120,0,1e6],["n2","Avtotransport soni","dona",2,0,1000],["price","Yoqilg‘i narxi","so‘m/l",12000,0,1e6]],
 out:[["l1","Texnika yoqilg‘isi","l"],["l2","Avtotransport yoqilg‘isi","l"],["tot","Jami","l"],["cost","Taxminiy xarajat","so‘m"]],fn:"fuel"}
];
const parse=s=>{if(typeof s==="number")return s;let x=String(s==null?"":s).trim().replace(/\s+/g,"").replace(",",".");return x===""||!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(x)?NaN:parseFloat(x)};
function run(id,raw){const d=D.find(x=>x.id===id);const v={},err={};
 d.in.forEach(([k,l,u,def,mn,mx])=>{const x=parse(raw[k]);if(!isFinite(x))err[k]="Raqam kiriting";else if(x<mn||x>mx)err[k]=`${mn} … ${mx} oralig‘ida bo‘lsin`;else v[k]=x});
 if(Object.keys(err).length)return{err};
 return{res:C[d.fn](v)}}
root.ToolsCalc={calc:C,defs:D,parse,run};
if(typeof document==="undefined")return;

/* ---------------- UI ---------------- */
const L={uz:{nav_tools:"Muhandislik vositalari",tools_h:"Muhandislik vositalari",tools_p:"8 ta hisob-kitob kalkulyatori: asfaltbeton, yer ishlari, bitum, nishablik, texnika, transport oqimi, materiallar, yoqilg‘i. Birliklar, formula va manba ko‘rsatiladi. Natijalar ta’limiy/dastlabki hisob uchun."},
ru:{nav_tools:"Инженерные инструменты",tools_h:"Инженерные инструменты",tools_p:"8 калькуляторов: асфальтобетон, земляные работы, битум, уклон, техника, транспортный поток, материалы, топливо. Показаны единицы, формула и источник. Результаты — для учебных/предварительных расчётов."},
en:{nav_tools:"Engineering tools",tools_h:"Engineering tools",tools_p:"8 calculators: asphalt, earthworks, bitumen, gradient, machinery, traffic flow, materials, fuel. Units, formula and source are shown. Results are for educational / preliminary estimates."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return L.uz[k]||k}};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
let v=document.getElementById("v-tools");if(!v){v=document.createElement("section");v.className="view";v.id="v-tools";main.appendChild(v)}
if(nav&&!nav.querySelector('[data-nav="tools"]')){const a=document.createElement("a");a.href="#tools";a.dataset.nav="tools";a.dataset.i="nav_tools";a.textContent=tt("nav_tools");nav.appendChild(a)}
const st=document.createElement("style");st.textContent=`
.tl-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px}
.tl-card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px;margin-bottom:14px}
.tl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:12px 0}
.tl-f label{display:block;border:0;padding:0;font-size:13px;color:var(--muted);margin-bottom:4px}
.tl-f .tr{display:flex;align-items:center;gap:6px}
.tl-f input{flex:1;min-width:0;padding:9px 11px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit}
.tl-f input.bad{border-color:#d33}
.tl-f .u{font-size:13px;color:var(--muted);min-width:46px}
.tl-f .er{font-size:12px;color:#d33;min-height:14px;margin-top:3px}
.tl-res{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:8px}
.tl-res div{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px 12px}
.tl-res span{display:block;font-size:12.5px;color:var(--muted)}
.tl-res b{font-size:20px}
.tl-res small{font-size:13px;color:var(--muted);margin-left:4px}
.tl-fx{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;background:var(--bg);border:1px dashed var(--line);border-radius:8px;padding:8px 10px;margin:8px 0;overflow-x:auto}
.tl-src{font-size:12.5px;color:var(--muted);margin:6px 0}
.tl-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
@media print{header,nav.main,footer,.tl-tabs,.tl-act,#askFab,#snowUi,.sn,.sb{display:none!important}.tl-card{border:0;padding:0}body{background:#fff!important;color:#000!important}.tl-res div,.tl-fx{border-color:#999}}`;
document.head.appendChild(st);
let cur=D[0].id;const vals={};
const fmt=(x,d)=>typeof x==="number"?x.toLocaleString("ru-RU",{maximumFractionDigits:6}).replace(/\u00a0/g," "):x;
function render(){const d=D.find(x=>x.id===cur);vals[cur]=vals[cur]||Object.fromEntries(d.in.map(a=>[a[0],String(a[3]).replace(".",",")]));
 v.innerHTML=`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt("tools_h"))}</span></div><h1>${E(tt("tools_h"))}</h1><p>${E(tt("tools_p"))}</p></div>
 <div class="tl-tabs">${D.map(x=>`<button type="button" class="chip${x.id===cur?" on":""}" data-tl="${x.id}">${E(x.ti)}</button>`).join("")}</div>
 <div class="tl-card" id="tlCard"><h2 style="margin:0 0 6px">${E(d.ti)}</h2><div class="tl-fx">${E(d.f)}</div>
 <div class="tl-grid">${d.in.map(([k,l,u])=>`<div class="tl-f"><label for="tl_${k}">${E(l)}</label><div class="tr"><input id="tl_${k}" data-k="${k}" inputmode="decimal" autocomplete="off" value="${E(vals[cur][k])}"><span class="u">${E(u)}</span></div><div class="er" id="er_${k}"></div></div>`).join("")}</div>
 <div class="tl-res" id="tlRes" aria-live="polite"></div>
 <p class="tl-src">ⓘ ${E(d.src)}</p>
 <div class="tl-act"><button type="button" class="btn sm" id="tlReset">↺ Boshlang‘ich qiymatlar</button><button type="button" class="btn sm" id="tlPrint">🖨 Chop etish / PDF</button></div></div>
 <p class="tl-src">Eslatma: bu kalkulyatorlar ta’limiy va dastlabki baholash uchun. Loyiha qarorlari uchun amaldagi me’yor va mutaxassis tekshiruvi zarur.</p>`;
 calc()}
function calc(){const d=D.find(x=>x.id===cur);const o=run(cur,vals[cur]);
 d.in.forEach(([k])=>{const e=document.getElementById("er_"+k),i=document.getElementById("tl_"+k);if(e)e.textContent=(o.err&&o.err[k])||"";if(i)i.classList.toggle("bad",!!(o.err&&o.err[k]))});
 const R=document.getElementById("tlRes");
 R.innerHTML=o.err?`<div style="grid-column:1/-1"><span>Natija chiqishi uchun maydonlarni to‘g‘rilang.</span></div>`:d.out.map(([k,l,u])=>`<div><span>${E(l)}</span><b>${E(fmt(o.res[k]))}</b><small>${E(u)}</small></div>`).join("")}
window.renderTools=function(){render()};
v.addEventListener("click",e=>{const b=e.target.closest("[data-tl]");if(b){cur=b.dataset.tl;render();return}
 if(e.target.id==="tlReset"){delete vals[cur];render()}
 if(e.target.id==="tlPrint")window.print()});
v.addEventListener("input",e=>{const k=e.target.dataset&&e.target.dataset.k;if(k){vals[cur][k]=e.target.value;calc()}});
})(typeof window!=="undefined"?window:globalThis);
