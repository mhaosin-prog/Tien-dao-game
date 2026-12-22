// Công pháp hệ Quang: 9 bộ (Hạ / Trung / Thượng Phẩm × Quyền / Kiếm / Thương). Đều cần linh căn Quang.
// Chất riêng: làm lóa mắt (yêu thú đánh trượt), hồi máu, đánh mạnh hơn vào kẻ đang lóa mắt.
KP_FX.q1=loadImg('fx/kpq1.webp');KP_FX.q2=loadImg('fx/kpq2.webp');KP_FX.q3=loadImg('fx/kpq3.webp');
const QO=(o={})=>Object.assign({el:1,elk:'quang'},o);   // đòn hệ Quang
function qHeal(p){const h=Math.round(ST.hp*p*elPow('quang'));if(h<=0||P.ko>0||P.hp>=ST.hp)return;P.hp=Math.min(ST.hp,P.hp+h);floats.push({x:P.x,y:P.y-150,t:.9,s:'+'+h,c:'#fff3c0'})}
const qR=(b,x,y,r)=>Math.hypot(b.x-x,(b.y-y)*1.3)<r+boarR(b);
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#7a5a08';
// ===== Hạ Phẩm =====
kpAdd({k:'quang-minh',n:'Quang Minh Quyền',w:['Quang','Minh','Quyền'],wt:'quyen',el:'quang',ic:21,ink,mp:16,cd:6,T:.72,price:200,
 eff:'2 quyền ánh sáng ×100% Tấn Công, quyền cuối có 30% làm lóa mắt 1,5 giây',desc:'Dẫn quang linh vào nắm đấm, quyền ra như nắng sớm chiếu thẳng vào mắt kẻ địch.'},
 {ev:[.16,.42],rg:200,reach:62,aim:['fan',115,.95],sp:t=>[fistImg,ACW,CH,t<.1?0:t<.3?1:t<.38?0:4],
 fn(K,ux,uy,a){const x=P.x+ux*60,y=P.y+uy*60,l=K.ev===1;each(b=>{if(inCone(b,P.x,P.y,a,112,.95)){kHit(b,1,QO({kb:l?40:14,heavy:l}));if(l&&Math.random()<.3)blind(b,1.5)}});dumHit(x,y,65,1);
  fxK('q1',0,l?2:0,l?3:1,x+ux*20,y-55,l?200:150,l?.36:.24,a);if(l)shake(2,.14)}});
kpAdd({k:'than-hi',n:'Thần Hi Kiếm',w:['Thần','Hi','Kiếm'],wt:'kiem',el:'quang',ic:22,ink,mp:16,cd:7,T:.62,price:200,
 eff:'Chém ra vầng sáng bay thẳng 300, xuyên địch ×180%',desc:'Thần hi là tia nắng đầu ngày. Một kiếm vung ra, ánh bình minh theo lưỡi kiếm quét sạch bóng tối.'},
 {ev:[.24],d8:1,rg:320,aim:['lane',330,96],sp:(t,T,S,N)=>N(0,t<.12?0:t<.24?1:t<.45?2:3),
 fn(K,ux,uy,a){const bst=kBoost();KPR.push({k:'qwave',x:P.x+ux*35,y:P.y+uy*35,d:0,hit:new Set(),t:0,end:0,
  step(e,dt){if(e.end){e.end+=dt;return e.end<.24}const v=680*dt;e.x+=ux*v;e.y+=uy*v;e.d+=v;each(b=>{if(!e.hit.has(b)&&qR(b,e.x,e.y,52)){e.hit.add(b);kHit(b,1.8,QO({kb:30,heavy:1,bst}))}});
   if(scene==='home'&&!e.dm&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<60){e.dm=1;dumHit(e.x,e.y,60,1.8)}if(e.d>=300)e.end=.001;return true},
  draw(e){kfx('q1',1,e.end?3:e.d<60?0:e.d<140?1:2,e.x,e.y-50,e.end?210:160+e.d*.18,e.end?1-e.end/.24:.95,a)}})}});
