// Công pháp hệ Ám: ăn mòn, hút máu, ẩn thân. Cần linh căn Ám.
for(const i of [1,2,3]){KP_FX['a'+i]=loadImg('fx/kpa'+i+'.webp');KP_SOLID['a'+i]=-1}   // hình đặc, không phát sáng
const aMark=(b,n)=>{if(b.st!=='dead')amAdd(b,n)};
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#1a1c34';
kpAdd({k:'vo-anh',n:'Vô Ảnh Kiếm',w:['Vô','Ảnh','Kiếm'],wt:'kiem',el:'am',ic:56,ink,mp:16,cd:7,T:.6,price:200,
 eff:'Chém ×40%, nửa giây sau vết chém mới rách ra ×155% và ăn mòn 1 tầng',desc:'Kiếm đã tra vào vỏ, vết thương mới nhớ ra mình phải mở.'},
 {ev:[.18],d8:1,rg:220,reach:78,aim:['fan',150,1],sp:(t,T,S,N)=>N(1,t<.1?0:t<.18?1:t<.36?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),L=[];each(b=>{if(inCone(b,P.x,P.y,a,145,1)){kHit(b,.4,kO('am',{kb:2,bst}));L.push(b)}});dumHit(P.x+ux*85,P.y+uy*75,75,1.95);
  const S=L.length?L.slice(0,4):[{x:P.x+ux*90,y:P.y+uy*78,sc:1}],r=ux<0?Math.PI:0;
  KPR.push({k:'avet',t:0,step(e){if(!e.n&&e.t>=.5){e.n=1;for(const b of L)if(b.st!=='dead'){kHit(b,1.55,kO('am',{kb:22,heavy:1,bst}));aMark(b,1)}for(const b of S)kpBurst('khoi',b.x,b.y-44,8,260,{r:50});if(L.length){shake(4,.2);hitStop(.04);SFX.play('hitH')}}return e.t<1.05},
   draw(e){const k=e.t,f=k<.5?0:k<.58?1:k<.82?2:3;for(const b of S)kfx('a1',0,f,b.x,b.y-44*(b.sc||1),k<.5?190:230,k<.5?Math.min(.95,k*12):k>.82?(1.05-k)*4:1,r)}})}});
kpAdd({k:'thuc-cot',n:'Thực Cốt Chưởng',w:['Thực','Cốt','Chưởng'],wt:'quyen',el:'am',ic:57,ink,mp:16,cd:6,T:.68,price:200,
 eff:'In dấu tay đen ×160%, ăn mòn 2 tầng và rỉ máu 4 giây',desc:'Dấu tay in lên da, hơi lạnh ngấm vào xương. Bốn giây sau mới biết đau.'},
 {ev:[.24],rg:200,reach:62,aim:['fan',120,.9],sp:(t,T,S)=>S('khaison',t<.1?0:t<.22?1:t<.48?2:3),
 fn(K,ux,uy,a){let n=0;const dau=(x,y,b)=>KPR.push({k:'adau',t:0,step(e){if(b&&b.st!=='dead'){x=b.x;y=b.y}return e.t<1.3},draw(e){const k=e.t;kfx('a1',1,k<.08?0:k<.4?1:k<1?2:3,x,y-46*(b&&b.sc||1),k<.12?200-k*500:140,k>1?(1.3-k)*3.3:.95,0)}});
  each(b=>{if(inCone(b,P.x,P.y,a,118,.9)){kHit(b,1.6,kO('am',{kb:34,heavy:1}));aMark(b,2);kpDot(b,'thuc',4,ST.atkT*.2*elPow('am'),'#6f86b4');if(n++<3)dau(b.x,b.y,b)}});if(!n)dau(P.x+ux*78,P.y+uy*66);dumHit(P.x+ux*62,P.y+uy*62,66,1.6);kpBurst('khoi',P.x+ux*78,P.y+uy*66-46,14,300,{a,w:2});kpWave(P.x+ux*78,P.y+uy*66-8,95,'#6f86b4',{lw:7});shake(4,.2)}});
