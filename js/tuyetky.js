// Tuyệt kỹ của yêu thú Trúc Cơ: mỗi loài một chiêu lớn cỡ cả màn hình, phá nát mặt đất. Không có dị tượng trời đất, chỉ là uy lực.
// Lúc tung chiêu camera lùi ra, tên chiêu hiện chữ lớn. Dưới 50% máu thì Huyết Mạch Thức Tỉnh (phan-to.js): chiêu mạnh hơn, hồi nhanh hơn. Tung xong kiệt sức 2,2 giây, nhận thêm 35% sát thương.
// UZ: vùng đánh {k 'c' tròn | 'l' làn, x,y,R | x,y,a,L,w · t đếm từ −trễ · W báo trước · m hệ số công · fx hình · hz giây cháy lại}
const TKX={};for(const [k,f] of [['doc','kpm2'],['gai','kpm1'],['kiem','kpq3'],['dien','kptp4'],['nguyet','kptp2'],['ho','vo2'],['bang','bang2'],['hoa','hoa2'],['lua','kpf2'],['chay','kpf1'],['am','kpa1'],['ma','kpa3'],['tinh','m-spike'],['nham','tho2'],['tru','kpo3'],['chem','kpkiem'],['bang2','kpb2'],['vong','kpring'],['set','kpl2'],['cau','kpf1']])TKX[k]=loadImg('fx/'+f+'.webp');
// hình nổ: [ảnh, hàng, ô mỗi khung, số khung, giây, cỡ theo R, chân ảnh, sáng (lighter)]
const TKF={doc:['doc',1,256,4,.8,2.5,.6,0],gai:['gai',0,256,4,.75,2.9,.8,0],kiem:['kiem',2,256,4,.75,5.6,.88,1],dien:['set',0,256,4,.6,3.9,.88,0],bang:['gaib',0,256,4,.9,3.5,.8,0],lua:['chay',2,256,4,.8,3.1,.8,0,2],am:['am',2,256,4,.75,3.3,.86,0],tinh:['tinh',0,320,6,.95,3.1,.77,0],nham:['nham',0,256,4,.85,3.1,.78,0],tru:['tru',0,256,4,.95,3.2,.86,0],ho:['ho',1,256,4,.7,3,.6,1]};
const TKC={doc:'#9fe04a',gai:'#7fe07a',kiem:'#ffd86a',dien:'#c08aff',bang:'#8fe4ff',lua:'#ff8a3a',am:'#a98cff',tinh:'#8fe8ff',nham:'#ffb060',tru:'#d8b080',ho:'#b080ff'};
TKX.gaib={complete:false};
const UZ=[],UB=[],UG=[];   // vùng đánh · vật bay (hồ hỏa, bóng thú) · nền (lưới, băng)
let tkF=1,tkG=1,tkS=0,tkSc='';
const zC=(b,x,y,R,W,m,fx,o={})=>UZ.push(Object.assign({k:'c',b,x,y,R,W,m,fx,t:-(o.d||0),seed:Math.random()},o));
const zL=(b,x,y,a,L,w,W,m,fx,o={})=>UZ.push(Object.assign({k:'l',b,x,y,a,L,w,W,m,fx,t:-(o.d||0),seed:Math.random()},o));
const inL=(e,x,y,g=0)=>{const dx=x-e.x,dy=(y-e.y),al=dx*Math.cos(e.a)+dy*Math.sin(e.a),of=Math.abs(-dx*Math.sin(e.a)+dy*Math.cos(e.a));return al>-g&&al<e.L+g&&of<e.w/2+g*.4?al+.01:0};
const tkOK=()=>P.ko<=0&&!(P.safe>0);
const tkBoom=(s,v)=>{if(t0-tkS<.06)return;tkS=t0;SFX.play(s,v)};
function tkHit(b,m,x,y,st,sl){if(!tkOK())return 0;const h=P.hp;mHurt(b,b.atk*m,x,y,st);if(P.hp<h){if(sl)P.slT=Math.max(P.slT||0,sl);return 1}return 0}
function zFire(e){e.go=1;const b=e.b,big=e.k==='c'?e.R:e.w,d=Math.hypot(P.x-e.x,P.y-e.y);
 if(e.k==='c'){if(d<1100)shake(Math.min(9,2+e.R/34),e.R>150?.45:.16);tkBoom(e.fx==='bang'||e.fx==='tinh'?'shatter':'hitH');if(!e.ncr)tcCrk(e.x,e.y,e.R);
  if(e.R>150){kpWave(e.x,e.y-4,e.R*1.25,TKC[e.fx]||'#ffd0a0',{lw:20,L:.6});kpWave(e.x,e.y-4,e.R*.8,'#ffffff',{lw:10,L:.4});kpFlash(e.x,e.y-40,e.R*1.6,TKC[e.fx]||'#ffd0a0',.2,.9);kpBurst('da',e.x,e.y-14,26,620,{r:e.R*.5});for(let i=0;i<3;i++)dust(e.x+(Math.random()-.5)*e.R,e.y,8,0,0,200,2.2)}else if(Math.random()<.6)kpBurst('da',e.x,e.y-8,4,300,{r:e.R*.4});
  if(!e.nb)tcBreak(e.x,e.y,e.R*1.1);if(inOv(P.x,P.y,e.x,e.y,e.R*.92,.64))if(tkHit(b,e.m,e.x,e.y-1,e.st,e.sl)&&e.doc)plDot('doc',4,b.atk*.1)}
 else{shake(5,.2);tkBoom('swing',.6);if(e.crk!==0){const n=Math.ceil(e.L/210);for(let i=0;i<n;i++){const u=(i+.5)*e.L/n,x=e.x+Math.cos(e.a)*u,y=e.y+Math.sin(e.a)*u;tcCrk(x,y,Math.max(70,e.w*.8),e.a);if(i%2===0)tcBreak(x,y,e.w)}}}}
