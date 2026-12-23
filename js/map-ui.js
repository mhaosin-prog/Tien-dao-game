// Bản đồ nhỏ góc trên phải (quanh bản thân) + bấm vào mở bản đồ lớn (toàn khu, đánh dấu địa điểm, trạng thái boss)
// Khoá mục tiêu: chạm vào yêu thú để xem ngay tên, cảnh giới, Sinh Lực (và Ngự Kiếm ưu tiên mục tiêu này)
const mmBox=document.createElement('div');mmBox.id='mm';mmBox.innerHTML='<canvas id="mmCv"></canvas><span id="mmName"></span>';document.body.appendChild(mmBox);
const fmBox=document.createElement('div');fmBox.id='fm';fmBox.hidden=true;
fmBox.innerHTML='<div class="fmbox"><div class="fmbar"><span id="fmTitle"></span><button class="fmx" id="fmX" aria-label="Đóng">✕</button></div><div class="fmbody"><canvas id="fmCv"></canvas><div class="fmside" id="fmSide"></div></div></div>';
document.body.appendChild(fmBox);
const mmCv=document.getElementById('mmCv'),mmx=mmCv.getContext('2d'),fmCv=document.getElementById('fmCv'),fmx=fmCv.getContext('2d');
const SC_NAME={home:'Gia Viên',town:'Thanh Vân Trấn',wild:'Hoang Dã',mine:'Mỏ Linh Thạch',dam:'Hắc Thủy Đàm'};
// ảnh nền bản đồ Hoang Dã: dựng một lần từ tileset (1 ô = 8px)
let wildMini=null;
function buildWildMini(){
 if(!atlasImg.complete)return null;const k=8/TL,c=document.createElement('canvas');c.width=MW*8;c.height=MH*8;const g=c.getContext('2d');
 if(!riverImg.naturalWidth||!paintWild(g,0,0,WW,WH,k))return null;g.setTransform(1,0,0,1,0,0);
 for(const o of WOBJ){const r=A[o.n];g.drawImage(atlasImg,r[0],r[1],r[2],r[3],(o.x-o.w/2)*k,(o.y-o.h)*k,o.w*k,o.h*k)}
 return c;
}
function mapBg(){   // ảnh nền + số đơn vị thế giới trên mỗi điểm ảnh nền
 if(scene==='wild'){if(!wildMini)wildMini=buildWildMini();return wildMini?{img:wildMini,k:TL/8}:null}
 if(scene==='dam')return {img:damMap(),k:DK};
 if(scene==='town')return townImg.complete?{img:townImg,k:TSC}:null;
 if(scene==='mine')return mineImg.complete?{img:mineImg,k:MSC}:null;
 return mapImg.complete?{img:mapImg,k:HW/2720}:null;
}
const fmtT=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// địa điểm đánh dấu theo khu: [biểu tượng, tên, x, y, mô tả ngắn]
function mapMarks(){
 if(scene==='town'){const m=SHOPS.map(s=>[{'Hồi Xuân Đan Các':'⚗️','Bách Thảo Đường':'🌿','Thiết Hoả Phường':'⚒️','Vạn Pháp Lâu':'📜','Duyệt Lai Khách Điếm':'🏮'}[s.n]||'🏠',s.n,s.x*TSC,s.y*TSC,s.s]);
  if(npcInit)for(const n of NPCS)if(!n.walk)m.push([n.k==='merchant'?'💰':n.k==='thuthu'?'📚':n.k==='danlao'?'🧓':'🔨',n.n,n.x,n.y-40,n.k==='thuthu'?'Bán tâm pháp':n.k==='merchant'?'Bán đan dược, mua yêu liệu':n.k==='danlao'?'Luyện đan':'Rèn binh khí']);
  m.push(['⛩️','Cổng Nam',1360*TSC,1500*TSC,'Về Gia Viên']);return m}
 if(scene==='mine')return [['🏮','Lán Thợ Mỏ',380*MSC,640*MSC,'Khu an toàn'],['⛩️','Lối ra Hoang Dã',1000*MSC,1500*MSC,'Về Bắc · Sơn Cốc'],[(()=>{const k=BOARS.find(b=>b.rock&&b.boss)||(MINE_B||[]).find(b=>b.boss);return k&&k.st==='dead'?'🪦':'💀'})(),'Linh Mạch · Khu boss',2330*MSC,760*MSC,'Thạch Giáp Thú Vương tầng 12 · 4 hộ vệ tầng 10 · linh khí ×2'],['⬇️','Lối xuống Mạch Sâu',1995*MSC,1180*MSC,'Sắp mở']];
 if(scene==='dam'){const m=DGATE.map(g=>['🌀',g.n,g.dx,g.dy,'Về Hoang Dã']);const b=typeof MAC!=='undefined'&&MAC;for(const [i,q] of DAM.dan.entries())m.push(['⛲','Linh Tuyền',q[0],q[1]-40,DISL[DAM.isl[damK(q[0],q[1])]][0]+' · '+(DSP[i].cd>0?'Cạn, đầy sau '+fmtT(DSP[i].cd):'Hồi máu, linh lực')]);m.push([b&&b.st==='dead'?'🪦':'💀','Huyền Đàm',DBZ.x,DBZ.y,!b?'Khu boss':b.st==='dead'?'Boss hồi sinh sau '+fmtT(MAC_RESP-b.ft):'Mặc Lân Mãng · Tầng 12 đang sống',1]);return m}
 if(scene==='wild'){const m=[['⛩️','Lối về Gia Viên',47.5*TL,1.2*TL,'Cửa vào Hoang Dã'],['⛏️','Lối lên Mỏ Linh Thạch',79.5*TL,1.2*TL,'Bậc đá vách núi phía Bắc']].concat(DGATE.map(g=>['🌀','Hắc Thủy Đàm · '+g.n,g.x,g.y,'Khu tầng 6 trở lên']));
  const b=typeof BOSS!=='undefined'&&BOSS;m.push([b&&b.st==='dead'?'🪦':'💀','Huyết Nha Lĩnh',BZ.x,BZ.y,!b?'Khu boss':b.st==='dead'?'Boss hồi sinh sau '+fmtT(BOSS_RESP-b.ft):BOSS_NAME+' · Tầng 12 đang sống',1]);return m}
 return [['🪨','Đá Linh Căn',STONE.x,STONE.y,'Khai mở linh căn'],['🪵','Mộc Nhân',DUM.x,DUM.y,'Luyện Tấn Công'],
  ['⛩️','Cổng Nam',680*MS,735*MS,'Ra Hoang Dã'],['🏯','Lối lên Thanh Vân Trấn',724*MS,40*MS,'Đường núi phía Bắc']];
}
const WILD_REG=[['Ven Rừng · tầng 1–2',48,9],['Bắc · Sơn Cốc',48,19],['Nam · Sông Suối',40,50],['Tây · Thâm Lâm Cổ Thụ',16,34],['Đông · Rừng Trúc',86,20],['Ngã Tư Hoang Dã',48,36]];
function drawPlayerArrow(g,x,y,r){const a=DIRANG[P.dir]||0;
 g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(r,0);g.lineTo(-r*.7,r*.75);g.lineTo(-r*.35,0);g.lineTo(-r*.7,-r*.75);g.closePath();
 g.fillStyle='#fff';g.strokeStyle='#0b1416';g.lineWidth=2;g.stroke();g.fill();g.restore()}
