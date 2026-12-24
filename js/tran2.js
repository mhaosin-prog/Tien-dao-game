// Sáu trận pháp bổ sung: Hồi Xuân, Kim Cang Hộ, Mê Vụ, Dẫn Lôi, Huyền Băng, Dụ Yêu.
// Khung chung (cắm kỳ, bật tắt, độ bền, linh thạch, khắc trận) ở tran.js; ở đây chỉ có tác dụng và hình vẽ riêng của từng trận.
// Uy lực chỉ theo phẩm, chất lượng trận kỳ và độ cân của trận hình, không tính chỉ số người bày. Yêu thú tu vi cao hơn trận thì chịu ảnh hưởng ít hơn.
// Mỗi mục TRK: tick mỗi khung · brain xen vào bộ não yêu thú (trả về true là đã xử lý xong khung này) · ground vẽ dưới đất · items vẽ theo chiều sâu.
const T2={dome:{cx:.5,cy:.566,r:.408},cao:1.12,vk:.6,im:{}},trLv=f=>phLvN(f.p,f.q),TR_XX=/^(con|mac|xac)$/;
// T2.dome: tâm chân vòm và bán kính trong ô ảnh; T2.cao: kéo nửa trên cao thêm; T2.vk: phần sát thương mà vòm phải chịu
const trLive=b=>b.st!=='dead'&&!b.fake&&b.st!=='ken'&&!b.inv&&!b.gone;
// ===== ảnh xám đổi thành ảnh màu (trTo, tran.js): fx2.webp 8 hàng × 4 khung (0 sen, 1 băng, 2 sét, 3 khói dụ, 4 ma trơi, 5 mây sương, 6 vòm trúng đòn, 7 lá xoáy), mặt đất ở 0,92 chiều cao ô; lon.webp 2×2 (vòm, vòm nứt, băng dưới đất, vòng sương) =====
const trAnh=(k,f)=>{const I=T2.im[k]||(T2.im[k]=loadImg('tran/'+f+'.webp'));return I.complete&&I.naturalWidth?I:null};
function trF2(row,c){const key='f2'+row+c;if(TRT[key])return TRT[key];const I=trAnh('fx','fx2');return I?TRT[key]=trTo(I,0,row*256,1024,256,c,'ddqddsqd'[row]):null}
function tr2Fx(row,f,c,x,y,S,a=1,ay=.92,fl=0){const im=trF2(row,c);if(!im||a<=.01)return;ctx.save();ctx.globalAlpha*=Math.min(1,a);ctx.translate(x,y);if(fl)ctx.scale(-1,1);ctx.drawImage(im,f*256,0,256,256,-S/2,-S*ay,S,S);ctx.restore()}
// dãy khung [khung, giây bắt đầu], hai khung kề nhau tan vào nhau trong w giây
function tr2Seq(row,q,t,w,c,x,y,S,a=1,ay=.92){let i=0;while(i<q.length-1&&t>=q[i+1][1])i++;const n=q[i+1],d=n?n[1]-t:9;if(d>=w){tr2Fx(row,q[i][0],c,x,y,S,a,ay);return}const m=1-d/w;tr2Fx(row,q[i][0],c,x,y,S,a*Math.min(1,2-2*m),ay);tr2Fx(row,n[0],c,x,y,S,a*Math.min(1,2*m),ay)}
// tia sét trời: phần chạm đất giữ nguyên, phần thân kéo dài lên cho tới khỏi màn hình
function tr2Set(f,c,x,y,S,a=1){const im=trF2(2,c);if(!im||a<=.01)return;const u=.6,H=S*u*2,y1=y-S*(.92-u);ctx.save();ctx.globalAlpha*=Math.min(1,a);ctx.drawImage(im,f*256,256*u,256,256*(1-u),x-S/2,y1,S,S*(1-u));ctx.drawImage(im,f*256,0,256,256*u,x-S/2,y1-H,S,H+.6);ctx.restore()}
function trLon(i,c){const key='ln'+i+c;if(TRT[key])return TRT[key];const I=trAnh('lon','lon');return I?TRT[key]=trTo(I,(i%2)*640,(i>>1)*640,640,640,c,'vvqs'[i]):null}
const trRgb=c=>hexRgb(c).toString();
// nền sáng tròn dưới đất
function trNen(f,o,a,k=1.06,rgb=trRgb(f.c)){ctx.save();ctx.translate(f.cx,f.cy);ctx.scale(1,TR_EK);const R=f.R*k,g=ctx.createRadialGradient(0,0,R*.1,0,0,R);g.addColorStop(0,'rgba('+rgb+','+a*.55*o+')');g.addColorStop(.78,'rgba('+rgb+','+a*o+')');g.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();ctx.restore()}
function trMang(i,f,k,a,rot,sq){const im=trLon(i,f.c);if(!im||a<=.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(f.cx,f.cy);if(sq)ctx.scale(1,TR_EK);if(rot)ctx.rotate(rot);const S=f.R*k;ctx.drawImage(im,-S/2,-S/2,S,S);ctx.restore()}
const trRan=(f,a=.3,b=.95)=>{const v=Math.random()*6.283,r=f.R*(a+(b-a)*Math.sqrt(Math.random()));return [f.cx+Math.cos(v)*r,f.cy+Math.sin(v)*r*TR_EK]};
// chân cờ xếp theo vòng, dùng cho đường nối
const trVongKy=f=>f.fv||(f.fv=f.fl.slice().sort((a,b)=>Math.atan2((a.y-f.cy)/TR_EK,a.x-f.cx)-Math.atan2((b.y-f.cy)/TR_EK,b.x-f.cx)));

// ===== Hồi Xuân Trận =====
const TR_SEN=[[0,0],[1,.34],[2,.72],[3,1.52]],TR_LA=[[0,0],[1,.22],[2,.44],[3,.66],[0,1.1]];
TRK.hoi={
 tick(f,dt){const inn=trIn(f,P.x,P.y)&&P.ko<=0,need=inn&&P.hp<ST.hp;f.hu=Math.max(0,Math.min(1,(f.hu||0)+(need?dt*2.5:-dt*1.6)));
  if(inn){if(need){const h=Math.min(ST.hp-P.hp,trHeal(f.q,f.p)*(.45+.55*f.sym)*dt);P.hp+=h;f.hN=(f.hN||0)+h}
   if((f.hT=(f.hT||0)+dt)>=1){f.hT=0;if(f.hN>=1)floats.push({x:P.x+34,y:P.y-122,t:.9,s:'+'+trFm(f.hN),c:'#9fffa8'});f.hN=0;if(P.dots&&Object.keys(P.dots).length){P.dots=null;floats.push({x:P.x,y:P.y-160,t:1,s:'Xua độc, dập lửa',c:'#bfffc8'})}}}
  if((f.tk-=dt)<=0){f.tk=.6;const [x,y]=trRan(f,.4,.98);TRX.push({x,y,t:0,D:1.9,c:f.c,S:96+Math.random()*64,fn:(e,k)=>tr2Seq(0,TR_SEN,e.t,.16,e.c,e.x,e.y+4,e.S,Math.min(1,k*9,(1-k)*4))})}},
 ground(f,o){trNen(f,o,.2)},
 items(f,o){const near=trFlat(f,P.x,P.y)<70;o.push({y:near?Math.min(f.cy,P.y)-2:f.cy+1,f:()=>tr2Fx(0,f.on<.35?0:f.on<.7?1:2,f.c,f.cx,f.cy+16+Math.sin(f.t*1.7)*3,216+Math.sin(f.t*1.7)*6,f.on*.92)});   // đứng giữa trận thì đóa sen lớn nằm sau lưng, như tòa sen
  if(f.hu>.02)for(const s of [-1,1])o.push({y:P.y+s,f:()=>tr2Seq(7,TR_LA,f.t%1.1,.2,f.c,P.x,P.y+6,196,f.hu*(s<0?.95:.36),.8)})}};

// ===== Kim Cang Hộ Trận: vòm kín =====
// Vừa kích hoạt là hất văng mọi kẻ bên trong, trừ chủ trận nhãn (người bày trận). Từ đó thân xác, đòn đánh, chiêu thức từ ngoài đều dừng ở mặt vòm; muốn vào thì phải phá vỡ trận.
// Mỗi khung, sau khi mọi yêu thú đã đi xong, trKin đặt con nào lấn vào trong ra lại sát mép vòm, bất kể nó đang chạy, bay, độn thổ, dịch chuyển hay tung tuyệt kỹ.
const T2B={xa:44,vuon:46,qua:34,cao:50,nhen:50,coc:50,dieu:46,bao:50,con:30,heo:46,soi:48,da:44,mac:118,xac:96};   // nửa thân lúc đứng ngang, để đầu không thò vào vòm
const trVom=(x,y)=>{for(const f of FORMS)if(f.k==='kim'&&f.act&&f.s===scene&&trIn(f,x,y,1.05))return f;return null},trDome=()=>trVom(P.x,P.y);
plKin=function(){return !LTS.o&&!!trDome()};kinAt=function(x,y){return !!trVom(x,y)};
const trGoc=(f,x,y)=>Math.atan2((y-f.cy)/TR_EK,x-f.cx),trGon=(f,a)=>{if(f.W.length<9)f.W.push({a,t:0})},trLech=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const trVe=(f,b,a)=>f.R*1.05+4+(12+(T2B[tcSp(b)]||46)*Math.abs(Math.cos(a)))*Math.min(1.8,b.sc||1);   // khoảng cách gần tâm nhất mà con b được đứng ở hướng a
// chỗ đứng ngoài vòm gần hướng a nhất mà không vướng cây đá: quanh hướng cũ trước, rồi lùi xa dần, cuối cùng mới tìm khắp vòng; g: lùi thêm ra
function trCho(f,b,a,g=0){const thu=(v,r)=>{const n=trVe(f,b,v)+g+r,x=f.cx+Math.cos(v)*n,y=f.cy+Math.sin(v)*n*TR_EK;return walkOK(x,y,1)?[x,y,v,n]:null};let q;
 for(let r=0;r<11;r++)for(let i=0;i<13;i++)if(q=thu(a+(i&1?1:-1)*Math.ceil(i/2)*.17,r*32))return q;
 for(let r=0;r<16;r+=2)for(let i=0;i<24;i++)if(q=thu(a+(i&1?1:-1)*Math.ceil(i/2)*.262,r*32))return q;
 const n=trVe(f,b,a)+g;return [f.cx+Math.cos(a)*n,f.cy+Math.sin(a)*n*TR_EK,a,n]}
// lúc vừa bật trận: hất văng
function trHat(f){let n=0;for(const b of BOARS){if(b.st==='dead'||b.gone)continue;const d=trFlat(f,b.x,b.y),a=d>6?trGoc(f,b.x,b.y):Math.random()*6.283;if(d>=trVe(f,b,a))continue;const q=trCho(f,b,a,34);n++;
  b.ki={f,t:0,d,a,v:trLech(q[2],a),n:q[3]};b.hid=0;b.di=null;b.du=null;b.kb=0;b.fl=.16;if(b.yt==='mac')b.zy=0;
  if(b.yt!=='xac'&&b.st!=='tk'&&b.st!=='ken'){b.st='chase';b.tt=0;b.jz=0;b.inv=0;b.cd=Math.max(b.cd||0,1);b.stun=Math.max(b.stun||0,b.boss||b.tc?.5:1)}
  if(n<7)floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1.1,s:'Bật ra!',c:'#ffe9a0'})}
 kpWave(f.cx,f.cy,f.R*1.75,'#ffe27a',{lw:28,L:.5});kpFlash(f.cx,f.cy-30,f.R*1.5,'#ffe27a',.25,.8);for(let i=0;i<12;i++)dust(f.cx+Math.cos(i*.524)*f.R,f.cy+Math.sin(i*.524)*f.R*TR_EK,2,Math.cos(i*.524)*120,Math.sin(i*.524)*70,40,1.3);if(n){shake(7,.35);SFX.play('hitH')}}
