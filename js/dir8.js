// Tám hướng: thêm 4 hướng chéo (dr ↘, dl ↙, ur ↗, ul ↖). Ảnh chỉ vẽ ↘ và ↗, hai hướng trái lật lại.
// Vũ khí tách rời khỏi thân: thân → vũ khí đang trang bị → tay nắm đè lên. Toạ độ ở dir8-data.js
{const h=Math.SQRT1_2,q=Math.PI/4;Object.assign(V,{dr:[h,h],dl:[-h,h],ur:[h,-h],ul:[-h,-h]});
 Object.assign(DIRANG,{dr:q,dl:3*q,ur:-q,ul:-3*q});Object.assign(VET_A,{dr:q,dl:3*q,ur:-q,ul:-3*q})}
const D8=['right','dr','down','dl','left','ul','up','ur'],D8_DIAG={dr:1,dl:1,ur:1,ul:1},D8_LEFT={left:1,dl:1,ul:1};
// hướng theo cần điều khiển; lệch quá 5° so với ranh giới mới đổi để không giật qua lại
function dir8(vx,vy){
 const a=Math.atan2(vy,vx),c=DIRANG[P.dir];let d=Math.abs(a-c)%(2*Math.PI);if(d>Math.PI)d=2*Math.PI-d;
 if(d<=Math.PI/8+.09)return P.dir;
 return D8[(Math.round(a/(Math.PI/4))+8)%8];
}
const cardDir=d=>D8_DIAG[d]?(D8_LEFT[d]?'left':'right'):d;   // hướng gần nhất trong 4 hướng cũ (cho tư thế chưa có ảnh chéo)
const P8W=280,P8H=290,P8B=284,P8IMG={},P8IC={};
for(const n of ['idle','walk','run','ko','fist','sword','spear'])P8IMG[n]=loadImg('sprites/p8-'+n+'.webp');
for(const k in P8I)P8IC[k]=loadImg(k+'.png');
// khung hình theo từng đòn 1, 2, 3
const P8F={sword:[[0,1,1,1],[2,3,3,3],[4,4,5,5,5]],spear:[[0,1,1,1],[2,3,3,3],[4,5,5,5,4]]};
let P8K=null;   // biểu tượng của vũ khí đang trang bị
function p8Wpn(){
 P8K=null;
 for(const id of EQUIP){const it=id&&ITEMS[id];if(!it||!it.weapon)continue;
  P8K=it.gear?'gear/'+it.gear.set+'-'+it.gear.p:'items/'+id;
  if(!P8I[P8K])P8K=it.weapon.img===spearAtkImg?'items/thanh-van-thuong':'items/thanh-van-kiem'}
}
{const _s=syncWeapon;syncWeapon=function(){_s();p8Wpn()}}p8Wpn();
function p8Pick(){   // [ảnh, khung] hoặc null nếu tư thế này chưa có ảnh chéo
 if(kpSprite()||P.blood>0||P.med||P.skill>0)return null;
 if(P.ko>0){const e=KO_T-P.ko;return ['ko',e<.5?1:e<.9?2:e<2.4?3:e<2.8?2:1]}
 if(P.hurt>0)return ['ko',0];
 if(P.dash>0)return null;
 const n=!P.weapon?'fist':wType()==='thuong'?'spear':'sword';
 if(P.atk>0){if(n==='fist')return [n,atkFrame()];const F=P8F[n][Math.min(2,Math.max(0,P.cs))];return [n,F[Math.floor(Math.min(.999,1-P.atk/P.atkT)*F.length)]]}
 if(P.rec>0)return [n,n==='fist'?0:5];
 if(P.moving&&P.run)return ['run',Math.floor(P.t*12)%4];
 return P.moving?['walk',Math.floor(P.t*8)%4]:['idle',Math.floor(P.t*3.5)%4];
}
function p8Weapon(n,row,f){
 const m=P8M[n]&&P8M[n][row][f];if(!m||!P.weapon||!P8K)return;const im=P8IC[P8K],c=P8I[P8K];if(!im.naturalWidth)return;
 const sp=wType()==='thuong',two=n==='spear',vx=c[2]-c[0],vy=c[3]-c[1],k=(sp?two?268:228:168)/Math.hypot(vx,vy),g=two?1:sp?.38:.17;
 ctx.save();ctx.translate(two?m[2]:m[0],two?m[3]:m[1]);ctx.rotate(m[4]-Math.atan2(vy,vx));ctx.scale(k,k);
 ctx.drawImage(im,-(c[0]+vx*g),-(c[1]+vy*g));ctx.restore();
}
{const _sp=sprite;sprite=function(x,y,flip,bob,sx,sy){
 const q=D8_DIAG[P.dir]&&p8Pick(),im=q&&P8IMG[q[0]];
 if(!q||!im.naturalWidth)return _sp(x,y,!!D8_LEFT[P.dir],bob,sx,sy);
 const row=P.dir==='dr'||P.dir==='dl'?0:1,s=SH/CH,[n,f]=q;
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill();
 if(D8_LEFT[P.dir])ctx.scale(-1,1);
 ctx.translate(0,bob);ctx.scale(sx*s,sy*s);
 const cell=r=>ctx.drawImage(im,f*P8W,r*P8H,P8W,P8H,-P8W/2,-P8B,P8W,P8H);
 cell(row);if(P.weapon&&n!=='fist'){p8Weapon(n,row,f);cell(row+2)}
 ctx.restore();
}}
