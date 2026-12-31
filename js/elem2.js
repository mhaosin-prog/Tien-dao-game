// Linh khí ngoại phóng (từ Luyện Khí Hậu Kỳ, tầng 7): giữ biểu tượng thuộc tính để ngắm, thả để tung chiêu.
// Vô không có chiêu ngoại phóng: trạng thái bật được nâng thành tàng hình hoàn toàn.
const EL2_FX={};for(const k of ['kim','moc','thuy','hoa','tho','loi','loic','bang','quang','am','vo'])EL2_FX[k]=loadImg('fx/'+k+'2.webp');
const EL2_SOLID={tho:1,loic:1};   // ảnh có nền trong suốt (vẽ thường), còn lại vẽ cộng sáng
const EL2={
 kim:{n:'Kim Nhận Phong Bạo',t:'fan',rg:520,cost:70,cd:9},
 moc:{n:'Đằng Mạn Triền Thân',t:'point',rg:380,r:115,cost:70,cd:12},
 thuy:{n:'Thủy Long Ba',t:'lane',rg:520,w:150,cost:70,cd:10},
 hoa:{n:'Liệt Diễm Cầu',t:'point',rg:450,r:125,cost:70,cd:10},
 tho:{n:'Địa Thứ Đột',t:'lane',rg:470,w:110,cost:70,cd:11},
 loi:{n:'Thiên Lôi Giáng',t:'target',rg:460,r:70,cost:85,cd:13},
 bang:{n:'Hàn Băng Lĩnh Vực',t:'self',r:210,cost:85,cd:14},
 quang:{n:'Thánh Quang Trụ',t:'point',rg:430,r:115,cost:80,cd:13},
 am:{n:'Ám Uyên',t:'point',rg:400,r:135,cost:80,cd:14},
};
let ES2={cd:{},prevS:false,told:0},E2=[];let AIM=null;
const exOwn=k=>P.lv>=7&&k!=='vo'&&elOwn(k);
let EPK=null;   // thuộc tính của chiêu đang gây sát thương (để nhân theo % cảm ứng)
const E2_EL={blade:'kim',wave:'thuy',fball:'hoa',patch:'hoa',spike:'tho',vine:'moc',storm:'loi',field:'bang',holy:'quang',abyss:'am'};
const stealthOn=()=>!(typeof LTS!=='undefined'&&LTS.o)&&(!!P.hvb||!!(EL.vo&&P.lv>=7&&!(ES.reveal>0))||(typeof phuHid==='function'&&phuHid())||dlAn());
function elReveal(){if(EL.vo&&P.lv>=7)ES.reveal=3}
function fx2(k,row,f,x,y,s,a=1,rot=0,flip=false){const img=EL2_FX[k];if(!img.complete||a<=0)return;
 ctx.save();ctx.globalAlpha=Math.min(1,a);if(k==='am')ctx.globalCompositeOperation='multiply';else if(!EL2_SOLID[k])ctx.globalCompositeOperation='lighter';ctx.translate(x,y);if(rot)ctx.rotate(rot);if(flip)ctx.scale(-1,1);
 ctx.drawImage(img,f*256,row*256,256,256,-s/2,-s/2,s,s);ctx.restore()}
