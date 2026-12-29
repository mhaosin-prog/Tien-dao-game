// Bầy yêu thú dùng chung ở Hoang Dã: mọi người chơi đang ở đó thấy cùng một bầy, cùng chỗ, cùng máu, cùng chết.
// Cách chạy: yêu thú chia thành nhóm (một con lợn, một bầy sói, một nhóm yêu thú). Mỗi nhóm có đúng một máy điều khiển (chu), chạy nguyên bộ não cũ và nhắm vào người chơi của máy đó;
// máy khác vẽ lại (b.ma = 1) kể cả chiêu lớn, ai đứng trong vùng chiêu cũng dính, đánh trúng thì gửi sát thương và hiệu ứng về máy điều khiển. Ai ở gần hoặc đánh đau hơn thì nhận quyền điều khiển. vs: số lần đổi chủ, số lớn hơn thắng.
// Người vào Hoang Dã sớm nhất là chủ bầy: người vào sau bỏ bầy riêng, nhận bầy của chủ. Chủ rời đi thì người sớm kế tiếp nhận hết các nhóm bỏ trống.
// Đường truyền: dau/bay_{uidA}_{uidB}/{uid}: k/s nhóm đang đánh (7 lần/giây) · k/m nhóm ở gần · k/f toàn bộ (5 giây) · e/… sát thương, đổi chủ, đất nứt, vật ném.
const BAY={the:'',tw:0,U:new Map(),Q:new Map(),n:0,sn:Math.random().toString(36).slice(2,6),t:0,ts:0,tc:null},BAY_XA=1150,BAY_D4=['down','up','left','right'],BAY_NGU=/^(idle|move|hide|dead|ken)$/;
const bayRd=Math.round,bayMe=()=>MANG.uid,bayCo=b=>b&&!b.canh&&!b.fake&&!b.ng&&!b.rock&&!b.guard&&!/^(mac|xac)$/.test(b.yt||''),bayR=b=>b.wolf?b.pk:b.yt?b.g:b;
const bayMem=U=>U.k==='h'?[U.ref]:U.ref.m.filter(b=>!b.fake),bayTen=()=>bayMe().slice(0,6)+BAY.sn+(++BAY.n).toString(36);
const bayDay=v=>v&&v.tw>0&&v.sc==='wild'&&!v.dau;
const bayTruoc=(t1,u1,t2,u2)=>t1<t2||t1===t2&&u1<u2;   // ai vào trước
function bayChu(){let u=bayMe(),t=BAY.tw;for(const q of BAY.Q.values())if(bayTruoc(q.r.v.tw,q.uid,t,u)){u=q.uid;t=q.r.v.tw}return u}
const bayConDay=u=>{if(u===bayMe())return true;const q=BAY.Q.get(u);return !!q&&performance.now()-q.nghe<8000};
// ===== đóng gói =====
const bayCoCo=b=>(b.lead?1:0)|(b.tc?2:0)|(b.boss?4:0)|(b.nest?8:0)|(b.hid?16:0)|(b.ev?b.ev.k==='ken'?32:64:0);
function bayCon(b){if(!b.cid)b.cid=(++BAY.n).toString(36)+BAY.sn;let st=b.st,tt=b.tt||0,t0_=b.tt0||0;const x={};if(st==='dead'){x.ft=bayRd((b.ft||0)*10);if(b.gop)x.g=b.gop}if(b.lt)x.l=[bayRd(b.lt.x),bayRd(b.lt.y),bayRd(b.lt.R),bayRd(b.lt.seed*100)/100];if(b.ev&&b.ev.k==='ken')x.e=[bayRd(b.ev.t),bayRd(b.ev.T)];if(b.tg)x.tg=b.tg;if(b.hm)x.h=bayRd(b.hm);if(b.khM)x.y=[bayRd(b.kh||0),bayRd(b.khM),b.nuo?1:0,b.to?1:0];
 if(!BAY_NGU.test(st)){x.c=[bayRd((b.cx||0)*100),bayRd((b.cy||0)*100),bayRd(b.len||b.rlen||0)];if(tt>0||t0_>0)x.t=[bayRd(tt*100),bayRd(t0_*100)];if(b.at>0)x.a=bayRd(b.at*100);if(st==='bend'&&b.tri)x.r=b.tri.map(p=>p.map(bayRd));if(st==='ltong')x.o=[bayRd(b.tx||0),bayRd(b.ty||0),bayRd(b.tl||0)]}
 if(st==='tk'&&b.tk){const e=b.tk;x.k=[bayRd(e.t*100),e.nu?1:0,b.inv?1:0,b.pose&&b.pose.length===2?b.pose:0,bayRd((e.a||0)*1000),bayRd(e.beam||0),e.n||0,e.s||0,bayRd((e.sh||0)*100),e.mk&&e.mk.x!==undefined?[bayRd(e.mk.x),bayRd(e.mk.y)]:0,e.r?1:0,e.to||0]}
 if(b.h>0)x.h=bayRd(b.h);if(b.jz)x.j=bayRd(b.jz);
 return [b.cid,b.wolf?'soi':b.yt||'heo',bayRd(b.x),bayRd(b.y),Math.max(0,BAY_D4.indexOf(b.dir))+(b.face<0?4:0),st,bayRd(b.hp),bayRd(b.max),b.lv||1,bayCoCo(b),bayRd((b.sc||1)*100),x]}