// làn đánh e chạm vòm ở khoảng cách nào tính từ gốc làn: 0 là gốc nằm trong vòm, −1 là không chạm
function trCat(f,x,y,a,L){const R=f.R*1.05,c=Math.cos(a),s=Math.sin(a)/TR_EK,X=x-f.cx,Y=(y-f.cy)/TR_EK,A=c*c+s*s,q=X*c+Y*s,C=X*X+Y*Y-R*R,D=q*q-A*C;if(C<0)return 0;if(D<=0||q>=0)return -1;const u=(-q-Math.sqrt(D))/A;return u<L?u:-1}
// chiêu thức nhắm vào trong vòm: không hình thành được bên trong, sức mạnh dội vào mặt vòm (kz chờ tới đúng lúc nổ)
function trQuet(f,dt){const R=f.R*1.05,In=(x,y)=>trFlat(f,x,y)<R,K=f.kz||(f.kz=[]),doi=(b,d,t)=>{if(b&&d>0)K.push({b,d,t})};
 for(let i=YP.length-1;i>=0;i--){const p=YP[i],q=p.t/p.D,x=p.sx+(p.x-p.sx)*q,y=p.sy+(p.y-p.sy)*q;if(!In(x,y))continue;YP.splice(i,1);doi(p.b,p.dmg||p.b.atk*.5,0);trGon(f,trGoc(f,x,y));kpBurst('tan',x,y-40,8,200,{r:20})}
 for(let i=UZ.length-1;i>=0;i--){const e=UZ[i];if(e.go)continue;if(e.k==='c'){if(In(e.x,e.y)){UZ.splice(i,1);if(e.m>.1)doi(e.b,e.b.atk*e.m,e.W-e.t)}}
  else if(e.kc!==f){e.kc=f;const u=trCat(f,e.x,e.y,e.a,e.L);if(u<0)continue;if(e.m>.1)doi(e.b,e.b.atk*e.m,e.W-e.t+(e.v?u/e.v:0));if(u<50)UZ.splice(i,1);else e.L=u}}   // làn dài thì cụt lại ở mặt vòm
 for(let i=UB.length-1;i>=0;i--){const e=UB[i];if(e.t<=0||!In(e.x,e.y))continue;UB.splice(i,1);kpBurst('tan',e.x,e.y-20,5,200,{r:20});if(e.k==='ho'){trGon(f,trGoc(f,e.x,e.y));doi(e.b,e.b.atk*e.m*.5,0)}}
 for(let i=TCX.length-1;i>=0;i--){const e=TCX[i];if(e.k!=='nut'||e.go||e.nd||!e.b||e.b.x===undefined||e.kc===f)continue;const n=In(e.x,e.y);if(!n&&trCat(f,e.b.x,e.b.y,Math.atan2(e.y-e.b.y,e.x-e.b.x),Math.hypot(e.x-e.b.x,e.y-e.b.y))<=0){e.kc=f;continue}TCX.splice(i,1);if(n)doi(e.b,e.b.atk*e.m,e.W-e.t)}   // đất nứt lan tới vòm thì tắt, phía sau vòm được che
 for(let i=MSK.length-1;i>=0;i--){const e=MSK[i];if(e.k!=='spike'&&e.k!=='fall'||e.g.hit&&e.k==='fall')continue;const n=In(e.x,e.y);if(!n&&!e.g.kin)continue;MSK.splice(i,1);if(e.k==='spike')e.g.kin=1;if(n)doi(e.src,e.dmg,e.k==='fall'?FALL_PRE+.3-e.t:.1-e.t)}
 for(const L of [YZ,MZ])for(let i=L.length-1;i>=0;i--)if(In(L[i].x,L[i].y))L.splice(i,1);
 for(let i=MB.length-1;i>=0;i--){const m=MB[i];if(m.t<m.D*.72||!In(m.x,m.y))continue;MB.splice(i,1);doi(m.b,m.b.atk*.75,0)}
 for(let i=K.length-1;i>=0;i--){const z=K[i];if((z.t-=dt)>0)continue;K.splice(i,1);if(z.b.st==='dead')continue;trDmg(f,z.b,z.d*T2.vk);trGon(f,trGoc(f,z.b.x,z.b.y)+(Math.random()-.5)*.9);if(!(f.sT>t0)){f.sT=t0+.14;if(Math.hypot(P.x-f.cx,P.y-f.cy)<900){SFX.play('hitH');shake(2.5,.12)}}}}
