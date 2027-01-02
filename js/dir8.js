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
for(const n of ['idle','walk','run','ko','fist','sword','spear','idle4','walk4','run4','ko4','sword4','spear4','vo5','th5','vrun','vrun4','ngoi5','ghe'])P8IMG[n]=loadImg('sprites/p8-'+n+'.webp');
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
 for(const id of [EQUIP[2]]){const it=id&&ITEMS[id];if(!it||!it.weapon)continue;
  P8K=it.gear?'gear/'+it.gear.set+'-'+it.gear.p:'items/'+id;
  if(!P8I[P8K])P8K=it.weapon.img===spearAtkImg?'items/thanh-van-thuong':'items/thanh-van-kiem'}
}
{const _s=syncWeapon;syncWeapon=function(){_s();p8Wpn()}}p8Wpn();
// ===== thu kiếm / chống thương lúc bình thường =====
// Đánh thì rút vũ khí, ngừng đánh WD_T giây thì tra kiếm vào vỏ (thương thì chống dựng bên người).
const WD_T=4.5,P8C5={down:0,dr:1,dl:1,right:2,left:2,ur:3,ul:3,up:4};P.wdEnd=0;
const wpnOut=()=>P.t<P.wdEnd;
{const _a=startAtk;startAtk=function(s){P.wdEnd=P.t+WD_T;return _a(s)}}
const voKey=()=>{const k=P8K==='items/thanh-van-kiem'?'gear/vo-thanh-van':'gear/vo-'+(P8K||'').replace(/^gear\/|-kiem$/g,'');return P8I[k]?k:'gear/vo-thanh-van'};
// vẽ một cây vũ khí theo hai điểm: đuôi cán và mũi
function p8Line(key,x,y,ang,len,atTip,mir){
 const im=P8IC[key],c=P8I[key];if(!im||!im.naturalWidth)return;const vx=c[2]-c[0],vy=c[3]-c[1],k=len/Math.hypot(vx,vy),b=atTip?2:0;
 ctx.save();ctx.translate(x,y);ctx.rotate(ang);if(mir)ctx.scale(1,-1);ctx.rotate(-Math.atan2(vy,vx));ctx.scale(k,k);ctx.drawImage(im,-c[b],-c[b+1]);ctx.restore()}
function voSword(m,hid){const L=Math.hypot(m[2]-m[0],m[3]-m[1]),a=Math.atan2(m[3]-m[1],m[2]-m[0]);   // hid: chuôi khuất sau thân, chỉ biết mũi vỏ
 if(hid)p8Line(voKey(),m[2],m[3],a,176,1);else p8Line(voKey(),m[0],m[1],a,Math.min(205,Math.max(168,L)))}
// tư thế đứng và đi: dựng từ một hình mỗi hướng, thở và bước chân bằng code
const WALK5=[[9,0,-7,-6,3],[2,0,0,-9,0],[-7,-6,9,0,-3],[0,-9,2,0,0]],WALK5V=[[0,1,0,-8,2],[0,0,0,-3,0],[0,-8,0,1,-2],[0,-3,0,0,0]];
function p8Stand(n,im){
 const c=P8C5[P.dir],w=im.naturalWidth/5,mv=P.moving,m=P8M[n][0][c],HEM=P8B-17,CUT=P8B-62,xm=w/2+P8X[n][c],f=Math.floor(P.t*(mv?8:3.5))%4,dy=mv?0:[0,1.5,3,1.5][f];
 const blit=(r,x,y,ww,h,dx,ddy)=>ctx.drawImage(im,c*w+x,r*P8H+y,ww,h,x-w/2+dx,y-P8B+ddy,ww,h);
 if(mv){const k=(c===0||c===4?WALK5V:WALK5)[f];
  blit(0,0,HEM,xm,P8H-HEM,k[0],k[1]);blit(0,xm,HEM,w-xm,P8H-HEM,k[2],k[3]);
  const h=(HEM-CUT)/3;for(let i=0;i<3;i++)blit(0,0,CUT+i*h,w,h+(i<2?.5:0),Math.round(k[4]*(i+1)/3),0)}
 else blit(0,0,CUT,w,P8H-CUT,0,0);
 blit(0,0,0,w,CUT+(mv?0:1),0,dy);
 ctx.save();ctx.translate(0,dy);
 if(n==='vo5')voSword(m,c>2);else p8Line(P8K,m[0]+(c===2?8:0),mv?-7:-dy,-Math.PI/2,325,0,c<2);
 ctx.drawImage(im,c*w,P8H,w,P8H,-w/2,-P8B,w,P8H);ctx.restore()}
