/* AvtoyulResurs.uz — «Muammodan yechimgacha» navigatori (#navigator). Ma’lumot: data/navigator.json.
   AI yo‘q: oldindan tuzilgan qoidalar. Yakuniy diagnoz yoki xavfsizlik qarori EMAS. */
(function(){
const L={uz:{nav_navigator:"Muammodan yechimgacha",navigator_h:"Muammodan yechimgacha",navigator_p:"Yo‘ldagi nuqsonni tanlang, savollarga javob bering — ehtimoliy sabablar, tekshirish yo‘nalishlari va tegishli hujjat/resurslar ko‘rsatiladi."},
ru:{nav_navigator:"От проблемы к решению",navigator_h:"От проблемы к решению",navigator_p:"Выберите дефект дороги и ответьте на вопросы — будут показаны вероятные причины, направления проверки и материалы."},
en:{nav_navigator:"Problem to solution",navigator_h:"Problem to solution",navigator_p:"Pick a road defect and answer the questions to see probable causes, inspection directions and resources."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return L.uz[k]||k}};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const main=document.querySelector("main.wrap");
let v=document.getElementById("v-navigator");if(!v){v=document.createElement("section");v.className="view";v.id="v-navigator";main.appendChild(v)}
const st=document.createElement("style");st.textContent=`
.nv-box{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px;margin:10px 0}
.nv-opts{display:flex;flex-direction:column;gap:8px;margin-top:10px}
.nv-opts button{text-align:left;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;cursor:pointer}
.nv-opts button.on{border-color:var(--brand-2);background:var(--surface2)}
.nv-opts button.unk{color:var(--muted);font-style:italic}
.nv-step{font-size:12.5px;color:var(--muted)}
.nv-act{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.nv-c{border-left:3px solid var(--brand-2);padding:6px 10px;margin:8px 0;background:var(--bg);border-radius:0 8px 8px 0}
.nv-c .cf{font-size:12.5px;color:var(--muted)}
.nv-warn{font-size:13px;color:var(--muted);border:1px dashed var(--line);border-radius:8px;padding:8px 10px;margin:10px 0}
.nv-meta{font-size:12.5px;color:var(--muted)}.nv-meta a{color:var(--link)}
.nv-sum li{margin:2px 0;font-size:14px}
@media print{header,nav.main,footer,.nv-act,#askFab,#snowUi,.sn,.sb{display:none!important}body{background:#fff!important;color:#000!important}}`;
document.head.appendChild(st);
let D=null,S={d:null,i:0,a:{}};
const load=()=>D?Promise.resolve(D):fetch("data/navigator.json?v="+Math.floor(Date.now()/300000)).then(r=>r.json()).then(j=>D=j).catch(()=>D={defects:[],src:{},version:"?"});
const head=()=>`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt("navigator_h"))}</span></div><h1>${E(tt("navigator_h"))}</h1><p>${E(tt("navigator_p"))}</p></div>`;
const foot=()=>`<div class="nv-warn">Ta’limiy qoralama (${E(D.status||"")}; versiya ${E(D.version)}, ${E(D.updated||"")}). Bu — yakuniy texnik diagnoz yoki xavfsizlik qarori emas: mutaxassis tekshiruvi zarur. Sun’iy intellekt ishlatilmaydi, qoidalar oldindan belgilangan.</div>`;
const defOf=id=>D.defects.find(x=>x.id===id);
function score(d){const sel=Object.entries(S.a).filter(([k,x])=>x&&x!=="?");
 return d.c.map(c=>{let n=0;sel.forEach(([k,x])=>{if((c.w[k]||[]).includes(x))n++});return {c,n}}).sort((a,b)=>b.n-a.n)}
function render(){load().then(()=>{
 if(!S.d){v.innerHTML=head()+`<div class="nv-box"><b>1-qadam. Qaysi nuqsonni ko‘ryapsiz?</b><div class="nv-opts">${D.defects.map(x=>`<button type="button" data-d="${E(x.id)}">${E(x.t)}</button>`).join("")}</div></div>`+foot();
  v.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{S={d:b.dataset.d,i:0,a:{}};render();scrollTo(0,0)});return}
 const d=defOf(S.d);
 if(S.i<d.q.length){const q=d.q[S.i],cur=S.a[q.id];
  v.innerHTML=head()+`<div class="nv-box"><div class="nv-step">${E(d.t)} · savol ${S.i+1}/${d.q.length}</div><h3 style="margin:6px 0">${E(q.t)}</h3><div class="nv-opts">${q.o.map(o=>`<button type="button" class="${cur===o[0]?"on":""}" data-a="${E(o[0])}">${E(o[1])}</button>`).join("")}<button type="button" class="unk${cur==="?"?" on":""}" data-a="?">Aniqlanmagan / bilmayman</button></div>
  <div class="nv-act"><button type="button" class="btn sm" id="nvBack">← Orqaga</button><button type="button" class="btn sm" id="nvRs">↺ Qaytadan</button></div></div>`+foot();
  v.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{S.a[q.id]=b.dataset.a;S.i++;render()});
  v.querySelector("#nvBack").onclick=()=>{if(S.i>0)S.i--;else S.d=null;render()};
  v.querySelector("#nvRs").onclick=()=>{S={d:null,i:0,a:{}};render()};return}
 const sc=score(d),top=sc.filter(x=>x.n>0),anyKnown=Object.values(S.a).some(x=>x&&x!=="?");
 const many=top.length>1&&top[0].n-top[1].n<=1;
 const sum=d.q.map((q,i)=>{const a=S.a[q.id],o=q.o.find(o=>o[0]===a);return `<li><a href="#navigator" data-ch="${i}">${E(q.t)}</a>: <b>${E(o?o[1]:"Aniqlanmagan")}</b></li>`}).join("");
 const srcs=(d.ms||[]).map(k=>D.src[k]).filter(Boolean);
 v.innerHTML=head()+`<div class="nv-box"><div class="nv-step">${E(d.t)} · natija</div><h3 style="margin:6px 0">Ehtimoliy sabablar</h3>
  ${!anyKnown||!top.length?`<p>Javoblar yetarli emas: aniq sabab ajratib bo‘lmadi. Ko‘proq savolga javob bering yoki mutaxassisga murojaat qiling. Quyida barcha mumkin sabablar tartibsiz ro‘yxat:</p>`:many?`<p><b>Bir nechta ehtimol bor</b> — javoblar bir sababni aniq ko‘rsatmaydi; hammasini tekshirish kerak.</p>`:""}
  ${(top.length&&anyKnown?top:sc).map(x=>{const sx=D.src[x.c.s]||"";return `<div class="nv-c"><b>${E(x.c.t)}</b>${x.n?` <span class="nv-meta">(mos javoblar: ${x.n})</span>`:""}<div class="cf"><b>Nimani tekshirish:</b> ${E(x.c.chk)}</div><div class="cf">Manba: ${E(x.c.s==="draft"?"manba kiritilmagan, mutaxassis tasdiqlashi kerak":sx)}</div></div>`}).join("")}
  <h3 style="margin:12px 0 4px">Ta’mirlash yo‘nalishlari (hujjatdan)</h3>${d.m.map(m=>`<p>${E(m)}</p>`).join("")}
  <p class="nv-meta">Hujjat: ${srcs.map(s=>E(s)).join("; ")||"—"}</p>
  <h3 style="margin:12px 0 4px">Tegishli resurslar</h3>
  <div class="nv-act"><a class="btn sm" href="sim/lab.html?t=${E(d.lab)}">◈ 3D laboratoriya: ${E(d.lab)}</a><a class="btn sm" href="#tech">Texnologiyalar reyestri</a><a class="btn sm" href="#norms">Me’yoriy hujjatlar</a><a class="btn sm" href="#compare">Taqqoslash</a></div>
  <h3 style="margin:12px 0 4px">Sizning javoblaringiz</h3><ul class="nv-sum">${sum}</ul>
  <div class="nv-act"><button type="button" class="btn sm" id="nvBack">← Orqaga</button><button type="button" class="btn sm" id="nvRs">↺ Qaytadan</button><button type="button" class="btn sm" id="nvPr">🖨 Chop etish / PDF</button><button type="button" class="btn sm" id="nvSh">🔗 Ulashish</button></div></div>`+foot();
 v.querySelectorAll("[data-ch]").forEach(a=>a.onclick=e=>{e.preventDefault();S.i=+a.dataset.ch;render()});
 v.querySelector("#nvBack").onclick=()=>{S.i=d.q.length-1;render()};
 v.querySelector("#nvRs").onclick=()=>{S={d:null,i:0,a:{}};render()};
 v.querySelector("#nvPr").onclick=()=>window.print();
 v.querySelector("#nvSh").onclick=()=>{const txt=d.t+": "+(top[0]?top.slice(0,3).map(x=>x.c.t).join("; "):"javoblar yetarli emas")+" — "+location.origin+location.pathname+"#navigator";
  if(navigator.share)navigator.share({title:"AvtoyulResurs.uz",text:txt}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>alert("Nusxalandi"),()=>{});}
})}
window.renderNavigator=render;
window.NavigatorScore=function(defId,answers){load();const d=defOf(defId);S.a=answers;return score(d).map(x=>[x.c.t,x.n])};
})();
