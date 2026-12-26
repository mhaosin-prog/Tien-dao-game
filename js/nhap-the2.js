// Trúc Cơ: LINH DỊCH NHẬP THỂ cho tám hệ còn lại (Lôi ở nhap-the.js). Chung một nhịp: dị tượng tụ lại → ba lần nhập thân (NT_GIANG) → mang linh dịch NH_T giây → tan.
// Mỗi hệ một ảnh fx/nt-<hệ>.webp, 4 cột x 4 hàng ô 256: hàng 0 vật dị tượng · 1 nhập thân (mở, đầy, nổ, tan; chân ở đáy) · 2 quầng thân lặp · 3 dấu dưới đất (dẹt)
const NV={   // c: màu chính · t: màu trời [r,g,b, lúc nghi lễ, lúc sau] · dac: ảnh đặc (không cộng sáng) · gy: tâm dấu đất trong ô · h: hạt khi trúng · w: hạt thời tiết
 kim:{c:'#ffd76a',l:'#fff6d8',t:[74,40,0,.66,.34],gy:128,h:'kim',w:'kiem'},moc:{c:'#7df09a',l:'#eaffd8',t:[0,58,40,.62,.32],gy:170,h:'la',w:'la'},
 thuy:{c:'#5ac0ff',l:'#e8fbff',t:[0,30,88,.68,.4],gy:130,h:'giot',w:'mua'},hoa:{c:'#ff8a3a',l:'#fff2c0',t:[104,8,0,.64,.38],gy:160,h:'tan',w:'tan'},
 tho:{c:'#e0a850',l:'#ffeec0',t:[58,34,6,.62,.3],gy:140,h:'da',w:'bui',dac:1},bang:{c:'#8fdcff',l:'#ffffff',t:[26,76,130,.6,.36],gy:140,h:'bang',w:'tuyet'},
 quang:{c:'#ffe28a',l:'#ffffff',t:[34,28,52,.7,.24],gy:140,h:'sao',w:'sao'},am:{c:'#8a6cff',l:'#c8b8ff',t:[4,2,12,.8,.5],gy:140,h:'khoi',w:'khoi',dac:1}};
