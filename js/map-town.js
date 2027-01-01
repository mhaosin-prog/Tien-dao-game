// Bản đồ Thanh Vân Trấn (ảnh vẽ sẵn 2720x1530): va chạm theo lưới, vật che khi đứng sau nhà, biển tên cửa hàng
const TSC=1.6,TW=Math.round(2720*TSC),TH=Math.round(1530*TSC);   // 1 điểm ảnh = 1,6 đơn vị thế giới
const townImg=loadImg('maps/thanh-van-tran.webp');
// lưới chặn: mỗi ô 4px ảnh, 1 = không đi được
const TGRID=(()=>{const g=new Uint8Array(TOWN_GW*TOWN_GH);let i=0,v=0;
 for(const r of TOWN_RLE.split(',')){const n=parseInt(r,36);if(v)g.fill(1,i,i+n);i+=n;v^=1}return g})();
const TOWN_IN={x:1379*TSC,y:1492*TSC};          // điểm vào từ cổng nam
const TOWN_OUT_Y=1512*TSC;                      // đi quá cổng nam thì về Gia Viên
function walkTown(x,y){
 const ix=(x/TSC/4)|0,iy=(y/TSC/4)|0;
 if(ix<0||ix>=TOWN_GW||iy<0)return false;
 if(iy>=TOWN_GH)return true;
 return !TGRID[iy*TOWN_GW+ix];
}
// cửa hàng: cửa (toạ độ ảnh), biển tên vẽ phía trên
const SHOPS=[
 {n:'Hồi Xuân Đan Các',s:'Đan dược',x:1700,y:655,lx:1795,ly:545},
 {n:'Bách Thảo Đường',s:'Dược liệu',x:2300,y:1170,lx:2305,ly:1010},
 {n:'Thiết Hoả Phường',s:'Rèn binh khí',x:410,y:1175,lx:410,ly:1035},
 {n:'Vạn Pháp Lâu',s:'Công pháp',x:990,y:1120,lx:975,ly:985},
 {n:'Duyệt Lai Khách Điếm',s:'Nghỉ trọ',x:1030,y:560,lx:1010,ly:440},
];
// vật che: cắt sẵn từng toà nhà từ ảnh map (theo đa giác), vẽ đè khi nhân vật đứng sau
let OCCS=null;
function buildOcc(){
 OCCS=[];
 for(const k in TOWN_OCC){const [x0,y0,x1,y1,bot,p]=TOWN_OCC[k],w=x1-x0+1,h=y1-y0+1;
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i]-x0,p[i+1]-y0);g.closePath();g.clip();
  g.drawImage(townImg,-x0,-y0);
  OCCS.push({k,x0,y0,x1,y1,bot,c});
 }
}
// vật che đè lên nhân vật/NPC: nếu chân toà nhà (ở cột của nhân vật) nằm dưới chân nhân vật thì vẽ toà nhà sau.
// khoá sắp xếp của vật che = chân toà nhà, nên ai đứng trước toà nhà vẫn được vẽ đè lên nó.
function townOccItems(ents){
 if(!OCCS)buildOcc();
 const out=[];let ghost=false;
 for(const o of OCCS){let key=1e9;
  for(const e of ents){const px=e.x/TSC,py=e.y/TSC;
   if(px+34<o.x0||px-34>o.x1||py<o.y0||py-SH/TSC>o.y1)continue;
   const b=o.bot[Math.max(0,Math.min(o.bot.length-1,((px-o.x0)/4)|0))];
   if(b>py){key=Math.min(key,b*TSC);if(e===P&&o.y1-o.y0>95)ghost=true}}
  if(key<1e9)out.push({y:key,f:()=>drawOcc(o)});
 }
 return {items:out,ghost};
}
function drawOcc(o){ctx.drawImage(o.c,o.x0*TSC,o.y0*TSC,o.c.width*TSC,o.c.height*TSC)}
function drawTownGround(){
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=(GFX.q==='low'?'low':'medium');
 const sx=Math.max(0,Math.floor(VIEW.x0/TSC)-2),sy=Math.max(0,Math.floor(VIEW.y0/TSC)-2),
  ex=Math.min(2720,Math.ceil(VIEW.x1/TSC)+2),ey=Math.min(1530,Math.ceil(VIEW.y1/TSC)+2);
 if(ex>sx&&ey>sy)ctx.drawImage(townImg,sx,sy,ex-sx,ey-sy,sx*TSC,sy*TSC,(ex-sx)*TSC,(ey-sy)*TSC);
}
// biển tên hiện dần khi lại gần
function drawShopSigns(){
 ctx.textAlign='center';
 for(const s of SHOPS){const d=Math.hypot(P.x-s.x*TSC,P.y-s.y*TSC),a=Math.max(0,Math.min(1,(520-d)/160,(d-70)/110));   // tới sát cửa thì mờ đi để không che nhân vật
  if(a<=0)continue;const x=s.lx*TSC,y=s.ly*TSC;
  ctx.globalAlpha=a;ctx.font='bold 22px system-ui';const w=ctx.measureText(s.n).width+34;
  ctx.fillStyle='rgba(28,16,10,.82)';ctx.strokeStyle='#c9a45a';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect?ctx.roundRect(x-w/2,y-30,w,52,8):ctx.rect(x-w/2,y-30,w,52);ctx.fill();ctx.stroke();
  ctx.fillStyle='#f3d79a';ctx.fillText(s.n,x,y-4);
  ctx.font='14px system-ui';ctx.fillStyle='#bfe6dc';ctx.fillText(s.s,x,y+15);
 }
 ctx.globalAlpha=1;
}

function prewarmTown(){
 const go=()=>{try{if(!OCCS)buildOcc();const c=document.createElement('canvas');c.width=c.height=2;const g=c.getContext('2d');g.drawImage(townImg,0,0,2,2);for(const o of OCCS)g.drawImage(o.c,0,0,1,1)}catch(_){}};
 const ok=()=>townImg.complete&&townImg.naturalWidth;
 const run=()=>(window.requestIdleCallback||setTimeout)(go,{timeout:2000});
 if(ok())(townImg.decode?townImg.decode().catch(()=>{}):Promise.resolve()).then(run);else townImg.addEventListener('load',()=>setTimeout(prewarmTown,200),{once:true});
}
