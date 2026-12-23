// Boss Hoang Dã: Huyết Nha Lợn Vương (Luyện Khí Tầng 12) ở Huyết Nha Lĩnh, 5 Lợn Rừng tầng 10 hộ vệ.
// Ai bước vào khu boss đều bị tấn công. Boss chết thì 2 phút sau hồi sinh cùng hộ vệ tại khu.
const BZ={x:73.5*TL,y:35.5*TL,r:8.5*TL},BOSS_RESP=120,BOSS_NAME='Huyết Nha Lợn Vương';
const inBossZone=(x,y,m=0)=>{const Z=scene==='dam'?DBZ:scene==='mine'&&typeof MBZ!=='undefined'?MBZ:BZ,r=Z.r+m;return ((x-Z.x)/r)**2+((y-Z.y)/(r*(Z.k||.6)))**2<1};   // Mỏ Linh Thạch: khu boss Linh Mạch
const bossImg=loadImg('enemies/boss.webp'),bCrackImg=loadImg('fx/boss-crack.webp'),bSteamImg=loadImg('fx/boss-steam.webp'),bRoarImg=loadImg('fx/boss-roar.webp');
const BOSS_CW=253,BOSS_CH=215,BOSS_K=.85;   // ô sheet boss (5 nhóm: đứng, đi, chạy, gầm, gục × 3 hướng), tỉ lệ vẽ
const ROAR_R=230,ROAR_T=.9;                 // Gầm Chấn: bán kính, thời gian báo trước
const GDEC=[],BFX=[];let bossInit=0,BOSS=null;
const newBoar=(x,y)=>({x,y,dir:'down',hp:1,max:1,st:'idle',t:Math.random()*3,tm:1.5,wx:0,wy:0,fl:0,at:0,hit:0,cd:0,ft:0,kb:0,kx:0,ky:0});
function setBoss(b){setBoarLv(b,12);b.max=b.hp=b.max*16;b.atk=Math.round(b.atk*1.38);b.def=Math.round(b.def*1.2);b.sc=2.08;b.roarCd=3;b.steamT=2;b.lx=b.x;b.ly=b.y;b.acc=0}
function setGuard(b){setBoarLv(b,10);b.max=b.hp=b.max*2;b.sc=1.35}
function initBoss(){
 bossInit=1;
 for(const b of BOARS)if(inBossZone(b.x,b.y,3*TL)){   // dời lợn thường ra khỏi khu boss
  for(let i=0;i<60;i++){b.x=BR.x0+60+Math.random()*(BR.x1-BR.x0-120);b.y=BR.y0+40+Math.random()*(BR.y1-BR.y0-80);if(walkOK(b.x,b.y,1)&&!inBossZone(b.x,b.y,3*TL))break}}
 BOSS=Object.assign(newBoar(BZ.x,BZ.y),{boss:1,hx:BZ.x,hy:BZ.y});setBoss(BOSS);BOARS.push(BOSS);
 for(let i=0;i<5;i++){const a=i/5*6.283-1.57,x=BZ.x+Math.cos(a)*230,y=BZ.y+Math.sin(a)*150,g=Object.assign(newBoar(x,y),{guard:1,hx:x,hy:y});setGuard(g);BOARS.push(g)}
 // vài vết nứt cố định trong khu cho thêm sát khí
 for(let i=0;i<7;i++){const a=Math.random()*6.28,r=Math.random()*.8;GDEC.push({x:BZ.x+Math.cos(a)*BZ.r*r,y:BZ.y+Math.sin(a)*BZ.r*.6*r,v:i%4,t:0,keep:1,s:150+Math.random()*60})}
}
function bossRespawn(){
 for(const b of BOARS){
  if(b.boss){Object.assign(b,newBoar(b.hx,b.hy),{boss:1,hx:b.hx,hy:b.hy,fin:.6});setBoss(b);b.burn=null}
  else if(b.guard){Object.assign(b,newBoar(b.hx,b.hy),{guard:1,hx:b.hx,hy:b.hy,fin:.6});setGuard(b);b.burn=null}}
 if(scene==='wild'&&Math.hypot(P.x-BZ.x,P.y-BZ.y)<1400){banner.s=BOSS_NAME+' đã tái xuất!';banner.t=3;shake(4,.3)}
}
// Gầm Chấn trúng: trong vòng thì mất máu và choáng; Phóng đúng lúc thì né được
function bossRoarHit(){
 BFX.push({img:bRoarImg,x:B.x,y:B.y-6,s:ROAR_R*2/.85,t:0,dur:.6,add:1});
 shake(7,.4);hitStop(.06);SFX.play('hitH');dust(B.x,B.y-4,16,0,0,140,1.4);
 const dx=P.x-B.x,dy=P.y-B.y;
 if((dx/ROAR_R)**2+(dy/(ROAR_R*.5))**2<1&&P.ko<=0){
  const h=P.hp;hurtPlayer(Math.round(B.atk*1.3),B.x,B.y);
  if(P.hp<h&&P.ko<=0){const cs=1.2*(typeof ccMul==='function'?ccMul():1);P.hurt=Math.max(P.hurt,cs);P.stunT=cs;floats.push({x:P.x,y:P.y-165,t:1.1,s:'Choáng!',c:'#ffd27a'})}
 }
}
// mỗi khung: tạo boss, nứt đất theo bước chân, phì hơi, đếm hồi sinh
function updateBoss(dt){
 if(P.stunT>0)P.stunT-=dt;
 for(let i=GDEC.length-1;i>=0;i--){const g=GDEC[i];if(g.keep)continue;g.t+=dt;if(g.t>3)GDEC.splice(i,1)}
 for(let i=BFX.length-1;i>=0;i--){BFX[i].t+=dt;if(BFX[i].t>=BFX[i].dur)BFX.splice(i,1)}
 if(scene!=='wild')return;if(!bossInit)initBoss();
 const b=BOSS;if(!b||b.st==='dead')return;
 if(b.roarCd>0)b.roarCd-=dt;
 const mvd=Math.hypot(b.x-b.lx,b.y-b.ly);b.lx=b.x;b.ly=b.y;
 if(['move','chase','home','rush'].includes(b.st)){b.acc+=mvd;
  if(b.acc>(b.st==='rush'?55:80)){b.acc=0;const v=V[b.dir]||[0,1],side=(b.side=-(b.side||1));
   GDEC.push({x:b.x+v[1]*side*26,y:b.y+v[0]*side*12-2,v:(Math.random()*4)|0,t:0,s:120+Math.random()*50});
   dust(b.x,b.y-2,4,0,0,50,1);if(Math.hypot(P.x-b.x,P.y-b.y)<500){shake(1.5,.08);SFX.play('step')}}}
 b.steamT-=dt;
 if(b.steamT<=0&&b.dir!=='up'){b.steamT=2.5+Math.random()*2;
  const side=b.dir==='left'||b.dir==='right',fl=b.dir==='left';
  BFX.push({img:bSteamImg,x:side?b.x+(fl?-1:1)*115:b.x,y:side?b.y-55:b.y-30,s:side?150:120,t:0,dur:.9,add:1,flip:fl,rot:side?0:1.57,follow:b})}
}
// vết nứt dưới đất (gọi trước khi vẽ nhân vật)
function drawBossGround(){
 if(scene!=='wild'||!bossInit)return;
 if(Math.abs(P.x-BZ.x)<BZ.r+1200&&Math.abs(P.y-BZ.y)<BZ.r+900){   // viền khu boss: vòng đỏ đứt nét
  ctx.save();ctx.strokeStyle='rgba(200,30,30,.45)';ctx.lineWidth=5;ctx.setLineDash([22,16]);ctx.lineDashOffset=-t0*20;
  ctx.beginPath();ctx.ellipse(BZ.x,BZ.y,BZ.r,BZ.r*.6,0,0,7);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='rgba(120,10,10,.08)';ctx.fill();ctx.restore()}
 for(const g of GDEC){if(Math.abs(g.x-P.x)>1100||Math.abs(g.y-P.y)>800)continue;
  const a=g.keep?.75:Math.min(1,(3-g.t)/1);if(a<=0||!bCrackImg.complete)continue;
  ctx.globalAlpha=a;ctx.drawImage(bCrackImg,g.v*256,0,256,256,g.x-g.s/2,g.y-g.s/2,g.s,g.s)}
 ctx.globalAlpha=1;
 // vòng báo trước Gầm Chấn
 for(const b of BOARS){if(!b.boss||b.st!=='roart')continue;const k=1-b.tt/ROAR_T;
  ctx.save();ctx.fillStyle='rgba(255,40,30,'+(.12+.15*k)+')';ctx.beginPath();ctx.ellipse(b.x,b.y,ROAR_R,ROAR_R*.5,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,60,40,.3)';ctx.beginPath();ctx.ellipse(b.x,b.y,ROAR_R*k,ROAR_R*.5*k,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,90,60,'+(.55+.4*Math.sin(b.t*22))+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(b.x,b.y,ROAR_R,ROAR_R*.5,0,0,7);ctx.stroke();ctx.restore()}
}
function drawBossTop(){   // hiệu ứng trên cùng: sóng gầm, hơi thở, sao choáng quanh đầu người chơi
 for(const f of BFX){const img=f.img;if(!img.complete)continue;const fr=Math.min(3,Math.floor(f.t/f.dur*4));
  let x=f.x,y=f.y;if(f.follow){x+=f.follow.x-(f.fx0??(f.fx0=f.follow.x));y+=f.follow.y-(f.fy0??(f.fy0=f.follow.y))}
  ctx.save();if(f.add)ctx.globalCompositeOperation='lighter';ctx.translate(x,y);if(f.rot)ctx.rotate(f.rot);if(f.flip)ctx.scale(-1,1);
  ctx.drawImage(img,fr*256,0,256,256,-f.s/2,-f.s/2,f.s,f.s);ctx.restore()}
 if(BOSS&&BOSS.st==='dead'&&scene==='wild'&&Math.hypot(P.x-BZ.x,P.y-BZ.y)<1100){   // đếm ngược hồi sinh
  const s=Math.max(0,Math.ceil(BOSS_RESP-BOSS.ft)),m=Math.floor(s/60),tx=BOSS_NAME+' hồi sinh sau '+m+':'+String(s%60).padStart(2,'0');
  ctx.font='bold 17px system-ui';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.fillStyle='#ff9a8a';ctx.strokeText(tx,BZ.x,BZ.y-190);ctx.fillText(tx,BZ.x,BZ.y-190)}
 if(P.stunT>0){ctx.fillStyle='#ffe066';for(let i=0;i<3;i++){const a=t0*5+i*2.09,x=P.x+Math.cos(a)*26,y=P.y-SH-4+Math.sin(a)*8;
  ctx.beginPath();for(let k=0;k<10;k++){const r=k%2?3:7,q=k/10*6.283;ctx[k?'lineTo':'moveTo'](x+Math.cos(q)*r,y+Math.sin(q)*r)}ctx.fill()}}
}
// vẽ boss (thay drawBoar khi B.boss)
const BT=document.createElement('canvas');BT.width=BOSS_CW;BT.height=BOSS_CH;const btx=BT.getContext('2d');
function bossTint(sx,sy,col){btx.globalCompositeOperation='source-over';btx.clearRect(0,0,BOSS_CW,BOSS_CH);btx.drawImage(bossImg,sx,sy,BOSS_CW,BOSS_CH,0,0,BOSS_CW,BOSS_CH);
 btx.globalCompositeOperation='source-atop';btx.fillStyle=col;btx.fillRect(0,0,BOSS_CW,BOSS_CH);return BT}