const NVI={},NVS={k:'',toi:0,chop:0,set:[],vet:[],bong:[],chem:[],roi:[],no:[],dot:[],sw:0,lan:0,n:0,xoa:0};
for(const k in NV){NTH[k]=1;NV[k].rgb=hexRgb(NV[k].c)}
const nvI=k=>NVI[k]||(NVI[k]=loadImg('fx/nt-'+k+'.webp')),nvOn=()=>!SG&&!!NH&&!!NV[NH.k]&&P.ko<=0&&FIGHT();
// vẽ một ô: s cỡ, a độ rõ, r xoay, lat lật
function nvO(k,c,r,x,y,s,a=1,xoay=0,lat=0,sy=1){const im=nvI(k);if(!im.complete||!im.naturalWidth||a<=0)return;ctx.save();ctx.globalAlpha=Math.min(1,a);ctx.globalCompositeOperation='source-over';ctx.translate(x,y);if(xoay)ctx.rotate(xoay);if(lat||sy!==1)ctx.scale(lat?-1:1,sy);ctx.drawImage(im,c*256,r*256,256,256,-s/2,-s/2,s,s);ctx.restore()}
const nvDat=(k,c,x,y,s,a)=>nvO(k,c,3,x,y-(NV[k].gy-128)/256*s,s,a);
function nvChan(k,c,x,y,s,a,lat){nvO(k,c,1,x,y-s*(236-128)/256+4,s,a,0,lat)}   // hàng nhập thân: đáy ô ở chân
function nvMo(k){const N=NH;N.n=0;N.cd=1e9;N.p=NT_LE+1;N.hits=0;if(k==='thuy')N.hm=N.hp=Math.round(ST.hp*.25*elPow('thuy'));else N.hp=0;if(k==='am'){N.x=P.x-46;N.y=P.y-6}
 Object.assign(NVS,{k,n:0,xoa:0});for(const q of ['set','vet','bong','chem','roi','no','dot'])NVS[q].length=0;NVS.hat=Array.from({length:26},(_,i)=>({a:i*2.399,r:120+Math.random()*170,h:Math.random()*150,p:Math.random()*6,s:.7+Math.random()*.7,l:.35+i/26*.75}));nvI(k)}
{const _=ntMo;ntMo=function(k){const r=_(k);if(NV[k])nvMo(k);return r}}
const nvGay=(b,m,o)=>{NVS.sw=1;try{return nhDanh(b,m,o)}finally{NVS.sw=0}};
const nvVung=(x,y,r,m,o)=>{for(const b of BOARS)if(b.st!=='dead'&&!b.hid&&inOval(b,x,y,r))nvGay(b,m,o)};
function nvGiang(k,co){const C=NV[k];NVS.set.push({k,co,t:0,L:.55,f:Math.random()<.5});NVS.chop=Math.max(NVS.chop,.45+.25*co);kpBurst(C.h,P.x,P.y-24,24,300,{r:50});spark(P.x,P.y-20,C.c,16,180,.8,60);kpWave(P.x,P.y-4,180*co,C.c,{lw:11});shake(3+3*co,.25);SFX.play(k==='bang'||k==='tho'?'shatter':'voidBurst')}
function nvTick(N,dt){const k=N.k,S=NVS,C=NV[k];
 if(N.t<NT_LE){P.safe=Math.max(P.safe||0,.15);P.dir='down';while(N.n<3&&N.t>=NT_GIANG[N.n]){N.n++;nvGiang(k,.7+.22*N.n);if(N.n===3)nvVung(P.x,P.y,170,.8,{kb:60,heavy:1})}return}
 if(P.moving&&!P.fly){const v=S.vet[S.vet.length-1];if(!v||Math.hypot(v.x-P.x,v.y-P.y)>34){S.vet.push({x:P.x,y:P.y,t:0,L:k==='moc'||k==='bang'?3.2:1.9,s:74+Math.random()*26,p:Math.random()*6});if(S.vet.length>22)S.vet.shift()}}
 N.p-=dt;
 if(k==='moc'){if(N.p<=0){N.p=1;if(P.hp<ST.hp){const h=Math.min(ST.hp-P.hp,Math.round(ST.hp*.02*elPow('moc')));P.hp+=h;floats.push({x:P.x,y:P.y-150,t:.8,s:'+'+h,c:'#8ff0a0'})}}}
 else if(k==='hoa'){if(N.p<=0){const b=nhGan(P.x,P.y,400);if(b){N.p=3;S.roi.push({x:b.x,y:b.y,t:0,L:.42})}}}
 else if(k==='quang'){if(N.p<=0){N.p=3;N.act=.5;P.dots=null;P.webT=P.mezT=P.slT=0;S.no.push({k,c:2,x:P.x,y:P.y,t:0,L:.5,s:330,dat:1});kpWave(P.x,P.y-4,250,'#ffe9a0',{lw:10});S.chop=Math.max(S.chop,.35);for(const b of BOARS)if(b.st!=='dead'&&inOval(b,P.x,P.y,250)){nvGay(b,.3,{kb:6});if(b.st!=='dead')blind(b,2)}}}
 else if(k==='bang'){for(const b of BOARS){if(b.st==='dead')continue;const o=inOval(b,P.x,P.y,150);if(o)b.nvL=(b.nvL||0)+dt;else if(b.nvL>0)b.nvL=Math.max(0,b.nvL-dt);if(b.nvL>=1.8&&!(b.nvM>t0)){b.nvL=0;b.nvM=t0+4;S.no.push({k,c:1,x:b.x,y:b.y,t:0,L:.6,s:170});nvGay(b,.3,{kb:2});if(b.st!=='dead')kpFrz(b,1.3)}}}
 else if(k==='am'){const s=D8_LEFT[P.dir]?1:-1;N.x+=(P.x+s*48-N.x)*Math.min(1,dt*7);N.y+=(P.y-6-N.y)*Math.min(1,dt*7)}
 // Kim: mỗi nhát chém phóng một đạo kiếm quang
 if(k==='kim'){if(P.atk>0&&!S.dang&&1-P.atk/P.atkT>.25){S.dang=1;const v=V[P.dir],a=Math.atan2(v[1],v[0]);S.chem.push({x:P.x+v[0]*40,y:P.y+v[1]*30,a,t:0,L:.42,hit:new Set()});SFX.play('swing',.6)}if(P.atk<=0)S.dang=0}
 for(let i=S.chem.length-1;i>=0;i--){const q=S.chem[i];q.t+=dt;q.x+=Math.cos(q.a)*680*dt;q.y+=Math.sin(q.a)*680*dt;for(const b of BOARS)if(b.st!=='dead'&&!q.hit.has(b)&&Math.hypot(b.x-q.x,(b.y-q.y)*1.2)<52+boarR(b)*.5){q.hit.add(b);nvGay(b,.35,{kb:6});kpBurst('kim',b.x,b.y-36,10,240,{r:20})}if(q.t>=q.L)S.chem.splice(i,1)}
 for(let i=S.roi.length-1;i>=0;i--){const q=S.roi[i];if((q.t+=dt)>=q.L){S.roi.splice(i,1);S.no.push({k:'hoa',c:2,x:q.x,y:q.y,t:0,L:.5,s:250,chan:1});kpBurst('tan',q.x,q.y-20,20,280,{r:40});shake(3,.2);SFX.play('hitH');nvVung(q.x,q.y,100,.6,{kb:26,heavy:1})}}
 for(let i=S.dot.length-1;i>=0;i--){const q=S.dot[i];if((q.t-=dt)<=0){q.t=.5;q.n--;if(q.b.st!=='dead'&&BOARS.includes(q.b)){EPK='hoa';NVS.sw=1;try{dotHit(q.b,.1)}finally{EPK=null;NVS.sw=0}spark(q.b.x,q.b.y-40,'#ff9a4a',4,70,.6,50)}if(q.n<=0||q.b.st==='dead')S.dot.splice(i,1)}}}
