// Cột gỗ (mộc nhân) trong sân Gia Viên: đánh để luyện Tấn Công, không bao giờ vỡ
const dummyImg=loadImg('props/moc-nhan.webp');
const DUM={x:905*MS,y:345*MS,wb:0,ws:1,h:118};   // vị trí chân cột (toạ độ thế giới), độ cao vẽ
BLOCK.push([905,345,20,8]);                       // không đi xuyên qua cột
function slashDummy(){
 if(scene!=='home'||P.atk<=0||P.hitSet.has(DUM))return;
 const C=curCombo(),v=V[P.dir],e=1-P.atk/P.atkT,tx=DUM.x,ty=DUM.y-30;let hit=false;
 if(C){if(e<C.hit[0]||e>C.hit[1])return;
  if(C.thrust){const dx=tx-P.x,dy=ty-(P.y-45),al=dx*v[0]+dy*v[1];hit=al>0&&al<C.reach+20&&Math.abs(dx*v[1]-dy*v[0])<46}
  else hit=Math.hypot(P.x+v[0]*C.reach-tx,P.y-45+v[1]*40-ty)<C.rad}
 else{const f=Math.floor(e*4);if(f!==1&&f!==2)return;hit=Math.hypot(P.x+v[0]*(f===2?72:55)-tx,P.y-45+v[1]*40-ty)<(f===2?85:72)}
 if(!hit)return;
 P.hitSet.add(DUM);const r=rollDmg(C?C.mul:1);
 floats.push({x:DUM.x,y:DUM.y-DUM.h-6,t:.7,s:String(r.d),c:r.crit?'#ff9a3c':'#e8dcc0',big:r.crit?1:0});
 DUM.wb=.4;DUM.ws=P.x<DUM.x?1:-1;hitStop(r.crit?.06:.035);SFX.play('hit');
 dust(DUM.x,DUM.y-2,3,DUM.ws*40,0,40);trainHit();nqSu('moc');
}
function updateDummy(dt){if(DUM.wb>0)DUM.wb=Math.max(0,DUM.wb-dt)}
function drawDummy(){
 const w=DUM.h*dummyImg.naturalWidth/(dummyImg.naturalHeight||1),a=Math.sin(DUM.wb*38)*DUM.wb*.22*DUM.ws;   // lắc quanh chân cột khi trúng đòn
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(DUM.x,DUM.y-3,36,9,0,0,7);ctx.fill();
 ctx.save();ctx.translate(DUM.x,DUM.y);ctx.rotate(a);ctx.drawImage(dummyImg,-w/2,-DUM.h,w,DUM.h);ctx.restore();
}