kpAdd({k:'luu-quang',n:'Lưu Quang Thương',w:['Lưu','Quang','Thương'],wt:'thuong',el:'quang',ic:23,ink,mp:16,cd:7,T:.66,price:200,
 eff:'Một mũi đâm kéo theo tia sáng dài 260, xuyên địch ×190%',desc:'Thương như lưu quang, chưa kịp thấy ánh sáng thì mũi thương đã tới.'},
 {ev:[.26],d8:1,rg:260,aim:['lane',270,60],sp:(t,T,S,N)=>N(2,t<.14?0:t<.26?1:t<.48?2:3),
 fn(K,ux,uy,a){each(b=>{if(inLane(b,P.x,P.y,ux,uy,260,60))kHit(b,1.9,QO({kb:34,heavy:1}))});dumHit(P.x+ux*140,P.y+uy*140,120,1.9);fxK('q1',2,1,3,P.x+ux*165,P.y+uy*165-52,300,.38,a);shake(2,.14)}});
// ===== Trung Phẩm =====
kpAdd({k:'dai-nhat',n:'Đại Nhật Chưởng',w:['Đại','Nhật','Chưởng'],wt:'quyen',el:'quang',ic:24,ink,mp:24,cd:9,T:.9,grade:T,price:750,
 eff:'Chưởng ấn mặt trời nổ trước mặt ×200%, lóa mắt 2 giây; trúng địch hồi 4% Sinh Lực',desc:'Trong lòng bàn tay có một vầng đại nhật. Chưởng ra, tà ma tan biến, thân mình được ánh dương tẩm bổ.'},
 {ev:[.1,.36],rg:240,reach:80,aim:['at',88,125],sp:(t,T,S)=>S('khaison',t<.12?0:t<.34?1:t<.66?2:3),
 fn(K,ux,uy,a){const x=P.x+ux*88,y=P.y+uy*74;if(!K.ev){fxK('q2',0,0,1,x,y-40,230,.26,0);return}
  let n=0;each(b=>{if(qR(b,x,y,125)){n++;kHit(b,2,QO({kb:60,heavy:1}));blind(b,2)}});dumHit(x,y,125,2);if(n)qHeal(.04);fxK('q2',0,2,3,x,y-40,340,.5,0,{al:.62});shake(5,.28);SFX.play('hitH')}});
kpAdd({k:'van-quang',n:'Vạn Quang Kiếm Vũ',w:['Vạn','Quang','Kiếm','Vũ'],wt:'kiem',el:'quang',ic:25,ink,mp:26,cd:10,T:.95,grade:T,price:800,
 eff:'Gọi 6 thanh kiếm ánh sáng tự tìm mục tiêu trong tầm 420, mỗi thanh ×40%',desc:'Kiếm quang hóa vạn, treo sau lưng như cánh chim, tâm niệm vừa động đã nối nhau lao đi.'},
 {ev:[.2],rg:420,aim:['self',420],sp:(t,T,S)=>S('giokiem',t<.1?0:t<.22?1:t<.8?2+(Math.floor(t*6)%2):3),
 fn(K,ux,uy,a){const bst=kBoost(),A=a;for(let i=0;i<6;i++){const q=(i-2.5)*.42;KPR.push({k:'qsword',i,t:-i*.07,x:P.x,y:P.y,fly:0,d:0,a:-Math.PI/2+q,tg:null,
  step(e,dt){if(e.t<0)return true;
   if(!e.fly){e.x=P.x+Math.sin(q)*78;e.y=P.y-62-Math.cos(q)*62;if(e.t>.32){e.fly=1;const L=[];each(b=>{const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<440)L.push([d,b])});L.sort((m,n)=>m[0]-n[0]);
     const f=K.tg&&K.tg.st!=='dead'?K.tg:null;e.tg=L.length?(f&&i<3?f:L[i%Math.min(4,L.length)][1]):null;SFX.play('swing',1.5)}return true}
   if(e.tg&&e.tg.st==='dead')e.tg=nearBoar(e.x,e.y+40,260);
   const tx=e.tg?e.tg.x:e.x+Math.cos(A)*200,ty=e.tg?e.tg.y-36*(e.tg.sc||1):e.y+Math.sin(A)*200,w=Math.atan2(ty-e.y,tx-e.x);let df=w-e.a;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;e.a+=df*Math.min(1,dt*18);
   const v=960*dt;e.x+=Math.cos(e.a)*v;e.y+=Math.sin(e.a)*v;e.d+=v;
   if(e.tg&&Math.hypot(tx-e.x,ty-e.y)<34+boarR(e.tg)*.5){const b=e.tg;kHit(b,.4,QO({kb:8,bst}));fxK('q1',2,0,0,b.x,ty,120,.18,e.a);return false}
   if(scene==='home'&&!e.tg&&Math.hypot(DUM.x-e.x,DUM.y-50-e.y)<50){dumHit(DUM.x,DUM.y,60,.4);return false}
   return e.d<760},
  draw(e){if(e.t<0)return;kfx('q2',1,Math.floor(e.t*10+i)%4,e.x,e.y,e.fly?120:105,Math.min(1,e.t*7),e.a)}})}}});