// đòn đánh trúng
for(const _ of [hitBoar])hitBoar=function(d,o={}){const b=B,h0=b&&b.hp;_(d,o);if(SG||DU||NVS.sw||!b||!nvOn()||NH.t<NT_LE||o.dot||o._nh||!(b.hp<h0)||NVS.lan>P.t)return;NVS.lan=P.t+.12;const k=NH.k,C=NV[k],x=b.x,y=b.y,sc=b.sc||1;kpBurst(C.h,x,y-38*sc,10,230,{r:24});
 if(k==='hoa'){const q=NVS.dot.find(q=>q.b===b);if(q)q.n=3;else NVS.dot.push({b,t:.5,n:3});NVS.no.push({k,c:1,x,y,t:0,L:.32,s:130*sc,chan:1})}
 else if(k==='tho'){if(++NH.hits%3===0){NVS.no.push({k,c:2,x,y,t:0,L:.55,s:250,chan:1});shake(5,.25);SFX.play('hitH');dust(x,y,8,0,0,80,1.1);nvVung(x,y,120,.45,{kb:20,heavy:1})}}
 else if(k!=='am'&&k!=='kim')NVS.no.push({k,c:k==='moc'?0:2,x,y,t:0,L:.34,s:120*sc,chan:1});B=b};