const TR_LAO=/^(rush|bdash|qdive|cpounce|pounce|ddive)$/,TR_YEN=/^(idle|move|hide|ken|home|fear)$/;
// không cho lọt: đặt lại sát mép vòm
function trKin(dt){for(const f of FORMS){if(f.k!=='kim'||!f.act||f.s!==scene)continue;trQuet(f,dt);const out=!trDome();
 for(const b of BOARS){if(b.st==='dead'||b.gone){b.ki=null;continue}const k=b.ki;
  if(k&&k.f===f){k.t+=dt;const u=Math.min(1,k.t/.46),e=1-(1-u)**2.4,a=k.a+k.v*e,n=k.d+(k.n-k.d)*e;b.x=f.cx+Math.cos(a)*n;b.y=f.cy+Math.sin(a)*n*TR_EK;if(b.st!=='tk')b.jz=u<1?Math.sin(u*Math.PI)*52:0;if(u>=1){b.ki=null;b.kiA=a;b.kiH=0;if(ltNear(b,800))dust(b.x,b.y,5,0,0,70,1.2)}b.krx=b.x;b.kry=b.y;continue}
  const d=trFlat(f,b.x,b.y),a0=trGoc(f,b.x,b.y),rx=b.x,ry=b.y;let a=a0;
  if(d>=trVe(f,b,a0)){const qua=b.kiH&&Math.abs(trLech(a0,b.kiA))>.7&&Math.hypot(rx-b.krx,ry-b.kry)<260;if(!qua){b.kiA=a0;b.kiH=0;b.krx=rx;b.kry=ry;if(d<f.R*1.05+260&&walkOK(rx,ry,1)){b.kgx=rx;b.kgy=ry}continue}a=b.kiA}   // chiêu lao xuyên qua bên kia thì vẫn bị giữ lại bên này
  else if(d<f.R*.72&&b.kiA!==undefined)a=b.kiA;
  const T=b.du?b.du.o:b.di&&b.di.path?b.di.path[Math.min(b.di.i,b.di.path.length-1)]:out?P:null;if(T&&(b.st==='chase'||b.st==='move')){const z=trLech(trGoc(f,T.x??T[0],T.y??T[1]),a);a+=Math.sign(z)*Math.min(Math.abs(z),170*dt/trVe(f,b,a))}   // đích ở phía bên kia thì men theo vòm mà đi
  const n=trVe(f,b,a);let x=f.cx+Math.cos(a)*n,y=f.cy+Math.sin(a)*n*TR_EK;if(!(b.inv||b.st==='tk'||YFLY[b.yt])&&!walkOK(x,y,1)){const g=b.kgx===undefined?0:trGoc(f,b.kgx,b.kgy);if(b.kgx!==undefined&&Math.hypot(b.kgx-x,b.kgy-y)<260&&trFlat(f,b.kgx,b.kgy)>=trVe(f,b,g)&&walkOK(b.kgx,b.kgy,1)){x=b.kgx;y=b.kgy;a=g}else{const q=trCho(f,b,a);x=q[0];y=q[1];a=q[2];b.kgx=x;b.kgy=y}}   // vướng cây đá: đứng lại chỗ trống gần nhất vừa đứng
  b.x=x;b.y=y;b.kiA=a;b.kiH=1;b.krx=rx;b.kry=ry;if(b.kb>0)b.kb=0;
  if(b.inv||TR_YEN.test(b.st))continue;const lao=TR_LAO.test(b.st);if(lao||!(b.kiT>t0)){b.kiT=t0+.6;if(lao||b.st==='tk')trGon(f,a)}
  if(lao){b.st='chase';b.cd=Math.max(b.cd||0,.9);b.jz=0;if(!b.tc)b.stun=Math.max(b.stun||0,.45);trDmg(f,b,b.atk*T2.vk);if(ltNear(b,700))SFX.play('hitH')}else if(b.st==='tk')trDmg(f,b,b.atk*T2.vk)}}}
{const _w=updateWolves;updateWolves=function(dt){_w(dt);if(FORMS.length)trKin(dt)}}
TRK.kim={
 tick(f,dt){f.on=Math.min(1,f.on+dt*2)},
 // chủ trận ở trong vòm: yêu thú áp sát thì lấy mặt vòm trước mặt làm mục tiêu, cào cắn vào đó. Loài bay lượn, giữ khoảng cách thì vẫn nhắm người, đòn dội vào vòm
 brain(f,b,dt,_u){if(b.ki||b.du||b.tk||b.fake||b.st==='tkm'||P.ko>0||TR_YEN.test(b.st)||/^(qua|dieu|cao|mac|xac)$/.test(b.yt||'')||!trIn(f,P.x,P.y,1.05))return false;const a=trGoc(f,b.x,b.y),d=trFlat(f,b.x,b.y),L=trVe(f,b,a);if(d>L+70)return false;
  const o=b.kiO||(b.kiO={st:'vom'}),t=d<L+14?d-44:f.R*1.05;o.vom=f;o.x=f.cx+Math.cos(a)*t;o.y=f.cy+Math.sin(a)*t*TR_EK;ltSwap(b,o,()=>_u(dt));return true},
 ground(f,o){trNen(f,o,.16,1.1)},
 items(f,o){o.push({y:f.cy+f.R*TR_EK+4,f:()=>{const im=trLon(f.hp<f.hm*.35?1:0,f.c),D=T2.dome,e=1-(1-f.on)**3,S=f.R*1.05/D.r*(.55+.45*e);if(im){const u=im.height*D.cy,H=S*D.cy*T2.cao,rx=S*D.r,h=rx*T2.cao,G=ctx.createRadialGradient(f.cx,f.cy-h*.3,rx*.15,f.cx,f.cy-h*.2,rx*1.08);ctx.save();ctx.globalAlpha*=f.on;
    G.addColorStop(0,'rgba(255,226,122,.03)');G.addColorStop(.7,'rgba(255,214,90,.13)');G.addColorStop(1,'rgba(255,200,60,'+(f.sh>0?.46:.34)+')');ctx.fillStyle=G;ctx.beginPath();ctx.ellipse(f.cx,f.cy,rx,h,0,Math.PI,6.2832);ctx.ellipse(f.cx,f.cy,rx,rx*TR_EK,0,0,Math.PI);ctx.fill();   // thân vòm như kính vàng
    ctx.globalAlpha*=Math.min(1,.82+.06*Math.sin(f.t*2.2)+(f.sh>0?.12:0));ctx.drawImage(im,0,0,im.width,u,f.cx-S*D.cx,f.cy-H,S,H+.5);ctx.drawImage(im,0,u,im.width,im.height-u,f.cx-S*D.cx,f.cy,S,S*(1-D.cy));ctx.restore()}
   for(const w of f.W){const sn=Math.sin(w.a);tr2Fx(6,Math.min(3,Math.floor(w.t/.1)),'#fff0b4',f.cx+Math.cos(w.a)*f.R*.93,f.cy+sn*f.R*.93*TR_EK-(sn<0?f.R*.4:36),178,1-w.t*1.7,.5)}}})}};
{const _h=hurtPlayer;hurtPlayer=function(d,x,y){if(!LTS.o&&AO.sw!==1&&P.ko<=0){const f=trDome(),b=B;if(f){if(b&&b.st){trDmg(f,b,d*T2.vk);trGon(f,trGoc(f,b.x,b.y))}if(!(f.sT>t0)){f.sT=t0+.12;SFX.play('hit')}return}}return _h(d,x,y)}}
{const _l=ltHurt;ltHurt=function(b,o,d){if(!o||!o.vom)return _l(b,o,d);const f=o.vom;trDmg(f,b,d*T2.vk);trGon(f,trGoc(f,o.x,o.y));if(!(f.sT>t0)&&ltNear(b,700)){f.sT=t0+.12;SFX.play('hit')}}}
{const _l=yLand;yLand=function(p){const f=trVom(p.x,p.y);if(!f){_l(p);return}trDmg(f,p.b,(p.dmg||p.b.atk*.5)*T2.vk);trGon(f,trGoc(f,p.sx,p.sy));kpBurst('tan',p.x,p.y-40,8,200,{r:20})}}
{const _w=plWeb;plWeb=function(...a){if(plKin())return;_w(...a)}}{const _d=plDot;plDot=function(...a){if(plKin())return;_d(...a)}}