function bayGoi(U){const m=bayMem(U),b=m[0]||{},r=U.ref,h=[bayRd(b.hx===undefined?b.x||0:b.hx),bayRd(b.hy===undefined?b.y||0:b.hy)];
 return [U.id,U.k,U.vs,U.k==='w'?[...h,r.side||0,r.L||1]:U.k==='y'?[...h,r.ar||'',r.sp||'',r.one?1:0]:h,m.map(bayCon)]}
// ===== nhóm =====
function bayXep(){   // gom yêu thú mình đang giữ vào nhóm, bỏ nhóm đã hết con
 const con=new Set(BOARS);for(const b of BOARS){if(b.ma||!bayCo(b)||!b.lv)continue;const r=bayR(b);if(!r)continue;if(b.bu&&b.bu.ref===r&&BAY.U.has(b.bu.id))continue;
  let U=[...BAY.U.values()].find(u=>u.ref===r);if(!U){U={id:bayTen(),k:b.wolf?'w':b.yt?'y':'h',vs:1,chu:bayMe(),ref:r,ke:{}};BAY.U.set(U.id,U)}b.bu=U}
 for(const U of [...BAY.U.values()])if(U.chu===bayMe()&&!bayMem(U).some(b=>con.has(b))){BAY.U.delete(U.id);for(const q of BAY.Q.values())q.tin.push(['r',U.id])}}
function bayLt(b,L,ma){if(!L){if(b.lt){const l=b.lt;b.lt=null;b.sub=0;for(const A of [l.own,l.sub]){const i=A.indexOf(b);if(i>=0)A.splice(i,1)}if(l.ma&&!l.own.length){const i=LT.indexOf(l);if(i>=0)LT.splice(i,1)}}return}
 let l=LT.find(l=>l.s==='wild'&&Math.hypot(l.x-L[0],l.y-L[1])<6);if(b.lt&&b.lt!==l)bayLt(b,null);if(!l){l={s:'wild',x:L[0],y:L[1],sp:tcSp(b),own:[],sub:[],R:L[2],t:0,on:0,hot:0,seed:L[3]};LT.push(l)}
 if(!l.own.includes(b)&&!l.sub.includes(b)){if(b.tc)l.own.push(b);else{b.sub=1;l.sub.push(b)}}b.lt=l;l.R=L[2];if(b.tc)l.ma=ma}
function bayXoaCon(b){const i=BOARS.indexOf(b);if(i>=0)BOARS.splice(i,1);bayLt(b,null);if(TGT.b===b){TGT.b=null;TGT.t=0;TGT.lock=0}if(P.tgt===b)P.tgt=null;b.gone=1}
const bayGo=(A,r)=>{const i=A.indexOf(r);if(i>=0)A.splice(i,1)};
function bayMat(U){   // thôi điều khiển: các con thành hình vẽ lại
 if(U.k==='w')bayGo(PACKS,U.ref);else if(U.k==='y')bayGo(YG,U.ref);
 for(const b of bayMem(U)){b.ma=1;b.nx=b.x;b.ny=b.y;b.tb={};b.du=b.di=b.run=b.cuop=null;if(b.ev){for(const m in TCM)if(TCM[m].b===b)TCM[m].b=null}if(b.lt&&b.lt.own.includes(b))b.lt.ma=1}
 if(U.ref.fk){for(const o of U.ref.fk){const i=BOARS.indexOf(o);if(i>=0)BOARS.splice(i,1)}U.ref.fk=null}}
function bayNhan(U){   // nhận điều khiển
 U.chu=bayMe();U.ke={};if(U.k==='w'){if(!PACKS.includes(U.ref))PACKS.push(U.ref)}else if(U.k==='y'&&!YG.includes(U.ref))YG.push(U.ref);
 for(const b of bayMem(U)){b.ma=0;b.du=b.di=b.run=null;b.tk=null;b.pose=null;b.inv=0;b.stun=b.stun||0;b.jz=0;b.cd=Math.max(b.cd||0,.5);b.rcd=Math.max(b.rcd||0,1.5);b.skCd=Math.max(b.skCd||0,1);if(b.tc){b.tcCd=Math.max(b.tcCd||0,2);b.tkCd=Math.max(b.tkCd||0,4)}
  if(!BAY_NGU.test(b.st))b.st='chase';if(b.ev&&b.ev.k!=='ken')b.ev=null;if(b.ev){b.ev.s='wild';b.ev.m=b.nest?'lon':'wild';TCM[b.ev.m].b=b}if(b.lt)b.lt.ma=0;b.tm=b.tm>0?b.tm:1;b.wx=b.wx||0;b.wy=b.wy||0;
  if(b.boss){b.lx=undefined;b.armUsed=0;b.armor=0;b.cdSlam=2;b.cdLine=4;b.cdRain=6}}}
