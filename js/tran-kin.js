// Trận pháp kín: như trong truyện, trận đã khởi thì trong ngoài cách biệt, muốn qua phải phá vỡ trận. Chủ trận nhãn, tức người bày trận, ra vào tự do.
//  · Kim Cang Hộ Trận: vòm kín. Vừa bật là hất văng mọi kẻ bên trong, từ đó không ai vào được.
//  · Khốn, Ngũ Hành Sát, Mê Vụ, Dẫn Lôi, Huyền Băng (TRF.vay): trận vây. Ngoài vào được, đã bước qua vách thì bị giữ luôn, không ra được nữa.
// Không chỉ thân xác: đòn đánh, chiêu thức, hiệu ứng khống chế cũng dừng ở vách trận và trừ vào độ bền trận.
// Cách làm: mỗi khung, sau khi mọi yêu thú đã đi xong (cuối updateWolves), con nào vượt vách thì đặt lại sát vách, bất kể nó đang chạy, bay, độn thổ, dịch chuyển hay tung tuyệt kỹ.
const T2B={xa:44,vuon:46,qua:34,cao:50,nhen:50,coc:50,dieu:46,bao:50,con:30,heo:46,soi:48,da:44,mac:118,xac:96};   // nửa thân lúc đứng ngang, để đầu và đuôi không thò qua vách
const trGoc=(f,x,y)=>Math.atan2((y-f.cy)/TR_EK,x-f.cx),trGon=(f,a)=>{if(f.W.length<9)f.W.push({a,t:0})},trLech=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const trThan=(b,a)=>4+(12+(T2B[tcSp(b)]||46)*Math.abs(Math.cos(a)))*Math.min(1.8,b.sc||1),trVayF=f=>!!TRD[f.k].vay&&f.act&&f.s===scene;
const trVk=f=>f.k==='kim'?.6:.25;   // vách trận phải chịu mấy phần sát thương: vòm hộ thân mỏng mà cứng, vách vây có cả trận hình đỡ cùng
// vách trận ở hướng a cách tâm bao xa. Dẫn Lôi: theo rào sét nối các cờ (s: trả về số thứ tự đoạn rào); các trận khác: theo vòng tròn qua chân cờ
function trVach(f,a,s){if(f.k==='kim')return f.R*1.05;if(f.k!=='loi')return f.R;const A=trVongKy(f),c=Math.cos(a),n=Math.sin(a);for(let i=0;i<A.length;i++){const p=A[i],q=A[(i+1)%A.length],x=p.x-f.cx,y=(p.y-f.cy)/TR_EK,u=q.x-p.x,v=(q.y-p.y)/TR_EK,D=c*v-n*u;if(Math.abs(D)<1e-6)continue;const t=(x*v-y*u)/D,k=(x*n-y*c)/D;if(t>0&&k>=-.001&&k<=1.001)return s?i:t}return s?0:f.R}
const trToi=(v,b,a)=>Math.max(Math.min(v.yn,trVach(v.f,a)*.985),trVi(v.f,b,a));   // con b đang bị trận v.f giữ thì xa tâm nhất là bao nhiêu (đang bị kéo vào thì còn được chắn ngang vách một lúc)
const trNgoai=(f,x,y)=>trFlat(f,x,y)>trVach(f,trGoc(f,x,y));
const trVe=(f,b,a)=>trVach(f,a)+trThan(b,a),trVi=(f,b,a)=>Math.max(f.R*.2,trVach(f,a)-trThan(b,a));   // con b đứng ngoài vách thì gần tâm nhất là bao nhiêu · đứng trong thì xa tâm nhất là bao nhiêu
const trVom=(x,y)=>{for(const f of FORMS)if(f.k==='kim'&&f.act&&f.s===scene&&!trNgoai(f,x,y))return f;return null},trDome=()=>trVom(P.x,P.y);   // điểm này, người chơi đang ở trong vòm nào
// b.vs: các trận đang giữ con b (bày chồng nhau thì nhiều trận cùng giữ). yn: đang đứng chắn ngang vách, bị kéo dần vào, giờ còn cách tâm bao xa
const trBi=(b,f)=>!!b&&!!b.vs&&b.vs.some(v=>v.f===f);
const trGiam=(b,x,y)=>{if(!b||!b.vs)return null;let g=null,m=1e9;for(const {f} of b.vs){if(!FORMS.includes(f)||!trVayF(f)||!trNgoai(f,x,y))continue;const q=b.vs.length<2?0:trVach(f,trGoc(f,b.x,b.y))-trFlat(f,b.x,b.y);if(q<m){m=q;g=f}}return g};   // con b đang bị vây, còn điểm này ở ngoài vách: trả về vách gần b nhất
plKin=function(b){return !LTS.o&&!!(trDome()||trGiam(b,P.x,P.y))};kinAt=function(x,y,b){return !!(trVom(x,y)||trGiam(b,x,y))};
// vách trận đỡ một đòn của b ở hướng a
function trDo(f,b,d,a){if(b&&b.st){trDmg(f,b,d*trVk(f));trGon(f,a)}if(!(f.sT>t0)){f.sT=t0+.12;if(Math.hypot(P.x-f.cx,P.y-f.cy)<900)SFX.play('hit')}}
// ===== lúc vừa bật trận =====
// chỗ đứng ngoài vòm gần hướng a nhất mà không vướng cây đá: quanh hướng cũ trước, rồi lùi xa dần, cuối cùng mới tìm khắp vòng; g: lùi thêm ra
function trCho(f,b,a,g=0){let q;for(let vay=b.vs?1:0;vay>=0;vay--){const thu=(v,r)=>{const n=trVe(f,b,v)+g+r,x=f.cx+Math.cos(v)*n,y=f.cy+Math.sin(v)*n*TR_EK;return walkOK(x,y,1)&&!(vay&&trGiam(b,x,y))?[x,y,v,n]:null};
 for(let r=0;r<11;r++)for(let i=0;i<13;i++)if(q=thu(a+(i&1?1:-1)*Math.ceil(i/2)*.17,r*32))return q;
 for(let r=0;r<16;r+=2)for(let i=0;i<24;i++)if(q=thu(a+(i&1?1:-1)*Math.ceil(i/2)*.262,r*32))return q}
 const n=trVe(f,b,a)+g;return [f.cx+Math.cos(a)*n,f.cy+Math.sin(a)*n*TR_EK,a,n]}
