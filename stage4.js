/* AvtoyulResurs.uz — «Loyihalar xaritasi» (#projects) va «Tenderlar va grantlar» (#tenders).
   Ma’lumot: data/projects.json, data/tenders.json. Xarita: vendor/leaflet (OpenStreetMap). */
(function(){
const L={
uz:{nav_prj:"Loyihalar xaritasi",prj_h:"Yo‘l loyihalari xaritasi",prj_p:"O‘zbekistonda amalga oshirilayotgan va rejalashtirilgan yirik avtomobil yo‘llari loyihalari: moliyalashtiruvchi, uzunlik, qiymat, holat va manbalar.",prj_all:"Barchasi",
 ps_plan:"Rejada",ps_tender:"Tender bosqichida",ps_construction:"Qurilmoqda",ps_done:"Foydalanishga topshirilgan",
 prj_fin:"Moliyalashtiruvchi",prj_len:"Uzunlik",prj_cost:"Qiymat",prj_years:"Muddat",prj_reg:"Hudud",prj_src:"Manbalar",prj_show:"Xaritada ko‘rsatish",prj_nomap:"Xarita yuklanmadi — internet aloqasini tekshiring. Loyihalar ro‘yxati quyida.",
 nav_tnd:"Tenderlar va grantlar",tnd_h:"Tenderlar va grantlar",tnd_p:"Yo‘l sohasidagi xalqaro moliya institutlari tenderlari, ilmiy grantlar va tanlovlar. Muddat o‘tgan e’lonlar arxivda qoladi — sohadagi loyihalar va buyurtmachilarni kuzatish uchun foydali.",
 tk_tender:"Tender",tk_grant:"Grant / tanlov",t_open:"Qabul ochiq",t_closed:"Muddati o‘tgan",t_rolling:"Doimiy / muddat ko‘rsatilmagan",t_check:"Muddatni e’londan tekshiring",t_dl:"Topshirish muddati",t_iss:"E’lon qilingan",t_left:"kun qoldi",t_ref:"Raqami",t_org:"Buyurtmachi / tashkilot",t_fin:"Moliyalashtiruvchi",t_open_doc:"E’lonni ochish",t_portals:"Tender va grantlar portallari",t_note:"Tenderda qatnashishdan oldin har doim asl e’lonni va tender hujjatlarini tekshiring.",t_all:"Barchasi",t_onlyopen:"Faqat ochiqlari"},
ru:{nav_prj:"Карта проектов",prj_h:"Карта дорожных проектов",prj_p:"Крупные реализуемые и планируемые проекты автодорог Узбекистана: финансирование, протяжённость, стоимость, статус и источники.",prj_all:"Все",
 ps_plan:"Планируется",ps_tender:"Стадия тендера",ps_construction:"Строится",ps_done:"Введён в эксплуатацию",
 prj_fin:"Финансирование",prj_len:"Протяжённость",prj_cost:"Стоимость",prj_years:"Сроки",prj_reg:"Регион",prj_src:"Источники",prj_show:"Показать на карте",prj_nomap:"Карта не загрузилась — проверьте подключение. Список проектов ниже.",
 nav_tnd:"Тендеры и гранты",tnd_h:"Тендеры и гранты",tnd_p:"Тендеры международных финансовых институтов в дорожной отрасли, научные гранты и конкурсы. Истёкшие объявления остаются в архиве.",
 tk_tender:"Тендер",tk_grant:"Грант / конкурс",t_open:"Приём открыт",t_closed:"Срок истёк",t_rolling:"Постоянно / срок не указан",t_check:"Срок — в объявлении",t_dl:"Срок подачи",t_iss:"Опубликовано",t_left:"дн. осталось",t_ref:"Номер",t_org:"Заказчик / организация",t_fin:"Финансирование",t_open_doc:"Открыть объявление",t_portals:"Порталы тендеров и грантов",t_note:"Перед участием всегда проверяйте оригинал объявления и тендерную документацию.",t_all:"Все",t_onlyopen:"Только открытые"},
en:{nav_prj:"Projects map",prj_h:"Road projects map",prj_p:"Major ongoing and planned road projects in Uzbekistan: financier, length, cost, status and sources.",prj_all:"All",
 ps_plan:"Planned",ps_tender:"Procurement",ps_construction:"Under construction",ps_done:"Completed",
 prj_fin:"Financier",prj_len:"Length",prj_cost:"Cost",prj_years:"Timeline",prj_reg:"Region",prj_src:"Sources",prj_show:"Show on map",prj_nomap:"The map did not load — check your connection. The project list is below.",
 nav_tnd:"Tenders & grants",tnd_h:"Tenders and grants",tnd_p:"Road-sector tenders from international financial institutions, research grants and calls. Expired notices stay in the archive.",
 tk_tender:"Tender",tk_grant:"Grant / call",t_open:"Open",t_closed:"Closed",t_rolling:"Rolling / no deadline given",t_check:"See notice for deadline",t_dl:"Deadline",t_iss:"Published",t_left:"days left",t_ref:"Reference",t_org:"Employer / organisation",t_fin:"Financier",t_open_doc:"Open notice",t_portals:"Tender and grant portals",t_note:"Always check the original notice and bidding documents before taking part.",t_all:"All",t_onlyopen:"Open only"}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return (L.uz[k]||k)}};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const COL={plan:"#8a8f98",tender:"#e0a52e",construction:"#0d6efd",done:"#17803f"};
const css=`.pj-map{height:460px;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin:8px 0 6px;background:#e9eef2;position:relative;z-index:0}
@media (max-width:640px){.pj-map{height:340px}}
.pj-note{font-size:13px;color:var(--muted);margin:0 0 14px}
.pj-leg{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 10px}
.pj-leg .chip i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:0}
.pj-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:14px}
@media (max-width:520px){.pj-list{grid-template-columns:1fr}}
.pj{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;min-width:0}
.pj.hl{border-color:var(--brand-2);box-shadow:0 0 0 2px var(--brand-2) inset}
.pj-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12.5px;font-weight:700;margin-bottom:6px}
.pj-st{border-radius:6px;padding:3px 8px;color:#fff}
.pj h3{margin:2px 0 8px;font-size:16.5px}.pj p{margin:0 0 10px;font-size:14.2px;line-height:1.55}
.pj dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0 0 8px;font-size:13.8px}.pj dt{color:var(--muted);font-weight:700}.pj dd{margin:0}
.pj-act{display:flex;flex-wrap:wrap;gap:14px;font-size:14px;font-weight:700;align-items:center}
.pj-act button{border:0;background:none;color:var(--brand-2);font:inherit;cursor:pointer;padding:0}
.pj details summary{cursor:pointer;font-weight:700;color:var(--brand-2)}
.pj ul{font-size:13.5px;padding-left:18px;margin:6px 0 0}
.leaflet-popup-content{font:13.5px/1.45 inherit}.leaflet-popup-content b{display:block;margin-bottom:4px}
.td-list{display:flex;flex-direction:column;gap:12px}
.td{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.td.closed{opacity:.78}
.td-dl b{display:block;font-size:16px}.td-dl small{display:block;color:var(--muted);font-weight:600;font-size:12.5px;margin-top:4px}
.td-badge{display:inline-block;font-size:12px;font-weight:700;border-radius:6px;padding:3px 8px;margin:0 6px 8px 0}
.b-open{background:#e1f5ea;color:#17703f}.b-closed{background:#f1f1f1;color:#666}.b-rolling{background:#e3efff;color:#1d4f91}.b-check{background:#efe7fb;color:#5b3a99}.b-kind{background:#fff3d6;color:#8a5a00}
:root[data-mode="dark"] .td-badge{filter:brightness(.9) saturate(1.2)}
.td h3{margin:0 0 6px;font-size:16px}.td p{margin:0 0 8px;font-size:14.2px;line-height:1.55}
.td-meta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13.2px;color:var(--muted);margin-bottom:8px}.td-meta b{color:var(--ink);font-weight:600}
.td a.go{font-weight:700;font-size:14px}
@media (max-width:640px){.td{grid-template-columns:1fr;gap:6px}}
.td-portals{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}.td-portals a{border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-weight:600;font-size:14px;text-decoration:none;background:var(--surface)}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
const mkView=id=>{let v=document.getElementById("v-"+id);if(!v){v=document.createElement("section");v.className="view";v.id="v-"+id;main.appendChild(v)}return v};
const vP=mkView("projects"),vT=mkView("tenders");
[["projects","nav_prj"],["tenders","nav_tnd"]].forEach(([k,i])=>{if(nav&&!nav.querySelector(`[data-nav="${k}"]`)){const a=document.createElement("a");a.href="#"+k;a.dataset.nav=k;a.dataset.i=i;a.textContent=tt(i);nav.appendChild(a)}});
const J={};const load=n=>J[n]||(J[n]=fetch(`data/${n}.json?v=${Math.floor(Date.now()/300000)}`).then(r=>r.ok?r.json():{}).catch(()=>({})));
const hdr=(h,p)=>`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt(h))}</span></div><h1>${E(tt(h))}</h1><p>${E(tt(p))}</p></div>`;
const fd=d=>{if(!d)return "";const [y,m,x]=d.split("-");return `${x}.${m}.${y}`};

/* Leaflet’ni kerak bo‘lganda yuklash */
let LP=null;
const loadLeaflet=()=>LP||(LP=new Promise((ok,no)=>{if(window.L&&window.L.map)return ok(window.L);
  const c=document.createElement("link");c.rel="stylesheet";c.href="vendor/leaflet/leaflet.css";document.head.appendChild(c);
  const s=document.createElement("script");s.src="vendor/leaflet/leaflet.js";s.onload=()=>window.L?ok(window.L):no();s.onerror=no;document.head.appendChild(s)}));

/* ---------- Loyihalar ---------- */
let pSt="",map=null,layers={};
window.renderProjects=function(){load("projects").then(j=>{
  const items=j.items||[],order=["construction","tender","plan","done"];
  const r=items.filter(x=>!pSt||x.st===pSt).sort((a,b)=>order.indexOf(a.st)-order.indexOf(b.st));
  const chips=[["",tt("prj_all")+` (${items.length})`,""],...order.filter(s=>items.some(x=>x.st===s)).map(s=>[s,tt("ps_"+s)+` (${items.filter(x=>x.st===s).length})`,COL[s]])];
  vP.innerHTML=hdr("prj_h","prj_p")+`<div class="pj-leg">${chips.map(([k,l,c])=>`<button type="button" class="chip${pSt===k?" on":""}" data-pst="${k}">${c?`<i style="background:${c}"></i>`:""}${E(l)}</button>`).join("")}</div>
  <div class="pj-map" id="pjMap"></div><p class="pj-note">${E(j.note||"")}</p>
  <div class="pj-list">${r.map(x=>`<article class="pj" id="pj-${E(x.id)}"><div class="pj-top"><span class="pj-st" style="background:${COL[x.st]}">${E(tt("ps_"+x.st))}</span><span style="color:var(--muted)">${E(x.fin)}</span></div>
   <h3>${E(x.title)}</h3><p>${E(x.desc)}</p>
   <dl><dt>${E(tt("prj_reg"))}</dt><dd>${E(x.region)}</dd><dt>${E(tt("prj_len"))}</dt><dd>${E(x.len)}</dd><dt>${E(tt("prj_cost"))}</dt><dd>${E(x.cost)}</dd><dt>${E(tt("prj_years"))}</dt><dd>${E(x.years)}</dd></dl>
   <div class="pj-act"><button type="button" data-pfly="${E(x.id)}">📍 ${E(tt("prj_show"))}</button></div>
   <details><summary>${E(tt("prj_src"))} (${(x.src||[]).length})</summary><ul>${(x.src||[]).map(s=>`<li><a href="${E(s.u)}" target="_blank" rel="noopener noreferrer">${E(s.t)} ↗</a></li>`).join("")}</ul></details></article>`).join("")}</div>`;
  vP.onclick=e=>{const b=e.target.closest("[data-pst]");if(b){pSt=b.dataset.pst;window.renderProjects();return}
    const f=e.target.closest("[data-pfly]");if(f&&map&&layers[f.dataset.pfly]){const g=layers[f.dataset.pfly];document.getElementById("pjMap").scrollIntoView({behavior:"smooth",block:"center"});
      try{map.fitBounds(g.getBounds(),{maxZoom:9,padding:[30,30]})}catch(_){}g.eachLayer(l=>{if(l.openPopup){l.openPopup();return}})}};
  if(map){try{map.remove()}catch(_){}map=null}layers={};
  loadLeaflet().then(Lf=>{const el=document.getElementById("pjMap");if(!el)return;
    map=Lf.map(el,{scrollWheelZoom:false}).setView([41.3,64.5],6);
    Lf.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    const all=[];
    r.forEach(x=>{const g=Lf.featureGroup(),c=COL[x.st],pop=`<b>${E(x.title)}</b>${E(tt("ps_"+x.st))} · ${E(x.fin)}<br>${E(x.len)}${x.cost&&x.cost!=="—"?" · "+E(x.cost):""}<br><a href="#pj-${E(x.id)}" data-pj="${E(x.id)}">↓ ${E(tt("prj_src"))}</a>`;
      if(x.line&&x.pts.length>1)Lf.polyline(x.pts,{color:c,weight:5,opacity:.85,dashArray:x.st==="plan"?"8 8":null}).bindPopup(pop).addTo(g);
      x.pts.forEach(p=>Lf.circleMarker(p,{radius:x.line?5:8,color:"#fff",weight:2,fillColor:c,fillOpacity:1}).bindPopup(pop).addTo(g));
      g.addTo(map);layers[x.id]=g;x.pts.forEach(p=>all.push(p))});
    if(all.length)map.fitBounds(all,{padding:[20,20],maxZoom:7});
    el.addEventListener("click",e=>{const a=e.target.closest("[data-pj]");if(a){e.preventDefault();const c=document.getElementById("pj-"+a.dataset.pj);if(c){c.scrollIntoView({behavior:"smooth",block:"center"});c.classList.add("hl");setTimeout(()=>c.classList.remove("hl"),2000)}}});
  }).catch(()=>{const el=document.getElementById("pjMap");if(el){el.style.height="auto";el.style.padding="14px";el.textContent=tt("prj_nomap")}});
})};

/* ---------- Tenderlar va grantlar ---------- */
let tKind="",tOpen=false;
window.renderTenders=function(){load("tenders").then(j=>{
  const today=new Date();today.setHours(0,0,0,0);
  const stOf=x=>!x.deadline?(x.kind==="grant"?"rolling":"check"):(new Date(x.deadline+"T23:59:59")>=today?"open":"closed");
  const days=x=>Math.ceil((new Date(x.deadline+"T23:59:59")-today)/864e5);
  const rank={open:0,rolling:1,check:2,closed:3};
  const items=(j.items||[]).map(x=>Object.assign({},x,{s:stOf(x)}));
  const r=items.filter(x=>(!tKind||x.kind===tKind)&&(!tOpen||x.s==="open"||x.s==="rolling")).sort((a,b)=>rank[a.s]-rank[b.s]||(a.s==="open"?(a.deadline>b.deadline?1:-1):((b.deadline||b.issued||"")>(a.deadline||a.issued||"")?1:-1)));
  const nOpen=items.filter(x=>x.s==="open"||x.s==="rolling").length;
  vT.innerHTML=hdr("tnd_h","tnd_p")+`<div class="pj-leg">${[["",tt("t_all")+` (${items.length})`],["tender",tt("tk_tender")+` (${items.filter(x=>x.kind==="tender").length})`],["grant",tt("tk_grant")+` (${items.filter(x=>x.kind==="grant").length})`]].map(([k,l])=>`<button type="button" class="chip${tKind===k?" on":""}" data-tk="${k}">${E(l)}</button>`).join("")}
   <button type="button" class="chip${tOpen?" on":""}" data-topen="1">${E(tt("t_onlyopen"))} (${nOpen})</button></div>
  <p class="pj-note">${E(tt("t_note"))}</p>
  <div class="td-list">${r.map(x=>`<article class="td ${x.s}"><div class="td-dl">${x.deadline?`<b>${fd(x.deadline)}</b><small>${E(tt("t_dl"))}${x.s==="open"?` · ${days(x)} ${E(tt("t_left"))}`:""}</small>`:`<b>—</b><small>${E(tt(x.s==="check"?"t_check":"t_rolling"))}</small>`}${x.issued?`<small>${E(tt("t_iss"))}: ${fd(x.issued)}</small>`:""}</div>
   <div><span class="td-badge b-${x.s}">${E(tt(x.s==="open"?"t_open":x.s==="closed"?"t_closed":x.s==="check"?"t_check":"t_rolling"))}</span><span class="td-badge b-kind">${E(tt("tk_"+x.kind))}</span>
   <h3>${E(x.title)}</h3><div class="td-meta">${x.ref?`<span>${E(tt("t_ref"))}: <b>${E(x.ref)}</b></span>`:""}<span>${E(tt("t_org"))}: <b>${E(x.org)}</b></span><span>${E(tt("t_fin"))}: <b>${E(x.fin)}</b></span></div>
   <p>${E(x.desc)}</p><a class="go" href="${E(x.u)}" target="_blank" rel="noopener noreferrer">${E(tt("t_open_doc"))} ↗</a></div></article>`).join("")}</div>
  <h2 style="margin-top:28px">${E(tt("t_portals"))}</h2><div class="td-portals">${(j.portals||[]).map(p=>`<a href="${E(p.u)}" target="_blank" rel="noopener noreferrer">${E(p.t)}</a>`).join("")}</div>`;
  vT.onclick=e=>{const b=e.target.closest("[data-tk]");if(b){tKind=b.dataset.tk;window.renderTenders();return}if(e.target.closest("[data-topen]")){tOpen=!tOpen;window.renderTenders()}};
})};
})();