const bayMoi=(U,sp,x,y)=>sp==='soi'?Object.assign(newBoar(x,y),{wolf:1,pk:U.ref}):sp==='heo'?newBoar(x,y):Object.assign(newBoar(x,y),{yt:sp,g:U.ref,face:1,h:YFLY[sp]||0});
function bayNhap(Q,a){   // dữ liệu một nhóm từ máy đang giữ nó
 const [id,k,vs,h,L]=a;if(typeof id!=='string'||!/^[hwy]$/.test(k)||!Array.isArray(L)||L.length>14||!Array.isArray(h)||!(vs>0))return null;let U=BAY.U.get(id);
 if(U){if(U.vs>vs||U.vs===vs&&U.chu!==Q.uid&&U.chu<Q.uid&&bayConDay(U.chu))return null;if(U.chu===bayMe())bayMat(U)}
 else{U={id,k,vs,chu:Q.uid,ref:null,ke:{}};U.ref=k==='h'?null:{m:[],buff:0,howlCd:0,rot:0,dead:0,dt:1,ill:2,fk:null};BAY.U.set(id,U)}
 U.vs=vs;U.chu=Q.uid;U.vang=0;if(k==='w')Object.assign(U.ref,{hx:h[0],hy:h[1],side:h[2],L:h[3]});else if(k==='y')Object.assign(U.ref,{x:h[0],y:h[1],ar:h[2],sp:h[3],one:h[4]||undefined});
 const cu=U.ref?bayMem(U):[],moi=[];for(const c of L){if(!Array.isArray(c)||c.length<12||!(c[1]==='heo'||c[1]==='soi'||Object.hasOwn(YT,c[1])&&!/^(mac|xac)$/.test(c[1]))||(k==='h')!==(c[1]==='heo')||(k==='w')!==(c[1]==='soi')||![2,3,6,7,8,10].every(i=>isFinite(c[i])))continue;
  let b=cu.find(b=>b.cid===c[0]&&(b.yt||(b.wolf?'soi':'heo'))===c[1]);if(!b){b=bayMoi(U,c[1],c[2],c[3]);b.cid=c[0];b.ma=1;b.tb={};b.nx=c[2];b.ny=c[3];b.moi=1;BOARS.push(b)}b.bu=U;b.hx=h[0];b.hy=h[1];moi.push(b);if(k==='h')U.ref=b;bayVao(b,c)}
 for(const b of cu)if(!moi.includes(b))bayXoaCon(b);if(U.ref&&k!=='h')U.ref.m=moi;if(!moi.length){BAY.U.delete(id);return null}return U}
function bayVao(b,c){const [,,x,y,d,st,hp,max,lv,co,sc,e]=c,X=e||{},moi=b.moi,cu=b.st;b.moi=0;if(moi)hmDat(b,X.h||20);const tc=co&2?1:0,tg=X.tg||0;
 b.lead=co&1?1:0;b.nest=co&8?1:0;if(b.nest&&!b.nl)b.nl=lv;if(b.lv!==lv||(b.tc||0)!==tc||(b.tg||0)!==tg||moi){b.tc=tc;b.tg=tg;b.boss=co&4?1:0;const h0=b.hp;setBoarLv(b,Math.max(1,Math.min(12,lv|0)));b.hp=h0}
 b.sc=sc/100;b.max=Math.max(1,max);if(Array.isArray(X.y)){b.kh=Math.max(0,+X.y[0]||0);b.khM=Math.max(1,+X.y[1]||1);const n=X.y[2]?1:0,o=X.y[3]?1:0;if(tc&&b.atkG&&(moi||n!==(b.nuo||0)||o!==(b.to||0))){b.nuo=n;b.to=o;ptCong(b,b.atkG,b.defG)}b.nuo=n;b.to=o}else b.kh=b.khM=0;b.hid=co&16?1:0;b.dir=BAY_D4[d&3];if(b.yt)b.face=d&4?-1:1;
 if(co&32)b.ev={k:'ken',t:X.e?X.e[0]:0,T:X.e?X.e[1]:300,s:'wild',ma:1};else b.ev=co&64?{k:'san',s:'wild',ma:1}:null;bayLt(b,X.l||null,1);
 b.nx=x;b.ny=y;if(moi||cu==='dead'&&st!=='dead'||Math.hypot(x-b.x,y-b.y)>380){b.x=x;b.y=y;if(!moi)b.fin=.6}
 if(st==='dead'){if(cu!=='dead'||moi){if(moi){b.st='dead';b.hp=0;b.ft=(X.ft||0)/10;b.fallen=1;b.spn=1}else bayChet(b,X.g)}return}
 if(cu==='dead'){b.ft=0;b.fallen=0;b.spn=0;b.kb=b.stun=0;b.burn=null}
 if(hp<b.hp-1&&!moi)b.fl=.13;b.hp=performance.now()-(b.dmT||0)<700?Math.min(b.hp,hp):hp;if(!(b.hp>=1))b.hp=1;
 if(st!==cu){if(!moi)bayDoi(b,cu,st);b.st=st;b.at=0}b.h2=X.h||0;b.jz2=X.j||0;if(moi||st!=='tk')b.jz=b.jz2;
 if(st==='tk'&&Array.isArray(X.k)){const k=X.k,e=b.tk&&b.tk.ma?b.tk:b.tk={ma:1,ev:new Set()};e.t=k[0]/100;e.nu=k[1];b.inv=k[2];b.pose=Array.isArray(k[3])?k[3]:0;e.a=k[4]/1000;e.beam=k[5];e.n=Math.min(4,k[6]|0);e.s=k[7];e.sh=k[8]/100;e.mk=Array.isArray(k[9])?{x:k[9][0],y:k[9][1]}:null;e.r=k[10]?{}:null;e.to=k[11]||0;if(cu!=='tk'||moi)bayMoTk(b)}else if(b.tk){b.tk=null;b.pose=null;b.inv=0}
 if(X.c){b.cx=X.c[0]/100;b.cy=X.c[1]/100;b.len=b.rlen=X.c[2]}if(X.t){b.tt=X.t[0]/100;b.tt0=Math.max(.05,X.t[1]/100)}else b.tt=0;if(X.a)b.at=X.a/100;if(X.r)b.tri=X.r;if(X.o){b.tx=X.o[0];b.ty=X.o[1];b.tl=X.o[2]}
 if(st==='bend'&&!b.tri||st==='tk'&&!b.tk)b.st='chase';if(st==='rtele'&&!(b.rlen>0))b.rlen=300}