function tcCrk(x,y,R,ln){if(TCX.length>[14,24,36][gfxFx()]){const i=TCX.findIndex(e=>e.k==='nut'&&e.go);if(i>=0)TCX.splice(i,1)}TCX.push({k:'nut',b:{atk:0},x,y,R,t:.5,go:1,ln,m:0,nd:1,D:9+Math.random()*4,W:.42,f:Math.random()<.5?-1:1,c:R>120?'':undefined,q:1})}
function tkWorld(dt){
 if(tkSc!==scene){tkSc=scene;UZ.length=UB.length=UG.length=0;tkG=1}
 for(let i=UZ.length-1;i>=0;i--){const e=UZ[i];e.t+=dt;if(e.b.st==='dead'&&!e.go&&e.t<e.W){UZ.splice(i,1);continue}
  if(!e.go&&e.t>=e.W)zFire(e);if(!e.go)continue;const u=e.t-e.W;
  if(e.k==='l'){const al=inL(e,P.x,P.y,14);   // làn: sóng chạy dọc, tới đâu trúng tới đó
   if(al&&!e.ht&&(e.v?Math.abs(al-u*e.v)<(e.gv||80):u<.22)){e.ht=1;tkHit(e.b,e.m,P.x-Math.cos(e.a)*30,P.y-Math.sin(e.a)*30,e.st,e.sl)}}
  if(e.hz&&u>.3&&u<e.hz){e.tk=(e.tk||0)-dt;if(e.tk<=0&&tkOK()&&!dashInv()&&(e.k==='l'?inL(e,P.x,P.y,-4):inOv(P.x,P.y,e.x,e.y,e.R*.85,.62))){e.tk=.5;plDot(e.fx==='doc'?'doc':'lua',1.4,e.b.atk*.05)}}
  if(u>Math.max(e.hz||0,e.k==='l'?(e.v?e.L/e.v+.5:.6):1))UZ.splice(i,1)}
 for(let i=UB.length-1;i>=0;i--){const e=UB[i];e.t+=dt;if(e.t<0)continue;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.w)[e.vx,e.vy]=[e.vx*Math.cos(e.w*dt)-e.vy*Math.sin(e.w*dt),e.vx*Math.sin(e.w*dt)+e.vy*Math.cos(e.w*dt)];
  if(!e.ht&&Math.hypot(P.x-e.x,(P.y-e.y)*1.25)<e.R){e.ht=1;if(tkHit(e.b,e.m,e.x,e.y,0,e.sl)&&e.k==='ho')e.t=e.D}if(e.t>=e.D||e.b.st==='dead'&&e.k==='ho')UB.splice(i,1)}
 for(let i=UG.length-1;i>=0;i--){const e=UG[i];e.t+=dt;if(e.t>=e.D||e.b.st==='dead'&&(e.D=Math.min(e.D,e.t+.5),0)){UG.splice(i,1);continue}if(e.t>.5&&e.sl&&P.ko<=0&&!dashInv()&&!plKin(e.b)&&inOv(P.x,P.y,e.x,e.y,e.R*.92,.62))P.slT=Math.max(P.slT||0,.15)}
 // camera lùi ra khi có tuyệt kỹ
 const T=tkG,o=tkF;tkF+=(T-tkF)*Math.min(1,dt*(T<tkF?3.2:1.6));if(Math.abs(tkF-T)<.004)tkF=T;if(tkF!==o)zoom=zoom/o*tkF}