// Thổ: giáp đá giảm 30% sát thương
for(const _ of [hurtPlayer])hurtPlayer=function(d,x,y){if(!SG&&!DU&&ntOn('tho')&&NH.t>=NT_LE)d=Math.max(1,Math.round(d*.7));return _(d,x,y)};
function nvKhung(dt){const S=NVS,on=nvOn(),k=on?NH.k:S.k,C=NV[k];if(!C)return;const D=on?NH.t<NT_LE?C.t[3]:C.t[4]:0;S.toi+=(D-S.toi)*Math.min(1,dt*(on?3.4:2));if(!on)S.toi=Math.max(0,S.toi-dt*.12);if(S.chop>0)S.chop-=dt*3.6;
 for(const q of ['set','no'])for(let i=S[q].length-1;i>=0;i--)if((S[q][i].t+=dt)>=S[q][i].L)S[q].splice(i,1);for(let i=S.vet.length-1;i>=0;i--)if((S.vet[i].t+=dt)>=S.vet[i].L)S.vet.splice(i,1);
 if(on&&P.moving&&NH.t>NT_LE){S.bt=(S.bt||0)-dt;if(S.bt<=0){S.bt=.08;S.bong.push([P.x,P.y,P.dir,0]);if(S.bong.length>3)S.bong.shift()}}for(let i=S.bong.length-1;i>=0;i--)if((S.bong[i][3]+=dt)>.28)S.bong.splice(i,1);
 if(!on){S.chem.length=S.roi.length=S.dot.length=0;if(S.cu&&S.k){S.no.push({k:S.k,c:3,x:P.x,y:P.y,t:0,L:.6,s:260,chan:1});kpBurst(C.h,P.x,P.y-50,20,240,{r:50})}}S.cu=on;if(!on&&!S.toi&&!S.no.length)S.k=''}
{const _=updateMinimap;updateMinimap=function(dt){if(!SG)nvKhung(dt);_(dt)}}
{const _=switchScene;switchScene=function(to){Object.assign(NVS,{toi:0,chop:0,cu:false,k:''});for(const q of ['set','vet','bong','chem','roi','no','dot'])NVS[q].length=0;return _(to)}}
// ===== trời và thời tiết =====
const nvM=(a,b)=>((a%b)+b)%b,nvR=(i,j)=>nvM(Math.sin(i*127.1+j*311.7)*43758.5453,1);
function nvTroi(){const S=NVS;if(S.toi<=0||!S.k)return;const C=NV[S.k],x=VIEW.x0,y=VIEW.y0,w=VIEW.x1-x,h=VIEW.y1-y,px=P.x,py=P.y-50,c=C.t[0]+','+C.t[1]+','+C.t[2];ctx.save();const g=ctx.createRadialGradient(px,py,40,px,py,w*.6);g.addColorStop(0,'rgba('+c+','+S.toi*.5+')');g.addColorStop(.4,'rgba('+c+','+S.toi*.85+')');g.addColorStop(1,'rgba('+c+','+Math.min(.95,S.toi*1.45)+')');ctx.fillStyle=g;ctx.fillRect(x-20,y-20,w+40,h+40);
 const G=gfxFx();if(G){const n=G>1?44:22,t=P.t,le=nvOn()&&NH.t<NT_LE,A=Math.min(1,S.toi*2.6),k=C.w,W=w+80,H=h+80;for(let i=0;i<n;i++){const a=nvR(i,1),b=nvR(i,2),z=.6+nvR(i,3)*.8;let dx=0,dy=0;
  if(k==='mua')dy=le?0:t*620*z;else if(k==='tuyet'){dy=t*62*z;dx=Math.sin(t*1.3+i)*22}else if(k==='tan'){dy=-t*95*z;dx=Math.sin(t*2+i)*18}else if(k==='la'){dy=t*52*z;dx=t*46*z+Math.sin(t*2+i)*20}else if(k==='bui'){dy=-t*(le?120:24)*z}else if(k==='sao'){dy=-t*36*z}else if(k==='kiem'){dy=t*420*z}else{dy=-t*30*z;dx=Math.sin(t+i)*30}
  const X=x-40+nvM(a*W*3+dx-x,W),Y=y-40+nvM(b*H*3+dy-y,H),nh=.5+.5*Math.sin(t*4*z+i*2);ctx.globalAlpha=A*(.45+.4*nh);
  if(k==='mua'){ctx.fillStyle='#bfe8ff';if(le){ctx.beginPath();ctx.ellipse(X,Y,2.2*z,3.6*z,0,0,7);ctx.fill()}else ctx.fillRect(X,Y,1.5,17*z)}
  else if(k==='kiem'){ctx.fillStyle=i%3?'#ffd76a':'#fff6d8';ctx.beginPath();ctx.moveTo(X-1.8*z,Y);ctx.lineTo(X+1.8*z,Y);ctx.lineTo(X,Y+24*z);ctx.fill()}
  else if(k==='la'){ctx.fillStyle=['#8ff0a0','#5fd080','#ffb8d8','#d8f58a'][i&3];ctx.beginPath();ctx.ellipse(X,Y,5.5*z,2.4*z*(.35+Math.abs(Math.sin(t*3+i))),t*1.5+i,0,7);ctx.fill()}
  else if(k==='bui'){ctx.fillStyle=i%2?'#a88458':'#7a5c3a';const s=2.5+3.4*z;ctx.save();ctx.translate(X,Y);ctx.rotate(t*z+i);ctx.fillRect(-s/2,-s/2,s,s*.8);ctx.restore()}
  else if(k==='khoi'){ctx.fillStyle=i%4?'#05030c':'#9a7cff';const s=i%4?9*z:1.8;ctx.globalAlpha*=i%4?.5:1;ctx.beginPath();ctx.arc(X,Y,s,0,7);ctx.fill()}
  else{ctx.globalCompositeOperation='lighter';ctx.fillStyle=k==='tan'?(i%2?'#ff8a3a':'#ffd070'):k==='sao'?'#ffe9a8':'#ffffff';ctx.beginPath();ctx.arc(X,Y,(k==='tuyet'?2.3:1.9)*z,0,7);ctx.fill();if(k==='sao'&&i%3===0){ctx.fillRect(X-6*z,Y-.6,12*z,1.2);ctx.fillRect(X-.6,Y-6*z,1.2,12*z)}ctx.globalCompositeOperation='source-over'}}}
 ctx.restore()}
