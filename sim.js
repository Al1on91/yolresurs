/* AvtoyulResurs.uz — «3D simulyator» (#simulyator). Asl manba: AvtoyulSifat.uz simulyatori (sim/simulator.html, sim/qatlamlar.html). */
(function(){
const L={
uz:{nav_sim:"3D simulyator",sim_h:"Yo‘l qurilishi 3D simulyatori",sim_eb:"Interaktiv simulyator",sim_t:"Yo‘lni zavoddan qabulgacha 3D’da o‘zingiz quring",
 sim_p:"Loyihani tanlang, bitum va materiallarni belgilang, zavodda asfalt tayyorlang, samosval, yotqizgich va katoklarni tanlang, kern oling. Har bir qaror darhol baholanadi: yashil — me’yorda, sariq — ehtiyot, qizil — xato va uning sababi. Oxirida xizmat muddati, xarajat, vaqt va yonilg‘i sarfi bo‘yicha hisobot chiqadi.",
 sim_f1:"9 bosqich: loyiha → asos → materiallar → zavod → tashish → yotqizish → zichlash → nazorat → natija",sim_f2:"3D sahna: sichqoncha bilan aylantirish va yaqinlashtirish",sim_f3:"Har bir tanlov uchun me’yoriy manba, natija — PDF hisobot",
 sim_f4:"«Yo‘l qatlamlari» 3D sinovi: qatlamlarni to‘g‘ri tartibda tanlang, to‘g‘ri va noto‘g‘ri javoblar videosi bilan",sim_f5:"Talabalar, laborantlar va muhandislar malakasini oshirish uchun",
 sim_b1:"Yo‘l qatlamlari: 3D sinov",sim_b2:"Simulyatorni ochish",sim_play:"▶ 3D simulyatorni ochish",sim_c1:"188 °C — bitum kuyadi ✕",sim_c2:"K = 0,995 ✓",
 sim_note:"Simulyator ta’limiy model: natijalar me’yoriy talablarga asoslangan, lekin loyiha hisobi o‘rnini bosmaydi. Kompyuterda yoki planshetda ochish tavsiya etiladi (WebGL kerak).",
 sim_m1h:"Qurilish simulyatori",sim_m1p:"Loyihadan qabul sinovigacha 9 bosqich, har bir qarorga baho va PDF hisobot.",sim_m2h:"Yo‘l qatlamlari: 3D sinov",sim_m2p:"6 savol: yo‘l to‘shamasi qatlamlarini to‘g‘ri tartibda yotqizing, har javobga izoh va video."},
ru:{nav_sim:"3D-симулятор",sim_h:"3D-симулятор строительства дороги",sim_eb:"Интерактивный симулятор",sim_t:"Постройте дорогу в 3D — от завода до приёмки",
 sim_p:"Выберите проект, битум и материалы, приготовьте асфальт на заводе, подберите самосвалы, укладчик и катки, отберите керны. Каждое решение сразу оценивается: зелёный — норма, жёлтый — осторожно, красный — ошибка и её причина. В конце — отчёт о сроке службы, затратах, времени и расходе топлива.",
 sim_f1:"9 этапов: проект → основание → материалы → завод → транспорт → укладка → уплотнение → контроль → результат",sim_f2:"3D-сцена: вращение и масштаб мышью",sim_f3:"Нормативный источник для каждого выбора, итог — PDF-отчёт",
 sim_f4:"3D-тест «Слои дороги»: уложите слои в правильном порядке, с видео правильных и неправильных ответов",sim_f5:"Для студентов, лаборантов и инженеров",
 sim_b1:"Слои дороги: 3D-тест",sim_b2:"Открыть симулятор",sim_play:"▶ Открыть 3D-симулятор",sim_c1:"188 °C — битум горит ✕",sim_c2:"K = 0,995 ✓",
 sim_note:"Симулятор — учебная модель: результаты основаны на нормативных требованиях, но не заменяют проектный расчёт. Рекомендуется компьютер или планшет (нужен WebGL). Интерфейс симулятора — на узбекском.",
 sim_m1h:"Симулятор строительства",sim_m1p:"9 этапов от проекта до приёмки, оценка каждого решения и PDF-отчёт.",sim_m2h:"Слои дороги: 3D-тест",sim_m2p:"6 вопросов: уложите слои дорожной одежды по порядку, с пояснением и видео."},
en:{nav_sim:"3D simulator",sim_h:"Road construction 3D simulator",sim_eb:"Interactive simulator",sim_t:"Build a road in 3D — from the plant to acceptance",
 sim_p:"Choose a project, bitumen and materials, produce asphalt at the plant, pick trucks, paver and rollers, take cores. Every decision is graded at once: green — within the standard, yellow — caution, red — error and its cause. A final report covers service life, cost, time and fuel.",
 sim_f1:"9 stages: project → base → materials → plant → haulage → paving → compaction → control → result",sim_f2:"3D scene: rotate and zoom with the mouse",sim_f3:"A standard reference for every choice, PDF report at the end",
 sim_f4:"“Road layers” 3D test: place the layers in the right order, with videos of right and wrong answers",sim_f5:"For students, lab technicians and engineers",
 sim_b1:"Road layers: 3D test",sim_b2:"Open the simulator",sim_play:"▶ Open the 3D simulator",sim_c1:"188 °C — bitumen burns ✕",sim_c2:"K = 0.995 ✓",
 sim_note:"The simulator is a training model: results follow the standards but do not replace design calculations. Best on a computer or tablet (WebGL required). The simulator interface is in Uzbek.",
 sim_m1h:"Construction simulator",sim_m1p:"9 stages from design to acceptance testing, a grade for every decision and a PDF report.",sim_m2h:"Road layers: 3D test",sim_m2p:"6 questions: place the pavement layers in order, with an explanation and video for each answer."}};
try{for(const k in L)Object.assign(T[k],L[k])}catch(e){}
const tt=k=>{try{return t(k)}catch(e){return L.uz[k]||k}};
const css=`#v-simulyator .sim-band{background:#0b1426;color:#eef3fb;border-radius:22px;padding:34px 34px 30px;margin-top:6px}
.sim-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:34px;align-items:center}
@media(max-width:900px){.sim-g{grid-template-columns:minmax(0,1fr)}#v-simulyator .sim-band{padding:22px 18px}}
.sim-eb{display:inline-flex;align-items:center;gap:10px;color:#38bdf8;font-weight:700;font-size:13.5px}.sim-eb::before{content:"";width:22px;height:2px;background:#38bdf8}
.sim-band h2{font-size:clamp(28px,3.4vw,42px);line-height:1.12;margin:10px 0 12px;color:#fff;font-weight:800;letter-spacing:-.02em}
.sim-band .sub{color:#b8c4d8;font-size:16px;line-height:1.6;margin:0}
.sim-feat{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.sim-feat li{padding-left:22px;position:relative;color:#c3cee0;font-size:15px;line-height:1.5}.sim-feat li::before{content:"✓";position:absolute;left:0;color:#2fd39a;font-weight:800}
.sim-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.sim-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 20px;border-radius:12px;font-weight:700;text-decoration:none;font-size:15px}
.sim-btn.g{background:#151f33;color:#eef3fb;border:1px solid #2a3852}.sim-btn.g:hover{background:#1c2943}
.sim-btn.p{background:#3b7bff;color:#fff;box-shadow:0 10px 30px -10px rgba(59,123,255,.9)}.sim-btn.p:hover{background:#2f6cf0}
.simprev{display:block;border-radius:22px;overflow:hidden;border:1px solid #233149;box-shadow:0 30px 70px -30px rgba(0,0,0,.9);position:relative;aspect-ratio:2/1;background:#0b1426}
.simprev canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.simprev .fb2{position:absolute;inset:0;width:100%;height:100%}.simprev.live .fb2{display:none}
.pchip{position:absolute;top:14px;font-size:13px;font-weight:800;padding:7px 12px;border-radius:10px;background:rgba(7,13,26,.82);backdrop-filter:blur(6px);z-index:2}.pchip.r{left:14px;color:#ff7b7b}.pchip.g{right:14px;color:#2fd39a}
.pplay{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);font-size:14px;font-weight:700;padding:10px 16px;border-radius:12px;background:rgba(59,123,255,.92);color:#fff;white-space:nowrap;z-index:2;box-shadow:0 10px 30px -10px rgba(59,123,255,.9);transition:transform .2s}
.simprev:hover .pplay{transform:translateX(-50%) translateY(-2px)}
.simprev .pv{animation:simpv 7s linear infinite}.simprev .rl2{animation:simrl 7s linear infinite}.simprev .lay{transform-origin:0 0;animation:simlay 7s linear infinite}
@keyframes simpv{from{transform:translateX(40px)}to{transform:translateX(640px)}}@keyframes simrl{from{transform:translateX(-60px)}to{transform:translateX(520px)}}@keyframes simlay{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.sim-mods{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}@media(max-width:700px){.sim-mods{grid-template-columns:1fr}}
.sim-mod{display:block;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px 20px;text-decoration:none;color:var(--ink)}
.sim-mod.wide{grid-column:1/-1}.sim-mod:hover{border-color:var(--brand-2)}.sim-mod b{display:block;font-size:17px;margin-bottom:4px}.sim-mod span{color:var(--muted);font-size:14.5px;line-height:1.5}.sim-mod em{display:block;font-style:normal;color:var(--link);font-weight:700;margin-top:10px;font-size:14px}
.sim-mod{transition:transform .2s,box-shadow .2s,border-color .2s}.sim-mod:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(15,28,45,.14)}
.sim-mod .art{display:block;width:100%;height:78px;border-radius:10px;margin-bottom:12px;background:linear-gradient(180deg,color-mix(in srgb,var(--brand-2) 10%,var(--surface)),var(--surface2));overflow:hidden}
.art .pvr{animation:aPv 7s ease-in-out infinite}.art .fresh{transform-origin:0 0;animation:aFr 7s ease-in-out infinite}.art .wh{transform-box:fill-box;transform-origin:center;animation:aSp 1s linear infinite}
@keyframes aPv{0%{transform:translateX(0)}80%,100%{transform:translateX(190px)}}@keyframes aFr{0%{transform:scaleX(0)}80%,100%{transform:scaleX(1)}}@keyframes aSp{to{transform:rotate(360deg)}}
.art .ly{animation:aDrop 6s ease-out infinite;opacity:0}.art .ly:nth-of-type(2){animation-delay:.45s}.art .ly:nth-of-type(3){animation-delay:.9s}.art .ly:nth-of-type(4){animation-delay:1.35s}
@keyframes aDrop{0%{transform:translateY(-34px);opacity:0}9%{transform:translateY(0);opacity:1}82%{opacity:1}96%,100%{opacity:0}}
.art .crv{stroke-dasharray:420;stroke-dashoffset:420;animation:aDraw 5s ease-in-out infinite}.art .dot{offset-path:path("M14 52 C60 52 76 18 126 22 S210 46 296 12");animation:aDot 5s ease-in-out infinite}.art .glow{animation:aGl 2.4s ease-in-out infinite}
@keyframes aDraw{0%{stroke-dashoffset:420}70%,100%{stroke-dashoffset:0}}@keyframes aDot{0%{offset-distance:0%}70%,100%{offset-distance:100%}}@keyframes aGl{0%,100%{opacity:.25}50%{opacity:.9}}
.art .plg{animation:aPress 4.5s ease-in-out infinite}.art .ndl{transform-origin:215px 30px;animation:aNd 4.5s ease-in-out infinite}.art .hg{transform-box:fill-box;transform-origin:bottom;animation:aHg 4.5s ease-in-out infinite}
@keyframes aPress{0%,10%{transform:translateY(0)}55%{transform:translateY(7px)}70%,100%{transform:translateY(0)}}@keyframes aNd{0%,10%{transform:rotate(-80deg)}55%{transform:rotate(70deg)}70%,100%{transform:rotate(-80deg)}}@keyframes aHg{0%,10%{transform:scaleY(.25)}55%{transform:scaleY(1)}70%,100%{transform:scaleY(.25)}}
@media(prefers-reduced-motion:reduce){.art *{animation:none!important}.art .ly{opacity:1}.art .crv{stroke-dashoffset:0}}
.sim-note{color:var(--muted);font-size:13.5px;margin:14px 0 0}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const main=document.querySelector("main.wrap"),nav=document.querySelector("nav.main");
let v=document.getElementById("v-simulyator");if(!v){v=document.createElement("section");v.className="view";v.id="v-simulyator";main.appendChild(v)}
if(nav&&!nav.querySelector('[data-nav="simulyator"]')){const a=document.createElement("a");a.href="#simulyator";a.dataset.nav="simulyator";a.dataset.i="nav_sim";a.textContent=tt("nav_sim");nav.appendChild(a)}
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SIM="sim/simulator.html",LAY="sim/qatlamlar.html";
const arrow='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
let started=false;
function loadJs(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function loadThree(){return (window.THREE?Promise.resolve():loadJs("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js")).then(()=>window.Kit3D?0:loadJs("sim/kit3d.js?v=20261210c"))}
window.renderSim=function(){
 v.innerHTML=`<div class="page-h"><div class="crumbs"><a href="#home">${E(tt("nav_home"))}</a> / <span>${E(tt("sim_h"))}</span></div><h1>${E(tt("sim_h"))}</h1></div>
 <div class="sim-band"><div class="sim-g"><div><span class="sim-eb">${E(tt("sim_eb"))}</span><h2>${E(tt("sim_t"))}</h2><p class="sub">${E(tt("sim_p"))}</p>
 <ul class="sim-feat">${["sim_f1","sim_f2","sim_f3","sim_f4","sim_f5"].map(k=>`<li>${E(tt(k))}</li>`).join("")}</ul>
 <div class="sim-ctas"><a class="sim-btn g" href="${LAY}">${E(tt("sim_b1"))}</a><a class="sim-btn p" href="${SIM}">${E(tt("sim_b2"))} ${arrow}</a></div></div>
 <a class="simprev" href="${SIM}" aria-label="${E(tt("sim_b2"))}"><canvas id="simcv"></canvas><svg class="fb2" viewBox="0 0 600 300" aria-hidden="true">
 <defs><linearGradient id="simsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa6e6"/><stop offset="1" stop-color="#cfe8f8"/></linearGradient></defs>
 <rect width="600" height="300" fill="url(#simsk)"/><ellipse cx="160" cy="210" rx="220" ry="70" fill="#7fae7a"/><ellipse cx="470" cy="215" rx="200" ry="60" fill="#7fae7a"/>
 <rect y="200" width="600" height="100" fill="#9cc26f"/><rect y="214" width="600" height="40" fill="#8f96a3"/><rect class="lay" y="214" width="600" height="40" fill="#202228"/><rect y="254" width="600" height="22" fill="#5a4a39"/>
 <g class="pv"><rect x="-20" y="196" width="80" height="26" rx="6" fill="#f2a81d"/><rect x="-6" y="172" width="30" height="24" rx="4" fill="#f2a81d"/><rect x="-2" y="176" width="22" height="10" fill="#9fd3ff"/><rect x="-58" y="214" width="44" height="10" fill="#3d4352"/></g>
 <g class="rl2"><rect x="-30" y="190" width="60" height="20" rx="6" fill="#ffcc33"/><rect x="-10" y="168" width="24" height="22" rx="4" fill="#ffcc33"/><circle cx="-20" cy="220" r="13" fill="#8d96a5"/><circle cx="22" cy="220" r="13" fill="#8d96a5"/></g>
 </svg><span class="pchip r">${E(tt("sim_c1"))}</span><span class="pchip g">${E(tt("sim_c2"))}</span><span class="pplay">${E(tt("sim_play"))}</span></a></div></div>
 <div class="sim-mods"><a class="sim-mod" href="${SIM}"><svg class="art" viewBox="0 0 300 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect y="52" width="300" height="26" fill="#454d5a"/><rect class="fresh" x="40" y="52" width="196" height="9" fill="#1d2127"/><path d="M0 66H300" stroke="#e8edf3" stroke-width="2" stroke-dasharray="14 12" opacity=".8"/><g class="pvr"><rect x="34" y="34" width="38" height="18" rx="4" fill="#f5b400"/><rect x="40" y="26" width="16" height="10" rx="2" fill="#f5b400"/><rect x="43" y="28" width="10" height="6" fill="#cfe8f7"/><rect x="26" y="40" width="10" height="12" fill="#4b5563"/><circle cx="46" cy="54" r="7" fill="#2f3742"/><circle cx="64" cy="54" r="7" fill="#2f3742"/></g></svg><b>${E(tt("sim_m1h"))}</b><span>${E(tt("sim_m1p"))}</span><em>${E(tt("sim_b2"))} →</em></a>
 <a class="sim-mod" href="${LAY}"><svg class="art" viewBox="0 0 300 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect x="90" y="6" width="120" height="13" rx="2" class="ly" fill="#2b2f36"/><rect x="90" y="21" width="120" height="14" rx="2" class="ly" fill="#8d7e68"/><rect x="90" y="37" width="120" height="14" rx="2" class="ly" fill="#9aa0a6"/><rect x="90" y="53" width="120" height="18" rx="2" class="ly" fill="#7b5a3c"/><path d="M60 12v56M240 12v56" stroke="currentColor" opacity=".25" stroke-dasharray="3 4"/></svg><b>${E(tt("sim_m2h"))}</b><span>${E(tt("sim_m2p"))}</span><em>${E(tt("sim_b1"))} →</em></a>
 <a class="sim-mod wide" href="sim/lab.html?v=20261213p"><svg class="art" viewBox="0 0 300 78" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect x="40" y="68" width="130" height="6" rx="2" fill="#5b6575"/><rect x="52" y="14" width="6" height="54" fill="#8a94a3"/><rect x="152" y="14" width="6" height="54" fill="#8a94a3"/><rect x="46" y="10" width="118" height="8" rx="2" fill="#6b7686"/><rect x="95" y="52" width="40" height="16" rx="3" fill="#2b2f36"/><rect x="95" y="52" width="40" height="5" rx="2" fill="#4a4f58"/><g class="plg"><rect x="112" y="16" width="6" height="22" fill="#b9c2cf"/><rect x="92" y="38" width="46" height="6" rx="2" fill="#98a3b2"/></g><circle cx="215" cy="30" r="19" fill="#f3f6fa" stroke="#6b7686" stroke-width="3"/><g stroke="#9aa4b2" stroke-width="1.5"><path d="M215 14v4M215 42v4M199 30h4M227 30h4"/></g><g class="ndl"><path d="M215 30L215 15" stroke="#d63b3b" stroke-width="2.4" stroke-linecap="round"/></g><circle cx="215" cy="30" r="2.6" fill="#3a4350"/><rect x="254" y="12" width="9" height="46" rx="4.5" fill="#e8eef5" stroke="#6b7686" stroke-width="2"/><circle cx="258.5" cy="62" r="7" fill="#d63b3b"/><rect class="hg" x="256.5" y="22" width="4" height="38" fill="#d63b3b"/></svg><b>${E(tt("sim_m3h"))}</b><span>${E(tt("sim_m3p"))}</span><em>${E(tt("sim_b3"))} →</em></a></div>
 <p class="sim-note">${E(tt("sim_note"))}</p>`;
 started=false;
 loadThree().then(()=>{if(started)return;started=true;try{preview3D()}catch(e){console.error(e)}}).catch(()=>{});
};
function preview3D(){
 const cv=document.getElementById('simcv');if(!window.THREE||!cv)return;
 const T=THREE;let s=11;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
 const renderer=new T.WebGLRenderer({canvas:cv,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 const scene=new T.Scene();const camera=new T.PerspectiveCamera(34,2,0.3,1500);
 const label=()=>({visible:false});
 /* ---------- textures ---------- */
 const CT=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping}return t};
 const R=()=>rnd();
 const stones=(g,w,h,bg,cols,n,rmin,rmax)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const x=R()*w,y=R()*h,r=rmin+R()*(rmax-rmin);g.fillStyle=cols[(R()*cols.length)|0];g.beginPath();g.ellipse(x,y,r,r*(.6+R()*.4),R()*3,0,7);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(x-r*.25,y-r*.25,r*.4,r*.25,0,0,7);g.fill()}};
 const TX={
  asph:CT(256,256,(g,w,h)=>{g.fillStyle='#2a2c31';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=40+R()*90|0;g.fillStyle=`rgba(${v},${v},${v+4},.55)`;g.fillRect(R()*w,R()*h,1+R()*2,1+R()*2)}},1),
  binder:CT(256,256,(g,w,h)=>stones(g,w,h,'#222428',['#4a4c52','#5c5e64','#3b3d42','#6a6c70'],900,2,7),1),
  gravel:CT(256,256,(g,w,h)=>stones(g,w,h,'#6f6f72',['#9a9a9e','#b3b2b0','#7d7e82','#c4c0b8','#8b8a86'],700,3,9),1),
  sandg:CT(256,256,(g,w,h)=>{stones(g,w,h,'#b79a6e',['#a88b60','#c9ab7c','#8f7a5c','#d8c49a'],1400,1,4);},1),
  soil:CT(256,256,(g,w,h)=>{stones(g,w,h,'#7a5a3c',['#6b4d33','#8a6847','#5e432c','#94714d'],1600,1,4)},1),
  grass:CT(256,256,(g,w,h)=>{g.fillStyle='#5f8f3e';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=R();g.fillStyle=v<.5?'#6fa04a':v<.8?'#557f37':'#7cad55';g.fillRect(R()*w,R()*h,1,2+R()*3)}},1),
  shoulder:CT(256,256,(g,w,h)=>stones(g,w,h,'#9c8a6c',['#b5a283','#8a7a5f','#c2b394'],1200,1,4),1),
 };
 const skyT=CT(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4f93d6');gr.addColorStop(.55,'#a9d3f2');gr.addColorStop(1,'#e8f3fa');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 scene.fog=new T.Fog('#c9deee',260,1300);
 const K=Kit3D(T,scene,renderer,{seed:4242,domeR:1200});

 const hemi=new T.HemisphereLight('#dcecff','#55663f',0.55);scene.add(hemi);
 const sun=new T.DirectionalLight('#fff1d6',2.3);sun.position.set(-40,70,50);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0004;Object.assign(sun.shadow.camera,{left:-50,right:50,top:40,bottom:-40,far:200});scene.add(sun);
 /* ---------- helpers ---------- */
 const MC={};const M=(c,o)=>{const k=c+JSON.stringify(o||{});if(MC[k])return MC[k];const m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7,metalness:.1},o||{}));m.color.convertSRGBToLinear();if(m.emissive)m.emissive.convertSRGBToLinear();return MC[k]=m};
 const UM=(c,o)=>{const m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7,metalness:.1},o||{}));m.color.convertSRGBToLinear();return m};
 const setC=(m,c)=>{m.color.set(c).convertSRGBToLinear()};
 const add=(me,par,x=0,y=0,z=0)=>{me.position.set(x,y,z);me.castShadow=true;me.receiveShadow=true;(par||scene).add(me);return me};
 const box=(w,h,d,m,par,x,y,z)=>add(new T.Mesh(new T.BoxGeometry(w,h,d),m),par,x,y,z);
 const cyl=(rt,rb,h,m,par,x,y,z,seg=20)=>add(new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg),m),par,x,y,z);
 const G=(par,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);(par||scene).add(g);return g};
 const UP=new T.Vector3(0,1,0);
 const beam=(a,b,r,m,par)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();const me=new T.Mesh(new T.CylinderGeometry(r,r,len,6),m);me.position.copy(A).add(B).multiplyScalar(.5);me.quaternion.setFromUnitVectors(UP,d.normalize());me.castShadow=true;(par||scene).add(me);return me};
 const sbeam=(a,b,s,m,par)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();const me=new T.Mesh(new T.BoxGeometry(s,len,s),m);me.position.copy(A).add(B).multiplyScalar(.5);me.quaternion.setFromUnitVectors(UP,d.normalize());me.castShadow=true;me.receiveShadow=true;(par||scene).add(me);return me};
 const BLUE=M('#1d4fae',{metalness:.35,roughness:.45}),YEL=M('#f4b400',{metalness:.3,roughness:.45}),WHT=M('#e9edf2',{metalness:.25,roughness:.35}),GRY=M('#8d96a5',{metalness:.5,roughness:.35}),DRK=M('#2a2f38',{metalness:.3,roughness:.6}),RUB=M('#16181c',{roughness:.9,metalness:0}),GLS=M('#8fb8d8',{metalness:.6,roughness:.05,transparent:true,opacity:.55}),GRT=M('#4a515c',{metalness:.4,roughness:.6});
 const railing=(pts,h,par,m=YEL)=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],len=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(len/1.4));for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[2]+(b[2]-a[2])*k/n;beam([x,a[1],z],[x,a[1]+h,z],.04,m,par)}beam([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.045,m,par);beam([a[0],a[1]+h*.5,a[2]],[b[0],b[1]+h*.5,b[2]],.035,m,par)}};
 const rectRail=(x0,z0,x1,z1,y,par)=>railing([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],[x0,y,z0]],1.05,par);
 const stairs=(x,y,z,h,dx,par)=>{const n=Math.round(h/.25);for(let i=0;i<n;i++)box(.9,.06,.28,GRT,par,x+dx*i/n,y+i*h/n,z);sbeam([x,y,z-.5],[x+dx,y+h,z-.5],.1,YEL,par);sbeam([x,y,z+.5],[x+dx,y+h,z+.5],.1,YEL,par);beam([x,y+1,z+.5],[x+dx,y+h+1,z+.5],.04,YEL,par)};
 const frustum=(rt,rb,h,m,par,x,y,z,seg=4)=>{const me=cyl(rt,rb,h,m,par,x,y,z,seg);if(seg===4)me.rotation.y=Math.PI/4;return me};
 const tire=(par,x,y,z,r=.75,w=.6,rim=YEL)=>{const g=G(par,x,y,z);const t=new T.Mesh(new T.TorusGeometry(r*.72,r*.3,10,22),RUB);g.add(t);t.castShadow=true;t.scale.z=w/(r*.55);const rm=new T.Mesh(new T.CylinderGeometry(r*.48,r*.48,w*.8,16),rim);rm.rotation.x=Math.PI/2;g.add(rm);return g};
 const extr=(pts,depth,m,par,bevel=.08)=>{const sh=new T.Shape();sh.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>sh.lineTo(p[0],p[1]));sh.closePath();const geo=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:8});geo.translate(0,0,-depth/2);const me=new T.Mesh(geo,m);me.castShadow=me.receiveShadow=true;(par||scene).add(me);return me};
 const stadium=(len,h,depth,m,par)=>{const r=h/2,sh=new T.Shape();sh.moveTo(-len/2+r,-r);sh.lineTo(len/2-r,-r);sh.absarc(len/2-r,0,r,-Math.PI/2,Math.PI/2,false);sh.lineTo(-len/2+r,r);sh.absarc(-len/2+r,0,r,Math.PI/2,Math.PI*1.5,false);const geo=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:12});geo.translate(0,0,-depth/2);const me=new T.Mesh(geo,m);me.castShadow=true;(par||scene).add(me);return me};
 const trunkM=M('#6b4f36',{roughness:1}),leafM=UM('#3f7d3a',{roughness:.9}),leafM2=UM('#4f8f45',{roughness:.9});
 const tree=(x,z,s)=>{const g=G(null,x,0,z);cyl(.3*s,.45*s,2.6*s,trunkM,g,0,1.3*s,0,8);const lm=R()>.5?leafM:leafM2;for(let i=0;i<3;i++)add(new T.Mesh(new T.ConeGeometry((2.6-i*.6)*s,(3.4-i*.4)*s,9),lm),g,0,(3.2+i*1.6)*s,0)};

 TX.grass=K.grassTex;TX.grass.repeat.set(90,60);const gm=K.grassMat;gm.color.setRGB(.86,.9,.8);const ground=new T.Mesh(K.groundGeo(600,400,90,60),gm);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 K.hills(0,0,420,40,90,'#ffffff',10);K.hills(0,0,620,70,140,'#cfe0e6',8);
 const busy=(x,z)=>Math.abs(z)<9&&x>-75&&x<85;
 K.scatterTrees(70,[-120,140,-60,-16],busy,.7,1.3,true);K.scatterTrees(220,[-300,300,-300,-60],null,.8,1.4,false);K.scatterTrees(30,[-120,140,22,60],busy,.7,1.3,true);
 K.props([-140,160,-80,70],(x,z)=>Math.abs(z)<8&&x>-75&&x<85,.5);
 const W=7.5,L0=-60,L1=70;
 const mk=(tex,h,y,w,rep)=>{const g=new T.BoxGeometry(1,h,1);g.translate(.5,y+h/2,0);const m=new T.Mesh(g,new T.MeshStandardMaterial({map:tex.clone(),roughness:.9}));m.material.map.needsUpdate=true;m.receiveShadow=true;scene.add(m);m.scale.z=w;return m};
 const base=mk(TX.gravel,.5,0,W,1);base.position.x=L0;base.scale.x=L1-L0;base.material.map.repeat.set((L1-L0)/6,W/6);
 const shl=[mk(TX.shoulder,.45,0,1.8),mk(TX.shoulder,.45,0,1.8)];shl.forEach((m,i)=>{m.position.set(L0,0,(i?1:-1)*(W/2+.9));m.scale.x=L1-L0;m.material.map.repeat.set(20,1)});
 const asph=mk(TX.asph,.22,.5,W);asph.position.x=L0;
 const hot=new T.Mesh(new T.BoxGeometry(1,.23,1),new T.MeshBasicMaterial({color:'#ff7a2a',transparent:true,opacity:.18,toneMapped:false,depthWrite:false}));hot.geometry.translate(.5,.62,0);hot.scale.z=W;scene.add(hot);
 /* ---------- VEHICLES ---------- */
 const trucks=[K.v.truck('#f2b705')];const paver=K.v.paver(),paver2=K.v.paver();
 const rollers={tan:[0,1,2].map(()=>K.v.roller('tan')),pn:[0,1].map(()=>K.v.roller('pn')),stc:[0,1].map(()=>K.v.roller('stc'))};

 const tr=trucks[0];trucks.slice(1).forEach(t=>t.visible=false);
 const pv=paver;paver2.visible=false;pv.userData.scr.scale.z=W;
 const r1=rollers.tan[0],r2=rollers.stc[0];[rollers.tan[1],rollers.tan[2],rollers.pn[0],rollers.pn[1],rollers.stc[1]].forEach(r=>r.visible=false);
 const steam=[];for(let i=0;i<12;i++){const m=new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.2,roughness:1,depthWrite:false});const sp=new T.Mesh(new T.SphereGeometry(1,10,8),m);scene.add(sp);steam.push(sp)}
 function size(){const w=cv.clientWidth,h=cv.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}size();addEventListener('resize',size);
 let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 const RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
 cv.parentElement.classList.add('live');
 function frame(t){const sec=t/1000,cyc=16,p=RMq?.55:(sec%cyc)/cyc,head=-38+p*90;
  asph.scale.x=Math.max(.01,head-L0);asph.material.map.repeat.set(Math.max(.01,(head-L0)/5),W/5);
  hot.position.x=Math.max(L0,head-22);hot.scale.x=Math.min(22,head-L0);
  pv.position.set(head+1,.5,0);
  tr.position.set(head+9.2,.5,0);tr.rotation.y=0;tr.userData.bed.rotation.z=.45+Math.sin(sec*.8)*.05;tr.userData.load.scale.y=.6;tr.userData.tarp.visible=false;
  r1.position.set(head-8+Math.sin(sec*1.1)*3,.72,-1.6);r2.position.set(head-17+Math.sin(sec*.9+1)*3.5,.72,1.5);
  steam.forEach((m,i)=>{const q=((sec/2.5)+i/12)%1;m.position.set(head-3-(i%4)*4+q*1.5,.9+q*3,((i*7)%5-2)*1.2);const r=.4+q*1.2;m.scale.set(r,r,r);m.material.opacity=.18*(1-q)});
  const a=(RMq?0:sec*.05)+.5;camera.position.set(head-2+Math.cos(a)*21,9.5,Math.sin(a)*21+5);camera.lookAt(head-1,1.4,0);
  sun.position.set(head-40,70,50);sun.target.position.set(head,0,0);sun.target.updateMatrixWorld();
  K.update(camera);renderer.render(scene,camera)}
 const lp=t=>{if(vis)frame(t);requestAnimationFrame(lp)};requestAnimationFrame(lp);
}
})();
