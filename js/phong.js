// Nút Phóng: chạm = phóng theo hướng đang đi; vuốt nhanh = phóng ngay theo hướng vuốt;
// giữ rồi kéo = hiện mũi tên, thả tay mới phóng; đã kéo ra mà kéo về giữa nút rồi thả = huỷ.
// đo bằng giờ chạm của màn hình (timeStamp) nên máy có giật vẫn nhận đúng cú vuốt
const DP_DEAD=14,DP_FLICK=34,DP_FAST=130,DP_HOLD=.3;   // px, px, ms, giây chờ khi đang dở động tác khác
let DP=null,DQ=null;
// đang vung đòn / vừa phóng xong thì ghi nhớ lệnh một chút rồi phóng ngay khi rảnh tay
function dashGo(a){if(paused||!started||P.lock||P.hvS||P.nhG>0||P.hvb||P.hgL||P.hgG||FD.to)return;if(dashBusy())DQ={a,t:P.t+DP_HOLD};else{DQ=null;dash(a)}}
function dashQueue(){if(!DQ)return;if(P.t>DQ.t||paused||P.ko>0||P.lock||FD.to){DQ=null;return}if(!dashBusy()){const a=DQ.a;DQ=null;dash(a)}}
dashBtn.addEventListener('pointerdown',e=>{
 e.preventDefault();e.stopPropagation();if(DP||paused||!started)return;
 const p=DP={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,a:0,len:0,on:0,out:0,fired:0};
 const show=()=>{p.on=1;dashBtn.classList.add('drag')};
 p.tm=setTimeout(()=>{if(DP===p&&!p.fired)show()},170);
 const mv=ev=>{if(ev.pointerId!==p.id)return;
  const dx=ev.clientX-p.x,dy=ev.clientY-p.y;p.len=Math.hypot(dx,dy);if(p.len>DP_DEAD){p.a=Math.atan2(dy,dx);p.out=1}
  const k=Math.min(1,20/(p.len||1));dashBtn.style.translate=dx*k+'px '+dy*k+'px';
  if(p.fired){   // ngón tay còn lướt tiếp lúc nhân vật đang lấy đà: nắn hướng theo
   if(p.len>DP_DEAD){if(DQ)DQ.a=p.a;else if(P.dash>0&&DASH_T-P.dash<.08)dashTurn(p.a)}return}
  if(p.len>=DP_FLICK&&ev.timeStamp-p.t<=DP_FAST){p.fired=1;p.on=0;clearTimeout(p.tm);dashBtn.classList.add('drag');dashGo(p.a);return}
  if(!p.on&&p.len>DP_DEAD&&ev.timeStamp-p.t>DP_FAST)show();
  dashBtn.classList.toggle('cancel',!!(p.on&&p.out&&p.len<=DP_DEAD))};
 const off=()=>{clearTimeout(p.tm);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',cc);removeEventListener('blur',cb);
  dashBtn.classList.remove('drag','cancel');dashBtn.style.translate='';if(DP===p)DP=null};
 const up=ev=>{if(ev.pointerId!==p.id)return;off();if(p.fired)return;
  if(p.len>DP_DEAD)dashGo(p.a);else if(!(p.on&&p.out))dashGo()};
 const cc=ev=>{if(ev.pointerId===p.id)off()},cb=()=>off();
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',cc);addEventListener('blur',cb);
});
// mũi tên trên mặt đất, dài đúng bằng quãng phóng
function drawDashAim(){const p=DP;if(!p||!p.on||p.fired||p.len<=DP_DEAD||!started||paused)return;
 const L=250,ok=P.sp>=dashCost(),c=ok?'160,255,226':'255,120,100';
 ctx.save();ctx.translate(P.x,P.y-4);ctx.rotate(p.a);
 const g=ctx.createLinearGradient(20,0,L,0);g.addColorStop(0,'rgba('+c+',.06)');g.addColorStop(1,'rgba('+c+',.42)');ctx.fillStyle=g;
 ctx.beginPath();ctx.moveTo(24,-9);ctx.lineTo(L-34,-17);ctx.lineTo(L-34,-34);ctx.lineTo(L,0);ctx.lineTo(L-34,34);ctx.lineTo(L-34,17);ctx.lineTo(24,9);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba('+c+',.8)';ctx.lineWidth=2;ctx.lineJoin='round';ctx.stroke();
 ctx.lineWidth=4;ctx.lineCap='round';for(let i=0;i<3;i++){const u=(t0*1.6+i/3)%1,x=40+u*(L-95);ctx.strokeStyle='rgba('+c+','+.8*Math.sin(u*Math.PI)+')';ctx.beginPath();ctx.moveTo(x-7,-8);ctx.lineTo(x+2,0);ctx.lineTo(x-7,8);ctx.stroke()}
 ctx.restore()}
{const _g=drawKPGround;drawKPGround=function(){dashQueue();drawDashAim();_g()}}
