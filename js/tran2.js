// Sáu trận pháp bổ sung: Hồi Xuân, Kim Cang Hộ, Mê Vụ, Dẫn Lôi, Huyền Băng, Dụ Yêu.
// Khung chung (cắm kỳ, bật tắt, độ bền, linh thạch, khắc trận) ở tran.js; ở đây chỉ có tác dụng và hình vẽ riêng của từng trận.
// Uy lực chỉ theo phẩm, chất lượng trận kỳ và độ cân của trận hình, không tính chỉ số người bày. Yêu thú tu vi cao hơn trận thì chịu ảnh hưởng ít hơn.
// Mỗi mục TRK: tick mỗi khung · brain xen vào bộ não yêu thú (trả về true là đã xử lý xong khung này) · ground vẽ dưới đất · items vẽ theo chiều sâu.
const T2={dome:{cx:.5,cy:.565,r:.4},cao:1.28,im:{}},trLv=f=>phLvN(f.p,f.q),TR_XX=/^(con|mac|xac)$/;
// T2.dome: tâm chân vòm và bán kính trong ô ảnh; T2.cao: kéo nửa trên cao thêm
const trLive=b=>b.st!=='dead'&&!b.fake&&b.st!=='ken'&&!b.inv&&!b.gone;
// ===== ảnh nhuộm màu: fx2.webp có 8 hàng quầng + 8 hàng lõi (0 sen, 1 băng, 2 sét, 3 khói dụ, 4 ma trơi, 5 sương, 6 vòm trúng đòn, 7 lá); lon.webp 2×2 (vòm, vòm nứt, băng dưới đất, vòng sương) =====
function trF2(row,c){const key='f2'+row+c;if(TRT[key])return TRT[key];const I=T2.im.fx||(T2.im.fx=loadImg('tran/fx2.webp'));if(!I.complete||!I.naturalWidth)return null;const o=mkC(768,192),g=o.getContext('2d');g.drawImage(I,0,row*192,768,192,0,0,768,192);g.globalCompositeOperation='source-atop';g.fillStyle=c;g.fillRect(0,0,768,192);g.globalCompositeOperation='source-over';g.globalAlpha=.85;g.drawImage(I,0,(row+8)*192,768,192,0,0,768,192);return TRT[key]=o}
function tr2Fx(row,f,c,x,y,S,a=1,ay=.9,fl=0){const im=trF2(row,c);if(!im||a<=.01)return;ctx.save();ctx.globalAlpha*=Math.min(1,a);ctx.translate(x,y);if(fl)ctx.scale(-1,1);ctx.drawImage(im,f*192,0,192,192,-S/2,-S*ay,S,S);ctx.restore()}
function trLon(i,c){const key='ln'+i+c;if(TRT[key])return TRT[key];const I=T2.im.lon||(T2.im.lon=loadImg('tran/lon.webp'));if(!I.complete||!I.naturalWidth)return null;const o=mkC(640,640),g=o.getContext('2d'),D=()=>g.drawImage(I,(i%2)*640,(i>>1)*640,640,640,0,0,640,640);D();g.globalCompositeOperation='source-atop';g.fillStyle=c;g.fillRect(0,0,640,640);g.globalCompositeOperation='source-over';g.globalAlpha=.3;D();return TRT[key]=o}
const trRgb=c=>hexRgb(c).toString();
// nền sáng tròn dưới đất
function trNen(f,o,a,k=1.06,rgb=trRgb(f.c)){ctx.save();ctx.translate(f.cx,f.cy);ctx.scale(1,TR_EK);const R=f.R*k,g=ctx.createRadialGradient(0,0,R*.1,0,0,R);g.addColorStop(0,'rgba('+rgb+','+a*.55*o+')');g.addColorStop(.78,'rgba('+rgb+','+a*o+')');g.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();ctx.restore()}
function trMang(i,f,k,a,rot,sq){const im=trLon(i,f.c);if(!im||a<=.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(f.cx,f.cy);if(sq)ctx.scale(1,TR_EK);if(rot)ctx.rotate(rot);const S=f.R*k;ctx.drawImage(im,-S/2,-S/2,S,S);ctx.restore()}
const trRan=(f,a=.3,b=.95)=>{const v=Math.random()*6.283,r=f.R*(a+(b-a)*Math.sqrt(Math.random()));return [f.cx+Math.cos(v)*r,f.cy+Math.sin(v)*r*TR_EK]};
// chân cờ xếp theo vòng, dùng cho đường nối
const trVongKy=f=>f.fv||(f.fv=f.fl.slice().sort((a,b)=>Math.atan2((a.y-f.cy)/TR_EK,a.x-f.cx)-Math.atan2((b.y-f.cy)/TR_EK,b.x-f.cx)));

// ===== Hồi Xuân Trận =====
TRK.hoi={
 tick(f,dt){const inn=trIn(f,P.x,P.y)&&P.ko<=0,need=inn&&P.hp<ST.hp;f.hu=Math.max(0,Math.min(1,(f.hu||0)+(need?dt*2.5:-dt*1.6)));
  if(inn){if(need){const h=Math.min(ST.hp-P.hp,trHeal(f.q,f.p)*(.45+.55*f.sym)*dt);P.hp+=h;f.hN=(f.hN||0)+h}
   if((f.hT=(f.hT||0)+dt)>=1){f.hT=0;if(f.hN>=1)floats.push({x:P.x+34,y:P.y-122,t:.9,s:'+'+trFm(f.hN),c:'#9fffa8'});f.hN=0;if(P.dots&&Object.keys(P.dots).length){P.dots=null;floats.push({x:P.x,y:P.y-160,t:1,s:'Xua độc, dập lửa',c:'#bfffc8'})}}}
  if((f.tk-=dt)<=0){f.tk=.6;const [x,y]=trRan(f,.4,.98);TRX.push({x,y,t:0,D:1.9,c:f.c,S:66+Math.random()*46,fn:(e,k)=>tr2Fx(0,k<.16?0:k<.34?1:k<.76?2:3,e.c,e.x,e.y+4,e.S,Math.min(1,k*9,(1-k)*4))})}},
 ground(f,o){trNen(f,o,.2)},
 items(f,o){const near=trFlat(f,P.x,P.y)<70;o.push({y:f.cy+1,f:()=>tr2Fx(0,f.on<.35?0:f.on<.7?1:2,f.c,f.cx,f.cy+12,150+Math.sin(f.t*1.7)*5,f.on*(near?.4:.9))});
  if(f.hu>.02)o.push({y:P.y+1,f:()=>tr2Fx(7,Math.floor(f.t*7)%4,f.c,P.x,P.y+14,176,f.hu*.95)})}};

// ===== Kim Cang Hộ Trận: vòm đỡ đòn =====
const trDome=()=>{for(const f of FORMS)if(f.k==='kim'&&f.act&&f.on>.3&&f.s===scene&&trIn(f,P.x,P.y,1.02))return f;return null};
const trGoc=(f,x,y)=>Math.atan2((y-f.cy)/TR_EK,x-f.cx),trGon=(f,a)=>{if(f.W.length<9)f.W.push({a,t:0})};
TRK.kim={
 tick(f,dt){if(f.pw>0){f.hp-=f.pw;f.pw=0}
  // đòn bắn từ ngoài vỡ trên mặt vòm
  for(let i=YP.length-1;i>=0;i--){const p=YP[i],q=p.t/p.D,x=p.sx+(p.x-p.sx)*q,y=p.sy+(p.y-p.sy)*q;if(trFlat(f,x,y)>=f.R*1.02||trFlat(f,p.sx,p.sy)<f.R)continue;YP.splice(i,1);trDmg(f,p.b,p.dmg||p.b.atk*.5);trGon(f,trGoc(f,x,y));kpBurst('tan',x,y-40,8,200,{r:20});if(ltNear({x,y},700))SFX.play('hit')}},
 brain(f,b,dt,_u){if(trFlat(f,b.x,b.y)>f.R*1.6)return false;_u(dt);if(!trLive(b)||b.st==='tk')return true;const L=f.R*1.08+10*(b.sc||1),d=trFlat(f,b.x,b.y);if(d>=L)return true;
  let a=trGoc(f,b.x,b.y);const hard=/^(rush|bdash|qdive|cpounce|pounce|ddive)$/.test(b.st),n=Math.min(L,d+Math.max(380*dt,(L-d)*dt*10)),at=v=>[f.cx+Math.cos(v)*n,f.cy+Math.sin(v)*n*TR_EK];let q=at(a);
  if(n>=L-2&&!walkOK(q[0],q[1],1))for(let i=1;i<9;i++){const v=a+(i%2?1:-1)*Math.ceil(i/2)*.22,z=at(v);if(walkOK(z[0],z[1],1)){q=z;a=v;break}}   // chỗ bị đẩy tới vướng cây đá thì lách sang bên
  b.x=q[0];b.y=q[1];if(b.kb>0)b.kb=0;if(!(b.kiT>t0)){b.kiT=t0+.5;trGon(f,a)}
  if(hard){b.st='chase';b.cd=Math.max(b.cd||0,.9);b.jz=0;if(!b.tc)b.stun=Math.max(b.stun||0,.45);trDmg(f,b,b.atk*.6);if(ltNear(b,700))SFX.play('hitH')}else if(!/^(idle|move|hide)$/.test(b.st))f.pw=(f.pw||0)+b.atk*.22*dt;return true},
 ground(f,o){trNen(f,o,.16,1.1)},
 items(f,o){o.push({y:f.cy+f.R*TR_EK+4,f:()=>{const im=trLon(f.hp<f.hm*.35?1:0,f.c),D=T2.dome,e=1-(1-f.on)**3,S=f.R*1.05/D.r*(.55+.45*e);if(im){ctx.save();ctx.globalAlpha*=f.on*Math.min(1,.5+.07*Math.sin(f.t*2.2)+(f.sh>0?.34:0));const u=im.height*D.cy,H=S*D.cy*T2.cao;ctx.drawImage(im,0,0,im.width,u,f.cx-S*D.cx,f.cy-H,S,H);ctx.drawImage(im,0,u,im.width,im.height-u,f.cx-S*D.cx,f.cy,S,S*(1-D.cy));ctx.restore()}
   for(const w of f.W){const sn=Math.sin(w.a);tr2Fx(6,Math.min(3,Math.floor(w.t/.1)),'#fff0b4',f.cx+Math.cos(w.a)*f.R*.93,f.cy+sn*f.R*.93*TR_EK-(sn<0?f.R*.4:36),150,1-w.t*1.7,.5)}}})}};
{const _h=hurtPlayer;hurtPlayer=function(d,x,y){if(!LTS.o&&AO.sw!==1&&P.ko<=0){const f=trDome(),b=B;if(f&&b&&b.st&&trFlat(f,b.x,b.y)>=f.R*.97){trDmg(f,b,d);trGon(f,trGoc(f,b.x,b.y));if(!(f.sT>t0)){f.sT=t0+.12;SFX.play('hit')}return}}return _h(d,x,y)}}
{const _w=plWeb;plWeb=function(...a){if(!LTS.o&&trDome())return;_w(...a)}}{const _d=plDot;plDot=function(...a){if(!LTS.o&&trDome())return;_d(...a)}}

// ===== Mê Vụ Trận: yêu thú trong sương mất dấu người, gặp nhau thì cắn xé =====
// phần thời gian bị mê: tu vi không hơn trận thì mê hẳn, hơn trận thì lúc tỉnh lúc mê; vừa bị người chơi đánh trúng thì tỉnh khoảng 2,5 giây
const trMe=(f,b)=>{if(b.pT>t0+2.5||TR_XX.test(b.yt||''))return false;const g=bLvN(b)-trLv(f);let k=(b.tc?2:1)>f.p?.22:g<=0?1:Math.max(.25,1-.15*g);if(b.boss&&!b.tc)k*=.6;if(k>=1)return true;if(b.vsd===undefined)b.vsd=Math.random()*5;return (t0+b.vsd)%5<k*5};
const trNoDu=b=>b.guard||b.canh||b.ev||TR_XX.test(b.yt||'');   // loài không có bộ não đấu nhau: chỉ đi lạc
TRK.vu={
 tick(f,dt){if((f.tk-=dt)>0)return;f.tk=.5;const L=BOARS.filter(b=>trLive(b)&&trIn(f,b.x,b.y));for(const b of L){if(b.du||trNoDu(b)||b.st==='tk'||!trMe(f,b))continue;const o=L.filter(q=>q!==b&&!trNoDu(q)&&!(q.tc&&!b.tc)).sort((p,q)=>Math.hypot(p.x-b.x,p.y-b.y)-Math.hypot(q.x-b.x,q.y-b.y))[0];if(!o)continue;b.du={o,t:0,vu:1};b.di=null;if(LT_FREE.test(b.st)){b.st='chase';b.hid=0}}},
 brain(f,b,dt,_u){const inn=trIn(f,b.x,b.y,1.02);if(b.du&&b.du.vu&&(!inn||!trMe(f,b)))b.du=null;if(!inn||b.du||!trMe(f,b))return false;
  let v=b.vuP;if(!v||t0>v.T||Math.hypot(v.x-b.x,v.y-b.y)<52){const [x,y]=trRan(f,.1,.82);v=b.vuP={x,y,st:'dead',T:t0+2+Math.random()*1.6}}
  if(LT_FREE.test(b.st)){b.st='chase';b.hid=0}if(!(b.vuS>t0)){b.vuS=t0+2.4+Math.random()*2;if(ltNear(b,700))floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1.1,s:'???',c:'#dccbff'})}
  ltSwap(b,v,()=>_u(dt));return true},
 ground(f,o){trNen(f,o,.34,1.12,'70,54,120');trMang(3,f,2.62,.75*o,0,0)},
 items(f,o){const fg=f.fg||(f.fg=[...Array(Math.round(9+f.R/22))].map((_,i)=>({a:Math.random()*6.283,r:i%3?.55+Math.random()*.5:Math.random()*.6,v:(Math.random()<.5?-1:1)*(.05+Math.random()*.09),s:.8+Math.random()*.5,c:i%4,p:Math.random()*6})));
  for(const q of fg){const a=q.a+f.t*q.v,x=f.cx+Math.cos(a)*f.R*q.r,y=f.cy+Math.sin(a)*f.R*q.r*TR_EK;if(!inV(x,y,160))continue;o.push({y:y+20,f:()=>tr2Fx(5,q.c,f.c,x,y+34+Math.sin(f.t*.8+q.p)*5,290*q.s,f.on*(.5+.14*Math.sin(f.t*.9+q.p)),.66,q.v<0)})}
  for(let i=0;i<4;i++){const a=f.t*(i%2?.5:-.38)+i*1.7,r=f.R*(.4+.34*Math.sin(f.t*.33+i*2)),x=f.cx+Math.cos(a)*r,y=f.cy+Math.sin(a)*r*TR_EK;o.push({y,f:()=>{glow('150,120,255',x,y-54,34,34,.4*f.on);tr2Fx(4,Math.floor(f.t*7+i)%4,i%2?'#9fc6ff':'#c9a6ff',x,y-26+Math.sin(f.t*2+i)*7,74,f.on*.92)}})}
  o.push({y:f.cy+f.R*TR_EK+6,f:()=>trMang(3,f,2.62,.36*f.on,0,0)})}};

