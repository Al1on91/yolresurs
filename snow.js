/* AvtoyulResurs.uz — qishki qor effekti (mavsumiy).
   O‘chirish: index.html ichidan <script src="snow.js…"> qatorini o‘chiring (yoki fayl 22.03.2027 dan keyin o‘zi to‘xtaydi).
   Imkoniyatlar: yog‘ayotgan qor; kartalar ustida yig‘ilgan qor; qorni bossangiz — dumaloq qor to‘pi,
   to‘pni bossangiz — dumalab tushib ketadi; chap pastdagi ❄ tugmasi — yoqish/o‘chirish va “qorni tushirish”. */
(function(){
"use strict";
var END=new Date("2027-03-22T00:00:00+05:00");
if(Date.now()>END)return;
var KEY="snowOff",root=document.documentElement;
function isOff(){try{return localStorage.getItem(KEY)==="1"}catch(e){return false}}
function setOff(v){try{localStorage.setItem(KEY,v?"1":"0")}catch(e){}}
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
var SEL=".hero3,.kpis,.bigsearch,.cat,.askband,.quizband,.nm-tile,.lec-card,.box,.panel";

/* ---------- CSS ---------- */
var svg="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 12" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcebf9"/></linearGradient></defs><path d="M0 0H64V4C60 10 55 11 51 6 47 1 42 8 37 10 32 12 28 5 23 6 18 7 13 12 8 9 5 7 2 8 0 5Z" fill="url(#g)"/></svg>');
var css=
".sn{position:absolute!important;max-width:none!important;left:10px;right:10px;top:-1px;height:0;z-index:3;cursor:pointer;background:url(\""+svg+"\") repeat-x 0 0/64px 100%;filter:drop-shadow(0 0 0 #9fbcdc) drop-shadow(0 1px 0 #9fbcdc) drop-shadow(0 3px 3px rgba(40,80,130,.4));transition:height 22s cubic-bezier(.2,.6,.3,1)}"+
".sn.on{height:var(--max,8px)}"+
".sn.pop{height:0!important;transition:height .45s ease-in}"+
".sn::after{content:\"\";position:absolute;left:0;right:0;top:0;bottom:-7px}"+
".sb{position:absolute!important;max-width:none!important;left:14px;top:-4px;width:20px;height:20px;border-radius:50%;z-index:4;cursor:pointer;background:radial-gradient(circle at 34% 28%,#fff 0,#eef5fc 45%,#c9dbee 100%);box-shadow:0 2px 4px rgba(40,70,110,.45),inset 0 -2px 3px rgba(120,160,205,.45);animation:snPop .5s cubic-bezier(.3,1.6,.5,1) both}"+
"@keyframes snPop{from{transform:scale(0)}to{transform:scale(1)}}"+
"#snowCv{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9980}"+
"html.snow-off .sn,html.snow-off .sb,html.snow-off #snowCv{display:none!important}"+
"#snowUi{position:fixed;left:14px;bottom:14px;z-index:9990;font:600 13.5px system-ui,sans-serif}"+
"#snowUi>button.fab{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:#12365f;color:#fff;font-size:21px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3);display:grid;place-items:center;transition:transform .2s}"+
"#snowUi>button.fab:hover{transform:rotate(30deg) scale(1.06)}"+
"#snowUi.off>button.fab{background:#5b6b7e;opacity:.8}"+
"#snowUi .pop{position:absolute;left:0;bottom:54px;min-width:190px;background:var(--surface,#fff);color:var(--ink,#16202c);border:1px solid var(--line,#d5dde6);border-radius:12px;padding:6px;box-shadow:0 10px 30px rgba(0,0,0,.28);display:none}"+
"#snowUi.open .pop{display:block}"+
"#snowUi .pop button{display:flex;width:100%;gap:8px;align-items:center;border:0;background:transparent;color:inherit;font:inherit;text-align:left;padding:9px 11px;border-radius:8px;cursor:pointer}"+
"#snowUi .pop button:hover{background:rgba(13,90,167,.1)}"+
"@media(max-width:640px){#snowUi{bottom:16px}#snowUi>button.fab{width:40px;height:40px;opacity:.9}}"+
"@media print{#snowCv,.sn,.sb,#snowUi{display:none!important}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---------- yog‘ayotgan qor (canvas) ---------- */
var cv=document.createElement("canvas");cv.id="snowCv";cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
var ctx=cv.getContext("2d"),W=0,H=0,dpr=1,fl=[],running=false,raf=0,spr={};
function sprite(r,dark){var k=r.toFixed(1)+(dark?"d":"l");if(spr[k])return spr[k];var s=Math.ceil(r*2+8),c=document.createElement("canvas");c.width=c.height=s*2;var x=c.getContext("2d");x.scale(2,2);
  x.shadowColor=dark?"rgba(190,215,255,.75)":"rgba(70,120,185,.65)";x.shadowBlur=3;x.fillStyle="#fff";x.beginPath();x.arc(s/2,s/2,r,0,6.2832);x.fill();
  if(!dark){x.shadowBlur=0;x.strokeStyle="rgba(90,140,200,.95)";x.lineWidth=.9;x.stroke()}
  return(spr[k]={c:c,s:s})}
function mk(init){var r=1.4+Math.random()*2.6;return{x:Math.random()*W,y:init?Math.random()*H:-12,r:r,v:.45+r*.28+Math.random()*.5,p:Math.random()*6.28,w:.008+Math.random()*.012,a:.55+Math.random()*.45}}
function resize(){dpr=Math.min(window.devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  var n=Math.round(Math.min(140,Math.max(34,W/11)));while(fl.length<n)fl.push(mk(true));if(fl.length>n)fl.length=n}
function frame(){if(!running)return;var dark=root.getAttribute("data-mode")==="dark";ctx.clearRect(0,0,W,H);
  for(var i=fl.length-1;i>=0;i--){var f=fl[i];f.p+=f.w*8;f.y+=f.v;f.x+=Math.sin(f.p)*.45+.12;
    if(f.y>H+10||f.x>W+10){if(f.tmp){fl.splice(i,1);continue}f.y=-10;f.x=Math.random()*W}
    var sp=sprite(f.r,dark);ctx.globalAlpha=f.a;ctx.drawImage(sp.c,f.x-sp.s/2,f.y-sp.s/2,sp.s,sp.s)}
  ctx.globalAlpha=1;raf=requestAnimationFrame(frame)}
function start(){if(running||reduce||isOff()||document.hidden)return;running=true;resize();raf=requestAnimationFrame(frame)}
function stop(){running=false;cancelAnimationFrame(raf);ctx.clearRect(0,0,W,H)}
function burst(x,y){if(reduce||!running)return;for(var i=0;i<9;i++){var r=1.2+Math.random()*1.8;fl.push({x:x+(Math.random()-.5)*34,y:y+Math.random()*6,r:r,v:.9+Math.random()*1.6,p:Math.random()*6.28,w:.02,a:.95,tmp:1})}}
addEventListener("resize",function(){if(running)resize()});
document.addEventListener("visibilitychange",function(){document.hidden?stop():start()});

/* ---------- yig‘ilgan qor (kartalar ustida) ---------- */
function attach(e){
  var cs=getComputedStyle(e);if(cs.position==="static")e.style.position="relative";
  var c=document.createElement("span");c.className="sn";c.setAttribute("aria-hidden","true");c.title="Qor";
  c.style.setProperty("--max",(10+Math.random()*7).toFixed(1)+"px");
  e.appendChild(c);e._sn={cap:c,ball:null,busy:false};
  if(reduce)c.style.transition="none";
  requestAnimationFrame(function(){requestAnimationFrame(function(){c.classList.add("on")})});
  c.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();toBall(e,ev.clientX,ev.clientY)});
}
function toBall(e,x,y){var s=e._sn;if(!s||s.busy||s.ball)return;
  s.cap.classList.add("pop");burst(x,y);
  var b=document.createElement("span");b.className="sb";b.title="Qor to‘pi — bossangiz dumalab tushadi";b.setAttribute("role","button");
  e.appendChild(b);s.ball=b;
  b.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();dropBall(e)});
}
function dropBall(e,quick){var s=e._sn;if(!s||!s.ball||s.busy)return;s.busy=true;var b=s.ball,w=e.clientWidth,rc=b.getBoundingClientRect();
  function done(){if(b.parentNode)b.parentNode.removeChild(b);s.ball=null;s.busy=false;s.cap.classList.remove("pop");s.cap.classList.remove("on");
    setTimeout(function(){s.cap.classList.add("on")},(quick?3:40+Math.random()*40)*1000)}
  if(reduce||!b.animate){done();return}
  b.style.animation="none";
  var roll=b.animate([{transform:"translateX(0) rotate(0)"},{transform:"translateX("+Math.max(20,w-52)+"px) rotate(620deg)"}],{duration:Math.min(1100,350+w*1.3),easing:"ease-in",fill:"forwards"});
  roll.onfinish=function(){var fall=b.animate([{transform:"translateX("+Math.max(20,w-52)+"px) rotate(620deg)",opacity:1},{transform:"translate("+Math.max(40,w-30)+"px,"+(innerHeight-rc.top+40)+"px) rotate(900deg)",opacity:1}],{duration:650,easing:"cubic-bezier(.5,0,1,.55)",fill:"forwards"});fall.onfinish=done}
}
function scan(){if(isOff())return;var els=document.querySelectorAll(SEL),n=document.querySelectorAll(".sn").length;
  for(var i=0;i<els.length&&n<70;i++){var e=els[i];if(e._sn||e.closest("#snowUi"))continue;if(!e.offsetParent)continue;var r=e.getBoundingClientRect();if(r.width<150||r.height<44)continue;attach(e);n++}}
