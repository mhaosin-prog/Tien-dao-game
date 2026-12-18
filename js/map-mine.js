// Bản đồ Mỏ Linh Thạch (ảnh vẽ sẵn 2720x1530): lưới chặn theo ô 4px ảnh, khung gỗ che khi đi qua
const MSC=1.6,MNW=Math.round(2720*MSC),MNH=Math.round(1530*MSC);
const mineImg=loadImg('maps/mo-linh-thach.webp');
const MGRID=(()=>{const g=new Uint8Array(MINE_GW*MINE_GH);let i=0,v=0;
 for(const r of MINE_RLE.split(',')){const n=parseInt(r,36);if(v)g.fill(1,i,i+n);i+=n;v^=1}return g})();
const MINE_IN={x:1000*MSC,y:1500*MSC};          // điểm vào từ Hoang Dã (mép nam)
const MINE_SAFE_X=700*MSC;                      // Lán Thợ Mỏ: yêu thú không vào được
function walkMine(x,y,boar){
 const px=x/MSC,py=y/MSC,ix=(px/4)|0,iy=(py/4)|0;
 if(py>=1528)return !boar&&px>890&&px<1110&&py<1560;   // lối ra phía nam
 if(ix<0||ix>=MINE_GW||iy<0||iy>=MINE_GH)return false;
 if(MGRID[iy*MINE_GW+ix])return false;
 if(boar&&(x<MINE_SAFE_X||(py>1360&&px>850&&px<1260)))return false;   // yêu thú không vào lán, không chặn cửa mỏ
 return !(typeof mineNodeBlock==='function'&&mineNodeBlock(x,y));
}
// khu vực trong mỏ (toạ độ ảnh)
function mineZone(x,y){const px=x/MSC,py=y/MSC;
 if(px<700)return 'Lán Thợ Mỏ';if(px<1340)return 'Mỏ Ngoài';if(px>=2050)return 'Linh Mạch';
 if(py<620)return 'Hồ Ngầm';if(py>1000)return 'Lối Mạch Sâu';return 'Hầm Sâu'}
const mineQi=()=>mineZone(P.x,P.y)==='Linh Mạch'?6:3;   // Linh Mạch: linh khí gấp đôi Hoang Dã
let MOCC=null;
function buildMineOcc(){MOCC=[];
 for(const k in MINE_OCC){const [x0,y0,x1,y1,bot,p]=MINE_OCC[k],w=x1-x0+1,h=y1-y0+1,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i]-x0,p[i+1]-y0);g.closePath();g.clip();g.drawImage(mineImg,-x0,-y0);
  MOCC.push({k,x0,y0,x1,y1,bot,c})}}
// khung gỗ vẽ đè lên ai đang đứng phía sau (chân cao hơn chân khung)
function mineOccItems(ents){
 if(!mineImg.naturalWidth)return [];if(!MOCC)buildMineOcc();const out=[];
 for(const o of MOCC){let key=1e9;
  for(const e of ents){const px=e.x/MSC,py=e.y/MSC;if(px+30<o.x0||px-30>o.x1||py<o.y0||py>o.bot)continue;key=Math.min(key,o.bot*MSC)}
  if(key<1e9)out.push({y:key,f:()=>ctx.drawImage(o.c,o.x0*MSC,o.y0*MSC,o.c.width*MSC,o.c.height*MSC)})}
 return out}
const MLAMP=[[959,507],[1100,629],[993,915],[1113,1103]],MFIRE=[570,600];
function drawMineGround(){
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=(GFX.q==='low'?'low':'medium');
 const sx=Math.max(0,Math.floor(VIEW.x0/MSC)-2),sy=Math.max(0,Math.floor(VIEW.y0/MSC)-2),
  ex=Math.min(2720,Math.ceil(VIEW.x1/MSC)+2),ey=Math.min(1530,Math.ceil(VIEW.y1/MSC)+2);
 if(ex>sx&&ey>sy)ctx.drawImage(mineImg,sx,sy,ex-sx,ey-sy,sx*MSC,sy*MSC,(ex-sx)*MSC,(ey-sy)*MSC);
 // đèn lồng, lửa trại lập loè; vết nứt linh mạch phát sáng theo nhịp
 const t=P.t;for(const [x,y] of MLAMP)glow('255,196,120',x*MSC,y*MSC,70,70,.28+.07*Math.sin(t*5+x));
 glow('255,150,70',MFIRE[0]*MSC,MFIRE[1]*MSC,120,80,.32+.1*Math.sin(t*9)+.05*Math.sin(t*23));
 if(VIEW.x1>2050*MSC)glow('120,230,255',2330*MSC,820*MSC,420,230,.16+.08*Math.sin(t*1.6));
}