// ===== dưới đất, sau lưng nhân vật =====
const nvE=u=>u<=0?0:u>=1?1:1-Math.pow(1-u,3);
function nvSau(){const S=NVS;for(const v of S.vet){const u=v.t/v.L;nvDat(S.k,u<.12?0:u<.8?1:3,v.x,v.y,v.s*(S.k==='bang'?1.35:1)*Math.min(1,.6+v.t*4),(u<.6?1:1-(u-.6)/.4)*(S.k==='kim'||S.k==='quang'?.55:.8))}
 if(S.bong.length&&!P.hvb){const F=P.bongTat,d=P.dir,yf=P.flh>0?pkZ():0;P.bongTat=1;for(const b of S.bong){P.dir=b[2];ctx.save();ctx.globalAlpha=.34*(1-b[3]/.28);if(S.k==='am')ctx.filter='brightness(.1)';sprite(b[0],b[1]-yf,P.dir==='left',0,1,1);ctx.restore()}P.dir=d;P.bongTat=F}
 if(!nvOn()||P.hvb)return;const N=NH,k=N.k,t=N.t,le=t<NT_LE,X=P.x,Y=P.y,yf=P.flh>0?pkZ():0,e=nvE(t/1.1),cuoi=Math.min(1,(N.T-t)/1),f=(P.t*6|0)%2+1;
 // vòng dưới chân
 const R=k==='bang'?330:k==='tho'?le?300:0:k==='am'?le?330:190:k==='moc'?le?380:210:k==='hoa'?le?300:170:k==='thuy'?le?320:180:le?330:190;if(R)nvDat(k,le&&t<.3?0:f,X,Y,R*(le?e:1),(le?.95:k==='bang'?.62:.72)*cuoi);
 if(k==='kim'&&!le)for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.36,r=70+3*Math.sin(t*3+i),q=nvE((t-NT_LE-i*.05)/.35);nvO('kim',i%2,0,X+Math.cos(a)*r*q*1.12,Y-62-yf+Math.sin(a)*r*q,108,.92*q*cuoi,a+Math.PI*1.5+Math.PI)}   // quạt kiếm sau lưng, mũi chĩa ra ngoài
 if(k==='quang'&&!le){const q=nvE((t-NT_LE)/.4);glow('255,226,140',X,Y-84-yf,110,110,.42*cuoi);nvO('quang',0,0,X,Y-84-yf,(150+(N.act>0?26:0))*q,.85*cuoi,t*.5)}
 if(k==='am'&&!le)nvO('am',0,0,X,Y-40-yf,200,.6*cuoi)}
{const _=drawKPGround;drawKPGround=function(){_();if(!SG&&NVS.k)nvSau()}}
// ===== dị tượng tụ lại, phía trước =====
function nvTu(k,t){const X=P.x,Y=P.y,S=NVS,top=VIEW.y0+50,C=NV[k],mo=Math.min(1,t/.25),het=t>1.25?Math.max(0,1-(t-1.25)/.2):1;
 if(k==='kim'){const n=15;for(let i=0;i<n;i++){const li=.6+((i*7)%n)*.042,x0=X+(i-7)*31,y0=Math.max(Y-215,top)-24*Math.cos((i-7)/7*1.4)+Math.sin(t*22+i)*1.6,a0=nvE((t-i%5*.05)/.3),u=(t-li)/.15;if(u>=1)continue;const v=Math.max(0,u),w=v*v,x=x0+(X-x0)*w,y=y0+(Y-58-y0)*w,g=Math.atan2(Y-58-y0,X-x0)-Math.PI/2;nvO('kim',u>0?2:0,0,x,y-(1-a0)*46,112,a0,u>-1?g*Math.min(1,u+1):0)}}
 else if(k==='moc'){for(const h of S.hat){const u=Math.min(1,t/(h.l+.35));if(u>=1)continue;const r=h.r*(1-u*u),a=h.a+u*5;ctx.save();ctx.globalAlpha=Math.min(1,u*4);ctx.translate(X+Math.cos(a)*r,Y-50+Math.sin(a)*r*.45-h.h*.3*(1-u));ctx.rotate(a*2);ctx.fillStyle=['#8ff0a0','#5fd080','#ffb8d8','#d8f58a'][h.p&3];ctx.beginPath();ctx.ellipse(0,0,7*h.s,3.2*h.s,0,0,7);ctx.fill();ctx.restore()}for(let i=0;i<4;i++){const u=(t-.1*i)/.9;if(u>0&&u<1){const a=i*1.57+u*4.2,r=190*(1-u);nvO('moc',(t*9|0)%4,0,X+Math.cos(a)*r,Y-52+Math.sin(a)*r*.5,110,Math.sin(u*3.14),a+Math.PI*.75)}}}
 else if(k==='thuy'){for(const sg of [-1,1])for(let j=0;j<2;j++){const u=(t-j*.3)/.85;if(u<=0||u>=1)continue;const x=X-sg*(330*(1-u*u)+6);nvO('thuy',(t*10|0)%4,0,x,Y-70,190+70*u,Math.min(1,u*4)*(u>.85?(1-u)/.15:1),0,sg<0)}for(const h of S.hat){const u=Math.min(1,t/(h.l+.3));if(u>=1)continue;const r=h.r*(1-u*u),a=h.a+u*3;ctx.save();ctx.globalAlpha=.9;ctx.fillStyle='#8fdcff';ctx.beginPath();ctx.ellipse(X+Math.cos(a)*r,Y-60+Math.sin(a)*r*.55-h.h*.3*(1-u),3.4*h.s,5*h.s,a,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(X+Math.cos(a)*r-1,Y-61+Math.sin(a)*r*.55-h.h*.3*(1-u),1.6,1.6);ctx.restore()}}
 else if(k==='hoa'){for(let i=0;i<11;i++){const u=(t-i*.095)/.42;if(u<=0||u>=1.7)continue;const a=i*2.4,r=70+i*17,x=X+Math.cos(a)*r*1.3,y=Y+Math.sin(a)*r*.55;if(u<1)nvO('hoa',(t*12+i|0)%4,0,x+(1-u)*120,y-30-(1-u)*300,104,Math.min(1,u*5),.38);else{const q=(u-1)/.7;nvChan('hoa',q<.5?1:3,x,y,110,1-q*.7)}}}
 else if(k==='tho'){for(let i=0;i<13;i++){const a=i*.483*2+.3,r=95+i%4*38,x0=X+Math.cos(a)*r*1.35,y0=Y+Math.sin(a)*r*.55,l=nvE((t-i*.03)/.55),u=Math.max(0,(t-.72-i*.034)/.17);if(u>=1)continue;const w=u*u,y1=y0-(70+i%3*34)*l+Math.sin(t*5+i)*4;ctx.save();ctx.globalAlpha=.3*l*(1-u);ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x0,y0,20,6,0,0,7);ctx.fill();ctx.restore();nvO('tho',i%4,0,x0+(X-x0)*w,y1+(Y-58-y1)*w,62+i%3*22,l,t*1.5+i)}}
 else if(k==='bang'){for(let i=0;i<8;i++){const a=i*.785+.4,u=(t-.1-i*.06)/.35;if(u<=0||t>1.3)continue;const z=nvE(u);nvChan('bang',t>1.16?2:u<.4?0:1,X+Math.cos(a)*165,Y+Math.sin(a)*78,(100+i%3*22)*z,het)}for(const h of S.hat){const u=Math.min(1,t/(h.l+.3));if(u>=1)continue;const r=h.r*(1-u*u),a=h.a-u*4;ctx.save();ctx.globalAlpha=.9;ctx.translate(X+Math.cos(a)*r,Y-60+Math.sin(a)*r*.5);ctx.rotate(a);ctx.fillStyle='#dff6ff';ctx.beginPath();ctx.moveTo(0,-7*h.s);ctx.lineTo(3*h.s,0);ctx.lineTo(0,7*h.s);ctx.lineTo(-3*h.s,0);ctx.fill();ctx.restore()}}
 else if(k==='quang'){const u=nvE(t/.55),y=Math.max(Y-230,top)+(Y-84-Math.max(Y-230,top))*nvE((t-.9)/.5);ctx.save();ctx.globalCompositeOperation='lighter';const y0=VIEW.y0-30,L=430,gr=ctx.createLinearGradient(0,y0,0,y0+L);gr.addColorStop(0,'rgba(255,238,190,.9)');gr.addColorStop(.55,'rgba(255,226,150,.4)');gr.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=gr;for(let i=0;i<9;i++){const a=(i-4)*.17+Math.sin(t*1.1+i*1.7)*.05;for(const w of [30,17,7]){ctx.globalAlpha=(.09+.05*Math.sin(t*4+i*2))*u;ctx.beginPath();ctx.moveTo(X-w*.25,y0);ctx.lineTo(X+w*.25,y0);ctx.lineTo(X+Math.sin(a)*L+w,y0+Math.cos(a)*L);ctx.lineTo(X+Math.sin(a)*L-w,y0+Math.cos(a)*L);ctx.fill()}}ctx.restore();glow('255,232,160',X,y,120,120,.6*u);nvO('quang',0,0,X,y,(250-100*nvE((t-.9)/.5))*u,.95,t*1.4)}
 else if(k==='am'){for(let i=0;i<12;i++){const u=(t-i*.05)/.85;if(u<=0||u>=1)continue;const a=i*.524*1.0+.2,r=360*(1-u*u);for(let j=0;j<4;j++){const q=r+j*34*(1-u);nvO('am',(i+j)%4,0,X+Math.cos(a+j*.07)*q,Y-48+Math.sin(a+j*.07)*q*.55,(92-j*16)*(1-.4*u),.75*Math.min(1,u*5),i+t*2)}}}}