// ===== chữ tên chiêu =====
const TKN=document.createElement('div');TKN.id='tkN';document.body.appendChild(TKN);let tkNt=0;
function tkName(b,s,c,nu){TKN.innerHTML='<small>'+bName(b)+(nu?' · Thức Tỉnh':'')+'</small><b>'+s+'</b>';TKN.style.setProperty('--c',c);TKN.classList.remove('on');void TKN.offsetWidth;TKN.classList.add('on');clearTimeout(tkNt);tkNt=setTimeout(()=>TKN.classList.remove('on'),2100)}
// ===== 11 tuyệt kỹ: hàm chạy mỗi khung, e.t giây từ lúc tung, at(x) đúng một lần ở giây x, trả về 1 khi xong =====
const RA=(a,c)=>a+Math.random()*(c-a),TAU=6.2832,tkBm=(e,i)=>e.bc?Math.min(e.beam,e.bc[i]):e.beam;   // tkBm: luồng độc thứ i dài bao nhiêu, bị vách trận chặn thì cụt lại (e.bc)
const TK={
 // Rắn: hai đầu phun hai luồng độc quét tròn, nền trồi gai độc
 xa:{n:'Vạn Độc Triều Tịch',c:'#9fe04a',z:.7,f(b,e,at,dt){const n=e.nu?3:2;b.pose=[b.dir==='up'?5:b.dir==='down'?4:6,1];if(at(0))e.a=Math.atan2(P.y-b.y,P.x-b.x)+.9;for(const [T0,r,n] of [[.55,150,12],[1.9,300,18],[3.1,430,22],[4.3,200,14]])if(at(T0)){const o=RA(0,TAU);for(let i=0;i<n;i++)if(i%6!==5)zC(b,b.x+Math.cos(i/n*TAU+o)*r,b.y+Math.sin(i/n*TAU+o)*r*.67,64,.75,.75,'gai',{doc:1,ncr:i&1})}
   if(e.t>1.35&&e.t<5.4){e.a+=dt*(e.nu?.82:.72)*(e.s=e.s||(Math.random()<.5?-1:1));e.beam=Math.min(660,(e.t-1.35)*1500);e.n=n;const px=P.x-b.x,py=(P.y-b.y)*1.15;for(let i=0;i<n;i++){const a=e.a+i/n*TAU,al=px*Math.cos(a)+py*Math.sin(a),of=Math.abs(-px*Math.sin(a)+py*Math.cos(a));if(al>30&&al<tkBm(e,i)&&of<36&&!dashInv()){if(tkHit(b,.75,b.x,b.y))plDot('doc',5,b.atk*.1)}if(Math.random()<dt*5){const u=RA(180,600);zC(b,b.x+Math.cos(a)*u,b.y+Math.sin(a)*u*.87,56,.05,0,'doc',{hz:3.2,nb:1})}}if(Math.random()<dt*9)shake(2.5,.1)}else e.beam=0;return e.t>5.6}},
 // Vượn: nhảy khuất tầm mắt, bóng đen đuổi theo rồi giáng xuống
 vuon:{n:'Bàn Sơn Giáng Thế',c:'#ffb868',z:.66,f(b,e,at,dt){const N=e.nu?3:2,T=2.9,k=Math.floor(e.t/T),t=e.t-k*T;if(k>=N){b.jz=0;b.inv=0;return 1}
   if(t<.55){b.pose=[7,0];b.jz=0;b.inv=0}else if(t<.95){b.pose=[7,1];b.jz=(t-.55)*2600;b.inv=1;if(at(k*T+.55)){dust(b.x,b.y,18,0,0,200,2);tcCrk(b.x,b.y,110);shake(5,.25);tkBoom('hitH');e.mk={x:P.x,y:P.y}}}
   else if(t<2.2){b.jz=1500;const q=e.mk,d=Math.hypot(P.x-q.x,P.y-q.y)||1,s=Math.min(d,(t<1.75?250:0)*dt);q.x+=(P.x-q.x)/d*s;q.y+=(P.y-q.y)/d*s;b.x=q.x;b.y=q.y;e.sh=1-(2.2-t)/1.25;if(at(k*T+1.75))zC(b,q.x,q.y,235,.48,2,'tru',{st:.7,S:640})}
   else{e.sh=0;b.jz=Math.max(0,1500-(t-2.2)*18000);b.pose=[7,t<2.5?2:3];if(at(k*T+2.24)){b.inv=0;for(let r=0;r<(e.nu?4:3);r++){const n=9+r*5;for(let i=0;i<n;i++){const a=i/n*TAU+r*.35;zC(b,b.x+Math.cos(a)*(330+r*115),b.y+Math.sin(a)*(330+r*115)*.66,76,.42,1,r%2?'tru':'nham',{d:r*.26})}}}}return 0}},
 // Quạ: bay cắt ngang dọc, mỗi lượt để lại một biển lửa
 qua:{n:'Liệt Vũ Phần Nguyên',c:'#ff8a3a',z:.62,f(b,e,at,dt){const N=e.nu?8:6;b.pose=[6,1];if(e.t<.7){b.jz=e.t*900;b.pose=[4,Math.floor(e.t*10)%2];return 0}b.inv=1;
   for(let i=0;i<N;i++)if(at(.7+i*.42)){const a=(i%2?Math.PI/2:0)+RA(-.5,.5)+(Math.random()<.5?Math.PI:0),L=1500,ox=RA(-90,90),oy=RA(-70,70);e.ln=e.ln||[];const q={x:P.x+ox-Math.cos(a)*L/2,y:P.y+oy-Math.sin(a)*L/2,a,L,t:e.t+.72};e.ln.push(q);zL(b,q.x,q.y,a,L,128,.72,1.05,'lua',{v:1900,gv:130,hz:2.8})}
   const q=(e.ln||[]).find(q=>e.t>=q.t&&e.t<q.t+q.L/1900);if(q){const u=(e.t-q.t)*1900;b.x=q.x+Math.cos(q.a)*u;b.y=q.y+Math.sin(q.a)*u;b.jz=20;b.face=Math.cos(q.a)<0?-1:1;b.dir=b.face<0?'left':'right';b.pose=[2,1]}else b.jz=1400;
   const E=.7+N*.42+.95;if(at(E)){e.mk=[P.x,P.y];zC(b,P.x,P.y,205,.85,1.8,'lua',{st:.4,hz:3.4,S:560})}if(e.t>E+.62){b.x=e.mk[0];b.y=e.mk[1];b.jz=Math.max(0,(E+.85-e.t)*5200);b.pose=[6,2]}if(e.t>E+.95){b.inv=0;b.jz=0;return 1}return 0}},
 // Hồ: sáu đuôi bắn hồ hỏa xoáy tròn, cuối cùng nổ đồng loạt
 cao:{n:'Lục Vĩ Phần Tâm',c:'#c890ff',z:.68,f(b,e,at,dt){const N=e.nu?13:9;b.pose=[7,1];if(at(0)){b.y0=b.y}for(let i=0;i<N;i++)if(at(.95+i*.36)){const n=i%3===2?16:11,s=i%2?1:-1;for(let j=0;j<n;j++){const a=j/n*TAU+i*.41,v=i%3===2?270:205;UB.push({k:'ho',b,x:b.x,y:b.y-6,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,w:i%3===2?0:s*.34,R:32,m:.6,t:0,D:3.8})}shake(3,.12);tkBoom('swing',1.3);kpWave(b.x,b.y-20,170,'#c890ff',{lw:8})}
   const E=1+N*.36;if(at(E+.2)){for(let i=0;i<6;i++){const a=i/6*TAU;zC(b,P.x+Math.cos(a)*195,P.y+Math.sin(a)*135,98,.95,1.2,'ho')}zC(b,P.x,P.y,112,1.7,1.5,'ho',{st:.5,S:380})}return e.t>E+2}},
 // Nhện: lưới khổng lồ trùm mặt đất, gai ma trồi theo mắt lưới, trứng nở
 nhen:{n:'Thiên La Quỷ Võng',c:'#b89cff',z:.66,f(b,e,at,dt){b.pose=[7,e.t<.8?0:1];if(at(.5)){e.c=[P.x,P.y];UG.push({k:'luoi',b,x:P.x,y:P.y,R:440,t:0,D:e.nu?9:7.4,sl:1});tkBoom('absorb');shake(4,.4)}
   const W=e.nu?6:4;for(let w=0;w<W;w++)if(at(1.35+w*.95)){const [x,y]=e.c;for(let r=0;r<4;r++)for(let i=0;i<8;i++){if((i+r+w)%2)continue;const a=(i+(w%2?.5:0))/8*TAU;zC(b,x+Math.cos(a)*(95+r*108),y+Math.sin(a)*(95+r*108)*.66,68,.72,1,'am',{ncr:r%2})}if(w%2===0)zC(b,P.x,P.y,74,.85,1.1,'am')}
   if(at(1.7)&&BOARS.filter(o=>o.yt==='con').length<8){yBrood(b);if(e.nu)yBrood(b)}return e.t>1.6+W*.95+.5}},
 // Thiềm: đóng băng cả vùng, gai băng trồi thành cánh xoáy
 coc:{n:'Băng Phong Thiên Lý',c:'#9fe8ff',z:.64,f(b,e,at,dt){b.pose=[7,e.t<.9?1:2];if(at(.4)){UG.push({k:'bang',b,x:b.x,y:b.y,R:600,t:0,D:e.nu?8:6.4,sl:1});tkBoom('shatter');shake(5,.5);kpWave(b.x,b.y,420,'#9fe8ff',{lw:16,L:.7})}
   const W=e.nu?4:3;for(let w=0;w<W;w++)if(at(1+w*1.25)){const A=6,s=w%2?-1:1,a0=RA(0,TAU);for(let j=0;j<A;j++)for(let i=0;i<9;i++){const r=85+i*62,a=a0+j/A*TAU+s*i*.17;zC(b,b.x+Math.cos(a)*r,b.y+Math.sin(a)*r*.68,54+i*3.4,.72,1,'bang',{d:i*.075,sl:1.5,ncr:i%2})}}
   if(at(1.2+W*1.25))zC(b,P.x,P.y,215,1,1.8,'bang',{st:.9,sl:2,S:620});return e.t>2.5+W*1.25}},
 // Điêu: mưa lông vũ vàng quét từng hàng, chừa một khe hẹp, rồi bổ nhào
 dieu:{n:'Vạn Vũ Kim Đao',c:'#ffd86a',z:.62,f(b,e,at,dt){const N=e.nu?11:8;b.pose=[7,1];b.inv=e.t>.6?1:0;b.h=84;b.jz=Math.min(420,e.t*700);if(at(.6)){e.a=Math.atan2(P.y-b.y,P.x-b.x);e.g=0;e.c=[P.x,P.y]}
   for(let r=0;r<N;r++)if(at(.75+r*.4)){const a=e.a,q=(r%2?-1:1),nx=-Math.sin(a),ny=Math.cos(a),u=(r-N/2+.5)*108;e.g=Math.max(-4,Math.min(4,e.g+RA(-2.6,2.6)));for(let i=-7;i<=7;i++){if(Math.abs(i-e.g)<1.15)continue;zC(b,e.c[0]+Math.cos(a)*u+nx*i*98,e.c[1]+(Math.sin(a)*u+ny*i*98)*.78,58,.85,.95,'kiem',{d:Math.abs(i)*.018,ncr:i&1,nb:i&1})}}
   const E=.75+N*.4+.9;if(at(E)){e.mk=[P.x,P.y];zC(b,P.x,P.y,225,.95,2,'kiem',{st:.8,S:700})}if(e.t>E+.72){b.x=e.mk[0];b.y=e.mk[1];b.pose=[6,2];b.jz=Math.max(0,(E+.95-e.t)*3600);b.h=Math.max(0,(E+.95-e.t)*360)}if(e.t>E+1){b.inv=0;b.jz=0;b.h=0;return 1}return 0}},
 // Báo: hoá tia chớp vẽ sao nhiều cánh, rồi lồng sét khép lại
 bao:{n:'Tử Điện Lôi Ngục',c:'#c08aff',z:.66,f(b,e,at,dt){const N=e.nu?9:7;b.pose=[7,e.t<.9?1:2];if(at(.7)){e.c=[P.x,P.y];e.p=[];for(let i=0;i<=N;i++){const a=i*TAU*(e.nu?4/9:3/7)+.4;e.p.push([P.x+Math.cos(a)*400,P.y+Math.sin(a)*290])}for(let i=0;i<N;i++){const [x,y]=e.p[i],[u,v]=e.p[i+1];zL(b,x,y,Math.atan2(v-y,u-x),Math.hypot(u-x,v-y),84,.6,.95,'dien',{d:i*.24,v:3000,gv:170})}}
   for(let i=0;i<N;i++)if(e.p&&e.t>1.3+i*.24&&e.t<1.3+(i+1)*.24){const k=Math.min(1,(e.t-1.3-i*.24)/.2),[x,y]=e.p[i],[u,v]=e.p[i+1];b.x=x+(u-x)*k;b.y=y+(v-y)*k;b.face=u<x?-1:1;b.dir=b.face<0?'left':'right';b.inv=1;if(at(1.3+i*.24)){YL.push({b,x0:x,y0:y,x1:u,y1:v,t:0,D:2.6,tk:.5});tkBoom('rift')}}
   const E=1.3+N*.24+.1;if(at(E)){b.inv=0;e.c=[P.x,P.y]}for(let r=0;r<3;r++)if(at(E+.1+r*.55)){const R=[340,215,95][r],n=[13,9,5][r];for(let i=0;i<n;i++){const a=i/n*TAU+r*.3;if(r<2&&i===e.gap)continue;zC(b,e.c[0]+Math.cos(a)*R,e.c[1]+Math.sin(a)*R*.68,76,.62,1.1,'dien',{ncr:i&1})}e.gap=(Math.random()*8)|0}
   if(at(E+1.9))zC(b,P.x,P.y,190,.8,1.8,'dien',{st:.9,S:640});return e.t>E+3}},
 // Lợn: gọi vạn trư dẫm nát mặt đất, chừa vài lối, rồi tự mình tông xuyên
 heo:{n:'Vạn Trư Bôn Đằng',c:'#ff6a4a',z:.6,f(b,e,at,dt){const W=e.nu?3:2;b.pose=0;for(let w=0;w<W;w++)if(at(.9+w*1.75)){const a=(w===0?Math.atan2(P.y-b.y,P.x-b.x):e.a+Math.PI/2*(Math.random()<.5?1:-1));e.a=a;const n=9,g=2+((Math.random()*5)|0),L=1700,nx=-Math.sin(a),ny=Math.cos(a);for(let i=0;i<n;i++){if(i===g||(!e.nu&&i===(g+4)%n))continue;const o=(i-(n-1)/2)*122,d=.12*(i%3),x=P.x+nx*o-Math.cos(a)*L/2,y=P.y+ny*o*.86-Math.sin(a)*L/2;zL(b,x,y,a,L,104,.95,1.15,'heo',{d,v:1350,gv:95,st:.35});UB.push({k:'heo',b,x,y,vx:Math.cos(a)*1350,vy:Math.sin(a)*1350,R:0,ht:1,t:-(.95+d),D:L/1350,a})}shake(6,1.2);SFX.play('grunt')}
   const E=.9+W*1.75+.4;if(at(E)){const a=Math.atan2(P.y-b.y,P.x-b.x),L=Math.min(980,Math.hypot(P.x-b.x,P.y-b.y)+330);e.r={x:b.x,y:b.y,a,L};zL(b,b.x,b.y,a,L,170,.85,1.7,'heo',{v:1500,gv:120,st:.7});b.dir=boarDir(Math.cos(a),Math.sin(a))}if(e.r&&e.t>E+.85){const u=Math.min(e.r.L,(e.t-E-.85)*1500),ox=b.x,oy=b.y;b.x=e.r.x+Math.cos(e.r.a)*u;b.y=e.r.y+Math.sin(e.r.a)*u;if(!walkOK(b.x,b.y,1)){tcBreak(b.x,b.y,190);if(!walkOK(b.x,b.y,1)){b.x=ox;b.y=oy}}dust(b.x,b.y,3,0,0,120,1.8);if(u>=e.r.L){zC(b,b.x,b.y,215,.12,1.2,'nham',{S:560});return 1}}return 0}},
 // Sói: hoá trăng khuyết chém ngang dọc, chốt bằng chữ thập
 soi:{n:'Thương Nguyệt Thập Trảm',c:'#bfe0ff',z:.66,f(b,e,at,dt){const N=e.nu?14:10;b.pose=[7,1];if(e.t>.95)b.inv=1;for(let i=0;i<N;i++)if(at(1+i*.27)){const a=RA(0,TAU),lx=(P.moving?V[P.dir][0]*70:0)+RA(-70,70),ly=(P.moving?V[P.dir][1]*50:0)+RA(-50,50),L=1050;const x=P.x+lx-Math.cos(a)*L/2,y=P.y+ly-Math.sin(a)*L/2;zL(b,x,y,a,L,74,.6,.9,'nguyet',{});UB.push({k:'soi',b,x,y,vx:Math.cos(a)*3600,vy:Math.sin(a)*3600,R:0,ht:1,t:-.6,D:L/3600,a})}
   const E=1+N*.27+.55;if(at(E)){for(const a of [.6,Math.PI-.6])zL(b,P.x-Math.cos(a)*700,P.y-Math.sin(a)*700,a,1400,150,1,1.7,'nguyet',{st:.6});e.mk=[P.x,P.y]}if(e.t>E+1){b.x=e.mk[0]+120;b.y=e.mk[1];if(!walkOK(b.x,b.y,1)){b.x=e.mk[0];}b.inv=0;b.fin=.3;return 1}return 0}},
 // Thạch Giáp Thú: mặt đất trồi sụt như bàn cờ, tinh trụ mọc xen kẽ
 da:{n:'Sơn Băng Địa Liệt',c:'#8fe8ff',z:.6,f(b,e,at,dt){const W=e.nu?6:4,gx=128,gy=92;b.pose=0;if(at(.55)){zC(b,b.x,b.y,270,.45,1.5,'nham',{S:720,st:.6});e.c=[P.x,P.y]}for(let w=0;w<W;w++)if(at(1.2+w*.92)){const [x,y]=e.c;for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++)if(((i+j+w)%2+2)%2===0)zC(b,x+i*gx,y+j*gy,66,.8,1.05,'tinh',{d:Math.hypot(i,j)*.02,ncr:(i&1)||(j&1),nb:(i+j)%4})}
   const E=1.2+W*.92;if(at(E+.3))zC(b,P.x,P.y,235,1,2,'tinh',{st:.9,S:700});return e.t>E+1.7}}};