function drawBoss(){
 const row=B.dir==='down'?0:B.dir==='up'?1:2,st=B.st;let g=0,f=0,ox=0,al=1;
 if(st==='dead'){if(B.ft>4.2)return;g=4;f=B.ft<.25?0:B.ft<.5?1:B.ft<.8?2:3;if(B.ft>3)al=Math.max(0,1-(B.ft-3)/1.2)}
 else if(st==='roart'){g=3;f=B.tt>ROAR_T/2?0:1;ox=Math.sin(B.t*40)*1.5}
 else if(st==='roar'){g=3;f=B.at>.25?2:3}
 else if(st==='rtele'||st==='tele'){g=2;f=0;ox=Math.sin(B.t*42)*2}
 else if(st==='rush'||st==='atk'){g=2;f=Math.floor(B.t*14)%4}
 else if(st==='chase'){g=2;f=Math.floor(B.t*9)%4}
 else if(st==='move'||st==='home'){g=1;f=Math.floor(B.t*6)%4}
 else f=Math.floor(B.t*3)%4;
 if(B.fin>0)al=Math.min(al,1-B.fin/.6);
 boarFxBack();
 const sx=f*BOSS_CW,sy=(g*3+row)*BOSS_CH,dw=BOSS_CW*BOSS_K,dh=BOSS_CH*BOSS_K,top=-dh+4*BOSS_K;
 ctx.save();ctx.translate(B.x+ox,B.y);ctx.globalAlpha=al;
 if(st!=='dead')glow('255,50,30',0,-14,120,32,al*(.45+.15*Math.sin(B.t*3)));
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(0,-3,80,16,0,0,7);ctx.fill();
 if(B.dir==='left')ctx.scale(-1,1);
 if(bossImg.complete)ctx.drawImage(bossImg,sx,sy,BOSS_CW,BOSS_CH,-dw/2,top,dw,dh);
 if(B.fl>0){ctx.globalAlpha=al*Math.min(1,B.fl/.1)*.8;ctx.drawImage(bossTint(sx,sy,'#fff'),-dw/2,top,dw,dh)}
 else if(st==='rtele'||st==='tele'||st==='roart'){ctx.globalAlpha=al*(.2+.35*(.5+.5*Math.sin(B.t*26)));ctx.drawImage(bossTint(sx,sy,'#ff3b2f'),-dw/2,top,dw,dh)}
 ctx.restore();
 boarFxFront();
 if(st!=='dead'&&al>.5){const hy=B.y-dh-6;
  ctx.fillStyle='#2a0d0d';ctx.fillRect(B.x-50,hy,100,7);ctx.fillStyle='#e0302a';ctx.fillRect(B.x-49,hy+1,98*B.hp/B.max,5);
  ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(0,0,0,.8)';const s=BOSS_NAME+' · Tầng '+B.lv;
  ctx.strokeText(s,B.x,hy-5);ctx.fillStyle='#ff5a4a';ctx.fillText(s,B.x,hy-5)}
}