// ===== Dẫn Lôi Trận: dây sét giữa các cây kỳ, thêm tia trời =====
function trSeg(x,y,a,b){const ax=a.x,ay=a.y/TR_EK,dx=b.x-ax,dy=b.y/TR_EK-ay,L=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((x-ax)*dx+(y/TR_EK-ay)*dy)/L));return Math.hypot(ax+dx*u-x,ay+dy*u-y/TR_EK)}
const trSet=(b,S,c)=>TRX.push({x:b.x,y:b.y+4,t:0,D:.5,S,c,dy:3,fn:(e,k)=>tr2Fx(2,k<.12?0:k<.42?1:k<.78?2:3,e.c,e.x,e.y+4,e.S,k>.8?(1-k)*5:1)});
function trGiat(f,b,m,D){trStrike(f,b,'loi',m);if(b.st==='dead')return;const h=phHold(b,D,f.p,f.q);if(h>.15)b.par=Math.max(b.par||0,h)}
TRK.loi={
 tick(f,dt){const A=trVongKy(f),n=A.length;f.eg=f.eg||A.map(()=>0);for(let i=0;i<n;i++)if(f.eg[i]>0)f.eg[i]-=dt;
  for(const b of BOARS.slice()){if(!trLive(b)||b.zpT>t0||trFlat(f,b.x,b.y)>f.R*1.3)continue;for(let i=0;i<n;i++)if(trSeg(b.x,b.y,A[i],A[(i+1)%n])<22+12*(b.sc||1)){b.zpT=t0+.9;f.eg[i]=.32;trGiat(f,b,TR_LK[0],.45);TRX.push({x:b.x,y:b.y,t:0,D:.3,c:f.c,dy:2,fn:(e,k)=>tr2Fx(2,k<.5?0:3,e.c,e.x,e.y+2,150,1-k*.7)});if(ltNear(b,800))SFX.play('crack');break}}
  if((f.tk-=dt)<=0){f.tk=2.4;const L=BOARS.filter(b=>trLive(b)&&!b.hid&&trIn(f,b.x,b.y)).sort((a,b)=>b.hp-a.hp),b=L[0];if(b){trSet(b,300*(b.tc?1.25:1),f.c);trGiat(f,b,TR_LK[1],.55);kpWave(b.x,b.y-3,96,f.c,{lw:8});if(ltNear(b,900)){SFX.play('crack');shake(4,.18)}}}},
 ground(f,o){trNen(f,o,.22)},
 items(f,o){const A=trVongKy(f),n=A.length,sd=Math.floor(f.t*15);for(let i=0;i<n;i++){const p=A[i],q=A[(i+1)%n],h=f.eg&&f.eg[i]>0;o.push({y:(p.y+q.y)/2+(p.y>f.cy&&q.y>f.cy?8:0),f:()=>{const a=f.on*(h?1:.52+.2*Math.sin(f.t*9+i*2));yZig(p.x,p.y-96,q.x,q.y-96,a,h?3.4:1.9,sd+i*7);yZig(p.x,p.y-40,q.x,q.y-40,a*(h?1:.7),h?3:1.5,sd+i*13+3);if(h||(sd+i)%5===0)yZig(p.x,p.y-100,q.x,q.y-18,a*.7,1.4,sd+i*5+1)}})}
  for(const q of f.fl)o.push({y:q.y+1,f:()=>glow('170,130,255',q.x,q.y-96,26,26,.55*f.on*(.7+.3*Math.sin(f.t*13+q.x)))})}};