// tương tự nhưng ở phía trong vách
function trChoT(f,b,a){for(let r=0;r<12;r++)for(let i=0;i<17;i++){const v=a+(i&1?1:-1)*Math.ceil(i/2)*.2,n=Math.max(0,trVi(f,b,v)-r*22),x=f.cx+Math.cos(v)*n,y=f.cy+Math.sin(v)*n*TR_EK;if(walkOK(x,y,1))return [x,y,v]}return null}
// Kim Cang: hất văng
function trHat(f){let n=0;for(const b of BOARS){if(b.st==='dead'||b.gone)continue;const d=trFlat(f,b.x,b.y),a=d>6?trGoc(f,b.x,b.y):Math.random()*6.283;if(d>=trVe(f,b,a))continue;const q=trCho(f,b,a,34);n++;
  b.ki={f,t:0,d,a,v:trLech(q[2],a),n:q[3]};b.hid=0;b.di=null;b.du=null;b.kb=0;b.fl=.16;if(b.yt==='mac')b.zy=0;
  if(b.yt!=='xac'&&b.st!=='tk'&&b.st!=='ken'){b.st='chase';b.tt=0;b.jz=0;b.inv=0;b.cd=Math.max(b.cd||0,1);b.stun=Math.max(b.stun||0,b.boss||b.tc?.5:1)}
  if(n<7)floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1.1,s:'Bật ra!',c:'#ffe9a0'})}
 kpWave(f.cx,f.cy,f.R*1.75,'#ffe27a',{lw:28,L:.5});kpFlash(f.cx,f.cy-30,f.R*1.5,'#ffe27a',.25,.8);for(let i=0;i<12;i++)dust(f.cx+Math.cos(i*.524)*f.R,f.cy+Math.sin(i*.524)*f.R*TR_EK,2,Math.cos(i*.524)*120,Math.sin(i*.524)*70,40,1.3);if(n){shake(7,.35);SFX.play('hitH')}}
