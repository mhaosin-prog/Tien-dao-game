// Chiêu riêng của từng loại yêu thú:
//  Lợn Rừng: Tông (boar.js). Thanh Lang: Vồ — nhảy tới chỗ người chơi đứng, vòng đỏ báo trước.
//  Thạch Giáp Thú / Hộ Vệ: Thạch Thứ (gai đá trồi dưới chân) + Hoá Đá (cuộn mình, giảm 70% sát thương).
//  Thạch Giáp Thú Vương: Địa Chấn, Thạch Thứ Liên Hoàn, Tinh Thạch Vũ, Giáp Tinh Thạch (dưới 50% máu).
const mSpikeImg=loadImg('fx/m-spike.webp'),mFallImg=loadImg('fx/m-fall.webp'),mQuakeImg=loadImg('fx/m-quake.webp'),mDomeImg=loadImg('fx/m-dome.webp');
const MSK=[];   // hiệu ứng chiêu đang chạy: spike (gai), fall (tinh thể rơi), quake (sóng chấn), shatter (giáp vỡ)
const KING_K=1.25,QUAKE_R=270,SPIKE_R=60,FALL_R=58,FALL_PRE=.9;
const KST={ptele:1,pounce:1,stele:1,petri:1,kslamt:1,kslam:1,klinet:1,krain:1,kbroke:1};
function mHurt(src,dmg,x,y,stun){   // trúng chiêu: gây sát thương (né được bằng Phóng như đòn thường), có thể choáng
 if(P.ko>0)return;const pb=B;B=src;const h=P.hp;hurtPlayer(Math.round(dmg),x,y);B=pb;
 if(stun&&P.hp<h&&P.ko<=0){const cs=stun*(typeof ccMul==='function'?ccMul():1);P.hurt=Math.max(P.hurt,cs);P.stunT=cs;floats.push({x:P.x,y:P.y-165,t:1.1,s:'Choáng!',c:'#ffd27a'})}}
