/* AvtoyulResurs.uz — simulyator uchun umumiy 3D to‘plam (three.js r128).
   Realistik osmon, tepaliklar, archazor, maysa va yo‘l texnikasi modellari. */
(function(){
window.Kit3D=function(T,scene,renderer,opt){
 opt=opt||{};let seed=opt.seed||1234567;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const lin=c=>new T.Color(c).convertSRGBToLinear();
 const CT=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping}return t};
 const MC={};const M=(c,o)=>{const k=c+JSON.stringify(o||{});if(MC[k])return MC[k];const m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:.1},o||{}));m.color.convertSRGBToLinear();if(o&&o.emissive)m.emissive.convertSRGBToLinear();return MC[k]=m};
 const add=(me,par,x=0,y=0,z=0)=>{me.position.set(x,y,z);me.castShadow=true;me.receiveShadow=true;(par||scene).add(me);return me};
 const box=(w,h,d,m,par,x,y,z)=>add(new T.Mesh(new T.BoxGeometry(w,h,d),m),par,x,y,z);
 const cyl=(rt,rb,h,m,par,x,y,z,seg=20)=>add(new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg),m),par,x,y,z);
 const cylZ=(r,h,m,par,x,y,z,seg=24)=>{const c=cyl(r,r,h,m,par,x,y,z,seg);c.rotation.x=Math.PI/2;return c};
 const cylX=(r,h,m,par,x,y,z,seg=24)=>{const c=cyl(r,r,h,m,par,x,y,z,seg);c.rotation.z=Math.PI/2;return c};
 const sph=(r,m,par,x,y,z)=>add(new T.Mesh(new T.SphereGeometry(r,16,12),m),par,x,y,z);
 const G=(par,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);(par||scene).add(g);return g};
 const UP=new T.Vector3(0,1,0);
 const beam=(a,b,r,m,par,seg=8)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();const me=new T.Mesh(new T.CylinderGeometry(r,r,len,seg),m);me.position.copy(A).add(B).multiplyScalar(.5);me.quaternion.setFromUnitVectors(UP,d.normalize());me.castShadow=true;(par||scene).add(me);return me};
 const sbeam=(a,b,s,m,par,s2)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();const me=new T.Mesh(new T.BoxGeometry(s,len,s2||s),m);me.position.copy(A).add(B).multiplyScalar(.5);me.quaternion.setFromUnitVectors(UP,d.normalize());me.castShadow=true;me.receiveShadow=true;(par||scene).add(me);return me};
 /* extrude a side profile (x,y) along z, centred */
 const shapeOf=pts=>{const sh=new T.Shape();sh.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>{if(p.length===4)sh.quadraticCurveTo(p[0],p[1],p[2],p[3]);else sh.lineTo(p[0],p[1])});sh.closePath();return sh};
 const extr=(pts,depth,m,par,bevel=.06,segs=3)=>{const geo=new T.ExtrudeGeometry(shapeOf(pts),{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:segs,curveSegments:10});geo.translate(0,0,-depth/2);const me=new T.Mesh(geo,m);me.castShadow=me.receiveShadow=true;(par||scene).add(me);return me};
 const rbox=(w,h,d,r,m,par,x,y,z)=>{const me=extr([[-w/2+r,-h/2],[w/2-r,-h/2],[w/2,-h/2,w/2,-h/2+r],[w/2,h/2-r],[w/2,h/2,w/2-r,h/2],[-w/2+r,h/2],[-w/2,h/2,-w/2,h/2-r],[-w/2,-h/2+r],[-w/2,-h/2,-w/2+r,-h/2]],Math.max(.01,d-2*Math.min(r,.08)),m,par,Math.min(r,.08),2);me.position.set(x||0,y||0,z||0);return me};

 /* ---------- textures ---------- */
 const tread=CT(64,256,(g,w,h)=>{g.fillStyle='#1b1c1f';g.fillRect(0,0,w,h);g.fillStyle='#0c0d0f';for(let y=0;y<h;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(w*.45,y+8);g.lineTo(w*.45,y+12);g.lineTo(0,y+4);g.fill();g.beginPath();g.moveTo(w,y+8);g.lineTo(w*.55,y+16);g.lineTo(w*.55,y+20);g.lineTo(w,y+12);g.fill()}},1);tread.repeat.set(1,3);
 const trackT=CT(64,64,(g,w,h)=>{g.fillStyle='#202226';g.fillRect(0,0,w,h);g.fillStyle='#34373d';for(let x=0;x<w;x+=16)g.fillRect(x,0,11,h);g.fillStyle='#121315';for(let x=11;x<w;x+=16)g.fillRect(x,0,2,h)},1);
 const grilleT=CT(64,64,(g,w,h)=>{g.fillStyle='#15171a';g.fillRect(0,0,w,h);g.fillStyle='#3a3e45';for(let y=4;y<h;y+=8)g.fillRect(2,y,w-4,3)},1);
 const hazT=CT(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.translate(w/2,h/2);g.rotate(Math.PI/4);g.fillStyle='#ffffff';g.fillRect(-42,-42,84,84);g.fillStyle='#ff6a00';g.fillRect(-36,-36,72,72);g.setTransform(1,0,0,1,0,0);g.fillStyle='#111';g.beginPath();g.moveTo(64,34);g.quadraticCurveTo(84,60,74,84);g.quadraticCurveTo(64,96,54,84);g.quadraticCurveTo(46,64,64,34);g.fill();g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('3',64,112)});
 const stripeT=CT(128,16,(g,w,h)=>{for(let x=0;x<w;x+=32){g.fillStyle='#e02020';g.fillRect(x,0,16,h);g.fillStyle='#f4f4f4';g.fillRect(x+16,0,16,h)}},1);

 /* ---------- materials ---------- */
 const MAT={
  yel:M('#f2b705',{metalness:.25,roughness:.38}),yel2:M('#e0a600',{metalness:.25,roughness:.45}),
  blk:M('#1d1f23',{metalness:.3,roughness:.55}),dgr:M('#3a3e45',{metalness:.45,roughness:.45}),gry:M('#9aa1ab',{metalness:.6,roughness:.32}),
  steel:M('#c8ccd2',{metalness:.9,roughness:.22}),chrome:M('#e6eaef',{metalness:1,roughness:.12}),
  rub:new T.MeshStandardMaterial({color:lin('#ffffff'),map:tread,roughness:.88,metalness:0}),rubS:M('#191a1d',{roughness:.85,metalness:0}),
  glass:new T.MeshStandardMaterial({color:lin('#7f9fb6'),metalness:.9,roughness:.06,transparent:true,opacity:.62,envMapIntensity:1.4}),
  glassD:M('#1a2430',{metalness:.85,roughness:.08}),
  head:M('#ffffff',{emissive:'#fff6dc',emissiveIntensity:.9,roughness:.2}),tail:M('#c81818',{emissive:'#ff2020',emissiveIntensity:.5,roughness:.3}),
  amber:M('#ff9a1a',{emissive:'#ff7a00',emissiveIntensity:1.2,roughness:.3}),
  vest:M('#ff7a1a',{roughness:.7}),refl:M('#d9dde2',{metalness:.6,roughness:.25,emissive:'#888888',emissiveIntensity:.2}),navy:M('#24324a',{roughness:.8}),skin:M('#d9a37e',{roughness:.7}),helW:M('#f4f5f7',{roughness:.35}),helY:M('#ffd21a',{roughness:.35}),
  white:M('#f1f3f6',{metalness:.3,roughness:.32}),blue:M('#1f5fd0',{metalness:.3,roughness:.38}),
  track:new T.MeshStandardMaterial({color:lin('#ffffff'),map:trackT,roughness:.85,metalness:.2}),
  grille:new T.MeshStandardMaterial({color:lin('#ffffff'),map:grilleT,roughness:.6,metalness:.4}),
  stripe:new T.MeshStandardMaterial({color:lin('#ffffff'),map:stripeT,roughness:.4,emissive:lin('#333333')}),
  haz:new T.MeshStandardMaterial({map:hazT,transparent:true,roughness:.5})
 };

 /* ---------- sky dome with clouds ---------- */
 const skyTex=CT(2048,1024,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1f63bd');gr.addColorStop(.28,'#3f86d8');gr.addColorStop(.44,'#8cc0ea');gr.addColorStop(.5,'#d9eaf6');gr.addColorStop(.52,'#cfe2ef');gr.addColorStop(1,'#b9cfdc');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const puff=(x,y,r,a,col)=>{const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(.55,`rgba(${col},${a*.75})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  const cloud=(cx,cy,sz)=>{const n=8+R()*10|0;const pts=[];for(let i=0;i<n;i++){const dx=(R()-.5)*sz*2.6,dy=-Math.abs(R()-.5)*sz*.9*(1-Math.abs(dx)/(sz*1.5));pts.push([cx+dx,cy+dy,sz*(.35+R()*.45)])}
   pts.forEach(p=>puff(p[0],p[1]+p[2]*.35,p[2]*1.05,.35,'150,165,185'));pts.forEach(p=>puff(p[0],p[1],p[2],.95,'255,255,255'));pts.forEach(p=>puff(p[0]-p[2]*.2,p[1]-p[2]*.25,p[2]*.6,.6,'255,255,255'))};
  const wcl=(x,y,sz)=>{const ss=seed;cloud(x,y,sz);if(x<sz*3){seed=ss;cloud(x+w,y,sz)}if(x>w-sz*3){seed=ss;cloud(x-w,y,sz)}};
  for(let i=0;i<46;i++){const y=h*(.3+R()*.17),sz=10+R()*34*(1-(.47-y/h)*1.2);wcl(R()*w,y,sz)}
  
 });
 const dome=new T.Mesh(new T.SphereGeometry(opt.domeR||1800,64,32),new T.MeshBasicMaterial({map:skyTex,side:T.BackSide,fog:false,depthWrite:false,toneMapped:false}));dome.renderOrder=-10;scene.add(dome);
 scene.background=lin('#bcd7ec');
 const fogC=opt.fogColor||'#c9deee';if(scene.fog)scene.fog.color=lin(fogC);
 {const pm=new T.PMREMGenerator(renderer);const es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(50,32,16),new T.MeshBasicMaterial({map:skyTex,side:T.BackSide})));const gp=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshBasicMaterial({color:lin('#56703f')}));gp.rotation.x=-Math.PI/2;gp.position.y=-3;es.add(gp);scene.environment=pm.fromScene(es,.03).texture}

 /* ---------- grass texture & ground ---------- */
 const grassTex=CT(512,512,(g,w,h)=>{g.fillStyle='#4b7a2b';g.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){const x=R()*w,y=R()*h,r=10+R()*40;const c=R()<.5?'rgba(50,90,25,.2)':'rgba(120,160,60,.15)';g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  const pal=['#5a8a34','#3f6d25','#6c9b3e','#78a748','#34601f','#62923a','#86b252'];g.lineCap='round';
  for(let i=0;i<34000;i++){const x=R()*w,y=R()*h,l=3+R()*7,a=-Math.PI/2+(R()-.5)*.9;g.strokeStyle=pal[(R()*pal.length)|0];g.lineWidth=.8+R()*.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
  for(let i=0;i<260;i++){g.fillStyle=R()<.65?'#f2d64b':R()<.5?'#ffffff':'#c9a8e8';g.beginPath();g.arc(R()*w,R()*h,1+R()*1.3,0,7);g.fill()}},1);
 const noise2=(x,z)=>Math.sin(x*.021+Math.sin(z*.013)*2)*.5+Math.sin(z*.017+x*.006)*.35+Math.sin((x+z)*.051)*.15;
 function groundGeo(w,h,sx,sz){const geo=new T.PlaneGeometry(w,h,sx||120,sz||80);const p=geo.attributes.position,col=new Float32Array(p.count*3);const c1=lin('#ffffff'),c2=lin('#d6e2b4'),c3=lin('#b5c99a'),tmp=new T.Color();
  for(let i=0;i<p.count;i++){const n=noise2(p.getX(i),p.getY(i));tmp.copy(c1).lerp(n>0?c2:c3,Math.min(1,Math.abs(n)*.9));col[i*3]=tmp.r;col[i*3+1]=tmp.g;col[i*3+2]=tmp.b}geo.setAttribute('color',new T.BufferAttribute(col,3));return geo}
 const grassMat=new T.MeshStandardMaterial({map:grassTex,vertexColors:true,roughness:1,metalness:0});

 /* ---------- distant hills (two rings) ---------- */
 const forestTex=CT(1024,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3d6a34');gr.addColorStop(1,'#29462a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<1700;i++){const x=R()*w,y=R()*h,s=4+R()*9;g.fillStyle=R()<.5?'#2b4d2a':R()<.5?'#456f3a':'#58824a';g.beginPath();g.moveTo(x,y-s*1.8);g.lineTo(x+s*.6,y);g.lineTo(x-s*.6,y);g.fill()}
},1);
 function hills(cx,cz,r,hMin,hMax,tint,rep){const N=200,rows=4;const pos=[],uv=[],idx=[];const ph=[R()*6,R()*6,R()*6];
  for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;const hh=hMin+(hMax-hMin)*(.5+.3*Math.sin(a*3+ph[0])+.15*Math.sin(a*7+ph[1])+.08*Math.sin(a*17+ph[2]));
   for(let j=0;j<=rows;j++){const v=j/rows;const rr=r+v*v*hh*1.6;const y=-4+hh*Math.sin(v*Math.PI/2);pos.push(cx+Math.cos(a)*rr,y,cz+Math.sin(a)*rr);uv.push(i/N*rep,v)}}
  for(let i=0;i<N;i++)for(let j=0;j<rows;j++){const a=i*(rows+1)+j,b=a+rows+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const t=forestTex.clone();t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;const m=new T.MeshLambertMaterial({map:t,color:lin(tint),side:T.DoubleSide});const me=new T.Mesh(geo,m);scene.add(me);return me}

 /* ---------- spruce forest (instanced) ---------- */
 function spruceGeo(tiers,wide){const pts=[];const H=10,y0=1.0;const stp=(H-y0-.9)/tiers,th=stp*1.55;pts.push(new T.Vector2(0,y0-.05));
  for(let i=0;i<tiers;i++){const f=1-i/tiers;const y=y0+i*stp;const r=(wide?2.9:2.35)*Math.pow(f,1.05)+.28;pts.push(new T.Vector2(r,y));pts.push(new T.Vector2(r*.38,y+th))}
  pts.push(new T.Vector2(0,H+.2));
  const geo=new T.LatheGeometry(pts,16);const p=geo.attributes.position;const col=new Float32Array(p.count*3);const dark=lin('#56704f'),lite=lin('#ffffff'),tmp=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),yy=p.getY(i);const r=Math.hypot(x,z);const a=Math.atan2(z,x);const j=1+.07*Math.sin(a*6+yy*2.1)+.05*Math.sin(a*11-yy*3.3);if(r>.01){p.setX(i,x*j);p.setZ(i,z*j)}
   const rr=Math.min(1,r/2.2);tmp.copy(dark).lerp(lite,.2+rr*.8);col[i*3]=tmp.r;col[i*3+1]=tmp.g;col[i*3+2]=tmp.b}
  geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();return geo}
 const leafMat=new T.MeshStandardMaterial({color:lin('#ffffff'),vertexColors:true,roughness:.92,metalness:0});
 const trunkMat=M('#5b4330',{roughness:1});
 const SG=[spruceGeo(11,false),spruceGeo(9,true)],TG=new T.CylinderGeometry(.18,.32,2.2,7);TG.translate(0,1.1,0);
 const LEAFC=['#24502a','#2c5a2c','#21482a','#33632f','#2a5628','#3b6a33'].map(lin);
 const dummy=new T.Object3D();
 function forest(list,cast){const groups=[[],[]];list.forEach(t=>groups[t[3]!=null?t[3]:(R()<.5?0:1)].push(t));const out=[];
  groups.forEach((arr,gi)=>{if(!arr.length)return;const im=new T.InstancedMesh(SG[gi],leafMat,arr.length),it=new T.InstancedMesh(TG,trunkMat,arr.length);
   arr.forEach((t,i)=>{const s=t[2];dummy.position.set(t[0],0,t[1]);dummy.rotation.set(0,R()*6.28,0);dummy.scale.set(s*(.85+R()*.3),s,s*(.85+R()*.3));dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);it.setMatrixAt(i,dummy.matrix);im.setColorAt(i,LEAFC[(R()*LEAFC.length)|0])});
   im.castShadow=it.castShadow=!!cast;im.receiveShadow=true;scene.add(im,it);out.push(im,it)});return out}
 function scatterTrees(n,box,avoid,smin,smax,cast){const l=[];let k=0;while(l.length<n&&k<n*30){k++;const x=box[0]+R()*(box[1]-box[0]),z=box[2]+R()*(box[3]-box[2]);if(avoid&&avoid(x,z))continue;l.push([x,z,smin+R()*(smax-smin)])}return forest(l,cast)}

 /* ---------- small props: bushes, rocks, flowers, tufts ---------- */
 function jitter(geo,a){const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=1+a*Math.sin(x*7.1+y*3.3)*Math.cos(z*5.7+x*1.3);p.setXYZ(i,x*k,y*k,z*k)}geo.computeVertexNormals();return geo}
 const bushG=jitter(new T.IcosahedronGeometry(1,2),.22),rockG=jitter(new T.DodecahedronGeometry(1,1),.18),tuftG=new T.ConeGeometry(.22,.55,5),flowerG=new T.IcosahedronGeometry(.09,0);
 function inst(geo,mat,items,cols,cast){const im=new T.InstancedMesh(geo,mat,items.length);items.forEach((t,i)=>{dummy.position.set(t[0],t[1],t[2]);dummy.rotation.set(t[6]||0,t[7]!=null?t[7]:R()*6.28,0);dummy.scale.set(t[3],t[4],t[5]);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);if(cols)im.setColorAt(i,cols[(R()*cols.length)|0])});im.castShadow=!!cast;im.receiveShadow=true;scene.add(im);return im}
 function props(area,avoid,dens){dens=dens||1;const pick=n=>{const o=[];let k=0;while(o.length<n&&k<n*40){k++;const x=area[0]+R()*(area[1]-area[0]),z=area[2]+R()*(area[3]-area[2]);if(avoid&&avoid(x,z))continue;o.push([x,z])}return o};
  const bush=pick(110*dens).map(([x,z])=>{const s=.7+R()*1.1;return[x,s*.45,z,s*(1+R()*.5),s*.75,s]});
  const rock=pick(70*dens).map(([x,z])=>{const s=.35+R()*.9;return[x,s*.15,z,s*(1+R()*.6),s*.55,s]});
  const tuft=pick(2600*dens).map(([x,z])=>{const s=.45+R()*.5;return[x,.18*s,z,s*1.3,s*.7,s*1.3,(R()-.5)*.3]});
  const flw=pick(2400*dens).map(([x,z])=>[x,.12+R()*.12,z,1,1,1]);
  return[inst(bushG,M('#ffffff',{roughness:.9}),bush,['#3f6d2f','#4f7d36','#5a8a3e','#355e2b'].map(lin),true),inst(rockG,M('#ffffff',{roughness:.95}),rock,['#8b8d8f','#a3a19c','#76797d','#9c968c'].map(lin),true),
   inst(tuftG,M('#ffffff',{roughness:1}),tuft,['#4a7a2a','#558532','#3f6d25','#5f8f36'].map(lin),false),inst(flowerG,M('#ffffff',{roughness:.6}),flw,['#f6d84a','#f9e27a','#ffffff','#e9c43a','#c8a6ea'].map(lin),false)]}

 /* ---------- road furniture ---------- */
 function delineator(par,x,z){const g=G(par,x,0,z);box(.14,1.15,.14,M('#f4f5f7',{roughness:.4}),g,0,.58,0);box(.16,.26,.16,M('#d42020',{roughness:.35,emissive:'#550000',emissiveIntensity:.4}),g,0,.95,0);box(.17,.06,.17,MAT.refl,g,0,.72,0);return g}

 /* ---------- vehicle parts ---------- */
 function tire(par,x,y,z,r,w,rimM,opt2){const g=G(par,x,y,z);const ri=r*.6,c=w*.18;
  const pts=[[ri,-w/2],[r*.9,-w/2],[r*.97,-w/2+c*.4],[r,-w/2+c],[r,w/2-c],[r*.97,w/2-c*.4],[r*.9,w/2],[ri,w/2]].map(p=>new T.Vector2(p[0],p[1]));
  const t=new T.Mesh(new T.LatheGeometry(pts,28),MAT.rub);t.rotation.x=Math.PI/2;t.castShadow=true;g.add(t);
  const side=new T.Mesh(new T.RingGeometry(ri*.98,r*.9,28),MAT.rubS);for(const s of[-1,1]){const sd=side.clone();sd.position.z=s*w/2;if(s<0)sd.rotation.y=Math.PI;g.add(sd)}
  const rim=new T.Mesh(new T.CylinderGeometry(ri,ri,w*.86,24),rimM||MAT.gry);rim.rotation.x=Math.PI/2;g.add(rim);
  for(const s of[-1,1]){const hub=new T.Mesh(new T.CylinderGeometry(ri*.42,ri*.5,.06,16),MAT.dgr);hub.rotation.x=Math.PI/2;hub.position.z=s*(w*.43+.02);g.add(hub);
   if(!(opt2&&opt2.noNuts))for(let k=0;k<6;k++){const a=k/6*Math.PI*2;const n=new T.Mesh(new T.CylinderGeometry(.035,.035,.05,6),MAT.chrome);n.rotation.x=Math.PI/2;n.position.set(Math.cos(a)*ri*.3,Math.sin(a)*ri*.3,s*(w*.43+.05));g.add(n)}}
  return g}
 function worker(par,x,y,z,o){o=o||{};const g=G(par,x,y,z);const sit=o.sit;
  if(!sit){for(const s of[-1,1]){beam([0,0,s*.12],[0,.88,s*.12],.085,MAT.navy,g);box(.26,.1,.14,MAT.blk,g,.05,.05,s*.12)}}else{for(const s of[-1,1]){beam([0,.5,s*.12],[.42,.5,s*.12],.085,MAT.navy,g);beam([.42,.5,s*.12],[.42,.05,s*.12],.08,MAT.navy,g)}}
  const by=sit?.5:.88;cyl(.2,.17,.62,MAT.vest,g,0,by+.32,0,10);cyl(.205,.205,.06,MAT.refl,g,0,by+.2,0,10);cyl(.205,.205,.06,MAT.refl,g,0,by+.42,0,10);
  for(const s of[-1,1])beam([0,by+.58,s*.24],[o.arm?.35:.05,by+.12,s*.3],.06,MAT.vest,g);
  sph(.14,MAT.skin,g,0,by+.82,0);const h=add(new T.Mesh(new T.SphereGeometry(.165,14,8,0,Math.PI*2,0,Math.PI/2),o.helmet==='w'?MAT.helW:MAT.helY),g,0,by+.86,0);cyl(.2,.2,.02,o.helmet==='w'?MAT.helW:MAT.helY,g,.03,by+.86,0,14);return g}
 /* ROPS cab with glass */
 function cab(par,x,y,z,w,h,d,frameM,o){o=o||{};const g=G(par,x,y,z);const p=.09;
  for(const sx of[-1,1])for(const sz of[-1,1])box(p,h,p,frameM,g,sx*(w/2-p/2),h/2,sz*(d/2-p/2));
  rbox(w+.18,.16,d+.18,.07,o.roof||frameM,g,0,h+.06,0);box(w,.08,d,frameM,g,0,.04,0);
  const gl=MAT.glass;box(w-.12,h-.15,.04,gl,g,0,h/2,d/2-.04);box(w-.12,h-.15,.04,gl,g,0,h/2,-d/2+.04);box(.04,h-.15,d-.12,gl,g,w/2-.04,h/2,0);box(.04,h-.15,d-.12,gl,g,-w/2+.04,h/2,0);
  if(o.op!==false)worker(g,-.1,.05,0,{sit:true,helmet:o.helmet||'y'});
  if(o.beacon!==false){cyl(.09,.09,.16,MAT.amber,g,w/2-.25,h+.22,d/2-.25,10)}
  return g}
 const hood=(len,h,d,m,par,x,y,z,round)=>{const r=round||.25;const me=extr([[0,0],[len,0],[len,h-r],[len,h,len-r,h],[r,h],[0,h,0,h-r]],d,m,par,.07);me.position.set(x,y,z);return me};

 /* ---------- VEHICLES ---------- */
 function truck(col,o){o=o||{};const g=G();const CB=M(col||'#f2b705',{metalness:.35,roughness:.3});
  // chassis
  for(const s of[-1,1])box(8.6,.3,.16,MAT.blk,g,-.3,.95,s*.52);for(const x of[-3.6,-1.8,0,2])box(.14,.2,1.04,MAT.blk,g,x,.95,0);
  // cab
  const cb=G(g,2.15,1.05,0);
  extr([[0,0],[2.25,0],[2.38,.18],[2.38,1.05],[2.28,1.2],[2.12,2.3],[1.98,2.46],[.08,2.46],[0,2.36]],2.3,CB,cb,.1);
  const ws=box(.04,1.02,2.16,MAT.glass,cb,2.24,1.8,0);ws.rotation.z=-.13;
  for(const s of[-1,1]){box(1.4,.88,.04,MAT.glass,cb,1.12,1.86,s*1.27);box(.04,.9,.02,MAT.blk,cb,.38,1.6,s*1.28);box(1.9,.04,.02,MAT.blk,cb,1.2,.6,s*1.29);
   beam([2.0,1.9,s*1.2],[2.25,1.85,s*1.62],.03,MAT.blk,cb);rbox(.08,.42,.24,.04,MAT.blk,cb,2.25,1.75,s*1.65)}
  box(.06,.7,1.7,MAT.grille,cb,2.42,.75,0);rbox(.3,.32,2.52,.08,MAT.dgr,cb,2.5,.12,0);for(const s of[-1,1]){box(.06,.18,.38,MAT.head,cb,2.43,.45,s*.92);box(.07,.1,.3,MAT.amber,cb,2.43,.28,s*.92)}
  rbox(.5,.1,2.3,.05,CB,cb,1.98,2.47,0);for(const s of[-.5,0,.5])box(.08,.06,.1,MAT.amber,cb,2.1,2.55,s);
  for(const s of[-1,1]){box(.5,.06,.28,MAT.gry,cb,1.9,-.12,s*1.15);box(.5,.06,.28,MAT.gry,cb,1.9,.22,s*1.15)}
  beam([.05,.1,-.85],[.05,2.9,-.85],.07,MAT.chrome,cb);
  cylX(.32,1.1,MAT.chrome,g,1.3,.75,.95,18);box(.8,.5,.5,MAT.blk,g,1.2,.75,-.95);
  for(const s of[-1,1]){const fd=extr([[-.75,0],[.75,0],[.6,.32],[-.6,.32]],.42,MAT.blk,g,.03);fd.position.set(3,1.17,s*1.08)}
  // tipper body
  const bed=G(g,-4.2,1.3,0);const BM=M(o.bed||'#7d848e',{metalness:.55,roughness:.38});
  box(5.9,.16,2.4,BM,bed,2.95,.08,0);
  for(const s of[-1,1]){extr([[0,0],[5.9,0],[5.9,1.55],[.15,1.4]],.08,BM,bed,.02).position.set(0,.1,s*1.2);for(let i=0;i<5;i++)box(.1,1.45,.1,MAT.dgr,bed,.6+i*1.15,.8,s*1.26);box(5.9,.12,.12,MAT.dgr,bed,2.95,1.55,s*1.27);const st=box(5.6,.12,.02,MAT.stripe,bed,2.95,.25,s*1.27);st.material=MAT.stripe}
  box(.12,1.9,2.4,BM,bed,5.9,1.05,0);rbox(.7,.1,2.5,.05,BM,bed,6.2,2.02,0);box(.12,1.5,2.36,BM,bed,.06,.85,0);box(.06,.2,2.2,MAT.stripe,bed,-.02,.35,0);
  const lgeo=new T.SphereGeometry(1,24,12);lgeo.scale(2.75,.72,1.08);const load=add(new T.Mesh(lgeo,M('#1b1c20',{roughness:.55,metalness:.15})),bed,2.95,1.0,0);
  const tarp=box(6,.1,2.56,M('#2f6b3a',{roughness:.9}),bed,2.95,1.68,0);
  // wheels: front single, rear tandem duals
  const wr=.56;for(const z of[1.04,-1.04])tire(g,3,wr,z,wr,.42,MAT.gry);for(const x of[-1.8,-3.2])for(const z of[.82,1.28,-.82,-1.28])tire(g,x,wr,z,wr,.4,MAT.gry,{noNuts:Math.abs(z)<1});
  for(const s of[-1,1]){box(2.6,.06,.5,MAT.blk,g,-2.5,1.2,s*1.12);box(.05,.4,.6,MAT.blk,g,-3.9,1.0,s*1.05);box(.08,.12,.2,MAT.tail,g,-4.25,1.05,s*1.0)}
  g.userData={bed,load,tarp,cab:cb};return g}

 function sprayTruck(){const g=truck('#f1f3f6');const b=g.userData.bed;b.visible=false;g.userData.load.visible=false;
  const tk=G(g,-1.4,2.75,0);const tank=cylX(1.12,5.6,MAT.chrome,tk,0,0,0,32);for(const s of[-1,1]){const cap=add(new T.Mesh(new T.SphereGeometry(1.12,32,12,0,Math.PI*2,0,Math.PI/2),MAT.chrome),tk,s*2.8,0,0);cap.rotation.z=-s*Math.PI/2;cap.scale.y=.28}
  cylX(1.14,5.62,M('#ff7a00',{roughness:.35,metalness:.3}),tk,0,0,0,32).scale.set(1,.08,1);for(const x of[-1.8,0,1.8])cylX(1.15,.08,MAT.dgr,tk,x,0,0,32);
  const hz=new T.Mesh(new T.PlaneGeometry(.9,.9),MAT.haz);hz.position.set(1.6,0,1.16);tk.add(hz);const hz2=hz.clone();hz2.position.z=-1.16;hz2.rotation.y=Math.PI;tk.add(hz2);
  cyl(.3,.3,.3,MAT.dgr,tk,0,1.15,0,16);box(5.2,.06,.5,MAT.gry,tk,0,1.2,0);for(let x=-2.4;x<=2.4;x+=.6)beam([x,1.2,.25],[x,1.55,.25],.02,MAT.yel,tk);beam([-2.4,1.55,.25],[2.4,1.55,.25],.025,MAT.yel,tk);
  box(1.2,1.2,2.2,MAT.dgr,g,-3.9,1.65,0);const bar=G(g,-4.5,.55,0);box(.12,.12,3.1,MAT.steel,bar,0,0,0);const nz=[];for(let i=0;i<11;i++){box(.07,.18,.07,MAT.blk,bar,0,-.12,-1.5+i*.3);const sp=new T.Mesh(new T.ConeGeometry(.16,.5,8,1,true),new T.MeshStandardMaterial({color:lin('#3a2a1c'),transparent:true,opacity:.45,depthWrite:false}));sp.position.set(0,-.45,-1.5+i*.3);bar.add(sp);nz.push(sp)}
  g.userData.nozzles=nz;return g}

 function paver(o){o=o||{};const g=G();const Y=M(o.col||'#f2b705',{metalness:.3,roughness:.35}),D=MAT.dgr;
  for(const z of[-1.12,1.12]){const tr=G(g,.1,.5,z);const sh=shapeOf([[-1.75,-.45],[1.75,-.45],[2.2,-.45,2.2,0],[2.2,.45,1.75,.45],[-1.75,.45],[-2.2,.45,-2.2,0],[-2.2,-.45,-1.75,-.45]]);const tg=new T.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false,curveSegments:10});tg.translate(0,0,-.25);const tm=new T.Mesh(tg,MAT.track);tm.castShadow=true;tr.add(tm);
   for(const x of[-1.7,-.6,.6,1.7])cylZ(.33,.54,MAT.gry,tr,x,0,0,14);box(3.6,.35,.56,D,tr,0,.05,0)}
  rbox(4.8,.55,2.5,.1,D,g,0,1.15,0);
  // hopper
  box(1.9,.15,2.7,D,g,2.75,1.05,0);for(const s of[-1,1]){const wg=box(1.9,1.05,.1,Y,g,2.75,1.7,s*1.4);wg.rotation.x=-s*.42;box(1.9,.08,.14,D,g,2.75,2.18,s*1.62)}box(.12,.85,2.7,Y,g,3.7,1.45,0);for(const s of[-1,1])cylZ(.2,.5,MAT.blk,g,3.85,.75,s*.85,14);
  // body / engine
  const hb=hood(2.7,1.25,2.45,Y,g,-.7,1.42,0,.35);for(let i=0;i<6;i++)box(.06,.55,.02,MAT.blk,g,.7+i*.18,2.05,1.27);for(let i=0;i<6;i++)box(.06,.55,.02,MAT.blk,g,.7+i*.18,2.05,-1.27);
  box(.9,.06,2.5,MAT.grille,g,.4,2.69,0);cyl(.1,.1,.9,MAT.blk,g,1.4,3.1,-.7,10);
  // operator deck
  box(2.1,.1,3.0,MAT.track,g,-1.75,2.05,0);for(const z of[-.75,.75]){rbox(.7,.7,.62,.08,MAT.blk,g,-1.95,2.45,z);rbox(.14,.8,.62,.06,MAT.blk,g,-2.3,2.85,z);box(.35,.9,.5,D,g,-1.2,2.5,z);box(.42,.06,.6,MAT.glassD,g,-1.15,2.98,z)}
  worker(g,-2.05,2.1,.75,{sit:true});
  for(const x of[-2.7,-.35])for(const z of[-1.35,1.35])beam([x,2.1,z],[x,4.25,z],.05,MAT.blk,g);rbox(3.1,.14,3.1,.06,Y,g,-1.5,4.3,0);cyl(.1,.1,.18,MAT.amber,g,-.4,4.45,1.2,10);
  for(const z of[-1.5,1.5])beam([-2.8,2.15,z],[-2.8,3.1,z],.03,MAT.gry,g);beam([-2.8,3.1,-1.5],[-2.8,3.1,1.5],.03,MAT.gry,g);
  // screed (scaled along z to paving width)
  const scr=G(g,-3.05,0,0);box(.95,.62,1,D,scr,0,.72,0);box(.95,.12,1,Y,scr,0,1.08,0);box(.55,.12,1,MAT.track,scr,-.7,.98,0);box(.7,.42,1,MAT.blk,scr,.42,.43,0);
  // augers
  g.userData={scr};return g}

 function roller(type,o){o=o||{};const g=G();
  if(type==='stc'){// single drum soil compactor
   const fr=G(g,2.0,0,0);const dr=cylZ(.86,2.15,MAT.steel,fr,0,.86,0,36);for(const s of[-1,1])cylZ(.88,.06,MAT.dgr,fr,0,.86,s*1.08,36);
   for(const s of[-1,1]){extr([[-1.0,0],[.95,0],[.7,.72],[-1.15,.72],[-1.3,.2]],.16,MAT.yel,fr,.05).position.set(0,1.5,s*1.2);cylZ(.32,.1,MAT.dgr,fr,0,.86,s*1.2,16)}
   box(.12,.12,2.2,MAT.dgr,fr,.95,.95,0);
   rbox(2.5,.38,2.62,.12,MAT.yel,fr,-.05,2.25,0);box(2.4,.08,.1,MAT.blk,fr,-.05,2.0,1.33);
   cyl(.18,.18,.8,MAT.blk,g,.75,1.3,0,12);box(.6,.45,.7,MAT.dgr,g,.62,1.25,0);
   const rb=G(g,-1.35,0,0);hood(3.0,1.35,2.05,MAT.yel,rb,-1.75,1.05,0,.4);box(.06,.75,1.5,MAT.grille,rb,-1.82,1.75,0);for(const s of[-1,1]){box(.05,.14,.3,MAT.tail,rb,-1.82,1.25,s*.82);box(2.5,.1,.32,MAT.blk,rb,-.3,1.05,s*1.12)}
   for(const z of[1.08,-1.08])tire(rb,-.35,.9,z,.9,.72,MAT.yel);
   cab(rb,.05,2.42,0,1.7,1.75,1.75,MAT.blk,{roof:MAT.yel});cyl(.07,.07,.9,MAT.blk,rb,-1.3,2.8,-.7,8);
   return g}
  if(type==='tan'){// tandem asphalt roller
   for(const x of[-1.75,1.75]){cylZ(.68,1.75,MAT.steel,g,x,.68,0,32);for(const s of[-1,1])cylZ(.7,.05,MAT.dgr,g,x,.68,s*.88,32);
    rbox(1.7,.35,1.95,.12,MAT.yel,g,x,1.48,0);for(const s of[-1,1])box(1.4,.75,.1,MAT.yel,g,x,1.1,s*.98);box(1.2,.06,.08,MAT.blk,g,x,1.25,1.02)}
   rbox(2.0,1.05,1.85,.18,MAT.yel,g,0,1.55,0);box(.06,.4,1.2,MAT.grille,g,1.02,1.6,0);
   box(1.4,.1,1.9,MAT.track,g,0,2.12,0);rbox(.55,.55,.55,.08,MAT.blk,g,-.2,2.45,0);box(.3,.6,.5,MAT.dgr,g,.45,2.5,0);worker(g,-.25,2.15,0,{sit:true});
   for(const x of[-.75,.75])for(const z of[-.8,.8])beam([x,2.15,z],[x,3.75,z],.04,MAT.blk,g);rbox(1.9,.12,1.95,.05,MAT.yel,g,0,3.8,0);cyl(.08,.08,.15,MAT.amber,g,.7,3.95,.7,10);
   return g}
  // pneumatic tyre roller
  const BL=M(o.col||'#2462c9',{metalness:.3,roughness:.35});
  for(const x of[-1.55,1.55])for(const z of[-.84,-.28,.28,.84])tire(g,x,.55,z,.55,.34,MAT.gry,{noNuts:true});
  rbox(4.3,1.1,2.1,.2,BL,g,0,1.55,0);box(4.2,.12,2.15,MAT.blk,g,0,1.0,0);box(.06,.5,1.5,MAT.grille,g,2.16,1.6,0);
  cab(g,-.3,2.1,0,1.6,1.6,1.7,MAT.blk,{roof:MAT.yel});
  return g}

 function grader(){const g=G();const Y=MAT.yel;
  // front axle & wheels
  for(const z of[-1.05,1.05])tire(g,4.3,.72,z,.72,.5,Y);box(.3,.25,2.0,MAT.blk,g,4.3,.75,0);
  // gooseneck main frame
  extr([[4.6,1.0],[4.6,1.55],[3.6,2.05],[.2,2.05],[-.6,1.8],[-.6,1.35],[.2,1.55],[3.4,1.55],[4.0,1.0]],.55,Y,g,.05);
  for(const s of[-1,1])box(.18,.22,.18,MAT.amber,g,4.45,1.5,s*.25);
  // circle + moldboard
  const ci=new T.Mesh(new T.TorusGeometry(.85,.07,8,28),MAT.dgr);ci.rotation.x=Math.PI/2;ci.position.set(1.4,1.2,0);g.add(ci);beam([3.6,1.55,0],[1.6,1.2,0],.08,MAT.dgr,g);for(const s of[-1,1])beam([2.2,1.95,s*.3],[1.4,1.25,s*.95],.05,MAT.chrome,g);
  const bl=G(g,1.35,.62,0);bl.rotation.y=.4;const mb=new T.Mesh(new T.CylinderGeometry(.55,.55,3.7,18,1,true,Math.PI*.15,Math.PI*.7),M('#4b5058',{metalness:.6,roughness:.4,side:T.DoubleSide}));mb.rotation.x=Math.PI/2;mb.rotation.z=Math.PI*.05;mb.castShadow=true;bl.add(mb);box(.08,.12,3.7,MAT.steel,bl,.42,-.38,0);
  // cab + engine + tandem
  cab(g,-.55,2.0,0,1.85,1.85,2.0,MAT.blk,{roof:Y});rbox(1.0,.5,2.2,.1,Y,g,-.6,1.72,0);
  hood(2.3,1.3,1.9,Y,g,-3.85,1.25,0,.35);box(.06,.8,1.4,MAT.grille,g,-3.92,1.85,0);cyl(.08,.08,.8,MAT.blk,g,-2.2,2.9,.6,8);
  for(const s of[-1,1]){box(2.0,.5,.25,MAT.blk,g,-2.85,.8,s*.82);for(const x of[-2.15,-3.55])tire(g,x,.72,s*1.12,.72,.5,Y)}
  for(const s of[-1,1])rbox(2.2,.08,.55,.04,Y,g,-2.85,1.55,s*1.12);
  const rip=G(g,-4.4,.6,0);box(.25,.25,1.6,MAT.dgr,rip,0,.2,0);for(const z of[-.5,0,.5])beam([0,.3,z],[-.2,-.2,z],.06,MAT.dgr,rip);
  g.userData={blade:bl};return g}

 function car(col){const g=G();const P=M(col,{metalness:.75,roughness:.22,envMapIntensity:1.2});
  const body=extr([[-2.2,.32],[2.05,.32],[2.22,.42,2.24,.62],[2.18,.8],[1.95,.88],[1.0,.98],[.45,1.4],[.1,1.46],[-.9,1.46],[-1.55,1.05],[-2.2,.98],[-2.26,.62],[-2.25,.4,-2.2,.32]],1.62,P,g,.1,4);
  const gh=extr([[.95,1.0],[.47,1.38],[.12,1.43],[-.88,1.43],[-1.5,1.04]],1.86,MAT.glassD,g,0);gh.position.y=.0;
  for(const s of[-1,1]){box(.09,.44,.02,P,g,-.3,1.2,s*.93);box(4.2,.06,.02,MAT.chrome,g,0,.98,s*.92);box(4.2,.1,.03,MAT.blk,g,0,.36,s*.86);
   box(.16,.08,.3,MAT.head,g,2.15,.78,s*.6);box(.06,.12,.36,MAT.tail,g,-2.3,.92,s*.6);const mr=rbox(.18,.12,.14,.03,P,g,.55,1.05,s*.98)}
  box(.04,.14,.9,MAT.grille,g,2.25,.55,0);box(.04,.12,1.7,MAT.blk,g,2.27,.37,0);
  for(const x of[1.32,-1.36])for(const z of[.8,-.8])tire(g,x,.34,z,.34,.24,MAT.steel,{noNuts:false});
  return g}

 function loader(){const g=G();const Y=MAT.yel;
  for(const x of[1.25,-1.25])for(const z of[1.05,-1.05])tire(g,x,.82,z,.82,.62,Y);
  rbox(2.3,1.0,1.9,.15,Y,g,-1.6,1.75,0);box(.06,.6,1.4,MAT.grille,g,-2.78,1.85,0);rbox(1.4,.5,1.7,.1,Y,g,.9,1.25,0);
  cab(g,-.5,1.75,0,1.4,1.6,1.5,MAT.blk,{roof:Y});
  const arm=G(g,.4,1.6,0);for(const s of[-1,1])sbeam([0,0,s*.6],[2.4,-.6,s*.6],.18,Y,arm);
  const bk=extr([[0,0],[.9,0],[.9,.15],[.15,.95],[0,.95]],2.3,M('#4b5058',{metalness:.5,roughness:.45}),arm,.03);bk.position.set(2.3,-1.25,0);
  return g}

 function drillRig(){const g=G();const W=MAT.white;
  // pickup service vehicle
  const v=G(g,1.2,0,0);extr([[-2.3,.42],[2.2,.42],[2.3,.6],[2.25,.95],[1.25,1.05],[.85,1.75],[-.4,1.78],[-.55,1.05],[-2.3,1.05]],1.82,W,v,.08);
  extr([[.82,1.08],[.6,1.68],[-.35,1.7],[-.48,1.08]],2.0,MAT.glassD,v,0);for(const z of[.82,-.82])for(const x of[1.45,-1.5])tire(v,x,.4,z,.4,.28,MAT.steel);
  box(.04,.2,1.5,MAT.grille,v,2.3,.7,0);for(const s of[-1,1])box(.08,.12,.3,MAT.head,v,2.28,.9,s*.62);
  const tb=box(1.5,.5,1.0,MAT.steel,v,-1.4,1.3,0);box(.1,.08,1.9,MAT.amber,v,.2,1.85,0);
  // core drill stand
  const st=G(g,-2.6,0,0);box(1.0,.12,.8,MAT.dgr,st,0,.06,0);for(const s of[-1,1])cylZ(.12,.08,MAT.blk,st,-.35,.12,s*.32,10);
  box(.12,2.3,.12,MAT.steel,st,.25,1.25,0);box(.45,.55,.4,MAT.yel,st,.05,1.9,0);box(.25,.25,.25,MAT.blk,st,.05,2.3,0);beam([.25,2.2,0],[.7,2.6,0],.03,MAT.blk,st);
  const bit=cyl(.17,.17,1.2,M('#2459c9',{metalness:.6,roughness:.3}),st,.05,1.0,0,18);
  worker(g,-2.6,0,.9,{helmet:'w',arm:true}).rotation.y=-Math.PI/2;
  return {g,bit}}

 function update(cam){dome.position.copy(cam.position)}
 return {T,R,M,MAT,CT,lin,add,box,cyl,cylX,cylZ,sph,G,beam,sbeam,extr,rbox,tire,cab,worker,hood,
  grassTex,grassMat,groundGeo,hills,forest,scatterTrees,props,delineator,leafMat,dome,skyTex,
  v:{truck,sprayTruck,paver,roller,grader,car,loader,drillRig},update};
};
})();