// trận vây: khóa mọi con đang ở trong; con đứng chắn ngang vách thì bị kéo dần vào
function trNhot(f){let n=0;for(const b of BOARS){if(b.st==='dead'||b.gone||trBi(b,f))continue;const d=trFlat(f,b.x,b.y),a=trGoc(f,b.x,b.y),v=trVi(f,b,a);if(d>(b.vs?v:trVach(f,a)*1.02))continue;(b.vs||(b.vs=[])).push({f,yn:d>v?d:0});n++}
 if(n)floats.push({x:f.cx,y:f.cy-f.R*TR_EK-72,t:1.9,s:'Vây được '+n+' yêu thú!',c:f.c,big:1})}
{const _t=trToggle;trToggle=function(f){const a=f.act;_t(f);if(!a&&f.act){if(f.k==='kim')trHat(f);else if(TRD[f.k].vay)trNhot(f)}}}
// ===== chiêu thức chạm vách =====
// chiêu đi từ (x,y) theo hướng a, dài L, chạm vách f ở đâu: 0 là gốc đã nằm ở phía bị chặn, −1 là không chạm
function trCat(f,x,y,a,L){const kim=f.k==='kim',c=Math.cos(a),s=Math.sin(a),bi=u=>trNgoai(f,x+c*u,y+s*u)!==kim;if(bi(0))return 0;const n=Math.ceil(L/9);for(let i=1;i<=n;i++){const u=Math.min(L,i*9);if(bi(u))return u}return -1}
// chiêu nhắm qua bên kia vách thì không hình thành được ở đó, sức mạnh dội vào vách (kz chờ tới đúng lúc nổ)
function trQuet(f,dt){const kim=f.k==='kim',K=f.kz||(f.kz=[]),kc=f.kc||(f.kc=new WeakSet());if(!kim&&!K.length&&!BOARS.some(b=>trBi(b,f)))return;
 const cua=b=>kim||trBi(b,f),chan=(b,x,y)=>cua(b)&&trNgoai(f,x,y)!==kim,doi=(b,d,t)=>{if(b&&d>0)K.push({b,d,t})};
 for(let i=YP.length-1;i>=0;i--){const p=YP[i],q=p.t/p.D,x=p.sx+(p.x-p.sx)*q,y=p.sy+(p.y-p.sy)*q;if(!chan(p.b,x,y))continue;YP.splice(i,1);doi(p.b,p.dmg||p.b.atk*.5,0);trGon(f,trGoc(f,x,y));kpBurst('tan',x,y-40,8,200,{r:20})}
 for(let i=UZ.length-1;i>=0;i--){const e=UZ[i];if(e.go||!cua(e.b))continue;if(e.k==='c'){if(chan(e.b,e.x,e.y)){UZ.splice(i,1);if(e.m>.1)doi(e.b,e.b.atk*e.m,e.W-e.t)}}
  else if(!kc.has(e)){kc.add(e);const u=trCat(f,e.x,e.y,e.a,e.L);if(u<0)continue;if(e.m>.1)doi(e.b,e.b.atk*e.m,e.W-e.t+(e.v?u/e.v:0));if(u<50)UZ.splice(i,1);else e.L=u}}   // làn dài thì cụt lại ở vách
 for(let i=UB.length-1;i>=0;i--){const e=UB[i];if(e.t<=0||!chan(e.b,e.x,e.y))continue;UB.splice(i,1);kpBurst('tan',e.x,e.y-20,5,200,{r:20});if(e.k==='ho'){trGon(f,trGoc(f,e.x,e.y));doi(e.b,e.b.atk*e.m*.5,0)}}
 if(!kim)for(let i=UG.length-1;i>=0;i--){const e=UG[i];if(!cua(e.b))continue;if(trNgoai(f,e.x,e.y))UG.splice(i,1);else if(e.R>f.R){e.x=f.cx;e.y=f.cy;e.R=f.R}}   // lưới, băng trải rộng: chỉ trải trong lòng trận
 for(let i=TCX.length-1;i>=0;i--){const e=TCX[i];if(e.k!=='nut'||e.go||e.nd||!e.b||e.b.x===undefined||!cua(e.b)||kc.has(e))continue;const n=chan(e.b,e.x,e.y);if(!n&&(!kim||trCat(f,e.b.x,e.b.y,Math.atan2(e.y-e.b.y,e.x-e.b.x),Math.hypot(e.x-e.b.x,e.y-e.b.y))<=0)){kc.add(e);continue}TCX.splice(i,1);if(n)doi(e.b,e.b.atk*e.m,e.W-e.t)}   // đất nứt lan tới vách thì tắt, phía sau vòm được che
 for(let i=MSK.length-1;i>=0;i--){const e=MSK[i];if(e.k!=='spike'&&e.k!=='fall'||e.g.hit&&e.k==='fall')continue;const n=chan(e.src,e.x,e.y);if(!n&&!e.g.kin)continue;MSK.splice(i,1);if(e.k==='spike')e.g.kin=1;if(n)doi(e.src,e.dmg,e.k==='fall'?FALL_PRE+.3-e.t:.1-e.t)}
 for(let i=YZ.length-1;i>=0;i--)if(chan(YZ[i].b,YZ[i].x,YZ[i].y))YZ.splice(i,1);
 for(let i=MZ.length-1;i>=0;i--)if(chan(MAC,MZ[i].x,MZ[i].y))MZ.splice(i,1);
 for(let i=MB.length-1;i>=0;i--){const m=MB[i];if(m.t<m.D*.72||!chan(m.b,m.x,m.y))continue;MB.splice(i,1);doi(m.b,m.b.atk*.75,0)}
 for(const b of BOARS){const e=b.tk;if(!e||!(e.beam>0)||b.st==='dead'||!cua(b))continue;let h=0;for(let i=0;i<e.n;i++){const u=trCat(f,b.x,b.y,e.a+i/e.n*6.2832,e.beam);if(u>=0){e.bc[i]=Math.min(e.bc[i],u);h=1}}if(h&&!(f.hs.get(b)>t0))doi(b,b.atk*.75,0)}   // luồng độc của Bích Lân Xà
 for(let i=K.length-1;i>=0;i--){const z=K[i];if((z.t-=dt)>0)continue;K.splice(i,1);if(z.b.st==='dead')continue;trDmg(f,z.b,z.d*trVk(f));trGon(f,(!kim&&trNgoai(f,P.x,P.y)?trGoc(f,P.x,P.y):trGoc(f,z.b.x,z.b.y))+(Math.random()-.5)*.9);if(!(f.sT>t0)){f.sT=t0+.14;if(Math.hypot(P.x-f.cx,P.y-f.cy)<900){SFX.play('hitH');shake(2.5,.12)}}}}
