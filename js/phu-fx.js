// Dùng phù: động tác niệm / quăng phù, lá phù bay, hiệu ứng riêng từng loại.
// Quăng ra: Định Thân, Hỏa, Lôi, phải niệm chú trước (thời gian theo Linh Hồn, vòng chú vẽ ở phu-niem.js), niệm xong cầm sẵn trong tay, ngắm rồi mới quăng (phu-cam.js). Tự dán lên mình: Tốc Hành, Kim Cang, Truyền Tống, Ảo Ảnh, Độn Thổ, dùng là có ngay.
// Lá nào cũng tốn chút Linh Khí châm ngòi, trừ lúc phù phát động (bị ngắt thì không mất). Uy lực tính theo tu vi trong lá phù (phPow ở phu.js), không theo chỉ số người dùng.
const PX_IMG={niem:loadImg('sprites/phu-niem.webp'),quang:loadImg('sprites/phu-quang.webp')};
// ảnh hiệu ứng: [tệp, cỡ ô, vị trí mặt đất trong ô theo từng hàng]
const PX_SH={bay:['fx-bay',192,[.5,.5]],dinh:['fx-dinh',256,[.85,.84]],toc:['fx-toc',192,[.5,.67]],khien:['fx-khien',256,[.82,.82,.82]],truyen:['fx-truyen',256,[.826,.826]],ao:['fx-ao',224,[.5,.88]],loi:['fx-loi',256,[.87,.77]],hoa:['fx-hoa',256,[.5,.735]],dat:['fx-dat',224,[.7,.69,.58]]};
for(const k in PX_SH)PX_IMG[k]=loadImg('phu/'+PX_SH[k][0]+'.webp');
let PXF=[],PX_FLY=[],PX_TR=[],AO={t:0,sw:0,p:1},KC={hp:0,max:0,fl:0,t:0},DTH={d:0,x:0,y:0},PX={hide:0,arr:0,aoe:0};
// vẽ một khung: (x,y) là điểm chạm đất
function pxDraw(k,row,f,x,y,s,a=1,clip=0){const S=PX_SH[k],im=PX_IMG[k],c=S[1];if(!im.naturalWidth||a<=0)return;const ay=S[2][row],ga=ctx.globalAlpha;ctx.globalAlpha=ga*Math.min(1,a);
 if(!clip)ctx.drawImage(im,f*c,row*c,c,c,x-s/2,y-s*ay,s,s);
 else if(clip<0)ctx.drawImage(im,f*c,row*c,c,c*ay,x-s/2,y-s*ay,s,s*ay);                       // nửa sau lưng
 else ctx.drawImage(im,f*c,row*c+c*ay,c,c*(1-ay),x-s/2,y,s,s*(1-ay));                       // nửa trước mặt
 ctx.globalAlpha=ga}