// ===== Huyền Băng Trận: chậm dần rồi đóng băng =====
TRK.bang={
 tick(f,dt){const [N,D0]=TR_BG[f.q];f.tk-=dt;const hit=f.tk<=0;if(hit)f.tk=1;
  for(const b of BOARS.slice()){if(!trLive(b))continue;if(!trIn(f,b.x,b.y,1.02)){if(b.bgT>0)b.bgT=Math.max(0,b.bgT-dt*2);continue}
   const g=bLvN(b)-trLv(f),k=(b.tc?2:1)>f.p?.3:g<=0?1:Math.max(.4,1-.12*g);if(!(b.bgI>t0))b.bgT=(b.bgT||0)+dt*k*(.6+.4*f.sym);
   const sk=1-(.32+.34*Math.min(1,(b.bgT||0)/N))*k;if(!(b.slow>.35&&b.slowK<sk)){b.slow=.3;b.slowK=sk}
   if(b.bgT>=N){b.bgT=0;const D=phHold(b,D0,f.p,f.q);b.bgI=t0+D+3;if(D>.4){b.frz=b.frz0=D;b.iceT=Math.max(b.iceT||0,D);floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-30,t:1,s:'Đóng Băng!',c:'#bfeeff'});trGai(b.x,b.y+8,f,150*(b.sc||1),D+.5,9);if(ltNear(b,800))SFX.play('shatter')}}
   if(hit&&b.st!=='dead')trStrike(f,b,'bang',.22)}
  if(!(f.gT>0)){f.gT=.55;const [x,y]=trRan(f,.25,1);trGai(x,y,f,58+Math.random()*44,2.6,0)}else f.gT-=dt},
 ground(f,o){trNen(f,o,.2,1.1,'150,215,255');trMang(2,f,2.42,.62*o,0,1)},
 items(f,o){const n=Math.min(22,Math.round(f.R/11));f.gs=f.gs||[...Array(n)].map((_,i)=>[i/n*6.283+Math.random()*.2,.94+Math.random()*.1,60+Math.random()*46]);for(const [a,r,S] of f.gs){const x=f.cx+Math.cos(a)*f.R*r,y=f.cy+Math.sin(a)*f.R*r*TR_EK;if(inV(x,y,90))o.push({y,f:()=>tr2Fx(1,f.on<.5?0:Math.sin(f.t*1.3+a*3)>.8?2:1,f.c,x,y+4,S*Math.min(1,.4+f.on),f.on*.88)})}}};
