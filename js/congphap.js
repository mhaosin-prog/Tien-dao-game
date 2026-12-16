// Công pháp Hoàng Giai Hạ Phẩm: 3 Quyền · 3 Kiếm · 3 Thương. Mua ở Lão Thủ Thư, lĩnh ngộ trong Nhẫn Trữ Vật,
// trang bị vào 5 ô dưới Tâm Pháp (tab Công Pháp) → hiện thành nút chiêu quanh nút Đánh. Chiêu phải hợp vũ khí đang cầm.
const KP_IMG={cast:loadImg('sprites/kp-cast.webp'),phaphong:loadImg('sprites/kp-phaphong.webp'),luuvan:loadImg('sprites/kp-luuvan.webp'),
 hoanhtao:loadImg('sprites/kp-hoanhtao.webp'),phithuong:loadImg('sprites/kp-phithuong.webp'),khaison:loadImg('sprites/kp-khaison.webp'),manhho:loadImg('sprites/kp-manhho.webp')};
const KP_DIM={cast:[301,292],phaphong:[346,305],luuvan:[348,280],hoanhtao:[431,304],phithuong:[369,301],khaison:[281,302],manhho:[291,302]};
const KP_FX={quyen:loadImg('fx/kpquyen.webp'),kiem:loadImg('fx/kpkiem.webp'),thuong:loadImg('fx/kpthuong.webp')};
const KP_ICON='assets/ui/kp-icons.webp';
const WT_N={quyen:'Quyền (tay không)',kiem:'Kiếm',thuong:'Thương'},WT_EM={quyen:'👊',kiem:'🗡️',thuong:'🔱'};
const KP_DEF=[
 {k:'thiet-quyen',n:'Thiết Quyền Công',w:['Thiết','Quyền','Công'],wt:'quyen',ic:0,ink:'#7a3a08',mp:12,cd:5,T:.75,
  eff:'Liên hoàn 3 quyền ×90% Tấn Công',desc:'Quyền pháp nhập môn, tôi luyện nắm đấm cứng như sắt, ra quyền liên tiếp không ngừng.'},
 {k:'khai-son',n:'Khai Sơn Chưởng',w:['Khai','Sơn','Chưởng'],wt:'quyen',ic:1,ink:'#7a5208',mp:16,cd:7,T:.8,
  eff:'Chưởng lực bay thẳng, xuyên địch ×220%, hất văng xa',desc:'Dồn khí vào lòng bàn tay, một chưởng đẩy ra như muốn xẻ núi.'},
 {k:'manh-ho',n:'Mãnh Hổ Quyền',w:['Mãnh','Hổ','Quyền'],wt:'quyen',ic:2,ink:'#7a1e08',mp:18,cd:8,T:.85,
  eff:'Lao tới như hổ vồ ×180%, gây choáng 0,8 giây',desc:'Mô phỏng thế hổ vồ mồi, thân lao tới, quyền như vuốt hổ xé gió.'},
 {k:'co-so-kiem',n:'Cơ Sở Kiếm Pháp',w:['Cơ','Sở','Kiếm','Pháp'],wt:'kiem',ic:3,ink:'#0e4a5a',mp:12,cd:5,T:.8,
  eff:'3 nhát chém hình nguyệt ×100% Tấn Công',desc:'Kiếm pháp căn bản của người tu kiếm: chém, bổ, hất, chiêu nào cũng vững.'},
 {k:'pha-phong',n:'Phá Phong Kiếm',w:['Phá','Phong','Kiếm'],wt:'kiem',ic:4,ink:'#0e3e6a',mp:16,cd:7,T:.7,
  eff:'Đột thứ xuyên qua địch ×200%, lướt tới 200',desc:'Kiếm nhanh như gió, người theo kiếm mà đi, một đường đâm xuyên qua tất cả.'},
 {k:'luu-van',n:'Lưu Vân Kiếm Pháp',w:['Lưu','Vân','Kiếm','Pháp'],wt:'kiem',ic:5,ink:'#2a4a6a',mp:20,cd:9,T:.9,
  eff:'Xoay kiếm như mây cuộn, 2 đợt ×110% xung quanh',desc:'Kiếm thế như mây trôi nước chảy, xoay thân một vòng, kiếm khí bao phủ bốn phía.'},
 {k:'thiet-thuong',n:'Thiết Thương Pháp',w:['Thiết','Thương','Pháp'],wt:'thuong',ic:6,ink:'#6a0e0e',mp:12,cd:5,T:.8,
  eff:'3 mũi đâm thẳng ×100%, tầm xa',desc:'Thương pháp nhập môn, mũi thương như rồng, đâm liên tiếp ba lần.'},
 {k:'hoanh-tao',n:'Hoành Tảo Thiên Quân',w:['Hoành','Tảo','Thiên','Quân'],wt:'thuong',ic:7,ink:'#5a0e22',mp:18,cd:8,T:.8,
  eff:'Quét ngang nửa vòng ×180%, hất lùi mạnh',desc:'Một thương quét ngang, thế như nghìn quân càn lướt, đẩy lùi mọi kẻ địch phía trước.'},
 {k:'phi-thuong',n:'Phi Thương Thuật',w:['Phi','Thương','Thuật'],wt:'thuong',ic:8,ink:'#7a1414',mp:18,cd:9,T:.75,
  eff:'Ném thương bay xa 450 rồi quay về, mỗi lượt ×140%',desc:'Lấy khí dẫn thương, phóng đi như sao băng rồi gọi về tay.'},
];
const KPS=[],KPD={};
for(const d of KP_DEF){
 const it={id:'kp-'+d.k,k:d.k,def:d,name:d.n,price:150,cat:'cong',type:'Công Pháp · '+WT_N[d.wt],grp:'Công Pháp · '+WT_N[d.wt],grade:'Hoàng Giai Hạ Phẩm',
  icon:'assets/items/book-hoang.webp',main:['Hiệu quả',d.eff],sub:[['Vũ khí',WT_N[d.wt]],['Linh Khí / Hồi chiêu',d.mp+' / '+d.cd+' giây'],['Giá','💎 150']],sec2:'✦ Thông tin',
  desc:d.desc+' Trang bị ở tab Công Pháp để dùng.',use:1,learn:1,kp:1,useTxt:'📖 Lĩnh Ngộ'};
 ITEMS[it.id]=it;KPS.push(it);KPD[d.k]=d;
}
// bìa sách: 3 hoặc 4 chữ trên nhãn giấy, biểu tượng vũ khí trong ô tròn
function makeKBook(d){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(bookImg,0,0,256,256);
 const n=d.w.length,sp=n>3?21:26,fs=n>3?19:22;
 g.save();g.translate(152,82);g.rotate(-.26);g.textAlign='center';g.textBaseline='middle';g.fillStyle=d.ink;
 g.font='bold '+fs+'px "Noto Serif","Times New Roman",serif';d.w.forEach((w,i)=>g.fillText(w,0,(i-(n-1)/2)*sp));g.restore();
 g.save();g.translate(208,155);g.font='22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(WT_EM[d.wt],0,1);g.restore();
 return c;
}
function kpBooks(){for(const it of KPS){const c=makeKBook(it.def);it._img=c;try{it.icon=c.toDataURL('image/png')}catch(_){}}if(typeof charPanel!=='undefined')charPanel.refresh()}
if(bookImg.complete&&bookImg.naturalWidth)kpBooks();else bookImg.addEventListener('load',kpBooks);
// ===== trạng thái =====
P.kp={learned:{},eq:[null,null,null,null,null]};P.ks=null;
const KCD={};const KPR=[];   // hồi chiêu; hiệu ứng / đạn đang bay
const wType=()=>!P.weapon?'quyen':P.weapon.img===spearAtkImg?'thuong':'kiem';
function learnKP(id){
 if(!P.root||P.lv<1){toast('Cần đạt Luyện Khí Tầng 1 mới lĩnh ngộ được công pháp');return false}
 if(id in P.kp.learned){toast('Đã lĩnh ngộ '+ITEMS[id].name);return false}
 P.kp.learned[id]=1;const e=P.kp.eq.indexOf(null);if(e>=0)P.kp.eq[e]=id;
 SFX.play('ascend');spark(P.x,P.y-60,'#ffe08a',14,90,.9,40);toast('Lĩnh ngộ '+ITEMS[id].name+(e>=0?' · đã trang bị ô '+(e+1):' · vào tab Công Pháp để trang bị'));
 kpButtons();return true;
}
function kpEquip(id,slot){
 const i=P.kp.eq.indexOf(id);if(i>=0)P.kp.eq[i]=null;
 if(slot!=null){if(slot<0)slot=P.kp.eq.indexOf(null);if(slot<0){toast('5 ô công pháp đã đầy, gỡ bớt một bộ');return}P.kp.eq[slot]=id}
 kpButtons();
}
// ===== nút chiêu quanh nút Đánh =====
const KB=[];for(let i=0;i<5;i++){const b=document.getElementById('ks'+i);KB.push(b);
 b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();b.classList.add('tap');setTimeout(()=>b.classList.remove('tap'),120);kpCast(i)})}
