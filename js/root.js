// Linh căn và cảnh giới tu luyện: Phàm Nhân -> Luyện Khí Tầng 1..12; khai mở linh căn trên đá âm dương ở Gia Viên
// ===== 8 thuộc tính (thứ tự vòng tròn theo chiều kim đồng hồ, bắt đầu từ trên bên trái) =====
const ELEMS=[
 {k:'kim',n:'Kim',c:'#f2c94c'},{k:'moc',n:'Mộc',c:'#5fc35a'},{k:'thuy',n:'Thủy',c:'#4aa3f0'},{k:'hoa',n:'Hỏa',c:'#f2643a'},
 {k:'tho',n:'Thổ',c:'#c8924a'},{k:'loi',n:'Lôi',c:'#b072f2'},{k:'am',n:'Ám',c:'#8a5cc8'},{k:'bang',n:'Băng',c:'#9fdcf5'}];
const ELI={};for(const e of ELEMS){e.img=loadImg('elements/'+e.k+'.png');e.rgb=hexRgb(e.c);ELI[e.k]=e}
// ===== 4 loại linh căn: ít thuộc tính = tinh thuần = tu luyện nhanh =====
const ROOTS={
 thien:{n:'Thiên Linh Căn',c:'#ffd76a',mult:2.2,d:'Đơn thuộc tính tinh thuần, vạn người khó gặp một. Linh khí nhập thể không chút trở ngại.'},
 dia:{n:'Địa Linh Căn',c:'#9ff0d8',mult:1.6,d:'Song thuộc tính, tư chất xuất chúng, là hạt giống tốt của tông môn.'},
 huyen:{n:'Huyền Linh Căn',c:'#8fc4ff',mult:1.3,d:'Ba bốn thuộc tính đan xen, tư chất khá, chăm chỉ ắt có thành tựu.'},
 hoang:{n:'Hoàng Linh Căn',c:'#d8c49a',mult:1.0,d:'Tạp linh căn năm sáu thuộc tính, tu luyện gian nan hơn người, cần đạo tâm kiên định.'}};
const ROOT_P=[['fail',.25],['hoang',.35],['huyen',.25],['dia',.12],['thien',.03]];   // tỉ lệ ra mỗi kết quả
// ===== cảnh giới =====
const PHASES=['Sơ Kỳ','Trung Kỳ','Hậu Kỳ','Đỉnh Phong'],LV_MAX=12;
const phaseOf=lv=>PHASES[Math.min(3,Math.floor((lv-1)/3))];
const realmName=(lv=P.lv)=>lv<=0?'Phàm Nhân':'Luyện Khí Tầng '+lv+' · '+phaseOf(lv);
const expNeed=(lv=P.lv)=>100+lv*25;   // tu vi cần để lên tầng kế
const rootMult=()=>P.root?ROOTS[P.root.tier].mult:0;
function addExp(n){   // trả về lượng tu vi thật sự nhận (đã nhân tốc độ linh căn)
 if(!P.root)return 0;
 const g=n*rootMult();P.exp+=g;
 while(P.lv<LV_MAX&&P.exp>=expNeed()){P.exp-=expNeed();P.lv++;breakthrough()}
 if(P.lv>=LV_MAX&&P.exp>=expNeed()){P.exp=expNeed();if(!P.peak){P.peak=1;floats.push({x:P.x,y:P.y-170,t:2,s:'Luyện Khí viên mãn',c:'#ffe08a'})}}
 return g;
}
function breakthrough(){
 floats.push({x:P.x,y:P.y-155,t:1.8,s:'Đột phá! Luyện Khí Tầng '+P.lv,c:'#ffe08a'});
 if(P.lv===1||(P.lv-1)%3===0){banner.s=P.lv===1?'Dẫn khí nhập thể · Luyện Khí Sơ Kỳ':'Bước vào Luyện Khí '+phaseOf(P.lv);banner.t=3}
 refreshStats();P.hp=ST.hp;P.mp=ST.mp;SFX.play('ascend');shake(2,.15);
 const cols=P.root.el.map(k=>ELI[k].c);
 ringFx(P.x,P.y-4,'#ffe08a',14,110,.9,5);cols.forEach((c,i)=>{ringFx(P.x,P.y-4,c,10,80+i*12,.8+i*.08,3);spark(P.x,P.y-60,c,8,90,.9,40)});
}
// ===== nghi thức khai mở linh căn =====
const STONE={x:577*MS,y:298*MS};   // đá âm dương trong sân Gia Viên
const SPIN_T=6.2,BLOOD_T=1.6,HP_MIN=35;
const ORBC=()=>[P.x,P.y-64],DANT=()=>[P.x,P.y-46];   // tâm vòng quay, đan điền
const RT={st:'off',t:0,p:0,res:null,orbs:[],cp:0,gc:null,gca:0,flash:0,rf:0,aura:0,zoom:0,ev:{}};
function rollRoot(){
 let r=Math.random(),tier='fail';for(const [k,p] of ROOT_P){if(r<p){tier=k;break}r-=p}
 if(tier==='fail')return null;
 const n=tier==='thien'?1:tier==='dia'?2:tier==='huyen'?3+(Math.random()<.5?1:0):5+(Math.random()<.5?1:0);
 const ks=ELEMS.map(e=>e.k);for(let i=ks.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]]}
 const pick=ks.slice(0,n);return{tier,el:ELEMS.map(e=>e.k).filter(k=>pick.includes(k))};
}
function crackLines(){   // vết nứt trên quả cầu: vài đường gấp khúc từ tâm ra mép (đơn vị = bán kính)
 const L=[];for(let i=0;i<3;i++){let a=Math.random()*6.28,x=0,y=0;const pts=[[0,0]];for(let s=0;s<4;s++){a+=(Math.random()-.5)*1.2;x+=Math.cos(a)*.13;y+=Math.sin(a)*.13;pts.push([x,y])}L.push(pts)}return L}
