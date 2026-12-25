/* AvtoyulResurs.uz — «Yo‘l konstruktori» (#builder): ko‘ndalang kesim (2D SVG) + qatlamlar hajmi/massasi.
   Hech qanday me’yor chegarasi tekshirilmaydi: shablon qiymatlari «namunaviy/ta’limiy». */
(function(root){
"use strict";
const r=(x,d)=>{const m=Math.pow(10,d==null?2:d);return Math.round((x+Number.EPSILON)*m)/m};
const parse=s=>{if(typeof s==="number")return s;const x=String(s==null?"":s).trim().replace(/\s+/g,"").replace(",",".");return x===""||!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(x)?NaN:parseFloat(x)};
const GEO=[["lanes","Bir yo‘nalishdagi polosalar","dona",2,1,4,1],["lw","Polosa kengligi","m",3.5,2.5,4.5,.05],["med","Ajratuvchi yo‘lak kengligi (0 — yo‘q)","m",3,0,30,.1],["sh","Yo‘l yoqasi kengligi (har tomonda)","m",2.5,0,5,.1],["xs","Ko‘ndalang nishablik","%",2,0,6,.1],["len","Uzunligi","m",1000,1,1e7,1]];
const CATS=["I","II","III","IV","V"];
const LT=[ /* [nomi, sm, zichlik t/m³, kenglik: 0 qatnov qismi / 1 qatnov+yoqa] — namunaviy/ta’limiy */
 {id:"t1",ti:"Asfalt qoplama konstruksiyasi (namunaviy)",lay:[["Asfaltbeton (yuqori qatlam)",5,2.4,0],["Asfaltbeton (pastki qatlam)",7,2.4,0],["Shag‘al-qum asos",20,2.0,1],["Qum qatlam",25,1.8,1]]},
 {id:"t2",ti:"Yengil konstruksiya (namunaviy)",lay:[["Asfaltbeton",5,2.4,0],["Shag‘al asos",15,2.0,1],["Qum qatlam",20,1.8,1]]},
 {id:"t3",ti:"Og‘ir konstruksiya (namunaviy)",lay:[["Asfaltbeton (yuqori)",6,2.4,0],["Asfaltbeton (pastki)",10,2.4,0],["Qora shag‘al asos",15,2.3,0],["Shag‘al asos",25,2.0,1],["Qum qatlam",30,1.8,1]]}];
const COL=["#3b3f4a","#59606e","#8d7b5f","#c9b27c","#a8c0a0","#7aa6c9","#c98f7a","#b59cc9"];
function compute(c){
 const n=c.lanes,cw=n*c.lw,tot=2*cw+c.med+2*c.sh;
 const rows=c.layers.map((l,i)=>{const w=2*cw+(l.wide?2*c.sh:0),S=w*c.len,V=S*l.t/100,M=V*l.rho;return{name:l.name,t:l.t,rho:l.rho,wide:l.wide,w:r(w),S:r(S),V:r(V),M:r(M),col:COL[i%COL.length]}});
 return{cw:r(cw),tot:r(tot),thick:r(c.layers.reduce((a,l)=>a+l.t,0)),rows,V:r(rows.reduce((a,x)=>a+x.V,0)),M:r(rows.reduce((a,x)=>a+x.M,0))}}
function validate(g,layers){const err={};
 GEO.forEach(([k,l,u,d,mn,mx])=>{const x=parse(g[k]);if(!isFinite(x))err[k]="Raqam kiriting";else if(x<mn||x>mx)err[k]=`${mn} … ${mx}`});
 if(g.lanes!==undefined&&isFinite(parse(g.lanes))&&parse(g.lanes)%1!==0)err.lanes="Butun son";
 layers.forEach((l,i)=>{const t=parse(l.t),p=parse(l.rho);if(!isFinite(t)||t<=0||t>200)err["t"+i]="0 … 200";if(!isFinite(p)||p<.3||p>4)err["p"+i]="0,3 … 4"});
 if(!layers.length)err.layers="Kamida bitta qatlam qo‘shing";
 return err}
function svg(c,res){
 const W=720,pad=24,sx=(W-2*pad)/res.tot;
 const ex=Math.max(1,Math.min(12,Math.round(80/Math.max(1,res.thick*sx/100))));/* vertikal kattalashtirish */
 const vs=sx*ex/100,top=70,x0=pad;
 const cwP=res.cw*sx,medP=c.med*sx,shP=c.sh*sx,sl=c.xs/100*res.cw*sx*ex;
 const totT=res.thick*vs,H=Math.round(top+sl+totT+60);
 const xs=[x0,x0+shP,x0+shP+cwP,x0+shP+cwP+medP,x0+shP+cwP+medP+cwP,x0+res.tot*sx];
 const yTop=x=>{if(x<=xs[1])return top+sl;if(x<=xs[2])return top+(xs[2]-x)/(cwP||1)*sl;if(x<=xs[3])return top;if(x<=xs[4])return top+(x-xs[3])/(cwP||1)*sl;return top+sl};
 let o=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Yo‘l ko‘ndalang kesimi" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:var(--bg);border:1px solid var(--line);border-radius:10px">`;
 let off=0;
 res.rows.forEach(l=>{const a=off,b=off+l.t*vs;off=b;
  const xl=l.wide?xs[0]:xs[1],xr=l.wide?xs[5]:xs[4];
  const seg=(xa,xb)=>{if(xb<=xa)return"";const p=[],N=8;for(let j=0;j<=N;j++){const x=xa+(xb-xa)*j/N;p.push([x,yTop(x)+a])}for(let j=N;j>=0;j--){const x=xa+(xb-xa)*j/N;p.push([x,yTop(x)+b])}return `<polygon points="${p.map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ")}" fill="${l.col}" stroke="var(--bg)" stroke-width=".8"/>`};
  o+=seg(xl,xs[2])+seg(xs[3],xr)});
 if(c.med>0)o+=`<rect x="${xs[2].toFixed(1)}" y="${top-6}" width="${medP.toFixed(1)}" height="${(6+totT).toFixed(1)}" fill="#7fae6f" opacity=".85"/><text x="${((xs[2]+xs[3])/2).toFixed(1)}" y="${top-12}" font-size="11" text-anchor="middle" fill="var(--muted)">${c.med} m</text>`;
 const dim=(xa,xb,y,txt)=>`<line x1="${xa.toFixed(1)}" y1="${y}" x2="${xb.toFixed(1)}" y2="${y}" stroke="var(--muted)"/><line x1="${xa.toFixed(1)}" y1="${y-4}" x2="${xa.toFixed(1)}" y2="${y+4}" stroke="var(--muted)"/><line x1="${xb.toFixed(1)}" y1="${y-4}" x2="${xb.toFixed(1)}" y2="${y+4}" stroke="var(--muted)"/><text x="${((xa+xb)/2).toFixed(1)}" y="${y-6}" font-size="11" text-anchor="middle" fill="var(--ink)">${txt}</text>`;
 o+=dim(xs[1],xs[2],30,`${res.cw} m`)+dim(xs[3],xs[4],30,`${res.cw} m`)+dim(xs[0],xs[5],H-14,`Jami ${res.tot} m`);
 if(c.sh>0)o+=dim(xs[0],xs[1],48,`${c.sh}`)+dim(xs[4],xs[5],48,`${c.sh}`);
 o+=`<text x="${W-pad}" y="${H-28}" font-size="10.5" text-anchor="end" fill="var(--muted)">vertikal masshtab ×${ex} kattalashtirilgan</text></svg>`;
 return o}