const pxPlay=(k,row,x,y,s,dur,o={})=>PXF.push(Object.assign({k,row,x,y,s,dur,t:0},o));
const pxLoop=(t,fps=9)=>Math.floor(t*fps)%5;   // hàng lặp dùng 5 khung đầu
const phuUnder=()=>BUFF['phu-dt']>0,phuHid=()=>phuUnder()||P.dh>0||P.tx>0||AO.t>0&&!AO.sw,phuHide=()=>phuUnder()||PX.hide>0;
// ===== bắt đầu dùng phù =====
const PH_THROW={dinh:1,hoa:1,loi:1},PH_NEM=.42;   // PH_NEM: giây vung tay quăng
const phFace=b=>{const dx=b.x-P.x,dy=b.y-P.y;P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')};
function usePhu(id){const {k,q,p,s}=ITEMS[id].phu,no=s=>{toast(s);return false},nem=PH_THROW[k];
 if(phuUnder()){if(k==='dt'){phuEmerge();return false}return no('Đang độn thổ · bấm lại Độn Thổ Phù để trồi lên')}
 if(P.phc&&P.phc.nem&&!P.phc.quang)return no('Đang niệm phù');
 if(P.phc||P.lock||P.ko>0||P.hurt>0||P.ks||P.skill>0||P.atk>0||P.dash>0||P.rec>0||FD.to)return no('Chưa rảnh tay để dùng phù');
 if(PH_CD.t>0)return no('Vừa dùng phù, chờ '+PH_CD.t.toFixed(1).replace('.',',')+' giây');
 if(nem&&!FIGHT())return no(PHD[k].n+' chỉ quăng được ở nơi có yêu thú');
 if(k==='don'&&scene==='home')return no('Đang ở Gia Viên rồi');
 if((k==='dt')&&!FIGHT())return no('Độn Thổ Phù chỉ dùng ở Hoang Dã, Mỏ Linh Thạch và Hắc Thủy Đàm');
 if(k==='ao'&&!FIGHT())return no('Ảo Ảnh Phù chỉ dùng khi có yêu thú');
 const cost=phCost(k,p,s);if((P.mp||0)<cost)return no(P.lv<1?'Phàm Nhân chưa có Linh Khí để kích hoạt phù':'Cần '+cost+' Linh Khí để kích hoạt phù');
 setMed(0);if(nem){const C=phChant(k);P.phc={k,q,p,s,id,cost,nem:1,C,t:0,T:C,done:0};P.rec=C;SFX.play('fade');return true}   // phù quăng: niệm xong chuyển sang cầm trong tay, quăng ra rồi mới mất lá phù
 P.phc={k,q,p,s,id,cost,t:0,T:.6,rel:.44,done:0};P.rec=.6;PH_CD.t=PH_CD.m=1.2;SFX.play('absorb');return true}
// thôi niệm giữa chừng: lá phù chưa phát động nên thu lại được, chỉ mất phần Linh Khí đã rót
function phuStop(s){const c=P.phc;if(!c||c.done)return;P.phc=null;if(c.nem){PH_CD.t=PH_CD.m=.5;pnBreak(c)}else{PH_CD.t=Math.min(PH_CD.t,.5);invPut(c.id,1)}if(s)toast(s);if(typeof charPanel!=='undefined')charPanel.refresh()}
{const _k=kpSprite;kpSprite=function(){const c=P.phc;if(!c||P.hurt>0||P.ko>0)return _k();const t=c.t;
 if(c.quang)return [PX_IMG.quang,330,330,t<.1?0:t<.18?1:t<.32?2:3];
 if(c.nem)return [PX_IMG.niem,330,330,t<c.C-.2?Math.floor(t*3.4)%2:t<c.C-.1?2:3];
 return [PX_IMG.niem,330,330,t<.12?0:t<.24?1:t<.38?2:3]}}
// rót Linh Khí vào lá phù từng chút theo tiến độ thi phù; bỏ dở thì phần đã rót mất luôn
function phRut(c,xong){if(c.quang)return true;const k=xong?1:Math.min(1,c.t/(c.nem?c.C:c.rel)),v=c.cost*k-(c.da||0);if(v<=0)return true;if(P.mp<v)return false;P.mp-=v;c.da=(c.da||0)+v;const n=Math.floor(k*4);if(n>(c.dn||0)||xong&&!c.dn){const s=Math.round(c.da-(c.dh||0));c.dn=Math.max(n,1);c.dh=c.da;if(s>0)floats.push({x:P.x-48+n%2*14,y:P.y-104-n*6,t:.8,s:'-'+s+' Linh Khí',c:'#9fd8ff'})}return true}
function phuFire(c){const {k,q,p}=c,w=phPow(k,q,p,c.s),fl=(s,col)=>floats.push({x:P.x,y:P.y-150,t:1.2,s,c:col});
if(!c.nem)phRut(c,1);
 if(c.nem){const v=V[cardDir(P.dir)],{b,x,y}=c.tg;invTake(c.id,1);PH_CD.t=PH_CD.m=1;PX_FLY.push({k,q,p,s:c.s,w,b,tx:x,ty:y,gx:P.x,gy:P.y,sx:P.x+v[0]*34,sy:P.y-62+v[1]*10,x:P.x,y:P.y-62,t:0,d:Math.max(.18,Math.min(.5,Math.hypot(x-P.x,y-P.y)/820))});SFX.play('swing');if(typeof charPanel!=='undefined')charPanel.refresh();return}
 if(k==='tt'){PH_TT=w.v;addBuff('phu-tt',w.T);pxPlay('toc',0,0,-96,120,.75,{follow:1});fl('Tốc Hành +'+PH_TT+' Tốc Độ','#bfffd0');SFX.play('dash')}
 else if(k==='ho'){KC.max=KC.hp=w.v;KC.p=p;KC.t=0;KC.fl=0;KC.on=1;addBuff('phu-ho',w.T);fl('Kim Cang Hộ Thể · '+trFm(KC.max),'#ffe08a');SFX.play('perfect')}
 else if(k==='don'){pxPlay('truyen',0,P.x,P.y,250,.9);fl('Truyền Tống!','#ffe08a');SFX.play('ascend');P.rec=1.2;setTimeout(()=>{PX.hide=.9},380);setTimeout(()=>{PX.arr=1;goScene('home')},620)}
 else if(k==='ao'){pxPlay('ao',0,P.x,P.y-62,210,.7);Object.assign(AO,{t:w.T,T:0,p,see:0,x:P.x,y:P.y,dir:cardDir(P.dir),hit:0});addBuff('phu-ao',AO.t);fl('Ảo Ảnh Phân Thân','#cdb8ff');SFX.play('perfect')}
 else if(k==='dt'){pxPlay('dat',0,P.x,P.y,170,.6);PH_DTS=w.v;addBuff('phu-dt',w.T);DTH.d=0;DTH.x=P.x;DTH.y=P.y;fl('Độn Thổ!','#e8c08a');SFX.play('fall');shake(3,.2);
  for(const b of BOARS)if(!b.boss&&b.st==='chase'){b.st='idle';b.tm=1+Math.random()}}}
let PH_DTS=0;
{const _m=buffMod;buffMod=function(s){_m(s);if(BUFF['phu-dt'])s.spd+=PH_DTS}}
function phuEmerge(){if(!phuUnder())return;delete BUFF['phu-dt'];refreshStats();pxPlay('dat',1,P.x,P.y,170,.55);PX.hide=.14;SFX.play('shatter');shake(3,.18)}
// ===== phù tới đích =====
// sát thương của lá phù: tu vi người vẽ × hệ số, trừ phòng thủ yêu thú, tính ngũ hành; o.phu: không ăn theo hút máu, bùa lợi, độ bền của người dùng
function phHit(b,w,e,o={}){const pb=B;B=b;hitBoar(Math.max(1,Math.round(w.v*defMul(w.A,b.def||0)*(typeof ytKhac==='function'?ytKhac(e,b):1)*(.94+Math.random()*.12))),Object.assign({raw:1,el:1,phu:1},o));B=pb}
const phBig=p=>1+Math.min(1.1,.16*(p-1));   // phẩm cao thì hiệu ứng lớn hơn
const phNut=(x,y,R,c,p)=>{if(p>1&&typeof tcSlam==='function')tcSlam(null,x,y,R,{nd:1,w:.02,c})};   // từ Nhị Phẩm (Trúc Cơ) phù nổ là nứt đất, vỡ đá
// so tu vi lá phù với yêu thú: Luyện Khí tính theo tầng, từ Trúc Cơ tính theo tiểu cảnh giới
const phLvN=(p,s)=>p<2?[3,6,9,12][s]:12+(p-2)*4+s+1,bLvN=b=>b.tc?13+Math.min(3,ptKy(b)):b.lv||1;
// giữ yêu thú D giây: ngang hoặc thấp hơn lá phù thì đủ giờ, mạnh hơn thì giãy ra sớm, hơn hẳn một đại cảnh giới thì chỉ khựng lại một nhịp
function phHold(b,D,p,s){const rb=b.tc?2:1,g=bLvN(b)-phLvN(p,s);D*=rb>p?.14:rb<p?(b.boss?1:1.4):(g<=0?1:Math.max(.4,1-.12*g))*(b.boss&&!b.tc?.5:1);if(b.tc)b.pin=Math.max(b.pin||0,D);else b.stun=Math.max(b.stun||0,D);return D}
// Lôi Phù giáng xuống những con nào: con trúng phù trước, rồi tới các con gần nhất, tối đa 3
const PH_NO={hoa:140,loi:300},phLoiCon=(x,y,p,b)=>BOARS.filter(e=>e.st!=='dead'&&Math.hypot(e.x-x,(e.y-y)*1.3)<PH_NO.loi*phBig(p)).sort((u,v)=>(u===b?-1:Math.hypot(u.x-x,u.y-y))-(v===b?-1:Math.hypot(v.x-x,v.y-y))).slice(0,3);
function phLoi(b,f){if(b.st==='dead')return;const {p,s,w}=f,K=phBig(p);pxPlay('loi',0,b.x,b.y,330*K,.5);phNut(b.x,b.y,74*K,'#b48cff',p);shake(5*K,.25);SFX.play('crack');phHit(b,w,'loi',{kb:10,heavy:1});
 if(b.st!=='dead'){const D=phHold(b,1.5,p,s);b.par=Math.max(b.par||0,D);if(D>.4)floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-30,t:.9,s:'Tê liệt!',c:'#d8b8ff'});pxPlay('loi',1,0,0,150*(b.sc||1),Math.max(.4,D),{on:b,loop:1})}}