const trGai=(x,y,f,S,D,dy)=>TRX.push({x,y,t:0,D,c:f.c,S,dy,fn:(e,k)=>{const s=e.t,l=e.D-s;tr2Fx(1,s<.12?0:l<.3?3:s<.4?2:1,e.c,e.x,e.y+4,e.S,l<.3?l*3.4:.92)}});

// ===== Dụ Yêu Trận: khói đỏ gọi yêu thú tới rồi làm chúng ngẩn người =====
const trDuF=b=>b.duF&&FORMS.includes(b.duF)&&b.duF.act?b.duF:null;
TRK.du={
 tick(f,dt){if((f.tk-=dt)>0)return;f.tk=1.1;const R=trLure(f.q,f.p),M=4+f.q+(f.p>1?2:0);let n=0;
  for(const b of BOARS){if(b.duM>t0&&trLive(b))n++;if(b.duF!==f)continue;if(!trLive(b)){b.duF=null;continue}
   if(trIn(f,b.x,b.y,1.04)){b.duF=null;if(b.di&&b.di.k==='du')b.di=null;b.duM=t0+[6,7,8,10][f.q];b.duI=b.duM+24;b.st='idle';b.tm=1;if(ltNear(b,800))floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1.3,s:'Mê mẩn mùi khói…',c:'#ffb0a0'});continue}
   n++;if(!b.di&&LT_FREE.test(b.st)&&!(b.pT>t0)&&!ltGo(b,scene,f.cx,f.cy,'du')){b.duF=null;b.duI=t0+15}}
  const C=BOARS.filter(b=>trLive(b)&&LT_FREE.test(b.st)&&!trDuF(b)&&!(b.duM>t0)&&!(b.duI>t0)&&!b.boss&&!trNoDu(b)&&!b.du&&!b.di&&!(b.lt&&f.p<2)&&!(b.pT>t0)&&bLvN(b)<=trLv(f)+1).map(b=>[b,Math.hypot(b.x-f.cx,(b.y-f.cy)*1.2)]).filter(q=>q[1]<R).sort((a,b)=>a[1]-b[1]);
  for(const [b] of C.slice(0,2)){if(n>=M)break;const a=Math.random()*6.283;if(ltGo(b,scene,f.cx+Math.cos(a)*f.R*.45,f.cy+Math.sin(a)*f.R*.45*TR_EK,'du')){b.duF=f;b.hid=0;n++;if(ltNear(b,900))floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1.2,s:'Đánh hơi thấy gì đó…',c:'#ffb0a0'})}else b.duI=t0+15}},
 brain(f,b,dt){if(!(b.duM>t0))return false;if(b.pT>t0||!trIn(f,b.x,b.y,1.3)){b.duM=0;return false}
  tcBase(b,dt);if(b.st==='dead')return true;b.st='idle';b.tm=1;b.hid=0;b.cd=Math.max(b.cd||0,.5);return true},
 ground(f,o){trNen(f,o,.24);const R=trLure(f.q,f.p);ctx.save();ctx.translate(f.cx,f.cy);ctx.scale(1,TR_EK);ctx.strokeStyle=f.c;for(let i=0;i<2;i++){const u=(f.t/2.8+i*.5)%1;ctx.globalAlpha=(1-u)*.42*o*Math.min(1,u*8);ctx.lineWidth=11-7*u;ctx.beginPath();ctx.arc(0,0,f.R+(R-f.R)*u,0,7);ctx.stroke()}ctx.restore()},
 items(f,o){const u=f.t%4.6,fr=u<.7?0:u<1.7?1:u<2.1?2:u<3.5?2:u<4.2?1:3,be=Math.max(0,Math.sin(f.t*2.25))**6;o.push({y:f.cy+2,f:()=>{glow('255,90,70',f.cx,f.cy-50,70+26*be,60+20*be,(.28+.4*be)*f.on);tr2Fx(3,fr,f.c,f.cx,f.cy+8,190+be*10,f.on*(trFlat(f,P.x,P.y)<60?.5:.92))}});
  for(const b of BOARS)if(b.duM>t0&&trLive(b)&&trIn(f,b.x,b.y,1.3))o.push({y:b.y+2,f:()=>tr2Fx(3,Math.floor(f.t*2+b.x)%2,f.c,b.x+6,b.y-70*(b.sc||1)-(b.h||0),58,.75*f.on)})}};