function p8Pick(){   // [ảnh, hàng, khung, góc, điểm nắm, độ dài] hoặc null nếu tư thế này dùng ảnh cũ
 const dg=D8_DIAG[P.dir],row=P8ROW[P.dir],x=dg?'':'4';
 if(P.dash>0&&!(P.ko>0||P.hurt>0)){const e=DASH_T-P.dash,k=P.weapon&&P8K&&wType()!=='thuong'&&!wpnOut();return [(k?'vrun':'run')+x,row,e<.08||e>=.34?1:e<.2?0:2]}
 if(!P.weapon){const K=kpSprite();if(K&&K.p8)return ['idle'+x,row,0]}
 if(!dg&&!P.weapon)return null;   // 4 hướng thẳng tay không: ảnh cũ vốn đã đủ
 const K=kpSprite();if(K&&P.weapon)P.wdEnd=P.t+3;
 if(K&&K.p8){const n=P.weapon.img===spearAtkImg?'spear':'sword',S=P8F[n+x][row][K.p8[0]];return [n+x,row,...S[Math.floor(K.p8[1]*S.length/4)]]}
 if(K||P.blood>0||P.med||P.skill>0)return null;
 if(P.ko>0){const e=KO_T-P.ko;return ['ko'+x,row,e<.5?1:e<.9?2:e<2.4?3:e<2.8?2:1]}
 if(P.hurt>0)return ['ko'+x,row,0];
 const n=!P.weapon?'fist':(wType()==='thuong'?'spear':'sword')+x;
 if(P.atk>0){if(n==='fist')return [n,row,atkFrame()];
  const S=P8F[n][row][Math.min(2,Math.max(0,P.cs))];return [n,row,...S[Math.floor(Math.min(.999,1-P.atk/P.atkT)*S.length)]]}
 if(P.rec>0)return n==='fist'?[n,row,0]:[n,row,...P8F[n][row][2][3]];
 if(P.weapon&&!wpnOut()&&P8K){const kiem=wType()!=='thuong';
  if(P.moving&&P.run){if(kiem)return ['vrun'+x,row,Math.floor(P.t*12)%4]}else return [kiem?'vo5':'th5',0,0]}
 if(P.moving&&P.run)return ['run'+x,row,Math.floor(P.t*12)%4];
 return P.moving?['walk'+x,row,Math.floor(P.t*8)%4]:['idle'+x,row,Math.floor(P.t*3.5)%4];
}
function p8Weapon(q){
 const [n,row,f,ang,fr,len]=q,m=P8M[n]&&P8M[n][row][f];if(!m||!P8K)return;const im=P8IC[P8K],c=P8I[P8K];if(!im.naturalWidth)return;
 const sp=wType()==='thuong',two=n.startsWith('spear'),tip=two&&fr===undefined,vx=c[2]-c[0],vy=c[3]-c[1],k=(sp?two?268:228:168)*(len||1)/Math.hypot(vx,vy),g=tip?1:fr!==undefined?fr:sp?.38:.17;
 ctx.save();ctx.translate(tip?m[2]:m[0],tip?m[3]:m[1]);ctx.rotate((ang===undefined?m[4]:ang)-Math.atan2(vy,vx));ctx.scale(k,k);
 ctx.drawImage(im,-(c[0]+vx*g),-(c[1]+vy*g));ctx.restore();
}
// vũ khí khi hai tay bận (niệm phù, quăng phù, tưới cây): kiếm giắt hông, thương cắm bên cạnh
function p8Hip(x,y,bob){
 if(!P.weapon||!P8K||!(P.phc||P.phg||P.ks&&(P.ks.k==='f-water'||P.ks.k==='f-an0'||P.ks.k==='f-an1')))return;const S=kpSprite();if(!S||P.phg&&!P.phc&&S[0]!==PX_IMG.niem)return;
 const H=P8HIP[S[0]===PX_IMG.niem?'niem':S[0]===PX_IMG.quang?'quang':'cast'],d=cardDir(P.dir),m=H[d==='down'?0:d==='up'?1:2][P.ks&&P.ks.k==='f-an0'?0:S[3]],s=SH/CH;
 ctx.save();ctx.translate(x,y);if(D8_LEFT[P.dir])ctx.scale(-1,1);ctx.scale(s,s);
 if(wType()==='thuong')p8Line(P8K,d==='up'?96:-96,-3,-Math.PI/2,325,0,d!=='up');
 else if(m){const a=Math.atan2(m[3]-m[1],m[2]-m[0]);ctx.translate(0,bob/s);p8Line(voKey(),m[2],m[3],a,Math.min(205,Math.max(172,Math.hypot(m[2]-m[0],m[3]-m[1]))),1)}
 ctx.restore()}