// tuyệt kỹ bắt đầu trên máy khác: hiện tên chiêu, lùi camera như máy bị nhắm
function bayMoTk(b){const T=tkSp(b);if(!T)return;tkPrep(b);if(Math.hypot(b.x-P.x,b.y-P.y)>900)return;tkName(b,T.n,T.c,b.tk.nu);if(RT.zoom){zoom=RT.zoom;RT.zoom=0}tkG=T.z;SFX.play('voidOpen');shake(4,.9);kpWave(b.x,b.y,320,T.c,{lw:14,L:.8});for(let i=0;i<8;i++)tcCrk(b.x+Math.cos(i/8*TAU)*120,b.y+Math.sin(i/8*TAU)*80,60)}
// Dính chiêu của con đang đánh người khác: vẫn bị thương như thường, né và khiên vẫn dùng được. Đòn quanh thân, cú lao, đòn cận chiến: 80% (cùng luật vạ lây của vala.js); vùng nổ, đất nứt, vật ném: đủ 100%
const bayDuoc=()=>P.ko<=0&&!(P.safe>0)&&!DU&&!SG,BAY_GAN=/^(atk|bclaw|xbite|nbite|vslap|nat|kbite)$/;
function bayDanh(b,m,st){if(!bayDuoc()||dashInv())return;const s=B;B=b;try{mHurt(b,b.atk*m*.8,b.x,b.y,st||0)}finally{B=s}}
function bayDoi(b,cu,st){const v=VLA[cu];if(v&&!(b.stun>.1)&&b.tt<.35){const R=v[0]*(b.tc&&v[0]<130?1.35:1);if(inOv(P.x,P.y,b.nx,b.ny,R,.62))bayDanh(b,v[1]);if(R>150){kpWave(b.nx,b.ny-4,R,'#ffb080',{lw:9});if(bayR2(b)<700)shake(5,.3)}}
 b.gd=BAY_GAN.test(st)?.16:0;b.rhP=0;if(NA_ST[st])naFx(b,NA_ST[st])}
const bayR2=b=>Math.hypot(b.x-P.x,b.y-P.y);
function bayVaLay(b,dt){
 if(b.gd>0&&(b.gd-=dt)<=0&&Math.hypot(P.x-b.x-(b.cx||0)*46,(P.y-b.y-(b.cy||0)*40)*1.2)<(b.tc?82:60))bayDanh(b,1);
 if(VLR.test(b.st)&&!b.rhP&&Math.hypot(P.x-b.x,(P.y-b.y)*1.2)<(b.boss||b.tc?60:40)){b.rhP=1;bayDanh(b,1)}
 if(b.st==='lcone'&&!(b.vlT>t0)){const A=Math.atan2(b.cy,b.cx),px=P.x-b.x,py=(P.y-b.y)*1.25,l=Math.hypot(px,py);let d=Math.atan2(py,px)-A;d=Math.atan2(Math.sin(d),Math.cos(d));if(l<LCR&&Math.abs(d)<(l<60?1.1:.58)){b.vlT=t0+.3;bayDanh(b,.5)}}
 const e=b.st==='tk'&&b.tk;if(!e)return;e.t+=dt;if(e.beam>0){e.a+=dt*(e.nu?.82:.72)*(e.s||1);const px=P.x-b.x,py=(P.y-b.y)*1.15;for(let i=0;i<e.n;i++){const a=e.a+i/e.n*TAU,al=px*Math.cos(a)+py*Math.sin(a);if(al>30&&al<tkBm(e,i)&&Math.abs(-px*Math.sin(a)+py*Math.cos(a))<36&&bayDuoc()&&!dashInv()&&tkHit(b,.75,b.x,b.y))plDot('doc',5,b.atk*.1)}}}
// chép các vùng đánh, vật bay, nền băng/lưới, đường sét vừa sinh ra sang máy khác
const BAY_VUNG=[['z',()=>UZ],['u',()=>UB],['g',()=>UG],['l',()=>YL]],BAY_SO=['x','y','R','W','m','t','L','a','w','v','gv','hz','st','sl','S','D','vx','vy','x0','y0','x1','y1','tk','doc','ncr','nb','crk','ht','seed'];
function bayChep(){for(const [n,f] of BAY_VUNG){const G=new Map();for(const e of f()){if(e.bs||!e.b||!e.b.bu||e.b.ma||n==='l'&&e.b.ln===e&&/^bd/.test(e.b.st))continue;e.bs=1;const o={};for(const k of BAY_SO)if(e[k])o[k]=Math.abs(e[k])>20?bayRd(e[k]):bayRd(e[k]*1000)/1000;if(e.crk===0)o.crk=0;if(e.k)o.k=e.k;if(e.fx)o.fx=e.fx;let L=G.get(e.b);if(!L)G.set(e.b,L=[]);L.push(o)}
  for(const [b,L] of G)for(let i=0;i<L.length;i+=60)bayXa(b,'z',b.bu.id,b.cid,n,L.slice(i,i+60))}}