// đang mê khói mà ăn đòn thì đau hơn 25% rồi tỉnh; đang trên đường tới mà bị đánh thì bỏ mùi quay lại đánh
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B;if(b&&b.st!=='dead'&&!o.dot){if(b.duM>t0){d=Math.round(d*1.25);b.duM=0}if(b.duF){b.duF=null;if(b.di&&b.di.k==='du')b.di=null}}_h(d,o)}}

// ===== xen vào bộ não yêu thú, dọn dẹp khi trận tắt =====
{const _u=updateBoar;updateBoar=function(dt){const b=B;if(!FORMS.length||!trLive(b)){_u(dt);return}
 for(const f of FORMS){const K=TRK[f.k];if(K&&K.brain&&f.act&&f.s===scene&&f.on>.35&&K.brain(f,b,dt,_u))return}_u(dt)}}
function trDon(f){for(const b of BOARS){if(b.duF===f){b.duF=null;if(b.di&&b.di.k==='du')b.di=null}if(f.k==='du'&&b.duM>t0)b.duM=0;if(f.k==='vu'&&b.du&&b.du.vu)b.du=null;if(f.k==='bang')b.bgT=0}}
{const _e=trEnd;trEnd=function(f,w){_e(f,w);trDon(f)}}
{const _t=trToggle;trToggle=function(f){const a=f.act;_t(f);if(a&&!f.act)trDon(f)}}
{const _w=switchScene;switchScene=function(to){for(const f of FORMS)if(!f.home)trDon(f);_w(to)}}   // rời khu thì yêu thú ở lại hết mê, hết đấu nhau
