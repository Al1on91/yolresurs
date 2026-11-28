/* Yo‘lResurs.uz — keng ekranlarda chap va o‘ng bo‘sh joylarga vertikal reklama bloklari (160–200 px). */
(function(){
"use strict";
const TG="https://t.me/Ali_Abduqodirov91", TEL="+998935621291", TEL_T="+998 93 562 12 91";
const ART={
L:'<svg viewBox="0 0 200 260" aria-hidden="true"><defs><linearGradient id="sa1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b3a6e"/><stop offset="1" stop-color="#3d86d6"/></linearGradient></defs><rect width="200" height="260" fill="url(#sa1)"/><circle cx="160" cy="44" r="18" fill="#ffd36b"/><path d="M60 260 L92 120 L108 120 L140 260Z" fill="#2b2f36"/><path d="M100 128 L100 260" stroke="#f5c542" stroke-width="3" stroke-dasharray="12 10"/><path d="M0 190 Q50 170 92 150" stroke="#2e7d4f" stroke-width="0" fill="none"/><path d="M0 260 L0 170 Q40 150 70 175 L60 260Z" fill="#2f5d3a"/><path d="M200 260 L200 165 Q165 150 132 178 L140 260Z" fill="#2f5d3a"/><rect x="74" y="200" width="52" height="22" rx="4" fill="#f5a524"/><rect x="84" y="186" width="26" height="16" rx="3" fill="#ffc861"/><rect x="66" y="218" width="16" height="14" rx="7" fill="#8a8f99"/><rect x="118" y="218" width="16" height="14" rx="7" fill="#8a8f99"/><g fill="#e57b5c"><path d="M30 236 l8 -22 l8 22z"/><path d="M162 236 l8 -22 l8 22z"/></g></svg>',
R:'<svg viewBox="0 0 200 260" aria-hidden="true"><defs><linearGradient id="sa2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e7a6e"/><stop offset="1" stop-color="#4cc3b0"/></linearGradient></defs><rect width="200" height="260" fill="url(#sa2)"/><rect y="200" width="200" height="60" fill="#2c6e9b"/><path d="M0 214 Q25 210 50 214 T100 214 T150 214 T200 214" stroke="#a9d8f2" stroke-width="2" fill="none"/><path d="M0 168 Q100 96 200 168" stroke="#f5f8fb" stroke-width="7" fill="none"/><rect x="0" y="166" width="200" height="9" fill="#e6ebf2"/><g stroke="#f5f8fb" stroke-width="2"><path d="M30 146 L30 166M55 128 L55 166M80 117 L80 166M100 114 L100 166M120 117 L120 166M145 128 L145 166M170 146 L170 166"/></g><rect x="18" y="175" width="12" height="40" fill="#dfe7ee"/><rect x="170" y="175" width="12" height="40" fill="#dfe7ee"/><rect x="36" y="157" width="22" height="9" rx="2" fill="#f5a524"/><rect x="130" y="157" width="18" height="9" rx="2" fill="#e57b5c"/><g fill="#f5f8fb"><rect x="64" y="30" width="72" height="56" rx="6"/></g><rect x="72" y="38" width="56" height="20" fill="#9fd3ff"/><circle cx="82" cy="72" r="5" fill="#0e7a6e"/><circle cx="100" cy="72" r="5" fill="#f5a524"/><circle cx="118" cy="72" r="5" fill="#e57b5c"/></svg>'
};
const css=`
.side-ad{position:fixed;z-index:40;display:none;flex-direction:column;background:var(--surface);border:2px dashed color-mix(in srgb,var(--brand-2) 45%,var(--line));border-radius:12px;overflow:hidden;box-shadow:0 6px 22px rgba(11,58,110,.08);font-size:13.5px;line-height:1.45;color:var(--muted)}
.side-ad.on{display:flex}
.side-ad svg{display:block;width:100%;height:auto}
.side-ad .sa-b{padding:12px 13px 14px}
.side-ad .lbl{font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.side-ad b{display:block;color:var(--ink);font-size:15.5px;line-height:1.3;margin:5px 0 6px}
.side-ad .btn{display:flex;justify-content:center;margin:12px 0 8px;width:100%;box-sizing:border-box;text-align:center}
.side-ad .sa-tel{display:block;text-align:center;font-weight:700;color:var(--link);text-decoration:none;white-space:nowrap;font-size:13.5px}
.side-ad .sa-tel:hover{text-decoration:underline}
@media print{.side-ad{display:none!important}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const tr=k=>(typeof t==="function"?t(k):k);
function make(side){const d=document.createElement("aside");d.className="side-ad";d.setAttribute("aria-label",tr("ad_tag"));
  d.innerHTML=ART[side]+`<div class="sa-b"><span class="lbl" data-i="ad_tag">${tr("ad_tag")}</span><b data-i="ad_h">${tr("ad_h")}</b><span data-i="ad_p">${tr("ad_p")}</span>`+
  `<a class="btn sm" href="${TG}" target="_blank" rel="noopener noreferrer"><span data-i="ad_btn">${tr("ad_btn")}</span></a><a class="sa-tel" href="tel:${TEL}">${TEL_T}</a></div>`;
  document.body.appendChild(d);return d}
const L=make("L"),R=make("R");
const CONTENT=1200, GAP=16;
let raf=0;
function place(){raf=0;
  const vw=document.documentElement.clientWidth, g=(vw-CONTENT)/2;
  const w=Math.min(200,Math.floor(g-2*GAP));
  const hideAdmin=(location.hash||"").startsWith("#admin");
  const show=w>=140&&!hideAdmin;
  [L,R].forEach(e=>e.classList.toggle("on",show));
  if(!show)return;
  const mast=document.querySelector(".mast");const mb=mast?Math.max(0,mast.getBoundingClientRect().bottom):0;
  const top=Math.round(mb+20);
  const foot=document.querySelector("footer");const fTop=foot?foot.getBoundingClientRect().top:Infinity;
  [L,R].forEach(e=>{e.style.width=w+"px";e.style.top=top+"px"});
  L.style.left=Math.round((g-w)/2)+"px";R.style.left=Math.round(vw-g+(g-w)/2)+"px";
  const h=L.offsetHeight;const over=top+h+16>fTop||top+h+8>window.innerHeight;
  [L,R].forEach(e=>{e.style.visibility=over?"hidden":"visible"});
}
const q=()=>{if(!raf)raf=requestAnimationFrame(place)};
addEventListener("resize",q,{passive:true});addEventListener("scroll",q,{passive:true});addEventListener("hashchange",q);
place();setTimeout(place,600);
})();