function kpButtons(){
 KB.forEach((b,i)=>{const id=P.kp.eq[i],d=id&&ITEMS[id].def;b.hidden=!d;if(!d)return;
  b.style.setProperty('--ix',d.ic);b.dataset.wt=d.wt;b.title=d.n});
}
kpButtons();
function updateKPBtns(){
 const wt=wType();
 KB.forEach((b,i)=>{const id=P.kp.eq[i];if(!id)return;const d=ITEMS[id].def,cd=KCD[d.k]||0;
  setVar(b,'--cd',(cd/d.cd).toFixed(3));setCls(b,'dis',d.wt!==wt||(cd<=0&&P.mp<d.mp));setCls(b,'wt',d.wt!==wt)});
}
// ===== tung chiêu =====
function kpAim(rg){
 let tg=null;
 if(scene==='wild'){
  if(TGT.lock&&TGT.b&&TGT.b.st!=='dead'&&Math.hypot(TGT.b.x-P.x,TGT.b.y-P.y)<rg*1.3)tg=TGT.b;
  else tg=nearBoar(P.x,P.y,rg);
 }
 let a;if(tg)a=Math.atan2(tg.y-P.y,tg.x-P.x);
 else if(joy.x||joy.y||held.right-held.left||held.down-held.up)a=Math.atan2(joy.y+held.down-held.up,joy.x+held.right-held.left);
 else a=DIRANG[P.dir];
 return {a,tg};
}
function kpCast(i){
 const id=P.kp.eq[i];if(!id||!started)return;const d=ITEMS[id].def;
 if(paused||P.lock||P.ko>0||P.hurt>0||P.ks||P.dash>0||FD.to)return;
 const wt=wType();if(d.wt!==wt){toast(d.n+' cần '+WT_N[d.wt]+(d.wt==='quyen'?' · tháo vũ khí ra':' · trang bị '+WT_N[d.wt]));return}
 if((KCD[d.k]||0)>0){toast(d.n+' đang hồi, chờ '+Math.ceil(KCD[d.k])+' giây');return}
 if(ST.mp<=0){toast('Chưa có Linh Khí để vận công pháp');return}
 if(P.mp<d.mp){toast('Linh Khí không đủ (cần '+d.mp+')');return}
 P.mp-=d.mp;KCD[d.k]=ADM&&ADM.cd?0:d.cd;setMed(0);
 P.atk=0;P.cq=0;P.cwin=0;P.rec=0;P.atkHeld=0;
 const am=kpAim(d.k==='phi-thuong'?450:d.k==='khai-son'?400:d.k==='pha-phong'?260:220);
 P.dir=angDir(am.a);P.ks={k:d.k,t:0,T:d.T,a:am.a,tg:am.tg,ev:0,hit:new Set(),sx:P.x,sy:P.y};
 floats.push({x:P.x,y:P.y-160,t:1,s:d.n,c:'#ffe08a'});SFX.play('perfect');
}
// sát thương công pháp: Tấn Công × hệ số, trừ Phòng Thủ (vẫn tính luyện Tấn Công và hiệu ứng thuộc tính đang bật)
function kHit(b,mul,o={}){
 if(!b||b.st==='dead')return;const pb=B;B=b;
 const crit=Math.random()*100<ST.crT;let dm=ST.atkT*mul*tpDmgMul()*(crit?ST.cd/100:1);dm=Math.max(1,Math.round(dm*defMul(ST.atkT,b.def||0)));
 hitBoar(dm,{raw:1,kb:o.kb||18,stun:o.stun&&!b.boss?o.stun:0,crit,heavy:o.heavy});B=pb;
}
const inCone=(b,x,y,a,r,half)=>{const dx=b.x-x,dy=b.y-y,dd=Math.hypot(dx,dy);if(dd>r+boarR(b))return false;let df=Math.atan2(dy,dx)-a;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;return Math.abs(df)<half||dd<boarR(b)+20};
const inLane=(b,x,y,ux,uy,len,w)=>{const rx=b.x-x,ry=b.y-y,al=rx*ux+ry*uy,sd=Math.abs(rx*uy-ry*ux);return al>-20&&al<len+boarR(b)&&sd<w/2+boarR(b)};
function each(f){if(scene==='wild')for(const b of BOARS)if(b.st!=='dead')f(b)}
function dumHit(x,y,r,mul){if(scene==='home'&&Math.hypot(DUM.x-x,(DUM.y-y)*1.4)<r+30){DUM.wb=.45;floats.push({x:DUM.x,y:DUM.y-DUM.h-10,t:.8,s:'-'+Math.round(ST.atkT*mul)});SFX.play('hit')}}
const fxK=(sh,row,f0,f1,x,y,s,dur,rot,o={})=>KPR.push(Object.assign({k:'fx',sh,row,f0,f1,x,y,s,dur,rot,t:0},o));
function kpEvent(K,d){   // thời điểm ra đòn của từng chiêu
 const a=K.a,ux=Math.cos(a),uy=Math.sin(a),cx=P.x,cy=P.y;
 switch(K.k){
  case 'thiet-quyen':{const px=cx+ux*60,py=cy+uy*60;each(b=>{if(inCone(b,cx,cy,a,95,.9))kHit(b,.9,{kb:14})});dumHit(px,py,60,.9);
   fxK('quyen',0,0,3,px+ux*20,py-55,120,.3,a);dust(px,py,2,ux*60,0,30);break}
  case 'khai-son':KPR.push({k:'palm',x:cx+ux*40,y:cy+uy*40,ux,uy,a,d:0,hit:new Set(),t:0});shake(2,.15);break;
  case 'manh-ho':{const px=cx+ux*50,py=cy+uy*50;each(b=>{if(inCone(b,cx,cy,a,110,1))kHit(b,1.8,{kb:40,stun:.8,heavy:1})});dumHit(px,py,70,1.8);
   fxK('quyen',2,2,3,px+ux*20,py-55,170,.4,a);shake(3,.18);break}
  case 'co-so-kiem':{const px=cx+ux*55,py=cy+uy*55;each(b=>{if(inCone(b,cx,cy,a,115,1.15))kHit(b,1,{kb:14})});dumHit(px,py,70,1);
   fxK('kiem',0,K.ev===2?2:K.ev,K.ev===2?3:K.ev,px,py-55,K.ev===2?170:140,.28,a,{flip:K.ev===1});break}
  case 'pha-phong':break;   // sát thương tính trong lúc lướt
  case 'luu-van':{each(b=>{if(Math.hypot(b.x-cx,(b.y-cy)*1.25)<150+boarR(b))kHit(b,1.1,{kb:30})});dumHit(cx,cy,150,1.1);
   if(K.ev===0)fxK('kiem',2,0,3,cx,cy-40,320,.75,0);break}
  case 'thiet-thuong':{const px=cx+ux*80,py=cy+uy*80;each(b=>{if(inLane(b,cx,cy,ux,uy,165,56))kHit(b,1,{kb:16})});dumHit(px,py,60,1);
   fxK('thuong',0,0,3,cx+ux*95,cy+uy*95-55,190,.28,a);break}
  case 'hoanh-tao':{each(b=>{if(inCone(b,cx,cy,a,175,1.6))kHit(b,1.8,{kb:120,heavy:1})});dumHit(cx+ux*60,cy+uy*60,110,1.8);
   fxK('thuong',1,0,3,cx+ux*60,cy+uy*60-50,300,.45,a);shake(3,.2);break}
  case 'phi-thuong':KPR.push({k:'spear',x:cx+ux*30,y:cy+uy*30,ux,uy,a,d:0,back:0,hit:new Set(),t:0});break;
 }
}
// lịch ra đòn [thời điểm] của mỗi chiêu
const KP_REACH={'thiet-quyen':60,'co-so-kiem':70,'luu-van':80,'thiet-thuong':120,'hoanh-tao':110};
const KP_EV={'thiet-quyen':[.14,.36,.58],'khai-son':[.3],'manh-ho':[.4],'co-so-kiem':[.16,.4,.62],'pha-phong':[],'luu-van':[.25,.55],'thiet-thuong':[.16,.4,.62],'hoanh-tao':[.32],'phi-thuong':[.3]};
function updateKP(dt){
 for(const k in KCD)if(KCD[k]>0)KCD[k]=Math.max(0,KCD[k]-dt);
 const K=P.ks;
 if(K){
  if(P.hurt>0||P.ko>0){P.ks=null}
  else{
   K.t+=dt;const d=KPD[K.k],ev=KP_EV[K.k];
   // theo dõi mục tiêu trong lúc vận chiêu (trừ lúc đang lướt)
   if(K.tg&&K.tg.st!=='dead'&&K.k!=='pha-phong'&&K.k!=='manh-ho'){K.a=Math.atan2(K.tg.y-P.y,K.tg.x-P.x);P.dir=angDir(K.a)}
   // áp sát mục tiêu đầu chiêu (tối đa 130) để đòn cận chiến không chém vào khoảng không
   const RE=KP_REACH[K.k];if(RE&&K.tg&&K.tg.st!=='dead'&&K.t<.16&&(K.mv||0)<130){const dx=K.tg.x-P.x,dy=K.tg.y-P.y,dd=Math.hypot(dx,dy);
    if(dd>RE){const m=Math.min(dd-RE,800*dt,130-(K.mv||0)),ox=P.x,oy=P.y;P.x+=dx/dd*m;P.y+=dy/dd*m;resolve(P,ox,oy,0);K.mv=(K.mv||0)+m}}
   while(K.ev<ev.length&&K.t>=ev[K.ev]){kpEvent(K,d);K.ev++}
   const ux=Math.cos(K.a),uy=Math.sin(K.a);
   if(K.k==='manh-ho'&&K.t>.08&&K.t<.36&&!(K.tg&&K.tg.st!=='dead'&&Math.hypot(K.tg.x-P.x,K.tg.y-P.y)<55+boarR(K.tg))&&(K.mv||0)<230){const m=230/.28*dt;K.mv=(K.mv||0)+m;const ox=P.x,oy=P.y;P.x+=ux*m;P.y+=uy*m;resolve(P,ox,oy,0);
    if(Math.random()<dt*30)dust(P.x,P.y-2,1,-ux*60,0,25);if(!K.fx){K.fx=1;fxK('quyen',2,0,1,0,0,150,.3,K.a,{follow:1})}}
   if(K.k==='pha-phong'&&K.t>.14&&K.t<.36){const m=210/.22*dt,ox=P.x,oy=P.y;P.x+=ux*m;P.y+=uy*m;resolve(P,ox,oy,0);
    each(b=>{if(!K.hit.has(b)&&Math.hypot(b.x-P.x,(b.y-P.y)*1.25)<60+boarR(b)){K.hit.add(b);kHit(b,2,{kb:40,heavy:1})}});
    if(!K.fx){K.fx=1;dumHit(P.x+ux*120,P.y+uy*120,120,2);fxK('kiem',1,0,3,0,0,240,.36,K.a,{follow:1,off:70})}}
   if(K.t>=K.T)P.ks=null;
  }
 }
 for(let i=KPR.length-1;i>=0;i--){const e=KPR[i];e.t+=dt;if(stepKP(e,dt)===false)KPR.splice(i,1)}
}
function stepKP(e,dt){
 switch(e.k){
  case 'fx':return e.t<e.dur;
  case 'palm':{const v=720*dt;e.x+=e.ux*v;e.y+=e.uy*v;e.d+=v;
   each(b=>{if(!e.hit.has(b)&&Math.hypot(b.x-e.x,(b.y-e.y)*1.3)<55+boarR(b)){e.hit.add(b);kHit(b,2.2,{kb:110,heavy:1})}});
   if(scene==='home'&&!e.dm&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<60){e.dm=1;dumHit(e.x,e.y,60,2.2)}
   if(e.d>=400){fxK('quyen',1,3,3,e.x,e.y-50,170,.35,e.a);return false}return true}
  case 'spear':{const v=900*dt;
   if(!e.back){e.x+=e.ux*v;e.y+=e.uy*v;e.d+=v;if(e.d>=450){e.back=1;e.hit=new Set()}}
   else{const dx=P.x-e.x,dy=P.y-40-e.y,n=Math.hypot(dx,dy)||1;e.a=Math.atan2(dy,dx);e.x+=dx/n*v;e.y+=dy/n*v;if(n<40)return false}
   each(b=>{if(!e.hit.has(b)&&Math.hypot(b.x-e.x,(b.y-e.y)*1.3)<40+boarR(b)){e.hit.add(b);kHit(b,1.4,{kb:30})}});
   if(scene==='home'&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<50&&!e['dm'+e.back]){e['dm'+e.back]=1;dumHit(e.x,e.y,50,1.4)}
   return e.t<3}
 }
}
function kfx(sh,row,f,x,y,s,a,rot,flip){const img=KP_FX[sh];if(!img.complete||a<=0)return;
 ctx.save();ctx.globalAlpha=Math.min(1,a);ctx.globalCompositeOperation='lighter';ctx.translate(x,y);
 // ảnh hướng sang phải: xoay theo góc; hướng sang trái thì lật dọc để hiệu ứng không bị lộn ngược
 ctx.rotate(rot);if(Math.cos(rot)<0)ctx.scale(1,-1);if(flip)ctx.scale(1,-1);
 ctx.drawImage(img,f*256,row*256,256,256,-s/2,-s/2,s,s);ctx.restore()}
