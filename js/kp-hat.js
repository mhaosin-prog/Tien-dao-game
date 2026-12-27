// Hạt và sóng chấn dùng chung cho công pháp mọi hệ. Mỗi hệ một chất riêng.
let KPT=[],KPT_MAX=[60,130,240];
const KPH={   // ty: kiểu hạt · w: màu sóng · f: màu loé
 kim:{ty:'kim',w:'#ffd76a',f:'#ffd27a'},moc:{ty:'la',w:'#8ff0a0',f:'#7dffa0'},hoa:{ty:'tan',w:'#f07a2a',f:'#ff7a2a',b:.5},loi:{ty:'dien',w:'#8a5ae0',f:'#9a6cff',b:.35},
 bang:{ty:'bang',w:'#6ac0e8',f:'#7cc8f0',b:.45},tho:{ty:'da',w:'#c08a3a',f:'#d09a40',b:.5},thuy:{ty:'giot',w:'#4a9ae0',f:'#5aa8f0',b:.5},am:{ty:'khoi',w:'#6f86b4',f:'#56688f'},quang:{ty:'sao',w:'#d8b860',f:'#ffe090',b:.25},thuong:{ty:'kim',w:'#e8f2ff',f:'#e8f2ff'}};
const KPG={kim:[.28,.34,520,1.6],tan:[.5,.7,-120,2.4],dien:[.12,.16,0,3],bang:[.4,.4,640,1.2],da:[.45,.4,820,.8],giot:[.35,.35,700,1],khoi:[.55,.6,-60,2.8],sao:[.4,.55,-30,2.6],la:[.7,.8,46,2.6],hoa:[.7,.8,46,2.6]};   // [sống tối thiểu, thêm ngẫu nhiên, trọng lực, cản]
const KPC={kim:['#fff6d0','#ffd76a','#e8f2ff','#ffb84a'],tan:['#fff0a0','#ffb03a','#ff6a2a','#ff8a3a'],dien:['#ffffff','#d8c0ff','#a878ff','#c8e0ff'],bang:['#ffffff','#bfeeff','#8fd8ff','#dff6ff'],da:['#8a6238','#b08650','#6a4a2a','#c8a068'],
 giot:['#ffffff','#9fdcff','#4aa3f0','#6ab8ff'],khoi:['#0c1018','#161c2a','#222c42','#0c1018'],sao:['#ffffff','#fff3c0','#ffe08a','#ffffff'],la:['#8ff0a0','#5fd080','#c4f58a','#8ff0a0'],hoa:['#ffc4dc','#ff9cc4','#ffe4ee','#ffc4dc']};
function kpBurst(ty,x,y,n,pw,o={}){if(!KPG[ty])ty='kim';const G=KPG[ty];n=Math.round(n*[.35,.7,1][gfxFx()]*[1,.7,.4][TAI]);for(let i=0;i<n&&KPT.length<KPT_MAX[gfxFx()];i++){const a=o.a!==undefined?o.a+(Math.random()-.5)*(o.w||1):Math.random()*6.283,v=pw*(.35+Math.random()*.9)*(ty==='khoi'?.45:ty==='tan'||ty==='sao'?.7:1);
 KPT.push({ty,x:x+(Math.random()-.5)*(o.r||10),y:y+(Math.random()-.5)*(o.r||10)*.7,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75-(ty==='da'||ty==='giot'||ty==='bang'?130:35),t:0,L:G[0]+Math.random()*G[1],
  s:ty==='kim'||ty==='giot'?1.2+Math.random()*2:ty==='khoi'?11+Math.random()*13:ty==='dien'?12+Math.random()*20:ty==='tan'?2+Math.random()*2.6:4+Math.random()*5,q:Math.random()*6.28,w:(Math.random()-.5)*9,c:KPC[ty][i&3]})}}