// ===== thân xác chạm vách =====
const TR_LAO=/^(rush|bdash|qdive|cpounce|pounce|ddive)$/,TR_YEN=/^(idle|move|hide|ken|home|fear)$/;
// đích ở hướng khác thì men theo vách mà đi: trả về góc mới
const trMen=(f,b,a,T,n,dt)=>{if(!T||b.st!=='chase'&&b.st!=='move')return a;const z=trLech(trGoc(f,T.x??T[0],T.y??T[1]),a);return a+Math.sign(z)*Math.min(Math.abs(z),170*dt/Math.max(40,n))},trDich=b=>b.du?b.du.o:b.di&&b.di.path?b.di.path[Math.min(b.di.i,b.di.path.length-1)]:null;
// vừa đụng vách: đòn lao thì khựng lại, tuyệt kỹ thì vẫn chạy nhưng không qua được
function trCham(f,b,a){if(b.kb>0)b.kb=0;if(b.inv||TR_YEN.test(b.st))return;const lao=TR_LAO.test(b.st);if(lao||!(b.kiT>t0)){b.kiT=t0+.6;if(lao||b.st==='tk')trGon(f,a)}
 if(lao){b.st='chase';b.cd=Math.max(b.cd||0,.9);b.jz=0;if(!b.tc)b.stun=Math.max(b.stun||0,.45);trDmg(f,b,b.atk*trVk(f));if(ltNear(b,700))SFX.play('hitH')}else if(b.st==='tk')trDmg(f,b,b.atk*trVk(f))}