// f.b: con bị trúng; quăng xuống đất hoặc mục tiêu đã chết giữa đường thì nổ ở (tx, ty)
function phArrive(f){const {q,p,s,w}=f,K=phBig(p),b=f.b&&f.b.st!=='dead'?f.b:null,x=f.tx,y=f.ty,ty=b?b.y-BSH*(b.sc||1)-30:y-70;pxPlay('bay',1,f.x,f.y,110*K,.4);
 if(f.k==='dinh'){if(!b){floats.push({x,y:ty,t:.9,s:'Trượt!',c:'#ffd27a'});phNut(x,y,60*K,'#ffe08a',p);SFX.play('hit');return}
  const D=phHold(b,w.T,p,s),yeu=D<w.T*.3;b.phuStk=D;b.phuT0=D;b.phuK='dinh';b.phuP=p;floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-30,t:1.1,s:yeu?'Tu vi quá cao, giãy khỏi phù!':'Định Thân!',c:yeu?'#ff9a8a':'#ffe08a'});SFX.play(yeu?'shatter':'hitH');phNut(b.x,b.y,90*K,'#ffe08a',p);shake(2*K,.1);if(b.st==='idle'||b.st==='move')b.st='chase'}
 else if(f.k==='loi'){floats.push({x,y:ty,t:1,s:'Lôi Phù!',c:'#e0c8ff'});const L=phLoiCon(x,y,p,b);
  if(L.length)L.forEach((e,i)=>setTimeout(()=>phLoi(e,f),i*140));else{pxPlay('loi',0,x,y,330*K,.5);phNut(x,y,74*K,'#b48cff',p);shake(4*K,.2);SFX.play('crack')}}
 else if(f.k==='hoa'){const dps=Math.max(1,w.A*.3*(1+q*.3));pxPlay('hoa',0,x,y-46*K,330*K,.6);pxPlay('hoa',1,x,y,330*K,3,{loop:1,gr:1,tk:.6,dps,K});phNut(x,y,118*K,'#ff8a4a',p);shake(5*K,.3);SFX.play('hitH');ringFx(x,y-20,'#ff7a3a',20,130*K,.5,5);spark(x,y-30,'#ff9a4a',24,140*K,.7,30);
  for(const e of BOARS)if(e.st!=='dead'&&Math.hypot(e.x-x,(e.y-y)*1.3)<PH_NO.hoa*K){phHit(e,w,'hoa',{kb:30,heavy:1});if(e.st!=='dead')e.burn={t:3,dps,tk:0}}}}