function bayDan(b,n,L){const V=BAY_VUNG.find(v=>v[0]===n);if(!V||!Array.isArray(L))return;const A=V[1]();for(const o of L.slice(0,60)){if(!o||typeof o!=='object'||A.length>260)continue;const e={b,bs:1};for(const k of BAY_SO)if(typeof o[k]==='number'&&isFinite(o[k]))e[k]=o[k];if(n==='z'){if(!/^[cl]$/.test(o.k)||!(e.W>0))continue;e.k=o.k;e.t=e.t||0;e.m=Math.min(3,e.m||0);e.seed=e.seed||0;if(o.k==='c'?!(e.R>0):!(e.L>0&&e.w>0))continue}
   else if(n==='u'){if(!/^(ho|heo|soi)$/.test(o.k)||!(e.D>0))continue;e.k=o.k;e.t=e.t||0;e.R=e.R||0;e.vx=e.vx||0;e.vy=e.vy||0;e.m=Math.min(3,e.m||0)}else if(n==='g'){if(!/^(luoi|bang)$/.test(o.k)||!(e.D>0&&e.R>0))continue;e.k=o.k;e.t=e.t||0}else{if(!(e.D>0)||e.x1===undefined||e.x0===undefined)continue;e.t=e.t||0;e.tk=e.tk||0}
   if(typeof o.fx==='string'&&/^[a-z]{2,6}$/.test(o.fx))e.fx=o.fx;A.push(e)}}
// chết: ai góp từ 5% máu trở lên đều nhặt được đồ rơi của riêng mình
const bayPhan=(b,g)=>g&&(g[bayMe()]||0)>=b.max*.05;
function bayChet(b,g){const s=B;B=b;try{if(bayPhan(b,g)){b.hp=0;boarDie(18);tpOn(null,'kill',25)}else{b.khongRoi=1;bayLang(()=>boarDie(18));b.khongRoi=0}}finally{B=s}b.st='dead';b.hp=0}
function bayLang(f){const T=Object.assign({},TS),bs=banner.s,bt=banner.t,mp=P.mp,hp=P.hp;f();Object.assign(TS,T);banner.s=bs;banner.t=bt;P.mp=mp;P.hp=hp}
{const _=spawnDrops;spawnDrops=function(...a){const b=B;if(b&&b.khongRoi){if(b.st==='ken'){TCX.push({k:'vo',x:b.x,y:b.y,t:0,D:6});tcEnd(b);b.ft=3.4}return}_(...a)}}
// ===== hình vẽ lại: trôi theo vị trí mạng, tự đếm giờ hoạt ảnh =====
const BAY_TT=['slow','par','frz','rootT','phuStk','blind','amT','iceT','brkT','wkT','ccImm','stun'],BAY_KEM={slow:['slowK','slowE'],frz:['frz0'],rootT:['rootT0'],phuStk:['phuT0','phuK','phuP'],amT:['amN'],blind:['blImm']};
function bayHinh(b,dt){b.t+=dt;for(const k of ['fl','fin','blImm'])if(b[k]>0)b[k]-=dt;
 const o={};let co=0;for(const k of BAY_TT){const v=b[k]||0;if(v>(b.tb[k]||0)+.05){o[k]=bayRd(v*100)/100;for(const q of BAY_KEM[k]||[])if(b[q]!==undefined)o[q]=b[q];co=1}if(v>0)b[k]=Math.max(0,v-dt);b.tb[k]=b[k]||0}
 if(b.burn){if(b.burn!==b.tb.burn){o.burn={t:b.burn.t,dps:b.burn.dps,tk:0};co=1}b.burn.t-=dt;if(b.burn.t<=0)b.burn=null}b.tb.burn=b.burn;
 if(b.kdot){const s=Object.keys(b.kdot).join();if(s&&s!==b.tb.kd){try{o.kdot=JSON.parse(JSON.stringify(b.kdot));co=1}catch(_){}}b.tb.kd=s;for(const k in b.kdot)if(!((b.kdot[k].t-=dt)>0))delete b.kdot[k]}if(!(b.amT>0))b.amN=0;b.link=null;
 if(co&&b.st!=='dead')bayTin(b.bu,'t',b.cid,o);
 if(b.st==='dead'){b.ft=(b.ft||0)+dt;if(b.ft>=.5)b.fallen=1;if(b.h>0)b.h=Math.max(0,b.h-190*dt);return}
 if(b.tt>0)b.tt=Math.max(0,b.tt-dt);if(b.at>0)b.at=Math.max(0,b.at-dt);if(b.ev)b.ev.t+=dt;
 if(b.kb>0){b.kb-=dt;const s=b.kbv*Math.max(0,b.kb/b.kb0)*dt;b.x+=b.kx*s;b.y+=b.ky*s;b.nx+=b.kx*s;b.ny+=b.ky*s}
 if(b.h!==undefined&&b.h2!==undefined)b.h+=(b.h2-b.h)*Math.min(1,dt*8);
 const k=Math.min(1,dt*(BAY_NGU.test(b.st)?2.6:9));b.x+=(b.nx-b.x)*k;b.y+=(b.ny-b.y)*k;if(b.st==='tk')b.jz+=((b.jz2||0)-b.jz)*Math.min(1,dt*14);bayVaLay(b,dt)}
{const _=updateBoar;updateBoar=function(dt){const b=B;if(b.ma){if(!SG&&!DU)bayHinh(b,dt);return}_(dt)}}
// ===== mình đánh trúng =====
{const _=hitBoar;hitBoar=function(d,o={}){const b=B;if(SG||!b||b.ng||!b.bu||b._dem||b.st==='dead')return _(d,o);
 if(!b.ma){const h=b.hp;b._dem=1;try{_(d,o)}finally{b._dem=0}const m=h-Math.max(0,b.hp);if(m>0){b.gop=b.gop||{};b.gop[bayMe()]=bayRd((b.gop[bayMe()]||0)+m);b.bu.ke[bayMe()]=(b.bu.ke[bayMe()]||0)+m}return}
 const h=b.hp,st=b.st,N=1e9;b._dem=1;b.hp=h+N;b.kb=0;try{_(d,o)}finally{b._dem=0}const m=bayRd(h+N-b.hp);b.hp=Math.max(1,h-m);if(m<=0)return;b.dmT=performance.now();
 bayTin(b.bu,'d',b.cid,m,b.kb>0&&!o.dot?[bayRd(b.kx*100),bayRd(b.ky*100),bayRd(b.kb0*100),bayRd(b.kbv)]:0,o.heavy?1:0,o.crit?1:0,o.dot?1:0);if(st==='ken')b.st='ken'}}