// Kim Cang: không cho vào
function trKin(dt){for(const f of FORMS){if(f.k!=='kim'||!f.act||f.s!==scene)continue;trQuet(f,dt);const out=!trDome();
 for(const b of BOARS){if(b.st==='dead'||b.gone){b.ki=null;continue}const k=b.ki;
  if(k&&k.f===f){k.t+=dt;const u=Math.min(1,k.t/.46),e=1-(1-u)**2.4,a=k.a+k.v*e,n=k.d+(k.n-k.d)*e;b.x=f.cx+Math.cos(a)*n;b.y=f.cy+Math.sin(a)*n*TR_EK;if(b.st!=='tk')b.jz=u<1?Math.sin(u*Math.PI)*52:0;if(u>=1){b.ki=null;b.kiA=a;b.kiH=0;if(ltNear(b,800))dust(b.x,b.y,5,0,0,70,1.2)}b.krx=b.x;b.kry=b.y;continue}
  const d=trFlat(f,b.x,b.y),a0=trGoc(f,b.x,b.y),rx=b.x,ry=b.y;let a=a0;
  if(d>=trVe(f,b,a0)){const qua=b.kiH&&Math.abs(trLech(a0,b.kiA))>.7&&Math.hypot(rx-b.krx,ry-b.kry)<260;if(!qua){b.kiA=a0;b.kiH=0;b.krx=rx;b.kry=ry;if(d<f.R*1.05+260&&walkOK(rx,ry,1)){b.kgx=rx;b.kgy=ry}continue}a=b.kiA}   // chiêu lao xuyên qua bên kia thì vẫn bị giữ lại bên này
  else if(d<f.R*.72&&b.kiA!==undefined)a=b.kiA;
  a=trMen(f,b,a,trDich(b)||(out?P:null),d,dt);
  const n=trVe(f,b,a);let x=f.cx+Math.cos(a)*n,y=f.cy+Math.sin(a)*n*TR_EK;if(!(b.inv||b.st==='tk'||YFLY[b.yt])&&!walkOK(x,y,1)){const g=b.kgx===undefined?0:trGoc(f,b.kgx,b.kgy);if(b.kgx!==undefined&&Math.hypot(b.kgx-x,b.kgy-y)<260&&trFlat(f,b.kgx,b.kgy)>=trVe(f,b,g)&&walkOK(b.kgx,b.kgy,1)){x=b.kgx;y=b.kgy;a=g}else{const q=trCho(f,b,a);x=q[0];y=q[1];a=q[2];b.kgx=x;b.kgy=y}}   // vướng cây đá: đứng lại chỗ trống gần nhất vừa đứng
  b.x=x;b.y=y;b.kiA=a;b.kiH=1;b.krx=rx;b.kry=ry;trCham(f,b,a)}}}
// trận vây: không cho ra
function trGiu1(b,v,dt){const f=v.f,d=trFlat(f,b.x,b.y);let a=trGoc(f,b.x,b.y);if(d<=trVi(f,b,a)){v.yn=0;if(d>f.R*.3&&walkOK(b.x,b.y,1)){b.kgx=b.x;b.kgy=b.y}return}
 a=trMen(f,b,a,trDich(b)||(trNgoai(f,P.x,P.y)&&P.ko<=0?P:null),d,dt);let n=trVi(f,b,a);if(v.yn){v.yn=Math.max(n,Math.min(v.yn,d,trVach(f,a)*.985)-420*dt);if(v.yn<=n)v.yn=0;else n=v.yn}
 let x=f.cx+Math.cos(a)*n,y=f.cy+Math.sin(a)*n*TR_EK;if(!(b.inv||b.st==='tk'||YFLY[b.yt])&&!walkOK(x,y,1)){const g=b.kgx===undefined?0:trGoc(f,b.kgx,b.kgy);if(b.kgx!==undefined&&trFlat(f,b.kgx,b.kgy)<=trVi(f,b,g)&&Math.hypot(b.kgx-x,b.kgy-y)<200&&walkOK(b.kgx,b.kgy,1)){x=b.kgx;y=b.kgy;a=g}else{const q=trChoT(f,b,a);if(q){x=q[0];y=q[1];a=q[2];b.kgx=x;b.kgy=y}}}
 b.x=x;b.y=y;if(f.k==='loi'&&!(b.zpT>t0)&&trLive(b))trDien(f,b,trVach(f,a,1),1.6);if(b.st!=='dead')trCham(f,b,a)}
