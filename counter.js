/* AvtoyulResurs.uz — tashriflar hisoblagichi (anonim: brauzerdagi tasodifiy identifikator, shaxsiy ma’lumot yig‘ilmaydi). */
(function(){
"use strict";
const L={uz:{vc_online:"Hozir saytda",vc_today:"Bugun tashrif buyurdi",vc_total:"Jami tashrif buyuruvchilar",vc_hits:"Jami ko‘rishlar"},
 ru:{vc_online:"Сейчас на сайте",vc_today:"Посетителей сегодня",vc_total:"Всего посетителей",vc_hits:"Всего посещений"},
 en:{vc_online:"Online now",vc_today:"Visitors today",vc_total:"Total visitors",vc_hits:"Total visits"}};
for(const k in L)Object.assign(T[k]||(T[k]={}),L[k]);
const st=document.createElement("style");st.textContent=`
footer .vc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:24px}
footer .vc div{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:12px 16px}
footer .vc b{display:block;color:#fff;font-size:22px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.2}
footer .vc span{font-size:12.5px;color:#9fb3cc}
footer .vc .on b:before{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:#3fc28c;margin-right:8px;vertical-align:middle;box-shadow:0 0 0 4px rgba(63,194,140,.18)}
@media (max-width:700px){footer .vc{grid-template-columns:1fr 1fr}}`;
document.head.appendChild(st);
const copy=document.querySelector("footer .copy");if(!copy)return;
const box=document.createElement("div");box.className="vc";box.id="visitCounter";box.setAttribute("aria-live","off");
const cell=(k,c)=>`<div class="${c||""}"><b data-vc="${k}">—</b><span data-i="vc_${k}">${t("vc_"+k)}</span></div>`;
box.innerHTML=cell("online","on")+cell("today")+cell("total")+cell("hits");
copy.parentNode.insertBefore(box,copy);
const fmt=n=>Number(n||0).toLocaleString("ru-RU").replace(/ /g," ");
function paint(r){if(!r)return;const m={online:r.online,today:r.today,total:r.total,hits:r.total_hits};
  for(const k in m){const e=box.querySelector(`[data-vc="${k}"]`);if(e)e.textContent=fmt(m[k])}}
function uid(){try{let v=localStorage.getItem("yr_uid");if(!v){v="u"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);localStorage.setItem("yr_uid",v)}return v}catch(e){return "u"+Math.random().toString(36).slice(2,12)}}
let first=true;
async function ping(){const sb=window.YR_SB;if(!sb)return;
  let isNew=false;if(first){try{isNew=!sessionStorage.getItem("yr_vs");sessionStorage.setItem("yr_vs","1")}catch(e){isNew=true}}
  first=false;
  try{const {data,error}=await sb.rpc("track_visit",{p_uid:uid(),p_new:isNew});if(!error)paint(data)}catch(e){}}
setTimeout(ping,800);
setInterval(()=>{if(document.visibilityState==="visible")ping()},120000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")ping()});
})();
