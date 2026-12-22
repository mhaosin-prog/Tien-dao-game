// Vận dụng linh căn: 8 thuộc tính, chỉ dùng được thuộc tính mình sở hữu (từ Luyện Khí Tầng 1).
// Bật/tắt (tốn Linh Khí mỗi giây), riêng Thổ là thi triển một lần (tường đất).
// Sheet hiệu ứng: mỗi khung 256x256; nền đen vẽ chế độ cộng sáng, riêng Thổ có nền trong suốt.
const EL_KEYS=['kim','moc','thuy','hoa','tho','loi','am','bang'],EL_FX={};
for(const k of EL_KEYS)EL_FX[k]=loadImg('fx/'+k+'.webp');
const EL={};   // thuộc tính đang bật
// Linh Khí tiêu hao là con số cố định (không theo % tối đa). Bản cơ bản (tầng 1–6) nhẹ, bản nâng cao Hậu Kỳ (tầng 7–8) tốn hơn, từ tầng 9 và Đỉnh Phong đã thuần thục nên tốn ít lại.
const EL_COST={kim:1.5,moc:2,thuy:1.5,hoa:1.5,loi:1.5,am:2,bang:1.5};   // Linh Khí mỗi giây (cơ bản)
const elTier=()=>P.lv>=9?1.25:P.lv>=7?2:1,elCastTier=()=>P.lv>=9?.9:P.lv>=7?1.3:1;
const elCps=k=>EL_COST[k]*elTier()*(k==='am'&&P.lv>=7?1.25:1)*tpElCost();   // Ám từ tầng 7 là tàng hình: 5/giây ở tầng 7–8, 3,1/giây từ tầng 9
const elNum=v=>String(Math.round(v*10)/10).replace('.',',');
// số thuộc tính bật cùng lúc theo kỳ: Sơ Kỳ 1, Trung Kỳ 2, Hậu Kỳ 3, Đỉnh Phong 4
const elMax=()=>P.lv>=1?[1,2,3,4][phaseIdx(P.lv)]:0;
// cảnh giới áp chế: đánh yêu thú cao tầng hơn thì tỉ lệ khống chế / phản đòn giảm một nửa mỗi tầng chênh lệch
const elSup=b=>{const d=(b&&b.lv||1)-Math.max(1,P.lv);return d>0?Math.pow(.5,d):1};
const EL_INFO={
 kim:'Kim Cương Hộ Thể: Phòng Thủ +25%',moc:'Mộc Sinh: hồi 1,5% Sinh Lực mỗi giây',thuy:'Thủy Nhu: giảm 15% sát thương nhận',
 hoa:'Hỏa Viêm: đòn trúng bùng lửa, thiêu đốt 3 giây',tho:'Thổ Tường: dựng tường đất chặn yêu thú',
 loi:'Lôi Đình: có tỉ lệ làm tê liệt, hiếm khi giáng sét',am:'Ám Ảnh: có tỉ lệ phản đòn, nguy cấp thì dịch chuyển · Hư Vô (luôn có): bỏ qua 30% phòng thủ, đôi khi xuyên toàn bộ; hạ yêu thú hút lại linh khí',bang:'Hàn Băng: đòn trúng làm chậm, có tỉ lệ đóng băng'};