kpAdd({k:'u-minh',n:'U Minh Thích',w:['U','Minh','Thích'],wt:'thuong',el:'am',ic:58,ink,mp:16,cd:7,T:.66,price:200,
 eff:'Gai bóng tối trồi lên từ chính cái bóng của địch ×185%, choáng 0,3 giây',desc:'Ai cũng tin cái bóng của mình. Đó là chỗ thương này đâm lên.'},
 {ev:[.22],rg:280,aim:['pos',280,72],sp:(t,T,S)=>S('camthuong',t<.1?0:t<.22?1:t<.46?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'?K.tg:null,x=K.pd?P.x+ux*K.pd:g?g.x:P.x+ux*140,y=K.pd?P.y+uy*K.pd:g?g.y:P.y+uy*118;
  KPR.push({k:'agai',t:0,step(e){if(!e.n&&e.t>=.2){e.n=1;each(b=>{if(qR(b,x,y,72))kHit(b,1.85,kO('am',{kb:6,heavy:1,stun:.3,bst}))});dumHit(x,y,72,1.85);kpWave(x,y-4,115,'#6f86b4',{lw:8});kpBurst('khoi',x,y-30,12,320,{r:60});shake(4,.2);SFX.play('crack')}return e.t<.85},
   draw(e){const k=e.t,S=230;kfx('a1',2,k<.14?0:k<.2?1:k<.58?2:3,x,y-S*.37,S,k>.58?(.85-k)*3.6:Math.min(1,k*9),0)}})}});
kpAdd({k:'da-hanh',n:'Dạ Hành Kiếm',w:['Dạ','Hành','Kiếm'],wt:'kiem',el:'am',ic:59,ink,mp:26,cd:14,T:.45,grade:T,price:800,
 eff:'Tan vào bóng đêm 3 giây, yêu thú thường mất dấu; đòn đầu tiên khi lộ thân cộng thêm ×220% và ăn mòn 2 tầng',desc:'Lông quạ rơi xuống, người đã không còn ở đó. Lần sau thấy nhau là thấy mũi kiếm.'},
 {ev:[.2],rg:100,aim:['self',90],sp:(t,T,S)=>S('luuvan',Math.floor(t/T*4)%4),
 fn(){P.dh=3;P.dhB=kBoost();P.dhM=curKM();each(b=>{if(!b.boss&&!b.guard&&(b.st==='chase'||b.st==='tele'||b.st==='rtele')){b.st='idle';b.tm=1.2;floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-14,t:.8,s:'?',c:'#c8d4f0'})}});
  const x=P.x,y=P.y;KPR.push({k:'akhoi',t:0,step:e=>e.t<1,draw(e){const k=e.t;kfx('a2',0,k<.12?0:k<.36?1:k<.62?2:3,x,y-60-(k>.62?(k-.62)*50:0),k<.12?170:210+k*70,k>.62?(1-k)*2.6:Math.min(1,k*10),k>.36?(k-.36)*.9:0)}});kpBurst('khoi',x,y-50,18,260,{r:70});SFX.play('absorb')}});
kpAdd({k:'phe-huyet',n:'Phệ Huyết Trảo',w:['Phệ','Huyết','Trảo'],wt:'quyen',el:'am',ic:60,ink,mp:25,cd:9,T:.7,grade:T,price:800,
 eff:'2 trảo ×110%, hút lại 20% sát thương gây ra (tối đa 10% Sinh Lực)',desc:'Năm ngón hoá vuốt, mỗi vết cào đều uống no máu rồi mới rút về.'},
 {ev:[.16,.4],rg:200,reach:62,aim:['fan',130,1],sp:t=>[fistImg,ACW,CH,t<.1?0:t<.3?1:t<.38?0:4],
 fn(K,ux,uy,a){const x=P.x+ux*80,y=P.y+uy*68,l=K.ev===1;let s=0;each(b=>{if(inCone(b,P.x,P.y,a,128,1)){const h=b.hp;kHit(b,1.1,kO('am',{kb:l?30:6,heavy:l}));s+=h-b.hp;KPR.push({k:'amau',t:0,x:b.x,y:b.y-44,step(e,dt){const q=Math.min(1,dt*(3+e.t*16));e.x+=(P.x-e.x)*q;e.y+=(P.y-55-e.y)*q;return e.t<.7},draw(e){ctx.save();ctx.fillStyle='#c01c34';ctx.globalAlpha=.9;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(e.x+Math.sin(e.t*13+i*1.7)*11,e.y+Math.cos(e.t*11+i*2.1)*9,3.6-i*.5,0,7);ctx.fill()}ctx.restore()}})}});dumHit(x,y,72,1.1);
  if(s>0){K.hu=K.hu||0;const h=Math.round(Math.min(s*.2,ST.hp*.1-K.hu));if(h>0&&P.hp<ST.hp&&P.ko<=0){K.hu+=h;P.hp=Math.min(ST.hp,P.hp+h);floats.push({x:P.x,y:P.y-150-(l?18:0),t:.9,s:'+'+h,c:'#ff8a9a'})}}
  const r=(ux<0)!==l?Math.PI:0;fxK('a2',1,l?1:0,3,x,y-48,l?235:205,l?.48:.3,r);kpBurst('khoi',x,y-46,10,280,{r:50});shake(l?5:3,.18)}});