// ===== bộ não =====
const tkSp=b=>b.tk&&b.tk.to?ptChieu(b):TK[tcSp(b)];
function tkTinh(b){b.nuo=1;b.atk0=b.atk;b.tkCd=Math.min(b.tkCd,.5);b.atk=Math.round(b.atk*1.25);ptTinh(b);floats.push({x:b.x,y:b.y-150*(b.sc||1),t:1.8,s:'Huyết Mạch Thức Tỉnh!',c:ptMau(b),big:1});shake(6,.5);kpWave(b.x,b.y,260,ptMau(b),{lw:14});SFX.play('voidBurst')}
function tkStart(b,to){if(to===undefined&&b.to)to='chieu';b.tk={t:0,ev:new Set(),nu:b.hp<b.max*.5?1:0,to:to||0};const T=tkSp(b);if(!T){b.tk=null;return}b.st='tk';if(RT.zoom){zoom=RT.zoom;RT.zoom=0}b.jz=0;b.hid=0;b.stun=0;b.kb=0;b.burn=null;b.bx=b.x;b.by=b.y;tkName(b,T.n,T.c,b.tk.nu);tkG=T.z;SFX.play('voidOpen');shake(4,.9);iceTint();kpWave(b.x,b.y,320,T.c,{lw:14,L:.8});for(let i=0;i<8;i++)tcCrk(b.x+Math.cos(i/8*TAU)*120,b.y+Math.sin(i/8*TAU)*80,60)}
function tkEnd(b){b.inv=0;b.jz=0;b.pose=null;b.tk=null;tkG=1;b.tkCd=((b.hp<b.max*.5?11:15)+Math.random()*4)*tcTm(b);b.tcCd=Math.max(b.tcCd||0,4);
 if(!walkOK(b.x,b.y,1)){let k=0;for(;k<60;k++){const a=k*2.4,r=k*9,x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r*.8;if(walkOK(x,y,1)){b.x=x;b.y=y;break}}if(k>=60){b.x=b.bx;b.y=b.by}}
 b.st='tkm';b.tt=b.tt0=2.2;floats.push({x:b.x,y:b.y-130*(b.sc||1),t:1.6,s:'Kiệt sức! Đánh ngay!',c:'#ffe08a',big:1})}
{const _u=updateBoar;updateBoar=function(dt){const b=B;if(!b.tc||b.st==='dead'){if(b.tk){b.tk=null;b.inv=0;b.jz=0;tkG=1}_u(dt);return}
 if(b.tkCd===undefined)b.tkCd=5;if(!b._tkp&&b.st!=='idle'&&b.st!=='move')tkPrep(b);
 if(b.st==='tk'){if(P.ko>0&&b.tk.t<.8){tkEnd(b);b.st='idle';b.tm=1.5;return}boarStatus(dt);if(b.st==='dead')return;b.t+=dt;if(b.fl>0)b.fl-=dt;if(b.fin>0)b.fin-=dt;b.kb=0;b.stun=0;const e=b.tk,T=tkSp(b);if(!b.inv){const dx=P.x-b.x,dy=P.y-b.y;if(e.t<.8){b.dir=boarDir(dx,dy);if(Math.abs(dx)>8)b.face=dx<0?-1:1}}
  if(e.t<.9){if(Math.random()<dt*40){const a=Math.random()*TAU,r=RA(90,230);spark(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r*.6-20,T.c,1,30,.5,40)}}const at=x=>e.t>=x&&!e.ev.has(x)&&(e.ev.add(x),1);const end=T.f(b,e,at,dt);e.t+=dt;if(end)tkEnd(b);return}
 if(b.st==='tkm'){tcBase(b,dt);if(b.st==='dead')return;b.kb=0;b.stun=0;b.tt-=dt;if(b.yt==='qua'||b.yt==='dieu')b.h=Math.min(b.h||0,10);if(b.tt<=0){b.st='chase';b.cd=.5}return}
 if(b.tkCd>0&&b.st!=='idle'&&b.st!=='move'&&b.st!=='hide')b.tkCd-=dt;
 if(!b.nuo&&b.hp<b.max*.5)tkTinh(b);
 if(b.st==='chase'&&b.tkCd<=0&&b.cd<=dt*1.5&&P.ko<=0&&!stealthOn()&&!(P.safe>0)&&Math.hypot(P.x-b.x,P.y-b.y)<620&&!BOARS.some(o=>o!==b&&o.st==='tk')){tkStart(b);return}
 _u(dt)}}
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B,s=b&&b.st;if(b&&b.inv&&s==='tk')return;if(s==='tkm')d=Math.round(d*1.35);_h(d,o);if((s==='tk'||s==='tkm')&&b.st!=='dead'){b.st=s;b.stun=0;b.kb=0}}}
{const _d=boarDie;boarDie=function(k){const b=B;if(b.tk){b.tk=null;b.inv=0;b.jz=0;tkG=1}b.nuo=0;b.tkCd=undefined;_d(k)}}
{const _m=updateMinimap;updateMinimap=function(dt){tkWorld(dt);_m(dt)}}
// ===== vẽ =====
{const _f=ytFrame;ytFrame=function(b){if(b.st==='tk')return b.pose||[7,1];if(b.st==='tkm'){const r=b.dir==='down'?0:b.dir==='up'?1:2;return b.yt==='dieu'||b.yt==='vuon'?[7,b.yt==='dieu'?3:2]:b.yt==='qua'?[r,Math.floor(b.t*5)%4]:[4+r,0]}return _f(b)}}
const TKB={};function tkBake(f){const [im,row,cs]=TKF[f],m=TKX[im];if(TKB[f]||!m.complete)return TKB[f];const w=m.naturalWidth||m.width;if(!w)return null;const c=mkC(w,cs);c.getContext('2d').drawImage(m,0,row*cs,w,cs,0,0,w,cs);return TKB[f]=c}   // chỉ giữ đúng hàng hình cần dùng, khỏi nạp cả tấm lớn giữa trận
const TKU={xa:['gai','doc'],vuon:['tru','nham'],qua:['lua'],cao:['ho'],nhen:['am'],coc:['bang'],dieu:['kiem'],bao:['dien'],heo:['nham'],soi:[],da:['tinh','nham']};
function tkPrep(b){if(b._tkp)return;b._tkp=1;iceTint();if(b.yt==='cao')hoTint();for(const f of TKU[tcSp(b)]||[])tkBake(f)}
function tkSpr(f,x,y,S,k,a,sd){const [im,,cs,n,,,by,li,off]=TKF[f],img=tkBake(f),row=0;if(!img||a<=0)return;const fr=(off&&k<.3?0:0)+Math.min(n-1,Math.floor(k*n));ctx.save();ctx.globalAlpha*=a;if(li)ctx.globalCompositeOperation='lighter';ctx.translate(x,y);if(sd>.5)ctx.scale(-1,1);const c=f==='lua'?(k<.75?2:3):fr;ctx.drawImage(img,c*cs,row*cs,cs,cs,-S/2,-S*by,S,S);ctx.restore()}
{const _g=drawKPGround;drawKPGround=function(){
 for(const e of UG){const a=Math.min(1,e.t*2.4,(e.D-e.t)*1.6),k=Math.min(1,e.t/.6),S=e.R*2*(.3+.7*k);if(e.k==='luoi'){ctx.fillStyle='rgba(28,14,44,'+.4*a+')';ctx.beginPath();ctx.ellipse(e.x,e.y,S/2,S*.31,0,0,7);ctx.fill();yWeb(e.x,e.y,S*1.12,a*.95,e.t*.03)}
  else{ctx.save();ctx.beginPath();ctx.ellipse(e.x,e.y,S/2,S*.32,0,0,7);ctx.fillStyle='rgba(120,195,232,'+.5*a+')';ctx.fill();ctx.lineWidth=9;ctx.strokeStyle='rgba(225,248,255,'+.8*a+')';ctx.stroke();ctx.clip();ctx.lineWidth=3;for(let i=0;i<13;i++){const v=i*2.399+e.x,c=Math.cos(v),s=Math.sin(v)*.64;ctx.strokeStyle='rgba(235,250,255,'+(.35+.25*(i%3)/2)*a+')';ctx.beginPath();ctx.moveTo(e.x+c*30,e.y+s*30);for(let r=90;r<S/2;r+=70){const j=((i*7+r)%50)-25;ctx.lineTo(e.x+c*r-s*j*1.4,e.y+s*r+c*j*.6)}ctx.stroke()}ctx.fillStyle='rgba(255,255,255,'+.16*a+')';for(let i=0;i<9;i++){const v=i*2.1,r=S*.5*((i*37%10)/11);ctx.beginPath();ctx.ellipse(e.x+Math.cos(v)*r,e.y+Math.sin(v)*r*.62,70,13,-.35,0,7);ctx.fill()}ctx.restore()}}
 for(const e of UZ){if(e.t<0||e.m===0&&!e.go)continue;const k=Math.min(1,e.t/e.W);
  if(e.k==='c'){if(!e.go){if(inV(e.x,e.y,e.R))yMark(e.x,e.y,e.R*.92,k)}else if(e.hz&&e.fx==='lua'&&inV(e.x,e.y,e.R)){const u=e.t-e.W,a=Math.min(1,(e.hz-u)*1.5),im=TKX.hoa,S=e.R*2.3;if(im.complete&&a>0){ctx.save();ctx.globalAlpha=a*.9;ctx.globalCompositeOperation='lighter';ctx.drawImage(im,(Math.floor(e.t*8)%4)*256,512,256,256,e.x-S/2,e.y-S*.56,S,S);ctx.restore()}}continue}
  ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.a);if(!e.go){ctx.fillStyle='rgba(255,60,40,.15)';ctx.fillRect(0,-e.w/2,e.L,e.w);ctx.fillStyle='rgba(255,80,45,'+(.18+.24*k)+')';ctx.fillRect(0,-e.w/2,e.L*k,e.w);ctx.strokeStyle='rgba(255,120,80,'+(.5+.4*Math.sin(t0*24))+')';ctx.lineWidth=3;ctx.strokeRect(0,-e.w/2,e.L,e.w);
   ctx.fillStyle='rgba(255,225,205,.4)';for(let s=(t0*260)%150;s<e.L;s+=150){ctx.beginPath();ctx.moveTo(s,-e.w*.24);ctx.lineTo(s+34,0);ctx.lineTo(s,e.w*.24);ctx.lineTo(s+12,0);ctx.closePath();ctx.fill()}}ctx.restore()}
 _g()}}
{const _v=visObjs;visObjs=function(){const o=_v();if(!FIGHT())return o;
 for(const e of UZ){if(!e.go)continue;const u=e.t-e.W;
  if(e.k==='c'){const F=TKF[e.fx];if(!F||u>F[4]||!inV(e.x,e.y,320))continue;const S=e.S||e.R*F[5],k=u/F[4],a=k>.8?(1-k)*5:1;o.push({y:e.y+(e.R>150?40:2),f:()=>tkSpr(e.fx,e.x,e.y+4,S*(.75+.25*Math.min(1,u*9)),k,a,e.seed)})}
  else if(e.fx==='lua'){const n=Math.ceil(e.L/74);for(let i=0;i<n;i++){const s=(i+.5)*e.L/n,v=u-s/e.v;if(v<0||v>e.hz)continue;const x=e.x+Math.cos(e.a)*s,y=e.y+Math.sin(e.a)*s;if(!inV(x,y,120))continue;const a=Math.min(1,v*8,(e.hz-v)*1.6),S=(v<.4?210:132)*(.92+.08*Math.sin(t0*9+i));o.push({y:y+8+(i%3),f:()=>{const im=TKX.chay;if(!im.complete)return;ctx.save();ctx.globalAlpha=a*.95;ctx.drawImage(im,(1+Math.floor(t0*9+i)%2)*256,0,256,256,x-S/2,y-S*.78,S,S);ctx.restore()}})}}
  else if(e.fx==='dien'){const n=Math.ceil(e.L/150);for(let i=0;i<n;i++){const s=(i+.5)*e.L/n,v=u-s/e.v;if(v<0||v>.42)continue;const x=e.x+Math.cos(e.a)*s,y=e.y+Math.sin(e.a)*s;o.push({y:y+4,f:()=>tkSpr('dien',x,y,230,v/.42,1,(i%2))})}}}
 for(const e of UB){if(e.t<0||!inV(e.x,e.y,200))continue;
  if(e.k==='heo')o.push({y:e.y,f:()=>{if(!bossImg.complete)return;const d=boarDir(Math.cos(e.a),Math.sin(e.a)),r=d==='down'?0:d==='up'?1:2,f=Math.floor(e.t*14+e.x*.01)%4,S=1.02,w=BOSS_CW*S,h=BOSS_CH*S;ctx.save();ctx.translate(e.x,e.y+16);if(d==='left')ctx.scale(-1,1);ctx.globalAlpha=.9;ctx.drawImage(bossImg,(f<0?0:f)*BOSS_CW,(6+r)*BOSS_CH,BOSS_CW,BOSS_CH,-w/2,-h,w,h);ctx.globalAlpha=.26;ctx.drawImage(bossTint((f<0?0:f)*BOSS_CW,(6+r)*BOSS_CH,'#ff3a1e'),-w/2,-h,w,h);ctx.restore();if(Math.random()<.5)dust(e.x,e.y+8,2,0,0,90,1.6)}});
  else if(e.k==='soi')o.push({y:e.y,f:()=>{if(!SOI2.complete)return;ctx.save();ctx.translate(e.x,e.y+20);if(Math.cos(e.a)<0)ctx.scale(-1,1);ctx.globalAlpha=.85;const S=260;ctx.drawImage(ytTint(SOI2,288,6*288,'#cfe6ff'),-S/2,-S*.86,S,S);ctx.restore()}})}
 return o}}
