/* «Mutaxassislar» → «Dissertatsiya himoyalari (OAK)» yorlig‘i.
   Ma’lumot: data/defenses.json — OAK (oak.uz) rasmiy himoya e’lonlaridan yo‘l xo‘jaligiga oidlari. */
(function(){
const L={
 uz:{dfx_tab_p:"Mutaxassislar profillari",dfx_tab_d:"Dissertatsiya himoyalari (OAK)",
  dfx_lead:"Oliy attestatsiya komissiyasi (OAK) rasmiy e’lon qilgan, yo‘l xo‘jaligiga oid PhD va DSc dissertatsiya himoyalari: avtomobil yo‘llari va harakat xavfsizligi, avtomobil yo‘li ko‘priklari, yo‘l qurilishi materiallari. Har bir yozuv OAK e’loniga havola bilan berilgan.",
  dfx_note:"Ma’lumotlar oak.uz saytidagi ochiq e’lonlardan olingan va o‘zgartirilmagan (faqat kirill yozuvi lotinga o‘girilgan). Xato yoki o‘zgartirish bo‘yicha institutga murojaat qiling.",
  dfx_all:"Hammasi",dfx_roads:"Yo‘llar va harakat xavfsizligi",dfx_bridges:"Ko‘priklar",dfx_materials:"Yo‘l materiallari",
  dfx_deg:"Daraja",dfx_year:"Yil",dfx_q:"Ism, mavzu, rahbar yoki tashkilot bo‘yicha qidirish",
  dfx_found:"ta himoya",dfx_none:"Tanlangan shartlarga mos himoya topilmadi.",
  dfx_date:"E’lon sanasi",dfx_reg:"Mavzu ro‘yxat raqami",dfx_spec:"Ixtisoslik",dfx_sup:"Ilmiy rahbar / maslahatchi",dfx_inst:"Bajarilgan muassasa",
  dfx_ik:"Ilmiy kengash",dfx_opp:"Rasmiy opponentlar",dfx_lead_org:"Yetakchi tashkilot",dfx_more:"Batafsil",dfx_src:"OAK e’loni",dfx_cat:"Katalogda",
  dfx_stat_h:"Statistika",dfx_sup_h:"Eng ko‘p rahbarlik qilganlar",dfx_by_year:"Yillar bo‘yicha",dfx_upd:"Yangilangan",dfx_ru:"rus tilida"},
 ru:{dfx_tab_p:"Профили специалистов",dfx_tab_d:"Защиты диссертаций (ВАК)",
  dfx_lead:"Защиты PhD и DSc диссертаций по дорожному хозяйству, официально объявленные Высшей аттестационной комиссией (ВАК, oak.uz): автодороги и безопасность движения, автодорожные мосты, дорожно-строительные материалы. Каждая запись дана со ссылкой на объявление ВАК.",
  dfx_note:"Данные взяты из открытых объявлений oak.uz без изменений (кириллица транслитерирована на латиницу). По ошибкам и исправлениям обращайтесь в институт.",
  dfx_all:"Все",dfx_roads:"Дороги и безопасность движения",dfx_bridges:"Мосты",dfx_materials:"Дорожные материалы",
  dfx_deg:"Степень",dfx_year:"Год",dfx_q:"Поиск по имени, теме, руководителю или организации",
  dfx_found:"защит",dfx_none:"По выбранным условиям защиты не найдены.",
  dfx_date:"Дата объявления",dfx_reg:"Рег. номер темы",dfx_spec:"Специальность",dfx_sup:"Научный руководитель / консультант",dfx_inst:"Где выполнена",
  dfx_ik:"Научный совет",dfx_opp:"Официальные оппоненты",dfx_lead_org:"Ведущая организация",dfx_more:"Подробнее",dfx_src:"Объявление ВАК",dfx_cat:"В каталоге",
  dfx_stat_h:"Статистика",dfx_sup_h:"Чаще всего руководили",dfx_by_year:"По годам",dfx_upd:"Обновлено",dfx_ru:"на русском"},
 en:{dfx_tab_p:"Expert profiles",dfx_tab_d:"Dissertation defences (HAC)",
  dfx_lead:"PhD and DSc dissertation defences in the road sector officially announced by Uzbekistan’s Higher Attestation Commission (oak.uz): roads and road safety, road bridges, road-building materials. Each entry links to the official announcement.",
  dfx_note:"Data are taken unchanged from public announcements on oak.uz (Cyrillic transliterated to Latin). Contact the institute about errors or corrections.",
  dfx_all:"All",dfx_roads:"Roads & road safety",dfx_bridges:"Bridges",dfx_materials:"Road materials",
  dfx_deg:"Degree",dfx_year:"Year",dfx_q:"Search by name, topic, supervisor or organization",
  dfx_found:"defences",dfx_none:"No defences match the selected filters.",
  dfx_date:"Announced",dfx_reg:"Topic registration no.",dfx_spec:"Specialty",dfx_sup:"Supervisor / advisor",dfx_inst:"Performed at",
  dfx_ik:"Scientific council",dfx_opp:"Official opponents",dfx_lead_org:"Leading organization",dfx_more:"Details",dfx_src:"HAC announcement",dfx_cat:"In catalog",
  dfx_stat_h:"Statistics",dfx_sup_h:"Most frequent supervisors",dfx_by_year:"By year",dfx_upd:"Updated",dfx_ru:"in Russian"}};
for(const k in L)Object.assign(T[k],L[k]);
const SPEC={"05.09.02":"Geotexnika","05.09.05":"Qurilish materiallari va buyumlari","05.10.02":"Favqulodda holatlarda xavfsizlik","02.00.07":"Kompozitsion, lok-bo‘yoq va rezina materiallari kimyosi va texnologiyasi","05.09.01":"Qurilish konstruksiyalari, bino va inshootlar","02.00.15":"Silikat va qiyin eriydigan nometall materiallar texnologiyasi"};
const SUB={roads:"Yo‘llar, yo‘llarni raqamlashtirish va yo‘l harakati xavfsizligi. Yo‘l telematikasi",bridges:"Ko‘priklar, transport tonnellari va metropolitenlar"};
let D=null,st={a:"",g:"",y:"",q:""};
const E=s=>esc(String(s==null?"":s));
const sec=document.getElementById("v-experts");
const ph=sec.querySelector(".page-h");
const seg=document.createElement("div");seg.className="seg dfx-seg";seg.setAttribute("role","tablist");
seg.innerHTML='<button type="button" data-dfx="p" role="tab"></button><button type="button" data-dfx="d" role="tab"></button>';
ph.after(seg);
const W=document.createElement("div");W.id="defW";seg.after(W);
const css=document.createElement("style");css.textContent=`
.dfx-seg{display:inline-flex;margin:0 0 22px}
#v-experts.oak>*:not(.page-h):not(.dfx-seg):not(#defW){display:none!important}
#v-experts.oak .page-h>p{display:none}
#v-experts:not(.oak) #defW{display:none}
.dfx-lead{color:var(--muted);max-width:900px;margin:-6px 0 18px;font-size:15.5px}
.dfx-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px;align-items:start}
@media(max-width:980px){.dfx-layout{grid-template-columns:1fr}}
.dfx-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
.dfx-bar input{flex:1;min-width:220px;height:46px;border:1px solid var(--line);border-radius:8px;padding:0 14px;font:inherit;background:var(--surface);color:var(--ink)}
.dfx-bar select{height:46px;border:1px solid var(--line);border-radius:8px;padding:0 10px;font:inherit;background:var(--surface);color:var(--ink)}
.dfx-count{color:var(--muted);font-size:14px;margin:6px 0 12px}
.dfx-list{display:flex;flex-direction:column;gap:12px}
.dfx-card{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--brand-2);border-radius:10px;padding:16px 18px}
.dfx-card.a-bridges{border-left-color:#7a4fd6}.dfx-card.a-materials{border-left-color:#b7791f}
.dfx-top{display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:13px;color:var(--muted);margin-bottom:6px}
.dfx-deg{font-weight:800;font-size:12px;padding:2px 8px;border-radius:5px;background:var(--brand-2);color:#fff}.dfx-deg.DSc{background:#0f7a4a}
.dfx-area{font-weight:700;font-size:12px;padding:2px 8px;border-radius:5px;border:1px solid var(--line)}
.dfx-reg{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;background:color-mix(in srgb,var(--ink) 6%,var(--surface));padding:2px 7px;border-radius:5px;color:var(--ink)}
.dfx-card h3{font-size:17px;margin:2px 0 4px}
.dfx-topic{font-size:15px;line-height:1.45;margin:0 0 10px;color:var(--ink)}
.dfx-kv{display:grid;grid-template-columns:190px 1fr;gap:4px 14px;font-size:14px;margin:0}
.dfx-kv dt{color:var(--muted)}.dfx-kv dd{margin:0}
@media(max-width:640px){.dfx-kv{grid-template-columns:1fr}.dfx-kv dt{margin-top:6px}}
.dfx-card details{margin-top:8px}.dfx-card summary{cursor:pointer;color:var(--link);font-weight:600;font-size:14px}
.dfx-card details .dfx-kv{margin-top:8px}
.dfx-foot{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;font-size:14px;font-weight:600}
.dfx-side .box{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px;margin-bottom:16px}
.dfx-side h3{font-size:16px;margin:0 0 10px}
.dfx-yr{display:grid;grid-template-columns:44px 1fr 28px;gap:6px;align-items:center;font-size:13px;margin:4px 0}
.dfx-yr i{display:block;height:10px;border-radius:3px;background:var(--brand-2)}
.dfx-sup{list-style:none;margin:0;padding:0;font-size:14px}.dfx-sup li{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dashed var(--line)}
.dfx-sup button{all:unset;cursor:pointer;color:var(--link)}.dfx-sup b{color:var(--muted);font-weight:700}
.dfx-note{font-size:13px;color:var(--muted);margin:0}`;
document.head.appendChild(css);
seg.addEventListener("click",e=>{const b=e.target.closest("[data-dfx]");if(!b)return;go(b.dataset.dfx==="d"?"experts-oak":"experts")});
const yr=x=>+(x.d||"").slice(-4)||0;
const supName=s=>String(s||"").split(/[,–—;]| - /)[0].replace(/\s+/g," ").trim();
const supKey=n=>n.toLowerCase().replace(/[‘’'ʻ`]/g,"").replace(/q/g,"k").replace(/h/g,"x").replace(/ibr[ao]x?[ghx]?im/g,"ibragim").split(" ").slice(0,2).map((w,i)=>i?w.slice(0,4):w).join(" ").replace(/sodik/,"sadik");
function filtered(){const q=norm(st.q);return D.items.filter(x=>(!st.a||x.area===st.a)&&(!st.g||x.deg===st.g)&&(!st.y||String(yr(x))===st.y)&&(!q||norm([x.p,x.topic,x.sup,x.inst,x.ik,x.opp,x.lead,x.reg,(x.codes||[]).join(" ")].join(" ")).includes(q)))}
function card(x){
 const spec=(x.codes||[]).map(c=>c+(SPEC[c]?" — "+SPEC[c]:"")).join("; ")+(x.area!=="materials"&&SUB[x.area]&&(x.codes||[]).includes("05.09.02")?" ("+SUB[x.area]+")":"");
 const kv=(k,v)=>v?`<dt>${t(k)}</dt><dd>${E(v)}</dd>`:"";
 return `<article class="dfx-card a-${E(x.area)}"><div class="dfx-top"><span class="dfx-deg ${E(x.deg)}">${E(x.deg)}</span><span class="dfx-area">${t("dfx_"+x.area)}</span><span>${t("dfx_date")}: <b>${E(x.d)}</b></span>${x.reg?`<span title="${t("dfx_reg")}">${t("dfx_reg")}: <span class="dfx-reg">${E(x.reg)}</span></span>`:""}</div>
 <h3>${E(x.p)}</h3><p class="dfx-topic">«${E(x.topic)}»${x.ru?` <small class="note">(${t("dfx_ru")})</small>`:""}</p>
 <dl class="dfx-kv">${kv("dfx_spec",spec)}${kv("dfx_sup",x.sup)}${kv("dfx_inst",x.inst)}</dl>
 ${(x.ik||x.opp||x.lead)?`<details><summary>${t("dfx_more")}</summary><dl class="dfx-kv">${kv("dfx_ik",x.ik)}${kv("dfx_opp",x.opp)}${kv("dfx_lead_org",x.lead)}</dl></details>`:""}
 <div class="dfx-foot"><a href="${E(x.u)}" target="_blank" rel="noopener">${t("dfx_src")} ↗</a>${x.doc?`<a href="#doc-${E(x.doc)}">${t("dfx_cat")} →</a>`:""}</div></article>`}
function side(){
 const by={};D.items.forEach(x=>{const y=yr(x);if(y)by[y]=(by[y]||0)+1});const ys=Object.keys(by).sort();const mx=Math.max(...Object.values(by));
 const sc={},disp={};D.items.forEach(x=>String(x.sup||"").split(/;/).forEach(part=>{const n=supName(part);if(!n||/fanlari|doktori/i.test(n.split(" ")[0]))return;const k=supKey(n);sc[k]=(sc[k]||0)+1;(disp[k]=disp[k]||{})[n]=(disp[k][n]||0)+1}));
 const top=Object.entries(sc).filter(e=>e[1]>1).map(([k,c])=>[Object.entries(disp[k]).sort((a,b)=>b[1]-a[1])[0][0],c]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,10);
 const cnt=a=>D.items.filter(x=>x.area===a).length;
 return `<div class="box"><h3>${t("dfx_stat_h")}</h3><p style="margin:0 0 8px;font-size:14px">PhD: <b>${D.items.filter(x=>x.deg==="PhD").length}</b> · DSc: <b>${D.items.filter(x=>x.deg==="DSc").length}</b></p>
 <p style="margin:0 0 10px;font-size:14px;color:var(--muted)">${t("dfx_roads")}: <b>${cnt("roads")}</b><br>${t("dfx_bridges")}: <b>${cnt("bridges")}</b><br>${t("dfx_materials")}: <b>${cnt("materials")}</b></p>
 <h3 style="font-size:14px;margin:12px 0 6px">${t("dfx_by_year")}</h3>${ys.map(y=>`<div class="dfx-yr"><span>${y}</span><i style="width:${Math.max(4,by[y]/mx*100)}%"></i><b>${by[y]}</b></div>`).join("")}</div>
 ${top.length?`<div class="box"><h3>${t("dfx_sup_h")}</h3><ul class="dfx-sup">${top.map(([n,c])=>`<li><button type="button" data-dfxq="${E(n)}">${E(n)}</button><b>${c}</b></li>`).join("")}</ul></div>`:""}
 <div class="box"><p class="dfx-note">${t("dfx_note")}</p><p class="dfx-note" style="margin-top:8px">${t("dfx_upd")}: ${E(D.updated||"")} · <a href="https://oak.uz/himoya-elonlari" target="_blank" rel="noopener">oak.uz ↗</a></p></div>`}
function list(){const L=filtered();document.getElementById("dfxCount").textContent=L.length+" "+t("dfx_found");
 document.getElementById("dfxList").innerHTML=L.length?L.map(card).join(""):`<div class="panel" style="text-align:center;color:var(--muted)">${t("dfx_none")}</div>`}
function shell(){
 const years=[...new Set(D.items.map(yr))].filter(Boolean).sort((a,b)=>b-a);
 W.innerHTML=`<p class="dfx-lead">${t("dfx_lead")}</p>
 <div class="chips2" id="dfxA" style="margin:0 0 14px">${["","roads","bridges","materials"].map(a=>`<button type="button" data-a="${a}" class="${st.a===a?"on":""}">${a?t("dfx_"+a):t("dfx_all")} <small>${a?D.items.filter(x=>x.area===a).length:D.items.length}</small></button>`).join("")}</div>
 <div class="dfx-layout"><div><div class="dfx-bar"><input id="dfxQ" type="search" placeholder="${t("dfx_q")}" aria-label="${t("dfx_q")}" value="${E(st.q)}">
 <select id="dfxG" aria-label="${t("dfx_deg")}"><option value="">${t("dfx_deg")}: ${t("dfx_all")}</option><option ${st.g==="PhD"?"selected":""}>PhD</option><option ${st.g==="DSc"?"selected":""}>DSc</option></select>
 <select id="dfxY" aria-label="${t("dfx_year")}"><option value="">${t("dfx_year")}: ${t("dfx_all")}</option>${years.map(y=>`<option ${st.y===String(y)?"selected":""}>${y}</option>`).join("")}</select></div>
 <div class="dfx-count" id="dfxCount"></div><div class="dfx-list" id="dfxList"></div></div><aside class="dfx-side">${side()}</aside></div>`;
 W.querySelector("#dfxA").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;st.a=b.dataset.a;W.querySelectorAll("#dfxA button").forEach(x=>x.classList.toggle("on",x===b));list()});
 W.querySelector("#dfxQ").addEventListener("input",e=>{st.q=e.target.value;list()});
 W.querySelector("#dfxG").addEventListener("change",e=>{st.g=e.target.value;list()});
 W.querySelector("#dfxY").addEventListener("change",e=>{st.y=e.target.value;list()});
 W.querySelector(".dfx-side").addEventListener("click",e=>{const b=e.target.closest("[data-dfxq]");if(!b)return;st.q=b.dataset.dfxq.split(" ")[0];W.querySelector("#dfxQ").value=st.q;list();W.querySelector("#dfxQ").scrollIntoView({behavior:"smooth",block:"center"})});
 list()}
let loading=null;
window.renderDefenses=function(h){
 const on=h==="experts-oak";sec.classList.toggle("oak",on);
 const bs=seg.querySelectorAll("button");bs[0].textContent=t("dfx_tab_p");bs[1].textContent=t("dfx_tab_d")+(D?" ("+D.items.length+")":"");
 bs[0].classList.toggle("on",!on);bs[1].classList.toggle("on",on);bs[0].setAttribute("aria-selected",!on);bs[1].setAttribute("aria-selected",on);
 if(!on)return;
 if(D){shell();return}
 W.innerHTML='<p class="note">…</p>';
 if(!loading)loading=fetch("data/defenses.json?v="+Math.floor(Date.now()/300000)).then(r=>r.json()).then(j=>{D=j;D.items.sort((a,b)=>(b.d||"").split(".").reverse().join("").localeCompare((a.d||"").split(".").reverse().join("")));window.renderDefenses(location.hash.slice(1))}).catch(()=>{W.innerHTML='<p class="note">—</p>'});
};
})();
