// Công pháp hệ Thổ: choáng, đè nặng, khiên đá. Cần linh căn Thổ.
for(const i of [1,2,3]){KP_FX['o'+i]=loadImg('fx/kpo'+i+'.webp');KP_SOLID['o'+i]=-1}
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#5a3a10';
kpAdd({k:'liet-tho',n:'Liệt Thổ Kiếm',w:['Liệt','Thổ','Kiếm'],wt:'kiem',el:'tho',ic:71,ink,mp:16,cd:7,T:.66,price:200,
 eff:'Chém nứt đất chạy thẳng 280, đá trồi lên ×185%, choáng 0,4 giây',desc:'Kiếm không chém người, kiếm chém đất. Đất sẽ lo phần người.'},
 {ev:[.24],d8:1,rg:280,aim:['lane',280,70],sp:(t,T,S,N)=>N(1,t<.12?0:t<.24?1:t<.46?2:3),
 fn(K,ux,uy){const bst=kBoost(),H=new Set();KPR.push({k:'onut',t:0,n:0,step(e){while(e.n<4&&e.t>=e.n*.07){const d=62+e.n*66,x=P.x+ux*d,y=P.y+uy*d;(e.L=e.L||[]).push({x,y,t:e.t});e.n++;each(b=>{if(!H.has(b)&&qR(b,x,y,50)){H.add(b);kHit(b,1.85,kO('tho',{kb:10,heavy:1,stun:.4,bst}))}});if(e.n===2)dumHit(x,y,110,1.85);kpBurst('da',x,y-10,7,300,{r:50});shake(3+e.n*.5,.14);SFX.play('crack')}return e.t<.95},
   draw(){},g(e){for(const s of (e.L||[]).slice().sort((p,q)=>p.y-q.y)){const k=e.t-s.t,f=k<.05?1:k<.42?2:3,S=178;kfx('o1',0,f,s.x,s.y-S*.1-4,S,k>.42?(.72-k)*3.4:1,ux<0?Math.PI:0)}}})}});
kpAdd({k:'ban-thach',n:'Bàn Thạch Quyền',w:['Bàn','Thạch','Quyền'],wt:'quyen',el:'tho',ic:72,ink,mp:16,cd:7,T:.72,price:200,
 eff:'Nắm đấm bọc đá nện ×210%, choáng 0,9 giây',desc:'Đá quấn quanh tay từng lớp, đến lớp thứ chín thì đấm.'},
 {ev:[.06,.32],rg:200,reach:62,aim:['fan',128,.85],sp:(t,T,S)=>S('khaison',t<.16?0:t<.3?1:t<.54?2:3),
 fn(K,ux,uy,a){if(!K.ev){fxK('o1',1,0,0,P.x+ux*30,P.y+uy*26-52,130,.24,0);kpBurst('da',P.x,P.y-20,8,200,{r:70});return}
  each(b=>{if(inCone(b,P.x,P.y,a,126,.85))kHit(b,2.1,kO('tho',{kb:46,heavy:1,stun:.9}))});dumHit(P.x+ux*72,P.y+uy*70,70,2.1);
  KPR.push({k:'oquyen',t:0,x:P.x,y:P.y,step:e=>e.t<.5,draw(e){const k=e.t,d=48+Math.min(1,k/.07)*40;kfx('o1',1,k<.05?1:k<.26?2:3,e.x+ux*d,e.y+uy*d*.9-48,180,k>.26?(.5-k)*4.2:1,k<.26?a:0)}});kpWave(P.x+ux*96,P.y+uy*84-6,125,'#c08a3a',{lw:9});kpBurst('da',P.x+ux*108,P.y+uy*96-44,22,460,{a,w:2});shake(6,.26);hitStop(.05);SFX.play('hitH')}});