const THO_COST=50,THO_CD=12,THO_T=8,THO_HP=4;   // tường đất: tốn 50 Linh Khí, hồi 12 giây, đứng 8 giây, chịu 4 đòn (đòn tông tính 2)
const ES={thoCd:0,amCd:0,heal:0,kimHit:0,thuyHit:0,thuyFlip:0,wall:null};
const FXA=[];   // hiệu ứng chạy một lần
const elOwn=k=>!!(P.root&&P.lv>=1&&P.root.el.includes(k));
function fxDraw(k,row,f,x,y,s,a=1,flip=false,sx=1){
 const img=EL_FX[k];if(!img.complete||a<=0)return;
 ctx.save();ctx.globalAlpha=Math.min(1,a);if(k!=='tho')ctx.globalCompositeOperation='lighter';
 ctx.translate(x,y);if(flip)ctx.scale(-1,1);if(sx!==1)ctx.scale(sx,1);
 ctx.drawImage(img,f*256,row*256,256,256,-s/2,-s/2,s,s);ctx.restore();
}
function fxPlay(k,row,x,y,s,dur=.45,o={}){FXA.push(Object.assign({k,row,x,y,s,dur,t:0},o))}
function elemMod(s){if(EL.kim)s.def=Math.round(s.def*1.25)}   // gọi cuối calcStats
const elDmgMul=()=>EL.thuy?.85:1;   // Thủy: dòng nước nuốt bớt sát thương
// ===== bật / tắt =====
function elToggle(k){
 if(!elOwn(k)){toast('Linh căn không có thuộc tính '+ELI[k].n);return}
 if(ST.mp<=0)return;
 if(k==='tho'){castWall();return}
 if(EL[k]){delete EL[k];if(k==='kim')refreshStats();return}
 if(P.mp<elCps(k)*2){toast('Linh Khí không đủ');return}
 const on=Object.keys(EL).length;if(on>=elMax()){toast('Luyện Khí '+phaseOf(P.lv)+' chỉ vận được '+elMax()+' thuộc tính cùng lúc');return}
 EL[k]=1;if(k==='kim')refreshStats();
 SFX.play('absorb');if(k==='am'&&P.lv>=7)toast('Ám Ảnh Ẩn Thân: tàng hình, mọi yêu thú không phát hiện · tấn công sẽ lộ thân 3 giây · tốn '+elNum(elCps(k))+' Linh Khí/giây');
 else toast(EL_INFO[k]+' · tốn '+elNum(elCps(k))+' Linh Khí/giây');
 spark(P.x,P.y-60,ELI[k].c,10,80,.8,30);
}
// ===== Thổ: tường đất =====
function castWall(){
 if(!FIGHT()){toast('Tường đất chỉ dùng khi chiến đấu ở Hoang Dã, Mỏ Linh Thạch');return}
 if(ES.thoCd>0){toast('Thổ Tường đang hồi, chờ '+Math.ceil(ES.thoCd)+' giây');return}
 const thoC=THO_COST*elCastTier()*tpElCost();if(P.mp<thoC){toast('Linh Khí không đủ (cần '+Math.ceil(thoC)+')');return}
 const v=V[P.dir],x=P.x+v[0]*95,y=P.y+v[1]*70;
 P.mp-=thoC;ES.thoCd=THO_CD;
 ES.wall={x,y,side:P.dir==='left'||P.dir==='right',t:0,hp:THO_HP,st:'rise'};
 shake(3,.2);dust(x,y-2,10,0,0,90,1.2);SFX.play('fall');
}
function inWall(x,y){const w=ES.wall;if(!w||w.st==='break')return false;
 return w.side?Math.abs(x-w.x)<26&&Math.abs(y-w.y)<62:Math.abs(x-w.x)<80&&Math.abs(y-w.y)<20}
function wallHit(n){const w=ES.wall;if(!w||w.st==='break')return;w.hp-=n*(1+Math.max(0,(B&&B.lv||1)-P.lv)*.5);   // yêu thú cao tầng phá tường nhanh hơn
dust(w.x,w.y-30,5,0,0,70,1);shake(2,.12);
 if(w.hp<=0){w.st='break';w.t=0;SFX.play('kill')}else SFX.play('hitH')}
// yêu thú đứng sát tường thì húc tường (gọi từ updateBoar)
function boarVsWall(){const w=ES.wall;if(!w||w.st!=='up'||B.cd>0)return false;
 if(Math.hypot(B.x-w.x,(B.y-w.y)*1.3)>(w.side?70:110))return false;
 B.cd=1.3;wallHit(1);B.dir=boarDir(w.x-B.x,w.y-B.y);return true}
