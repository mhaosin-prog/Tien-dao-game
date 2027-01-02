// Vòng lặp chính: cập nhật & vẽ mỗi khung hình
// vẽ từng vật an toàn: một vật lỗi không làm đen cả màn hình (ghi lỗi một lần)
let drawErr=0;function drawSafe(i){ctx.save();try{i.f()}catch(e){if(!drawErr++)console.warn('Lỗi vẽ:',e)}ctx.restore()}
let last=performance.now();
// một lỗi lẻ trong khung hình không được làm đứng cả game: dọn lại canvas, báo một lần rồi chạy tiếp
const loopErrs=new Set();
function loop(now){
 if(gfxSkip(now)){requestAnimationFrame(loop);return}   // giới hạn 30 hình/giây (cài đặt đồ hoạ)
 try{frame(now)}catch(e){for(let i=0;i<24;i++)ctx.restore();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  const m=String(e&&e.message||e);if(!loopErrs.has(m)&&loopErrs.size<8){loopErrs.add(m);setTimeout(()=>{throw e});if(typeof toast==='function')toast('Có lỗi, game vẫn chạy tiếp: '+m.slice(0,90))}}
 requestAnimationFrame(loop)}
// ===== giải nén ảnh trước khi cần =====
// Hình vẽ lần đầu phải giải nén (vài chục mili giây một tấm lớn), rơi vào lúc đánh nhau thì khựng. Trước đây dồn cả mấy trăm tấm vào một khung hình lúc tải xong nên màn hình đứng rất lâu;
// nay rải mỗi khung một ít: lúc ở menu, lúc chuyển cảnh, lúc ngồi thiền hoặc đứng yên. Hình của nhân vật và của cảnh sắp tới làm trước.
const WARM=[],WARM_SC={home:/gia-vien|\/farm\//,town:/thanh-van|npc-/,wild:/hoang-da|river|enemies\/(boar|wolf|xa|vuon|qua|cao|nhen|coc|dieu|bao)\./,dam:/dam-vat|enemies\/(mac|mac2|xa|vuon|qua|cao|nhen|coc|dieu|bao)\./,mine:/mo-linh|\/rock|ore-nodes/};
let warmIdle=0,warmN=0;
const WARM_CAN=/sprites\/(p8|player)-|gia-vien/,warmThem=i=>{if(i&&i.naturalWidth&&!i._am){i._am=1;WARM.push(i)}};   // i._am: đã xếp hàng giải nén một lần
function warmInit(){for(const i of IMGS)if(WARM_CAN.test(i.src))warmThem(i);
 try{let b=null;for(let i=1;i<=SAVE_N;i++){const d=saveRead(i);if(d&&(!b||d.at>b.at))b=d}if(b)warmFirst(b.sc)}catch(_){}}   // cảnh của bản lưu gần nhất: sắp vào lại ngay
// đổi cảnh: hình của cảnh cũ cho phép trình duyệt bỏ khỏi bộ nhớ, lần sau tới thì giải nén lại
function warmFirst(sc){const R=WARM_SC[sc];if(!R)return;for(const i of IMGS)if(!WARM_CAN.test(i.src)){if(R.test(i.src)){i._am=0;warmThem(i)}}const a=[],b=[];for(const i of new Set(WARM))(R.test(i.src)?a:b).push(i);WARM.length=0;WARM.push(...a,...b)}
const warmLeft=sc=>WARM.length>0&&!!WARM_SC[sc]&&WARM_SC[sc].test(WARM[0].src);
function warmStep(dt){
 if(!WARM.length)return;
 if(started&&!FD.to&&!TMH.on){warmIdle=P.moving||P.atk>0||P.ks||P.skill>0||P.dash>0||TGT.t>0?0:warmIdle+dt;if(!(P.lock||P.med||warmIdle>1.2)||++warmN%3)return}
 let px=0;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.02;   // vẽ mờ trước khi vẽ nền nên không ai thấy
 while(WARM.length&&px<2.4e6){const i=WARM.shift(),w=Math.min(i.naturalWidth,420),h=Math.min(i.naturalHeight,300);if(w&&h){ctx.drawImage(i,0,0,w,h,0,0,w*.6,h*.6);px+=i.naturalWidth*i.naturalHeight}}
 ctx.restore()}
let hintT=0;
function frame(now){
 taiTick();const raw=paused||docKhoa||TMH.on?0:Math.min(.05,(now-last)/1000);last=now;warmStep(raw);if(scene!=='wild'&&!FD.to)wildMiniStep(started?2:6);
 perfWatch(raw);
 let dt=raw;if(TS.hs>0){TS.hs-=raw;dt=0}else if(TS.slow>0)dt=raw*.35;   // khựng hình / chậm thời gian
 if(TS.slow>0)TS.slow-=raw;if(TS.shk>0)TS.shk-=raw;
 P.t+=dt;LP.x=P.x;LP.y=P.y;stepFade(dt);
 const mz=P.mezT>0?-1:1;let vx=(held.right-held.left+joy.x)*mz,vy=(held.down-held.up+joy.y)*mz;   // bị Huyễn Hồ mê hoặc: đi ngược hướng

 if(P.lock||P.webT>0||P.hvS||P.hvb||P.nhG>0||P.hgL||P.hgG||P.acM>=3){vx=0;vy=0}   // chưa khai mở linh căn: ngồi yên trên đá
 if(P.med&&(vx||vy))setMed(0);
 P.moving=(vx||vy)&&!P.ks&&P.skill<=0&&P.atk<=0&&P.rec<=0&&P.hurt<=0&&P.ko<=0&&P.dash<=0;
 if(P.lv>12){P.sp=spMax();P.tired=0;if(P.dcd>0)P.dcd-=dt}   // Trúc Cơ bỏ hẳn Thể Lực, Phóng chỉ còn hồi chiêu ngắn
 if(P.tired&&P.sp>=20)P.tired=0;
 if(P.tired&&runT){runT=0;runBtn.classList.remove('on')}
 P.run=(runT||runK)&&!P.tired;
 if(P.moving){
  P.dir=dir8(vx,vy);
  const n=Math.hypot(vx,vy),m=Math.min(1,n);const sp=(P.fly?(P.flA<PK_DEN?.35:1)*(P.run?PK_SP[1]:PK_SP[0]):P.run?200:115)*ST.spd/100*(P.slT>0?.6:1)*(P.fly?1:damSlow())*tcSlow()*ntDi()*acDi();P.x+=vx/n*sp*m*dt;P.y+=vy/n*sp*m*dt;   // Tốc Độ 100 = tốc độ gốc
  clampP();
 }
 if(P.moving&&P.run&&!P.fly){const f=Math.floor(P.t*12)%4;   // bước chạy: tiếng chân, bụi đất, cỏ vụn
  if(f!==P.stepF&&(f===0||f===2)){const v=V[P.dir];dust(P.x-v[0]*12,P.y-2,3,-v[0]*55,0,30,1);if(Math.random()<.5)grass(P.x,P.y,1,-v[0]*40,60);SFX.play('step')}P.stepF=f}
 else P.stepF=-1;
 if(P.dash>0){
  const e=DASH_T-P.dash;
  if(e>=.08&&e<.32){
   const k=(e-.08)/.24,m=DASH_D/.24*(1.4-.8*k)*dt,u=[Math.cos(P.da),Math.sin(P.da)],n=Math.max(1,Math.ceil(m/8));
   for(let i=0;i<n;i++){const ox=P.x,oy=P.y;P.x+=u[0]*m/n;P.y+=u[1]*m/n;resolve(P,ox,oy,0)}
  }
  P.dash=Math.max(0,P.dash-dt);
 }
 if(P.moving&&P.run){P.sp=Math.max(0,P.sp-RUN_COST*dt);P.spd=.8;if(P.sp<=0)P.tired=1}
 else if(P.dash>0)P.spd=.8;
 else if(P.spd>0)P.spd-=dt;
 else P.sp=Math.min(spMax(),P.sp+(P.med?30:P.moving?12:20)*(spMax()/100)**.5*(BUFF['thong-mach']?1.3:1)*tpSpMul()*(1-.5*tcAp)*dt);
 setCls(dashBtn,'dis',P.lv>12?P.dcd>0:P.sp<dashCost());
 checkPortal();
 if(scene==='wild'&&!FD.to&&!tmDang()){const dx=P.x/TL-CX,dy=P.y/TL-CY;let r=Math.abs(dx)>Math.abs(dy)?(dx>0?'Đông · Rừng Trúc':'Tây · Thâm Lâm Cổ Thụ'):(dy>0?'Nam · Sông Suối':'Bắc · Sơn Cốc');if(Math.hypot(dx,dy)<6)r='Ngã Tư Hoang Dã';if(wDeep(P.x,P.y)<15)r='Bắc · Ven Rừng';if(typeof inBossZone==='function'&&inBossZone(P.x,P.y))r='Huyết Nha Lĩnh';if(r!==curR){curR=r;banner.s=r;banner.t=3}}
 updateAtk(dt);updateRitual(dt);updateStats(dt);updateDummy(dt);updateStone(dt);updateNPC(dt);updatePills(dt);updateShopBtn();updateDrops(dt);updateElem(dt);updateBoss(dt);updateMinimap(dt);updateEl2(dt);updateAdmin();updateTP(dt);updateKP(dt);updateKPBtns();updateFarm(dt);updateFurnace();ageTick(dt);toxTick(dt);updateGear(dt);updateAlchemy(dt);updateWildHerbs(dt);updateMine(dt);updateLock();if(TGT.t>0)TGT.t-=dt;
 if(P.aiming&&P.skill<=0){P.aiming=0;SKA.m=0;skPadHide()}   // bị đánh trúng / gục khi đang ngắm thì huỷ
 if(P.skill>0){if(P.aiming){updateAim();P.spd=.8}else{if(SKT-P.skill<SK_REL)trackTgt(0);else if(!P.sf){P.sf=1;fireSwords()}P.skill=Math.max(0,P.skill-dt)}}
 if(skCd>0)skCd=Math.max(0,skCd-dt);setVar(skillBtn,'--cd',(skCd/SK_CD).toFixed(3));setCls(skillBtn,'dis',P.sp<skCost()&&skCd<=0);
 updateSwords(dt);
 if(P.ko>0){P.ko-=dt;if(P.ko<=0){P.hp=ST.hp;P.safe=5;P.dots=null;floats.push({x:P.x,y:P.y-150,t:1.2,s:"Hồi phục",c:"#9ff0d8"})}}
 if(P.med){
  P.hp=Math.min(ST.hp,P.hp+ST.hp*.05*dt);addExp(zoneQi()*dt);   // tu vi = linh khí vùng × hệ số linh căn; chưa có linh căn thì chỉ điều tức hồi khí huyết
  if(Math.random()<dt*16)Q.push({x:P.x+(Math.random()-.5)*64,y:P.y-4,vy:-28-Math.random()*30,t:1.3});
 }
 for(const q of Q){q.t-=dt;q.y+=q.vy*dt}
 while(Q.length&&Q[0].t<=0)Q.shift();
 if(P.hurt>0){P.hurt-=dt;if(P.hurt>.25){P.x+=P.kx*130*dt;P.y+=P.ky*130*dt;clampP()}}
 if(FIGHT()){for(const b of BOARS){B=b;updateBoar(dt)}updateWolves(dt)}
 updateFx(dt);
 floats.forEach(f=>{f.t-=dt;f.y-=30*dt});floats=floats.filter(f=>f.t>0);
 camUpdate(dt);if(scene==='home'){drawGround();drawFarm()}else if(scene==='town')drawTownGround();else if(scene==='mine')drawMineGround();else if(scene==='dam')drawDamGround();else drawWildGround();
 drawFx();
 if(P.med){const pu=.5+.5*Math.sin(P.t*3);
  ctx.strokeStyle='rgba(127,200,180,'+(.35+.35*pu)+')';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(P.x,P.y-2,38+6*pu,12+2*pu,0,0,7);ctx.stroke();
  ctx.beginPath();ctx.ellipse(P.x,P.y-2,54-6*pu,17-2*pu,0,0,7);ctx.stroke()}
 // draw order by y
 const CB=curCombo(),lunge=P.atk>0?Math.sin((1-P.atk/P.atkT)*Math.PI)*(CB?CB.lunge:8):0,v=V[P.dir];
 const bob=P.moving?-Math.abs(Math.sin(P.t*(P.run?12:8)*Math.PI/2))*(P.run?3:2):0;
 const sq=1;let dl=0;if(P.dash>0){const e=DASH_T-P.dash;if(e>=.08&&e<.32)dl=Math.sin((e-.08)/.24*Math.PI)*16}
 const drawP=()=>{if(phuHide()){phuHideDraw();return}pkNang(()=>{drawRootBack();elemBack()});if(stealthOn())ctx.globalAlpha=.3;sprite(P.x+v[0]*lunge,P.y+v[1]*lunge,P.dir==='left',bob-dl,sq,sq);ctx.globalAlpha=1;pkNang(()=>{drawRootFront();elemFront()});drawStone();slash();slashDummy()};
 drawBoarLanes();   // đường tông của yêu thú, vẽ trên mặt đất
 drawBossGround();   // khu boss, vết nứt, vòng Gầm Chấn
 drawLockRing();   // mục tiêu đang khoá
 drawEl2Ground();drawKPGround();drawWildHerbs();   // thảm lửa, lĩnh vực băng, chỉ báo ngắm chiêu ngoại phóng
 const NV=scene==='town'?npcVisible():null,OF=NV?townOccItems([P].concat(NV)):null;
 (scene==='home'?[{y:P.y,f:drawP},{y:GATE_Y,f:drawGate},{y:DUM.y,f:drawDummy}].concat(farmItems(),furnItems()):OF?[{y:P.y,f:trNgoi()?()=>{}:drawP}].concat(NV.map(n=>({y:n.y,f:()=>drawNPC(n)})),OF.items):[{y:P.y+(P.flh>0?P.flh*900:0),f:drawP}].concat(BOARS.filter(b=>b.x>VIEW.x0-150&&b.x<VIEW.x1+150&&b.y>VIEW.y0&&b.y<VIEW.y1+200).map(b=>({y:b.st==='dead'?-1:b.zy||b.y,f:()=>{B=b;drawBoar()}})),visObjs(),dropItems(),phuDecoyItem())).concat(elemItems()).sort((a,b)=>a.y-b.y).forEach(drawSafe);
 drawElemFx();drawBossTop();drawEl2Top();   // hiệu ứng thuộc tính chạy một lần (bùng lửa, sét, phản đòn…)
 if(OF&&OF.ghost&&!phuHide()){ctx.globalAlpha=.5;sprite(P.x+v[0]*lunge,P.y+v[1]*lunge,P.dir==='left',bob-dl,sq,sq);ctx.globalAlpha=1}   // đứng sau nhà: hiện bóng mờ
 if(scene==='town'){drawShopSigns();drawNPCTags();drawDtNoi()}drawMineSigns();
 drawSwords();drawKP();drawFxTop();drawKUlt();drawPickBar();drawTitle();
 ctx.fillStyle='#16282b';const bz=nguCao();if(!hvKhuat()&&!trNgoi())ctx.fillRect(P.x-22,P.y-SH-10-bz,44,khCo()?10:6);
 if(!hvKhuat()&&!trNgoi()){ctx.fillStyle='#7fc8b4';ctx.fillRect(P.x-21,P.y-SH-9-bz,42*P.hp/ST.hp,4);if(khCo()){ctx.fillStyle='#ffd062';ctx.fillRect(P.x-21,P.y-SH-4-bz,42*Math.min(1,(P.kh||0)/(khMax()||1)),3)}}
 drawStaminaFeet();
 for(const q of Q){ctx.fillStyle='rgba(180,255,235,'+Math.max(0,Math.min(1,q.t))*.85+')';ctx.fillRect(Math.round(q.x),Math.round(q.y),3,3)}
 ctx.textAlign='center';
 floats.forEach(f=>{ctx.font=f.big?'900 25px system-ui':'bold 18px system-ui';ctx.fillStyle=f.c||'#ffd27a';ctx.fillText(f.s,f.x,f.y)});
 ctx.setTransform(DPR,0,0,DPR,0,0);t0+=dt;
 if(started){drawHUDTT();drawBuffHUD(...gdBuf());drawTargetHUD();   // khung trạng thái, biểu tượng đan (cạnh lệnh bài Linh Căn), khung mục tiêu ở giữa: giao-dien.js
 if(hintT<14&&P.lv<=1&&!P.lock&&!(toastOn()&&banner.t>0)){hintT+=dt;ctx.globalAlpha=Math.min(1,14-hintT,hintT*2);ctx.textAlign='center';ctx.font='12px system-ui';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.65)';ctx.fillStyle='#e6f2ef';   // chỉ dẫn cho người mới, sau khi khai mở linh căn xong
  ['Kéo cần để đi · Giữ Đánh để ra chuỗi đòn','Phóng xuyên đòn húc để né · Chụm hai ngón để thu phóng'].forEach((s,i)=>{ctx.strokeText(s,VW/2,VH-94+i*17);ctx.fillText(s,VW/2,VH-94+i*17)});ctx.globalAlpha=1}}
 drawRootScreen();drawHUD2();
}
// bắt đầu khi đã nạp xong toàn bộ ảnh (gọi từ assets.js)
function onAssetsReady(){
 if(GAME_READY)return;GAME_READY=1;setTimeout(prewarmTown,1500);warmInit();
 loadProgress();requestAnimationFrame(loop);if(typeof onGameReady==='function')onGameReady();
}
if(loaded===IMGS.length)onAssetsReady();