kpAdd({k:'toa-hon',n:'Tỏa Hồn Thương',w:['Tỏa','Hồn','Thương'],wt:'thuong',el:'am',ic:61,ink,mp:25,cd:11,T:.7,grade:T,price:800,
 eff:'Cọc đen đóng đinh cái bóng ×190%, địch quanh đó đứng yên 2 giây và ăn mòn 3 tầng',desc:'Đóng đinh cái bóng thì hồn không đi được, hồn không đi thì xác cũng đứng lại.'},
 {ev:[.24],rg:280,aim:['pos',280,70],sp:(t,T,S,N)=>N(2,t<.12?0:t<.24?1:t<.46?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'?K.tg:null,x=K.pd?P.x+ux*K.pd:g?g.x:P.x+ux*140,y=(K.pd?P.y+uy*K.pd:g?g.y:P.y+uy*118)+6;
  KPR.push({k:'acoc',t:0,step(e){if(!e.n&&e.t>=.18){e.n=1;each(b=>{if(qR(b,x,y,70)){kHit(b,1.9,kO('am',{kb:1,heavy:1,bst}));kpRoot(b,2);b.rootT=0;aMark(b,3)}});dumHit(x,y,70,1.9);kpWave(x,y-4,130,'#6f86b4',{lw:10});kpBurst('khoi',x,y-14,16,340,{r:70});shake(6,.26);hitStop(.05);SFX.play('hitH')}return e.t<2.5},
   draw(e){const k=e.t,S=250;kfx('a2',2,k<.18?0:k<.34?1:k<2.15?2:3,x,y-S*.36-(k<.18?(1-k/.18)*150:0),S,k>2.15?(2.5-k)*2.8:Math.min(1,k*12),0)}})}});
kpAdd({k:'nguyet-thuc',n:'Nguyệt Thực Trảm',w:['Nguyệt','Thực','Trảm'],wt:'kiem',el:'am',ic:62,ink,mp:52,cd:38,T:1.3,grade:U,price:3000,minLv:7,ult:1,
 eff:'Trăng bị nuốt dần, địch quanh 240 chậm lại; một nhát chém đôi mặt trăng ×470%, lóa mắt 2 giây',desc:'Khi trăng tắt hẳn, trong bóng tối chỉ có một tiếng kiếm.'},
 {ev:[.1,.92],rg:240,aim:['self',240],sp:(t,T,S,N)=>t<.86?S('giokiem',t<.2?0:1):N(0,t<.98?2:3),
 fn(K){if(!K.ev){KULT=1.25;each(b=>{if(qR(b,P.x,P.y,250))kSlow(b,1.2,.35,'a3')});SFX.play('absorb');
   KPR.push({k:'atrang',t:0,step(e){e.x=P.x;e.y=P.y;return P.ko<=0&&e.t<1.45},draw(){},pb(e){const k=e.t,S=k<.82?262+k*30:288,f=k<.3?0:k<.55?1:k<.82?2:3;kfx('a3',0,f,e.x,e.y-92,S*(f===3?1+(k-.82)*.3:1),f===3?(1.45-k)*2.2:Math.min(1,k*6),0)}});
   kGround('a3',1,[[0,.2],[1,.2],[2,.2],[3,.2],[0,.2]],P.x,P.y,600,1.35,{al:.7});return}
  each(b=>{if(qR(b,P.x,P.y,240)){kHit(b,4.7,kO('am',{kb:45,heavy:1}));aMark(b,1);blind(b,2)}});dumHit(P.x,P.y,230,4.7);const r=K.a;
  KPR.push({k:'achem',t:0,x:P.x,y:P.y,step:e=>e.t<.42,draw(e){const k=e.t/.42,L=290*Math.min(1,e.t/.07),w=15*(1-k)*(1-k)+.6;ctx.save();ctx.translate(e.x,e.y-52);ctx.rotate(-.42);for(const [m,c] of [[2.3,'rgba(12,14,26,.85)'],[1,'#dfe8ff']]){ctx.fillStyle=c;ctx.globalAlpha=1-k;ctx.beginPath();ctx.moveTo(-L,0);ctx.lineTo(0,-w*m);ctx.lineTo(L,0);ctx.lineTo(0,w*m);ctx.closePath();ctx.fill()}ctx.restore()}});
  kpWave(P.x,P.y-4,320,'#8fa4d8',{lw:16,L:.55});kpBurst('khoi',P.x,P.y-40,40,560,{r:240});kpBurst('dien',P.x,P.y-92,10,260,{r:120});shake(12,.5);hitStop(.12);SFX.play('grand')}});