kpAdd({k:'quan-nhat',n:'Quán Nhật Thương',w:['Quán','Nhật','Thương'],wt:'thuong',el:'quang',ic:26,ink,mp:24,cd:9,T:.72,grade:T,price:750,
 eff:'Hóa cầu vồng trắng lướt 300, mọi địch trên đường ×210%; địch đang lóa mắt chịu thêm 50%',desc:'Bạch hồng quán nhật: người và thương hóa thành một dải cầu vồng trắng, xuyên thẳng qua mặt trời.'},
 {ev:[],d8:1,rg:320,aim:['lane',320,86],sp:(t,T,S,N)=>N(2,t<.12?0:t<.46?2:3),fn(){},
 tick(K,dt,ux,uy){if(K.t<.12||K.t>.4)return;const m=300/.28*dt,ox=P.x,oy=P.y;P.x+=ux*m;P.y+=uy*m;resolve(P,ox,oy,0);
  each(b=>{if(!K.hit.has(b)&&Math.hypot(b.x-P.x,(b.y-P.y)*1.25)<66+boarR(b)){K.hit.add(b);kHit(b,2.1*(b.blind>0?1.5:1),QO({kb:50,heavy:1}));shake(3,.14)}});
  if(Math.random()<dt*36)spark(P.x,P.y-45,'#fff3c0',2,60,.4,20);if(!K.fx){K.fx=1;dumHit(P.x+ux*150,P.y+uy*150,150,2.1);fxK('q2',2,0,3,0,0,300,.44,K.a,{follow:1,off:60})}}});
// ===== Thượng Phẩm =====
kpAdd({k:'pho-chieu',n:'Phổ Chiếu Kim Thân',w:['Phổ','Chiếu','Kim','Thân'],wt:'quyen',el:'quang',ic:27,ink,mp:50,cd:40,T:.95,grade:U,price:2800,minLv:7,ult:1,
 eff:'Bùng sáng quanh thân ×250%, lóa mắt; rồi 6 giây hóa kim thân: giảm 35% sát thương nhận, đòn trúng hồi 2% Sinh Lực',desc:'Phật quang phổ chiếu, thân hóa vàng ròng. Đao thương khó phạm, tà ma chẳng dám lại gần.'},
 {ev:[.42],rg:200,aim:['self',190],sp:(t,T,S)=>S('hauthu',t<.2?0:t<.4?1:t<.6?2:3),
 fn(){each(b=>{if(qR(b,P.x,P.y,185)){kHit(b,2.5,QO({kb:90,heavy:1}));blind(b,1.5)}});dumHit(P.x,P.y,185,2.5);P.kt=6;P.ktH=0;fxPlay('quang',1,P.x,P.y-55,430,.5);shake(6,.35);SFX.play('grand')}});
kpAdd({k:'thien-quang',n:'Thiên Quang Trảm',w:['Thiên','Quang','Trảm'],wt:'kiem',el:'quang',ic:28,ink,mp:50,cd:35,T:1,grade:U,price:2800,minLv:7,ult:1,
 eff:'Kiếm ánh sáng khổng lồ bổ xuống, dài 420, mọi địch dưới kiếm ×420%, lóa mắt 3 giây',desc:'Dẫn thiên quang ngưng thành cự kiếm, một trảm rơi xuống, trời đất chỉ còn một màu trắng.'},
 {ev:[.12,.56],d8:1,rg:400,aim:['lane',420,150],sp:(t,T,S,N)=>N(0,t<.46?0:t<.56?1:t<.8?2:3),
 fn(K,ux,uy,a){if(!K.ev){K.lk=1;const sg=ux>=0?-1:1;KPR.push({k:'qgiant',t:0,step:e=>e.t<1.05,draw(e){const h=.44,k=e.t<.2?0:Math.min(1,(e.t-.2)/(h-.2)),w=K.a+sg*1.75*(1-k*k*k),S=470*(.55+.45*Math.min(1,e.t/.2)),f=e.t<h?1:e.t<h+.2?2:3,al=e.t<h?Math.min(1,e.t*6):e.t<h+.2?.62:.8*(1-(e.t-h-.2)/.41),img=KP_FX.q3;if(!img.complete||al<=0)return;
    ctx.save();ctx.globalAlpha=al;ctx.globalCompositeOperation='lighter';ctx.translate(P.x,P.y-50);ctx.rotate(w);ctx.drawImage(img,f*256,256,256,256,-S*.07+18,-S/2,S,S);ctx.restore()}});return}
  each(b=>{if(inLane(b,P.x,P.y,ux,uy,420,150)){kHit(b,4.2,QO({kb:50,heavy:1,stun:.5}));blind(b,3)}});dumHit(P.x+ux*200,P.y+uy*200,210,4.2);
  for(let i=1;i<5;i++)dust(P.x+ux*i*95,P.y+uy*i*95,5,0,0,90,1.2);shake(9,.45);hitStop(.08);SFX.play('hitH')}});