kpAdd({k:'phi-nham',n:'Phi Nham Thương',w:['Phi','Nham','Thương'],wt:'thuong',el:'tho',ic:73,ink,mp:16,cd:8,T:.66,price:200,
 eff:'Hất tảng đá lăn xa 380, đè qua cả hàng ×175%, hất văng sang hai bên',desc:'Thương dài để làm gì? Để bẩy đá.'},
 {ev:[.24],rg:380,aim:['lane',380,92],sp:(t,T,S)=>S('hoanhtao',t<.14?0:t<.26?1:t<.46?2:3),
 fn(K,ux,uy){const bst=kBoost(),H=new Set();KPR.push({k:'oda',t:0,d:0,x:P.x+ux*46,y:P.y+uy*40,step(e,dt){if(e.n)return e.t<e.n+.42;const v=430*dt;e.d+=v;e.x+=ux*v;e.y+=uy*v;if(Math.random()<dt*40)kpBurst('da',e.x-ux*30,e.y-6,1,170,{r:40});if(Math.floor(e.d/90)>(e.q||0)){e.q=Math.floor(e.d/90);shake(2.5,.12)}
    each(b=>{if(H.has(b)||!qR(b,e.x,e.y,46))return;H.add(b);kHit(b,1.75,kO('tho',{kb:34,heavy:1,stun:.3,bst}));if(!b.boss){const s=((b.x-e.x)*-uy+(b.y-e.y)*ux)>=0?1:-1,ox=b.x,oy=b.y;b.x+=-uy*s*26;b.y+=ux*s*20;resolve(b,ox,oy,1)}});
    if(scene==='home'&&!e.dm&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<60){e.dm=1;dumHit(e.x,e.y,60,1.75)}
    if(e.d>=335){e.n=e.t;kpBurst('da',e.x,e.y-36,26,420,{r:60});kpWave(e.x,e.y-4,115,'#c08a3a',{lw:9});shake(5,.24);SFX.play('crack')}},
   draw(e){const S=150;if(!e.n){ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(e.x,e.y,46,15,0,0,7);ctx.fill();kfx('o1',2,Math.floor(e.t*11)%3,e.x,e.y-S*.34-Math.abs(Math.sin(e.d/45))*7,S,Math.min(1,e.t*12),ux<0?Math.PI:0)}else kfx('o1',2,3,e.x,e.y-S*.34,S*1.1,(e.n+.42-e.t)*3.4,0)}});SFX.play('swing',.7)}});
kpAdd({k:'trong-nhac',n:'Trọng Nhạc Kiếm',w:['Trọng','Nhạc','Kiếm'],wt:'kiem',el:'tho',ic:74,ink,mp:26,cd:11,T:.72,grade:T,price:800,
 eff:'Trọng lực đè xuống trước mặt ×120%, nửa giây sau sụp hố ×100%; địch chậm 65% và đánh yếu đi 25% trong 4 giây',desc:'Kiếm chỉ nặng ba cân. Thứ đè lên vai ngươi là ngọn núi sau lưng ta.'},
 {ev:[.28],rg:230,reach:80,aim:['at',118,115],sp:(t,T,S)=>S('giokiem',t<.16?0:t<.28?1:t<.5?2:3),
 fn(K,ux,uy){const bst=kBoost(),x=P.x+ux*118,y=P.y+uy*100,hit=(m,s)=>{each(b=>{if(qR(b,x,y,115)){kHit(b,m,kO('tho',{kb:1,heavy:1,stun:s,bst}));kSlow(b,4,.35,'');b.wkT=4;if(s)floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-34,t:.8,s:'Đè nặng',c:'#e8c080'})}});dumHit(x,y,115,m)};hit(1.2,.3);kpWave(x,y,190,'#c08a3a',{lw:10});shake(5,.3);SFX.play('hitH');
  KPR.push({k:'oho',t:0,step(e){if(!e.n&&e.t>=.45){e.n=1;hit(1,0);kpBurst('da',x,y-6,30,420,{r:190});kpWave(x,y,230,'#e8c080',{lw:12});shake(8,.34);hitStop(.05);SFX.play('crack')}return e.t<1.35},draw(){},g(e){const k=e.t,S=330;kfx('o2',0,k<.1?0:k<.45?1:k<.85?2:3,x,y-S*.22,S,k>.95?(1.35-k)*2.5:Math.min(1,k*12),0)}})}});
