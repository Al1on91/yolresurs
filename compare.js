/* AvtoyulResurs.uz — «Texnik yechimlarni taqqoslash» (#compare). Ma’lumot: data/compare.json.
   Qoida: faqat manbali qiymat; bo‘sh joy — «ma’lumot mavjud emas». Reyting va hisoblangan ball YO‘Q. */
(function(){
const L={uz:{nav_compare:"Texnologiyalarni taqqoslash",compare_h:"Texnik yechimlarni taqqoslash",compare_p:"2–3 texnologiyani tanlang va 7 mezon bo‘yicha manbali ma’lumotni yonma-yon ko‘ring. Ma’lumot topilmagan joyda raqam o‘ylab topilmaydi."},
ru:{nav_compare:"Сравнение технологий",compare_h:"Сравнение технических решений",compare_p:"Выберите 2–3 технологии и сравните данные по 7 критериям. Если данных нет, цифры не выдумываются."},
en:{nav_compare:"Compare technologies",compare_h:"Compare technical solutions",compare_p:"Pick 2–3 technologies and compare sourced data across 7 criteria. Where data is missing, no figure is made up."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return L.uz[k]||k}};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
let v=document.getElementById("v-compare");if(!v){v=document.createElement("section");v.className="view";v.id="v-compare";main.appendChild(v)}
if(nav&&!nav.querySelector('[data-nav="compare"]')){const a=document.createElement("a");a.href="#compare";a.dataset.nav="compare";a.dataset.i="nav_compare";a.textContent=tt("nav_compare");nav.appendChild(a)}
const st=document.createElement("style");st.textContent=`
.cp-pick{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px}
.cp-pick button.chip.dis{opacity:.45;cursor:not-allowed}
.cp-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px}
.cp-card h3{margin:0 0 10px;font-size:16px}
.cp-cols{display:grid;gap:10px}
.cp-col{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:14px}
.cp-col b.tn{display:block;font-size:13px;color:var(--brand-2);margin-bottom:6px}
.cp-e{margin-bottom:8px}.cp-e:last-child{margin-bottom:0}
.cp-tag{display:inline-block;font-size:11.5px;padding:1px 7px;border-radius:10px;background:var(--surface2);color:var(--muted);margin-right:4px}
.cp-meta{font-size:12.5px;color:var(--muted);margin-top:3px}.cp-meta a{color:var(--link)}
.cp-none{color:var(--muted);font-style:italic}
.cp-usr input{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit}
.cp-act{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
@media(max-width:700px){.cp-cols{grid-template-columns:1fr!important}}
@media print{header,nav.main,footer,.cp-pick,.cp-act,#askFab,#snowUi,.sn,.sb{display:none!important}body{background:#fff!important;color:#000!important}.cp-card,.cp-col{break-inside:avoid}}`;
document.head.appendChild(st);
let D=null,sel=["cement-concrete","sma"],usr={};
const load=()=>D?Promise.resolve(D):fetch("data/compare.json?v="+Math.floor(Date.now()/300000)).then(r=>r.json()).then(j=>D=j).catch(()=>D={criteria:[],techs:[],cells:{},src:{}});
function cell(tid,cid){const a=((D.cells[tid]||{})[cid])||[];
 if(!a.length)return `<span class="cp-none">Ma’lumot mavjud emas</span>`;
 return a.map(e=>{const s=D.src[e.s]||{};return `<div class="cp-e">${E(e.v)}<div class="cp-meta"><span class="cp-tag">${E(e.sc||"")}</span>${e.n?E(e.n)+" · ":""}Manba: ${s.u?`<a href="${E(s.u)}" target="_blank" rel="noopener noreferrer">${E(s.t)} ↗</a>`:E(s.t)} · sana: ${E(s.d||"—")}</div></div>`}).join("")}
function gen(){const g=D.general;if(!g)return"";return `<div class="cp-card"><h3>${E(g.t)}</h3>${g.items.map(e=>{const s=D.src[e.s]||{};return `<div class="cp-e">${E(e.v)}<div class="cp-meta">${e.n?E(e.n)+" · ":""}Manba: ${s.u?`<a href="${E(s.u)}" target="_blank" rel="noopener noreferrer">${E(s.t)} ↗</a>`:E(s.t)} · sana: ${E(s.d||"—")}</div></div>`}).join("")}</div>`}
function render(){load().then(()=>{
 const techs=D.techs.filter(x=>sel.includes(x.id)),cols=`grid-template-columns:repeat(${techs.length},minmax(0,1fr))`;
 v.innerHTML=`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt("compare_h"))}</span></div><h1>${E(tt("compare_h"))}</h1><p>${E(tt("compare_p"))}</p></div>
 <div class="cp-pick" role="group" aria-label="Texnologiyalar">${D.techs.map(x=>{const on=sel.includes(x.id),dis=!on&&sel.length>=3;return `<button type="button" class="chip${on?" on":""}${dis?" dis":""}" data-t="${E(x.id)}" aria-pressed="${on}">${E(x.t)}</button>`}).join("")}</div>
 <p class="note" style="font-size:13px;color:var(--muted)">Tanlangan: ${sel.length}/3 (kamida 2 ta). ${E(D.rule)} Yangilangan: ${E(D.updated)}.</p>
 ${sel.length<2?`<p>Taqqoslash uchun kamida 2 ta texnologiya tanlang.</p>`:`
 ${D.criteria.map((c,i)=>`<div class="cp-card"><h3>${i+1}. ${E(c.t)}</h3><div class="cp-cols" style="${cols}">${techs.map(x=>`<div class="cp-col"><b class="tn">${E(x.t)}</b>${cell(x.id,c.id)}</div>`).join("")}</div></div>`).join("")}
 ${gen()}
 <div class="cp-card cp-usr"><h3>Shartli narx (siz kiritgan)</h3><p class="cp-meta">Bu qiymat rasmiy emas: faqat shu sahifada, taqqoslash uchun. Birlikni o‘zingiz yozing (masalan, so‘m/m²).</p><div class="cp-cols" style="${cols}">${techs.map(x=>`<div class="cp-col"><b class="tn">${E(x.t)}</b><input data-u="${E(x.id)}" placeholder="narx va birlik" value="${E(usr[x.id]||"")}" aria-label="Shartli narx: ${E(x.t)}"></div>`).join("")}</div></div>
 <div class="cp-act"><button type="button" class="btn sm" id="cpCsv">⬇ CSV</button><button type="button" class="btn sm" id="cpPrint">🖨 Chop etish / PDF</button></div>
 <p class="cp-meta">Ogohlantirish: bu qiyoslash yakuniy loyiha qarori emas; xorijiy ma’lumotlar O‘zbekiston sharoitida tekshirilishi kerak.</p>`}`;
})}
window.renderCompare=render;
function csv(){const techs=D.techs.filter(x=>sel.includes(x.id)),rows=[["Mezon","Texnologiya","Qiymat","Hudud/sharoit","Izoh","Manba","Manba sanasi","Havola"]];
 D.criteria.forEach(c=>techs.forEach(x=>{const a=((D.cells[x.id]||{})[c.id])||[];if(!a.length)rows.push([c.t,x.t,"Ma’lumot mavjud emas","","","","",""]);a.forEach(e=>{const s=D.src[e.s]||{};rows.push([c.t,x.t,e.v,e.sc||"",e.n||"",s.t||"",s.d||"",s.u||""])})}));
 techs.forEach(x=>{if(usr[x.id])rows.push(["Shartli narx (foydalanuvchi kiritgan)",x.t,usr[x.id],"","","","",""])});
 const q=s=>'"'+String(s).replace(/"/g,'""')+'"';const b=new Blob(["\ufeff"+rows.map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});
 const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="avtoyulresurs-taqqoslash.csv";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
v.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.t){const id=b.dataset.t,i=sel.indexOf(id);if(i>=0)sel.splice(i,1);else if(sel.length<3)sel.push(id);render()}
 else if(b.id==="cpCsv")csv();else if(b.id==="cpPrint")window.print()});
v.addEventListener("input",e=>{if(e.target.dataset&&e.target.dataset.u)usr[e.target.dataset.u]=e.target.value});
})();