// gai băng: gai mộc đổi sang màu băng, dựng một lần
function iceTint(){const m=TKX.gai;if(TKX.gaib.complete!==undefined&&TKX.gaib.ok||!m.complete||!m.naturalWidth)return;const c=mkC(1024,256),g=c.getContext('2d');g.drawImage(m,0,0,1024,256,0,0,1024,256);try{const I=g.getImageData(0,0,1024,256),p=I.data;for(let i=0;i<p.length;i+=4){const r=p[i],G=p[i+1],b=p[i+2],l=Math.max(r,G,b);p[i]=Math.min(255,r*.75+G*.18);p[i+1]=Math.min(255,l*.86+18);p[i+2]=Math.min(255,l*1.08+38)}g.putImageData(I,0,0)}catch(_){}c.complete=true;c.ok=1;TKX.gaib=c}
// hồ hỏa: cầu lửa đổi sang màu tím, dựng một lần
let hoT=null;function hoTint(){if(hoT||!TKX.cau.complete||!TKX.cau.naturalWidth)return hoT;const c=mkC(512,256),g=c.getContext('2d');g.drawImage(TKX.cau,0,512,512,256,0,0,512,256);try{const I=g.getImageData(0,0,512,256),p=I.data;for(let i=0;i<p.length;i+=4){const r=p[i],G=p[i+1],b=p[i+2];p[i]=r*.62+G*.3;p[i+1]=G*.62+b*.2;p[i+2]=Math.min(255,r*1.02)}g.putImageData(I,0,0)}catch(_){}return hoT=c}
{const _d=drawKP;drawKP=function(){_d();if(!FIGHT())return;
 for(const e of UB){if(e.k!=='ho'||e.t<0||!inV(e.x,e.y,60))continue;const a=Math.min(1,e.t*6,(e.D-e.t)*3),im=hoTint(),S=112+8*Math.sin(e.t*14);glow('190,110,255',e.x,e.y-26,46,46,a*.75);if(im){ctx.save();ctx.globalAlpha=a;ctx.translate(e.x,e.y-28);ctx.rotate(Math.atan2(e.vy,e.vx));ctx.drawImage(im,(Math.floor(e.t*9)%2)*256,0,256,256,-S*.62,-S/2,S,S);ctx.restore()}}
 for(const e of UZ)if(e.k==='l'&&e.go&&e.fx==='nguyet'){const u=e.t-e.W;if(u>.42)continue;const k=u/.42,cx=e.x+Math.cos(e.a)*e.L/2,cy=e.y+Math.sin(e.a)*e.L/2-22,w=e.w*(k<.2?k*5:1-(k-.2)/.8);ctx.save();ctx.translate(cx,cy);ctx.rotate(e.a);ctx.globalCompositeOperation='lighter';for(const [m,c] of [[1.5,'rgba(70,130,255,.35)'],[.8,'rgba(150,205,255,.7)'],[.32,'rgba(255,255,255,1)']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-e.L/2,0);ctx.quadraticCurveTo(0,-w*m*.62,e.L/2,0);ctx.quadraticCurveTo(0,w*m*.62,-e.L/2,0);ctx.fill()}const im=TKX.nguyet,S=e.w>100?620:340;if(im.complete){ctx.globalAlpha=1-k;ctx.drawImage(im,(k<.3?1:2)*256,256,256,256,-S/2+e.L*(k-.5)*.5,-S/2,S,S)}ctx.restore()}
 for(const b of BOARS){if(b.st!=='tk'||!b.tk)continue;const e=b.tk;
  if(e.beam>0){const im=TKX.doc;for(let i=0;i<e.n;i++){const a=e.a+i/e.n*TAU,c=Math.cos(a),s=Math.sin(a)*.87;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(const [w,co] of [[70,'rgba(90,170,20,.22)'],[42,'rgba(150,230,50,.4)'],[17,'rgba(235,255,150,.85)']]){ctx.strokeStyle=co;ctx.lineWidth=w*(.9+.1*Math.sin(t0*30+i));ctx.beginPath();ctx.moveTo(b.x+c*34,b.y-70+s*20);const bm=tkBm(e,i);ctx.lineTo(b.x+c*bm,b.y-24+s*bm);ctx.stroke()}ctx.restore();if(im.complete)for(let u=90;u<e.beam;u+=74){const q=(u+t0*520)%e.beam,S=96+q*.09;if(q<50||q>tkBm(e,i))continue;ctx.save();ctx.globalAlpha=.8;ctx.drawImage(im,(1+((u/74|0)%2))*256,256,256,256,b.x+c*q-S/2,b.y-34+s*q-S*.55,S,S);ctx.restore()}}}
  if(e.sh>0&&e.mk){ctx.save();ctx.fillStyle='rgba(0,0,0,'+(.2+.42*e.sh)+')';ctx.beginPath();ctx.ellipse(e.mk.x,e.mk.y,60+175*e.sh,(60+175*e.sh)*.6,0,0,7);ctx.fill();ctx.restore()}}}}
{const _d=drawBoar;drawBoar=function(){const b=B;if(b.st==='tk'&&b.inv&&(b.wolf||b.jz>=1300))return;
 if(b.tc&&b.nuo&&b.st!=='dead'){const z=80*b.sc;glow(hexRgb(ptMau(b)).toString(),b.x,b.y-44*b.sc-(b.jz||0),z,z*1.1,.3+.12*Math.sin(b.t*9))}
 if(b.st==='tk'&&b.tk&&b.tk.t<1){const T=tkSp(b),k=b.tk.t;glow(hexRgb(T.c).toString(),b.x,b.y-50*b.sc,170*k+60,150*k+50,.55)}
 _d();if(b.st==='tkm'){ctx.save();ctx.fillStyle='#ffe066';for(let i=0;i<4;i++){const a=t0*4+i*1.57;ctx.beginPath();ctx.arc(b.x+Math.cos(a)*42,b.y-118*(b.sc||1)*.9+Math.sin(a)*11,5,0,7);ctx.fill()}ctx.restore()}}}
function tkTest(){const b=BOARS.find(b=>b.tc&&b.st!=='dead');if(!b)return 'Chưa có yêu thú Trúc Cơ ở đây';b.tkCd=0;b.cd=0;if(b.st==='idle'||b.st==='move'||b.st==='hide'){b.st='chase';b.hid=0}return bName(b)+' sắp tung '+tkSp(b).n}
