// Hạt bụi đất và cỏ bay (toạ độ bản đồ), cùng bộ điều khiển thời gian: khựng hình, chậm, rung màn hình
const TS={hs:0,slow:0,shk:0,shm:0};
function hitStop(s){TS.hs=Math.max(TS.hs,s)}                 // dừng cả game một chút khi đòn trúng
function slowMo(s){TS.slow=Math.max(TS.slow,s)}               // chậm thời gian (né đúng lúc)
function shake(m,s){if(TS.shk<=0||m>=TS.shm)TS.shm=m;TS.shk=Math.max(TS.shk,s)}   // rung màn hình m điểm ảnh trong s giây
function shakeOff(){if(TS.shk<=0)return[0,0];const m=TS.shm*Math.min(1,TS.shk/.08);return[(Math.random()*2-1)*m,(Math.random()*2-1)*m]}

const PFX=[];
const dustCol=()=>scene==='wild'?'214,198,152':scene==='dam'?'150,180,180':'200,190,168';
// bụi: n hạt tại (x,y); vx/vy hướng bay chung, spr độ toả
function dust(x,y,n,vx=0,vy=0,spr=40,big=1){
 for(let i=0;i<n;i++)PFX.push({k:0,x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*5,vx:vx+(Math.random()-.5)*spr,vy:vy-Math.random()*spr*.5,t:0,life:.5+Math.random()*.35,r:(3.5+Math.random()*3)*big,c:dustCol()});
}
// cỏ vụn bay lên rồi rơi xuống đất (chỉ ở Hoang Dã)
function grass(x,y,n,vx=0,spr=90){
 if(scene!=='wild')return;
 for(let i=0;i<n;i++)PFX.push({k:1,x:x+(Math.random()-.5)*16,y:y,y0:y+(Math.random()-.5)*6,h:0,vx:vx+(Math.random()-.5)*spr,vh:70+Math.random()*110,t:0,life:.6+Math.random()*.4,a:Math.random()*6.28,va:(Math.random()-.5)*20,c:Math.random()<.5?'#6fa84a':'#4f8a3a'});
}
function updateFx(dt){
 for(const p of PFX){
  p.t+=dt;p.x+=p.vx*dt;
  if(p.k===0){p.y+=p.vy*dt;const d=Math.pow(.04,dt);p.vx*=d;p.vy*=d;p.r+=dt*9}
  else{p.vh-=420*dt;p.h+=p.vh*dt;if(p.h<0){p.h=0;p.vh*=-.3;p.vx*=.4}p.a+=p.va*dt*(p.h>0?1:.1)}
 }
 for(let i=PFX.length-1;i>=0;i--)if(PFX[i].t>=PFX[i].life)PFX.splice(i,1);
 if(PFX.length>260)PFX.splice(0,PFX.length-260);
 updateFx2(dt);
}
function drawFx(){
 for(const p of PFX){
  const k=p.t/p.life;
  if(p.k===0){ctx.fillStyle='rgba('+p.c+','+(.6*(1-k)*(1-k*.3))+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()}
  else{const dx=Math.cos(p.a)*3.5,dy=Math.sin(p.a)*3.5,y=p.y0-p.h;ctx.globalAlpha=k>.75?(1-k)/.25:1;ctx.strokeStyle=p.c;ctx.lineWidth=2;   // cỏ vụn: một nét xoay, không cần save/restore
   ctx.beginPath();ctx.moveTo(p.x-dx,y-dy);ctx.lineTo(p.x+dx,y+dy);ctx.stroke();ctx.globalAlpha=1}
 }
}

// ===== lớp hiệu ứng vẽ trên nhân vật: hạt sáng, mảnh vỡ, vòng sóng (dùng cho linh căn, đột phá) =====
const PFX2=[];
const hexRgb=h=>{const n=parseInt(h.slice(1),16);return((n>>16)&255)+','+((n>>8)&255)+','+(n&255)};
function spark(x,y,col,n,spd=60,life=.6,up=20){const c=hexRgb(col);
 for(let i=0;i<n;i++){const a=Math.random()*6.28,s=spd*(.3+Math.random()*.7);PFX2.push({k:0,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6-up,t:0,life:life*(.6+Math.random()*.6),r:1.4+Math.random()*2,c})}}
function shards(x,y,col,n,spd=150){const c=hexRgb(col);
 for(let i=0;i<n;i++){const a=Math.random()*6.28,s=spd*(.4+Math.random()*.8);PFX2.push({k:1,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.7-70,t:0,life:.7+Math.random()*.4,r:3+Math.random()*4,rot:Math.random()*6.28,vr:(Math.random()-.5)*14,c})}}
function ringFx(x,y,col,r0,r1,life,w=4){PFX2.push({k:2,x,y,r0,r1,t:0,life,w,c:hexRgb(col)})}
function updateFx2(dt){
 for(const p of PFX2){p.t+=dt;if(p.k<2){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k===1){p.vy+=320*dt;p.rot+=p.vr*dt}else{const d=Math.pow(.2,dt);p.vx*=d;p.vy*=d}}}
 for(let i=PFX2.length-1;i>=0;i--)if(PFX2[i].t>=PFX2[i].life)PFX2.splice(i,1);
 if(PFX2.length>400)PFX2.splice(0,PFX2.length-400);
}
function drawFxTop(){
 if(!PFX2.length)return;
 for(const p of PFX2){const k=p.t/p.life;
  if(p.k===0){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba('+p.c+','+(1-k)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1-k*.5),0,7);ctx.fill()}
  else if(p.k===1){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1-k;const c=Math.cos(p.rot),s=Math.sin(p.rot),r=p.r,T=(u,v)=>[p.x+u*c-v*s,p.y+u*s+v*c];   // mảnh vỡ: xoay đỉnh bằng tay
   const a=T(-r,-r*.4),b=T(r,-r*.7),d=T(r*.2,r);ctx.fillStyle='rgb('+p.c+')';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fill();
   const e=T(-r*.3,-r*.3),f=T(r*.3,-r*.35);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=r*.25;ctx.beginPath();ctx.moveTo(e[0],e[1]);ctx.lineTo(f[0],f[1]);ctx.stroke();ctx.globalAlpha=1}
  else{ctx.globalCompositeOperation='lighter';const e=1-(1-k)*(1-k),r=p.r0+(p.r1-p.r0)*e;ctx.strokeStyle='rgba('+p.c+','+(1-k)*.9+')';ctx.lineWidth=p.w*(1-k*.6);ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.38,0,0,7);ctx.stroke()}
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
}
// quầng sáng tròn vẽ sẵn một lần cho mỗi màu, dùng lại mỗi khung hình (rẻ hơn tạo dải màu mới liên tục)
const GLOW={};
function glowImg(rgb){let c=GLOW[rgb];if(!c){c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,'rgba('+rgb+',1)');r.addColorStop(.5,'rgba('+rgb+',.45)');r.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=r;g.fillRect(0,0,64,64);GLOW[rgb]=c}return c}
// vẽ quầng sáng hình elip tâm (x,y), bán kính rx, ry, độ sáng a (chế độ cộng sáng)
function glow(rgb,x,y,rx,ry,a){if(a<=0)return;const o=ctx.globalCompositeOperation,al=ctx.globalAlpha;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a);
 ctx.drawImage(glowImg(rgb),x-rx,y-ry,rx*2,ry*2);ctx.globalCompositeOperation=o;ctx.globalAlpha=al}