function trGiu(dt){const L=FORMS.filter(trVayF);for(const f of L)trQuet(f,dt);
 for(const b of BOARS){let V=b.vs;if(b.st==='dead'||b.gone){if(V)b.vd=1;continue}if(b.vd){b.vd=0;b.vs=V=null}if(!L.length){if(V)b.vs=null;continue}   // chết trong trận thì chiêu còn dang dở vẫn không lọt ra ngoài; sống lại thì tự do
  if(V&&V.some(v=>!L.includes(v.f))){V=V.filter(v=>L.includes(v.f));b.vs=V=V.length?V:null}
  if(!(b.inv&&(b.jz||0)>150))for(const q of L){if(trBi(b,q))continue;const d=trFlat(q,b.x,b.y),a=trGoc(q,b.x,b.y);if(d>(V?trVi(q,b,a):trVach(q,a)*.97))continue;   // đang bị trận khác giữ thì phải vào hẳn mới tính, để không có chuyện hai vách giằng nhau
   if(!V&&!TR_YEN.test(b.st)&&!b.fake&&ltNear(b,800))floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1,s:'Bị vây!',c:q.c});(V||(V=b.vs=[])).push({f:q,yn:d})}
  if(V)for(const v of V){trGiu1(b,v,dt);if(b.st==='dead')break}}}