// nhật thực treo trên trời: Ám
function nvNhat(t,a){const X=P.x,y=Math.max(P.y-215,VIEW.y0+64),u=nvE(t/.6),r=34;ctx.save();ctx.globalAlpha=a;ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,y,r*.9,X,y,r*3.4);g.addColorStop(0,'rgba(190,150,255,.95)');g.addColorStop(.18,'rgba(130,80,240,.5)');g.addColorStop(1,'rgba(60,20,160,0)');ctx.fillStyle=g;ctx.fillRect(X-r*4,y-r*4,r*8,r*8);ctx.strokeStyle='rgba(235,220,255,.8)';ctx.lineWidth=1.6;for(let i=0;i<14;i++){const b=i*.449+t*.08,l=r*(1.3+.5*nvR(i,5)+.12*Math.sin(t*3+i));ctx.globalAlpha=a*.5;ctx.beginPath();ctx.moveTo(X+Math.cos(b)*r,y+Math.sin(b)*r);ctx.lineTo(X+Math.cos(b)*l,y+Math.sin(b)*l);ctx.stroke()}
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=a;ctx.fillStyle='#ffdf9a';ctx.beginPath();ctx.arc(X,y,r-1,0,7);ctx.fill();ctx.beginPath();ctx.arc(X,y,r-1,0,7);ctx.clip();ctx.fillStyle='#040209';ctx.beginPath();ctx.arc(X+(1-u)*r*2.1,y-(1-u)*r*.6,r,0,7);ctx.fill();ctx.restore()}
// ba lần nhập thân, người hiện bóng đen viền sáng
function nvNhap(){for(const q of NVS.set){const C=NV[q.k],u=q.t/q.L,c=u<.16?0:u<.45?1:u<.7?2:3,a=u<.6?1:1-(u-.6)/.4,X=P.x,Y=P.y,s=(q.k==='quang'?330:q.k==='kim'?270:260)*q.co;ctx.save();glow(C.rgb,X,Y-70,120*q.co,150*q.co,.75*a);nvChan(q.k,c,X,q.k==='kim'?Y-Math.max(0,1-u/.12)*180:Y+10,s,a*(C.dac?.95:.9),q.f);
  if(nvOn()&&NH.t<NT_LE+.1&&u<.6){const F=P.bongTat,al=u<.3?.95:.95*(1-(u-.3)/.3);P.bongTat=1;ctx.globalAlpha=al;ctx.filter='brightness(0) invert(1)';ctx.globalAlpha=al*.9;for(const [x,y] of [[-2.5,0],[2.5,0],[0,-2.5]])sprite(X+x,Y+y,false,0,1,1);ctx.globalAlpha=al;ctx.filter='brightness(.1) saturate(2)';sprite(X,Y,false,0,1,1);ctx.filter='none';P.bongTat=F}ctx.restore()}}
