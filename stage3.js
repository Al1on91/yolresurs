/* AvtoyulResurs.uz — «Ochiq ma’lumotlar» bo‘limi (#opendata).
   Ma’lumot: data/opendata.json (Milliy statistika qo‘mitasi SIAT, stat.uz, gov.uz). Grafiklar SVG, tashqi kutubxonasiz. */
(function(){
const L={
uz:{nav_od:"Ochiq ma’lumotlar",od_h:"Ochiq ma’lumotlar",od_p:"Yo‘l va avtomobil transporti sohasidagi rasmiy statistika: yo‘llar uzunligi, yuk va yo‘lovchi tashish, avtopark, yo‘l-transport hodisalari. Har bir raqam manbasi bilan berilgan, jadvalni CSV qilib yuklab olish mumkin.",od_upd:"Yangilangan",od_src:"Manba",od_csv:"CSV yuklab olish",od_tbl:"Jadval",od_chart:"Grafik",od_portals:"Ochiq ma’lumotlar portallari",od_lic:"Milliy statistika qo‘mitasi ma’lumotlari CC BY 4.0 litsenziyasi asosida, manbaga havola bilan foydalaniladi.",od_unit:"O‘lchov birligi",od_lang:"",
 r_qqr:"Qoraqalpog‘iston Resp.",r_andijon:"Andijon",r_buxoro:"Buxoro",r_jizzax:"Jizzax",r_kashka:"Qashqadaryo",r_navoi:"Navoiy",r_namangan:"Namangan",r_samarqand:"Samarqand",r_surx:"Surxondaryo",r_sirdaryo:"Sirdaryo",r_tash_r:"Toshkent viloyati",r_fargona:"Farg‘ona",r_xorazm:"Xorazm",r_tash_c:"Toshkent shahri"},
ru:{nav_od:"Открытые данные",od_h:"Открытые данные",od_p:"Официальная статистика дорожной отрасли и автотранспорта: протяжённость дорог, перевозки грузов и пассажиров, автопарк, ДТП. Каждая цифра — со ссылкой на источник; таблицы можно скачать в CSV.",od_upd:"Обновлено",od_src:"Источник",od_csv:"Скачать CSV",od_tbl:"Таблица",od_chart:"График",od_portals:"Порталы открытых данных",od_lic:"Данные Национального комитета по статистике используются по лицензии CC BY 4.0 со ссылкой на источник.",od_unit:"Единица измерения",od_lang:"Примечания к источникам частично на узбекском языке.",
 r_qqr:"Респ. Каракалпакстан",r_andijon:"Андижанская",r_buxoro:"Бухарская",r_jizzax:"Джизакская",r_kashka:"Кашкадарьинская",r_navoi:"Навоийская",r_namangan:"Наманганская",r_samarqand:"Самаркандская",r_surx:"Сурхандарьинская",r_sirdaryo:"Сырдарьинская",r_tash_r:"Ташкентская обл.",r_fargona:"Ферганская",r_xorazm:"Хорезмская",r_tash_c:"г. Ташкент"},
en:{nav_od:"Open data",od_h:"Open data",od_p:"Official statistics on roads and road transport: network length, freight and passenger carriage, vehicle fleet, road traffic accidents. Every figure has a source, and each table downloads as CSV.",od_upd:"Updated",od_src:"Source",od_csv:"Download CSV",od_tbl:"Table",od_chart:"Chart",od_portals:"Open data portals",od_lic:"National Statistics Committee data are used under CC BY 4.0 with attribution.",od_unit:"Unit",od_lang:"Some source notes are in Uzbek.",
 r_qqr:"Karakalpakstan",r_andijon:"Andijan",r_buxoro:"Bukhara",r_jizzax:"Jizzakh",r_kashka:"Kashkadarya",r_navoi:"Navoi",r_namangan:"Namangan",r_samarqand:"Samarkand",r_surx:"Surkhandarya",r_sirdaryo:"Syrdarya",r_tash_r:"Tashkent region",r_fargona:"Fergana",r_xorazm:"Khorezm",r_tash_c:"Tashkent city"}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return (L.uz[k]||k)}};
const LG=()=>{try{return lang||"uz"}catch(e){return "uz"}};
const tx=o=>o==null?"":typeof o==="string"?o:(o[LG()]||o.uz||"");
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lab=k=>T.uz&&("r_"+k) in L.uz?tt("r_"+k):k;
const nf=v=>{const en=LG()==="en";const [i,f]=String(Math.round(Number(v)*100)/100).split(".");const ii=i.replace(/\B(?=(\d{3})+(?!\d))/g,en?",":"\u00a0");return f?ii+(en?".":",")+f:ii};

const css=`.od-kpi{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:12px;margin:6px 0 22px}
.od-k{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;color:var(--ink);text-decoration:none;display:block}
.od-k:hover{border-color:var(--brand-2)}
.od-k b{display:block;font-size:26px;line-height:1.1;letter-spacing:-.01em}.od-k b small{font-size:14px;font-weight:600;color:var(--muted);margin-left:4px}
.od-k span{display:block;font-size:14px;margin-top:6px}.od-k em{display:block;font-style:normal;color:var(--muted);font-size:12.5px;margin-top:4px}
.od-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(440px,1fr));gap:14px}
@media (max-width:520px){.od-grid{grid-template-columns:1fr}}
.od-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;min-width:0}
.od-card h3{margin:0 0 4px;font-size:16.5px}.od-unit{color:var(--muted);font-size:13px;margin-bottom:10px}
.od-card svg{width:100%;height:auto;display:block}
.od-card svg text{fill:var(--muted);font-size:11px;font-family:inherit}
.od-card svg .v{fill:var(--ink);font-weight:700}
.od-card svg rect.b{fill:var(--brand-2)}.od-card svg rect.b2{fill:#e0a52e}
.od-card svg rect.b:hover,.od-card svg rect.b2:hover{opacity:.8}
.od-card svg line{stroke:var(--line)}
.od-leg{display:flex;gap:14px;font-size:13px;margin:-2px 0 8px;color:var(--muted)}.od-leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:0}
.od-note{font-size:13.5px;color:var(--muted);line-height:1.5;margin:10px 0 0}
.od-tools{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:10px;font-size:13.5px;font-weight:700}
.od-tools button{border:0;background:none;color:var(--brand-2);font:inherit;cursor:pointer;padding:0}
.od-src{font-size:13px;margin:8px 0 0;padding-left:18px;color:var(--muted)}.od-src a{font-weight:600}
.od-tbl{width:100%;border-collapse:collapse;font-size:14px}.od-tbl th,.od-tbl td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--line)}
.od-tbl td.n,.od-tbl th.n{text-align:right;font-variant-numeric:tabular-nums}
.od-wide{grid-column:1/-1}
.od-portals{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}.od-portals a{border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-weight:600;font-size:14px;text-decoration:none;background:var(--surface)}
.od-lic{font-size:13px;color:var(--muted)}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
let V=document.getElementById("v-opendata");if(!V){V=document.createElement("section");V.className="view";V.id="v-opendata";main.appendChild(V)}
if(nav&&!nav.querySelector('[data-nav="opendata"]')){const a=document.createElement("a");a.href="#opendata";a.dataset.nav="opendata";a.dataset.i="nav_od";a.textContent=tt("nav_od");nav.appendChild(a)}

let DATA=null;const load=()=>DATA||(DATA=fetch(`data/opendata.json?v=${Math.floor(Date.now()/300000)}`).then(r=>r.ok?r.json():{}).catch(()=>({})));
const showTbl={};

function vbars(s){
  const ser=s.series||[{v:s.values}],n=s.labels.length,W=460,H=220,pl=8,pb=26,pt=22,ch=H-pb-pt;
  const max=Math.max(...ser.flatMap(x=>x.v))*1.08,gw=(W-pl*2)/n,k=ser.length,bw=Math.min(34,(gw*0.72)/k);
  let g=`<line x1="${pl}" y1="${H-pb}" x2="${W-pl}" y2="${H-pb}"/>`;
  s.labels.forEach((lb,i)=>{const cx=pl+gw*i+gw/2;
    ser.forEach((x,j)=>{const v=x.v[i],h=v/max*ch,xx=cx-(bw*k)/2+j*bw,y=H-pb-h;
      g+=`<rect class="${j?"b2":"b"}" x="${xx.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw-2).toFixed(1)}" height="${h.toFixed(1)}" rx="2"><title>${E(lb)}: ${E(nf(v))}</title></rect>`;
      if(n<=6||i===n-1||i===0)g+=`<text class="v" x="${(xx+(bw-2)/2).toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="middle">${E(nf(v))}</text>`});
    g+=`<text x="${cx.toFixed(1)}" y="${H-8}" text-anchor="middle">${E(n>8?"’"+lb.slice(-2):lb)}</text>`});
  const leg=s.series?`<div class="od-leg">${s.series.map((x,j)=>`<span><i style="background:${j?"#e0a52e":"var(--brand-2)"}"></i>${E(tx(x.n))}</span>`).join("")}</div>`:"";
  return leg+`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(tx(s.t))}">${g}</svg>`}