// ===== Mê Vụ Trận: yêu thú trong sương mất dấu người, gặp nhau thì cắn xé =====
// phần thời gian bị mê: tu vi không hơn trận thì mê hẳn, hơn trận thì lúc tỉnh lúc mê; vừa bị người chơi đánh trúng thì tỉnh khoảng 2,5 giây
const trMe=(f,b)=>{if(b.pT>t0+2.5||TR_XX.test(b.yt||''))return false;const g=bLvN(b)-trLv(f);let k=(b.tc?2:1)>f.p?.22:g<=0?1:Math.max(.25,1-.15*g);if(b.boss&&!b.tc)k*=.6;if(k>=1)return true;if(b.vsd===undefined)b.vsd=Math.random()*5;return (t0+b.vsd)%5<k*5};
const trNoDu=b=>b.guard||b.canh||b.ev||TR_XX.test(b.yt||'');   // loài không có bộ não đấu nhau: chỉ đi lạc
// vòng sương tách hai nửa: nửa sau nằm sau lưng yêu thú, nửa trước đè lên, nên trông như bức tường sương vây quanh
function trLonN(c,s){const key='vs'+s+c;if(TRT[key])return TRT[key];const im=trLon(3,c);if(!im)return null;const o=mkC(640,352),g=o.getContext('2d'),l=g.createLinearGradient(0,s>0?0:288,0,s>0?64:352);g.drawImage(im,0,s>0?-288:0);l.addColorStop(0,s>0?'rgba(0,0,0,0)':'#000');l.addColorStop(1,s>0?'#000':'rgba(0,0,0,0)');g.globalCompositeOperation='destination-in';g.fillStyle=l;g.fillRect(0,0,640,352);return TRT[key]=o}
function trVongS(f,s,a){const im=trLonN(f.c,s);if(!im||a<=.01)return;const S=f.R*2.9*(1+.018*Math.sin(f.t*.9));ctx.save();ctx.globalAlpha*=a;ctx.drawImage(im,f.cx-S/2,s>0?f.cy-S*.05:f.cy-S/2,S,S*.55);ctx.restore()}
TRK.vu={
 tick(f,dt){if((f.tk-=dt)>0)return;f.tk=.5;const L=BOARS.filter(b=>trLive(b)&&trIn(f,b.x,b.y));for(const b of L){if(b.du||trNoDu(b)||b.st==='tk'||!trMe(f,b))continue;const o=L.filter(q=>q!==b&&!trNoDu(q)&&!(q.tc&&!b.tc)).sort((p,q)=>Math.hypot(p.x-b.x,p.y-b.y)-Math.hypot(q.x-b.x,q.y-b.y))[0];if(!o)continue;b.du={o,t:0,vu:1};b.di=null;if(LT_FREE.test(b.st)){b.st='chase';b.hid=0}}},
 brain(f,b,dt,_u){const inn=trIn(f,b.x,b.y,1.02);if(b.du&&b.du.vu&&(!inn||!trMe(f,b)))b.du=null;if(!inn||b.du||!trMe(f,b))return false;
  let v=b.vuP;if(!v||t0>v.T||Math.hypot(v.x-b.x,v.y-b.y)<52){const [x,y]=trRan(f,.1,.82);v=b.vuP={x,y,st:'dead',T:t0+2+Math.random()*1.6}}
  if(LT_FREE.test(b.st)){b.st='chase';b.hid=0}if(!(b.vuS>t0)){b.vuS=t0+2.4+Math.random()*2;if(ltNear(b,700))floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1.1,s:'???',c:'#dccbff'})}
  ltSwap(b,v,()=>_u(dt));return true},
 ground(f,o){trNen(f,o,.4,1.16,'62,46,112')},
 items(f,o){const fg=f.fg||(f.fg=[...Array(Math.round(9+f.R/22))].map((_,i)=>({a:Math.random()*6.283,r:i%3?.55+Math.random()*.5:Math.random()*.6,v:(Math.random()<.5?-1:1)*(.05+Math.random()*.09),s:.8+Math.random()*.5,c:i%4,p:Math.random()*6})));
  for(const q of fg){const a=q.a+f.t*q.v,x=f.cx+Math.cos(a)*f.R*q.r,y=f.cy+Math.sin(a)*f.R*q.r*TR_EK;if(!inV(x,y,160))continue;o.push({y:y+20,f:()=>tr2Fx(5,q.c,f.c,x,y+20+Math.sin(f.t*.8+q.p)*5,230*q.s,f.on*(.5+.14*Math.sin(f.t*.9+q.p)),.92,q.v<0)})}
  for(let i=0;i<4;i++){const a=f.t*(i%2?.5:-.38)+i*1.7,r=f.R*(.4+.34*Math.sin(f.t*.33+i*2)),x=f.cx+Math.cos(a)*r,y=f.cy+Math.sin(a)*r*TR_EK;o.push({y,f:()=>{const z=y-28+Math.sin(f.t*2+i)*7;glow('150,120,255',x,z-14,38,38,.42*f.on);tr2Fx(4,Math.floor(f.t*7+i)%4,i%2?'#8fbcff':'#bf96ff',x,z,112,f.on*.95)}})}
  o.push({y:f.cy-f.R*TR_EK*.75,f:()=>trVongS(f,-1,.85*f.on)},{y:f.cy+f.R*TR_EK+6,f:()=>trVongS(f,1,.8*f.on)})}};