function bayDon(U,uid,e){   // máy giữ nhóm nhận đòn của người khác
 const b=bayMem(U).find(b=>b.cid===e[2]);if(!b||b.st==='dead'||b.inv||b.gone)return;
 if(e[0]==='t'){const o=e[3]||{};for(const k of BAY_TT)if(typeof o[k]==='number'&&isFinite(o[k])&&o[k]>0&&o[k]<30){if(k==='stun'&&b.boss)continue;b[k]=Math.max(b[k]||0,o[k]);for(const q of BAY_KEM[k]||[])if(o[q]!==undefined)b[q]=o[q]}
  if(o.burn&&isFinite(o.burn.dps))b.burn={t:Math.min(8,+o.burn.t||3),dps:Math.min(b.max,+o.burn.dps),tk:0};if(o.kdot&&typeof o.kdot==='object')b.kdot=Object.assign(b.kdot||{},o.kdot);return}
 const d=Math.max(1,Math.min(1e9,+e[3]||1)),K=e[4],heavy=e[5],st=b.st;b.gop=b.gop||{};b.gop[uid]=bayRd((b.gop[uid]||0)+Math.min(d,yM(b)));U.ke[uid]=(U.ke[uid]||0)+d;yTru(b,d);b.fl=.13;b.pT=t0+5;b.hid=0;
 if(Math.hypot(b.x-P.x,b.y-P.y)<900)floats.push({x:b.x+(Math.random()-.5)*30,y:b.y-(b.h||0)-BSH*(b.sc||1)-12,t:.7,s:'-'+d,c:e[6]?'#9fdcff':'#bfe0f0',big:e[6]?1:0});
 if(b.hp<=0){const s=B;B=b;try{if(bayPhan(b,b.gop))boarDie(18);else{b.khongRoi=1;bayLang(()=>boarDie(18));b.khongRoi=0}}finally{B=s}return}
 if(st==='ken'||e[7])return;if(Array.isArray(K)&&K.every(isFinite)){b.kx=K[0]/100;b.ky=K[1]/100;b.kb=b.kb0=Math.max(.05,Math.min(.4,K[2]/100));b.kbv=Math.min(2500,K[3])}
 if(heavy&&!b.boss&&!b.tc&&/tele$|^(atk|howl|pounce)$/.test(st)){b.st='chase';b.cd=.9}else if(BAY_NGU.test(b.st))b.st='chase'}
