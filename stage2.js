/* AvtoyulResurs.uz — «Nima o‘zgardi» (#changes) va «Yo‘l ensiklopediyasi» (#ency, #ency-<id>) bo‘limlari.
   Ma’lumot: data/changes.json, data/ency.json (haftalik vazifalar yangilaydi). */
(function(){
const L={
uz:{nav_chg:"Nima o‘zgardi",chg_h:"Nima o‘zgardi",chg_p:"Me’yoriy hujjatlar yangilanganda shu yerda ko‘rasiz: qaysi hujjat qaysining o‘rnini bosdi, qachondan amalda va asosiy o‘zgarishlar nima. O‘zbekiston me’yorlari va xorijiy standartlar alohida filtrlanadi.",chg_all:"Barchasi",chg_uz:"O‘zbekiston",chg_fx:"Xorijiy",chg_k_pending:"Qabul qilingan, hali kuchga kirmagan",chg_eff:"Kuchga kirishi",chg_still:"hozircha amalda",chg_k_replaced:"Almashtirildi",chg_k_amended:"O‘zgartirildi",chg_k_new:"Yangi",chg_k_cancelled:"Bekor qilindi",chg_k_updating:"Yangilanmoqda",chg_src:"Manba",chg_doc:"Katalogda ochish",chg_reg:"Reyestrda",chg_none:"Bu filtr bo‘yicha o‘zgarish yo‘q.",chg_upd:"Yangilangan",chg_cnt:"ta o‘zgarish",chg_lang:"",
 nav_ency:"Yo‘l ensiklopediyasi",ency_h:"Yo‘l ensiklopediyasi",ency_p:"Yo‘l sohasidagi tashkilotlar, me’yorlar tizimlari va qonunchilik haqida qisqa maqolalar. Har bir dalil manbasi bilan berilgan.",ency_q:"Maqola qidirish: BASt, asfalt, qonun…",ency_org:"Tashkilotlar",ency_norm:"Me’yorlar tizimi",ency_law:"Qonunchilik",ency_tech:"Texnologiyalar",ency_src:"Manbalar",ency_facts:"Qisqacha",ency_more:"Boshqa maqolalar",ency_back:"Barcha maqolalar",ency_none:"Maqola topilmadi.",ency_lang:""},
ru:{nav_chg:"Что изменилось",chg_h:"Что изменилось",chg_p:"Здесь видно, как обновляются нормативные документы: какой документ что заменил, с какой даты действует и что изменилось. Узбекские нормы и зарубежные стандарты фильтруются отдельно.",chg_all:"Все",chg_uz:"Узбекистан",chg_fx:"Зарубежные",chg_k_pending:"Принят, ещё не вступил в силу",chg_eff:"Вступает в силу",chg_still:"пока действует",chg_k_replaced:"Заменён",chg_k_amended:"Изменён",chg_k_new:"Новый",chg_k_cancelled:"Отменён",chg_k_updating:"Обновляется",chg_src:"Источник",chg_doc:"Открыть в каталоге",chg_reg:"В реестре",chg_none:"Изменений по этому фильтру нет.",chg_upd:"Обновлено",chg_cnt:"изменений",chg_lang:"Описания изменений даны на узбекском языке.",
 nav_ency:"Дорожная энциклопедия",ency_h:"Дорожная энциклопедия",ency_p:"Короткие статьи об организациях, системах норм и законодательстве дорожной отрасли — каждый факт со ссылкой на источник.",ency_q:"Поиск статьи: BASt, асфальт, закон…",ency_org:"Организации",ency_norm:"Системы норм",ency_law:"Законодательство",ency_tech:"Технологии",ency_src:"Источники",ency_facts:"Кратко",ency_more:"Другие статьи",ency_back:"Все статьи",ency_none:"Статья не найдена.",ency_lang:"Статьи написаны на узбекском языке."},
en:{nav_chg:"What changed",chg_h:"What changed",chg_p:"See how standards are updated: which document replaced which, from what date it applies, and what changed. Uzbek norms and foreign standards are filtered separately.",chg_all:"All",chg_uz:"Uzbekistan",chg_fx:"Foreign",chg_k_pending:"Adopted, not yet in force",chg_eff:"Takes effect",chg_still:"still in force for now",chg_k_replaced:"Replaced",chg_k_amended:"Amended",chg_k_new:"New",chg_k_cancelled:"Cancelled",chg_k_updating:"Being updated",chg_src:"Source",chg_doc:"Open in catalog",chg_reg:"In register",chg_none:"No changes for this filter.",chg_upd:"Updated",chg_cnt:"changes",chg_lang:"Change descriptions are in Uzbek.",
 nav_ency:"Road encyclopedia",ency_h:"Road encyclopedia",ency_p:"Short articles on road-sector organisations, standards systems and legislation, every fact with a source.",ency_q:"Search articles: BASt, asphalt, law…",ency_org:"Organisations",ency_norm:"Standards systems",ency_law:"Legislation",ency_tech:"Technologies",ency_src:"Sources",ency_facts:"At a glance",ency_more:"More articles",ency_back:"All articles",ency_none:"Article not found.",ency_lang:"Articles are written in Uzbek."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return (L.uz[k]||k)}};
const E=s=>{try{return esc(s)}catch(e){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}};
const css=`.chg-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 18px}
.chg-bar input{flex:1;min-width:220px;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit}
.chip{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.chip.on{background:var(--brand-2);border-color:var(--brand-2);color:#fff}
.chg-list{display:flex;flex-direction:column;gap:12px}
.chg{display:grid;grid-template-columns:118px minmax(0,1fr);gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.chg-date{font-weight:700;font-size:15px}.chg-date small{display:block;color:var(--muted);font-weight:600;font-size:12.5px;margin-top:6px}
.chg-k{display:inline-block;font-size:12px;font-weight:700;border-radius:6px;padding:3px 8px;margin-bottom:8px}
.chg-eff{font-size:13px;color:var(--muted);margin-left:6px}.k-pending{background:#efe6ff;color:#5b34a8}.k-replaced{background:#e3efff;color:#1d4f91}.k-amended{background:#fff3d6;color:#8a5a00}.k-new{background:#e1f5ea;color:#17703f}.k-cancelled{background:#fde4e4;color:#a02121}.k-updating{background:#efe7fb;color:#5b3a99}
:root[data-mode="dark"] .chg-k{filter:brightness(.9) saturate(1.2)}
.chg-codes{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:16px}.chg-codes s{color:var(--muted)}.chg-codes b{color:var(--ink)}
.chg-title{color:var(--muted);margin:4px 0 8px;font-size:14.5px}
.chg ul{margin:0 0 10px;padding-left:18px;font-size:14.5px;line-height:1.5}
.chg-links{display:flex;flex-wrap:wrap;gap:14px;font-size:14px;font-weight:700}.chg-links a{text-decoration:none}
.cfl svg{width:20px;height:14px;border-radius:2px;vertical-align:-2px;box-shadow:0 0 0 1px rgba(0,0,0,.12);margin-right:6px}
@media (max-width:640px){.chg{grid-template-columns:1fr;gap:6px}}
.ency-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.ency-card{display:block;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;color:var(--ink);text-decoration:none}
.ency-card:hover{border-color:var(--brand-2)}.ency-card h3{margin:6px 0 8px;font-size:17px}.ency-card p{margin:0;color:var(--muted);font-size:14px;line-height:1.5}
.ency-cat{font-size:12px;font-weight:700;color:var(--brand-2);text-transform:uppercase;letter-spacing:.06em}
.ency-art{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:28px;align-items:start}
.ency-art .lead{font-size:17px;line-height:1.6;font-weight:500}.ency-art p{line-height:1.7;font-size:15.5px}
.ency-side{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;position:sticky;top:96px}
.ency-side dl{margin:0;display:grid;gap:10px}.ency-side dt{font-size:12.5px;color:var(--muted);font-weight:700}.ency-side dd{margin:0;font-size:14.5px}
.ency-src{font-size:14px;padding-left:18px}.ency-tags{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}.ency-tags span{font-size:12.5px;border:1px solid var(--line);border-radius:999px;padding:3px 10px;color:var(--muted)}
@media (max-width:900px){.ency-art{grid-template-columns:1fr}.ency-side{position:static}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const main=document.querySelector("main.wrap"), nav=document.querySelector("nav.main");
const mkView=id=>{let v=document.getElementById("v-"+id);if(!v){v=document.createElement("section");v.className="view";v.id="v-"+id;main.appendChild(v)}return v};
const vC=mkView("changes"), vE=mkView("ency");
const mkNav=(k,i)=>{if(nav&&!nav.querySelector(`[data-nav="${k}"]`)){const a=document.createElement("a");a.href="#"+k;a.dataset.nav=k;a.dataset.i=i;a.textContent=tt(i);nav.appendChild(a)}};
mkNav("changes","nav_chg");mkNav("ency","nav_ency");

const ver=()=>Math.floor(Date.now()/300000);
const J={};const load=n=>J[n]||(J[n]=fetch(`data/${n}.json?v=${ver()}`).then(r=>r.ok?r.json():{items:[]}).then(j=>Array.isArray(j.items)?j:{items:[]}).catch(()=>({items:[]})));
const flag=c=>{try{if(FLAGS[c])return `<span class="cfl"><svg viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">${FLAGS[c]}</svg></span>`}catch(e){}return ""};
const cname=c=>{try{return ctryName(c)}catch(e){return c}};
const fdate=(d,yo)=>{if(!d)return "";if(yo)return d.slice(0,4);const [y,m,dd]=d.split("-");return `${dd}.${m}.${y}`};
const hdr=(h,p,extra)=>`<div class="page-h"><div class="crumbs"><a href="#home" data-i="nav_home">${E(tt("nav_home"))}</a> / <span>${E(tt(h))}</span></div><h1>${E(tt(h))}</h1><p>${E(tt(p))}</p>${extra||""}</div>`;

const todayTK=()=>{try{return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tashkent"}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}};
const effKind=c=>{const d=c.effective||c.date;return(!c.yearOnly&&d&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&d>todayTK()&&(c.kind==="replaced"||c.kind==="amended"||c.kind==="new"))?"pending":c.kind};
/* ---------- Nima o‘zgardi ---------- */
let cScope="", cQ="";
window.renderChanges=function(){
  load("changes").then(j=>{
    const items=j.items, q=cQ.trim().toLowerCase();
    const r=items.filter(c=>(!cScope||(cScope==="uz"?c.ctry==="uz":c.ctry!=="uz"))&&(!q||[c.newCode,c.oldCode,c.newTitle,(c.what||[]).join(" ")].join(" ").toLowerCase().includes(q)));
    const note=tt("chg_lang")?`<p class="note">${E(tt("chg_lang"))}</p>`:"";
    vC.innerHTML=hdr("chg_h","chg_p",note)+
      `<div class="chg-bar">${[["","chg_all"],["uz","chg_uz"],["fx","chg_fx"]].map(([k,i])=>`<button type="button" class="chip ${cScope===k?"on":""}" data-cscope="${k}">${E(tt(i))}</button>`).join("")}<input type="search" id="chgQ" value="${E(cQ)}" placeholder="ShNQ, GOST, asfalt…"><span style="color:var(--muted)">${r.length} ${E(tt("chg_cnt"))}${j.updated?` · ${E(tt("chg_upd"))}: ${E(fdate(j.updated))}`:""}</span></div>`+
      (r.length?`<div class="chg-list">${r.map(c=>`<article class="chg"><div class="chg-date">${E(fdate(c.date,c.yearOnly))}<small>${flag(c.ctry)}${E(cname(c.ctry))}</small></div><div>
        ${(()=>{const k=effKind(c);return `<span class="chg-k k-${E(k)}">${E(tt("chg_k_"+k))}</span>`+(k==="pending"?`<span class="chg-eff"> ${E(tt("chg_eff"))}: <b>${E(fdate(c.effective||c.date))}</b></span>`:"")})()}
        <div class="chg-codes">${c.oldCode?(effKind(c)==="pending"?`<span>${E(c.oldCode)} <small style="color:var(--muted)">(${E(tt("chg_still"))})</small></span>`:`<s>${E(c.oldCode)}</s>`)+`<span aria-hidden="true">→</span>`:""}<b>${E(c.newCode)}</b></div>
        <div class="chg-title">${E(c.newTitle)}</div>
        ${(c.what&&c.what.length)?`<ul>${c.what.map(w=>`<li>${E(w)}</li>`).join("")}</ul>`:""}
        <div class="chg-links">${c.src&&c.src.u?`<a href="${E(c.src.u)}" target="_blank" rel="noopener noreferrer">${E(tt("chg_src"))}: ${E(c.src.t||"")} ↗</a>`:""}${c.doc?`<a href="#doc-${E(c.doc)}">${E(tt("chg_doc"))} →</a>`:""}${c.norm?`<a href="#norms" data-nmq="${E(c.newCode.replace(/^(ShNQ|QR|QMQ|O‘RQ|SRN)\s*/,"").split(" ")[0])}">${E(tt("chg_reg"))} →</a>`:""}</div>
      </div></article>`).join("")}</div>`:`<p class="note">${E(tt("chg_none"))}</p>`);
    const inp=document.getElementById("chgQ");if(inp){inp.oninput=()=>{cQ=inp.value;const pos=inp.selectionStart;window.renderChanges();setTimeout(()=>{const i2=document.getElementById("chgQ");if(i2){i2.focus();i2.setSelectionRange(pos,pos)}},0)}}
  });
};
vC.addEventListener("click",e=>{const b=e.target.closest("[data-cscope]");if(b){cScope=b.dataset.cscope;window.renderChanges()}});

/* ---------- Yo‘l ensiklopediyasi ---------- */
const CATK={org:"ency_org",norm:"ency_norm",law:"ency_law",tech:"ency_tech"};
let eCat="", eQ="";
window.renderEncy=function(h){
  load("ency").then(j=>{
    const items=j.items, id=(h||"").startsWith("ency-")?h.slice(5):"";
    const note=tt("ency_lang")?`<p class="note">${E(tt("ency_lang"))}</p>`:"";
    if(id){
      const a=items.find(x=>x.id===id);
      if(!a){vE.innerHTML=hdr("ency_h","ency_p")+`<p class="note">${E(tt("ency_none"))}</p><p><a href="#ency">← ${E(tt("ency_back"))}</a></p>`;return}
      const more=items.filter(x=>x.id!==a.id&&(x.cat===a.cat||x.ctry===a.ctry)).slice(0,4);
      vE.innerHTML=`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <a href="#ency">${E(tt("ency_h"))}</a> / <span>${E(a.title)}</span></div><div class="ency-cat">${flag(a.ctry)}${E(tt(CATK[a.cat]||"ency_org"))}</div><h1>${E(a.title)}</h1>${note}</div>
       <div class="ency-art"><div><p class="lead">${E(a.lead)}</p>${(a.body||[]).map(p=>`<p>${E(p)}</p>`).join("")}
        ${(a.tags&&a.tags.length)?`<div class="ency-tags">${a.tags.map(x=>`<span>${E(x)}</span>`).join("")}</div>`:""}
        <h2 style="font-size:18px">${E(tt("ency_src"))}</h2><ol class="ency-src">${(a.src||[]).map(s=>`<li><a href="${E(s.u)}" target="_blank" rel="noopener noreferrer">${E(s.t)} ↗</a></li>`).join("")}</ol>
        <p style="color:var(--muted);font-size:13px">${E(tt("chg_upd"))}: ${E(fdate(a.updated))}</p>
        ${more.length?`<h2 style="font-size:18px">${E(tt("ency_more"))}</h2><div class="ency-grid">${more.map(card).join("")}</div>`:""}
        <p><a href="#ency">← ${E(tt("ency_back"))}</a></p></div>
       <aside class="ency-side"><h3 style="margin:0 0 12px;font-size:15px">${E(tt("ency_facts"))}</h3><dl>${(a.facts||[]).map(([k,v])=>`<dt>${E(k)}</dt><dd>${E(v)}</dd>`).join("")}</dl></aside></div>`;
      return;
    }
    const q=eQ.trim().toLowerCase();
    const cats=Object.keys(CATK).filter(c=>items.some(x=>x.cat===c));
    const r=items.filter(x=>(!eCat||x.cat===eCat)&&(!q||[x.title,x.lead,(x.body||[]).join(" "),(x.tags||[]).join(" ")].join(" ").toLowerCase().includes(q)));
    vE.innerHTML=hdr("ency_h","ency_p",note)+`<div class="chg-bar"><button type="button" class="chip ${eCat?"":"on"}" data-ecat="">${E(tt("chg_all"))}</button>${cats.map(c=>`<button type="button" class="chip ${eCat===c?"on":""}" data-ecat="${c}">${E(tt(CATK[c]))}</button>`).join("")}<input type="search" id="encyQ" value="${E(eQ)}" placeholder="${E(tt("ency_q"))}"></div>`+
      (r.length?`<div class="ency-grid">${r.map(card).join("")}</div>`:`<p class="note">${E(tt("ency_none"))}</p>`);
    const inp=document.getElementById("encyQ");if(inp){inp.oninput=()=>{eQ=inp.value;const pos=inp.selectionStart;window.renderEncy("ency");setTimeout(()=>{const i2=document.getElementById("encyQ");if(i2){i2.focus();i2.setSelectionRange(pos,pos)}},0)}}
  });
};
function card(a){return `<a class="ency-card" href="#ency-${E(a.id)}"><div class="ency-cat">${flag(a.ctry)}${E(tt(CATK[a.cat]||"ency_org"))}</div><h3>${E(a.title)}</h3><p>${E(a.lead)}</p></a>`}
vE.addEventListener("click",e=>{const b=e.target.closest("[data-ecat]");if(b){eCat=b.dataset.ecat;window.renderEncy("ency")}});
})();