// công pháp kiếm/thương: thân → vũ khí đang trang bị → tay nắm
function p8KP(x,y,bob,sx,sy){
 const S=kpSprite();if(!S||S.p8)return false;let k='';for(const n in P8KP)if(S[0]===KP_IMG[n]){k=n;break}
 if(!k||!S[0].naturalWidth)return false;
 const [im,cw,h,f]=S,d=cardDir(P.dir),r=d==='down'?0:d==='up'?1:2,m=P8KP[k][r][f],s=SH/CH;
 ctx.save();ctx.translate(x,y);if(!DSH.gh){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill()}
 if(D8_LEFT[P.dir])ctx.scale(-1,1);ctx.translate(0,bob);ctx.scale(sx*s,sy*s);
 const cell=q=>ctx.drawImage(im,f*cw,q*h,cw,h,-cw/2,-h,cw,h);
 // quay lưng cầm thương trước bụng: thương ở phía bên kia thân nên vẽ trước
 const bk=r===1&&(k==='hoanhtao'||k==='xungtran'||k==='rutkiem'&&f!==2||k==='camthuong'&&f<3);if(!bk)cell(r);
 if(m&&P.weapon&&P8K){
  if(k==='rutkiem'&&f!==2)voSword(m);
  else if(wType()==='thuong')p8Line(P8K,m[0],m[1],m[4],Math.min(325,Math.max(290,m[5])));
  else if(m[5]<115)p8Line(P8K,m[2],m[3],m[4],158,1);   // chuôi khuất sau tay/thân: neo theo mũi
  else p8Line(P8K,m[0],m[1],m[4],Math.min(172,Math.max(158,m[5])))}
 cell(bk?r:r+3);ctx.restore();return true}
// ngồi thiền 5 góc nhìn: kiếm trong vỏ đặt trên đùi, thương cắm bên cạnh
function p8Med(x,y,bob,sx,sy){
 const im=P8IMG.ngoi5;if(!P.med||!im.naturalWidth||kpSprite()||P.blood>0||P.ko>0||P.hurt>0)return false;
 const c=P8C5[P.dir],w=im.naturalWidth/5,s=SH/CH,wp=P.weapon&&P8K,sp=wp&&wType()==='thuong',m=P8MED[c],br=1+.009*Math.sin(P.t*1.7);
 ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-3,c===2?38:43,9,0,0,7);ctx.fill();
 if(D8_LEFT[P.dir])ctx.scale(-1,1);ctx.translate(0,bob);ctx.scale(sx*s,sy*s);
 if(sp)p8Line(P8K,c>2?112:-112,-6,-Math.PI/2,325,0,c<3);
 ctx.scale(1,br);
 const cell=r=>ctx.drawImage(im,c*w,r*P8H,w,P8H,-w/2,-P8B,w,P8H);
 if(wp&&!sp){if(c>2){voSword(m);cell(0)}else{cell(1);
   if(c===2){ctx.save();ctx.translate(34,-28);ctx.rotate(-1.9);ctx.scale(.36,1);p8Line(voKey(),0,0,0,190);ctx.restore()}else voSword(m);cell(2)}}
 else cell(0);
 ctx.restore();return true}
// ===== Phóng: dáng chạy đổ người về trước, bóng mờ phía sau, vệt gió =====
let DSH={tr:[],on:0,gh:0};
function dashTrail(){if(P.dash>0){if(!DSH.on||P.dash>DSH.last){DSH.tr.length=0;DSH.on=1;DSH.x0=P.x;DSH.y0=P.y;DSH.sd=Array.from({length:9},()=>[Math.random(),Math.random(),Math.random()])}
  DSH.last=P.dash;DSH.tr.push([P.x,P.y,P.t]);if(DSH.tr.length>40)DSH.tr.shift()}else DSH.on=0}
