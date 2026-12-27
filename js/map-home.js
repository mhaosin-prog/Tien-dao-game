// Bản đồ Gia Viên (ảnh vẽ sẵn), va chạm, camera
// ===== Map: toạ độ đo trên ảnh 1360x765, nhân MS ra đơn vị thế giới =====
const YARD={x0:185,x1:1175,y0:218,y1:642};   // sân trong hàng rào (vị trí chân)
const GATE_S={x0:646,x1:714,y1:748};         // lối ra cổng nam
const GATE_N={x0:700,x1:748,y0:26};          // lối ra khe hở phía bắc
const BLOCK=[[200,212,40,17],[617,208,36,15],[1152,210,46,16],[1148,618,52,24],[1056,635,40,14]]; // bụi cây, đá: tâm x,y, bán kính x,y
const GATE_Y=695*MS;                         // đường nền của cổng (để sắp thứ tự vẽ)
function walkHome(x,y,boar){
 x/=MS;y/=MS;
 for(const b of BLOCK){const dx=(x-b[0])/b[2],dy=(y-b[1])/b[3];if(dx*dx+dy*dy<1)return false}
 if(boar)return x>=YARD.x0+28&&x<=YARD.x1-28&&y>=YARD.y0+12&&y<=YARD.y1;
 if(x>=YARD.x0&&x<=YARD.x1&&y>=YARD.y0&&y<=YARD.y1)return true;
 if(x>=GATE_S.x0&&x<=GATE_S.x1&&y>YARD.y1&&y<=GATE_S.y1)return true;
 if(x>=GATE_N.x0&&x<=GATE_N.x1&&y<YARD.y0&&y>=GATE_N.y0)return true;
 return false;
}
function resolve(o,ox,oy,boar){
 if(walkOK(o.x,o.y,boar))return;
 if(boar&&!walkOK(ox,oy,boar)){   // yêu thú lỡ lọt vào vật cản (bị đẩy, bị dịch chỗ): trượt dần ra chỗ trống gần nhất, không kẹt mãi
  const m=Math.max(1.2,Math.hypot(o.x-ox,o.y-oy));for(let r=14;r<=560;r+=r<196?14:40)for(let i=0;i<12;i++){const a=i*.5236+r,x=ox+Math.cos(a)*r,y=oy+Math.sin(a)*r;if(walkOK(x,y,boar)){const k=Math.min(1,m/r);o.x=ox+(x-ox)*k;o.y=oy+(y-oy)*k;return}}}
 const ax=Math.abs(o.x-ox)>.05,ay=Math.abs(o.y-oy)>.05;
 if(ax&&walkOK(o.x,oy,boar)){o.y=oy;return}
 if(ay&&walkOK(ox,o.y,boar)){o.x=ox;return}
 const dx=o.x-ox,dy=o.y-oy,L=Math.hypot(dx,dy);
 if(boar){for(const a of [.52,-.52,.96,-.96]){const c=Math.cos(a),s=Math.sin(a),nx=ox+(dx*c-dy*s)*.9,ny=oy+(dx*s+dy*c)*.9;if(walkOK(nx,ny,boar)){o.x=nx;o.y=ny;return}}}
 else if(L>.01){   // người chơi vướng vật nhỏ (gốc cây, đèn, ghế, người, góc tường): dò thử hai bên, lách theo bên thoát nhanh hơn; tường dài thì đứng lại
  const A=[.52,.96,1.4,1.85],h=Math.atan2(dy,dx),go=(x,y,sd,m)=>{for(const a of A){const nx=x+Math.cos(h+a*sd)*m,ny=y+Math.sin(h+a*sd)*m;if(walkOK(nx,ny))return [nx,ny]}return null};
  const K=ax&&ay?46:24;let bs=0,bk=99;for(const sd of [1,-1]){let x=ox,y=oy,fw=0;for(let k=1;k<=K;k++){const fx=x+Math.cos(h)*5,fy=y+Math.sin(h)*5;if(walkOK(fx,fy)){x=fx;y=fy;if(++fw>=5){const c=k-(o.sd===sd&&o.sdT>t0-.5?12:0);if(c<bk){bk=c;bs=sd}break}continue}fw=0;const q=go(x,y,sd,5);if(!q)break;[x,y]=q}}
  if(bs){const q=go(ox,oy,bs,L*.9);if(q){o.sd=bs;o.sdT=t0;o.x=q[0];o.y=q[1];return}}
  else for(const a of [.52,-.52]){const nx=ox+Math.cos(h+a)*L*.8,ny=oy+Math.sin(h+a)*L*.8;if(walkOK(nx,ny)){o.x=nx;o.y=ny;return}}}
 o.x=ox;o.y=oy;
}
const LP={x:P.x,y:P.y};
const clampP=()=>resolve(P,LP.x,LP.y,0);
function camUpdate(dt){
 const s=VH/520*zoom,hw=VW/s/2,hh=VH/s/2;
 cam.x+=(P.x-cam.x)*Math.min(1,dt*6);cam.y+=(P.y-55-cam.y)*Math.min(1,dt*6);
 cam.x=W<hw*2?W/2:Math.max(hw,Math.min(W-hw,cam.x));cam.y=H<hh*2?H/2:Math.max(hh,Math.min(H-hh,cam.y));
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#0b1416';if(!(scene==='wild'||scene==='dam')||cam.x-hw<1||cam.x+hw>W-1||cam.y-hh<1||cam.y+hh>H-1)ctx.fillRect(0,0,VW,VH);else if(TS.shk>0){const q=20;ctx.fillRect(0,0,VW,q);ctx.fillRect(0,VH-q,VW,q);ctx.fillRect(0,q,q,VH-q*2);ctx.fillRect(VW-q,q,q,VH-q*2)}   // đất phủ kín màn rồi thì khỏi xoá, rung thì chỉ xoá viền
 
 const [ox,oy]=shakeOff();ctx.setTransform(DPR*s,0,0,DPR*s,DPR*(VW/2-cam.x*s+ox),DPR*(VH/2-cam.y*s+oy));VIEW.x0=cam.x-hw;VIEW.x1=cam.x+hw;VIEW.y0=cam.y-hh;VIEW.y1=cam.y+hh;
}
function drawGround(){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=GFX_SQ();ctx.drawImage(mapImg,0,0,W,H)}
function drawGate(){
 const ov=(x,y,w,h)=>ctx.drawImage(mapImg,x*2,y*2,w*2,h*2,x*MS,y*MS,w*MS,h*MS);
 ov(598,553,166,57);ov(604,610,38,92);ov(716,610,36,92);
}