function kpWave(x,y,r,c,o={}){if(tuNgoai(x,y,r))return;let q=0;const m=tuNhe()?4:8;for(let i=KPT.length-1;i>=0;i--)if(KPT[i].ty==='song'&&++q>=m){KPT.splice(i,1);break}KPT.push({ty:'song',x,y,r,c,t:0,L:o.L||.42,lw:o.lw||9})}
function kpFlash(x,y,r,c,L=.16,al=1){KPT.push({ty:'loe',x,y,r,c:hexRgb(c),t:0,L,al})}
// cú nổ trọn gói: sóng + hạt + loé
function kpBoom(el,x,y,r,k=1){const H=KPH[el]||KPH.thuong;kpWave(x,y,r*1.35,H.w,{lw:9+6*k,L:.42+.08*k});if(k>1&&!H.b)kpWave(x,y,r*.85,'#ffffff',{lw:6+k,L:.34});kpBurst(H.ty,x,y-22,20+22*k,330+130*k,{r:r*.6});if(el!=='am')kpFlash(x,y-30,r*(.7+.2*k),H.f,.16+.03*k,H.b||1)}
{const _u=updateKP;updateKP=function(dt){_u(dt);for(let i=KPT.length-1;i>=0;i--){const p=KPT[i];p.t+=dt;if(p.t>=p.L){KPT.splice(i,1);continue}if(p.vx===undefined)continue;const G=KPG[p.ty],d=Math.max(0,1-G[3]*dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.q+=p.w*dt;p.vx*=d;p.vy=p.vy*(G[2]>200?1:d)+G[2]*dt;
  if(p.ty==='la'||p.ty==='hoa'||p.ty==='tan')p.x+=Math.sin(p.t*7+p.q)*18*dt}}}
{const _d=drawKP;drawKP=function(){_d();if(!KPT.length)return;ctx.save();ctx.lineCap='round';
 for(const p of KPT){const k=p.t/p.L,a=1-k,s=p.s;
  switch(p.ty){
  case 'song':{const e=1-(1-k)**3,r=p.r*e;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=p.c;ctx.globalAlpha=a*.85;ctx.lineWidth=p.lw*a+1;ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.52,0,0,7);ctx.stroke();ctx.globalAlpha=a*.3;ctx.lineWidth=p.lw*2.6*a+1;ctx.stroke();break}
  case 'loe':{const r=p.r*(.7+.5*k),g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba(255,255,245,'+.7*a*p.al+')');g.addColorStop(.35,'rgba('+p.c+','+.42*a*p.al+')');g.addColorStop(1,'rgba('+p.c+',0)');ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r,r*2,r*2);break}
  case 'kim':case 'giot':ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a*1.6);ctx.strokeStyle=p.c;ctx.lineWidth=p.ty==='giot'?s*1.5:s;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);ctx.stroke();break;
  case 'tan':ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a*1.5)*(.6+.4*Math.sin(p.t*30+p.q));ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,s*(1-k*.6),0,7);ctx.fill();ctx.globalAlpha*=.3;ctx.beginPath();ctx.arc(p.x,p.y,s*2.6,0,7);ctx.fill();break;
  case 'dien':{ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;ctx.strokeStyle=p.c;ctx.lineWidth=1.6;const c=Math.cos(p.q),n=Math.sin(p.q);ctx.beginPath();ctx.moveTo(p.x,p.y);for(let i=1;i<5;i++){const u=s*i*.45,j=(i&1?1:-1)*s*.28;ctx.lineTo(p.x+c*u-n*j,p.y+n*u+c*j)}ctx.stroke();break}
  case 'bang':case 'da':{ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(1,a*2.2);ctx.fillStyle=p.c;const c=Math.cos(p.q),n=Math.sin(p.q),h=p.ty==='da'?.8:.32;ctx.beginPath();ctx.moveTo(p.x+c*s,p.y+n*s);ctx.lineTo(p.x-n*s*h,p.y+c*s*h);ctx.lineTo(p.x-c*s*.8,p.y-n*s*.8);ctx.lineTo(p.x+n*s*h,p.y-c*s*h);ctx.closePath();ctx.fill();break}
  case 'khoi':ctx.globalCompositeOperation='source-over';ctx.fillStyle=p.c;for(const [q,z] of [[1,.13],[.72,.16],[.42,.2]]){ctx.globalAlpha=a*z;ctx.beginPath();ctx.arc(p.x,p.y,s*(.6+k*.9)*q,0,7);ctx.fill()}break;
  case 'sao':{ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a*1.6)*(.65+.35*Math.sin(p.t*22+p.q));ctx.fillStyle=p.c;const r=s*(1-k*.5),i=r*.2;ctx.beginPath();ctx.moveTo(p.x,p.y-r);ctx.lineTo(p.x+i,p.y-i);ctx.lineTo(p.x+r,p.y);ctx.lineTo(p.x+i,p.y+i);ctx.lineTo(p.x,p.y+r);ctx.lineTo(p.x-i,p.y+i);ctx.lineTo(p.x-r,p.y);ctx.lineTo(p.x-i,p.y-i);ctx.closePath();ctx.fill();break}
  default:{ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(1,a*2);ctx.fillStyle=p.c;const c=Math.cos(p.q),n=Math.sin(p.q),w=s*(.25+.75*Math.abs(Math.sin(p.t*6+p.q)))*.5;ctx.beginPath();ctx.moveTo(p.x+c*s,p.y+n*s);ctx.quadraticCurveTo(p.x-n*w,p.y+c*w,p.x-c*s,p.y-n*s);ctx.quadraticCurveTo(p.x+n*w,p.y-c*w,p.x+c*s,p.y+n*s);ctx.fill()}}}
 ctx.restore()}}
