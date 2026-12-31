// NPC Thanh Vân Trấn: 3 người đứng yên ở cửa hàng + dân đi dạo trên đường
// sheet: 3 hàng (xuống, lên, ngang hướng phải) x 4 khung, khung cao 280
const NPC_SHEET={thuthu:272,merchant:237,danlao:234,smith:262,vill1:197,vill2:208,vill3:238,duoclao:260};
const NPC_H={thuthu:282};const NPC_IMG={};for(const k in NPC_SHEET)NPC_IMG[k]=loadImg('sprites/npc-'+k+'.webp');
// toạ độ theo ảnh map (nhân TSC ra thế giới)
const NPCS=[
 {k:'merchant',n:'Thương Nhân',x:1240,y:1000,dir:'right',fps:1.1,say:'Đan dược, công pháp quý hiếm, khách quan xem thử?'},
 {k:'thuthu',n:'Lão Thủ Thư',x:1088,y:1122,dir:'down',fps:.9,say:'Tâm pháp, công pháp nhập môn, lão phu đều có.'},
 {k:'danlao',n:'Đan Lão',x:1950,y:772,dir:'down',fps:1,say:'Đan đạo cần hữu duyên, cũng cần linh thạch.'},
 {k:'duoclao',n:'Dược Lão',x:2300,y:1200,dir:'down',fps:1,say:'Dược liệu tươi, hạt giống tốt, lão đều có cả.'},
 {k:'smith',n:'Thợ Rèn',x:372,y:1016,dir:'right',fps:1.4,say:'Binh khí, giáp trụ đều có. Da và nanh yêu thú ta cũng thu.'},
 {k:'vill1',walk:1},{k:'vill2',walk:1},{k:'vill3',walk:1},
];
// điểm trên đường để dân đi lại giữa các điểm
const NPC_WP=[[1360,520],[1180,640],[1540,640],[1360,760],[1360,950],[1360,1150],[1050,1200],[1680,1200],[700,620],[420,620],[250,420],[220,180],[600,160],[1000,600],[1690,660],[1270,240],[900,1180],[560,1210],[200,1170],[2000,1200],[2300,1210],[2600,1215],[1580,820],[1150,900]];
let npcInit=0;
function initNPC(){
 npcInit=1;let i=0;
 for(let k=NPC_WP.length-1;k>=0;k--)if(npcGrid()[((NPC_WP[k][1]/4)|0)*TOWN_GW+((NPC_WP[k][0]/4)|0)])NPC_WP.splice(k,1);   // bỏ điểm rơi vào chỗ chặn
 for(const n of NPCS){n.x*=TSC||1;n.y*=TSC||1;n.t=Math.random()*4;
  if(n.walk){const w=NPC_WP[(i*7+3)%NPC_WP.length];i++;n.x=w[0]*TSC;n.y=w[1]*TSC;n.dir='down';n.path=null;n.wait=1+Math.random()*3;n.mv=0}}
}
// lưới đi của dân làng: như lưới va chạm nhưng bỏ thêm mọi ô mà mái nhà, tán cây, cổng che mất người, nên dân không còn lúc ẩn lúc hiện
let NGRID=null;
function npcGrid(){
 if(NGRID)return NGRID;if(!OCCS){if(!townImg.naturalWidth)return TGRID;buildOcc()}
 const G=Uint8Array.from(TGRID),gw=TOWN_GW,H=SH/TSC;
 for(const o of OCCS){let I;try{I=o.c.getContext('2d').getImageData(0,0,o.c.width,o.c.height)}catch(e){continue}
  const w=o.c.width,h=o.c.height,op=(x,y)=>{x=Math.round(x-o.x0);y=Math.round(y-o.y0);return x>=0&&y>=0&&x<w&&y<h&&I.data[(y*w+x)*4+3]>120};
  for(let cy=Math.max(0,o.y0/4|0);cy<Math.min(TOWN_GH,(o.y1+H)/4);cy++)for(let cx=Math.max(0,(o.x0-20)/4|0);cx<Math.min(gw,(o.x1+20)/4);cx++){const i=cy*gw+cx;if(G[i])continue;
   const px=cx*4+2,py=cy*4+2,b=o.bot[Math.max(0,Math.min(o.bot.length-1,((px-o.x0)/4)|0))];if(b<=py)continue;
   for(const dx of [-12,0,12])for(const k of [.08,.35,.6,.85])if(op(px+dx,py-H*k)){G[i]=1}}}
 return NGRID=G}
