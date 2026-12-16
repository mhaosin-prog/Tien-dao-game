// Vòng lặp chính: cập nhật & vẽ mỗi khung hình
let last=performance.now();
function loop(now){
 const raw=paused?0:Math.min(.05,(now-last)/1000);last=now;
 let dt=raw;if(TS.hs>0){TS.hs-=raw;dt=0}else if(TS.slow>0)dt=raw*.35;   // khựng hình / chậm thời gian
 if(TS.slow>0)TS.slow-=raw;if(TS.shk>0)TS.shk-=raw;
 P.t+=dt;LP.x=P.x;LP.y=P.y;stepFade(dt);
 let vx=held.right-held.left+joy.x,vy=held.down-held.up+joy.y;
 if(P.lock){vx=0;vy=0}   // chưa khai mở linh căn: ngồi yên trên đá
 if(P.med&&(vx||vy))setMed(0);
 P.moving=(vx||vy)&&P.skill<=0&&P.atk<=0&&P.rec<=0&&P.hurt<=0&&P.ko<=0&&P.dash<=0;
 if(P.tired&&P.sp>=20)P.tired=0;
 if(P.tired&&runT){runT=0;runBtn.classList.remove('on')}
 P.run=(runT||runK)&&!P.tired;
 if(P.moving){
  if(Math.abs(vx)>=Math.abs(vy)&&vx)P.dir=vx>0?'right':'left';else if(vy)P.dir=vy>0?'down':'up';
  const n=Math.hypot(vx,vy),m=Math.min(1,n);const sp=P.run?200:115;P.x+=vx/n*sp*m*dt;P.y+=vy/n*sp*m*dt;
  clampP();
 }
 if(P.moving&&P.run){const f=Math.floor(P.t*12)%4;   // bước chạy: tiếng chân, bụi đất, cỏ vụn
  if(f!==P.stepF&&(f===0||f===2)){const v=V[P.dir];dust(P.x-v[0]*12,P.y-2,3,-v[0]*55,0,30,1);if(Math.random()<.5)grass(P.x,P.y,1,-v[0]*40,60);SFX.play('step')}P.stepF=f}
 else P.stepF=-1;
 if(P.dash>0){
  const e=DASH_T-P.dash;
  if(e>=.08&&e<.32){
   const k=(e-.08)/.24,m=DASH_D/.24*(1.4-.8*k)*dt,u=V[P.dir],n=Math.max(1,Math.ceil(m/8));
   for(let i=0;i<n;i++){const ox=P.x,oy=P.y;P.x+=u[0]*m/n;P.y+=u[1]*m/n;resolve(P,ox,oy,0)}
  }
  P.dash=Math.max(0,P.dash-dt);
 }
 if(P.moving&&P.run){P.sp=Math.max(0,P.sp-RUN_COST*dt);P.spd=.8;if(P.sp<=0)P.tired=1}
 else if(P.dash>0)P.spd=.8;
 else if(P.spd>0)P.spd-=dt;
 else P.sp=Math.min(100,P.sp+(P.med?30:P.moving?12:20)*dt);
 dashBtn.classList.toggle('dis',P.sp<DASH_COST);
 checkPortal();
 if(scene==='wild'&&!FD.to){const dx=P.x/TL-CX,dy=P.y/TL-CY;let r=Math.abs(dx)>Math.abs(dy)?(dx>0?'Đông · Rừng Trúc':'Tây · Thâm Lâm Cổ Thụ'):(dy>0?'Nam · Sông Suối':'Bắc · Sơn Cốc');if(Math.hypot(dx,dy)<6)r='Ngã Tư Hoang Dã';if(r!==curR){curR=r;banner.s=r;banner.t=3}}
 updateAtk(dt);updateRitual(dt);
 if(P.aiming&&P.skill<=0){P.aiming=0;SKA.m=0;skPadHide()}   // bị đánh trúng / gục khi đang ngắm thì huỷ
 if(P.skill>0){if(P.aiming){updateAim();P.spd=.8}else{if(SKT-P.skill<SK_REL)trackTgt(0);else if(!P.sf){P.sf=1;fireSwords()}P.skill=Math.max(0,P.skill-dt)}}
 if(skCd>0)skCd=Math.max(0,skCd-dt);skillBtn.style.setProperty('--cd',skCd/SK_CD);skillBtn.classList.toggle('dis',P.sp<SK_COST&&skCd<=0);
 updateSwords(dt);
 if(P.ko>0){P.ko-=dt;if(P.ko<=0){P.hp=100;floats.push({x:P.x,y:P.y-150,t:1.2,s:"Hồi phục",c:"#9ff0d8"})}}
 if(P.med){
  P.hp=Math.min(100,P.hp+5*dt);addExp(12*dt);   // tốc độ nhân theo linh căn; chưa có linh căn thì chỉ điều tức hồi khí huyết
  if(Math.random()<dt*16)Q.push({x:P.x+(Math.random()-.5)*64,y:P.y-4,vy:-28-Math.random()*30,t:1.3});
 }
 for(const q of Q){q.t-=dt;q.y+=q.vy*dt}
 while(Q.length&&Q[0].t<=0)Q.shift();
 if(P.hurt>0){P.hurt-=dt;if(P.hurt>.25){P.x+=P.kx*130*dt;P.y+=P.ky*130*dt;clampP()}}
 if(scene==='wild')for(const b of BOARS){B=b;updateBoar(dt)}
 updateFx(dt);
 floats.forEach(f=>{f.t-=dt;f.y-=30*dt});floats=floats.filter(f=>f.t>0);
 camUpdate(dt);if(scene==='home')drawGround();else drawWildGround();
 drawFx();
 if(P.med){const pu=.5+.5*Math.sin(P.t*3);
  ctx.strokeStyle='rgba(127,200,180,'+(.35+.35*pu)+')';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(P.x,P.y-2,38+6*pu,12+2*pu,0,0,7);ctx.stroke();
  ctx.beginPath();ctx.ellipse(P.x,P.y-2,54-6*pu,17-2*pu,0,0,7);ctx.stroke()}
 // draw order by y
 const CB=curCombo(),lunge=P.atk>0?Math.sin((1-P.atk/P.atkT)*Math.PI)*(CB?CB.lunge:8):0,v=V[P.dir];
 const bob=P.moving?-Math.abs(Math.sin(P.t*(P.run?12:8)*Math.PI/2))*(P.run?3:2):0;
 const sq=1;let dl=0;if(P.dash>0){const e=DASH_T-P.dash;if(e>=.08&&e<.32)dl=Math.sin((e-.08)/.24*Math.PI)*16}
 const drawP=()=>{drawRootBack();sprite(P.x+v[0]*lunge,P.y+v[1]*lunge,P.dir==='left',bob-dl,sq,sq);drawRootFront();slash()};
 (scene==='home'?[{y:P.y,f:drawP},{y:GATE_Y,f:drawGate}]:[{y:P.y,f:drawP}].concat(BOARS.filter(b=>b.x>VIEW.x0-150&&b.x<VIEW.x1+150&&b.y>VIEW.y0&&b.y<VIEW.y1+200).map(b=>({y:b.st==='dead'?-1:b.y,f:()=>{B=b;drawBoar()}})),visObjs())).sort((a,b)=>a.y-b.y).forEach(i=>i.f());
 drawSwords();drawFxTop();
 ctx.fillStyle='#16282b';ctx.fillRect(P.x-22,P.y-SH-10,44,6);
 ctx.fillStyle='#7fc8b4';ctx.fillRect(P.x-21,P.y-SH-9,42*P.hp/100,4);
 for(const q of Q){ctx.fillStyle='rgba(180,255,235,'+Math.max(0,Math.min(1,q.t))*.85+')';ctx.fillRect(Math.round(q.x),Math.round(q.y),3,3)}
 ctx.font='bold 18px system-ui';ctx.textAlign='center';
 floats.forEach(f=>{ctx.fillStyle=f.c||'#ffd27a';ctx.fillText(f.s,f.x,f.y)});
 ctx.setTransform(DPR,0,0,DPR,0,0);t0+=dt;
 if(started){const L=Math.max(16,VW>VH?48:16),T=26;
 ctx.textAlign='left';ctx.font='bold 13px system-ui';ctx.fillStyle='#e6f2ef';ctx.fillText(realmName(),L,T);
 ctx.fillStyle='rgba(22,40,43,.8)';ctx.fillRect(L,T+6,130,7);ctx.fillRect(L,T+18,130,7);ctx.fillRect(L,T+30,130,7);
 ctx.fillStyle='#7fc8b4';ctx.fillRect(L+1,T+7,128*Math.min(1,P.exp/expNeed()),5);
 ctx.fillStyle='#e0645a';ctx.fillRect(L+1,T+19,128*P.hp/100,5);
 ctx.fillStyle=P.tired?'#8a7a45':'#e6c95a';ctx.fillRect(L+1,T+31,128*P.sp/100,5);
 ctx.font='11px system-ui';ctx.fillStyle='rgba(230,242,239,.8)';ctx.fillText(P.root?'Tu vi':'Chưa có linh căn',L+136,T+13);ctx.fillText('Khí huyết',L+136,T+25);ctx.fillText(P.tired?'Thể lực (mệt)':'Thể lực',L+136,T+37);
 if(t0<8&&!P.lock){ctx.globalAlpha=Math.min(1,(8-t0));ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillStyle='#e6f2ef';ctx.fillText('Cần kéo để đi · Giữ Đánh để ra chuỗi đòn · Phóng xuyên qua đòn húc để né · Ngự kiếm: giữ để ngắm, thả để phóng · chụm hai ngón để thu phóng',VW/2,VH-14);ctx.globalAlpha=1}}
 drawRootScreen();drawHUD2();requestAnimationFrame(loop);
}
// bắt đầu khi đã nạp xong toàn bộ ảnh (gọi từ assets.js)
function onAssetsReady(){requestAnimationFrame(loop)}
if(loaded===IMGS.length)onAssetsReady();
