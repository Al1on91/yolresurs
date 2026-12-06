/* AvtoyulResurs.uz — «Ilg‘or texnologiyalar reyestri» (#tech) va «Sinov laboratoriyalari» (#labs).
   Ma’lumot: data/tech.json, data/labs.json. */
(function(){
const L={
uz:{nav_tech:"Ilg‘or texnologiyalar",tech_h:"Ilg‘or texnologiyalar reyestri",tech_p:"O‘zbekiston yo‘l sohasida qo‘llanilayotgan, sinovdan o‘tayotgan yoki taklif qilingan yangi texnologiyalar va materiallar. Har bir yozuvda holati, qayerda qo‘llanilgani va manbalari ko‘rsatilgan.",tech_q:"Qidirish: sement-beton, bitum, plastik…",tech_all:"Barchasi",
 st_applied:"Joriy etilgan",st_normed:"Me’yorlashtirilgan",st_pilot:"Sinovda",st_research:"Ilmiy tadqiqot",st_proposal:"Taklif / muzokara",
 tc_pave:"Qoplamalar",tc_repair:"Ta’mirlash",tc_earth:"Yer ishlari",tc_material:"Materiallar",tc_digital:"Raqamli",tc_safety:"Xavfsizlik",
 tech_where:"Qayerda va qanday",tech_norms:"Me’yoriy hujjatlar",tech_src:"Manbalar",tech_none:"Bu filtr bo‘yicha yozuv yo‘q.",tech_add:"Institutda yoki tashkilotingizda sinalgan texnologiya bormi? Ma’lumot va natijalarni yuboring — manbasi bilan reyestrga qo‘shamiz.",tech_send:"Ma’lumot yuborish",tech_cnt:"ta texnologiya",
 nav_labs:"Sinov laboratoriyalari",labs_h:"Sinov laboratoriyalari",labs_p:"Avtomobil yo‘llari qurilishi, rekonstruksiyasi va ta’mirida laboratoriya nazorati qanday tashkil etiladi: yangi nizom talablari, qaysi ishda qaysi ko‘rsatkich qancha tez-tezlikda sinaladi va sohadagi sinov tashkilotlari.",labs_reg:"Amaldagi tartib",labs_rules:"Asosiy qoidalar",labs_tests:"Ishlar turi bo‘yicha sinovlar (nizomning 1-ilovasi)",labs_w:"Ish turi",labs_k:"Nazorat ko‘rsatkichlari",labs_f:"Davriylik",labs_n:"Standartlar",labs_samp:"Namuna olish va zichlash talablari",labs_orgs:"Sinov va nazorat tashkilotlari",labs_add:"Laboratoriyangiz ro‘yxatda bo‘lishini xohlaysizmi? Akkreditatsiya sohasi, sinovlar ro‘yxati, uskunalar va aloqa ma’lumotlarini yuboring.",labs_lang:""},
ru:{nav_tech:"Передовые технологии",tech_h:"Реестр передовых технологий",tech_p:"Новые технологии и материалы, применяемые, испытываемые или предлагаемые в дорожной отрасли Узбекистана: статус, где применены и источники.",tech_q:"Поиск: цементобетон, битум, пластик…",tech_all:"Все",
 st_applied:"Внедрено",st_normed:"Нормировано",st_pilot:"Испытывается",st_research:"Исследование",st_proposal:"Предложение / переговоры",
 tc_pave:"Покрытия",tc_repair:"Ремонт",tc_earth:"Земляные работы",tc_material:"Материалы",tc_digital:"Цифровые",tc_safety:"Безопасность",
 tech_where:"Где и как",tech_norms:"Нормативные документы",tech_src:"Источники",tech_none:"По этому фильтру записей нет.",tech_add:"Ваша организация испытала новую технологию? Пришлите данные и результаты — добавим в реестр со ссылкой на источник.",tech_send:"Отправить данные",tech_cnt:"технологий",
 nav_labs:"Испытательные лаборатории",labs_h:"Испытательные лаборатории",labs_p:"Как организован лабораторный контроль при строительстве, реконструкции и ремонте автодорог: требования нового положения, какие показатели и как часто испытываются, и испытательные организации отрасли.",labs_reg:"Действующий порядок",labs_rules:"Основные правила",labs_tests:"Испытания по видам работ (приложение 1)",labs_w:"Вид работ",labs_k:"Контролируемые показатели",labs_f:"Периодичность",labs_n:"Стандарты",labs_samp:"Отбор проб и требования к уплотнению",labs_orgs:"Испытательные и контрольные организации",labs_add:"Хотите добавить свою лабораторию? Пришлите область аккредитации, перечень испытаний, оборудование и контакты.",labs_lang:"Содержание страницы на узбекском языке."},
en:{nav_tech:"Advanced technologies",tech_h:"Advanced technologies register",tech_p:"New road technologies and materials applied, being tested or proposed in Uzbekistan, with status, where they were used, and sources.",tech_q:"Search: concrete, bitumen, plastic…",tech_all:"All",
 st_applied:"Applied",st_normed:"Standardised",st_pilot:"Being tested",st_research:"Research",st_proposal:"Proposal / talks",
 tc_pave:"Pavements",tc_repair:"Repair",tc_earth:"Earthworks",tc_material:"Materials",tc_digital:"Digital",tc_safety:"Safety",
 tech_where:"Where and how",tech_norms:"Standards",tech_src:"Sources",tech_none:"No entries for this filter.",tech_add:"Has your organisation tested a new technology? Send the data and results and we will add it with its source.",tech_send:"Send information",tech_cnt:"technologies",
 nav_labs:"Testing laboratories",labs_h:"Testing laboratories",labs_p:"How laboratory control works in road construction, reconstruction and repair: the new regulation, which indicators are tested how often, and the sector’s testing organisations.",labs_reg:"Current procedure",labs_rules:"Key rules",labs_tests:"Tests by type of work (Annex 1)",labs_w:"Type of work",labs_k:"Indicators",labs_f:"Frequency",labs_n:"Standards",labs_samp:"Sampling and compaction requirements",labs_orgs:"Testing and control organisations",labs_add:"Want your laboratory listed? Send its accreditation scope, tests, equipment and contacts.",labs_lang:"Page content is in Uzbek."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return (L.uz[k]||k)}};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TG="https://t.me/Ali_Abduqodirov91";
const css=`.tc-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 10px}
.tc-bar input{flex:1;min-width:220px;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit}
.tc-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:14px;margin-top:8px}
@media (max-width:520px){.tc-list{grid-template-columns:1fr}}
.tc{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;min-width:0}
.tc-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12.5px;font-weight:700;margin-bottom:6px}
.tc-st{border-radius:6px;padding:3px 8px}.s-applied{background:#e1f5ea;color:#17703f}.s-normed{background:#e3efff;color:#1d4f91}.s-pilot{background:#fff3d6;color:#8a5a00}.s-research{background:#efe7fb;color:#5b3a99}.s-proposal{background:#f1f1f1;color:#555}
:root[data-mode="dark"] .tc-st{filter:brightness(.9) saturate(1.2)}
.tc-cat,.tc-yr{color:var(--muted)}
.tc h3{margin:2px 0 8px;font-size:17px}.tc p{margin:0 0 8px;font-size:14.5px;line-height:1.55}
.tc h4{margin:10px 0 4px;font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.tc ul{margin:0;padding-left:18px;font-size:14px;line-height:1.5}
.tc-n{display:flex;flex-wrap:wrap;gap:6px}.tc-n a{font-size:12.5px;border:1px solid var(--line);border-radius:999px;padding:3px 10px;text-decoration:none;font-weight:600}
.tc details summary{cursor:pointer;font-weight:700;font-size:14px;color:var(--brand-2);margin-top:8px}
.tc-cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;background:var(--surface);border:1px dashed var(--brand-2);border-radius:12px;padding:14px 18px;margin:22px 0 0;font-size:14.5px}
.tc-cta a{font-weight:700;white-space:nowrap}
.lb-meta{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:10px 0 14px}
.lb-meta div{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 14px}.lb-meta dt{font-size:12.5px;color:var(--muted);font-weight:700}.lb-meta dd{margin:4px 0 0;font-size:14.5px;font-weight:600}
.lb-box{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:0 0 16px}
.lb-box ol,.lb-box ul{margin:0;padding-left:20px;line-height:1.6;font-size:14.5px}
.lb-tbl{width:100%;border-collapse:collapse;font-size:14px}.lb-tbl th,.lb-tbl td{text-align:left;vertical-align:top;padding:9px 8px;border-bottom:1px solid var(--line)}
.lb-tbl th{font-size:12.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.lb-tbl td:first-child{font-weight:700;min-width:180px}.lb-tbl td:nth-child(3){white-space:nowrap}
.lb-wrap{overflow-x:auto}
.lb-orgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.lb-org{display:block;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;color:var(--ink);text-decoration:none}.lb-org:hover{border-color:var(--brand-2)}
.lb-org b{display:block;font-size:15px;margin-bottom:6px}.lb-org span{font-size:14px;color:var(--muted)}
.lb-src{font-size:13.5px;padding-left:18px;margin:8px 0 0}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
const mkView=id=>{let v=document.getElementById("v-"+id);if(!v){v=document.createElement("section");v.className="view";v.id="v-"+id;main.appendChild(v)}return v};
const vT=mkView("tech"),vL=mkView("labs");
[["tech","nav_tech"],["labs","nav_labs"]].forEach(([k,i])=>{if(nav&&!nav.querySelector(`[data-nav="${k}"]`)){const a=document.createElement("a");a.href="#"+k;a.dataset.nav=k;a.dataset.i=i;a.textContent=tt(i);nav.appendChild(a)}});
const J={};const load=n=>J[n]||(J[n]=fetch(`data/${n}.json?v=${Math.floor(Date.now()/300000)}`).then(r=>r.ok?r.json():{}).catch(()=>({})));
const hdr=(h,p)=>{const ln=tt("labs_lang");return `<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt(h))}</span></div><h1>${E(tt(h))}</h1><p>${E(tt(p))}</p>${ln?`<p style="color:var(--muted);font-size:13.5px">${E(ln)}</p>`:""}</div>`};
const nq=c=>c.replace(/^(GOST R|GOST|O‘zDSt|O'zDSt)\s*/,"");
const normChips=a=>`<div class="tc-n">${a.map(c=>`<a href="#norms" data-nmq="${E(nq(c))}">${E(c)}</a>`).join("")}</div>`;
const srcList=a=>`<ul class="lb-src">${(a||[]).map(x=>`<li><a href="${E(x.u)}" target="_blank" rel="noopener noreferrer">${E(x.t)} ↗</a></li>`).join("")}</ul>`;
const cta=k=>`<div class="tc-cta"><span>${E(tt(k))}</span><a href="${TG}" target="_blank" rel="noopener noreferrer">${E(tt("tech_send"))} →</a></div>`;

/* ---------- Texnologiyalar ---------- */
let tSt="",tQ="";
window.renderTech=function(){load("tech").then(j=>{
  const items=j.items||[],q=tQ.trim().toLowerCase(),order=["applied","normed","pilot","research","proposal"];
  const r=items.filter(x=>(!tSt||x.st===tSt)&&(!q||[x.title,x.what,(x.where||[]).join(" "),(x.norms||[]).join(" ")].join(" ").toLowerCase().includes(q)))
    .sort((a,b)=>(!!b.rec-!!a.rec)||order.indexOf(a.st)-order.indexOf(b.st));
  const chips=[["",tt("tech_all")+` (${items.length})`],...order.filter(s=>items.some(x=>x.st===s)).map(s=>[s,tt("st_"+s)+` (${items.filter(x=>x.st===s).length})`])];
  vT.innerHTML=hdr("tech_h","tech_p")+`<div class="tc-bar">${chips.map(([k,l])=>`<button type="button" class="chip${tSt===k?" on":""}" data-tst="${k}">${E(l)}</button>`).join("")}</div>
  <div class="tc-bar"><input id="techQ" type="search" placeholder="${E(tt("tech_q"))}" value="${E(tQ)}"></div>
  ${r.length?`<div class="tc-list">${r.map(x=>`<article class="tc" id="tech-${E(x.id)}"><div class="tc-top">${x.rec?`<span class="tag rec">★ ${E(tt("rec_b"))}</span>`:""}<span class="tc-st s-${E(x.st)}">${E(tt("st_"+x.st))}</span><span class="tc-cat">${E(tt("tc_"+x.cat))}</span><span class="tc-yr">· ${E(x.year)}</span></div>${x.rec&&x.recWhy?`<span class="rec-why">${E(x.recWhy)}</span>`:""}
    <h3>${E(x.title)}</h3><p>${E(x.what)}</p>
    ${x.where&&x.where.length?`<h4>${E(tt("tech_where"))}</h4><ul>${x.where.map(w=>`<li>${E(w)}</li>`).join("")}</ul>`:""}
    ${x.norms&&x.norms.length?`<h4>${E(tt("tech_norms"))}</h4>${normChips(x.norms)}`:""}
    <details><summary>${E(tt("tech_src"))} (${(x.src||[]).length})</summary>${srcList(x.src)}</details></article>`).join("")}</div>`:`<p>${E(tt("tech_none"))}</p>`}
  ${cta("tech_add")}`;
  const inp=document.getElementById("techQ");inp.oninput=()=>{tQ=inp.value;const p=inp.selectionStart;window.renderTech();setTimeout(()=>{const i=document.getElementById("techQ");if(i){i.focus();try{i.setSelectionRange(p,p)}catch(e){}}},0)};
  vT.onclick=e=>{const b=e.target.closest("[data-tst]");if(b){tSt=b.dataset.tst;window.renderTech()}};
})};

/* ---------- Laboratoriyalar ---------- */
window.renderLabs=function(){load("labs").then(j=>{
  const g=j.reg||{};
  vL.innerHTML=hdr("labs_h","labs_p")+`
  <h2>${E(tt("labs_reg"))}</h2><div class="lb-box"><b style="font-size:16px">${E(g.title||"")}</b>
  <dl class="lb-meta">${(g.meta||[]).map(([k,v])=>`<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join("")}</dl>
  <h3 style="margin:6px 0 8px;font-size:15px">${E(tt("labs_rules"))}</h3><ol>${(g.rules||[]).map(x=>`<li>${E(x)}</li>`).join("")}</ol>${srcList(g.src)}</div>
  <h2>${E(tt("labs_tests"))}</h2><div class="lb-box lb-wrap"><table class="lb-tbl"><thead><tr><th>${E(tt("labs_w"))}</th><th>${E(tt("labs_k"))}</th><th>${E(tt("labs_f"))}</th><th>${E(tt("labs_n"))}</th></tr></thead><tbody>
  ${(j.tests||[]).map(x=>`<tr><td>${E(x.w)}</td><td>${E(x.k)}</td><td>${E(x.f)}</td><td>${normChips(x.n)}</td></tr>`).join("")}</tbody></table></div>
  <h2>${E(tt("labs_samp"))}</h2><div class="lb-box"><ul>${(j.sampling||[]).map(x=>`<li>${E(x)}</li>`).join("")}</ul></div>
  <h2>${E(tt("labs_orgs"))}</h2><div class="lb-orgs">${(j.orgs||[]).map(o=>`<a class="lb-org" href="${E(o.u)}" target="_blank" rel="noopener noreferrer"><b>${E(o.n)}</b><span>${E(o.d)}</span></a>`).join("")}</div>
  ${cta("labs_add")}`;
})};
})();