root.RoadBuilder={compute,validate,parse,templates:LT,geo:GEO};
if(typeof document==="undefined")return;

const L={uz:{nav_builder:"Yo‘l konstruktori",builder_h:"Yo‘l konstruktori",builder_p:"Yo‘l ko‘ndalang kesimini yig‘ing: polosalar, ajratuvchi yo‘lak, yo‘l yoqasi, nishablik va qoplama qatlamlari. Qatlamlar hajmi va massasi hisoblanadi."},
ru:{nav_builder:"Конструктор дороги",builder_h:"Конструктор дороги",builder_p:"Соберите поперечный профиль: полосы, разделительная полоса, обочины, уклон и слои покрытия. Считаются объём и масса слоёв."},
en:{nav_builder:"Road builder",builder_h:"Road builder",builder_p:"Build a road cross-section: lanes, median, shoulders, cross slope and pavement layers. Layer volume and mass are calculated."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return L.uz[k]||k}};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
let v=document.getElementById("v-builder");if(!v){v=document.createElement("section");v.className="view";v.id="v-builder";main.appendChild(v)}
if(nav&&!nav.querySelector('[data-nav="builder"]')){const a=document.createElement("a");a.href="#builder";a.dataset.nav="builder";a.dataset.i="nav_builder";a.textContent=tt("nav_builder");nav.appendChild(a)}
const st=document.createElement("style");st.textContent=`
.rb-card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:14px}
.rb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
.rb-f label{display:block;font-size:13px;color:var(--muted);margin-bottom:3px;border:0;padding:0}
.rb-f input,.rb-f select,.rb-l input{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit}
.rb-f input.bad,.rb-l input.bad{border-color:#d33}.rb-er{font-size:12px;color:#d33;min-height:14px}
.rb-l{display:grid;grid-template-columns:18px 1.6fr .7fr .7fr .9fr auto;gap:6px;align-items:center;margin-bottom:6px}
.rb-l i{width:14px;height:14px;border-radius:3px;display:block}
.rb-l .bt{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:6px;padding:5px 7px;cursor:pointer}
.rb-tbl{width:100%;border-collapse:collapse;font-size:13.5px}.rb-tbl th,.rb-tbl td{padding:6px 8px;border-bottom:1px solid var(--line);text-align:right}.rb-tbl th:first-child,.rb-tbl td:first-child{text-align:left}
.rb-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.rb-note{font-size:12.5px;color:var(--muted);margin:6px 0}
@media(max-width:640px){.rb-l{grid-template-columns:14px 1fr 1fr;}.rb-l .bt{grid-column:auto}}
@media print{header,nav.main,footer,.rb-act,.rb-edit,#askFab,#snowUi,.sn,.sb{display:none!important}.rb-card{border:0}body{background:#fff!important;color:#000!important}}`;
document.head.appendChild(st);
const KEY="avtoyulresurs.builder.v1";
let S=null;
const def=()=>({cat:"II",g:Object.fromEntries(GEO.map(a=>[a[0],String(a[3]).replace(".",",")])),layers:LT[0].lay.map(a=>({name:a[0],t:String(a[1]),rho:String(a[2]).replace(".",","),wide:!!a[3]}))});
function load(){try{const j=JSON.parse(localStorage.getItem(KEY)||"null");if(j&&j.g&&Array.isArray(j.layers))return j}catch(e){}return def()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const fm=x=>Number(x).toLocaleString("ru-RU",{maximumFractionDigits:2}).replace(/\u00a0/g," ");
function cfg(){return{lanes:parse(S.g.lanes),lw:parse(S.g.lw),med:parse(S.g.med),sh:parse(S.g.sh),xs:parse(S.g.xs),len:parse(S.g.len),layers:S.layers.map(l=>({name:l.name,t:parse(l.t),rho:parse(l.rho),wide:!!l.wide}))}}
function full(){
 v.innerHTML=`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt("builder_h"))}</span></div><h1>${E(tt("builder_h"))}</h1><p>${E(tt("builder_p"))}</p></div>
 <div class="rb-card rb-edit"><h3 style="margin:0 0 8px">1. Geometriya</h3><div class="rb-grid">
 <div class="rb-f"><label for="rb_cat">Yo‘l toifasi (ma’lumot uchun)</label><select id="rb_cat">${CATS.map(c=>`<option${c===S.cat?" selected":""}>${c}</option>`).join("")}</select></div>
 ${GEO.map(([k,l,u])=>`<div class="rb-f"><label for="rb_${k}">${E(l)}, ${E(u)}</label><input id="rb_${k}" data-g="${k}" inputmode="decimal" value="${E(S.g[k])}"><div class="rb-er" id="rbe_${k}"></div></div>`).join("")}</div></div>
 <div class="rb-card"><div id="rbSvg"></div><div id="rbLeg" class="rb-note"></div></div>
 <div class="rb-card rb-edit"><h3 style="margin:0 0 8px">2. Qatlamlar (yuqoridan pastga)</h3>
 <div class="rb-act" style="margin:0 0 10px"><select id="rbTpl" aria-label="Shablon">${LT.map(x=>`<option value="${x.id}">${E(x.ti)}</option>`).join("")}</select><button type="button" class="btn sm" id="rbApply">Shablonni qo‘llash</button></div>
 <div id="rbLayers"></div><div class="rb-er" id="rbe_layers"></div>
 <div class="rb-act"><button type="button" class="btn sm" id="rbAdd">＋ Qatlam qo‘shish</button></div>
 <p class="rb-note">Shablon qiymatlari — «namunaviy/ta’limiy». Haqiqiy qatlam turi, qalinligi va zichligi loyihadan olinadi.</p></div>
 <div class="rb-card"><h3 style="margin:0 0 8px">3. Hajm va massa</h3><div id="rbRes" style="overflow-x:auto"></div></div>
 <div class="rb-card"><div class="rb-note">Me’yorga muvofiqlik tekshiruvi bu yerda bajarilmaydi: konstruksiya amaldagi me’yor va hisob bo‘yicha <b>mutaxassis tekshiruvini talab qiladi</b>.</div>
 <div class="rb-act"><button type="button" class="btn sm" id="rbReset">↺ Boshlang‘ich holat</button><button type="button" class="btn sm" id="rbPrint">🖨 Chop etish / PDF</button><span class="rb-note" id="rbSaved">Sozlamalar shu brauzerda avtomatik saqlanadi.</span></div></div>`;
 layers();upd()}
function layers(){document.getElementById("rbLayers").innerHTML=S.layers.map((l,i)=>`<div class="rb-l"><i style="background:${COL[i%COL.length]}"></i><input data-n="${i}" data-f="name" value="${E(l.name)}" aria-label="Nomi"><input data-n="${i}" data-f="t" id="rbt${i}" inputmode="decimal" value="${E(l.t)}" aria-label="Qalinlik, sm" title="Qalinlik, sm"><input data-n="${i}" data-f="rho" id="rbp${i}" inputmode="decimal" value="${E(l.rho)}" aria-label="Zichlik, t/m³" title="Zichlik, t/m³"><select data-n="${i}" data-f="wide" aria-label="Kenglik"><option value="0"${l.wide?"":" selected"}>Qatnov qismi</option><option value="1"${l.wide?" selected":""}>Qatnov + yoqa</option></select><span><button type="button" class="bt" data-up="${i}" aria-label="Yuqoriga">↑</button> <button type="button" class="bt" data-dn="${i}" aria-label="Pastga">↓</button> <button type="button" class="bt" data-rm="${i}" aria-label="O‘chirish">✕</button></span></div>`).join("")+`<div class="rb-note">Ustunlar: nomi · qalinlik (sm) · zichlik (t/m³) · kenglik</div>`}
function upd(){const err=validate(S.g,S.layers);
 GEO.forEach(([k])=>{const e=document.getElementById("rbe_"+k),i=document.getElementById("rb_"+k);if(e)e.textContent=err[k]||"";if(i)i.classList.toggle("bad",!!err[k])});
 S.layers.forEach((l,i)=>{const a=document.getElementById("rbt"+i),b=document.getElementById("rbp"+i);if(a)a.classList.toggle("bad",!!err["t"+i]);if(b)b.classList.toggle("bad",!!err["p"+i])});
 document.getElementById("rbe_layers").textContent=err.layers||"";
 const R=document.getElementById("rbRes"),G=document.getElementById("rbSvg"),Lg=document.getElementById("rbLeg");
 if(Object.keys(err).length){R.innerHTML='<span class="rb-note">Natija uchun xato maydonlarni to‘g‘rilang.</span>';G.innerHTML="";Lg.innerHTML="";return}
 const c=cfg(),res=compute(c);save();
 G.innerHTML=svg(c,res);
 Lg.innerHTML=`Toifa: <b>${E(S.cat)}</b> · qatnov qismi (bir yo‘nalish): <b>${res.cw} m</b> · umumiy kenglik: <b>${res.tot} m</b> · konstruksiya qalinligi: <b>${res.thick} sm</b><br>`+res.rows.map(x=>`<span style="display:inline-flex;align-items:center;gap:5px;margin-right:12px"><i style="width:12px;height:12px;border-radius:3px;background:${x.col};display:inline-block"></i>${E(x.name)} — ${x.t} sm</span>`).join("");
 R.innerHTML=`<table class="rb-tbl"><thead><tr><th>Qatlam</th><th>Kenglik, m</th><th>Maydon, m²</th><th>Hajm, m³</th><th>Massa, t</th></tr></thead><tbody>${res.rows.map(x=>`<tr><td>${E(x.name)}</td><td>${fm(x.w)}</td><td>${fm(x.S)}</td><td>${fm(x.V)}</td><td>${fm(x.M)}</td></tr>`).join("")}</tbody><tfoot><tr><th>Jami</th><th></th><th></th><th>${fm(res.V)}</th><th>${fm(res.M)}</th></tr></tfoot></table>`}
window.renderBuilder=function(){if(!S)S=load();full()};
v.addEventListener("input",e=>{const x=e.target;if(x.dataset.g){S.g[x.dataset.g]=x.value;upd()}else if(x.dataset.n!==undefined&&x.dataset.f&&x.tagName==="INPUT"){S.layers[+x.dataset.n][x.dataset.f]=x.value;upd()}});
v.addEventListener("change",e=>{const x=e.target;if(x.id==="rb_cat"){S.cat=x.value;upd()}else if(x.dataset.f==="wide"){S.layers[+x.dataset.n].wide=x.value==="1";upd()}});
v.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.rm!==undefined){S.layers.splice(+d.rm,1);layers();upd()}
 else if(d.up!==undefined&&+d.up>0){const i=+d.up;[S.layers[i-1],S.layers[i]]=[S.layers[i],S.layers[i-1]];layers();upd()}
 else if(d.dn!==undefined&&+d.dn<S.layers.length-1){const i=+d.dn;[S.layers[i+1],S.layers[i]]=[S.layers[i],S.layers[i+1]];layers();upd()}
 else if(b.id==="rbAdd"){if(S.layers.length<12){S.layers.push({name:"Yangi qatlam",t:"10",rho:"2",wide:false});layers();upd()}}
 else if(b.id==="rbApply"){const x=LT.find(q=>q.id===document.getElementById("rbTpl").value);S.layers=x.lay.map(a=>({name:a[0],t:String(a[1]),rho:String(a[2]).replace(".",","),wide:!!a[3]}));layers();upd()}
 else if(b.id==="rbReset"){S=def();full()}
 else if(b.id==="rbPrint")window.print()});
})(typeof window!=="undefined"?window:globalThis);