function groundCracks(){
 const L=[];for(let i=0;i<7;i++){let a=i/7*6.28+Math.random()*.5,x=0,y=0;const pts=[[0,0]];for(let s=0;s<6;s++){a+=(Math.random()-.5)*.9;x+=Math.cos(a)*14;y+=Math.sin(a)*5;pts.push([x,y])}L.push(pts)}return L}
function beginMortal(){   // vào game: phàm nhân ngồi thiền trên đá âm dương, chờ khai mở linh căn
 P.lock=1;P.lv=0;P.exp=0;P.root=null;P.peak=0;P.mp=0;refreshStats();P.hp=ST.hp;
 P.x=STONE.x;P.y=STONE.y;LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;P.dir='down';setMed(1);
 RT.st='ready';RT.zoom=1.4;document.body.classList.add('rootlock');rootUI();
}
function startRitual(){
 if(RT.st!=='ready')return;
 if(P.hp<HP_MIN){toast('Khí huyết chưa đủ, hãy điều tức thêm một lúc rồi thử lại.');return}
 RT.st='spin';RT.t=0;RT.p=0;RT.res=rollRoot();RT.zoom=1.75;RT.cp=0;RT.gc=null;RT.ev={};P.dir='down';
 RT.orbs=ELEMS.map((e,i)=>({e,i,a:i/8*Math.PI*2-Math.PI*.75,s:0,al:0,rad:1,lift:0,jx:0,jy:0,keep:!!RT.res&&RT.res.el.includes(e.k),cr:crackLines()}));
 SFX.droneStart();rootUI();
}
function orbPos(o){
 const [cx,cy]=ORBC();let x=cx+Math.cos(o.a)*86*o.rad+o.jx,y=cy+Math.sin(o.a)*30*o.rad+o.jy;
 if(o.lift>0){const [dx,dy]=DANT();x+=(dx-x)*o.lift;y+=(dy-y)*o.lift}
 return[x,y];
}
const once=k=>{if(RT.ev[k])return false;RT.ev[k]=1;return true};
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
function updateRitual(dt){
 if(RT.zoom){zoom+=(RT.zoom-zoom)*Math.min(1,dt*2.5);if(RT.st==='done'&&Math.abs(zoom-RT.zoom)<.01){zoom=RT.zoom;RT.zoom=0}}
 if(P.blood>0)P.blood-=dt;
 if(RT.flash>0)RT.flash-=dt;if(RT.rf>0)RT.rf-=dt;if(RT.aura>0)RT.aura-=dt;
 if(RT.st==='ready'){$('rootBtn').classList.toggle('dis',P.hp<HP_MIN);$('rootSub').textContent=P.hp<HP_MIN?'Khí huyết chưa đủ, đang điều tức…':'Mở ra con đường tu tiên'}
 if(RT.st==='spin'){
  RT.t+=dt;const x=Math.min(1,RT.t/SPIN_T);RT.p=1-Math.pow(1-x,1.7);
  for(const o of RT.orbs){const ap=ease((RT.t-o.i*.12)/.5);o.s=ap;o.al=ap;o.a+=(1+4.5*RT.p)*dt;
   if(ap>0&&Math.random()<dt*(3+10*RT.p)){const [px,py]=orbPos(o);spark(px,py,o.e.c,1,25,.5,10)}}
  SFX.droneSet(RT.p);rootUI();
  if(x>=1){RT.st='resolve';RT.t=0;SFX.droneStop();rootUI()}
 }
 else if(RT.st==='resolve'){RT.t+=dt;if(RT.res)resolveOk(dt);else resolveFail(dt);rootUI()}   // rootUI: ẩn thanh tiến độ sau 0,5 giây
 if(RT.gc&&RT.st!=='spin'&&RT.st!=='resolve')RT.gca=Math.max(0,RT.gca-dt*.8);
}
function resolveOk(dt){
 const t=RT.t,thien=RT.res.tier==='thien',TA=thien?2.1:1.5;   // TA: lúc thuộc tính nhập thể
 if(once('fade')){SFX.play('fade');for(const o of RT.orbs)if(!o.keep){const [x,y]=orbPos(o);spark(x,y,o.e.c,12,70,.8,15)}}
 for(const o of RT.orbs){
  if(!o.keep){const k=ease(t/.7);o.rad=1+.5*k;o.s=1-k;o.al=1-k;o.a+=4*dt;continue}   // các thuộc tính khác tan biến
  o.a+=(5.5-3.5*ease(t/1))*dt;
  if(thien){const k=ease((t-.6)/.6);o.rad=1-k;o.lift=k;o.s=1+.3*k+(t>1.2?Math.sin(t*9)*.08:0)}   // bày vào đan điền rồi mới nhập thể
  else{const k=ease((t-.6)/.8);o.rad=1-k;o.lift=k;o.s=1-.4*k}
  if(t>=TA)o.al=0;
 }
 if(t>=TA&&once('absorb')){
  const [x,y]=DANT();SFX.play(thien?'grand':'absorb');shake(thien?3:2,.25);RT.flash=.5;RT.aura=1.8;
  for(const k of RT.res.el){const c=ELI[k].c;ringFx(x,y+40,c,10,thien?130:95,1,4);spark(x,y,c,thien?26:14,110,1,30)}
  P.root=RT.res;
 }
 if(t>=TA+.9&&once('card')){RT.st='card';showCard()}
}
function resolveFail(dt){
 const t=RT.t,j=t<.9?2+10*(t/.9):0;
 RT.cp=ease((t-.25)/.6);
 if(!RT.gc&&t>.3){RT.gc=groundCracks();RT.gca=1}
 for(const t0 of [0,.3,.6])if(t>=t0&&once('cr'+t0))SFX.play('crack');
 for(const o of RT.orbs){if(t<.9){o.jx=(Math.random()-.5)*j;o.jy=(Math.random()-.5)*j*.7;o.a+=(5+Math.sin(t*30)*3)*dt}}
 if(t>=.9&&once('shatter')){   // vỡ tan: mảnh vụn văng ra, tất cả thuộc tính tan biến
  for(const o of RT.orbs){const [x,y]=orbPos(o);shards(x,y,o.e.c,9,160);spark(x,y,o.e.c,6,90,.6,10);o.al=0}
  SFX.play('shatter');shake(5,.35);RT.rf=.6;
 }
 if(t>=1&&once('blood')){P.blood=BLOOD_T;P.hp=Math.max(1,P.hp-30);floats.push({x:P.x,y:P.y-140,t:1.1,s:'-30',c:'#ff7a7a'});setTimeout(()=>SFX.play('cough'),60)}   // phun máu
 if(t>=3&&once('card')){RT.st='card';showCard()}
}
function showCard(){
 const r=RT.res,T=$('rcTitle'),E=$('rcEls');
 if(r){const R=ROOTS[r.tier];T.textContent=R.n;T.style.color=R.c;T.className='rct'+(r.tier==='thien'?' thien':'');
  $('rcSub').textContent=r.el.length+' thuộc tính · Tốc độ tu luyện ×'+R.mult;
  E.innerHTML=r.el.map(k=>'<div class="rce"><img src="'+withVer('assets/elements/'+k+'-art.webp')+'" alt=""><span style="color:'+ELI[k].c+'">'+ELI[k].n+'</span></div>').join('');
  $('rcDesc').textContent=R.d+' Hãy tiếp tục tu luyện để dẫn khí nhập thể, đột phá Luyện Khí Tầng 1.';$('rcBtn').textContent='Bước vào tiên đồ'}
 else{T.textContent='Khai Mở Thất Bại';T.style.color='#ff7a6a';T.className='rct';$('rcSub').textContent='Linh khí nghịch loạn';E.innerHTML='';
  $('rcDesc').textContent='Tám luồng linh khí va chạm trong kinh mạch rồi vỡ tan, phản phệ làm mất 30 khí huyết. Ngồi điều tức cho khí huyết hồi lại rồi thử lần nữa.';$('rcBtn').textContent='Thử lại'}
 $('rootCard').hidden=false;
}
function closeCard(){
 $('rootCard').hidden=true;
 if(RT.res){RT.st='done';RT.zoom=1;P.lock=0;document.body.classList.remove('rootlock');t0=0;setMed(1);   // tiếp tục ngồi tu luyện, đủ tu vi sẽ đột phá
  toast('Linh căn đã thành. Đang tu luyện… đi lại sẽ dừng tu luyện.')}
 else{RT.st='ready';RT.zoom=1.4;RT.res=null}
 rootUI();
}
function rootUI(){
 const b=$('rootBtn'),bar=$('rootBar');
 b.hidden=!(started&&RT.st==='ready');
 bar.hidden=!(RT.st==='spin'||(RT.st==='resolve'&&RT.t<.5));
 if(!bar.hidden){const pc=Math.max(1,Math.floor(RT.p*100));$('rbFill').style.width=pc+'%';$('rbPct').textContent=pc+'%'}
}
$('rootBtn').addEventListener('click',startRitual);
$('rcBtn').addEventListener('click',closeCard);
// ===== vẽ =====
function drawOrb(o){
 if(o.al<=0||o.s<=0)return;
 const [x,y]=orbPos(o),z=o.lift>0?1:Math.sin(o.a),sz=34*o.s*(1+.12*z);
 ctx.globalAlpha=o.al*(z<0?.82:1);
 ctx.globalCompositeOperation='lighter';
 const g=ctx.createRadialGradient(x,y,0,x,y,sz);g.addColorStop(0,'rgba('+o.e.rgb+',.5)');g.addColorStop(1,'rgba('+o.e.rgb+',0)');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,sz,0,7);ctx.fill();
 ctx.globalCompositeOperation='source-over';
 ctx.drawImage(o.e.img,x-sz/2,y-sz/2,sz,sz);
 if(RT.cp>0){   // răng rắc: vết nứt trắng lan dần trên quả cầu
  ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=1.3;ctx.lineCap='round';
  for(const L of o.cr){const n=Math.ceil((L.length-1)*RT.cp);ctx.beginPath();ctx.moveTo(x,y);for(let i=1;i<=n;i++)ctx.lineTo(x+L[i][0]*sz,y+L[i][1]*sz);ctx.stroke()}
 }
 ctx.globalAlpha=1;
}
function drawTrail(o){   // vệt sáng phía sau quả cầu trên vòng quay
 if(o.al<=0||o.lift>.3||o.rad<.3)return;
 const [cx,cy]=ORBC();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(let i=0;i<5;i++){const a1=o.a-.18*i,a0=a1-.2;ctx.strokeStyle='rgba('+o.e.rgb+','+(.32*(1-i/5)*o.al)+')';ctx.lineWidth=3.2*o.s*(1-i/6);
  ctx.beginPath();ctx.ellipse(cx+o.jx,cy+o.jy,86*o.rad,30*o.rad,0,a0,a1);ctx.stroke()}
 ctx.globalCompositeOperation='source-over';
}
function drawRootBack(){   // vẽ trước nhân vật: ánh sáng trên đá, vết nứt mặt đá, quả cầu phía sau
 const act=RT.st==='spin'||RT.st==='resolve';
 if(act){const p=RT.st==='spin'?RT.p:RT.res?Math.max(0,1-RT.t/2):Math.max(0,1-RT.t);
  ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(P.x,P.y-4,0,P.x,P.y-4,80);
  g.addColorStop(0,'rgba(255,236,170,'+(.15+.35*p)+')');g.addColorStop(1,'rgba(255,236,170,0)');ctx.fillStyle=g;
  ctx.beginPath();ctx.ellipse(P.x,P.y-4,80,26,0,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}
 if(RT.gc&&RT.gca>0){const k=Math.min(1,RT.st==='resolve'?(RT.t-.3)/.5:1);
  for(const L of RT.gc){const n=Math.max(1,Math.ceil((L.length-1)*k));
   for(const [col,w,oy] of [['rgba(25,18,14,'+.85*RT.gca+')',2.2,0],['rgba(255,240,220,'+.3*RT.gca+')',1,1]]){
    ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(P.x,P.y-2+oy);for(let i=1;i<=n;i++)ctx.lineTo(P.x+L[i][0],P.y-2+L[i][1]+oy);ctx.stroke()}}}
 if(act)for(const o of RT.orbs)if(o.lift<=0&&Math.sin(o.a)<0){drawTrail(o);drawOrb(o)}
}
function drawRootFront(){   // vẽ sau nhân vật: quả cầu phía trước, chớp sáng, hào quang, ánh linh căn ở đan điền
 if(RT.st==='spin'||RT.st==='resolve')for(const o of RT.orbs)if(o.lift>0||Math.sin(o.a)>=0){drawTrail(o);drawOrb(o)}
 const [dx,dy]=DANT();
 if(RT.flash>0){const k=RT.flash/.5;ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(dx,dy,0,dx,dy,120*(1.2-k*.4));
  g.addColorStop(0,'rgba(255,250,230,'+.9*k+')');g.addColorStop(1,'rgba(255,250,230,0)');ctx.fillStyle=g;ctx.fillRect(dx-150,dy-150,300,300);ctx.globalCompositeOperation='source-over'}
 if(P.root&&(RT.aura>0||P.med)){   // hào quang sau khi nhập thể; khi tu luyện có ánh nhẹ ở đan điền
  const el=P.root.el,c=ELI[el[Math.floor(P.t/1.2)%el.length]].rgb,a=RT.aura>0?Math.min(1,RT.aura)*.55:.22+.1*Math.sin(P.t*3);
  ctx.globalCompositeOperation='lighter';const r=RT.aura>0?70:22,g=ctx.createRadialGradient(dx,dy,0,dx,dy,r);
  g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(dx,dy,r,r*(RT.aura>0?1.3:.8),0,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}
}
function drawRootScreen(){   // lớp màn hình: viền đỏ khi phản phệ
 if(RT.rf>0){const a=Math.min(1,RT.rf/.6)*.45,g=ctx.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.3,VW/2,VH/2,Math.max(VW,VH)*.7);
  g.addColorStop(0,'rgba(160,0,0,0)');g.addColorStop(1,'rgba(160,0,0,'+a+')');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}
}