kpAdd({k:'sa-bao',n:'Sa Bạo Thương',w:['Sa','Bạo','Thương'],wt:'thuong',el:'tho',ic:75,ink,mp:26,cd:12,T:1.2,grade:T,price:800,
 eff:'Xoay thương thành bão cát quanh thân, 5 nhịp ×45%, địch bị lóa mắt 1,8 giây',desc:'Cát bay vào mắt thì cao thủ cũng như người mù.'},
 {ev:[.16,.36,.56,.76,.96],rg:160,aim:['self',150],sp:(t,T,S)=>S('hoanhtao',Math.floor(t*11)%4),
 fn(K){if(!K.ev)KPR.push({k:'obao',t:0,step(e,dt){if(P.ks!==K&&e.t<.95)e.t=.95;if(Math.random()<dt*34)kpBurst('da',P.x,P.y-40,1,300,{r:230});return e.t<1.12},draw(e){const f=Math.floor(e.t*15)%4,S=325*Math.min(1,.45+e.t*2.6);kfx('o2',1,f,P.x,P.y-S*.27+4,S,Math.min(.82,e.t*7,(1.12-e.t)*6),0)}});
  each(b=>{if(qR(b,P.x,P.y,150)){kHit(b,.45,kO('tho',{kb:K.ev===4?44:3,heavy:K.ev===4}));if(K.ev===2)blind(b,1.8)}});if(K.ev%2===0)dumHit(P.x,P.y,150,.75);shake(2.5,.14);if(K.ev%2===0)SFX.play('swing',.7)}});
kpAdd({k:'thach-kiem',n:'Thạch Kiếm Phong Thiên',w:['Thạch','Kiếm','Phong','Thiên'],wt:'kiem',el:'tho',ic:76,ink,mp:52,cd:38,T:1.05,grade:U,price:3000,minLv:7,ult:1,
 eff:'9 cự kiếm đá mọc thành vòng ×150%, nhốt địch bên trong rồi khép lại, cùng sập vào giữa ×320%',desc:'Chín kiếm dựng lên thành ngục. Ngục khép lại thì thành mộ.'},
 {ev:[.24],rg:270,aim:['at',130,140,270],sp:(t,T,S)=>S('giokiem',t<.14?0:t<.3?1:t<.8?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'&&!K.man?K.tg:null,d=K.pd?Math.min(270,K.pd):130,x=g?g.x:P.x+ux*d,y=g?g.y:P.y+uy*d*.86,R=128;SFX.play('crack');
  KPR.push({k:'ongoc',t:0,n:0,step(e){while(e.n<9&&e.t>=e.n*.035){const z=e.n*2*Math.PI/9*4-Math.PI/2;kpBurst('da',x+Math.cos(z)*R,y+Math.sin(z)*R*.62,4,280,{r:26});e.n++;shake(3,.14)}
    if(!e.a1&&e.t>=.34){e.a1=1;each(b=>{if(qR(b,x,y,140)){kHit(b,1.5,kO('tho',{kb:1,heavy:1,bst}));kpRoot(b,.9);b.rootT=0}});dumHit(x,y,140,1.5);SFX.play('hitH')}
    if(!e.a2&&e.t>=.92){e.a2=1;each(b=>{if(qR(b,x,y,140))kHit(b,3.2,kO('tho',{kb:46,heavy:1,stun:.8,bst}))});dumHit(x,y,140,3.2);kpBoom('tho',x,y,190,2);kpBurst('da',x,y-40,50,640,{r:90});shake(13,.5);hitStop(.1);SFX.play('grand')}return e.t<1.4},
   pbs(e){const L=[];for(let i=0;i<9;i++){const z=i*2*Math.PI/9-Math.PI/2,o=(i*7%9)*.035,k=e.t-o;if(k<0)continue;const q=e.t<.66?1:Math.max(.2,1-((e.t-.66)/.26)**2*.8),X=x+Math.cos(z)*R*q,Y=y+Math.sin(z)*R*.62*q,S=205;L.push([Y,()=>kfx('o3',0,e.a2?3:k<.06?0:k<.13?1:2,X,Y-S*.43,S,e.a2?(1.4-e.t)*2.4:1,0)])}return L.sort((p,q)=>p[0]-q[0])},
   g(e){if(!e.a2)for(const s of this.pbs(e))if(s[0]<y)s[1]()},draw(e){for(const s of this.pbs(e))if(e.a2||s[0]>=y)s[1]()}})}});
