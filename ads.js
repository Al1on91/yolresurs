/* AvtoyulResurs.uz — reklama joylari.
   Sahifa ichidagi bloklar (.ad-slot[data-slot]) va keng ekrandagi chap/o‘ng vertikal bloklar.
   Reklama ma’lumoti Supabase: col "site", id "ads" → {slots:{home,catalog,doc,left,right:{on,title,text,img,imgId,link,btn,phone,until}}}.
   Faol reklama bo‘lmasa — «Sizning reklamangiz uchun joy» standart bloki ko‘rinadi. Admin panelda «Reklama» bo‘limi. */
(function(){
"use strict";
const TG="https://t.me/Ali_Abduqodirov91", TEL="+998935621291", TEL_T="+998 93 562 12 91";
const SLOTS=[
 {k:"home",   n:"Bosh sahifa — o‘ng ustun",        size:"640 × 260 px (gorizontal, 2,5:1 nisbat) — blok tepasida 320 × 130 px atrofida ko‘rinadi", side:false},
 {k:"catalog",n:"Katalog — chap ustun",            size:"640 × 260 px (gorizontal, 2,5:1 nisbat) — blok tepasida 320 × 130 px atrofida ko‘rinadi", side:false},
 {k:"doc",    n:"Hujjat sahifasi — o‘ng ustun",    size:"640 × 260 px (gorizontal, 2,5:1 nisbat) — blok tepasida 320 × 130 px atrofida ko‘rinadi", side:false},
 {k:"news",   n:"Yangiliklar — sarlavha yonida",   size:"300 × 460 px (tik, 2:3 nisbat) — rasm blokning chap qismida 150 × 230 px atrofida ko‘rinadi", side:false, wide:true},
 {k:"norms",  n:"Me’yorlar — sarlavha yonida",     size:"300 × 460 px (tik, 2:3 nisbat) — rasm blokning chap qismida 150 × 230 px atrofida ko‘rinadi", side:false, wide:true},
 {k:"intl",   n:"Xalqaro manbalar — sarlavha yonida", size:"300 × 460 px (tik, 2:3 nisbat) — rasm blokning chap qismida 150 × 230 px atrofida ko‘rinadi", side:false, wide:true},
 {k:"left",   n:"Chap yon blok (keng ekranlarda)", size:"400 × 520 px (tik, 10:13 nisbat) — blok tepasida 200 × 260 px atrofida ko‘rinadi", side:true},
 {k:"right",  n:"O‘ng yon blok (keng ekranlarda)", size:"400 × 520 px (tik, 10:13 nisbat) — blok tepasida 200 × 260 px atrofida ko‘rinadi", side:true}];
const ART={
L:'<svg viewBox="0 0 200 260" aria-hidden="true"><defs><linearGradient id="sa1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b3a6e"/><stop offset="1" stop-color="#3d86d6"/></linearGradient></defs><rect width="200" height="260" fill="url(#sa1)"/><circle cx="160" cy="44" r="18" fill="#ffd36b"/><path d="M60 260 L92 120 L108 120 L140 260Z" fill="#2b2f36"/><path d="M100 128 L100 260" stroke="#f5c542" stroke-width="3" stroke-dasharray="12 10"/><path d="M0 260 L0 170 Q40 150 70 175 L60 260Z" fill="#2f5d3a"/><path d="M200 260 L200 165 Q165 150 132 178 L140 260Z" fill="#2f5d3a"/><rect x="74" y="200" width="52" height="22" rx="4" fill="#f5a524"/><rect x="84" y="186" width="26" height="16" rx="3" fill="#ffc861"/><rect x="66" y="218" width="16" height="14" rx="7" fill="#8a8f99"/><rect x="118" y="218" width="16" height="14" rx="7" fill="#8a8f99"/><g fill="#e57b5c"><path d="M30 236 l8 -22 l8 22z"/><path d="M162 236 l8 -22 l8 22z"/></g></svg>',
R:'<svg viewBox="0 0 200 260" aria-hidden="true"><defs><linearGradient id="sa2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e7a6e"/><stop offset="1" stop-color="#4cc3b0"/></linearGradient></defs><rect width="200" height="260" fill="url(#sa2)"/><rect y="200" width="200" height="60" fill="#2c6e9b"/><path d="M0 214 Q25 210 50 214 T100 214 T150 214 T200 214" stroke="#a9d8f2" stroke-width="2" fill="none"/><path d="M0 168 Q100 96 200 168" stroke="#f5f8fb" stroke-width="7" fill="none"/><rect x="0" y="166" width="200" height="9" fill="#e6ebf2"/><g stroke="#f5f8fb" stroke-width="2"><path d="M30 146 L30 166M55 128 L55 166M80 117 L80 166M100 114 L100 166M120 117 L120 166M145 128 L145 166M170 146 L170 166"/></g><rect x="18" y="175" width="12" height="40" fill="#dfe7ee"/><rect x="170" y="175" width="12" height="40" fill="#dfe7ee"/><rect x="36" y="157" width="22" height="9" rx="2" fill="#f5a524"/><rect x="130" y="157" width="18" height="9" rx="2" fill="#e57b5c"/><rect x="64" y="30" width="72" height="56" rx="6" fill="#f5f8fb"/><rect x="72" y="38" width="56" height="20" fill="#9fd3ff"/><circle cx="82" cy="72" r="5" fill="#0e7a6e"/><circle cx="100" cy="72" r="5" fill="#f5a524"/><circle cx="118" cy="72" r="5" fill="#e57b5c"/></svg>'
};
const css=`
.side-ad{position:fixed;z-index:40;display:none;flex-direction:column;background:var(--surface);border:2px dashed color-mix(in srgb,var(--brand-2) 45%,var(--line));border-radius:12px;overflow:hidden;box-shadow:0 6px 22px rgba(11,58,110,.08);font-size:13.5px;line-height:1.45;color:var(--muted)}
.side-ad.on{display:flex}.side-ad.paid,.ad-slot.paid{border-style:solid;border-width:1px;border-color:var(--line)}
.side-ad svg{display:block;width:100%;height:auto}
.side-ad .sa-b{padding:12px 13px 14px}
.side-ad .lbl{font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.side-ad b{display:block;color:var(--ink);font-size:15.5px;line-height:1.3;margin:5px 0 6px}
.side-ad .btn{display:flex;justify-content:center;margin:12px 0 8px;width:100%;box-sizing:border-box;text-align:center}
.side-ad .sa-tel,.ad-slot .sa-tel{display:block;text-align:center;font-weight:700;color:var(--link);text-decoration:none;white-space:nowrap;font-size:13.5px}
.side-ad .sa-tel:hover,.ad-slot .sa-tel:hover{text-decoration:underline}
.ad-img{display:block;width:100%;object-fit:cover;background:var(--surface2)}
.ad-slot .ad-img{aspect-ratio:320/130}.side-ad .ad-img{aspect-ratio:200/260}
.ad-cta .sa-tel{display:inline;text-align:left}
.news-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(360px,470px);gap:28px;align-items:start;margin-bottom:22px}.news-top .page-h{margin-bottom:0}
.ad-wide{display:grid;grid-template-columns:150px minmax(0,1fr);margin-top:6px}.ad-wide .ad-art,.ad-wide .ad-art>a{display:block;height:100%}.ad-wide .ad-art svg{width:100%;height:100%;display:block}
.ad-wide .ad-img{aspect-ratio:auto;height:100%;min-height:150px}.ad-wide .ad-body{padding:12px 16px 14px;font-size:13.5px;line-height:1.45}.ad-wide b{font-size:16px;margin:4px 0 4px}.ad-wide .ad-cta{margin-top:10px}
@media (max-width:980px){.news-top{grid-template-columns:1fr;gap:14px}.ad-wide{margin-top:0}}
@media (max-width:520px){.ad-wide{grid-template-columns:110px minmax(0,1fr)}}
@media print{.side-ad{display:none!important}}
.adm-ads .slot{display:grid;grid-template-columns:1fr auto;gap:6px 14px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin-bottom:10px;background:var(--surface)}
.adm-ads .slot .st{font-size:12.5px;font-weight:700;border-radius:999px;padding:2px 9px;display:inline-block;margin-right:8px}
.adm-ads .st.def{background:var(--surface2);color:var(--muted)}.adm-ads .st.on{background:var(--ok-bg);color:var(--ok)}.adm-ads .st.exp{background:var(--warn-bg);color:var(--warn)}
.adm-ads .ed{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:22px;align-items:start}
@media (max-width:900px){.adm-ads .ed{grid-template-columns:1fr}}
.adm-ads .field{margin-bottom:14px}.adm-ads .field input,.adm-ads .field textarea{width:100%;box-sizing:border-box}
.adm-ads .ed.wide{grid-template-columns:1fr}.adm-ads .ed.wide .pv{order:-1;position:static;max-width:470px}
.adm-ads .pv{position:sticky;top:110px}.adm-ads .pv .side-ad{position:static;display:flex;width:200px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const tr=k=>(typeof t==="function"?t(k):k);
const E=s=>(typeof esc==="function"?esc(s):String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])));
const okU=u=>/^https?:\/\/[^\s"'<>]+$/i.test(String(u||"").trim());
const today=()=>new Date(Date.now()+5*3600e3).toISOString().slice(0,10);
let AD={};
const active=a=>!!(a&&a.on&&(a.title||a.img)&&(!a.until||a.until>=today()));
window.adsActiveCount=()=>SLOTS.filter(s=>active(AD[s.k])).length||"";

/* ---------- markup ---------- */
function defaultInner(art){
  return ART[art]+`<div class="sa-b"><span class="lbl" data-i="ad_tag">${tr("ad_tag")}</span><b data-i="ad_h">${tr("ad_h")}</b><span data-i="ad_p">${tr("ad_p")}</span>`+
    `<a class="btn sm" href="${TG}" target="_blank" rel="noopener noreferrer"><span data-i="ad_btn">${tr("ad_btn")}</span></a><a class="sa-tel" href="tel:${TEL}">${TEL_T}</a></div>`}
function paidInner(a,side){
  let link=okU(a.link)?a.link.trim():"";const img=okU(a.img)?a.img.trim():"";
  let tel=String(a.phone||"").replace(/[^\d+]/g,"");
  const own=!link&&!tel; // havola ham, telefon ham kiritilmagan — platforma egasining aloqasi ko‘rsatiladi
  if(own){link=TG;tel=TEL;a=Object.assign({},a,{phone:TEL_T,btn:(a.btn&&a.btn!=="Batafsil")?a.btn:tr("ad_btn")})}
  const imgH=img?`<img class="ad-img" src="${E(img)}" alt="${E(a.title||"")}" loading="lazy" referrerpolicy="no-referrer">`:"";
  const pic=link&&imgH?`<a href="${E(link)}" target="_blank" rel="noopener sponsored" tabindex="-1">${imgH}</a>`:imgH;
  const body=`<span class="lbl">${E(tr("ad_tag"))}</span>${a.title?`<b>${E(a.title)}</b>`:""}${a.text?`<span>${E(a.text)}</span>`:""}`;
  const btn=link?`<a class="btn sm" href="${E(link)}" target="_blank" rel="noopener ${own?"noreferrer":"sponsored"}">${E(a.btn||"Batafsil")}</a>`:"";
  const ph=tel?`<a class="sa-tel" href="tel:${E(tel)}">${E(a.phone)}</a>`:"";
  if(side)return pic+`<div class="sa-b">${body}${btn}${ph}</div>`;
  return `<div class="ad-art">${pic}</div><div class="ad-body">${body}${btn||ph?`<div class="ad-cta">${btn}${ph}</div>`:""}</div>`;
}
/* in-page slots */
const DEF=new Map();
function paintSlots(){
  document.querySelectorAll(".ad-slot[data-slot]").forEach(el=>{
    if(el.closest(".adm-ads"))return;
    if(!DEF.has(el.dataset.slot)&&!el.classList.contains("paid"))DEF.set(el.dataset.slot,el.innerHTML);
    const a=AD[el.dataset.slot];
    if(active(a)){const h=paidInner(a,false);if(el.innerHTML!==h)el.innerHTML=h;el.classList.add("paid")}
    else if(el.classList.contains("paid")){el.innerHTML=DEF.get(el.dataset.slot)||"";el.classList.remove("paid")}
  });
}
/* side blocks */
function make(side){const d=document.createElement("aside");d.className="side-ad";d.setAttribute("aria-label",tr("ad_tag"));d.dataset.slot=side==="L"?"left":"right";d.dataset.art=side;d.innerHTML=defaultInner(side);document.body.appendChild(d);return d}
const L=make("L"),R=make("R");
function paintSide(){[L,R].forEach(e=>{const a=AD[e.dataset.slot];if(active(a)){e.innerHTML=paidInner(a,true);e.classList.add("paid")}else if(e.classList.contains("paid")){e.innerHTML=defaultInner(e.dataset.art);e.classList.remove("paid")}});q()}
const CONTENT=1200, GAP=16;let raf=0;
function place(){raf=0;
  const vw=document.documentElement.clientWidth, g=(vw-CONTENT)/2, w=Math.min(200,Math.floor(g-2*GAP));
  const show=w>=140&&!(location.hash||"").startsWith("#admin");
  [L,R].forEach(e=>e.classList.toggle("on",show));if(!show)return;
  const mast=document.querySelector(".mast");const top=Math.round((mast?Math.max(0,mast.getBoundingClientRect().bottom):0)+20);
  const foot=document.querySelector("footer");const fTop=foot?foot.getBoundingClientRect().top:Infinity;
  [L,R].forEach(e=>{e.style.width=w+"px";e.style.top=top+"px"});
  L.style.left=Math.round((g-w)/2)+"px";R.style.left=Math.round(vw-g+(g-w)/2)+"px";
  [L,R].forEach(e=>{const over=top+e.offsetHeight+16>fTop||top+e.offsetHeight+8>innerHeight;e.style.visibility=over?"hidden":"visible"});
}
function q(){if(!raf)raf=requestAnimationFrame(place)}
addEventListener("resize",q,{passive:true});addEventListener("scroll",q,{passive:true});addEventListener("hashchange",q);
document.addEventListener("load",e=>{if(e.target&&e.target.classList&&e.target.classList.contains("ad-img"))q()},true);
place();setTimeout(place,600);

/* ---------- data ---------- */
let DB=null, ED=null;
(async()=>{try{DB=await window.claude.use("db");
  DB.collection("site").doc("ads").onSnapshot(d=>{const v=d.exists?(d.data()||{}):{};AD=(v&&typeof v.slots==="object"&&v.slots)||{};paintSlots();paintSide();
    if((location.hash||"")==="#admin"&&typeof renderAdmin==="function"&&!ED)renderAdmin()},()=>{})}catch(e){}})();

/* ---------- admin ---------- */
function slotInfo(k){return SLOTS.find(s=>s.k===k)}
function status(a){if(!a||!a.on||!(a.title||a.img))return ["def","Standart blok («Sizning reklamangiz uchun joy»)"];if(a.until&&a.until<today())return ["exp","Muddati tugagan ("+a.until+") — standart blok ko‘rinmoqda"];return ["on","Faol"+(a.until?" — "+a.until+" gacha":"")]}
window.renderAdsAdmin=function(P,warn){
  if(!ED){
    P.innerHTML=`<div class="panel adm-ads">${warn||""}<div class="panel-h"><h2>Reklama joylari</h2></div>
    <p class="note" style="margin:-4px 0 16px">Har bir joyga reklama beruvchining rasmi, matni va havolasini qo‘ying. Reklama o‘chirilsa yoki muddati tugasa, o‘sha joyda avtomatik ravishda «Sizning reklamangiz uchun joy» bloki ko‘rinadi.</p>
    ${SLOTS.map(s=>{const a=AD[s.k];const [c,l]=status(a);return `<div class="slot"><div><b>${E(s.n)}</b><div style="margin-top:4px"><span class="st ${c}">${E(l)}</span>${a&&a.title?`<span class="note" style="display:inline">${E(a.title)}</span>`:""}</div></div><button class="btn sec sm" type="button" data-ad-ed="${s.k}">${a?"Tahrirlash":"Reklama qo‘yish"}</button></div>`}).join("")}</div>`;
    P.querySelectorAll("[data-ad-ed]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.adEd;ED=Object.assign({k,on:true,title:"",text:"",img:"",imgId:"",link:"",btn:"Batafsil",phone:"",until:""},AD[k]||{});renderAdsAdmin(P,warn)}));
    return;
  }
  const s=slotInfo(ED.k);
  P.innerHTML=`<div class="panel adm-ads">${warn||""}<div class="panel-h"><h2>${E(s.n)}</h2></div>
  <div class="ed${s.wide?" wide":""}"><form id="adF" novalidate>
    <label class="switch" style="margin-bottom:14px"><input type="checkbox" id="adOn" ${ED.on?"checked":""}> <span><b>Reklama faol</b> — o‘chirilsa, standart blok ko‘rinadi</span></label>
    <div class="field"><label for="adT">Sarlavha</label><input id="adT" maxlength="70" value="${E(ED.title)}" placeholder="Masalan: «ABC Lab» — yo‘l laboratoriyasi uskunalari"></div>
    <div class="field"><label for="adX">Qisqa matn</label><textarea id="adX" maxlength="220" rows="3" placeholder="1–2 jumla">${E(ED.text)}</textarea></div>
    <div class="field"><label for="adI">Rasm (havola yoki kompyuterdan)</label><input id="adI" type="url" value="${E(ED.img)}" placeholder="https://…jpg">
      <div class="note">Tavsiya etilgan o‘lcham: ${E(s.size)}. Rasm ramkaga moslab qirqiladi.</div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:8px"><label class="btn sec sm" style="cursor:pointer">Kompyuterdan yuklash<input type="file" id="adFile" accept="image/jpeg,image/png,image/webp,image/gif" hidden></label><span class="note" id="adUp"></span>${ED.img?`<button class="btn danger sm" type="button" id="adImgRm">Rasmni olib tashlash</button>`:""}</div></div>
    <div class="field"><label for="adL">Reklama beruvchining havolasi (sayt, Telegram, Instagram)</label><input id="adL" type="url" value="${E(ED.link)}" placeholder="https://…"></div>
    <div class="field"><label for="adB">Tugma matni</label><input id="adB" maxlength="30" value="${E(ED.btn)}"></div>
    <div class="field"><label for="adP">Telefon (ixtiyoriy)</label><input id="adP" maxlength="30" value="${E(ED.phone)}" placeholder="+998 …"><div class="note">Havola ham, telefon ham bo‘sh qoldirilsa, blokda sizning aloqangiz chiqadi: «Reklama joylashtirish» tugmasi (Telegram @Ali_Abduqodirov91) va ${TEL_T}.</div></div>
    <div class="field"><label for="adU">Ko‘rsatish muddati (ixtiyoriy)</label><input id="adU" type="date" value="${E(ED.until)}"><div class="note">Shu sanadan keyin reklama avtomatik yashiriladi.</div></div>
    <p class="err" id="adErr"></p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit">Saqlash</button><button class="btn sec" type="button" id="adCancel">Bekor qilish</button>${AD[ED.k]?`<button class="btn danger" type="button" id="adDel">Reklamani o‘chirish</button>`:""}</div>
  </form>
  <div class="pv"><div class="note" style="margin-bottom:6px"><b>Saytda ko‘rinishi</b></div><div id="adPv"></div></div></div></div>`;
  const $$=id=>P.querySelector("#"+id);
  const collect=()=>{ED.on=$$("adOn").checked;ED.title=$$("adT").value.trim();ED.text=$$("adX").value.trim();ED.img=$$("adI").value.trim();ED.link=$$("adL").value.trim();ED.btn=$$("adB").value.trim()||"Batafsil";ED.phone=$$("adP").value.trim();ED.until=$$("adU").value};
  const pv=()=>{collect();const a=Object.assign({},ED,{on:true,until:""});const has=!!(a.title||a.img);
    $$("adPv").innerHTML=s.side?`<aside class="side-ad on${has?" paid":""}">${has?paidInner(a,true):defaultInner(ED.k==="left"?"L":"R")}</aside>`
      :`<div class="ad ad-slot${s.wide?" ad-wide":""}${has?" paid":""}">${has?paidInner(a,false):(DEF.get(ED.k)||"").replace(/id="(ad\w+)"/g,'id="$1_pv"').replace(/url\(#(ad\w+)\)/g,'url(#$1_pv)')}</div>`};
  pv();P.querySelectorAll("#adF input,#adF textarea").forEach(i=>{i.addEventListener("input",pv);i.addEventListener("change",pv)});
  $$("adCancel").addEventListener("click",()=>{ED=null;renderAdsAdmin(P,warn)});
  if($$("adImgRm"))$$("adImgRm").addEventListener("click",()=>{collect();ED.img="";ED.imgId="";renderAdsAdmin(P,warn)});
  $$("adFile").addEventListener("change",async ev=>{const f=ev.target.files[0];if(!f)return;collect();
    if(f.size>5*1024*1024){$$("adUp").textContent="Rasm 5 MB dan katta bo‘lmasin";return}
    $$("adUp").textContent="Yuklanmoqda… "+f.name;
    try{const A=await window.claude.use("assets");if(!A)throw new Error("ruxsat yo‘q");const r=await A.upload(f);ED.img=r.url;ED.imgId=r.id;renderAdsAdmin(P,warn)}catch(e){$$("adUp").textContent="Rasm yuklanmadi: "+((e&&e.message)||"")}});
  const save=async slots=>{if(!DB)throw new Error("Ma’lumotlar bazasi ulanmagan");await DB.collection("site").doc("ads").set({slots,updatedAt:Date.now()})};
  if($$("adDel"))$$("adDel").addEventListener("click",async()=>{if(!confirm("Bu joydagi reklama o‘chirilsinmi? O‘rniga standart blok ko‘rinadi."))return;
    const slots=Object.assign({},AD);delete slots[ED.k];try{await save(slots);AD=slots;ED=null;paintSlots();paintSide();if(typeof toast==="function")toast("O‘chirildi");if(typeof renderAdmin==="function")renderAdmin()}catch(e){$$("adErr").textContent=(e&&e.message)||"Xato"}});
  $$("adF").addEventListener("submit",async e=>{e.preventDefault();collect();const er=$$("adErr");er.textContent="";
    if(ED.on&&!ED.title&&!ED.img){er.textContent="Sarlavha yoki rasmdan kamida bittasini kiriting.";return}
    if(ED.img&&!okU(ED.img)){er.textContent="Rasm havolasi https:// bilan boshlanishi kerak.";return}
    if(ED.link&&!okU(ED.link)){er.textContent="Havola https:// bilan boshlanishi kerak.";return}
    const {k,...rec}=ED;const slots=Object.assign({},AD,{[k]:rec});
    try{await save(slots);AD=slots;ED=null;paintSlots();paintSide();if(typeof toast==="function")toast("Saqlandi");if(typeof renderAdmin==="function")renderAdmin()}catch(err){er.textContent="Saqlanmadi: "+((err&&err.message)||"")}});
};
addEventListener("hashchange",()=>{if((location.hash||"")!=="#admin")ED=null});
if(typeof admTab!=="undefined"&&admTab==="ads"&&typeof renderAdmin==="function")renderAdmin();
})();