const fx1=(k,row,x,y,s,dur=.45,rot=0)=>E2.push({k:'fx',img:k,row,x,y,s,dur,rot,t:0});
// sát thương chiêu: Tấn Công × hệ số × sức mạnh linh căn, trừ Phòng Thủ yêu thú; khống chế bị cảnh giới áp chế
// Hệ số trong exHit là % Tấn Công thật (v9.99), một lần tung khoảng 160–270%; mạnh thêm theo % cảm ứng (elPow)
function exHit(b,mul,o={}){
 if(!b||b.st==='dead')return 0;const pb=B;B=b;
 const crit=Math.random()*100<ST.crT;let d=ST.atkT*mul*elPow(EPK)*tpDmgMul()*(crit?ST.cd/100:1);d=Math.max(1,Math.round(d*defMul(ST.atkT,voidDef(b.def||0))));
 const st=o.stun&&!b.boss?o.stun*Math.sqrt(elSup(b)):0;
 hitBoar(d,{el:1,raw:1,kb:o.kb||14,stun:st,crit,heavy:o.heavy});
 if(st>0&&b.st!=='dead')b.stun=Math.max(b.stun||0,st);
 B=pb;return d;
}
function dotHit(b,mul){if(!b||b.st==='dead')return;const pb=B;B=b;hitBoar(Math.max(1,Math.round(ST.atkT*mul*elPow(EPK)*defMul(ST.atkT,voidDef(b.def||0)))),{dot:1});B=pb}
const boarR=b=>b.boss?55:20*(b.sc||1);
function inOval(b,x,y,r){const R=r+boarR(b);return ((b.x-x)/R)**2+((b.y-y)/(R*.6))**2<1}
function nearBoar(x,y,r){let best=null,bd=r;for(const b of BOARS){if(b.st==='dead'||b.hid)continue;const d=Math.hypot(b.x-x,b.y-y);if(d<bd){bd=d;best=b}}return best}
// ===== ngắm =====
function aimUpdate(a){
 const S=EL2[a.k],rg=S.rg||0;
 if(a.len>22){   // kéo: chỉnh hướng, tự ghim mục tiêu đang khoá hoặc yêu thú gần hướng kéo
  const ang=Math.atan2(a.dy,a.dx),dist=rg*Math.min(1,a.len/90);a.ang=ang;a.dist=dist;a.tg=null;
  const dif=b=>{let d=Math.atan2(b.y-P.y,b.x-P.x)-ang;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return Math.abs(d)};
  const L=TGT.lock&&TGT.b&&TGT.b.st!=='dead'?TGT.b:null;
  if(L&&Math.hypot(L.x-P.x,L.y-P.y)<rg*1.3&&dif(L)<.8)a.tg=L;
  else{let best=null,bs=1e9;for(const b of BOARS){if(b.st==='dead')continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d>rg*1.25)continue;const df=dif(b);if(df>.5)continue;const sc=df*300+Math.abs(d-dist)*.5;if(sc<bs){bs=sc;best=b}}a.tg=best}
  if(a.tg){a.ang=Math.atan2(a.tg.y-P.y,a.tg.x-P.x);a.dist=Math.min(rg,Math.hypot(a.tg.x-P.x,a.tg.y-P.y))}}
 else{
  a.tg=TGT.lock&&TGT.b&&TGT.b.st!=='dead'&&Math.hypot(TGT.b.x-P.x,TGT.b.y-P.y)<rg*1.25?TGT.b:nearBoar(P.x,P.y,rg*1.1);
  if(a.tg){a.ang=Math.atan2(a.tg.y-P.y,a.tg.x-P.x);a.dist=Math.min(rg,Math.hypot(a.tg.x-P.x,a.tg.y-P.y))}
  else{a.ang=DIRANG[P.dir];a.dist=rg*.8}
 }
 a.px=P.x+Math.cos(a.ang)*a.dist;a.py=P.y+Math.sin(a.ang)*a.dist;
 if(a.tg&&(S.t==='point'||S.t==='target')){a.px=a.tg.x;a.py=a.tg.y}
}
// chạm nhanh: bật/tắt như cũ; giữ ≥0,24 giây hoặc kéo: ngắm, thả tay: tung chiêu
function elPress(k,b,e){
 if(k==='vo'&&P.lv>12){hvBam(b,e);return}   // Trúc Cơ: giữ để bước vào hư không (ngung-hinh.js)
 if(!exOwn(k)){elToggle(k);return}
 try{b.setPointerCapture(e.pointerId)}catch(_){}
 const p={k,id:e.pointerId,x:e.clientX,y:e.clientY,on:0,dx:0,dy:0,len:0};AIM=p;
 p.tm=setTimeout(()=>{if(AIM===p){p.on=1;b.classList.add('aim')}},240);
 const off=()=>{clearTimeout(p.tm);b.removeEventListener('pointermove',mv);b.removeEventListener('pointerup',up);b.removeEventListener('pointercancel',cc);b.classList.remove('aim')};
 const mv=ev=>{if(ev.pointerId!==p.id)return;p.dx=ev.clientX-p.x;p.dy=ev.clientY-p.y;p.len=Math.hypot(p.dx,p.dy);if(p.len>22&&!p.on){p.on=1;b.classList.add('aim')}};
 const up=ev=>{if(ev.pointerId!==p.id)return;off();if(AIM!==p)return;AIM=null;if(p.on){if(!(p.tu>=1&&nhTung(k,p)))cast2(k,p)}else if(!nhThu(k))elToggle(k)};
 const cc=ev=>{if(ev.pointerId!==p.id)return;off();if(AIM===p)AIM=null};
 b.addEventListener('pointermove',mv);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',cc);
}
function cast2(k,a){
 const S=EL2[k];
 if(!FIGHT()){toast('Chiêu ngoại phóng chỉ dùng khi chiến đấu ở Hoang Dã, Mỏ Linh Thạch, Hắc Thủy Đàm');return}
 if(P.ko>0||P.lock)return;
 if(ES2.cd[k]>0){toast(S.n+' đang hồi, chờ '+Math.ceil(ES2.cd[k])+' giây');return}
 const c=S.cost*elCastTier()/2*tpElCost();if(P.mp<c){toast('Linh Khí không đủ (cần '+Math.ceil(c)+')');return}
 aimUpdate(a);P.mp-=c;ES2.cd[k]=S.cd;setMed(0);elReveal();
 const ang=a.ang,ux=Math.cos(ang),uy=Math.sin(ang);
 if(k!=='bang')P.dir=Math.abs(ux)>=Math.abs(uy)?(ux>0?'right':'left'):(uy>0?'down':'up');
 floats.push({x:P.x,y:P.y-165,t:1.1,s:S.n,c:ELI[k].c});SFX.play('perfect');spark(P.x,P.y-60,ELI[k].c,14,120,.8,40);
 switch(k){
  case 'kim':{const dem=new Map();for(let i=-2;i<=2;i++){const q=ang+i*.21;E2.push({k:'blade',x:P.x+Math.cos(q)*30,y:P.y+Math.sin(q)*30,ux:Math.cos(q),uy:Math.sin(q),ang:q,d:0,hit:new Set(),dem,t:0})}break}
  case 'moc':E2.push({k:'vine',x:a.px,y:a.py,t:0,done:0,list:[]});break;
  case 'thuy':E2.push({k:'wave',x:P.x+ux*40,y:P.y+uy*40,ux,uy,d:0,hit:new Set(),t:0});shake(2,.2);break;
  case 'hoa':E2.push({k:'fball',x:P.x+ux*30,y:P.y+uy*30,tx:a.px,ty:a.py,ang,t:0});break;
  case 'tho':for(let i=0;i<5;i++)E2.push({k:'spike',x:P.x+ux*(85+i*85),y:P.y+uy*(85+i*85),t:-i*.09,hit:0});break;
  case 'loi':E2.push({k:'storm',tg:a.tg,x:a.px,y:a.py,t:0,n:0});break;
  case 'bang':E2.push({k:'field',t:0,tk:0});break;
  case 'quang':E2.push({k:'holy',x:a.px,y:a.py,t:0,done:0});break;
  case 'am':E2.push({k:'abyss',x:a.px,y:a.py,t:0,tk:0,done:0});break;
 }
}
// ===== mỗi khung =====
function updateEl2(dt){
 for(const k in ES2.cd)if(ES2.cd[k]>0)ES2.cd[k]-=dt;
 if(ES.reveal>0)ES.reveal-=dt;
 const s=!!(EL.vo&&P.lv>=7&&!(ES.reveal>0));if(s!==ES2.prevS){ES2.prevS=s;fx1('vo',s?0:1,P.x,P.y-62,230,.5);if(s)SFX.play('perfect')}
 if(s)for(const b of BOARS)if(b.st==='chase'&&b.st!=='dead'){b.st=b.guard||b.boss?'home':'idle';b.tm=1.5}   // mất dấu
 if(P.lv>=7&&!ES2.told&&P.root){ES2.told=1;banner.s='Linh khí ngoại phóng';banner.t=3;toast('Luyện Khí Hậu Kỳ: giữ biểu tượng thuộc tính để ngắm, thả tay để tung chiêu ngoại phóng')}
 if(AIM&&AIM.on)aimUpdate(AIM);
 if(!FIGHT()){E2.length=0;return}
 for(let i=E2.length-1;i>=0;i--){const e=E2[i];e.t+=dt;EPK=E2_EL[e.k]||null;if(stepE2(e,dt)===false)E2.splice(i,1)}EPK=null;
}
function stepE2(e,dt){
 switch(e.k){
  case 'fx':return e.t<e.dur;
  case 'blade':{const v=950*dt;e.x+=e.ux*v;e.y+=e.uy*v;e.d+=v;
   for(const b of BOARS){if(b.st==='dead'||e.hit.has(b))continue;if(Math.hypot(e.x-b.x,(e.y-b.y)*1.3)<34+boarR(b)){e.hit.add(b);const n=e.dem.get(b)||0;if(n>=2)continue;e.dem.set(b,n+1);exHit(b,1.2,{kb:16});fx1('kim',1,b.x,b.y-30*(b.sc||1),150,.35)}}
   return e.d<EL2.kim.rg}
  case 'wave':{const v=700*dt;e.x+=e.ux*v;e.y+=e.uy*v;e.d+=v;
   for(const b of BOARS){if(b.st==='dead'||e.hit.has(b))continue;const rx=b.x-e.x,ry=b.y-e.y,al=rx*e.ux+ry*e.uy,sd=Math.abs(rx*e.uy-ry*e.ux);
    if(Math.abs(al)<70&&sd<EL2.thuy.w/2+boarR(b)){e.hit.add(b);exHit(b,2,{kb:130,heavy:1});
     if(['rtele','rush','roart','tele','atk'].includes(b.st)&&b.st!=='dead'){b.st='chase';b.cd=1;b.rcd=Math.max(b.rcd||0,3)}   // cắt ngang Tông / Gầm
     fx1('thuy',1,b.x,b.y-30,200,.45)}}
   if(Math.random()<dt*20)dust(e.x,e.y,1,e.ux*40,0,20,.6);
   return e.d<EL2.thuy.rg}
  case 'fball':{const dx=e.tx-e.x,dy=e.ty-e.y,d=Math.hypot(dx,dy),v=800*dt;
   if(d>v){e.x+=dx/d*v;e.y+=dy/d*v;return true}
   e.x=e.tx;e.y=e.ty;fx1('hoa',1,e.x,e.y-40,300,.5);shake(5,.3);SFX.play('hitH');
   for(const b of BOARS)if(b.st!=='dead'&&inOval(b,e.x,e.y,EL2.hoa.r))exHit(b,2,{kb:40,heavy:1});
   E2.push({k:'patch',x:e.x,y:e.y,t:0,tk:0});return false}
  case 'patch':{e.tk+=dt;if(e.tk>=.5){e.tk-=.5;for(const b of BOARS)if(b.st!=='dead'&&inOval(b,e.x,e.y,110))dotHit(b,.1)}return e.t<3}
  case 'spike':{if(e.t>=0&&!e.hit){e.hit=1;shake(2.5,.12);dust(e.x,e.y,5,0,0,70,1);
    for(const b of BOARS)if(b.st!=='dead'&&Math.hypot(b.x-e.x,(b.y-e.y)*1.3)<60+boarR(b))exHit(b,1.2,{kb:10,stun:1.2,heavy:1})}
   return e.t<.75}
  case 'vine':{if(!e.done&&e.t>=.25){e.done=1;
    for(const b of BOARS)if(b.st!=='dead'&&inOval(b,e.x,e.y,EL2.moc.r)){const d=exHit(b,1.6,{kb:2,stun:2});e.list.push(b);
     E2.push({k:'orb',x:b.x,y:b.y-40,hp:Math.max(1,Math.round(d*.5)),t:0})}}
   return e.t<2.6}
  case 'orb':{const tx=P.x,ty=P.y-55,dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy),v=(380+e.t*500)*dt;e.ang=Math.atan2(dy,dx);
   if(d<=v+6){P.hp=Math.min(ST.hp,P.hp+e.hp);floats.push({x:P.x,y:P.y-150,t:.9,s:'+'+e.hp,c:'#8ff0a0'});return false}
   e.x+=dx/d*v;e.y+=dy/d*v;return e.t<4}
  case 'storm':{if(e.tg&&e.tg.st!=='dead'){e.x=e.tg.x;e.y=e.tg.y}
   const due=[.6,.95,1.3];
   if(e.n<3&&e.t>=due[e.n]){e.n++;fx1('loi',0,e.x,e.y-125,300,.4);shake(4,.18);SFX.play('hitH');
    if(e.tg&&e.tg.st!=='dead')exHit(e.tg,.9,{kb:6,stun:.5});   // thiên lôi chắc chắn đánh trúng mục tiêu
    else for(const b of BOARS)if(b.st!=='dead'&&Math.hypot(b.x-e.x,(b.y-e.y)*1.3)<EL2.loi.r+boarR(b))exHit(b,.9,{kb:6,stun:.5})}
   return e.t<1.75}
  case 'holy':{   // vòng sáng báo trước, cột sáng giáng xuống: sát thương, lóa mắt, hồi máu cho mình
   if(!e.done&&e.t>=.55){e.done=1;shake(5,.3);SFX.play('hitH');let n=0;
    for(const b of BOARS)if(b.st!=='dead'&&inOval(b,e.x,e.y,EL2.quang.r)){n++;exHit(b,2.2,{kb:20,heavy:1});if(b.st!=='dead')blind(b,2.5)}
    const h=Math.round(ST.hp*(n?.1:.05)*elPow('quang'));if(P.hp<ST.hp&&P.ko<=0){P.hp=Math.min(ST.hp,P.hp+h);floats.push({x:P.x,y:P.y-150,t:1,s:'+'+h,c:'#fff3c0'})}
    fxPlay('quang',2,P.x,P.y-62,190,.6,{follow:1})}
   return e.t<1.25}
  case 'abyss':{const r=EL2.am.r;   // vực tối kéo yêu thú vào giữa, rồi nổ: càng nhiều tầng Ám Thực càng mạnh
   if(e.t<1.9){for(const b of BOARS)if(b.st!=='dead'&&inOval(b,e.x,e.y,r*1.15)){b.slow=.2;b.slowK=.45;b.amPull=.3;if(b.boss)continue;
     const dx=e.x-b.x,dy=e.y-b.y,d=Math.hypot(dx,dy),v=Math.min(d,130*Math.sqrt(elSup(b))*dt);if(d>12){const nx=b.x+dx/d*v,ny=b.y+dy/d*v;if(walkOK(nx,ny,1)){b.x=nx;b.y=ny}}}
    e.tk+=dt;if(e.tk>=.5){e.tk-=.5;for(const b of BOARS)if(b.st!=='dead'&&inOval(b,e.x,e.y,r)){dotHit(b,.15);amAdd(b)}}}
   else if(!e.done){e.done=1;shake(5,.3);SFX.play('hitH');
    for(const b of BOARS)if(b.st!=='dead'&&inOval(b,e.x,e.y,r*1.1)){const n=b.amN||0;exHit(b,1.85+.25*n,{kb:14,heavy:1,stun:.6});b.amN=0;b.amT=0}}
   return e.t<2.5}
  case 'field':{e.tk+=dt;const r=EL2.bang.r;
   for(const b of BOARS)if(b.st!=='dead'&&inOval(b,P.x,P.y,r)){b.slow=.2;b.slowK=.4}
   if(e.tk>=.5){e.tk-=.5;for(const b of BOARS)if(b.st!=='dead'&&inOval(b,P.x,P.y,r))dotHit(b,.1)}
   if(e.t>=4){fx1('bang',1,P.x,P.y-40,480,.6);shake(5,.3);SFX.play('hitH');
    for(const b of BOARS)if(b.st!=='dead'&&inOval(b,P.x,P.y,r)){exHit(b,1.6,{kb:8});if(b.st!=='dead'&&!b.boss){const t=1*Math.sqrt(elSup(b));b.frz=t;b.frz0=t;b.stun=Math.max(b.stun||0,t)}}
    return false}
   return true}
 }
 return false;
}
// ===== vẽ =====
const f4=(t,d)=>Math.min(3,Math.max(0,Math.floor(t/d*4)));
function drawEl2Ground(){   // dưới nhân vật: thảm lửa, lĩnh vực băng, chỉ báo ngắm
 if(!FIGHT())return;
 for(const e of E2){
  if(e.k==='patch')fx2('hoa',2,Math.floor(e.t*8)%4,e.x,e.y-30,290,Math.min(1,(3-e.t)*2));
  else if(e.k==='holy')fx2('quang',1,Math.floor(e.t*8)%4,e.x,e.y-23,300,Math.min(.85,e.t*3)*(e.t>.95?Math.max(0,(1.25-e.t)/.3):1));
  else if(e.k==='abyss'&&e.t<2)fx2('am',0,Math.floor(e.t*6)%4,e.x,e.y-27,340,Math.min(.92,e.t*4));
  else if(e.k==='field')fx2('bang',0,Math.floor(e.t*6)%4,P.x,P.y-6,480,Math.min(.9,e.t*4));
 }
 const a=AIM;if(!a||!a.on)return;const S=EL2[a.k],col=ELI[a.k].c;
 ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=3;
 const pulse=.28+.12*Math.sin(t0*10);ctx.shadowColor=col;ctx.shadowBlur=8;
 if(S.t==='fan'){ctx.globalAlpha=pulse;ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.arc(P.x,P.y,S.rg,a.ang-.45,a.ang+.45);ctx.closePath();ctx.fill();ctx.globalAlpha=.8;ctx.stroke()}
 else if(S.t==='lane'){ctx.translate(P.x,P.y);ctx.rotate(a.ang);ctx.globalAlpha=pulse;ctx.fillRect(20,-S.w/2,S.rg,S.w);ctx.globalAlpha=.8;ctx.strokeRect(20,-S.w/2,S.rg,S.w)}
 else{const x=S.t==='self'?P.x:a.px,y=S.t==='self'?P.y:a.py,r=S.r;
  if(S.t!=='self'){ctx.globalAlpha=.6;ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([])}
  ctx.globalAlpha=pulse;ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,7);ctx.fill();ctx.globalAlpha=.85;ctx.stroke()}
 ctx.restore();
 if(a.tg&&a.tg.st!=='dead'){const b=a.tg,rx=b.boss?100:46*(b.sc||1);   // dấu ghim trên mục tiêu
  ctx.save();ctx.translate(b.x,b.y-2);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.globalAlpha=.95;ctx.beginPath();ctx.ellipse(0,0,rx,rx*.34,0,0,7);ctx.stroke();
  const h=(b.boss?190:BSH*(b.sc||1))+26;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,-h+14);ctx.lineTo(-9,-h);ctx.lineTo(9,-h);ctx.closePath();ctx.fill();ctx.restore()}
}
function drawEl2Top(){   // trên cùng: lưỡi kim, sóng, cầu lửa, gai đá, dây leo, mây sét
 if(!FIGHT())return;
 for(const e of E2){
  switch(e.k){
   case 'holy':if(e.t>.38){const f=e.t<.5?0:e.t<.62?1:e.t<.92?2:3;fx2('quang',0,f,e.x,e.y-128,400,e.t>1.05?Math.max(0,(1.25-e.t)/.2)*.85:.85)}break;
   case 'abyss':if(e.t>1.75){const f=e.t<1.9?0:e.t<2.08?1:e.t<2.28?2:3;fx2('am',1,f,e.x,e.y-28,350,e.t>2.3?Math.max(0,(2.5-e.t)/.2):.95)}break;
   case 'fx':fx2(e.img,e.row,f4(e.t,e.dur),e.x,e.y,e.s,1,e.rot);break;
   case 'blade':fx2('kim',0,Math.floor(e.t*14)%4,e.x,e.y-50,170,Math.min(1,(EL2.kim.rg-e.d)/80),e.ang);break;
   case 'wave':fx2('thuy',0,Math.floor(e.t*10)%4,e.x,e.y-55,230,Math.min(1,(EL2.thuy.rg-e.d)/90),0,e.ux<0);break;
   case 'fball':fx2('hoa',0,Math.floor(e.t*12)%4,e.x,e.y-45,170,1,e.ang);break;
   case 'spike':if(e.t>=0){const f=e.t<.08?0:e.t<.18?1:e.t<.55?2:3;fx2('tho',0,f,e.x,e.y-55,190,e.t>.6?Math.max(0,(.75-e.t)/.15):1)}break;
   case 'vine':{const f=e.t<.25?0:e.t<.5?1:e.t<2.2?2:3,al=e.t>2.3?Math.max(0,(2.6-e.t)/.3):1;
    if(e.list.length)for(const b of e.list)fx2('moc',0,f,b.x,b.y-70*(b.boss?1.6:(b.sc||1)),220*(b.boss?1.6:(b.sc||1)),al);
    else fx2('moc',0,f,e.x,e.y-70,220,al);break}
   case 'orb':fx2('moc',1,Math.floor(e.t*10)%4,e.x,e.y,90,1,e.ang);break;
   case 'storm':{const f=e.t<.2?0:e.t<.4?1:e.t<.6?2:3;fx2('loic',0,f,e.x,e.y-270,230,e.t>1.5?Math.max(0,(1.75-e.t)/.25):Math.min(1,e.t*5));break}
  }
 }
}
