// Linh Hồn Cảm Ứng: từ Trúc Cơ, linh hồn tự nhận ra linh dược Nhị Phẩm và Tam Phẩm quanh mình.
// Tầm cảm ứng = Linh Hồn × 10 (Nhị Phẩm) hoặc × 20 (Tam Phẩm), đơn vị thế giới. Nê Hoàn Khiếu tăng Linh Hồn nên cũng nghe xa hơn.
// Lần đầu nhận ra một gốc: báo hướng. Còn trong tầm mà ngoài màn hình: mũi tên quanh người. Có yêu thú tới ăn: báo và mũi tên chuyển đỏ.
const LHC_K=[0,10,20],lhcTam=r=>ST.soul*LHC_K[r]*(BUFF['thien-nhan']?2:1),lhcOn=()=>started&&P.lv>12&&!DU&&!DKP.st&&!P.lock&&(scene==='wild'||scene==='dam');
const LHC_H=['Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc','Bắc','Đông Bắc'],lhcHuong=h=>LHC_H[(Math.round(Math.atan2(h.y-P.y,h.x-P.x)/(Math.PI/4))+8)%8];
const lhcTen=h=>P.seenH[hGoc(h.id)]?ITEMS[h.id].name:'linh dược '+(h.rare>1?'Tam':'Nhị')+' Phẩm '+(tdTuoi(h.id)?TD_N[tdTuoi(h.id)].toLowerCase()+' ':'')+'lạ';   // chưa từng có trong nhẫn thì chưa gọi được tên
const LHC={L:[],s:0,cho:0,w:null,sc:''};
function lhcSan(h){for(const m in TCM){const b=TCM[m].b;if(b&&b.st!=='dead'&&b.ev&&b.ev.k==='san'&&b.ev.h===h)return b}return null}
function lhcBao(s,r){toast(s);LHC.cho=3.2;LHC.w={t:0,r};SFX.play(r>1?'perfect':'absorb')}
function lhcTick(dt){
 if(LHC.cho>0)LHC.cho-=dt;if(LHC.w&&(LHC.w.t+=dt)>1.8)LHC.w=null;
 if(!lhcOn()){LHC.L.length=0;LHC.sc='';return}if(LHC.sc!==scene){LHC.sc=scene;LHC.cho=Math.max(LHC.cho,2.5)}
 if((LHC.s-=dt)>0)return;LHC.s=.25;LHC.L=WHERB.filter(h=>h.rare&&(h.sc||'wild')===scene&&Math.hypot(h.x-P.x,h.y-P.y)<lhcTam(h.rare)*(h.cu?1.12:1)).map(h=>({h,b:lhcSan(h)}));if(LHC.cho>0||P.pick)return;
 for(const {h,b} of LHC.L.slice().sort((p,q)=>q.h.rare-p.h.rare)){
  if(!h.cu){h.cu=1;h.bh=1;lhcBao('✨ Linh hồn '+(h.rare>1?'rung động mạnh':'khẽ rung')+': '+lhcTen(h)+' ở phía '+lhcHuong(h),h.rare);return}
  if(b&&h.bt!==b){h.bt=b;lhcBao('⚠️ Linh hồn bất an: yêu thú đang tìm tới '+lhcTen(h)+' ở phía '+lhcHuong(h),h.rare);return}}
 const x=WHERB.find(h=>h.rare>1&&!h.bh&&(h.sc||'wild')===scene);if(x){x.bh=1;lhcBao('✨ Linh hồn chấn động: đâu đó trong vùng này có linh dược Tam Phẩm. Lại gần hơn mới rõ hướng',2)}}
{const _=updateWildHerbs;updateWildHerbs=function(dt){_(dt);if(!SG)lhcTick(dt)}}
// ===== Tam Phẩm: mỗi 4 phút có 35% mọc một gốc, cả hai map cộng lại chỉ một gốc =====
let tpT=240;{const _=tcTick1;tcTick1=function(){_();if(!started||--tpT>0)return;tpT=240;if(!WHERB.some(h=>h.rare>1)&&Math.random()<.35)lhGrow(Math.random()<.5?'wild':'dam',null,null,'Tam Phẩm')}}
// ===== hình =====
const LHC_C=[0,'214,150,255','255,214,110'];
function lhcVe(){if(!lhcOn())return;const x0=P.x,y0=P.y-46;ctx.save();
 if(LHC.w){const w=LHC.w,c=LHC_C[w.r];ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const u=(w.t-i*.22)/1.2;if(u<=0||u>=1)continue;const r=30+u*(260+80*w.r);ctx.strokeStyle='rgba('+c+','+.6*(1-u)+')';ctx.lineWidth=5*(1-u)+1;ctx.beginPath();ctx.ellipse(x0,y0+30,r,r*.62,0,0,7);ctx.stroke()}ctx.globalCompositeOperation='source-over'}
 const S=VH/520*zoom,hw=VW/2/S,hh=VH/2/S,RX=Math.min(hw*.62,330),RY=hh*.62;   // mũi tên nằm trên vòng bầu dục quanh người, tránh các nút ở mép
 for(const {h,b} of LHC.L){if(!h.cu)continue;const c=b?'255,96,80':LHC_C[h.rare],hy=h.y-24,p=.5+.5*Math.sin(t0*4);
  if(Math.abs(h.x-cam.x)<hw-24&&Math.abs(hy-cam.y)<hh-24){ctx.strokeStyle='rgba('+c+','+(.35+.35*p)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y,30+6*p,11+2*p,0,0,7);ctx.stroke();continue}
  const dx=h.x-x0,dy=hy-y0,k=1/Math.max(1,Math.hypot(dx/RX,dy/(dy>0?RY*.72:RY))),x=x0+dx*k,y=y0+dy*k,a=Math.atan2(dy,dx),d=Math.hypot(dx,dy),al=1-.25*Math.min(1,d/lhcTam(h.rare));
  ctx.save();ctx.translate(x,y);ctx.scale(1.45,1.45);ctx.translate(-x,-y);ctx.globalAlpha=al;glow(c,x,y,34,34,.6+.3*p);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgb('+c+')';ctx.strokeStyle='rgba(10,16,20,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(29+3*p,0);ctx.lineTo(13,-12);ctx.lineTo(17,0);ctx.lineTo(13,12);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(8,18,22,.8)';ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();ctx.strokeStyle='rgba('+c+',.9)';ctx.lineWidth=1.6;ctx.stroke();const im=herbImg(ITEMS[h.id]);if(P.seenH[hGoc(h.id)]&&im.complete&&im.naturalWidth)ctx.drawImage(im,x-12,y-12,24,24);else{ctx.fillStyle='rgb('+c+')';ctx.font='bold 15px system-ui';ctx.textAlign='center';ctx.fillText('?',x,y+5)}ctx.restore()}
 ctx.restore()}
{const _=drawPickBar;drawPickBar=function(){_();if(!SG)lhcVe()}}
// chấm trên bản đồ: gốc nào linh hồn đang cảm được thì hiện
{const _=drawMapView;drawMapView=function(g,cw,ch,cx,cy,sc,full,...r){_(g,cw,ch,cx,cy,sc,full,...r);if(!lhcOn())return;for(const {h} of LHC.L){if(!h.cu)continue;const x=cw/2+(h.x-cx)*sc,y=ch/2+(h.y-cy)*sc,R=full?5:4;if(x<0||y<0||x>cw||y>ch)continue;g.fillStyle='rgb('+LHC_C[h.rare]+')';g.strokeStyle='#0a1216';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y-R);g.lineTo(x+R,y);g.lineTo(x,y+R);g.lineTo(x-R,y);g.closePath();g.fill();g.stroke()}}}