// vẽ một khung nhìn bản đồ: (cx,cy) tâm thế giới, sc = điểm ảnh canvas / đơn vị thế giới
function drawMapView(g,cw,ch,cx,cy,sc,full){
 const bg=mapBg();g.fillStyle='#0b1416';g.fillRect(0,0,cw,ch);
 const X=x=>(x-cx)*sc+cw/2,Y=y=>(y-cy)*sc+ch/2;
 if(bg){g.imageSmoothingEnabled=true;g.drawImage(bg.img,X(0),Y(0),bg.img.width*bg.k*sc,bg.img.height*bg.k*sc)}
 if(scene==='wild'){
  g.save();g.strokeStyle='rgba(255,60,50,.85)';g.lineWidth=full?2.5:1.5;g.setLineDash([5,4]);g.fillStyle='rgba(160,20,20,.22)';
  g.beginPath();g.ellipse(X(BZ.x),Y(BZ.y),BZ.r*sc,BZ.r*.6*sc,0,0,7);g.fill();g.stroke();g.restore();
  for(const b of BOARS){if(b.st==='dead'||b.boss||b.hid)continue;const x=X(b.x),y=Y(b.y);if(x<-4||y<-4||x>cw+4||y>ch+4)continue;
   g.fillStyle=b.guard?'#ff4040':b.lv>=4?'#ff9a5a':'#e07060';g.beginPath();g.arc(x,y,full?2.6:2,0,7);g.fill()}
  if(full){g.font='bold 12px system-ui';g.textAlign='center';for(const [n,tx,ty] of WILD_REG){g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(n,X(tx*TL),Y(ty*TL));g.fillStyle='#e6f2ef';g.fillText(n,X(tx*TL),Y(ty*TL))}}
 }
 if(scene==='dam'){g.save();g.strokeStyle='rgba(255,60,50,.85)';g.lineWidth=full?2.5:1.5;g.setLineDash([5,4]);g.beginPath();g.ellipse(X(DBZ.x),Y(DBZ.y),DBZ.r*sc,DBZ.r*DBZ.k*sc,0,0,7);g.stroke();g.restore();
  for(const b of BOARS){if(b.st==='dead'||b.boss||b.hid||b.yt==='xac')continue;g.fillStyle=b.tc?'#ffe14a':'#ff9a5a';g.beginPath();g.arc(X(b.x),Y(b.y),b.tc?(full?5:3.6):full?2.6:2,0,7);g.fill()}
  if(full){g.font='bold 11px system-ui';g.textAlign='center';for(const s of DISL)if(s[0]&&s[0]!=='Huyền Đàm'){g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(s[0],X(s[1]*TL),Y(s[2]*TL)+(s[2]<6?14:0));g.fillStyle='#d8f0ee';g.fillText(s[0],X(s[1]*TL),Y(s[2]*TL)+(s[2]<6?14:0))}}}
 if(scene==='mine'){for(const n of ONODES){if(!n.st)continue;g.fillStyle=n.k==='linh'?'#8fe0ff':n.k==='huyet'?'#ff5a5a':'#e8c890';g.fillRect(X(n.x)-(full?2.5:1.8),Y(n.y)-(full?2.5:1.8),full?5:3.6,full?5:3.6)}
  for(const b of BOARS){if(b.st==='dead'||b.hid)continue;g.fillStyle=b.boss?'#ff2020':b.guard?'#ff4040':b.tc?'#ffe14a':'#ff9a5a';g.beginPath();g.arc(X(b.x),Y(b.y),b.boss?(full?5:3.6):(full?2.6:2),0,7);g.fill()}
  g.save();g.strokeStyle='rgba(255,60,50,.85)';g.lineWidth=full?2.5:1.5;g.setLineDash([5,4]);g.fillStyle='rgba(160,20,20,.2)';g.beginPath();g.ellipse(X(MBZ.x),Y(MBZ.y),MBZ.r*sc,MBZ.r*MBZ.k*sc,0,0,7);g.fill();g.stroke();g.restore()}
 if(scene==='town'&&npcInit)for(const n of NPCS)if(n.walk){g.fillStyle='#bfe6dc';g.beginPath();g.arc(X(n.x),Y(n.y),full?2.4:1.8,0,7);g.fill()}
 const fs=full?16:12;g.textAlign='center';g.textBaseline='middle';
 for(const [ic,n,x,y,sub,boss,up] of mapMarks().map(m=>m.length<6?m.concat([0,0]):m)){const px=X(x),py=Y(y),ly=py+(n.length&&/Thương Nhân|Đan Lão|Thợ Rèn/.test(n)?-fs*.95:fs*.95);if(px<-10||py<-10||px>cw+10||py>ch+10)continue;
  if(boss&&(scene==='dam'?typeof MAC!=='undefined'&&MAC&&MAC.st!=='dead':BOSS&&BOSS.st!=='dead')){g.fillStyle='rgba(255,40,40,'+(.3+.25*Math.sin(t0*5))+')';g.beginPath();g.arc(px,py,fs*.9,0,7);g.fill()}
  g.font=fs+'px system-ui';g.fillText(ic,px,py);
  if(full){g.font='bold 11px system-ui';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(n,px,ly);g.fillStyle='#ffe2a0';g.fillText(n,px,ly)}}
 g.textBaseline='alphabetic';
 drawPlayerArrow(g,X(P.x),Y(P.y),full?7:5);
}
// ===== bản đồ nhỏ: cập nhật ~12 lần/giây =====
let mmT=0,mmDpr=0;
function updateMinimap(dt){
 setHid(mmBox,!started||P.lock);if(!started||P.lock)return;
 mmT-=dt;if(mmT>0)return;mmT=.08;
 const r=mmBox.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
 if(mmDpr!==d||mmCv.width!==Math.round(r.width*d)){mmDpr=d;mmCv.width=Math.round(r.width*d);mmCv.height=Math.round(r.height*d)}
 const cw=mmCv.width,ch=mmCv.height,span=scene==='wild'||scene==='dam'?3000:scene==='town'||scene==='mine'?2000:W;   // khung nhìn quanh bản thân (đơn vị thế giới)
 const sc=cw/span;let cx=P.x,cy=P.y;if(scene==='home'){cx=W/2;cy=H/2}
 mmx.setTransform(1,0,0,1,0,0);mmx.save();mmx.scale(1,1);drawMapView(mmx,cw,ch,cx,cy,sc,false);mmx.restore();
 setTxt(document.getElementById('mmName'),scene==='wild'&&curR?curR.split(' · ')[1]||curR:scene==='dam'&&damR?damR.split(' · ')[0]:SC_NAME[scene]);
}
// ===== bản đồ lớn =====
function openFullMap(){
 if(!started)return;fmBox.hidden=false;document.getElementById('fmTitle').textContent='🗺️ Bản đồ · '+SC_NAME[scene];renderFullMap();
}
function renderFullMap(){
 if(fmBox.hidden)return;
 const body=fmCv.parentElement.getBoundingClientRect(),side=200,aw=Math.max(200,body.width-side-12),ah=body.height,ratio=W/H;
 let w=aw,h=w/ratio;if(h>ah){h=ah;w=h*ratio}
 const d=Math.min(2,devicePixelRatio||1);fmCv.style.width=w+'px';fmCv.style.height=h+'px';
 if(fmCv.width!==Math.round(w*d)){fmCv.width=Math.round(w*d);fmCv.height=Math.round(h*d)}
 fmx.setTransform(d,0,0,d,0,0);drawMapView(fmx,w,h,W/2,H/2,w/W,true);
 const rows=mapMarks().map(([ic,n,,,sub,boss])=>'<div class="fmr'+(boss?(BOSS&&BOSS.st==='dead'?' dead':' boss'):'')+'"><i>'+ic+'</i><span><b>'+n+'</b><small>'+sub+'</small></span></div>');
 if(scene==='mine')rows.push('<div class="fmr"><i>🟧</i><span><b>Mạch quặng</b><small>Vàng: sắt, đồng · xanh: linh thạch · đỏ: huyết tinh</small></span></div>','<div class="fmr"><i>🔴</i><span><b>Thạch Giáp Thú</b><small>Đỏ: hộ vệ tầng 10 · đỏ lớn: Thạch Giáp Thú Vương</small></span></div>');
 if(scene==='dam')rows.push('<div class="fmr"><i>🏖️</i><span><b>Bãi cát thủy triều</b><small>Nước rút 40 giây mỗi 100 giây: đi nhanh như đường</small></span></div>','<div class="fmr"><i>🔴</i><span><b>Yêu thú</b><small>Tầng 6 đến 11, càng về nam càng mạnh</small></span></div>');
 if(scene==='wild')rows.push('<div class="fmr"><i>🔴</i><span><b>Yêu thú</b><small>Càng xa cổng Gia Viên càng mạnh · cam: tầng 4 trở lên</small></span></div>');
 setHtml(document.getElementById('fmSide'),rows.join(''));
 requestAnimationFrame(renderFullMap);
}
let fmLast='';function setHtml(el,h){if(h!==fmLast){fmLast=h;el.innerHTML=h}}
mmBox.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();openFullMap();eatClick()});
document.getElementById('fmX').addEventListener('click',()=>{fmBox.hidden=true});
fmBox.addEventListener('pointerdown',e=>{if(e.target===fmBox)fmBox.hidden=true});
addEventListener('keydown',e=>{if(e.key==='m'||e.key==='M'){fmBox.hidden?openFullMap():fmBox.hidden=true}else if(e.key==='Escape')fmBox.hidden=true});
// ===== khoá mục tiêu: chạm vào yêu thú trên màn hình =====
function screenToWorld(sx,sy){const s=VH/520*zoom;return [cam.x+(sx-VW/2)/s,cam.y+(sy-VH/2)/s]}
let tapP=null;
cv.addEventListener('pointerdown',e=>{tapP={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId}});
cv.addEventListener('pointerup',e=>{
 if(!tapP||tapP.id!==e.pointerId)return;const p=tapP;tapP=null;
 if(performance.now()-p.t>350||Math.hypot(e.clientX-p.x,e.clientY-p.y)>14||ptr.size>0)return;   // chỉ tính chạm nhanh, không phải kéo / thu phóng
 if(!FIGHT()||!started)return;
 const [wx,wy]=screenToWorld(e.clientX,e.clientY);let best=null,bd=1e9;
 for(const b of BOARS){if(b.st==='dead')continue;const sc=b.sc||1,cy=b.y-(b.boss?90:40*sc),r=b.boss?130:70*sc,dd=Math.hypot(wx-b.x,(wy-cy)*1.2);if(dd<r&&dd<bd){bd=dd;best=b}}
 if(best){TGT.b=best;TGT.t=6;TGT.lock=1;P.tgt=best;SFX.play('step')}
 else if(TGT.lock){TGT.lock=0;TGT.t=Math.min(TGT.t,.6)}
});
function updateLock(){
 if(!TGT.lock)return;const b=TGT.b;
 if(!b||!FIGHT()||Math.hypot(b.x-P.x,b.y-P.y)>1600){TGT.lock=0;return}
 if(b.st==='dead'){TGT.lock=0;TGT.t=Math.min(TGT.t,1.4);return}
 TGT.t=6;
}
function drawLockRing(){   // vòng đỏ xoay dưới chân mục tiêu đang khoá
 if(!TGT.lock||!TGT.b||!FIGHT())return;const b=TGT.b,sc=b.sc||1,rx=(b.boss?95:42*sc),ry=rx*.32;
 ctx.save();ctx.translate(b.x,b.y-2);ctx.strokeStyle='rgba(255,80,60,.9)';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.lineDashOffset=-t0*30;
 ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,7);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='rgba(255,80,60,.9)';for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(s*(rx+10),0);ctx.lineTo(s*(rx+2),-5);ctx.lineTo(s*(rx+2),5);ctx.closePath();ctx.fill()}
 ctx.restore();
}