const inOv=(x,y,cx,cy,r,k)=>((x-cx)/r)**2+((y-cy)/(r*k))**2<1;
function mWalk(x,y){return scene==='mine'?walkMine(x,y,0):scene==='dam'?walkDam(x,y,0):walkWild(x,y,0)}
// ===== mỗi khung: bắt đầu chiêu từ trạng thái đuổi, chạy các trạng thái chiêu =====
{const _u=updateBoar;updateBoar=function(dt){
 if(B.st!=='pounce')B.jz=0;
 if(B.st==='dead'){_u(dt);return}
 for(const k of ['skCd','petCd','cdSlam','cdLine','cdRain'])if(B[k]>0)B[k]-=dt;
 const dx=P.x-B.x,dy=P.y-B.y,d=Math.hypot(dx,dy*1.2),ok=B.st==='chase'&&B.cd<=0&&P.ko<=0&&!(B.stun>0)&&!(B.kb>0);
 if(ok&&B.wolf&&B.rcd<=0&&d>110&&d<300){B.st='ptele';B.tt=B.tt0=Math.max(.36,.6-.03*(B.lv-1));B.tx=P.x;B.ty=P.y;if(nearP())SFX.play('grunt');floats.push({x:B.x,y:B.y-BSH*B.sc-24,t:.8,s:'Vồ!',c:'#ff6a6a'})}
 else if(B.rock&&B.boss&&B.st==='chase'&&P.ko<=0&&!(B.kb>0))kingPick(d);   // vua: chiêu không chờ nhịp cắn thường
 else if(ok&&B.rock&&!(B.skCd>0)&&d>120&&d<380){B.st='stele';B.tt=B.tt0=.95;B.tx=P.x;B.ty=P.y;if(nearP())SFX.play('grunt');floats.push({x:B.x,y:B.y-BSH*B.sc-24,t:.8,s:'Thạch Thứ!',c:'#9fe8ff'})}
 _u(dt);
 if(!KST[B.st]||B.st==='dead')return;
 if(B.stun>0&&!B.boss&&B.st!=='petri'){B.st='chase';B.jz=0;return}   // bị khống chế: huỷ chiêu
 B.tt-=dt;const S=B.st;
 if(S==='ptele'){if(B.tt>B.tt0*.4){B.tx=P.x;B.ty=P.y}B.dir=boarDir(B.tx-B.x,B.ty-B.y);if(Math.random()<dt*12)dust(B.x,B.y-2,1,0,0,25,.8);
  if(B.tt<=0){B.st='pounce';B.pt=0;B.sx=B.x;B.sy=B.y;if(nearP())SFX.play('snort')}}
 else if(S==='pounce'){B.pt+=dt;const k=Math.min(1,B.pt/.38),ox=B.x,oy=B.y;B.x=B.sx+(B.tx-B.sx)*k;B.y=B.sy+(B.ty-B.sy)*k;resolve(B,ox,oy,1);B.jz=Math.sin(k*Math.PI)*55;
  if(k>=1){B.jz=0;dust(B.x,B.y-2,8,0,0,70,1.1);if(nearP())SFX.play('hitH');
   if(inOv(P.x,P.y,B.x,B.y,64,.6))mHurt(B,B.atk*1.5,B.x,B.y);else floats.push({x:B.x,y:B.y-BSH-12,t:.6,s:'Hụt',c:'#bfeee0'});
   B.st='chase';B.cd=1;B.rcd=4+Math.random()*2-B.lv*.15}}
 else if(S==='stele'){if(B.tt>B.tt0*.45){B.tx=P.x;B.ty=P.y}B.dir=boarDir(B.tx-B.x,B.ty-B.y);
  if(B.tt<=0){MSK.push({k:'spike',x:B.tx,y:B.ty,t:0,src:B,dmg:B.atk*1.25,stun:.5,g:{}});shake(2,.1);B.st='chase';B.cd=.7;B.skCd=5+Math.random()*2.5}}
 else if(S==='petri'){B.hp=Math.min(B.max,B.hp+B.max*.02*dt);if(B.tt<=0){B.st='chase';B.cd=.3}}
 else kingTick(dt,S);
}}
// ===== Thạch Giáp Thú Vương =====
function kingPick(d){
 if(B.skCd>0)return;const can=k=>!(B[k]>0);
 if(d<250&&can('cdSlam')&&Math.random()<.75){B.st='kslamt';B.tt=B.tt0=1.05;floats.push({x:B.x,y:B.y-230,t:1,s:'Địa Chấn!',c:'#ff8a6a',big:1});SFX.play('grunt')}
 else if(d>170&&d<700&&can('cdLine')){B.st='klinet';B.tt=B.tt0=.8;const n=Math.hypot(P.x-B.x,P.y-B.y)||1;B.ux=(P.x-B.x)/n;B.uy=(P.y-B.y)/n;floats.push({x:B.x,y:B.y-230,t:1,s:'Thạch Thứ Liên Hoàn!',c:'#9fe8ff',big:1});SFX.play('grunt')}
 else if(can('cdRain')){B.st='krain';B.tt=B.tt0=.85;floats.push({x:B.x,y:B.y-230,t:1,s:'Tinh Thạch Vũ!',c:'#bfefff',big:1});SFX.play('grunt');shake(2,.3)}
}
function kingTick(dt,S){
 const dx=P.x-B.x,dy=P.y-B.y;
 if(S==='kslamt'){B.dir=boarDir(dx,dy);if(B.tt<=0){   // đập đất: sóng chấn hình bầu dục quanh vua
  MSK.push({k:'quake',x:B.x,y:B.y,t:0});shake(8,.45);hitStop(.06);SFX.play('hitH');dust(B.x,B.y-4,18,0,0,160,1.5);
  if(inOv(P.x,P.y,B.x,B.y,QUAKE_R,.52))mHurt(B,B.atk*1.4,B.x,B.y,1);
  B.st='kslam';B.tt=B.tt0=.55;B.cdSlam=8+Math.random()*2;B.skCd=2.2}}
 else if(S==='klinet'){if(B.tt>B.tt0*.3){const n=Math.hypot(dx,dy)||1;B.ux=dx/n;B.uy=dy/n}B.dir=boarDir(B.ux,B.uy);
  if(B.tt<=0){const g={};for(let i=0;i<9;i++){const x=B.x+B.ux*(110+i*72),y=B.y+B.uy*(110+i*72)*.92;if(!mWalk(x,y))break;MSK.push({k:'spike',x,y,t:-i*.075,src:B,dmg:B.atk*1.15,stun:.4,g})}
   shake(3,.2);B.st='kslam';B.tt=B.tt0=.6;B.cdLine=6.5+Math.random()*2;B.skCd=2}}
 else if(S==='krain'){B.dir=boarDir(dx,dy);if(B.tt<=0){   // tinh thể rơi: một viên ngay chỗ người chơi, còn lại rải quanh
  const pts=[[P.x,P.y]];for(let k=0;k<40&&pts.length<8;k++){const a=Math.random()*6.283,r=90+Math.random()*230,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r*.7;if(mWalk(x,y)&&pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>90))pts.push([x,y])}
  pts.forEach((p,i)=>MSK.push({k:'fall',x:p[0],y:p[1],t:-i*.13,src:B,dmg:B.atk*.95,g:{}}));
  B.st='kslam';B.tt=B.tt0=.5;B.cdRain=11+Math.random()*3;B.skCd=2.4}}
 else if(S==='kslam'){if(B.tt<=0){B.st='chase';B.cd=.5}}
 else if(S==='kbroke'){if(B.tt<=0){B.st='chase';B.cd=.4}}
}
// ===== nhận đòn: Hoá Đá, Giáp Tinh Thạch =====
{const _h=hitBoar;hitBoar=function(dmg,o={}){
 if(!B||B.st==='dead')return _h(dmg,o);
 if(B.rock&&B.boss){
  if(B.armor>0){B.armor-=dmg;dmg=Math.max(1,Math.round(dmg*.15));if(B.armor<=0){B.armor=0;   // giáp vỡ: vua choáng 2 giây, nhận thêm 30% sát thương
   MSK.push({k:'shatter',x:B.x,y:B.y,t:0});B.st='kbroke';B.tt=B.tt0=2.2;shake(6,.35);SFX.play('perfect');floats.push({x:B.x,y:B.y-240,t:1.3,s:'Giáp vỡ!',c:'#bfefff',big:1})}}
  else if(B.st==='kbroke')dmg=Math.round(dmg*1.3)}
 const pet=B.st==='petri';if(pet)dmg=Math.max(1,Math.round(dmg*.3));
 _h(dmg,o);if(B.st==='dead')return;
 if(pet){B.kb=0;B.stun=0;return}
 if(B.rock&&B.boss&&!B.armUsed&&B.hp<B.max*.5){B.armUsed=1;B.armor=B.armMax=Math.round(B.max*.12);
  floats.push({x:B.x,y:B.y-240,t:1.4,s:'Giáp Tinh Thạch!',c:'#9fe8ff',big:1});banner.s='Thạch Giáp Thú Vương khoác Giáp Tinh Thạch · đánh vỡ giáp!';banner.t=3;SFX.play('absorb')}
 else if(B.rock&&!B.boss&&!o.dot&&!(B.petCd>0)&&B.hp<B.max*.7&&B.st!=='stele'&&Math.random()<.3){
  B.st='petri';B.tt=B.tt0=2.2;B.petCd=12;B.stun=0;B.kb=0;B.jz=0;floats.push({x:B.x,y:B.y-BSH*B.sc-28,t:1,s:'Hoá Đá!',c:'#d8d0c0'})}
}}
// ===== hiệu ứng chiêu =====
function updateMSK(dt){
 for(let i=MSK.length-1;i>=0;i--){const e=MSK[i];e.t+=dt;
  if(e.k==='spike'){if(e.t>=0&&!e.snd){e.snd=1;dust(e.x,e.y-2,5,0,0,60,1);if(Math.hypot(P.x-e.x,P.y-e.y)<700)SFX.play('hitH')}
   if(e.t>.1&&e.t<.42&&!e.g.hit&&inOv(P.x,P.y,e.x,e.y,SPIKE_R,.6)){e.g.hit=1;mHurt(e.src,e.dmg,e.x,e.y,e.stun)}
   if(e.t>.9)MSK.splice(i,1)}
  else if(e.k==='fall'){const it=e.t-FALL_PRE;if(it>=.3&&!e.g.hit){e.g.hit=1;shake(2.5,.12);if(Math.hypot(P.x-e.x,P.y-e.y)<700)SFX.play('hitH');spark(e.x,e.y-10,'#9fe8ff',6,90,.5,20);if(inOv(P.x,P.y,e.x,e.y,FALL_R,.6))mHurt(e.src,e.dmg,e.x,e.y)}
   if(it>.9)MSK.splice(i,1)}
  else if(e.t>.75)MSK.splice(i,1)}
}
const fr6=(t,T)=>Math.max(0,Math.min(5,Math.floor(t/T*6)));
function drawSpike(e){if(!mSpikeImg.complete)return;const s=200;ctx.drawImage(mSpikeImg,fr6(e.t,.9)*320,0,320,320,e.x-s/2,e.y-s*.77,s,s)}
// vòng / đường báo trước (vẽ trên mặt đất, dưới nhân vật)
function ring(x,y,r,k,a,fill){ctx.fillStyle='rgba(255,60,40,'+(.12+.2*a)+')';ctx.beginPath();ctx.ellipse(x,y,r,r*.6,0,0,7);ctx.fill();
 ctx.fillStyle='rgba(255,80,50,.3)';ctx.beginPath();ctx.ellipse(x,y,r*fill,r*.6*fill,0,0,7);ctx.fill();
 ctx.strokeStyle='rgba(255,110,70,'+(.5+.4*Math.sin(t0*22))+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y,r,r*.6,0,0,7);ctx.stroke()}
{const _l=drawBoarLanes;drawBoarLanes=function(){_l();if(!FIGHT())return;
 if(scene==='mine'&&Math.abs(P.x-MBZ.x)<MBZ.r+1200&&Math.abs(P.y-MBZ.y)<MBZ.r+900){   // viền khu boss Linh Mạch
  ctx.save();ctx.strokeStyle='rgba(120,220,255,.4)';ctx.lineWidth=5;ctx.setLineDash([22,16]);ctx.lineDashOffset=-t0*20;ctx.beginPath();ctx.ellipse(MBZ.x,MBZ.y,MBZ.r,MBZ.r*MBZ.k,0,0,7);ctx.stroke();ctx.restore()}
 for(const b of BOARS){if(b.st==='dead'||!KST[b.st])continue;const k=b.tt0?1-b.tt/b.tt0:0;
  if(b.st==='ptele'||b.st==='pounce')ring(b.tx,b.ty,64,1,k,b.st==='pounce'?1:k);
  else if(b.st==='stele')ring(b.tx,b.ty,SPIKE_R,1,k,k);
  else if(b.st==='kslamt'){ctx.save();ring(b.x,b.y,QUAKE_R,1,k,k);ctx.restore()}
  else if(b.st==='klinet'){ctx.save();ctx.translate(b.x,b.y-4);ctx.rotate(Math.atan2(b.uy*.92,b.ux));const L=110+8*72,W=96;
   ctx.fillStyle='rgba(255,60,40,.14)';ctx.fillRect(70,-W/2,L-40,W);ctx.fillStyle='rgba(255,70,40,'+(.22+.18*k)+')';ctx.fillRect(70,-W/2,(L-40)*k,W);
   ctx.strokeStyle='rgba(255,110,70,'+(.5+.4*Math.sin(b.t*20))+')';ctx.lineWidth=2;ctx.strokeRect(70,-W/2,L-40,W);ctx.restore()}}
 for(const e of MSK){
  if(e.k==='fall'&&e.t>=0&&e.t<FALL_PRE+.3){const k=Math.min(1,e.t/FALL_PRE);ring(e.x,e.y,FALL_R,1,k,k)}
  else if(e.k==='quake'&&mQuakeImg.complete){const s=QUAKE_R*2/.82;ctx.save();ctx.globalAlpha=1;ctx.drawImage(mQuakeImg,fr6(e.t,.7)*320,0,320,320,e.x-s/2,e.y-s*.51,s,s);ctx.restore()}}
}}
// tinh thể rơi, giáp vỡ, đếm ngược hồi sinh vua (vẽ trên cùng)
{const _t=drawBossTop;drawBossTop=function(){_t();if(scene!=='mine')return;
 for(const e of MSK){
  if(e.k==='fall'){const it=e.t-FALL_PRE;if(e.t<0||!mFallImg.complete)continue;const s=210;
   if(it<0){if(it>-.3){ctx.globalAlpha=1+it/.3;ctx.drawImage(mFallImg,0,0,320,320,e.x-s/2,e.y-s*.77-80,s,s);ctx.globalAlpha=1}}
   else ctx.drawImage(mFallImg,fr6(it,.9)*320,0,320,320,e.x-s/2,e.y-s*.77,s,s)}
  else if(e.k==='shatter'&&mDomeImg.complete){const s=460;ctx.globalAlpha=Math.max(0,1-e.t/.75);ctx.drawImage(mDomeImg,3*384,0,384,384,e.x-s/2,e.y-s*.78,s,s);ctx.globalAlpha=1}}
 const k=BOARS.find(b=>b.rock&&b.boss);
 if(k&&k.st==='dead'&&Math.hypot(P.x-MBZ.x,P.y-MBZ.y)<1100){const s=Math.max(0,Math.ceil(KING_RESP-k.ft)),tx='Thạch Giáp Thú Vương hồi sinh sau '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  ctx.font='bold 17px system-ui';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.fillStyle='#9fe8ff';ctx.strokeText(tx,MBZ.x,MBZ.y-200);ctx.fillText(tx,MBZ.x,MBZ.y-200)}
}}
// ===== vẽ Thạch Giáp Thú Vương =====
const KT=document.createElement('canvas');KT.width=KGC;KT.height=KGH;const ktx=KT.getContext('2d');
function kingTint(sx,sy,col){ktx.globalCompositeOperation='source-over';ktx.clearRect(0,0,KGC,KGH);ktx.drawImage(kingImg,sx,sy,KGC,KGH,0,0,KGC,KGH);ktx.globalCompositeOperation='source-atop';ktx.fillStyle=col;ktx.fillRect(0,0,KGC,KGH);return KT}
function drawKing(){
 const row=B.dir==='down'?0:B.dir==='up'?1:2,st=B.st;let g=0,f=0,ox=0,al=1;const k=B.tt0?1-B.tt/B.tt0:0;
 if(st==='dead'){if(B.ft>4.4)return;g=4;f=B.ft<.3?0:B.ft<.65?1:B.ft<1.1?2:3;if(B.ft>3.2)al=Math.max(0,1-(B.ft-3.2)/1.2)}
 else if(st==='kslamt'){g=3;f=k<.5?0:1;ox=Math.sin(B.t*40)*1.5}
 else if(st==='kslam'){g=3;f=k<.4?2:3}
 else if(st==='klinet'||st==='krain'){g=3;f=k<.35?0:1;ox=Math.sin(B.t*36)*1.2}
 else if(st==='kbroke'){g=0;f=0;ox=Math.sin(B.t*30)*2}
 else if(st==='tele'||st==='rtele'){g=2;f=0;ox=Math.sin(B.t*42)*2}
 else if(st==='atk'||st==='chase'){g=2;f=Math.floor(B.t*(st==='atk'?14:8))%4}
 else if(st==='move'||st==='home'){g=1;f=Math.floor(B.t*6)%4}
 else f=Math.floor(B.t*3)%4;
 if(B.fin>0)al=Math.min(al,1-B.fin/.6);
 boarFxBack();
 const sx=f*KGC,sy=(g*3+row)*KGH,dw=KGC*KING_K,dh=KGH*KING_K,top=-dh+8*KING_K;
 ctx.save();ctx.translate(B.x+ox,B.y);ctx.globalAlpha=al;
 if(st!=='dead')glow('110,220,255',0,-24,165,44,al*(.4+.15*Math.sin(B.t*3)));
 ctx.fillStyle='rgba(0,0,0,.42)';ctx.beginPath();ctx.ellipse(0,-3,118,22,0,0,7);ctx.fill();
 if(B.dir==='left')ctx.scale(-1,1);
 if(kingImg.complete)ctx.drawImage(kingImg,sx,sy,KGC,KGH,-dw/2,top,dw,dh);
 if(B.fl>0){ctx.globalAlpha=al*Math.min(1,B.fl/.1)*.8;ctx.drawImage(kingTint(sx,sy,'#fff'),-dw/2,top,dw,dh)}
 else if(st==='kslamt'||st==='klinet'||st==='krain'||st==='tele'){ctx.globalAlpha=al*(.2+.35*(.5+.5*Math.sin(B.t*26)));ctx.drawImage(kingTint(sx,sy,'#ff3b2f'),-dw/2,top,dw,dh)}
 ctx.restore();
 if(B.armor>0&&mDomeImg.complete){const s=430,fd=Math.floor(B.t*5)%3;ctx.save();ctx.globalAlpha=al*(.5+.12*Math.sin(B.t*4));ctx.globalCompositeOperation='lighter';ctx.drawImage(mDomeImg,fd*384,0,384,384,B.x-s/2,B.y-s*.8,s,s);ctx.restore()}
 boarFxFront();
 if(st!=='dead'&&al>.5){const hy=B.y-dh-2;
  ctx.fillStyle='#0d1e2a';ctx.fillRect(B.x-52,hy,104,8);ctx.fillStyle='#e0302a';ctx.fillRect(B.x-51,hy+1,102*B.hp/B.max,6);
  if(B.armor>0){ctx.fillStyle='#8fe0ff';ctx.fillRect(B.x-51,hy-5,102*B.armor/B.armMax,4)}
  ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(0,0,0,.8)';const s='👑 Thạch Giáp Thú Vương · Tầng '+B.lv;
  ctx.strokeText(s,B.x,hy-9);ctx.fillStyle='#8fe8ff';ctx.fillText(s,B.x,hy-9)}
}