// biển lửa còn cháy 3 giây: yêu thú bước vào cũng bị thiêu
function fireZone(f,dt){f.tk-=dt;if(f.tk>0)return;f.tk=.4;for(const e of BOARS)if(e.st!=='dead'&&Math.hypot(e.x-f.x,(e.y-f.y)*2.4)<130*f.K&&!(e.burn&&e.burn.t>1))e.burn={t:1.2,dps:f.dps,tk:0}}
// ===== mỗi khung =====
function phuFxTick(dt){
 const c=P.phc;if(c){c.t+=dt;if(!c.done&&!phRut(c)){phuStop('Hết Linh Khí, không thi phù được');P.phc=null;P.rec=0}else if(P.hurt>0||P.ko>0){if(c.quang&&!c.done)phCam(c);else{phuStop(c.nem?'Bị đánh, chú vỡ':'Bị đánh ngắt, thu phù lại');P.phc=null}}   // đang vung tay mà bị đánh: lá phù đã niệm xong nên vẫn còn trong tay
  else{P.rec=Math.max(P.rec||0,c.T-c.t);if(c.nem&&!c.quang){if(c.t>=c.C)phCam(c)}
   else{if(c.quang&&!c.done){if(c.tg.b&&c.tg.b.st!=='dead'){c.tg.x=c.tg.b.x;c.tg.y=c.tg.b.y}phFace(c.tg)}if(!c.done&&c.t>=c.rel){c.done=1;phuFire(c)}if(c.t>=c.T)P.phc=null}}}
 for(let i=PXF.length-1;i>=0;i--){const f=PXF[i];f.t+=dt;if(f.gr)fireZone(f,dt);if(f.t>=f.dur||f.on&&f.on.st==='dead')PXF.splice(i,1)}
 for(let i=PX_FLY.length-1;i>=0;i--){const f=PX_FLY[i];f.t+=dt;let k=Math.min(1,f.t/f.d);if(f.b&&f.b.st!=='dead'){f.tx=f.b.x;f.ty=f.b.y;f.h=BSH*(f.b.sc||1)*.7}
  if(!f.b&&f.k==='dinh'){const x=f.gx+(f.tx-f.gx)*k,y=f.gy+(f.ty-f.gy)*k,b=BOARS.find(b=>b.st!=='dead'&&!b.hid&&Math.hypot(b.x-x,(b.y-y)*1.3)<PH_DAN*(b.sc||1));if(b){f.b=b;f.tx=b.x;f.ty=b.y;k=1}}   // quăng theo hướng: trên đường bay chạm con nào thì dán vào con đó
  f.x=f.sx+(f.tx-f.sx)*k;f.y=f.sy+(f.ty-(f.h||6)-f.sy)*k-Math.sin(k*Math.PI)*(f.b?26:44);if(k>=1){PX_FLY.splice(i,1);phArrive(f)}}
 for(let i=PX_TR.length-1;i>=0;i--){PX_TR[i].t+=dt;if(PX_TR[i].t>2.4)PX_TR.splice(i,1)}
 if(PX.hide>0)PX.hide-=dt;
 if(PX.arr&&scene==='home'&&FD.sw&&!TMH.on){PX.arr=0;PX.hide=.55;setTimeout(()=>{pxPlay('truyen',1,P.x,P.y,250,.95);SFX.play('perfect')},120)}
 // khiên vàng: vỡ khi hết máu, tan khi hết 20 giây
 if(KC.on){KC.t+=dt;if(KC.fl>0)KC.fl-=dt;if(!(BUFF['phu-ho']>0)||KC.hp<=0){const br=KC.hp<=0;KC.on=0;if(BUFF['phu-ho'])delete BUFF['phu-ho'];pxPlay('khien',2,0,0,230,.55,{follow:1});SFX.play('shatter');if(br){shake(4,.25);floats.push({x:P.x,y:P.y-150,t:1.1,s:'Khiên vỡ!',c:'#ffb04a'})}}}
 // ảo ảnh hết giờ thì tan thành sương
 if(AO.t>0){AO.t-=dt;AO.T+=dt;if(AO.hit>0)AO.hit-=dt;if(!FIGHT())AO.t=0;if(AO.t<=0){AO.t=0;delete BUFF['phu-ao'];pxPlay('ao',1,AO.x,AO.y,170,.8);SFX.play('step')}}
 // độn thổ: đi tới đâu đất nứt tới đó; ra đòn, Phóng, ngồi thiền hoặc bấm lại phù thì trồi lên
 if(DTH.on&&!phuUnder()){DTH.on=0;if(PXF.every(f=>!(f.k==='dat'&&f.row===1&&f.t<.1))){pxPlay('dat',1,P.x,P.y,170,.55);PX.hide=.14;SFX.play('shatter')}}
 if(phuUnder()){DTH.on=1;if(P.atk>0||P.dash>0||P.skill>0||P.ks||P.med||P.ko>0||!FIGHT())phuEmerge();
  else{const m=Math.hypot(P.x-DTH.x,P.y-DTH.y);if(m>30){PX_TR.push({x:DTH.x,y:DTH.y,v:[1,2,4,5][(Math.random()*4)|0],fl:Math.random()<.5,t:0});DTH.x=P.x;DTH.y=P.y;dust(P.x,P.y-4,2,0,-20,50,1);if(Math.random()<.4)SFX.play('step')}}}
}
{const _u=updatePills;updatePills=function(dt){_u(dt);phuFxTick(dt)}}
// yêu thú bị ảo ảnh lừa: trong lúc yêu thú suy nghĩ và ra đòn, vị trí người chơi được thay bằng vị trí ảo ảnh
const pxDecoy=fn=>function(...a){if(!(AO.t>0)||AO.sw)return fn(...a);const x=P.x,y=P.y;AO.sw=1;P.x=AO.x;P.y=AO.y;try{return fn(...a)}finally{P.x=x;P.y=y;AO.sw=0}};
updateBoar=pxDecoy(updateBoar);updateWolves=pxDecoy(updateWolves);
{const _m=mHurt;mHurt=function(...a){PX.aoe=1;try{return _m(...a)}finally{PX.aoe=0}}}
{const _h=hurtPlayer;hurtPlayer=function(dmg,sx,sy){
 if(P.ko>0)return;
 if(AO.sw===1){if(!(AO.hit>0)){AO.hit=.5;floats.push({x:AO.x,y:AO.y-140,t:.8,s:'Ảo ảnh',c:'#cdb8ff'});SFX.play('hit')}return}
 if(phuUnder()){if(!PX.aoe)return;_h(dmg,sx,sy);if(P.hurt>0)phuEmerge();return}   // dưới đất chỉ sợ chiêu chấn địa
 if(KC.on&&KC.hp>0&&!dashInv()){const d=takeDmg(dmg,B&&B.atk);KC.hp-=d;KC.fl=.18;hitStop(.03);SFX.play('hit');floats.push({x:P.x+(Math.random()-.5)*30,y:P.y-130,t:.7,s:'🛡 -'+d,c:'#ffd84a'});return}
 _h(dmg,sx,sy)}}
