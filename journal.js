/* AvtoyulResurs.uz — «Yangi O‘zbekistonda yillar va yo‘llar» jurnali (#journal, #journal-<id>).
   Ma’lumot: data/journal.json; muqovalar img/journal/, PDF fayllar journal/ papkasida. */
(function(){
const L={
uz:{nav_jr:"Jurnal",jr_h:"Jurnal",jr_issues:"Jurnal sonlari",jr_type:"Turi",jr_pub:"Nashr etuvchi",jr_freq:"Davriyligi",jr_lang:"Tili",jr_no:"son",jr_read:"O‘qish (PDF)",jr_dl:"Yuklab olish",jr_soon:"PDF tez orada joylanadi",jr_toc:"Mundarija",jr_back:"Barcha sonlar",jr_pages:"bet",jr_q:["I chorak","II chorak","III chorak","IV chorak"],jr_next:"Keyingi son",jr_send:"Jurnalga maqola yoki taklif yuborish",jr_none:"Son topilmadi."},
ru:{nav_jr:"Журнал",jr_h:"Журнал",jr_issues:"Номера журнала",jr_type:"Тип",jr_pub:"Издатель",jr_freq:"Периодичность",jr_lang:"Язык",jr_no:"номер",jr_read:"Читать (PDF)",jr_dl:"Скачать",jr_soon:"PDF скоро будет размещён",jr_toc:"Содержание",jr_back:"Все номера",jr_pages:"стр.",jr_q:["I квартал","II квартал","III квартал","IV квартал"],jr_next:"Следующий номер",jr_send:"Отправить статью или предложение в журнал",jr_none:"Номер не найден."},
en:{nav_jr:"Journal",jr_h:"Journal",jr_issues:"Issues",jr_type:"Type",jr_pub:"Publisher",jr_freq:"Frequency",jr_lang:"Language",jr_no:"issue",jr_read:"Read (PDF)",jr_dl:"Download",jr_soon:"PDF coming soon",jr_toc:"Contents",jr_back:"All issues",jr_pages:"pages",jr_q:["Q1","Q2","Q3","Q4"],jr_next:"Next issue",jr_send:"Send an article or proposal to the journal",jr_none:"Issue not found."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const LG=()=>{try{return lang||"uz"}catch(e){return "uz"}};
const tt=k=>{const v=(L[LG()]||L.uz)[k];return v!==undefined?v:(L.uz[k]||k)};
const tx=o=>o==null?"":typeof o==="string"?o:(o[LG()]||o.uz||"");
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TG="https://t.me/Ali_Abduqodirov91";
const css=`.jr-head{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:22px;align-items:start;margin-bottom:22px}
@media (max-width:820px){.jr-head{grid-template-columns:1fr}}
.jr-meta{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin:0}
.jr-meta div{padding:7px 0;border-bottom:1px solid var(--line)}.jr-meta div:last-child{border:0}
.jr-meta dt{font-size:12.5px;color:var(--muted);font-weight:700}.jr-meta dd{margin:2px 0 0;font-size:14.5px;font-weight:600}
.jr-year{margin:20px 0 10px;font-size:18px}
.jr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px}
.jr-card{display:block;color:var(--ink);text-decoration:none}
.jr-card img{display:block;width:100%;aspect-ratio:1803/2576;object-fit:cover;border-radius:8px;border:1px solid var(--line);box-shadow:0 6px 18px rgba(0,0,0,.12);transition:transform .15s}
.jr-card:hover img{transform:translateY(-3px)}
.jr-card b{display:block;margin-top:10px;font-size:15px}.jr-card small{color:var(--muted);font-size:13px}
.jr-slot{display:flex;align-items:center;justify-content:center;text-align:center;aspect-ratio:1803/2576;border:2px dashed var(--line);border-radius:8px;color:var(--muted);font-size:14px;padding:12px}
.jr-issue{display:grid;grid-template-columns:340px minmax(0,1fr);gap:28px;align-items:start}
@media (max-width:760px){.jr-issue{grid-template-columns:1fr}}
.jr-issue img{width:100%;border-radius:10px;border:1px solid var(--line);box-shadow:0 10px 28px rgba(0,0,0,.15)}
.jr-btns{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.jr-btns a{display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:8px;font-weight:700;text-decoration:none;background:var(--brand-2);color:#fff}
.jr-btns a.sec{background:var(--surface);color:var(--brand-2);border:1px solid var(--brand-2)}
.jr-soon{display:inline-block;padding:10px 16px;border-radius:8px;background:var(--surface);border:1px dashed var(--line);color:var(--muted);font-weight:600}
.jr-toc{list-style:none;padding:0;margin:8px 0 0}.jr-toc li{display:flex;gap:12px;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line);font-size:14.5px}
.jr-toc li span:last-child{color:var(--muted);white-space:nowrap}
.jr-cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;background:var(--surface);border:1px dashed var(--brand-2);border-radius:12px;padding:14px 18px;margin-top:26px;font-size:14.5px}.jr-cta a{font-weight:700}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
let V=document.getElementById("v-journal");if(!V){V=document.createElement("section");V.className="view";V.id="v-journal";main.appendChild(V)}
if(nav&&!nav.querySelector('[data-nav="journal"]')){const a=document.createElement("a");a.href="#journal";a.dataset.nav="journal";a.dataset.i="nav_jr";a.textContent=tt("nav_jr");nav.appendChild(a)}
let P=null;const load=()=>P||(P=fetch(`data/journal.json?v=${Math.floor(Date.now()/300000)}`).then(r=>r.ok?r.json():{}).catch(()=>({})));
const crumbs=extra=>`<div class="crumbs"><a href="#home">${E(t("nav_home"))}</a> / ${extra?`<a href="#journal">${E(tt("jr_h"))}</a> / <span>${E(extra)}</span>`:`<span>${E(tt("jr_h"))}</span>`}</div>`;
const label=i=>`№${i.no}/${i.year}`;
const qName=i=>tt("jr_q")[(i.no-1)%4]+" "+i.year;
const pdfBtns=i=>i.pdf?`<a href="${E(i.pdf)}" target="_blank" rel="noopener">📖 ${E(tt("jr_read"))}</a><a class="sec" href="${E(i.pdf)}" download>⬇ ${E(tt("jr_dl"))}</a>`:`<span class="jr-soon">${E(tt("jr_soon"))}</span>`;
window.renderJournal=function(h){load().then(j=>{
  const m=j.meta||{},iss=(j.issues||[]).slice().sort((a,b)=>b.year-a.year||b.no-a.no);
  const id=(h||"").startsWith("journal-")?h.slice(8):"";
  if(id){const i=iss.find(x=>x.id===id);
    if(!i){V.innerHTML=`<div class="page-h">${crumbs("")}<h1>${E(tt("jr_h"))}</h1><p>${E(tt("jr_none"))}</p></div>`;return}
    V.innerHTML=`<div class="page-h">${crumbs(label(i))}</div><div class="jr-issue"><img src="${E(i.cover)}" alt="${E(m.title)} ${E(label(i))}"><div>
      <p style="color:var(--muted);font-weight:700;margin:0">${E(tx(m.type))}</p><h1 style="margin:6px 0">${E(m.title)}</h1><h2 style="margin:0 0 6px;font-size:20px">${E(label(i))} · ${E(qName(i))}</h2>
      ${i.pages?`<p style="color:var(--muted)">${i.pages} ${E(tt("jr_pages"))}</p>`:""}<div class="jr-btns">${pdfBtns(i)}</div>
      ${i.toc&&i.toc.length?`<h3>${E(tt("jr_toc"))}</h3><ul class="jr-toc">${i.toc.map(x=>`<li><span>${E(x.t)}${x.a?` — <i>${E(x.a)}</i>`:""}</span><span>${x.p?E(x.p):""}</span></li>`).join("")}</ul>`:""}
      <p style="margin-top:22px"><a href="#journal">← ${E(tt("jr_back"))}</a></p></div></div>`;
    window.scrollTo(0,0);return}
  const years=[...new Set(iss.map(i=>i.year))];
  const last=iss[0],nxt=last?{no:last.no%4+1,year:last.no===4?last.year+1:last.year}:null;
  V.innerHTML=`<div class="page-h">${crumbs("")}</div><div class="jr-head"><div><p style="color:var(--muted);font-weight:700;margin:0">${E(tx(m.type))}</p><h1 style="margin:6px 0 10px">${E(m.title)}</h1><p>${E(tx(m.about))}</p></div>
    <dl class="jr-meta"><div><dt>${E(tt("jr_pub"))}</dt><dd>${E(tx(m.publisher))}</dd></div><div><dt>${E(tt("jr_freq"))}</dt><dd>${E(tx(m.freq))}</dd></div><div><dt>${E(tt("jr_lang"))}</dt><dd>${E(tx(m.lang))}</dd></div></dl></div>
    <h2>${E(tt("jr_issues"))}</h2>
    ${years.map((y,k)=>`<h3 class="jr-year">${y}</h3><div class="jr-grid">${iss.filter(i=>i.year===y).map(i=>`<a class="jr-card" href="#journal-${E(i.id)}"><img loading="lazy" src="${E(i.thumb||i.cover)}" alt="${E(label(i))}"><b>${E(label(i))}</b><small>${E(qName(i))}</small></a>`).join("")}</div>`).join("")}
    <div class="jr-cta"><span>${E(tt("jr_send"))}</span><a href="${TG}" target="_blank" rel="noopener noreferrer">Telegram →</a></div>`;
})};
})();
