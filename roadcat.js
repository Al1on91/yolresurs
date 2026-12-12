/* AvtoyulResurs.uz — «Yo‘l toifalari» tayyor javob kartasi (Savol-javob bo‘limida).
   Manba: «Yo‘l toifasi parametrlari» jadvali; kengliklar ШНҚ 2.05.02-23 (6-jadval, 59-band) bilan solishtirilgan. */
(function(){
  const C={
    "Ia":{n:"Ia (avtomagistral)",sp:"150 km/soat dan yuqori",ln:"4 va undan ortiq",lw:3.75,cw:"≥ 15 (4 × 3,75)",sh:3.75,edge:.75,hard:2.5,bed:"28,5 va undan ortiq",ti:"14 000 dan ortiq",ax:13},
    "Ib":{n:"Ib (tezkor yo‘l)",sp:"120 km/soat dan yuqori",ln:"4 va undan ortiq",lw:3.75,cw:"≥ 15 (4 × 3,75)",sh:3.75,edge:.75,hard:2.5,bed:"27,5 va undan ortiq",ti:"14 000 dan ortiq",ax:13},
    "II":{n:"II toifa",sp:"120 km/soat dan yuqori",ln:"2",lw:3.75,cw:"7,5 (2 × 3,75)",sh:3.75,edge:.75,hard:2.5,bed:"15",ti:"6 000–14 000",ax:13},
    "III":{n:"III toifa",sp:"100 km/soat dan yuqori",ln:"2",lw:3.5,cw:"7,0 (2 × 3,5)",sh:2.5,edge:.5,hard:1.5,bed:"12",ti:"2 000–6 000",ax:10},
    "IV":{n:"IV toifa",sp:"80 km/soat dan yuqori",ln:"2",lw:3,cw:"6,0 (2 × 3,0)",sh:2,edge:.5,hard:1,bed:"10",ti:"200–2 000",ax:10},
    "V":{n:"V toifa",sp:"60 km/soat dan yuqori",ln:"1",lw:4.5,cw:"4,5 (1 × 4,5)",sh:1.75,edge:null,hard:null,bed:"8",ti:"200 gacha",ax:10}
  };
  const f=v=>String(v).replace(".",",");
  const MAP={"1":["Ia","Ib"],"1a":["Ia"],"ia":["Ia"],"1b":["Ib"],"ib":["Ib"],"1б":["Ib"],"iб":["Ib"],"i":["Ia","Ib"],"2":["II"],"ii":["II"],"3":["III"],"iii":["III"],"4":["IV"],"iv":["IV"],"5":["V"],"v":["V"]};
  const tok="(?:ia|ib|iб|1a|1b|1б|iii|ii|iv|i|v|[1-5])";
  window.roadCatCard=function(q,lang){
    const s=String(q||"").toLowerCase().replace(/[’‘ʻʼ`']/g,"");
    if(!/toifa|тоифа|категор|categor|class/.test(s))return "";
    const found=[];
    [new RegExp("(?:^|[^a-zа-я0-9])("+tok+")[\\s-]*(?:toifa|тоифа|категор)","g"),new RegExp("(?:toifa|toifasi|категори\\w*|category|class)\\s*("+tok+")(?![a-zа-я0-9])","g")].forEach(re=>{let m;while((m=re.exec(s)))(MAP[m[1]]||[]).forEach(k=>{if(found.indexOf(k)<0)found.push(k)})});
    const keys=found.length?found:Object.keys(C);
    const asksWidth=/eni|kenglig|ширин|width|poy|qatnov/.test(s);
    const row=(l,g)=>`<tr><th style="text-align:left;font-weight:600;padding:6px 10px 6px 0;white-space:nowrap">${l}</th>${keys.map(k=>`<td style="padding:6px 8px">${g(C[k])}</td>`).join("")}</tr>`;
    const rows=[["Tasmalar soni",c=>c.ln],["Harakat tasmasi kengligi, m",c=>f(c.lw)],["Qatnov qismi kengligi, m (hisob)",c=>c.cw],["Yo‘l yoqasi, m",c=>f(c.sh)],["Chetki tasma, m",c=>c.edge==null?"—":f(c.edge)],["Mustahkamlangan qism, m",c=>c.hard==null?"—":f(c.hard)],["Yo‘l poyi kengligi, m",c=>c.bed],["Hisobiy tezlik",c=>c.sp],["Harakat jadalligi, dona/kun",c=>c.ti],["Eng yuklangan o‘q, t",c=>c.ax]];
    let lead="";
    if(found.length===1){const c=C[found[0]];lead=`<p style="margin:0 0 10px"><b>${c.n}</b>: ${c.ln} ta harakat tasmasi, har biri ${f(c.lw)} m. Qatnov qismi ${c.cw} m, yo‘l poyi ${c.bed} m.</p>`}
    else if(found.length===2){lead=`<p style="margin:0 0 10px">«1-toifa» ikki turga bo‘linadi: <b>Ia</b> (avtomagistral) va <b>Ib</b> (tezkor yo‘l). Ikkalasida ham tasma kengligi 3,75 m, farqi yo‘l poyida (28,5 va 27,5 m dan ortiq).</p>`}
    return `<div class="gl-ans"><span class="gl-badge">Yo‘l toifalari</span>${lead}<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:14px"><thead><tr><th></th>${keys.map(k=>`<th style="text-align:left;padding:6px 8px">${C[k].n}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>row(r[0],r[1])).join("")}</tbody></table></div><p class="note" style="margin:10px 0 0">Manba: «Yo‘l toifasi parametrlari» jadvali; kengliklar ШНҚ 2.05.02-23, 6-jadval (59-band) bilan tekshirilgan. «Qatnov qismi» — tasmalar soni × tasma kengligi (hisob). ${asksWidth?"Qiymatlar loyiha uchun emas, umumiy ma’lumot uchun; aniq talab uchun ШНҚ matniga qarang.":""}</p></div>`;
  };
})();