// ===== vẽ =====
function pxVeDat(){
 for(const q of PX_TR){ctx.save();ctx.translate(q.x,q.y);if(q.fl)ctx.scale(-1,1);pxDraw('dat',2,q.v,0,0,78,Math.min(1,(2.4-q.t)*1.2));ctx.restore()}
 for(const f of PXF)if(f.gr)pxDraw(f.k,f.row,pxLoop(f.t,9),f.x,f.y,f.s,Math.min(1,(f.t-.12)*5,(f.dur-f.t)*2));
 for(const f of PXF)if(f.k==='dat'&&f.row===0)pxDraw('dat',0,Math.min(5,Math.floor(f.t/f.dur*6)),f.x,f.y,f.s)}
{const _d=drawFx;drawFx=function(){_d();pxVeDat()}}
{const _b=elemBack;elemBack=function(){_b();if(BUFF['phu-tt']>0&&P.ko<=0)pxDraw('toc',1,pxLoop(P.t,11),P.x,P.y-6,118,Math.min(1,BUFF['phu-tt']),-1)}}
{const _f=elemFront;elemFront=function(){_f();if(BUFF['phu-tt']>0&&P.ko<=0)pxDraw('toc',1,pxLoop(P.t,11),P.x,P.y-6,118,Math.min(1,BUFF['phu-tt']),1);
 if(KC.on){const s=230*(1+.035*((KC.p||1)-1)),y=P.y+6;if(KC.p>1)glow('255,216,110',P.x,P.y-66,s*.62,s*.6,.24+.08*Math.sin(t0*3));if(KC.t<.45)pxDraw('khien',0,Math.min(5,Math.floor(KC.t/.45*6)),P.x,y,s);else{const low=KC.hp<KC.max*.25;pxDraw('khien',low?2:1,low?0:pxLoop(KC.t,7),P.x,y,s,.72+(KC.fl>0?.28:0));if(KC.fl>0){ctx.save();ctx.globalCompositeOperation='lighter';pxDraw('khien',1,2,P.x,y,s,KC.fl*4);ctx.restore()}}
  const w=60,x=P.x-w/2,yy=P.y-176;ctx.fillStyle='rgba(20,12,0,.8)';ctx.fillRect(x-1,yy-1,w+2,6);ctx.fillStyle='#ffcf4a';ctx.fillRect(x,yy,w*Math.max(0,KC.hp/KC.max),4)}}}