// ===== đòn chạm địch (mọi công pháp, và chiêu ngoại phóng của linh căn) =====
let kpImT=0,kpImN=0;
function kpImpact(b,o){const d=P.ks&&KPD[P.ks.k],el=o.elk||(o.el&&d?kEls(d)[0]:null)||'thuong',H=KPH[el]||KPH.thuong;
 if(t0-kpImT>.1){kpImT=t0;kpImN=0}if(++kpImN>6)return;   // đánh đông: chỉ vẽ 6 cú chạm mỗi 0,1 giây
 const y=b.y-38*(b.sc||1),a=Math.atan2(b.y-P.y,b.x-P.x),h=o.heavy,lt=el==='thuong';
 kpBurst(H.ty,b.x,y,(h?14:7)*(lt?.7:1),h?380:260,H.ty==='kim'?{a,w:2.2}:{});if(el==='moc'&&h)kpBurst('hoa',b.x,y,5,220);if(el!=='am')kpFlash(b.x,y,(h?64:40)*(lt?.75:1),H.f,.16,H.b||1)}
{const _x=exHit;exHit=function(b,mul,o={}){if(b&&b.st!=='dead'&&EPK)kpImpact(b,{elk:EPK,heavy:o.heavy});return _x(b,mul,o)}}
// ===== sóng chấn cho các công pháp cũ, theo từng mốc ra đòn =====
const kpAt=(K,d,dy=.8)=>[P.x+Math.cos(K.a)*d,P.y+Math.sin(K.a)*d*dy];
const KPS2={
 'khai-son':K=>{const [x,y]=kpAt(K,60);kpBoom('thuong',x,y,85,0)},'manh-ho':K=>{const [x,y]=kpAt(K,70);kpBoom('thuong',x,y,100,0)},'hoanh-tao':K=>{const [x,y]=kpAt(K,60);kpBoom('thuong',x,y,130,0)},'luu-van':()=>kpBoom('thuong',P.x,P.y,125,0),
 'hau-tho':K=>{const [x,y]=kpAt(K,30,.66);kpBoom('tho',x,y,175,2)},
 'phan-thien':K=>{const [x,y]=kpAt(K,105);kpBoom('hoa',x,y,145,1);kpBurst('tan',x,y-40,26,480,{a:K.a,w:2.2,r:70})},
 'han-suong':K=>{const [x,y]=kpAt(K,75);kpBoom('bang',x,y,150,1)},
 'quy-thuy':(K,n)=>{if(!n)kpBoom('thuy',K.vx,K.vy,150,0);else{kpBoom('thuy',K.vx,K.vy,135,1);const [x,y]=kpAt(K,60);kpBurst('giot',x,y-45,20,520,{a:K.a,w:.8})}},
 'loi-hoa':K=>{const [x,y]=kpAt(K,90,.78);kpBoom('hoa',x,y,215,2);kpBurst('dien',x,y-40,30,420,{r:170});kpWave(x,y,330,'#8a5ae0',{lw:10,L:.6})},
 'thien-loi':(K,n)=>{if(!n){kpBoom('loi',P.x,P.y,120,0);return}kpBurst('dien',P.x,P.y-110,7,180,{r:60})},
 'bang-phong':K=>{for(let i=0;i<4;i++){const [x,y]=kpAt(K,90+i*150,1);kpWave(x,y,115,'#6ac0e8',{lw:9,L:.38+i*.07});kpBurst('bang',x,y-26,16,360,{r:80})}const [x,y]=kpAt(K,80,1);kpFlash(x,y-30,150,'#7cc8f0',.2,.4)},
 'hoa-long':K=>{const [x,y]=kpAt(K,55);kpBoom('hoa',x,y,130,2)},
 'son-ha':K=>{const e=KPR.find(e=>e.k==='prison');if(e)kpBoom('tho',e.x,e.y,185,2)},
 'am-anh':(K,n)=>{const g=K.tg&&K.tg.st!=='dead'?K.tg:null;if(g&&(n===0||n===11)){kpBoom('am',g.x,g.y,n?170:95,n?2:0);if(n)kpBurst('dien',g.x,g.y-40,12,260,{r:60})}else if(g&&n%3===0)kpBurst('khoi',g.x,g.y-35,6,200,{r:50})},
 'quang-minh':(K,n)=>{const [x,y]=kpAt(K,80);kpBoom('quang',x,y,n?95:55,0)},'luu-quang':K=>{for(let i=1;i<5;i++){const [x,y]=kpAt(K,i*62,1);kpBurst('sao',x,y-50,5,130,{r:30})}},
 'dai-nhat':(K,n)=>{if(n){const [x,y]=kpAt(K,88);kpBoom('quang',x,y,130,1)}},'van-quang':()=>{kpWave(P.x,P.y,120,'#d8b860',{lw:7});kpBurst('sao',P.x,P.y-70,18,200,{r:120})},
 'pho-chieu':()=>{kpBoom('quang',P.x,P.y,190,2)},'thien-quang':(K,n)=>{if(n)for(let i=0;i<4;i++){const [x,y]=kpAt(K,70+i*105,1);kpWave(x,y,120,'#d8b860',{lw:10,L:.36+i*.06});kpBurst('sao',x,y-26,13,330,{r:80})}},
 'cuu-nhat':()=>kpWave(P.x,P.y,110,'#d8b860',{lw:7})};
{const _e=kpEvent;kpEvent=function(K,d){const n=K.ev;_e(K,d);const f=KPS2[K.k];if(f)f(K,n)}}
// vệt hạt khi lướt và khi chiêu đang bay
{const _u=updateKP;updateKP=function(dt){_u(dt);const K=P.ks;
 if(K&&(K.k==='loi-quang'||K.k==='bon-loi')&&K.t>.12&&K.t<.47){if(Math.random()<dt*70)kpBurst('dien',P.x,P.y-45,2,160,{r:60});if(!K.w1){K.w1=1;kpWave(P.x,P.y,120,'#8a5ae0',{lw:9})}if(K.t>.32&&!K.w2){K.w2=1;kpBoom('loi',P.x,P.y,120,1)}}
 if(K&&K.k==='quan-nhat'&&K.t>.12&&K.t<.4&&Math.random()<dt*60)kpBurst('sao',P.x,P.y-45,2,120,{r:50});
 for(const e of KPR){
  if(e.k==='dragon'){if(Math.random()<dt*90)kpBurst('tan',e.x-e.ux*50,e.y-e.uy*50-50,3,190,{r:70});if(!e.w1||e.d-e.w1>210){e.w1=e.d+.01;kpWave(e.x,e.y,115,'#f07a2a',{lw:9})}}
  else if(e.k==='prison'){const n=e.w>=2.95?3:e.w>=1.65?2:e.w>=.35?1:0;if(n>(e.w3||0)){e.w3=n;kpBoom('tho',e.x,e.y,175,1)}}
  else if(e.k==='vortex'&&e.t<.6&&Math.random()<dt*70)kpBurst('giot',e.x,e.y-20,2,240,{r:190});
  else if(e.k==='palm'&&Math.random()<dt*50)kpBurst('kim',e.x,e.y-50,1,140,{r:50});
  else if(e.k==='qspear'&&e.done&&!e.w1){e.w1=1;kpWave(e.x,e.y,e.i===8?210:95,'#d8b860',{lw:e.i===8?14:7});kpBurst('sao',e.x,e.y-20,e.i===8?30:7,e.i===8?420:240,{r:50})}
  else if(e.k==='qwave'&&!e.end&&Math.random()<dt*50)kpBurst('sao',e.x,e.y-50,2,110,{r:90})}}}