kpAdd({k:'cuu-nhat',n:'Cửu Nhật Trụy Thiên',w:['Cửu','Nhật','Trụy','Thiên'],wt:'thuong',el:'quang',ic:29,ink,mp:55,cd:45,T:.95,grade:U,price:3000,minLv:7,ult:1,
 eff:'9 ngọn thương ánh sáng rơi xuống vùng chọn, mỗi ngọn ×60% (tối đa ×540%), ngọn cuối làm lóa mắt 2 giây',desc:'Chín vầng mặt trời cùng rơi xuống nhân gian, mỗi vầng là một ngọn thương thiêu rụi bóng tối.'},
 {ev:[.34],rg:300,aim:['pos',300,190],sp:(t,T,S)=>S('camthuong',t<.16?0:t<.32?1:t<.7?2:3),
 fn(K,ux,uy){const tg=K.tg&&K.tg.st!=='dead'?K.tg:null,bx=K.pd?P.x+ux*K.pd:tg?tg.x:P.x+ux*150,by=K.pd?P.y+uy*K.pd:tg?tg.y:P.y+uy*130,bst=kBoost(),R=190;
  for(let i=0;i<9;i++)KPR.push({k:'qspear',i,t:-i*.13,x:0,y:0,set:0,done:0,
   step(e,dt){if(e.t<0)return true;const z=i===8;
    if(!e.set){e.set=1;const L=[];each(b=>{if(qR(b,bx,by,R))L.push(b)});if(L.length){const b=L[i%L.length];e.x=b.x+(Math.random()-.5)*36;e.y=b.y+(Math.random()-.5)*22}else{const q=i*2.4,r=R*(.25+.65*Math.sqrt(i/9));e.x=bx+Math.cos(q)*r;e.y=by+Math.sin(q)*r*.62}}
    if(!e.done&&e.t>=.16){e.done=1;each(b=>{if(qR(b,e.x,e.y,z?95:62)){kHit(b,.6,QO({kb:z?50:6,heavy:z,bst}));if(z)blind(b,2)}});if(i%3===0||z)dumHit(e.x,e.y,R,1.8);shake(z?7:2.5,z?.35:.12);SFX.play(z?'hitH':'hit');dust(e.x,e.y,4,0,0,80,1)}
    return e.t<.72},
   draw(e){if(e.t<0||!e.set)return;const S=i===8?330:240,f=e.t<.16?0:e.t<.22?1:e.t<.46?2:3,dr=e.t<.16?(1-e.t/.16)*-260:0;kfx('q3',2,f,e.x,e.y-S*.31+dr,S,e.t>.5?1-(e.t-.5)/.22:1,0)}})}});
}
// ===== kim thân =====
{const _u=updateKP;updateKP=function(dt){_u(dt);if(P.kt>0){P.kt-=dt;P.ktH-=dt;if(P.ko>0)P.kt=0}}}
{const _o=elOnHit;elOnHit=function(d){_o(d);if(P.kt>0&&P.ktH<=0){P.ktH=.3;qHeal(.02)}}}
{const _f=elemFront;elemFront=function(){_f();if(P.kt>0)kfx('q3',0,loopF(7),P.x,P.y-62,225,Math.min(1,P.kt)*.8,0)}}
subBadgeReady(kpBooks);