// ===== Dẫn Lôi Trận: dây sét giữa các cây kỳ, thêm tia trời =====
function trSeg(x,y,a,b){const ax=a.x,ay=a.y/TR_EK,dx=b.x-ax,dy=b.y/TR_EK-ay,L=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((x-ax)*dx+(y/TR_EK-ay)*dy)/L));return Math.hypot(ax+dx*u-x,ay+dy*u-y/TR_EK)}
const trSet=(b,S,c)=>TRX.push({x:b.x,y:b.y+4,t:0,D:.5,S,c,dy:3,fn:(e,k)=>k<.1||k>=.74?tr2Fx(2,k<.1?0:3,e.c,e.x,e.y+4,e.S,k>.8?(1-k)*5:1):tr2Set(k<.38?1:2,e.c,e.x,e.y+4,e.S)});
function trGiat(f,b,m,D){trStrike(f,b,'loi',m);if(b.st==='dead')return;const h=phHold(b,D,f.p,f.q);if(h>.15)b.par=Math.max(b.par||0,h)}
TRK.loi={
 tick(f,dt){const A=trVongKy(f),n=A.length;f.eg=f.eg||A.map(()=>0);for(let i=0;i<n;i++)if(f.eg[i]>0)f.eg[i]-=dt;
  for(const b of BOARS.slice()){if(!trLive(b)||b.zpT>t0||trFlat(f,b.x,b.y)>f.R*1.3)continue;for(let i=0;i<n;i++)if(trSeg(b.x,b.y,A[i],A[(i+1)%n])<22+12*(b.sc||1)){b.zpT=t0+.9;f.eg[i]=.32;trGiat(f,b,TR_LK[0],.45);TRX.push({x:b.x,y:b.y,t:0,D:.3,c:f.c,dy:2,fn:(e,k)=>tr2Fx(2,k<.6?0:3,e.c,e.x,e.y+2,190,1-k*.7)});if(ltNear(b,800))SFX.play('crack');break}}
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
   if(b.bgT>=N){b.bgT=0;const D=phHold(b,D0,f.p,f.q);b.bgI=t0+D+3;if(D>.4){b.frz=b.frz0=D;b.iceT=Math.max(b.iceT||0,D);floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-30,t:1,s:'Đóng Băng!',c:'#bfeeff'});trGai(b.x,b.y+14,f,116*(b.sc||1),D+.5,11);if(ltNear(b,800))SFX.play('shatter')}}
   if(hit&&b.st!=='dead')trStrike(f,b,'bang',.22)}
  if(!(f.gT>0)){f.gT=.55;const [x,y]=trRan(f,.25,1);trGai(x,y,f,62+Math.random()*50,2.6,0)}else f.gT-=dt},
 ground(f,o){trNen(f,o,.2,1.1,'150,215,255');trMang(2,f,2.86,.8*o,0,1)},
 items(f,o){const n=Math.min(18,Math.round(f.R/13));f.gs=f.gs||[...Array(n)].map((_,i)=>[i/n*6.283+Math.random()*.2,.95+Math.random()*.1,70+Math.random()*46]);for(const [a,r,S] of f.gs){const x=f.cx+Math.cos(a)*f.R*r,y=f.cy+Math.sin(a)*f.R*r*TR_EK;if(inV(x,y,90))o.push({y,f:()=>tr2Fx(1,f.on<.5?0:Math.sin(f.t*1.3+a*3)>.8?2:1,f.c,x,y+4,S*Math.min(1,.4+f.on),f.on*.88)})}}};