kpAdd({k:'huyen-vu',n:'Huyền Vũ Trấn Thế',w:['Huyền','Vũ','Trấn','Thế'],wt:'quyen',el:'tho',ic:77,ink,mp:52,cd:40,T:1.1,grade:U,price:3000,minLv:7,ult:1,
 eff:'Hư ảnh Huyền Vũ dậm đất ×440% quanh thân 230, choáng 1 giây; bạn được khiên đá bằng 20% Sinh Lực trong 6 giây',desc:'Trời sập thì có rùa đội. Ngươi không phải trời, nên nó dậm chân.'},
 {ev:[.12,.56],rg:230,aim:['self',230],sp:(t,T,S)=>S('hauthu',t<.24?0:t<.54?1:t<.82?2:3),
 fn(K,ux){if(!K.ev){const r=ux<0?Math.PI:0;KULT=1.1;KPR.push({k:'orua',t:0,step(e){e.x=P.x;e.y=P.y;return P.ko<=0&&e.t<1.25},draw(){},pb(e){const k=e.t,S=350,f=k<.2?0:k<.42?1:k<.85?2:3;kfx('o3',1,f,e.x,e.y-S*.33-(f===1?8:0),S,k>.85?(1.25-k)*2.2:Math.min(.9,k*5),r)}});SFX.play('grunt');return}
  each(b=>{if(qR(b,P.x,P.y,230))kHit(b,4.4,kO('tho',{kb:55,heavy:1,stun:1}))});dumHit(P.x,P.y,230,4.4);P.hv=P.hv0=ST.hp*.2*elPow('tho');P.hvT=6;P.hvH=.2;P.hvA=0;
  kGround('o3',2,[[0,.12],[1,.16],[2,.44],[3,.28]],P.x,P.y,520,.95,{dy:-8});kpWave(P.x,P.y-4,310,'#c08a3a',{lw:18,L:.55});kpWave(P.x,P.y-4,200,'#e8c080',{lw:9,L:.42});kpBurst('da',P.x,P.y-10,60,640,{r:230});kpFlash(P.x,P.y-30,200,'#d09a40',.2,.45);shake(14,.55);hitStop(.1);SFX.play('grand')}});
}
// ===== khiên đá Huyền Vũ =====
{const _e=elBeforeHurt;elBeforeHurt=function(dmg,sx,sy){if(!(P.hv>0)||!B||B.st==='dead')return _e(dmg,sx,sy);const d=takeDmg(dmg*amCut(B),B.atk);P.hv-=d;P.hvH=.2;P.hurt=Math.max(P.hurt||0,.2);floats.push({x:P.x,y:P.y-150,t:.8,s:'Chặn '+d,c:'#e8c080'});kpBurst('da',P.x,P.y-60,8,260,{r:80});SFX.play('hitH');if(P.hv<=0)hvBreak();return true}}
function hvBreak(){P.hv=0;fxK('o2',2,3,3,P.x,P.y-60,230,.42,0);kpBurst('da',P.x,P.y-60,24,420,{r:120});SFX.play('shatter')}
{const _u=updateKP;updateKP=function(dt){_u(dt);if(P.hv>0){P.hvT-=dt;P.hvH-=dt;P.hvA+=dt;if(P.ko>0)P.hv=0;else if(P.hvT<=0)hvBreak()}}}
{const _f=elemFront;elemFront=function(){_f();if(P.hv>0)kfx('o2',2,Math.floor(P.hvA*5)%3,P.x,P.y-60,186*(P.hvH>0?1.07:1),Math.min(.92,P.hvA*5,P.hvT*2),0)}}
subBadgeReady(kpBooks);
