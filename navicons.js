/* AvtoyulResurs.uz — yuqori menyu uchun animatsion ikonkalar (o‘zimiz chizgan, chiziqli uslub).
   Ikonka yozuv tepasida; animatsiya faqat sichqoncha ustida/ochiq bo‘limda. Telefonda yashirin.
   O‘chirish: index.html dan shu skript qatorini olib tashlash kifoya. */
(function(){
const nav=document.querySelector("nav.main");if(!nav)return;
const I={
home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path class="m-door" d="M10 19.5v-5h4v5"/>',
lib:'<path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path class="m-pg" d="M12 6v13.5"/>',
norm:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path class="m-ck" d="M9.5 14l2 2 3.5-4"/>',
sec:'<path d="M8 3 5 21M16 3l3 18"/><path class="m-dash" stroke-dasharray="3 3" d="M12 3v18"/>',
edu:'<path d="M2.5 9 12 5l9.5 4L12 13z"/><path d="M6.5 11v4.5c1.5 1.5 3.5 2 5.5 2s4-.5 5.5-2V11"/><path class="m-tas" d="M21.5 9v5"/>',
news:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 12.5h8"/><path class="m-ln" d="M8 16h5"/>',
com:'<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5"/><circle class="m-p2" cx="17" cy="10" r="2.3"/><path d="M16 14.3c2.5.2 4 1.8 4.5 4.2"/>',
more:'<circle class="m-d1" cx="6" cy="12" r="1.6"/><circle class="m-d2" cx="12" cy="12" r="1.6"/><circle class="m-d3" cx="18" cy="12" r="1.6"/>'};
const css=`.ni{display:block;width:20px;height:20px;margin:0 auto 2px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;opacity:.85;transition:transform .2s,opacity .2s}
@media (min-width:901px){nav.main>a:not(.adm-entry):not([hidden]){display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:0}nav.main>.ng>.ng-btn{display:inline-grid;grid-template-columns:auto auto;justify-content:center;align-items:center;column-gap:4px}nav.main>.ng>.ng-btn .ni{grid-column:1/-1}nav.main>a:not(.adm-entry),nav.main>.ng>.ng-btn{line-height:20px}nav.main>a:not(.adm-entry):not([hidden]){padding-top:12px!important;padding-bottom:8px!important}nav.main>.ng>.ng-btn{padding-top:10px;padding-bottom:10px}nav.main>.ng>.ng-btn svg:not(.ni){margin-top:1px}nav.main>a.on .ni,nav.main>.ng.on .ni{opacity:1}
nav.main>a:hover .ni,nav.main>.ng:hover .ni,nav.main>.ng.open .ni{transform:translateY(-2px);opacity:1}}
@media (max-width:900px){.ni{display:none}}
@keyframes niDoor{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.6)}}
@keyframes niPg{0%,100%{transform:scaleX(1)}50%{transform:scaleX(-1)}}
@keyframes niCk{0%{stroke-dasharray:0 20}100%{stroke-dasharray:20 0}}
@keyframes niDash{to{stroke-dashoffset:-12}}
@keyframes niTas{0%,100%{transform:translateY(0)}50%{transform:translateY(2px)}}
@keyframes niLn{0%,100%{stroke-dasharray:5 5}50%{stroke-dasharray:5 0}}
@keyframes niP2{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes niDot{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.m-door,.m-pg,.m-tas,.m-p2,.m-d1,.m-d2,.m-d3{transform-box:fill-box;transform-origin:center bottom}
.m-pg{transform-origin:center}
a:hover .m-door,.ng:hover .m-door{animation:niDoor .7s ease-in-out infinite}
.ng:hover .m-pg,.ng.open .m-pg{animation:niPg 1s ease-in-out infinite}
.ng:hover .m-ck,.ng.open .m-ck,a:hover .m-ck{animation:niCk .8s ease-out infinite}
.ng:hover .m-dash,.ng.open .m-dash{animation:niDash .6s linear infinite}
.ng:hover .m-tas,.ng.open .m-tas{animation:niTas .8s ease-in-out infinite}
a:hover .m-ln{animation:niLn .8s ease-in-out infinite}
.ng:hover .m-p2,.ng.open .m-p2{animation:niP2 .8s ease-in-out infinite}
.ng:hover .m-d1,.ng.open .m-d1{animation:niDot .7s ease-in-out infinite}.ng:hover .m-d2,.ng.open .m-d2{animation:niDot .7s ease-in-out .12s infinite}.ng:hover .m-d3,.ng.open .m-d3{animation:niDot .7s ease-in-out .24s infinite}
@media (prefers-reduced-motion:reduce){.ni *,.ni{animation:none!important;transition:none!important}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const put=(el,k)=>{if(!el||el.querySelector(".ni"))return;el.insertAdjacentHTML("afterbegin",`<svg class="ni" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`)};
put(nav.querySelector('a[data-nav="home"]'),"home");
put(nav.querySelector('a[data-nav="news"]'),"news");
[["lib","lib"],["norm","norm"],["sec","sec"],["edu","edu"],["com","com"],["more","more"]].forEach(([g,k])=>put(nav.querySelector(`.ng[data-g="${g}"] .ng-btn`),k));
})();
