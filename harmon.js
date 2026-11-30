/* AvtoyulResurs.uz — «Xalqaro me’yorlarni uyg‘unlashtirish» moduli (#harmon, #harmon-matrix, #harmon-terms, #harmon-pilot, #harmon-project).
   Ma’lumot: data/harmon.json. Pilot davlat — Germaniya. */
(function(){
const L={
uz:{nav_hm:"Xalqaro uyg‘unlashtirish",hm_h:"Xalqaro me’yorlarni uyg‘unlashtirish",hm_t_reg:"Hujjatlar reyestri",hm_t_mx:"Taqqoslash jadvali",hm_t_terms:"Atamalar",hm_t_pilot:"Pilot: RStO 12/24",hm_t_proj:"GER-UZ loyihasi",hm_all:"Barchasi",hm_prio:"Ustuvorlik",hm_ed:"Nashr",hm_ars:"Germaniyada kiritilgan",hm_uz:"O‘zbekistondagi analog",hm_none:"Mahalliy analog yo‘q — bo‘shliq",hm_lic_paid:"Pullik (FGSV)",hm_lic_paid_en:"Pullik · ingliz tarjimasi bor",hm_lic_free:"Bepul",hm_src:"Manbalar",hm_catalog:"Katalogda ochish",hm_q:"Qidirish: RStO, asfalt, grunt…",hm_area:"Yo‘nalish",hm_de:"Germaniya",hm_uzc:"O‘zbekiston",hm_note:"Izoh",hm_watch:"Kuzatiladigan rasmiy manbalar",hm_lic:"Litsenziya",hm_stage:"Holat",hm_docs:"hujjat",hm_gaps:"bo‘shliq",hm_prioN:"ustuvor",hm_crit:"Moslashtirish mezonlari (taklif)",hm_res:"Kutilayotgan natija",hm_steps:"Ish bosqichlari",hm_facts:"Hujjat haqida",hm_vs:"Taqqoslanadigan mahalliy hujjatlar",hm_goal:"Maqsad",hm_mech:"Ishlarni tashkil etish mexanizmi",hm_units:"Bo‘limlar bo‘yicha vazifalar",hm_climate:"O‘zbekiston sharoitida o‘rganiladigan masalalar",hm_legal:"Huquqiy asos",hm_prio_list:"Birinchi bosqich ustuvorliklari",hm_status:"Loyiha holati",hm_cta:"Institut mutaxassislari tahlil natijalarini yuborsa, hujjat holati yangilanadi.",hm_send:"Natija yuborish",hm_lang:""},
ru:{nav_hm:"Международная гармонизация",hm_h:"Гармонизация зарубежных норм",hm_t_reg:"Реестр документов",hm_t_mx:"Сопоставление",hm_t_terms:"Термины",hm_t_pilot:"Пилот: RStO 12/24",hm_t_proj:"Проект GER-UZ",hm_all:"Все",hm_prio:"Приоритет",hm_ed:"Издание",hm_ars:"Введено в Германии",hm_uz:"Аналог в Узбекистане",hm_none:"Местного аналога нет — пробел",hm_lic_paid:"Платный (FGSV)",hm_lic_paid_en:"Платный · есть англ. перевод",hm_lic_free:"Бесплатный",hm_src:"Источники",hm_catalog:"Открыть в каталоге",hm_q:"Поиск: RStO, асфальт, грунт…",hm_area:"Направление",hm_de:"Германия",hm_uzc:"Узбекистан",hm_note:"Примечание",hm_watch:"Отслеживаемые официальные источники",hm_lic:"Лицензия",hm_stage:"Статус",hm_docs:"док.",hm_gaps:"пробелов",hm_prioN:"приоритетных",hm_crit:"Критерии адаптации (предложение)",hm_res:"Ожидаемый результат",hm_steps:"Этапы работы",hm_facts:"О документе",hm_vs:"Сопоставляемые местные документы",hm_goal:"Цель",hm_mech:"Механизм организации работ",hm_units:"Задачи по подразделениям",hm_climate:"Вопросы для изучения в условиях Узбекистана",hm_legal:"Правовая основа",hm_prio_list:"Приоритеты первого этапа",hm_status:"Статус проекта",hm_cta:"Статус документа обновляется по результатам анализа специалистов института.",hm_send:"Отправить результат",hm_lang:"Содержание модуля на узбекском языке."},
en:{nav_hm:"International harmonisation",hm_h:"Harmonising foreign standards",hm_t_reg:"Register",hm_t_mx:"Comparison",hm_t_terms:"Terms",hm_t_pilot:"Pilot: RStO 12/24",hm_t_proj:"GER-UZ project",hm_all:"All",hm_prio:"Priority",hm_ed:"Edition",hm_ars:"Introduced in Germany",hm_uz:"Uzbek counterpart",hm_none:"No local counterpart — gap",hm_lic_paid:"Paid (FGSV)",hm_lic_paid_en:"Paid · English edition",hm_lic_free:"Free",hm_src:"Sources",hm_catalog:"Open in catalogue",hm_q:"Search: RStO, asphalt, soil…",hm_area:"Area",hm_de:"Germany",hm_uzc:"Uzbekistan",hm_note:"Note",hm_watch:"Official sources monitored",hm_lic:"Licence",hm_stage:"Status",hm_docs:"docs",hm_gaps:"gaps",hm_prioN:"priority",hm_crit:"Adaptation criteria (proposal)",hm_res:"Expected output",hm_steps:"Work stages",hm_facts:"About the document",hm_vs:"Local documents compared",hm_goal:"Goal",hm_mech:"How the work is organised",hm_units:"Tasks by department",hm_climate:"Issues to study for Uzbekistan",hm_legal:"Legal basis",hm_prio_list:"First-stage priorities",hm_status:"Project status",hm_cta:"Statuses are updated when the institute’s specialists send their analysis.",hm_send:"Send results",hm_lang:"Module content is in Uzbek."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const LG=()=>{try{return lang||"uz"}catch(e){return "uz"}};
const tt=k=>{const v=(L[LG()]||L.uz)[k];return v!==undefined?v:(L.uz[k]||k)};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TG="https://t.me/Ali_Abduqodirov91";
const SC={planned:"#6b7280",analysis:"#1d4f91",lab:"#8a5a00",draft:"#5b3a99",approved:"#17703f",partial:"#0e7490"};
const css=`.hm-tabs{display:flex;flex-wrap:wrap;gap:6px;border-bottom:2px solid var(--line);margin:6px 0 18px}
.hm-tabs a{padding:10px 14px;font-weight:700;font-size:14.5px;text-decoration:none;color:var(--muted);border-bottom:3px solid transparent;margin-bottom:-2px}
.hm-tabs a.on{color:var(--brand-2);border-color:var(--brand-2)}
.hm-box{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin:0 0 14px;font-size:14.5px;line-height:1.55}
.hm-box.ins{border-left:5px solid #0e7490}.hm-box.lic{border-left:5px solid #c77d12}
.hm-kpi{display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 14px}.hm-kpi div{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 16px;font-size:13.5px;color:var(--muted)}.hm-kpi b{display:block;font-size:22px;color:var(--ink)}
.hm-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}
.hm-bar input{flex:1;min-width:220px;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit}
.hm-grp{margin:18px 0 8px;font-size:17px}
.hm-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:12px}
@media (max-width:520px){.hm-list{grid-template-columns:1fr}}
.hm-d{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;min-width:0}
.hm-top{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px}
.hm-b{font-size:12px;font-weight:700;border-radius:6px;padding:3px 8px;color:#fff}
.hm-b.lic{background:#fff3d6;color:#8a5a00}.hm-b.pr{background:#fde8e6;color:#b42318}
.hm-d h3{margin:2px 0 2px;font-size:17px}.hm-d .de{font-size:13px;color:var(--muted);font-style:italic;margin-bottom:6px}
.hm-d .uzn{font-size:14.5px;font-weight:600;margin-bottom:8px}
.hm-d dl{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:0 0 8px;font-size:13.5px}.hm-d dt{color:var(--muted);font-weight:700}.hm-d dd{margin:0}
.hm-chips{display:flex;flex-wrap:wrap;gap:5px}.hm-chips a,.hm-chips span{font-size:12.5px;border:1px solid var(--line);border-radius:999px;padding:2px 9px;text-decoration:none;font-weight:600}
.hm-chips .gap{border-color:#e5534b;color:#b42318}
.hm-d .nt{font-size:13.5px;color:var(--muted);margin:6px 0}
.hm-d details summary{cursor:pointer;font-weight:700;font-size:13.5px;color:var(--brand-2)}.hm-d ul{font-size:13px;padding-left:18px;margin:4px 0 0}
.hm-tbl{width:100%;border-collapse:collapse;font-size:14px}.hm-tbl th,.hm-tbl td{text-align:left;vertical-align:top;padding:9px 8px;border-bottom:1px solid var(--line)}
.hm-tbl th{font-size:12.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.hm-tbl td:first-child{font-weight:700}
.hm-wrap{overflow-x:auto;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:6px 12px}
.hm-ol{margin:0;padding-left:20px;line-height:1.65;font-size:14.5px}
.hm-tag{display:inline-block;background:#fff3d6;color:#8a5a00;font-weight:700;font-size:13px;border-radius:6px;padding:4px 10px;margin-bottom:10px}
.hm-cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;background:var(--surface);border:1px dashed var(--brand-2);border-radius:12px;padding:14px 18px;margin-top:22px;font-size:14.5px}.hm-cta a{font-weight:700}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
let V=document.getElementById("v-harmon");if(!V){V=document.createElement("section");V.className="view";V.id="v-harmon";main.appendChild(V)}
if(nav&&!nav.querySelector('[data-nav="harmon"]')){const a=document.createElement("a");a.href="#harmon";a.dataset.nav="harmon";a.dataset.i="nav_hm";a.textContent=tt("nav_hm");nav.appendChild(a)}
let P=null;const load=()=>P||(P=fetch(`data/harmon.json?v=${Math.floor(Date.now()/300000)}`).then(r=>r.ok?r.json():{}).catch(()=>({})));
let fGrp="",fQ="";
const nq=c=>c.replace(/^(O‘zMSt EN|O‘zMSt ISO|O‘zMSt|O‘zDSt|ShNQ|QR|GOST)\s*/,"").replace(/\s*\(.*\)$/,"");
const uzChips=a=>a&&a.length?`<div class="hm-chips">${a.map(c=>/^Nizom/.test(c)?`<a href="#labs">${E(c)}</a>`:`<a href="#norms" data-nmq="${E(nq(c))}">${E(c)}</a>`).join("")}</div>`:`<div class="hm-chips"><span class="gap">${E(tt("hm_none"))}</span></div>`;
const srcs=a=>`<ul>${(a||[]).map(s=>`<li><a href="${E(s.u)}" target="_blank" rel="noopener noreferrer">${E(s.t)} ↗</a></li>`).join("")}</ul>`;
const stName=(j,id)=>((j.stages||[]).find(s=>s.id===id)||{}).t||id;
function tabs(cur){const T=[["","hm_t_reg"],["matrix","hm_t_mx"],["terms","hm_t_terms"],["pilot","hm_t_pilot"],["project","hm_t_proj"]];
  return `<nav class="hm-tabs">${T.map(([k,l])=>`<a href="#harmon${k?"-"+k:""}" class="${cur===k?"on":""}">${E(tt(l))}</a>`).join("")}</nav>`}
function reg(j){
  const q=fQ.trim().toLowerCase(),D=(j.docs||[]).filter(d=>(!fGrp||d.grp===fGrp)&&(!q||[d.code,d.de,d.uz,d.note,(d.uzA||[]).join(" ")].join(" ").toLowerCase().includes(q)));
  const all=j.docs||[];
  const k=`<div class="hm-kpi"><div><b>${all.length}</b>${E(tt("hm_docs"))}</div><div><b>${all.filter(d=>d.prio).length}</b>${E(tt("hm_prioN"))}</div><div><b>${all.filter(d=>!(d.uzA||[]).length).length}</b>${E(tt("hm_gaps"))}</div>${(j.stages||[]).filter(s=>all.some(d=>d.stage===s.id)).map(s=>`<div><b style="color:${SC[s.id]}">${all.filter(d=>d.stage===s.id).length}</b>${E(s.t)}</div>`).join("")}</div>`;
  const chips=`<div class="hm-bar">${[["",tt("hm_all")],...(j.groups||[]).map(g=>[g.id,g.t])].map(([id,t])=>`<button type="button" class="chip${fGrp===id?" on":""}" data-hg="${id}">${E(t)}</button>`).join("")}</div><div class="hm-bar"><input id="hmQ" type="search" placeholder="${E(tt("hm_q"))}" value="${E(fQ)}"></div>`;
  const card=d=>`<article class="hm-d" id="hm-${E(d.id)}"><div class="hm-top"><span class="hm-b" style="background:${SC[d.stage]||"#6b7280"}">${E(stName(j,d.stage))}</span><span class="hm-b lic">${E(tt(d.lic==="paid-en"?"hm_lic_paid_en":d.lic==="free"?"hm_lic_free":"hm_lic_paid"))}</span>${d.prio?`<span class="hm-b pr">${E(tt("hm_prio"))}: ${d.prio}</span>`:""}</div>
   <h3>🇩🇪 ${E(d.code)}</h3><div class="de">${E(d.de)}</div><div class="uzn">${E(d.uz)}</div>
   <dl><dt>${E(tt("hm_ed"))}</dt><dd>${E(d.ed)}</dd>${d.intro?`<dt>${E(tt("hm_ars"))}</dt><dd>${E(d.intro)}</dd>`:""}</dl>
   <div style="font-size:12.5px;color:var(--muted);font-weight:700;margin:6px 0 4px">${E(tt("hm_uz"))}</div>${uzChips(d.uzA)}
   ${d.note?`<p class="nt">${E(d.note)}</p>`:""}${d.doc?`<p class="nt"><a href="#doc-${E(d.doc)}">📄 ${E(tt("hm_catalog"))}</a></p>`:""}
   <details><summary>${E(tt("hm_src"))} (${(d.src||[]).length})</summary>${srcs(d.src)}</details></article>`;
  const G=(j.groups||[]).filter(g=>D.some(d=>d.grp===g.id));
  return `<div class="hm-box ins">💡 ${E(j.insight||"")}</div>${k}${chips}${G.map(g=>`<h2 class="hm-grp">${E(g.t)}</h2><div class="hm-list">${D.filter(d=>d.grp===g.id).map(card).join("")}</div>`).join("")}`}
function matrix(j){return `<div class="hm-box">${E(j.disclaimer||"")}</div><div class="hm-wrap"><table class="hm-tbl"><thead><tr><th>${E(tt("hm_area"))}</th><th>🇩🇪 ${E(tt("hm_de"))}</th><th>🇺🇿 ${E(tt("hm_uzc"))}</th><th>${E(tt("hm_note"))}</th></tr></thead><tbody>${(j.matrix||[]).map(r=>`<tr><td>${E(r.a)}</td><td><div class="hm-chips">${r.de.map(c=>`<span>${E(c)}</span>`).join("")}</div></td><td>${uzChips(r.uz)}</td><td style="font-size:13.5px;color:var(--muted)">${E(r.n||"")}</td></tr>`).join("")}</tbody></table></div>`}
function terms(j){return `<div class="hm-wrap"><table class="hm-tbl"><thead><tr><th>Deutsch</th><th>O‘zbekcha</th><th>Русский</th><th>English</th></tr></thead><tbody>${(j.terms||[]).map(x=>`<tr><td>${E(x.de)}</td><td>${E(x.uz)}</td><td>${E(x.ru)}</td><td>${E(x.en)}</td></tr>`).join("")}</tbody></table></div>`}
function pilot(j){const p=j.pilot||{},d=(j.docs||[]).find(x=>x.code===p.code)||{};
  return `<span class="hm-tag">Taklif — institut ilmiy kengashi tomonidan hali tasdiqlanmagan</span>
  <div class="hm-box"><h3 style="margin:0 0 8px">${E(tt("hm_facts"))}</h3><dl style="display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:0">${(p.facts||[]).map(([k,v])=>`<dt style="color:var(--muted);font-weight:700">${E(k)}</dt><dd style="margin:0">${E(v)}</dd>`).join("")}</dl><div style="margin-top:10px">${srcs(d.src)}</div></div>
  <div class="hm-box"><h3 style="margin:0 0 8px">${E(tt("hm_vs"))}</h3>${uzChips(p.vs)}</div>
  <h3>${E(tt("hm_crit"))}</h3><div class="hm-wrap"><table class="hm-tbl"><tbody>${(p.criteria||[]).map(([a,b])=>`<tr><td>${E(a)}</td><td>${E(b)}</td></tr>`).join("")}</tbody></table></div>
  <h3 style="margin-top:18px">${E(tt("hm_steps"))}</h3><div class="hm-box"><ol class="hm-ol">${(p.steps||[]).map(([s,stt])=>`<li>${E(s)} — <b style="color:${SC[stt]}">${E(stName(j,stt))}</b></li>`).join("")}</ol></div>
  <div class="hm-box"><b>${E(tt("hm_res"))}:</b> ${E(p.result||"")}</div>`}
function project(j){const p=j.project||{},pr=(j.docs||[]).filter(d=>d.prio).sort((a,b)=>a.prio-b.prio);
  return `<span class="hm-tag">${E(tt("hm_status"))}: ${E(p.status||"")}</span>
  <h2 style="margin:6px 0">${E(p.name)}</h2><p style="font-size:15.5px;line-height:1.55">${E(p.full)}</p>
  <div class="hm-box"><b>${E(tt("hm_goal"))}:</b> ${E(p.goal)}</div>
  <h3>${E(tt("hm_prio_list"))}</h3><div class="hm-wrap"><table class="hm-tbl"><tbody>${pr.map(d=>`<tr><td>${d.prio}</td><td><a href="#harmon" data-hmgo="${E(d.id)}">${E(d.code)}</a></td><td>${E(d.uz)}</td></tr>`).join("")}</tbody></table></div>
  <h3 style="margin-top:18px">${E(tt("hm_mech"))}</h3><div class="hm-box"><ol class="hm-ol">${(p.mech||[]).map(([a,b])=>`<li><b>${E(a)}</b> — ${E(b)}</li>`).join("")}</ol></div>
  <h3>${E(tt("hm_climate"))}</h3><div class="hm-box"><ul class="hm-ol">${(p.climate||[]).map(x=>`<li>${E(x)}</li>`).join("")}</ul></div>
  <h3>${E(tt("hm_units"))}</h3><div class="hm-wrap"><table class="hm-tbl"><tbody>${(p.units||[]).map(([a,b])=>`<tr><td>${E(a)}</td><td>${E(b)}</td></tr>`).join("")}</tbody></table></div>
  <div class="hm-box" style="margin-top:14px"><b>${E(tt("hm_legal"))}:</b> ${E(p.legal)} <a href="${E(p.legalSrc)}" target="_blank" rel="noopener noreferrer">lex.uz ↗</a></div>`}
window.renderHarmon=function(h){load().then(j=>{
  const sub=(h||"").startsWith("harmon-")?h.slice(7):"";const ln=tt("hm_lang");
  const body=sub==="matrix"?matrix(j):sub==="terms"?terms(j):sub==="pilot"?pilot(j):sub==="project"?project(j):reg(j);
  V.innerHTML=`<div class="page-h"><div class="crumbs"><a href="#home">${E(t("nav_home"))}</a> / <span>${E(tt("hm_h"))}</span></div><h1>${E(tt("hm_h"))}</h1><p>${E(j.intro||"")}</p>${ln?`<p style="color:var(--muted);font-size:13.5px">${E(ln)}</p>`:""}</div>
  <div class="hm-box lic">⚖️ ${E(j.license||"")}</div>${tabs(sub)}${body}
  <h3 style="margin-top:24px">${E(tt("hm_watch"))}</h3><div class="hm-box">${srcs(j.watch)}</div>
  <div class="hm-cta"><span>${E(tt("hm_cta"))}</span><a href="${TG}" target="_blank" rel="noopener noreferrer">${E(tt("hm_send"))} →</a></div>`;
  const inp=document.getElementById("hmQ");if(inp)inp.oninput=()=>{fQ=inp.value;const p=inp.selectionStart;window.renderHarmon(h);setTimeout(()=>{const i=document.getElementById("hmQ");if(i){i.focus();try{i.setSelectionRange(p,p)}catch(e){}}},0)};
  V.onclick=e=>{const b=e.target.closest("[data-hg]");if(b){fGrp=b.dataset.hg;window.renderHarmon(h);return}
    const g=e.target.closest("[data-hmgo]");if(g){e.preventDefault();fGrp="";fQ="";location.hash="#harmon";setTimeout(()=>{const c=document.getElementById("hm-"+g.dataset.hmgo);if(c)c.scrollIntoView({behavior:"smooth",block:"center"})},400)}};
})};
})();