function hbars(s){
  const n=s.labels.length,rh=22,lw=150,W=460,H=n*rh+6,max=Math.max(...s.values)*1.2;let g="";
  s.labels.forEach((lb,i)=>{const v=s.values[i],w=(W-lw-8)*v/max,y=i*rh+3;
    g+=`<text x="${lw-8}" y="${y+14}" text-anchor="end">${E(lab(lb))}</text><rect class="b" x="${lw}" y="${y+2}" width="${w.toFixed(1)}" height="${rh-7}" rx="2"><title>${E(lab(lb))}: ${E(nf(v))}</title></rect><text class="v" x="${(lw+w+5).toFixed(1)}" y="${y+14}">${E(nf(v))}</text>`});
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(tx(s.t))}">${g}</svg>`}
function table(s){
  if(s.type==="table")return `<table class="od-tbl"><thead><tr>${s.cols.map(c=>`<th>${E(tx(c))}</th>`).join("")}</tr></thead><tbody>${s.rows.map(r=>`<tr>${r.map(c=>`<td>${E(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const ser=s.series||[{n:s.unit,v:s.values}];
  return `<table class="od-tbl"><thead><tr><th></th>${ser.map(x=>`<th class="n">${E(tx(x.n))}</th>`).join("")}</tr></thead><tbody>${s.labels.map((lb,i)=>`<tr><td>${E(lab(lb))}</td>${ser.map(x=>`<td class="n">${E(nf(x.v[i]))}</td>`).join("")}</tr>`).join("")}</tbody></table>`}
function csv(s){
  const q=v=>`"${String(v).replace(/"/g,'""')}"`;let rows;
  if(s.type==="table")rows=[s.cols.map(tx),...s.rows];
  else{const ser=s.series||[{n:s.unit,v:s.values}];rows=[["",...ser.map(x=>tx(x.n))],...s.labels.map((lb,i)=>[lab(lb),...ser.map(x=>x.v[i])])]}
  rows.push([]);(s.src||[]).forEach(x=>rows.push([tt("od_src"),x.t,x.u]));
  const b=new Blob(["﻿"+rows.map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});
  const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`avtoyulresurs-${s.id}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

function card(s){
  const chart=s.type!=="table"&&!showTbl[s.id];
  const body=s.type==="table"?table(s):chart?(s.type==="hbar"?hbars(s):vbars(s)):table(s);
  const tog=s.type==="table"?"":`<button type="button" data-odt="${E(s.id)}">${E(tt(chart?"od_tbl":"od_chart"))}</button>`;
  return `<article class="od-card" id="od-${E(s.id)}"><h3>${E(tx(s.t))}</h3>${s.unit?`<div class="od-unit">${E(tt("od_unit"))}: ${E(tx(s.unit))}</div>`:""}${body}${s.note?`<p class="od-note">${E(tx(s.note))}</p>`:""}<div class="od-tools">${tog}<button type="button" data-odc="${E(s.id)}">⬇ ${E(tt("od_csv"))}</button></div><ul class="od-src">${(s.src||[]).map(x=>`<li><a href="${E(x.u)}" target="_blank" rel="noopener">${E(x.t)}</a></li>`).join("")}</ul></article>`}

window.renderOpendata=function(){
  load().then(j=>{
    const sets=j.sets||[],kpi=j.kpi||[],ln=tt("od_lang");
    const [y,m,d]=(j.updated||"").split("-");
    V.innerHTML=`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt("od_h"))}</span></div><h1>${E(tt("od_h"))}</h1><p>${E(tt("od_p"))}</p>${j.updated?`<p class="od-lic">${E(tt("od_upd"))}: ${d}.${m}.${y}${ln?" · "+E(ln):""}</p>`:""}</div>
    <div class="od-kpi">${kpi.map(k=>`<a class="od-k" href="${E(k.src)}" target="_blank" rel="noopener"><b>${E(k.v)}<small>${E(tx(k.u))}</small></b><span>${E(tx(k.t))}</span><em>${E(k.d)}</em></a>`).join("")}</div>
    <div class="od-grid">${sets.map(card).join("")}</div>
    <h2 style="margin-top:28px">${E(tt("od_portals"))}</h2><div class="od-portals">${(j.portals||[]).map(p=>`<a href="${E(p.u)}" target="_blank" rel="noopener">${E(p.t)}</a>`).join("")}</div><p class="od-lic">${E(tt("od_lic"))}</p>`;
    V.onclick=e=>{const b=e.target.closest("button");if(!b)return;
      if(b.dataset.odt){showTbl[b.dataset.odt]=!showTbl[b.dataset.odt];const s=sets.find(x=>x.id===b.dataset.odt);const el=document.getElementById("od-"+s.id);if(el)el.outerHTML=card(s)}
      else if(b.dataset.odc){const s=sets.find(x=>x.id===b.dataset.odc);if(s)csv(s)}};
  })};
})();