const trGai=(x,y,f,S,D,dy)=>TRX.push({x,y,t:0,D,c:f.c,S,dy,fn:(e,k)=>{const s=e.t,l=e.D-s;tr2Fx(1,s<.12?0:l<.3?3:s<.24?1:2,e.c,e.x,e.y+4,e.S,l<.3?l*3.4:.94)}});

// ===== Dụ Yêu Trận: khói đỏ gọi yêu thú tới rồi làm chúng ngẩn người =====
const trDuF=b=>b.duF&&FORMS.includes(b.duF)&&b.duF.act?b.duF:null;
const TR_KH=[[0,0],[1,.7],[2,1.5],[3,4.1],[0,5]];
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
 items(f,o){const be=Math.max(0,Math.sin(f.t*2.25))**6;o.push({y:f.cy+2,f:()=>{glow('255,90,70',f.cx,f.cy-50,70+26*be,60+20*be,(.28+.4*be)*f.on);tr2Seq(3,TR_KH,f.t%5,.32,f.c,f.cx,f.cy+8,236+be*12,f.on*(trFlat(f,P.x,P.y)<60?.45:.94))}});
  for(const b of BOARS)if(b.duM>t0&&trLive(b)&&trIn(f,b.x,b.y,1.3))o.push({y:b.y+2,f:()=>tr2Fx(3,Math.floor(f.t*2+b.x)%2,f.c,b.x+6,b.y-66*(b.sc||1)-(b.h||0),84,.8*f.on)})}};