// ===== gửi =====
function bayTin(U,k,...a){if(!U)return;for(const q of BAY.Q.values())if(q.uid===U.chu){q.tin.push([k,U.id,...a]);return}}
function bayXa(b,...a){if(!b||b.ma||!b.bu)return;for(const q of BAY.Q.values())if(q.the===BAY.the&&Math.hypot(q.r.v.x-b.x,q.r.v.y-b.y)<BAY_XA+300)q.tin.push(a)}
{const _=tcSlam;tcSlam=function(b,x,y,R,o={}){_(b,x,y,R,o);if(BAY.Q.size&&b&&b.bu&&!b.ma&&!SG&&!DU&&Number.isFinite(x))bayXa(b,'x',b.bu.id,b.cid,bayRd(x),bayRd(y),bayRd(R),bayRd((o.t||0)*100),o.c||0,o.ln===undefined?null:bayRd(o.ln*100),o.nd?1:0,bayRd((o.w||.42)*100),bayRd((o.m===undefined?.6:o.m)*100))}}
{const _=yThrow;yThrow=function(k,b,x,y,D,H,dmg){_(k,b,x,y,D,H,dmg);if(BAY.Q.size&&b&&b.bu&&!b.ma)bayXa(b,'p',b.bu.id,b.cid,k,bayRd(x),bayRd(y),bayRd(D*100),bayRd(H),bayRd(dmg||0))}}
function bayGuiE(q){if(!q.tin.length)return;const L=q.tin.splice(0,40),k=(++q.se).toString().padStart(7,'0');mangDat(q.ra+'/e/'+k,JSON.stringify([PH_S.sid,L]));setTimeout(()=>{if(BAY.Q.get(q.uid)===q)mangXoa(q.ra+'/e/'+k)},9000)}
const bayGuiK=(q,k,L)=>mangDat(q.ra+'/k/'+k,JSON.stringify([PH_S.sid,BAY.the,++q.sk,L]));
// ===== nối với từng người =====
function bayMo(r){const id='bay_'+[bayMe(),r.uid].sort().join('_'),ra='dau/'+id+'/'+bayMe(),vao='dau/'+id+'/'+r.uid,q={uid:r.uid,r,ra,tin:[],se:0,sk:0,nk:{},the:'',nghe:performance.now(),ts:0,tm:0,tf:-9e9,off:[]};BAY.Q.set(r.uid,q);
 mangXoa(ra);MANG.T.roi(ra);const k=(n,v)=>bayNhanK(q,n,v);for(const ev of ['child_added','child_changed'])q.off.push(MANG.T.nghe(vao+'/k',ev,k,mangHong));q.off.push(MANG.T.nghe(vao+'/e','child_added',(n,v)=>bayNhanE(q,v),mangHong))}
function bayDong(q){for(const f of q.off)f();BAY.Q.delete(q.uid);if(MANG.uid)mangXoa(q.ra)}
const bayDoc=(q,t)=>{let a;try{a=JSON.parse(t)}catch(_){return null}return Array.isArray(a)&&a[0]===q.r.v.sid?a:null};
function bayNhanK(q,n,t){const a=bayDoc(q,t);if(!a||typeof a[1]!=='string'||!Array.isArray(a[3])||a[2]<=(q.nk[n]||0))return;q.nk[n]=a[2];q.nghe=performance.now();if(q.the!==a[1]&&a[1]===BAY.the)q.tf=-9e9;q.the=a[1];if(DU||scene!=='wild'||FD.to||!BAY.tw)return;
 if(a[1]!==BAY.the){if(n!=='f'||bayChu()!==q.uid)return;bayTheo(a[1])}
 const co=n==='f'?new Set():null;for(const u of a[3]){if(!Array.isArray(u))continue;if(co)co.add(u[0]);bayNhap(q,u)}
 if(co)for(const U of [...BAY.U.values()])if(U.chu===q.uid&&!co.has(U.id)&&++U.vang>=2)bayBo(U)}
function bayBo(U){for(const b of bayMem(U))bayXoaCon(b);if(U.k==='w')bayGo(PACKS,U.ref);else if(U.k==='y')bayGo(YG,U.ref);BAY.U.delete(U.id)}
function bayTheo(the){   // bỏ bầy riêng, theo bầy của chủ
 for(let i=BOARS.length-1;i>=0;i--)if(bayCo(BOARS[i])||BOARS[i].fake)BOARS.splice(i,1);PACKS.length=0;for(let i=YG.length-1;i>=0;i--)if(!YG[i].m.some(b=>b.canh))YG.splice(i,1);for(let i=LT.length-1;i>=0;i--)if(LT[i].s==='wild')LT.splice(i,1);
 TCM.wild.b=TCM.lon.b=null;tcPend=tcPend.filter(a=>a[0]!=='wild');bossInit=1;BAY.U.clear();BAY.the=the;for(const q of BAY.Q.values())q.tm=q.tf=-9e9;if(TGT.b&&!TGT.b.ng&&!TGT.b.canh){TGT.b=null;TGT.t=0;TGT.lock=0}}