// tìm đường trên lưới va chạm (BFS 4 hướng), trả về dãy ô
let NPB=null;
function npcPath(sx,sy,tx,ty){
 const NG=npcGrid(),gw=TOWN_GW,gh=TOWN_GH,a=((sy/TSC/4)|0)*gw+((sx/TSC/4)|0),b=((ty/TSC/4)|0)*gw+((tx/TSC/4)|0);
 if(NG[a]||NG[b])return null;
 if(!NPB||NPB.n!==gw*gh)NPB={n:gw*gh,prev:new Int32Array(gw*gh),q:new Int32Array(gw*gh),seen:new Uint32Array(gw*gh),gen:0};
 const S=NPB,prv=S.prev,q=S.q,seen=S.seen,g=++S.gen;let h=0,e=0;q[e++]=a;prv[a]=a;seen[a]=g;
 while(h<e){const c=q[h++];if(c===b)break;const x=c%gw;
  if(x+1<gw&&seen[c+1]!==g&&!NG[c+1]){seen[c+1]=g;prv[c+1]=c;q[e++]=c+1}
  if(x>0&&seen[c-1]!==g&&!NG[c-1]){seen[c-1]=g;prv[c-1]=c;q[e++]=c-1}
  if(c+gw<gw*gh&&seen[c+gw]!==g&&!NG[c+gw]){seen[c+gw]=g;prv[c+gw]=c;q[e++]=c+gw}
  if(c-gw>=0&&seen[c-gw]!==g&&!NG[c-gw]){seen[c-gw]=g;prv[c-gw]=c;q[e++]=c-gw}}
 if(seen[b]!==g)return null;
 const p=[];for(let c=b;c!==a;c=prv[c])p.push(c);p.reverse();
 return p.map(c=>[((c%gw)*4+2)*TSC,(((c/gw)|0)*4+2)*TSC]);
}
function npcLos(ax,ay,bx,by){const NG=npcGrid(),n=Math.ceil(Math.hypot(bx-ax,by-ay)/4);
 for(let i=1;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;if(NG[((y/TSC/4)|0)*TOWN_GW+((x/TSC/4)|0)]||!walkTown(x+6,y)||!walkTown(x-6,y)||!walkTown(x,y-4)||!walkTown(x,y+4))return false}return true}