kpAdd({k:'van-quy',n:'Vạn Quỷ Dạ Hành',w:['Vạn','Quỷ','Dạ','Hành'],wt:'thuong',el:'am',ic:63,ink,mp:52,cd:38,T:1.25,grade:U,price:3000,minLv:7,ult:1,
 eff:'16 hư ảnh quỷ đầu lao qua một dải dài 440, mỗi con ×58% (một địch tối đa 8 lần), ăn mòn 3 tầng',desc:'Cửa đêm mở ra, vạn quỷ xếp hàng đi qua. Đừng đứng giữa đường.'},
 {ev:[.24],d8:1,rg:420,aim:['lane',440,190],sp:(t,T,S,N)=>N(2,t<.14?0:t<.24?1:t<1?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),cnt=new Map(),nx=-uy,ny=ux;kGround('a3',1,[[0,.15],[1,.15],[2,.15],[3,.15],[0,.15],[1,.15],[2,.1]],P.x-ux*20,P.y-uy*20,300,1.5,{});SFX.play('grunt');
  for(let i=0;i<16;i++){const o=(((i*7)%16)/15-.5)*150,S=118+(i%4)*16,t0_=i*.058;KPR.push({k:'aquy',t:-t0_,d:-30,hit:new Set(),x:P.x,y:P.y,ox:P.x,oy:P.y,
   step(e,dt){if(e.t<0)return;e.d+=600*dt;const w=o*Math.min(1,.35+(e.d+30)/160)+Math.sin(e.t*9+i)*9;e.x=e.ox+ux*e.d+nx*w;e.y=e.oy+uy*e.d+ny*w*.8;if(Math.random()<dt*9)kpBurst('khoi',e.x-ux*40,e.y-46,1,60,{r:20});
    each(b=>{if(e.hit.has(b)||(cnt.get(b)||0)>=8||!qR(b,e.x,e.y,66))return;e.hit.add(b);const c=(cnt.get(b)||0)+1;cnt.set(b,c);kHit(b,.58,kO('am',{kb:c===8?40:4,bst,heavy:c===8}));aMark(b,c>2?3:1)});
    if(scene==='home'&&i%5===0&&!e.dm&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<80){e.dm=1;dumHit(e.x,e.y,80,1.16)}return e.d<440},
   draw(e){if(e.t<0)return;const al=Math.min(1,(e.d+30)/70,(440-e.d)/90);kfx('a3',2,Math.floor(e.t*11+i)%4,e.x,e.y-48+Math.sin(e.t*7+i*2)*6,S,al*.95,a)}})}
  shake(7,1);kpWave(P.x,P.y-4,170,'#6f86b4',{lw:12})}});
}
// vật vẽ ngay sau lưng nhân vật (mặt trăng của Nguyệt Thực Trảm)
{const _b=elemBack;elemBack=function(){for(const e of KPR)if(e.pb)e.pb(e);_b()}}
// ===== Dạ Hành: ẩn thân, đòn đầu tiên lộ thân =====
{let on=0;const _h=hitBoar;hitBoar=function(d,o={}){const b=B;_h(d,o);if(on||o.dot||!(P.dh>0))return;P.dh=0;if(!b||b.st==='dead')return;on=1;const k=KMUL;KMUL=P.dhM||1;kHit(b,2.2,kO('am',{kb:40,heavy:1,bst:P.dhB||2}));KMUL=k;aMark(b,2);on=0;B=b;
 floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-40,t:1,s:'Ám kích!',c:'#c8d4f0',big:1});fxK('a2',0,2,3,b.x,b.y-50,260,.5,0);kpWave(b.x,b.y-6,130,'#8fa4d8',{lw:10});shake(6,.26);hitStop(.06)}}
{const _u=updateKP;updateKP=function(dt){_u(dt);if(P.dh>0){P.dh-=dt;if(P.ko>0)P.dh=0;else if(Math.random()<dt*12)kpBurst('khoi',P.x,P.y-40,1,60,{r:50})}}}
subBadgeReady(kpBooks);