function drawKP(){
 for(const e of KPR){
  if(e.k==='fx'){const k=e.t/e.dur,f=Math.min(e.f1,e.f0+Math.floor(k*(e.f1-e.f0+1)));let x=e.x,y=e.y;
   if(e.follow){x=P.x+Math.cos(e.rot)*(e.off||40);y=P.y-55+Math.sin(e.rot)*(e.off||40)}
   kfx(e.sh,e.row,f,x,y,e.s,1-Math.max(0,k-.6)/.4,e.rot,e.flip)}
  else if(e.k==='palm'){const f=Math.min(2,Math.floor(e.t*8));kfx('quyen',1,f,e.x,e.y-50,130+f*20,1,e.a)}
  else if(e.k==='spear'){kfx('thuong',2,Math.floor(e.t*12)%4,e.x,e.y-(e.back?0:50),190,1,e.a)}
 }
}
// động tác nhân vật khi vận công pháp: trả về [ảnh, rộng ô, cao ô, khung] hoặc null
function kpSprite(){
 const K=P.ks;if(!K)return null;const t=K.t,T=K.T;
 const rep=(img,cw,n,dur)=>[img,cw,CH,Math.min(3,Math.floor((t%(dur/n))/(dur/n)*4))];
 const S=(k,f)=>[KP_IMG[k],KP_DIM[k][0],KP_DIM[k][1],f];
 switch(K.k){
  case 'thiet-quyen':return rep(atkImg,ACW,3,.66);
  case 'khai-son':return S('khaison',t<.12?0:t<.26?1:t<.6?2:3);
  case 'manh-ho':return S('manhho',t<.08?0:t<.36?1:t<.56?2:3);
  case 'co-so-kiem':return rep(swordAtkImg,SWCW,3,.7);
  case 'pha-phong':return S('phaphong',t<.14?0:t<.22?1:t<.4?2:3);
  case 'luu-van':return S('luuvan',Math.floor(t/T*8)%4);
  case 'thiet-thuong':return rep(spearAtkImg,SPCW,3,.7);
  case 'hoanh-tao':return S('hoanhtao',t<.16?0:t<.3?1:t<.5?2:3);
  case 'phi-thuong':return S('phithuong',t<.14?0:t<.26?1:t<.5?2:3);
 }
 return null;
}
// ===== chọn công pháp cho ô trang bị (tab Công Pháp) =====
const kpPick=document.createElement('div');kpPick.id='kpPick';kpPick.hidden=true;
kpPick.innerHTML='<div class="tpbox"><div class="ibar"><span class="ibt" id="kpT">📜 Công Pháp</span><button class="ix" id="kpX">✕</button></div><div class="tplist" id="kpList"></div></div>';
document.getElementById('cp').appendChild(kpPick);
let kpSlot=-1;
function openKPPick(slot,only){
 kpSlot=slot;const L=document.getElementById('kpList'),ids=only?[only]:Object.keys(P.kp.learned);
 document.getElementById('kpT').textContent=slot>=0?'📜 Trang bị vào ô '+(slot+1):'📜 Công Pháp';
 if(!ids.length)L.innerHTML='<div class="tpempty">Chưa lĩnh ngộ công pháp nào.<br>Mua sách công pháp ở <b>Lão Thủ Thư</b> (Thanh Vân Trấn), rồi bấm Lĩnh Ngộ trong Nhẫn Trữ Vật.</div>';
 else L.innerHTML=ids.map(id=>{const it=ITEMS[id],d=it.def,s=P.kp.eq.indexOf(id),here=slot>=0&&s===slot;
  return '<div class="tpr'+(s>=0?' on':'')+'"><img src="'+it.icon+'" alt=""><div class="tpi"><b>'+it.name+'</b><small>'+WT_EM[d.wt]+' '+WT_N[d.wt]+' · 💧'+d.mp+' · ⏱'+d.cd+'s</small><small>'+d.eff+'</small>'+
   (s>=0?'<small class="vm ok">Đang ở ô '+(s+1)+'</small>':'')+'</div>'+((here||(slot<0&&s>=0))?'<button class="rm" data-id="'+id+'">Gỡ xuống</button>':'<button data-id="'+id+'">Trang Bị</button>')+'</div>'}).join('');
 kpPick.hidden=false;
}
kpPick.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b)return;const id=b.dataset.id,s=P.kp.eq.indexOf(id);
 if((kpSlot>=0&&s===kpSlot)||(kpSlot<0&&s>=0))kpEquip(id,null);else kpEquip(id,kpSlot);kpPick.hidden=true;renderCong()});
document.getElementById('kpX').addEventListener('click',()=>{kpPick.hidden=true});
kpPick.addEventListener('pointerdown',e=>{if(e.target===kpPick)kpPick.hidden=true});