function dashWind(x,y){const e=DASH_T-P.dash,k=e<.06?0:Math.min(1,(e-.06)/.12)*Math.min(1,P.dash/.12);if(k<=0||!DSH.sd)return;const u=[Math.cos(P.da),Math.sin(P.da)];
 ctx.save();ctx.translate(x,y-58);ctx.rotate(Math.atan2(u[1],u[0]));ctx.lineCap='round';
 for(const [a,b,c] of DSH.sd){const o=(a-.5)*(104-30*Math.abs(u[1])),l=(40+b*75)*k,s=-26-c*46;const g=ctx.createLinearGradient(s,0,s-l,0);g.addColorStop(0,'rgba(236,255,250,'+.75*k+')');g.addColorStop(1,'rgba(190,240,228,0)');
  ctx.strokeStyle=g;ctx.lineWidth=1.4+c*2;ctx.beginPath();ctx.moveTo(s,o);ctx.quadraticCurveTo(s-l*.5,o+(b-.5)*10,s-l,o*(1+.12*b));ctx.stroke()}
 ctx.restore()}
function dashGhost(bob,sx,sy){const n=DSH.tr.length,A=ctx.globalAlpha;if(n<3)return;DSH.gh=1;const L=[[50,.2],[27,.36]];
 for(const [d,a] of L){let i=n-1;while(i>0&&Math.hypot(DSH.tr[i][0]-P.x,DSH.tr[i][1]-P.y)<d)i--;if(Math.hypot(DSH.tr[i][0]-P.x,DSH.tr[i][1]-P.y)<d*.8)continue;ctx.globalAlpha=A*a;sprite(DSH.tr[i][0],DSH.tr[i][1],false,bob,sx,sy)}
 ctx.globalAlpha=A;DSH.gh=0}
{const _sp=sprite;sprite=function(x,y,flip,bob,sx,sy){
 if(!DSH.gh){dashTrail();if(P.dash>0){dashGhost(bob,sx,sy);dashWind(x,y)}}
 const q=p8Pick(),im=q&&P8IMG[q[0]];
 if(!q&&(p8KP(x,y,bob,sx,sy)||p8Med(x,y,bob,sx,sy)))return;
 if(!q||!im.naturalWidth){p8Hip(x,y,bob);return _sp(x,y,!!D8_LEFT[P.dir],bob,sx,sy)}
 const [n,row,f]=q,s=SH/CH,R=n.endsWith('4')?3:2,w=im.naturalWidth/(/^(fist|sword|spear)/.test(n)?6:4);
 ctx.save();ctx.translate(x,y);
 if(!DSH.gh){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill()}
 if(D8_LEFT[P.dir])ctx.scale(-1,1);
 ctx.translate(0,bob);
 if(P.dash>0){const e=DASH_T-P.dash,k=e<.08?-.35*e/.08:Math.min(1,(e-.08)/.06)*Math.min(1,P.dash/.1),ud=P.dir==='up'||P.dir==='down';   // lấy đà hơi ngả sau rồi lao tới
  if(ud)ctx.scale(1+.04*k,1-.07*k);else{ctx.translate(0,-40);ctx.rotate((P8ROW[P.dir]===1&&D8_DIAG[P.dir]?.14:.2)*k);ctx.translate(0,40)}}
 ctx.scale(sx*s,sy*s);
 if(n==='vo5'||n==='th5'){p8Stand(n,im);ctx.restore();return}
 const cell=r=>ctx.drawImage(im,f*w,r*P8H,w,P8H,-w/2,-P8B,w,P8H),wp=P.weapon&&n!=='fist';
 // quay lưng vung thương lên trước: vũ khí ở phía bên kia thân nên vẽ trước
 const back=wp&&P.dir[0]==='u'&&q[3]!==undefined&&n.startsWith('spear');
 if(back)p8Weapon(q);
 cell(row);if(wp&&!back){if(n.startsWith('vrun'))voSword(P8M[n][row][f],row===R-1);else p8Weapon(q);cell(row+R)}
 ctx.restore();
}}