var tm=0;function later(){clearTimeout(tm);tm=setTimeout(scan,350)}
function sweep(){var all=document.querySelectorAll(".sn.on,.sn:not(.pop)");
  document.querySelectorAll(".sn").forEach(function(c){var e=c.parentNode;if(!e||!e._sn)return;if(e._sn.ball)dropBall(e,true);else{c.classList.add("pop");burst(e.getBoundingClientRect().left+e.clientWidth/2,e.getBoundingClientRect().top);setTimeout(function(){c.classList.remove("pop");c.classList.remove("on");setTimeout(function(){c.classList.add("on")},45000+Math.random()*30000)},500)}})}

/* ---------- boshqaruv tugmasi ---------- */
var ui=document.createElement("div");ui.id="snowUi";
ui.innerHTML='<div class="pop" role="menu"><button type="button" data-a="tg"><span>❄</span><span class="tx"></span></button><button type="button" data-a="sw"><span>🧹</span><span>Qorni tushirish</span></button></div><button type="button" class="fab" aria-label="Qor effekti" title="Qor effekti">❄</button>';
document.body.appendChild(ui);
function paintUi(){var o=isOff();ui.classList.toggle("off",o);ui.querySelector(".tx").textContent=o?"Qor yog‘ishini yoqish":"Qor yog‘ishini o‘chirish";ui.querySelector('[data-a="sw"]').style.display=o?"none":"flex"}
ui.querySelector(".fab").addEventListener("click",function(){ui.classList.toggle("open")});
ui.querySelector(".pop").addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;
  if(b.dataset.a==="tg"){var o=!isOff();setOff(o);root.classList.toggle("snow-off",o);if(o)stop();else{start();scan()}paintUi()}
  else if(b.dataset.a==="sw")sweep();
  ui.classList.remove("open")});
document.addEventListener("click",function(ev){if(!ui.contains(ev.target))ui.classList.remove("open")});

root.classList.toggle("snow-off",isOff());paintUi();
start();scan();
try{new MutationObserver(later).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]})}catch(e){}
setTimeout(scan,1500);setTimeout(scan,4000);
})();