// ===== khi đánh trúng yêu thú =====
function elOnHit(dmg){
 const sc=B.sc||1,cx=B.x,cy=B.y-40*sc;
 const sup=elSup(B),cc=!(B.ccImm>0)&&!(B.stun>0);   // vừa bị khống chế xong thì miễn khống chế 3 giây
 if(EL.hoa){fxPlay('hoa',0,cx,cy,170*sc,.4);B.burn={t:3,dps:Math.max(1,dmg*.1),tk:0}}
 if(EL.bang){B.slow=1.5;B.slowK=.6;fxPlay('bang',0,cx,cy,140*sc,.35);
  if(cc&&Math.random()<.05*sup){const t=1.5*Math.sqrt(sup);B.frz=t;B.frz0=t;B.stun=Math.max(B.stun||0,t);B.ccImm=t+3;floats.push({x:B.x,y:B.y-BSH*sc-30,t:1,s:'Đóng Băng!',c:'#bfeeff'})}}
 if(EL.loi){
  if(Math.random()<.03*sup){const d=Math.max(1,Math.round(ST.atkT*1.2*defMul(ST.atkT,voidDef(B.def||0))));
   fxPlay('loi',2,B.x,B.y-150,340,.55);shake(5,.25);floats.push({x:B.x,y:B.y-BSH*sc-40,t:1.2,s:'Lôi Kích!',c:'#e0c8ff',big:1});
   hitBoar(d,{el:1,raw:1,kb:10,stun:cc?1.2*Math.sqrt(sup):0});if(B.st==='dead')return;if(cc)B.ccImm=4}
  else if(cc&&Math.random()<.08*sup)paralyze(1)}
}
function paralyze(t){if(B.st==='dead'||B.ccImm>0)return;t*=Math.sqrt(elSup(B));B.par=Math.max(B.par||0,t);B.stun=Math.max(B.stun||0,t);B.ccImm=t+3;floats.push({x:B.x,y:B.y-BSH*(B.sc||1)-30,t:.9,s:'Tê liệt!',c:'#d8b8ff'})}
// cập nhật trạng thái trên yêu thú (gọi đầu updateBoar)
function boarStatus(dt){
 if(B.slow>0)B.slow-=dt;if(B.par>0)B.par-=dt;if(B.frz>0)B.frz-=dt;if(B.ccImm>0)B.ccImm-=dt;
 if(B.burn&&B.st!=='dead'){const b=B.burn;b.t-=dt;b.tk+=dt;
  if(b.tk>=.5){b.tk-=.5;hitBoar(Math.max(1,Math.round(b.dps*.5)),{dot:1})}
  if(b.t<=0)B.burn=null}
}
// ===== khi bị yêu thú đánh (gọi trong hurtPlayer) =====
function elBeforeHurt(dmg,sx,sy){   // trả về true nếu né/phản hoàn toàn
 if(!EL.am||!B||B.st==='dead')return false;
 const sup=elSup(B);
 if(P.hp<ST.hp*.25&&ES.amCd<=0&&Math.random()<.3){   // nguy cấp: dịch chuyển ra xa
  const n=Math.hypot(P.x-B.x,P.y-B.y)||1,ox=P.x,oy=P.y;let ok=0;
  for(const r of [320,260,200])for(const a of [0,.6,-.6,1.2,-1.2]){if(ok)break;const c=Math.cos(a),s=Math.sin(a),dx=((P.x-B.x)/n)*c-((P.y-B.y)/n)*s,dy=((P.x-B.x)/n)*s+((P.y-B.y)/n)*c;
   const x=P.x+dx*r,y=P.y+dy*r;if(walkOK(x,y)){P.x=x;P.y=y;LP.x=x;LP.y=y;ok=1}}
  if(ok){ES.amCd=30;fxPlay('am',2,ox,oy-60,220,.5);fxPlay('am',2,P.x,P.y-60,220,.5);floats.push({x:P.x,y:P.y-150,t:1.2,s:'Ám Độn!',c:'#d8b8ff'});SFX.play('perfect');return true}
 }
 if(Math.random()<.15*sup){   // phản đòn: cổng hư vô nuốt đòn rồi trả về (yêu thú cao tầng khó phản)
  const d=Math.max(1,Math.round(dmg*defMul(B.atk,voidDef(B.def||0))));
  fxPlay('am',1,P.x,P.y-62,215,.45,{flip:sx>P.x});floats.push({x:P.x,y:P.y-150,t:1,s:'Phản Kích!',c:'#d8b8ff'});
  const b=B;hitBoar(d,{el:1,raw:1,kb:24,stun:.3});B=b;return true}
 return false;
}
function elAfterHurt(sx){
 if(EL.kim)ES.kimHit=.4;
 if(EL.thuy){ES.thuyHit=.45;ES.thuyFlip=sx>P.x}
 if(EL.loi&&B&&B.st!=='dead'&&Math.random()<.12*elSup(B))paralyze(1);
}
// ===== mỗi khung =====
function updateElem(dt){
 if(ES.thoCd>0)ES.thoCd-=dt;if(ES.amCd>0)ES.amCd-=dt;if(ES.kimHit>0)ES.kimHit-=dt;if(ES.thuyHit>0)ES.thuyHit-=dt;
 while(Object.keys(EL).length>elMax()){const k=Object.keys(EL).pop();delete EL[k];refreshStats()}
 for(const k in EL){
  if(!elOwn(k)){delete EL[k];continue}
  const c=elCps(k)*dt;
  if(P.mp<c){delete EL[k];if(k==='kim')refreshStats();toast('Linh Khí cạn, '+ELI[k].n+' tự tắt');continue}
  P.mp-=c;
 }
 if(EL.moc&&P.hp<ST.hp&&P.ko<=0){P.hp=Math.min(ST.hp,P.hp+ST.hp*.015*dt);ES.heal+=dt;if(ES.heal>2.2){ES.heal=0;fxPlay('moc',1,P.x,P.y-62,215,.8,{follow:1})}}
 const w=ES.wall;if(w){w.t+=dt;if(w.st==='rise'&&w.t>.35){w.st='up';w.t=0}else if(w.st==='up'&&w.t>THO_T){w.st='break';w.t=0;dust(w.x,w.y-20,8,0,0,60,1)}else if(w.st==='break'&&w.t>.7)ES.wall=null}
 for(let i=FXA.length-1;i>=0;i--){FXA[i].t+=dt;if(FXA[i].t>=FXA[i].dur)FXA.splice(i,1)}
 if(!FIGHT())ES.wall=null;
 syncElBar();
}
// ===== vẽ =====
const loopF=(sp=8)=>Math.floor(t0*sp)%4;
function elemBack(){   // dưới chân nhân vật
 if(EL.moc)fxDraw('moc',0,loopF(6),P.x,P.y-4,175,.85);
}
function elemFront(){   // hào quang quanh người (sau khi vẽ nhân vật)
 const x=P.x,y=P.y-62,S=215;
 if(EL.kim){if(ES.kimHit>0)fxDraw('kim',1,Math.min(3,Math.floor((.4-ES.kimHit)/.1)),x,y,S,.9);else fxDraw('kim',0,loopF(5),x,y,S,.55)}
 if(EL.thuy){if(ES.thuyHit>0)fxDraw('thuy',1,Math.min(3,Math.floor((.45-ES.thuyHit)/.112)),x,y,S,.8,ES.thuyFlip);else fxDraw('thuy',0,loopF(6),x,y,S,.55)}
 if(EL.loi)fxDraw('loi',0,loopF(10),x,y,S,.6);
 if(EL.am)fxDraw('am',0,loopF(6),x,y,S,stealthOn()?.3:.75);
 for(const f of FXA)if(f.follow)fxDraw(f.k,f.row,Math.min(3,Math.floor(f.t/f.dur*4)),P.x,P.y-62,f.s,1-Math.max(0,f.t/f.dur-.75)*4);
}
function boarFxBack(){   // dưới chân yêu thú
 const sc=B.sc||1;if(B.slow>0&&B.st!=='dead')fxDraw('bang',1,loopF(5),B.x,B.y-4,175*sc,Math.min(1,B.slow*1.5)*.85);
}
function boarFxFront(){
 if(B.st==='dead'&&!(B.ft<.4))return;const sc=B.sc||1,cy=B.y-38*sc;
 if(B.burn)fxDraw('hoa',1,loopF(9),B.x,cy-8*sc,165*sc,Math.min(1,B.burn.t*1.5)*.9);
 if(B.par>0)fxDraw('loi',1,loopF(12),B.x,cy,170*sc,.9);
 if(B.frz>0){const e=B.frz0-B.frz,f=e<.25?0:B.frz>.4?1:2;fxDraw('bang',2,f,B.x,B.y-62*sc,170*sc,.85,false,1.55)}
}
function drawElemFx(){   // hiệu ứng một lần trên cùng (bùng lửa, sét, phản đòn, dịch chuyển, băng vỡ)
 for(const f of FXA){if(f.follow)continue;const fr=Math.min(3,Math.floor(f.t/f.dur*4));fxDraw(f.k,f.row,fr,f.x,f.y,f.s,1,f.flip)}
}
function elemItems(){   // tường đất được sắp xếp theo chiều sâu cùng nhân vật
 const w=ES.wall;if(!w||!FIGHT())return [];
 return [{y:w.y,f:()=>{const s=185,row=w.st==='rise'?0:1,f=w.st==='rise'?Math.min(3,Math.floor(w.t/.35*4)):w.st==='break'?3:w.hp>=4?0:w.hp>=2?1:2,
  b=row===0?.71:.6,a=w.st==='break'?Math.max(0,1-w.t/.7):w.st==='up'&&THO_T-w.t<1.5?(Math.floor(w.t*6)%2?.55:1):1;
  fxDraw('tho',row,f,w.x,w.y-s*(b-.5),s,a,false,w.side?.6:1)}}];
}
// ===== thanh thuộc tính (giữa đáy màn hình, giữa cần di chuyển và cụm nút) =====
const elBar=document.createElement('div');elBar.id='elBar';document.body.appendChild(elBar);
let elSig='';
function syncElBar(){
 const own=EL_KEYS.filter(elOwn),sig=own.join(',');
 if(sig!==elSig){elSig=sig;elBar.innerHTML='';
  for(const k of own){const b=document.createElement('button');b.className='elb';b.dataset.k=k;b.style.setProperty('--c',ELI[k].c);
   b.innerHTML='<img src="'+withVer('assets/elements/'+k+'.png')+'" alt="'+ELI[k].n+'" draggable="false"><i></i>';
   b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();b.classList.add('tap');setTimeout(()=>b.classList.remove('tap'),120);elPress(k,b,e)});elBar.appendChild(b)}}
 setHid(elBar,!started||P.lock||!own.length);
 for(const b of elBar.children){const k=b.dataset.k;setCls(b,'on',!!EL[k]||(k==='tho'&&!!ES.wall));
  let cd=exOwn(k)&&ES2.cd[k]>0?ES2.cd[k]/EL2[k].cd:0;if(k==='tho')cd=Math.max(cd,Math.max(0,ES.thoCd)/THO_CD);
  setVar(b,'--cd',cd.toFixed(3));setCls(b,'dis',ST.mp<=0);setCls(b,'ex',exOwn(k)||(k==='am'&&P.lv>=7))}
}