function bayNhanE(q,t){const a=bayDoc(q,t);if(!a||!Array.isArray(a[1]))return;q.nghe=performance.now();if(DU||scene!=='wild'||!BAY.tw)return;
 for(const e of a[1]){if(!Array.isArray(e))continue;const k=e[0];
  if(k==='g'){if(q.the===BAY.the||!q.the){const U=bayNhap(q,e[1]||[]);if(U)bayNhan(U)}continue}
  const U=BAY.U.get(e[1]);if(!U)continue;
  if(k==='r'){if(U.chu===q.uid)bayBo(U);continue}
  if(k==='d'||k==='t'){if(U.chu===bayMe())bayDon(U,q.uid,e);else if(U.chu!==q.uid)bayTin(U,k,...e.slice(2));continue}
  const b=bayMem(U).find(b=>b.cid===e[2]);if(!b)continue;
  if(k==='x'&&[3,4,5,6,10].every(i=>isFinite(e[i]))){if(TCX.length<60)TCX.push({k:'nut',b,x:e[3],y:e[4],R:Math.min(260,e[5]),t:-e[6]/100,go:0,ln:e[8]===null?undefined:e[8]/100,m:Math.max(0,Math.min(2,(+e[11]||0)/100)),nd:e[9]||undefined,c:typeof e[7]==='string'&&/^#[0-9a-f]{6}$/i.test(e[7])?e[7]:undefined,D:14,W:e[10]/100||.42,f:1})}
  else if(k==='z')bayDan(b,e[3],e[4])
  else if(k==='p'&&Object.hasOwn(yR,e[3])&&[4,5,6,7].every(i=>isFinite(e[i]))&&YP.length<40)YP.push({k:e[3],b,sx:b.x,sy:b.y-60,x:e[4],y:e[5],t:0,D:Math.max(.1,e[6]/100),H:e[7],dmg:Math.max(0,Math.min(b.atk*2,+e[8]||0))})}}
// ===== nhịp chung =====
function bayRoi(){   // rời Hoang Dã hoặc mất mạng: giữ bầy đang có làm bầy riêng
 for(const q of [...BAY.Q.values()])bayDong(q);for(const U of BAY.U.values())if(U.chu!==bayMe())bayNhan(U);for(const b of BOARS)if(b.bu){b.bu=null;b.ma=0;b.gop=null}BAY.U.clear();BAY.the=bayTheMoi();BAY.tw=0}
const bayTheMoi=()=>Math.random().toString(36).slice(2,10);BAY.the=bayTheMoi();
function bayGiao(U,q){U.vs++;U.chu=q.uid;q.tin.push(['g',bayGoi(U)]);bayMat(U);U.ke={}}
function bayTick(){const now=performance.now();if(!MANG.uid||scene!=='wild'||FD.to||!started||P.lock&&!DKP.st){if(BAY.tw)bayRoi();return}
 if(DU&&DU.r.tamma){for(const q of BAY.Q.values())q.nghe=now;return}
 if(!BAY.tw){BAY.tw=Date.now()/1000|0;PH_S.t=-9e9}if(DU){for(const q of BAY.Q.values())q.nghe=now;return}
 for(const q of [...BAY.Q.values()]){const r=NG.get(q.uid);if(!r||!soTuoi(r)||!bayDay(r.v)||q.sid&&r.v.sid!==q.sid)bayDong(q);else{q.r=r;q.sid=r.v.sid}}
 for(const r of NG.values())if(soTuoi(r)&&bayDay(r.v)&&!BAY.Q.has(r.uid)&&BAY.Q.size<NG_MAX)bayMo(r);
 if(!BAY.Q.size){if(BAY.U.size){for(const U of BAY.U.values())if(U.chu!==bayMe()){U.vs++;bayNhan(U)}}return}
 if(now-BAY.t>400){BAY.t=now;bayXep();const chu=bayChu(),la=chu===bayMe();if(!la)TCM.wild.h=TCM.lon.h=Math.max(TCM.wild.h,20);
  if(la)for(const U of BAY.U.values())if(U.chu!==bayMe()&&!bayConDay(U.chu)){U.vs+=2;bayNhan(U)}
  const an=P.ko>0||P.safe>0||stealthOn();
  for(const U of [...BAY.U.values()]){if(U.chu!==bayMe())continue;const m=bayMem(U),S=m.filter(b=>b.st!=='dead');for(const b of S)if(b.gop&&b.hp>=b.max)b.gop=null;for(const k in U.ke)U.ke[k]*=.86;if(!S.length||S.some(b=>b.ev&&b.ev.k!=='ken'||b.du||b.st==='tk'||b.st==='tkm'))continue;
   const D=(x,y)=>Math.min(...S.map(b=>Math.hypot(b.x-x,b.y-y))),d0=an?1e9:D(P.x,P.y),ban=S.some(b=>!BAY_NGU.test(b.st))&&d0<650,giua=S.some(b=>!BAY_NGU.test(b.st)&&b.st!=='chase');let best=null,bd=1e9;
   for(const q of BAY.Q.values()){if(q.the!==BAY.the||now-q.nghe>3000||q.r.v.f&(8|64))continue;const d=D(q.r.v.x,q.r.v.y);if(d>850)continue;const hon=(U.ke[q.uid]||0)>1.5*(U.ke[bayMe()]||0)+1&&!giua;if((ban?hon:d<d0-120||hon)&&d<bd){best=q;bd=d}}
   if(best)bayGiao(U,best)}}
 if(tkG<1&&!BOARS.some(b=>b.st==='tk')&&!hgXa()&&!hgXaN())tkG=1;bayChep();
 if(BAY.the)for(const q of BAY.Q.values()){const theo=q.the===BAY.the,v=q.r.v,cua=[...BAY.U.values()].filter(U=>U.chu===bayMe());
  if(now-q.tf>(theo?5000:1500)){q.tf=now;bayGuiK(q,'f',cua.map(bayGoi))}
  if(!theo)continue;const gan=U=>bayMem(U).some(b=>Math.hypot(b.x-v.x,b.y-v.y)<BAY_XA),nong=U=>bayMem(U).some(b=>!BAY_NGU.test(b.st)||b.st==='dead'&&b.ft<1.2);
  if(now-q.ts>140){q.ts=now;const L=cua.filter(U=>nong(U)&&gan(U));if(L.length||q.cs){q.cs=L.length;if(L.length)bayGuiK(q,'s',L.map(bayGoi))}bayGuiE(q)}
  if(now-q.tm>700){q.tm=now;bayGuiK(q,'m',cua.filter(U=>!nong(U)&&gan(U)).map(bayGoi))}}}
{const _=updateFx;updateFx=function(dt){_(dt);if(!SG)bayTick()}}
{const _=switchScene;switchScene=function(to){if(scene==='wild'&&to!=='wild'&&BAY.tw)bayRoi();_(to)}}
MANG.khi.unshift(vao=>{if(!vao&&BAY.tw)bayRoi()});