// nhát chém mang màu hệ: lưỡi liềm sáng quét theo hướng đánh
function nvLiem(x,y,g,R,d,q,w,C,a){const am=NVS.k==='am',a0=g-d*1.25,a1=a0+d*2.5*q,n=18;ctx.save();ctx.translate(x,y);ctx.scale(1,.74);for(const [dw,c,al] of [[1.9,C.c,.2],[1.15,C.c,.6],[.62,am?'#0a0518':C.c,.95],[.2,C.l,.9]]){ctx.globalCompositeOperation=am||dw===.62?'source-over':'lighter';ctx.globalAlpha=a*al;ctx.fillStyle=c;ctx.beginPath();for(let k=0;k<2;k++)for(let m=0;m<=n;m++){const i=k?n-m:m,u=i/n,z=a0+(a1-a0)*u,b=w*dw*Math.pow(Math.sin(Math.PI*Math.min(1,u*.86+.07)),.9)*(.35+.65*u),r=k?R-b*.8:R+b*.28;ctx.lineTo(Math.cos(z)*r,Math.sin(z)*r)}ctx.fill()}ctx.restore()}
function nvThan(){if(!nvOn()||P.hvb||P.hvS)return;const N=NH,k=N.k,C=NV[k],yf=P.flh>0?pkZ():0,le=N.t<NT_LE,cuoi=Math.min(1,(N.T-N.t)/1.2),X=P.x,Y=P.y-yf,A=(le?N.n/3:1)*cuoi,G=gfxFx();if(A<=0)return;ctx.save();
 if(k!=='am')glow(C.rgb,X,Y-58,92,104,(k==='tho'?.22:.4)*A*(.85+.15*Math.sin(P.t*6)));
 if(!le){const f=(P.t*8|0)%4;nvO(k,f,2,X,Y-62,k==='tho'?180:206+4*Math.sin(P.t*5),(k==='am'?.7:C.dac?.95:.62)*A)}
 if(!le&&G&&Math.random()<(G>1?.45:.22))kpBurst(C.h,X+(Math.random()-.5)*50,Y-20-Math.random()*80,1,50,{r:8});
 if(P.atk>0&&!le){const v=V[P.dir],e=1-P.atk/P.atkT;if(e>.1&&e<.85){const q=Math.min(1,(e-.1)*3.4),d=(P.cs||0)%2?-1:1,a=e<.5?1:1-(e-.5)/.35;nvLiem(X+v[0]*8,Y-50+v[1]*6,Math.atan2(v[1],v[0]),100+24*e,d,q,26,C,a)}}
 ctx.restore()}