// chặn người chơi đi xuyên NPC đứng yên
function npcBlock(x,y){if(!npcInit)return false;for(const n of NPCS)if(!n.walk&&!npcAn(n)&&((x-n.x)/30)**2+((y-n.y)/13)**2<1)return true;return false}
function updateNPC(dt){
 if(scene!=='town'||!townImg.naturalWidth)return;if(!npcInit)initNPC();
 for(const n of NPCS){n.t+=dt;
  if(!n.walk){n.near=npcAn(n)?1e9:Math.hypot(P.x-n.x,P.y-n.y);continue}
  if(n.wait>0){n.wait-=dt;n.mv=0;if(n.wait<=0){const w=NPC_WP[(Math.random()*NPC_WP.length)|0];n.path=npcPath(n.x,n.y,w[0]*TSC,w[1]*TSC);n.pi=0;if(!n.path)n.wait=1}continue}
  if(!n.path||n.pi>=n.path.length){n.path=null;n.wait=1.5+Math.random()*4;n.dir='down';continue}
  // nhìn xa nhất thấy thẳng trên đường đi cho dáng đi tự nhiên
  let j=Math.min(n.path.length-1,n.pi+24);while(j>n.pi&&!npcLos(n.x,n.y,n.path[j][0],n.path[j][1]))j--;
  const [tx,ty]=n.path[j],dx=tx-n.x,dy=ty-n.y,d=Math.hypot(dx,dy);
  if(Math.hypot(P.x-n.x-dx/(d||1)*30,P.y-n.y-dy/(d||1)*14)<34){n.mv=0;continue}   // người chơi chắn đường: đứng chờ
  const sp=58*dt;
  if(d<=sp){n.x=tx;n.y=ty;n.pi=j+1}else{n.x+=dx/d*sp;n.y+=dy/d*sp;
   for(let q=n.pi;q<=j;q++)if(Math.hypot(n.path[q][0]-n.x,n.path[q][1]-n.y)<8)n.pi=q+1}
  n.mv=1;n.dir=Math.abs(dx)>Math.abs(dy)*1.2?(dx>0?'right':'left'):(dy>0?'down':'up');
 }
}
// Nhân vật đi theo cốt truyện: ai chưa được nhắc tới trong truyện thì chưa có mặt ở trấn. Nhân vật cũ và nhân vật đã bấm Bỏ qua thì thấy đủ.
const npcAn=n=>!n.walk&&!!P.ctr&&(n.k==='smith'?P.nd<23:n.k==='duoclao'?P.nd<29:n.k!=='thuthu');
function npcVisible(){
 if(scene!=='town'||!npcInit)return [];
 return NPCS.filter(n=>!npcAn(n)&&n.x>VIEW.x0-120&&n.x<VIEW.x1+120&&n.y>VIEW.y0-20&&n.y<VIEW.y1+160);
}
function drawNPC(n){
 const img=NPC_IMG[n.k];if(!img.complete)return;
 const cw=NPC_SHEET[n.k],row=n.dir==='down'?0:n.dir==='up'?1:2,f=Math.floor(n.t*(n.mv?7:n.fps||1.5))%4;
 const ch=NPC_H[n.k]||280,dh=SH*ch/280,dw=SH*cw/280,flip=n.dir==='left';
 ctx.save();ctx.translate(n.x,n.y);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,-2,26,7,0,0,7);ctx.fill();
 if(flip)ctx.scale(-1,1);
 ctx.drawImage(img,f*cw,row*ch,cw,ch,-dw/2,-dh,dw,dh);
 ctx.restore();
}
// tên + lời thoại khi lại gần NPC đứng yên
function drawNPCTags(){
 if(scene!=='town'||!npcInit)return;
 ctx.textAlign='center';
 for(const n of NPCS){if(n.walk||n.near>360)continue;
  const a=Math.min(1,(360-n.near)/120);ctx.globalAlpha=a;
  ctx.font='bold 17px system-ui';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.fillStyle='#ffe2a0';
  ctx.strokeText(n.n,n.x,n.y-SH-10);ctx.fillText(n.n,n.x,n.y-SH-10);
  if(n.near<150){ctx.font='15px system-ui';const w=ctx.measureText(n.say).width+24,y=n.y-SH-58;
   ctx.globalAlpha=Math.min(1,(150-n.near)/50);ctx.fillStyle='rgba(255,250,236,.95)';ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2;
   ctx.beginPath();ctx.roundRect?ctx.roundRect(n.x-w/2,y-17,w,32,10):ctx.rect(n.x-w/2,y-17,w,32);ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.moveTo(n.x-7,y+15);ctx.lineTo(n.x,y+24);ctx.lineTo(n.x+7,y+15);ctx.fill();
   ctx.fillStyle='#3a2a18';ctx.fillText(n.say,n.x,y+5)}
 }
 ctx.globalAlpha=1;
}
