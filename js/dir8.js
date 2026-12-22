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
const P8H=290,P8B=284,P8IMG={},P8IC={};
for(const n of ['idle','walk','run','ko','fist','sword','spear','idle4','walk4','run4','ko4','sword4','spear4'])P8IMG[n]=loadImg('sprites/p8-'+n+'.webp');
for(const k in P8I)P8IC[k]=loadImg(k+'.png');
// Kịch bản từng đòn 1, 2, 3: 4 nhịp [khung thân, góc vũ khí, điểm nắm, độ dài]; bỏ trống = theo ảnh gốc.
// Góc ghi đè để đòn luôn hướng đúng phía nhân vật nhìn (0 = phải, + = xuống, − = lên)
const p8A=(w,s,e)=>[w,s,s,e||s];
const P8F={
 sword:[   // ↘, ↗
  [p8A([0],[1,.5]),p8A([3],[2,.55]),[[4],[4],[5,.65],[5,.65]]],
  [p8A([0],[1,-.6]),p8A([3],[2,-.8]),[[4],[4],[5,-.55],[5,-.55]]]],
 spear:[
  [p8A([0],[1,.45,.42]),p8A([2],[3,.72,.4]),[[4],[5,.74,.42],[5,.74,.42],[4]]],
  [p8A([0],[1,-.5,.42]),p8A([3],[2]),[[4],[5,-.76,.42],[5,-.76,.42],[4]]]],
 sword4:[   // xuống, ngang, lên
  [p8A([0],[1,.95]),p8A([2],[3,2.1]),[[4],[4],[5,1.3],[5,1.3]]],
  [p8A([0],[1]),p8A([2],[3,-.35]),[[4],[4],[5,.2],[5,.2]]],
  [p8A([0],[1,-1.15]),p8A([4],[3,-1.1]),[[4],[4],[5,-1.25],[5,-1.25]]]],
 spear4:[
  [[[0],[3,1.75,.3],[3,1.2,.3],[1]],p8A([2],[3,1.35,.3]),[[3,1.45,.36,.68],[3,1.45,.22],[3,1.45,.22],[3,1.45,.36,.68]]],
  [p8A([0],[1]),p8A([2],[3,.35,.36]),[[4],[5],[5],[4]]],
  [[[0],[2,-1.45,.4],[2,-1,.4],[1]],p8A([3,.62,.4],[2,-1.25,.4]),[[2,-1.35,.52,.75],[2,-1.35,.3],[2,-1.35,.3],[2,-1.35,.52,.75]]]]};
const P8ROW={dr:0,dl:0,ur:1,ul:1,down:0,right:1,left:1,up:2};
let P8K=null;   // biểu tượng của vũ khí đang trang bị
function p8Wpn(){
 P8K=null;
 for(const id of EQUIP){const it=id&&ITEMS[id];if(!it||!it.weapon)continue;
  P8K=it.gear?'gear/'+it.gear.set+'-'+it.gear.p:'items/'+id;
  if(!P8I[P8K])P8K=it.weapon.img===spearAtkImg?'items/thanh-van-thuong':'items/thanh-van-kiem'}
}
{const _s=syncWeapon;syncWeapon=function(){_s();p8Wpn()}}p8Wpn();
function p8Pick(){   // [ảnh, hàng, khung, góc, điểm nắm, độ dài] hoặc null nếu tư thế này dùng ảnh cũ
 const dg=D8_DIAG[P.dir],row=P8ROW[P.dir],x=dg?'':'4';
 if(!dg&&!P.weapon)return null;   // 4 hướng thẳng tay không: ảnh cũ vốn đã đủ
 if(kpSprite()||P.blood>0||P.med||P.skill>0)return null;
 if(P.ko>0){const e=KO_T-P.ko;return ['ko'+x,row,e<.5?1:e<.9?2:e<2.4?3:e<2.8?2:1]}
 if(P.hurt>0)return ['ko'+x,row,0];
 if(P.dash>0)return null;
 const n=!P.weapon?'fist':(wType()==='thuong'?'spear':'sword')+x;
 if(P.atk>0){if(n==='fist')return [n,row,atkFrame()];
  const S=P8F[n][row][Math.min(2,Math.max(0,P.cs))];return [n,row,...S[Math.floor(Math.min(.999,1-P.atk/P.atkT)*S.length)]]}
 if(P.rec>0)return n==='fist'?[n,row,0]:[n,row,...P8F[n][row][2][3]];
 if(P.moving&&P.run)return ['run'+x,row,Math.floor(P.t*12)%4];
 return P.moving?['walk'+x,row,Math.floor(P.t*8)%4]:['idle'+x,row,Math.floor(P.t*3.5)%4];
}
function p8Weapon(q){
 const [n,row,f,ang,fr,len]=q,m=P8M[n]&&P8M[n][row][f];if(!m||!P8K)return;const im=P8IC[P8K],c=P8I[P8K];if(!im.naturalWidth)return;
 const sp=wType()==='thuong',two=n.startsWith('spear'),tip=two&&fr===undefined,vx=c[2]-c[0],vy=c[3]-c[1],k=(sp?two?268:228:168)*(len||1)/Math.hypot(vx,vy),g=tip?1:fr!==undefined?fr:sp?.38:.17;
 ctx.save();ctx.translate(tip?m[2]:m[0],tip?m[3]:m[1]);ctx.rotate((ang===undefined?m[4]:ang)-Math.atan2(vy,vx));ctx.scale(k,k);
 ctx.drawImage(im,-(c[0]+vx*g),-(c[1]+vy*g));ctx.restore();
}
{const _sp=sprite;sprite=function(x,y,flip,bob,sx,sy){
 const q=p8Pick(),im=q&&P8IMG[q[0]];
 if(!q||!im.naturalWidth)return _sp(x,y,!!D8_LEFT[P.dir],bob,sx,sy);
 const [n,row,f]=q,s=SH/CH,R=n.endsWith('4')?3:2,w=im.naturalWidth/(/^(fist|sword|spear)/.test(n)?6:4);
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill();
 if(D8_LEFT[P.dir])ctx.scale(-1,1);
 ctx.translate(0,bob);ctx.scale(sx*s,sy*s);
 const cell=r=>ctx.drawImage(im,f*w,r*P8H,w,P8H,-w/2,-P8B,w,P8H),wp=P.weapon&&n!=='fist';
 // quay lưng vung thương lên trước: vũ khí ở phía bên kia thân nên vẽ trước
 const back=wp&&P.dir[0]==='u'&&q[3]!==undefined&&n.startsWith('spear');
 if(back)p8Weapon(q);
 cell(row);if(wp&&!back){p8Weapon(q);cell(row+R)}
 ctx.restore();
}}