// đang mê khói mà ăn đòn thì đau hơn 25% rồi tỉnh; đang trên đường tới mà bị đánh thì bỏ mùi quay lại đánh
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B;if(b&&b.st!=='dead'&&!o.dot){if(b.duM>t0){d=Math.round(d*1.25);b.duM=0}if(b.duF){b.duF=null;if(b.di&&b.di.k==='du')b.di=null}}_h(d,o)}}

// ===== xen vào bộ não yêu thú, dọn dẹp khi trận tắt =====
{const _u=updateBoar;updateBoar=function(dt){const b=B;if(!FORMS.length||!trLive(b)){_u(dt);return}
 for(const f of FORMS){const K=TRK[f.k];if(K&&K.brain&&f.act&&f.s===scene&&(f.on>.35||f.k==='kim')&&K.brain(f,b,dt,_u))return}_u(dt)}}
function trDon(f){for(const b of BOARS){if(b.ki&&b.ki.f===f)b.ki=null;if(f.k==='kim')b.kiH=0;if(b.duF===f){b.duF=null;if(b.di&&b.di.k==='du')b.di=null}if(f.k==='du'&&b.duM>t0)b.duM=0;if(f.k==='vu'&&b.du&&b.du.vu)b.du=null;if(f.k==='bang')b.bgT=0}}
{const _e=trEnd;trEnd=function(f,w){_e(f,w);trDon(f)}}
{const _t=trToggle;trToggle=function(f){const a=f.act;_t(f);if(a&&!f.act)trDon(f);if(!a&&f.act&&f.k==='kim')trHat(f)}}
{const _w=switchScene;switchScene=function(to){for(const f of FORMS)if(!f.home)trDon(f);_w(to)}}   // rời khu thì yêu thú ở lại hết mê, hết đấu nhau
// nạp ảnh và đổi màu sẵn ngay lúc bắt đầu cắm kỳ, để khi bật trận không bị khựng. l: mảng lớn, f: hàng hiệu ứng, kèm màu nếu khác màu trận
const TR_NAP={hoi:['f0','f7'],kim:['l0','f6#fff0b4','l1'],vu:['l3','f5','f4#8fbcff','f4#bf96ff'],loi:['f2'],bang:['l2','f1'],du:['f3']};
function trNap(k){const c=TRD[k].c;trHinh(TRD[k].h,c);(TR_NAP[k]||[]).forEach((q,i)=>{let n=0;const go=()=>{const r=+q[1],m=q.slice(2)||c;if(!(q[0]==='f'?trF2(r,m):trLon(r,m))&&++n<80)setTimeout(go,250)};setTimeout(go,150+i*120)})}
{const _d=trDeploy;trDeploy=function(id){const r=_d(id);if(r)trNap(ITEMS[id].trk.k);return r}}