function pxVeTop(){ctx.save();
 for(const f of PXF){if(f.gr||f.k==='dat'&&f.row===0)continue;const n=f.loop?pxLoop(f.t,10):Math.min(5,Math.floor(f.t/f.dur*6)),x=f.follow?P.x+f.x:f.on?f.on.x:f.x,y=f.follow?P.y+f.y+(f.k==='khien'?6:0):f.on?f.on.y:f.y;pxDraw(f.k,f.row,n,x,y,f.s,f.loop?Math.min(1,(f.dur-f.t)*3):1)}
 for(const f of PX_FLY){const K=phBig(f.p),c=pnCol(f.k);if(f.p>1)glow(c[1],f.x,f.y,70*K,60*K,.55);pxDraw('bay',0,Math.floor(f.t*20)%6,f.x,f.y,86*K)}
 ctx.restore()}
{const _t=drawFxTop;drawFxTop=function(){_t();pxVeTop()}}
// xích vàng quanh yêu thú bị định thân
{const _f=boarFxFront;boarFxFront=function(){_f();if(B.phuStk>0&&B.st!=='dead'&&B.phuK==='dinh'){const e=(B.phuT0||B.phuStk)-B.phuStk,s=175*(B.sc||1)*(B.boss?1.05:1)*(1+.06*((B.phuP||1)-1));pxDraw('dinh',e<.5?0:1,e<.5?Math.min(5,Math.floor(e/.5*6)):pxLoop(e,6),B.x,B.y+4,s,Math.min(1,B.phuStk*3)*.92)}}}
// người chơi đang ở dưới đất: chỉ thấy mô đất di chuyển
function phuHideDraw(){if(phuUnder())pxDraw('dat',2,P.moving?(Math.floor(P.t*8)%2?0:3):0,P.x,P.y+(P.moving?Math.sin(P.t*16)*1.5:0),92)}
// ảo ảnh đứng lại đấm đá
function phuDecoyItem(){if(!(AO.t>0))return [];return [{y:AO.y,f(){const st=Math.floor(AO.T/.34)%3,f=st*2+((AO.T%.34)<.09?0:1),row=AO.dir==='down'?0:AO.dir==='up'?1:2,w=ACW*SH/CH;ctx.save();ctx.globalAlpha=.9*Math.min(1,AO.t*2.5,AO.T*3)-(AO.hit>.3?.35:0);ctx.translate(AO.x+(AO.hit>.3?Math.sin(AO.T*60)*3:0),AO.y);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill();if(AO.dir==='left')ctx.scale(-1,1);ctx.drawImage(fistImg,f*ACW,row*CH,ACW,CH,-w/2,-SH,w,SH);
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.1+.06*Math.sin(AO.T*9);ctx.drawImage(fistImg,f*ACW,row*CH,ACW,CH,-w/2,-SH,w,SH);ctx.restore()}}]}