// trận bày chồng nhau: chỗ đứng phải hợp với mọi vách, trong các trận đang giữ nó và ngoài mọi vòm
function trKep(){const D=FORMS.filter(f=>f.k==='kim'&&f.act&&f.s===scene);
 for(const b of BOARS){if(!b.vs||b.st==='dead'||b.gone||b.ki||b.vs.length+D.length<2)continue;
  const bay=b.inv||b.st==='tk'||YFLY[b.yt],hop=(x,y)=>D.every(f=>trFlat(f,x,y)>=trVe(f,b,trGoc(f,x,y))-1)&&b.vs.every(v=>trFlat(v.f,x,y)<=trToi(v,b,trGoc(v.f,x,y))+1)&&(bay||walkOK(x,y,1));
  if(hop(b.x,b.y)){b.kpx=b.x;b.kpy=b.y;b.kpt=t0;continue}
  let x=b.x,y=b.y,q=null;const dat=(f,n,a)=>{x=f.cx+Math.cos(a)*n;y=f.cy+Math.sin(a)*n*TR_EK};
  for(let k=0;k<6&&!q;k++){for(const v of b.vs){const a=trGoc(v.f,x,y),n=trToi(v,b,a);if(trFlat(v.f,x,y)>n)dat(v.f,n,a)}for(const f of D){const a=trGoc(f,x,y),n=trVe(f,b,a);if(trFlat(f,x,y)<n)dat(f,n,a)}if(hop(x,y))q=[x,y]}
  if(!q&&b.kpt>t0-.5&&hop(b.kpx,b.kpy))q=[b.kpx,b.kpy];   // không được thì đứng yên chỗ khung trước
  for(let r=12;r<=460&&!q;r+=r<120?12:28)for(let i=0;i<16&&!q;i++){const a=i*.3927+r*.1,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r*.8;if(hop(u,v))q=[u,v]}
  if(q){b.x=b.kpx=q[0];b.y=b.kpy=q[1];b.kpt=t0}else if(D.length){b.vs=b.vs.filter(v=>!trNgoai(v.f,b.x,b.y));if(!b.vs.length)b.vs=null}}}   // vòm trùm kín cả trận vây: bị hất hẳn ra ngoài cả hai
{const _w=updateWolves;updateWolves=function(dt){_w(dt);for(const b of BOARS)if(b.tk&&b.tk.beam>0)b.tk.bc=FORMS.length?Array(b.tk.n).fill(1e9):null;if(FORMS.length){trGiu(dt);trKin(dt);if(FORMS.length>1)trKep()}}}
// ===== bộ não: đứng sát vách mà mục tiêu ở bên kia thì lấy chỗ vách trước mặt làm mục tiêu, cào cắn vào đó. Loài bay lượn, giữ khoảng cách thì vẫn nhắm người, đòn dội vào vách =====
function trNao(b,dt,_u){if(b.du||b.tk||b.fake||b.ki||b.st==='tkm'||P.ko>0||TR_YEN.test(b.st)||/^(qua|dieu|cao|mac|xac)$/.test(b.yt||''))return false;let f=trGiam(b,P.x,P.y),s=1;if(f){if(f.k==='vu'&&trMe(f,b))return false}else{f=trDome();s=-1;if(!f)return false}
 const a=trGoc(f,b.x,b.y),d=trFlat(f,b.x,b.y),n=s>0?trVi(f,b,a):trVe(f,b,a);if(s>0?d<n-70:d>n+70)return false;const o=b.kiO||(b.kiO={st:'vom'}),t=(s>0?d>n-14:d<n+14)?d+s*44:trVach(f,a);o.vom=f;o.x=f.cx+Math.cos(a)*t;o.y=f.cy+Math.sin(a)*t*TR_EK;ltSwap(b,o,()=>_u(dt));return true}
{const _u=updateBoar;updateBoar=function(dt){const b=B;if(FORMS.length&&trLive(b)&&trNao(b,dt,_u))return;_u(dt)}}
// ===== sát thương, hiệu ứng khống chế =====
{const _h=hurtPlayer;hurtPlayer=function(d,x,y){if(!LTS.o&&AO.sw!==1&&P.ko<=0&&FORMS.length){const b=B,f=trDome()||trGiam(b,P.x,P.y);if(f){trDo(f,b,d,f.k==='kim'&&b?trGoc(f,b.x,b.y):trGoc(f,P.x,P.y));return}}return _h(d,x,y)}}
{const _l=ltHurt;ltHurt=function(b,o,d){const f=o&&(o.vom||trGiam(b,o.x,o.y));if(!f)return _l(b,o,d);trDo(f,b,d,trGoc(f,o.x,o.y))}}
{const _l=yLand;yLand=function(p){const f=trVom(p.x,p.y)||trGiam(p.b,p.x,p.y);if(!f){_l(p);return}trDo(f,p.b,p.dmg||p.b.atk*.5,trGoc(f,f.k==='kim'?p.sx:p.x,f.k==='kim'?p.sy:p.y));kpBurst('tan',p.x,p.y-40,8,200,{r:20})}}
{const _w=plWeb;plWeb=function(...a){if(!LTS.o&&trDome())return;_w(...a)}}{const _d=plDot;plDot=function(...a){if(!LTS.o&&trDome())return;_d(...a)}}
// ảo ảnh, nhện con sinh ra từ con đang bị vây thì cũng nằm trong trận
{const _c=yClone;yClone=function(b){const n=BOARS.length;_c(b);if(b.vs)for(let i=n;i<BOARS.length;i++)BOARS[i].vs=b.vs.map(v=>({f:v.f,yn:0}))}}
{const _r=yBrood;yBrood=function(b){const n=BOARS.length;_r(b);if(b.vs)for(let i=n;i<BOARS.length;i++)BOARS[i].vs=b.vs.map(v=>({f:v.f,yn:0}))}}
// ===== hình vẽ =====
// rào kiếm quanh Ngũ Hành Sát Trận: đổi màu theo hành của lượt kiếm khí vừa rồi, phía trước mờ hơn để thấy bên trong
function trRao(f,o){const n=Math.max(14,Math.min(44,Math.round(f.R*6.283/50))),c=f.sc_||f.c,up=1-(1-Math.min(1,f.on))**2;for(let i=0;i<n;i++){const a=(i+.5)/n*6.283,s=Math.sin(a),x=f.cx+Math.cos(a)*f.R,y=f.cy+s*f.R*TR_EK;if(!inV(x,y,90))continue;const w=f.W.some(w=>Math.abs(trLech(w.a,a))<.26);o.push({y,f:()=>trFx(2,1,c,x,y+3+(1-up)*30,(w?116:98)+Math.sin(f.t*2.6+i*1.7)*3,up*(w?1:.82-.32*(s+1)/2))})}}
// chỗ vách bị đánh trúng thì lóe lên (Khốn Trận đã có dây xích rung)
function trLoe(f,o){for(const w of f.W){const r=trVach(f,w.a),x=f.cx+Math.cos(w.a)*r,y=f.cy+Math.sin(w.a)*r*TR_EK,k=1-w.t*2.4;if(k<=0||!inV(x,y,120))continue;
  o.push({y:y+3,f:()=>f.k==='bang'?tr2Fx(1,3,f.c,x,y+4,150,k):f.k==='loi'?tr2Fx(2,0,f.c,x,y+3,190,k):f.k==='vu'?tr2Fx(5,Math.floor(w.a*7)&3,f.c,x,y+16,190,k*.9):tr2Fx(6,Math.min(3,Math.floor(w.t/.1)),f.sc_||f.c,x,y-40,150,k,.5)})}}
{const _i=trItems;trItems=function(){const o=_i();for(const f of FORMS){if(!TRD[f.k].vay||f.k==='khon'||f.s!==scene||f.on<=.05||!inV(f.cx,f.cy,f.R+140))continue;if(f.k==='sat')trRao(f,o);if(f.act)trLoe(f,o)}return o}}