function nvTruoc(){const S=NVS;for(const q of S.no){const u=q.t/q.L,a=u<.5?1:1-(u-.5)/.5,s=q.s*(.8+.3*nvE(u*1.5));if(q.dat)nvDat(q.k,q.c,q.x,q.y,s*1.3,a);else nvChan(q.k,u>.72?3:q.c,q.x,q.y+4,s,a)}
 for(const q of S.chem){const u=q.t/q.L,a=u<.6?1:1-(u-.6)/.4;glow('255,210,100',q.x,q.y-46,60,60,.5*a);nvLiem(q.x-Math.cos(q.a)*62,q.y-46-Math.sin(q.a)*48,q.a,74,1,1,24,NV.kim,a);nvLiem(q.x-Math.cos(q.a)*62,q.y-46-Math.sin(q.a)*48,q.a,74,-1,1,24,NV.kim,a);nvO('kim',2,0,q.x,q.y-46,120,a,q.a-Math.PI/2)}
 for(const q of S.roi){const u=q.t/q.L;ctx.save();ctx.globalAlpha=.5*u;ctx.fillStyle='#2a0600';ctx.beginPath();ctx.ellipse(q.x,q.y,46*u,17*u,0,0,7);ctx.fill();ctx.restore();const x=q.x+(1-u)*130,y=q.y-34-(1-u)*320;glow('255,130,40',x,y,70,70,.6);nvO('hoa',(P.t*12|0)%4,0,x,y,150,1,.38)}}
{const _=drawKP;drawKP=function(){if(SG||!NVS.k){_();return}nvTroi();_();const on=nvOn(),N=NH,le=on&&N.t<NT_LE;if(NVS.k==='am'&&NVS.toi>0)nvNhat(on?N.t:9,Math.min(1,NVS.toi*(on&&!le?1.9:2.4)));nvThan();if(le)nvTu(N.k,N.t);nvNhap();nvTruoc();
 if(NVS.chop>0){ctx.save();ntA(Math.min(.3,NVS.chop*.38),'lighter');ctx.fillStyle=NVS.k==='am'?'#3a1c8a':NV[NVS.k].c;ctx.fillRect(VIEW.x0-20,VIEW.y0-20,VIEW.x1-VIEW.x0+40,VIEW.y1-VIEW.y0+40);ctx.restore()}}}
