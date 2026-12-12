/* AvtoyulResurs.uz — hujjat sahifasida «3D simulyatsiya» tugmasi. Tayyor shablonga bog‘langan hujjatlar: data/simlinks.json */
(function(){
const L={uz:{lab_btn:"3D simulyatsiya",lab_hint:"Maqola mavzusiga mos tayyor 3D shablon ochiladi",sim_m3h:"3D laboratoriya",sim_m3p:"Yuklama, harorat va namlik: formulalar va manbalar bilan 3 ta o‘quv shabloni. Tegishli hujjatlar sahifasida «3D simulyatsiya» tugmasi bor.",sim_b3:"Laboratoriyani ochish"},
ru:{lab_btn:"3D-симуляция",lab_hint:"Откроется готовый 3D-шаблон по теме статьи",sim_m3h:"3D-лаборатория",sim_m3p:"Нагрузка, температура и влага: 3 учебных шаблона с формулами и источниками. На страницах связанных документов есть кнопка «3D-симуляция».",sim_b3:"Открыть лабораторию"},
en:{lab_btn:"3D simulation",lab_hint:"Opens a ready 3D template matching the article topic",sim_m3h:"3D laboratory",sim_m3p:"Load, temperature and moisture: 3 teaching templates with formulas and sources. Related documents have a “3D simulation” button.",sim_b3:"Open the laboratory"}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return L.uz[k]||k}};
let links=null;
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function inject(){
  if(!links)return;const m=location.hash.match(/^#doc-(.+)$/);if(!m)return;
  const id=decodeURIComponent(m[1]),l=links[id];if(!l)return;
  const act=document.querySelector("#docMain .actions");if(!act||act.querySelector("[data-lab]"))return;
  const a=document.createElement("a");a.className="btn";a.dataset.lab="1";a.target="_blank";a.rel="noopener";
  a.href="sim/lab.html?v=20261212g&doc="+encodeURIComponent(id)+"&t="+encodeURIComponent(l.tpl);a.title=tt("lab_hint");
  a.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:-3px;margin-right:6px"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>'+E(tt("lab_btn"));
  act.insertBefore(a,act.firstChild);
}
const dm=document.getElementById("docMain");
if(dm)new MutationObserver(inject).observe(dm,{childList:true});
addEventListener("hashchange",()=>setTimeout(inject,50));
fetch("data/simlinks.json?v="+Math.floor(Date.now()/300000)).then(r=>r.json()).then(j=>{links=j.links||j;inject()}).catch(()=>{});
})();
