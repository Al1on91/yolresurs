/* AvtoyulResurs.uz — yuqori menyuni mavzuli guruhlarga yig‘ish (pastga ochiladigan ro‘yxatlar).
   Mavjud havolalar (data-nav) o‘zgarmaydi, faqat guruhlar ichiga ko‘chiriladi. */
(function(){
  const L={
    uz:{ng_lib:"Kutubxona",ng_norm:"Me’yorlar",ng_sec:"Yo‘l xo‘jaligi",ng_edu:"Ta’lim",ng_com:"Hamjamiyat",ng_more:"Yana",nav_norms2:"Me’yorlar reyestri",nav_thesis:"Dissertatsiyalar"},
    ru:{ng_lib:"Библиотека",ng_norm:"Нормы",ng_sec:"Дорожное хозяйство",ng_edu:"Обучение",ng_com:"Сообщество",ng_more:"Ещё",nav_norms2:"Реестр норм",nav_thesis:"Диссертации"},
    en:{ng_lib:"Library",ng_norm:"Standards",ng_sec:"Road Sector",ng_edu:"Learning",ng_com:"Community",ng_more:"More",nav_norms2:"Standards register",nav_thesis:"Theses"}};
  try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
  const css=`.ng{position:relative;display:inline-flex}
.ng-btn{background:none;border:0;font:inherit;color:var(--ink);font-weight:600;font-size:15px;padding:10px 10px;border-radius:6px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;white-space:nowrap;position:relative}
.ng-btn:hover,.ng.open .ng-btn{background:var(--surface2)}
.ng-btn svg{transition:transform .15s;opacity:.7}.ng.open .ng-btn svg{transform:rotate(180deg)}
.ng.on .ng-btn{color:var(--brand-2)}
.ng.on .ng-btn::after{content:"";position:absolute;left:14px;right:22px;bottom:2px;height:3px;background:var(--brand-2);border-radius:2px}
:root[data-mode="dark"] .ng.on .ng-btn{color:var(--link)}:root[data-mode="dark"] .ng.on .ng-btn::after{background:var(--link)}
.ng-menu{display:none;position:fixed;z-index:300;min-width:220px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 12px 32px rgba(15,28,45,.18);padding:6px;flex-direction:column}
.ng.open .ng-menu{display:flex}
nav.main .ng-menu a{padding:9px 12px!important;font-size:14.5px!important;border-radius:7px;display:block}
nav.main .ng-menu a.on::after{display:none}
nav.main .ng-menu a.on{background:var(--surface2)}
@media (max-width:1440px){.ng-btn{font-size:14.5px;padding:10px 7px}}
.ng[data-g=more]{display:none}.mast.fitM .ng[data-g=more]{display:inline-flex}.mast.fitM .ng[data-g=com],.mast.fitM nav.main>a[data-nav=news]{display:none}.mast.fitM .ng-btn{padding:10px 4px;font-size:13.5px}
.mast.fit1 .ng-btn{padding:10px 6px;font-size:14px}.mast.fit2 .ng-btn,.mast.fit2b .ng-btn{padding:10px 4px;font-size:13.5px}`;
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  const nav=document.querySelector("nav.main"); if(!nav||nav.dataset.grouped)return; nav.dataset.grouped="1";
  const A=k=>nav.querySelector(`a[data-nav="${k}"]`);
  const mk=(k,i)=>{let a=A(k);if(!a){a=document.createElement("a");a.href="#"+k;a.dataset.nav=k}if(i)a.dataset.i=i;return a};
  const chev='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const group=(id,lab,items)=>{
    const w=document.createElement("div");w.className="ng";w.dataset.g=id;
    const b=document.createElement("button");b.type="button";b.className="ng-btn";b.setAttribute("aria-haspopup","true");b.setAttribute("aria-expanded","false");
    b.innerHTML=`<span data-i="${lab}"></span>${chev}`;
    const m=document.createElement("div");m.className="ng-menu";
    items.forEach(([k,i])=>{const a=mk(k,i);m.appendChild(a)});
    w.append(b,m);return w};
  const home=A("home"),news=A("news"),adm=A("admin"),admE=nav.querySelector("#admEntry");
  const lib=group("lib","ng_lib",[["catalog"],["intl"],["journal","nav_jr"],["ency","nav_ency"]]);
  {const th=document.createElement("a");th.href="#catalog";th.dataset.cat="thesis";th.dataset.i="nav_thesis";const m=lib.querySelector(".ng-menu"),c=m.querySelector('a[data-nav="catalog"]');m.insertBefore(th,c?c.nextSibling:null)}
  const norm=group("norm","ng_norm",[["norms","nav_norms2"],["changes","nav_chg"],["harmon","nav_hm"],["glossary","nav_gl"]]);
  const sec=group("sec","ng_sec",[["projects","nav_prj"],["tenders","nav_tnd"],["tech","nav_tech"],["labs","nav_labs"],["tools","nav_tools"],["builder","nav_builder"],["compare","nav_compare"],["navigator","nav_navigator"],["opendata","nav_od"]]);
  const edu=group("edu","ng_edu",[["lectures","nav_lec"],["quiz","qz_h"],["simulyator","nav_sim"]]);
  const com=group("com","ng_com",[["experts"],["qa"],["upload"]]);
  const more=group("more","ng_more",[["news"],["experts"],["qa"],["upload"]]);
  const rest=[...nav.children].filter(x=>x.tagName==="A"&&x!==home&&x!==news&&x!==adm&&x!==admE&&!x.closest(".ng"));
  [home,lib,norm,sec,edu,news,com,more,...rest,adm,admE].forEach(x=>{if(x)nav.appendChild(x)});
  nav.querySelectorAll(".ng [data-i]").forEach(el=>{try{el.textContent=t(el.dataset.i)}catch(e){}});

  const groups=[...nav.querySelectorAll(".ng")];
  const shut=w=>{w.classList.remove("open");w.querySelector(".ng-btn").setAttribute("aria-expanded","false")};
  const closeAll=ex=>groups.forEach(w=>{if(w!==ex)shut(w)});
  const place=w=>{const b=w.querySelector(".ng-btn"),m=w.querySelector(".ng-menu"),r=b.getBoundingClientRect();
    m.style.top=Math.round(r.bottom+4)+"px";const mw=m.offsetWidth||220;let l=r.left;if(l+mw>innerWidth-8)l=innerWidth-8-mw;m.style.left=Math.max(8,Math.round(l))+"px"};
  const open=w=>{closeAll(w);w.classList.add("open");w.querySelector(".ng-btn").setAttribute("aria-expanded","true");place(w);w._at=Date.now()};
  nav.addEventListener("click",e=>{
    const b=e.target.closest(".ng-btn");
    if(b){e.preventDefault();const w=b.parentNode;if(w.classList.contains("open")&&Date.now()-(w._at||0)>400)shut(w);else open(w);return}
    if(e.target.closest(".ng-menu a"))closeAll();
  });
  document.addEventListener("click",e=>{if(!e.target.closest(".ng"))closeAll()});
  addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
  addEventListener("resize",()=>closeAll());
  addEventListener("scroll",()=>{const w=groups.find(x=>x.classList.contains("open"));if(w)place(w)},{passive:true});
  nav.addEventListener("scroll",()=>closeAll(),{passive:true});
  if(matchMedia("(hover:hover) and (pointer:fine)").matches)groups.forEach(w=>{let tm;
    w.addEventListener("mouseenter",()=>{clearTimeout(tm);open(w)});
    w.addEventListener("mouseleave",()=>{tm=setTimeout(()=>shut(w),200)})});
  const mark=()=>groups.forEach(w=>w.classList.toggle("on",!!w.querySelector(".ng-menu a.on")));
  addEventListener("hashchange",()=>setTimeout(mark,0));
  new MutationObserver(mark).observe(nav,{subtree:true,attributes:true,attributeFilter:["class"]});
  mark();
})();
