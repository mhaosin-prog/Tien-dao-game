// Công pháp hệ Băng: làm chậm, đóng băng, vỡ băng. Cần linh căn Băng.
for(const i of [1,2,3]){KP_FX['b'+i]=loadImg('fx/kpb'+i+'.webp');KP_SOLID['b'+i]=.18}
const bSlow=(b,t,k)=>{if(b.st!=='dead'){b.slow=Math.max(b.slow||0,t);b.slowK=k;b.slowE=0}};
function kpFrz(b,t){if(b.st==='dead')return;if(b.boss){bSlow(b,t+1,.45);return}if(b.ccImm>0)return;t*=Math.sqrt(elSup(b));b.frz=b.frz0=t;b.stun=Math.max(b.stun||0,t);b.ccImm=t+3}
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#0e3a5a';
kpAdd({k:'ngung-suong',n:'Ngưng Sương Kiếm',w:['Ngưng','Sương','Kiếm'],wt:'kiem',el:'bang',ic:64,ink,mp:16,cd:7,T:.62,price:200,
 eff:'Chém ×143%, nhát chém đông lại treo trước mặt 1,4 giây, địch chạm vào bị cắt ×58% (tối đa 2 lần) và chậm lại',desc:'Chém xong một kiếm, kiếm khí không tan mà đông cứng giữa không trung, đợi người bước vào.'},
 {ev:[.2],d8:1,rg:200,reach:80,aim:['fan',145,1],sp:(t,T,S,N)=>N(1,t<.12?0:t<.2?1:t<.4?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),x=P.x+ux*72,y=P.y+uy*62,H=new Map();each(b=>{if(inCone(b,P.x,P.y,a,140,1)){kHit(b,1.1,kO('bang',{kb:3,bst}));bSlow(b,1.5,.55);H.set(b,[.35,0])}});dumHit(x,y,72,2);
  KPR.push({k:'bluoi',t:0,step(e){if(!e.n&&e.t<1.4)each(b=>{const h=H.get(b)||[0,0];if(h[1]>=2||e.t<h[0]||!qR(b,x+ux*18,y+uy*18,62))return;H.set(b,[e.t+.5,h[1]+1]);kHit(b,.45,kO('bang',{kb:5,bst}));bSlow(b,1.5,.55)});
    if(!e.n&&e.t>=1.4){e.n=1;kpBurst('bang',x+ux*30,y-46,20,360,{r:70});SFX.play('shatter')}return e.t<1.7},
   draw(e){const k=e.t;kfx('b1',0,k<.1?0:k<1.1?1:k<1.4?2:3,x+ux*18,y-48+uy*14,k<.1?190:200,k>1.4?(1.7-k)*3.3:1,a)}});kpWave(x,y-6,90,'#6ac0e8',{lw:6})}});
kpAdd({k:'han-tuc',n:'Hàn Tức Chưởng',w:['Hàn','Tức','Chưởng'],wt:'quyen',el:'bang',ic:65,ink,mp:16,cd:7,T:.9,price:200,
 eff:'Phun hơi lạnh hình nón trước mặt, 5 nhịp ×52%, làm chậm 45%',desc:'Một hơi thở từ đan điền, qua lòng bàn tay thì hoá gió tuyết.'},
 {ev:[.18,.31,.44,.57,.7],rg:210,reach:60,aim:['fan',200,.55],sp:(t,T,S)=>S('khaison',t<.1?0:t<.18?1:t<.74?2:3),
 fn(K,ux,uy,a){if(!K.ev)KPR.push({k:'bhoi',t:0,step(e,dt){if(P.ks!==K&&e.t<.62)e.t=.62;if(e.t<.58&&Math.random()<dt*40)kpBurst('bang',P.x+ux*130,P.y+uy*130-46,1,240,{a,w:1,r:70});return e.t<.86},
   draw(e){const k=e.t,f=k<.08?0:k<.18?1:k<.6?2:3,S=252+(f===2?Math.sin(k*40)*7:0);kfx('b1',1,f,P.x+ux*(28+S*.43),P.y+uy*(28+S*.43)-46,S,f===3?(.86-k)*3.8:.95,a)}});
  each(b=>{if(inCone(b,P.x,P.y,a,200,.55)){kHit(b,.38,kO('bang',{kb:K.ev===4?30:5}));bSlow(b,2,.55)}});if(K.ev%2===0)dumHit(P.x+ux*90,P.y+uy*90,80,.63);if(!K.ev)SFX.play('swing',.7)}});
kpAdd({k:'bang-truy',n:'Băng Trùy Thương',w:['Băng','Trùy','Thương'],wt:'thuong',el:'bang',ic:66,ink,mp:16,cd:7,T:.6,price:200,
 eff:'Ném mũi băng xa 420, ×285% lên địch đầu tiên rồi vỡ, mảnh băng ghim ×154% những kẻ phía sau',desc:'Kẻ đứng trước trúng thương, kẻ nấp sau trúng mảnh.'},
 {ev:[.22],d8:1,rg:420,aim:['lane',420,48],sp:(t,T,S,N)=>N(2,t<.12?0:t<.22?1:t<.42?2:3),
 fn(K,ux,uy,a){const bst=kBoost();KPR.push({k:'btruy',t:0,d:0,x:P.x+ux*30,y:P.y+uy*30,step(e,dt){if(e.n)return e.t<e.n+.42;const v=760*dt;e.x+=ux*v;e.y+=uy*v;e.d+=v;if(Math.random()<dt*50)kpBurst('bang',e.x-ux*50,e.y-46,1,90,{r:16});
    let g=null;each(b=>{if(!g&&qR(b,e.x,e.y,24))g=b});const dm=scene==='home'&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<46;if(!g&&!dm&&e.d<420)return;e.n=e.t;
    if(g){kHit(g,1.85,kO('bang',{kb:20,heavy:1,bst}));bSlow(g,2,.55);each(b=>{if(b!==g&&inCone(b,e.x,e.y,a,150,.75)){kHit(b,1,kO('bang',{kb:16,bst}));bSlow(b,2,.55)}});shake(4,.2);hitStop(.04)}if(dm)dumHit(e.x,e.y,50,1.85);
    kpBurst('bang',e.x,e.y-46,30,560,{a,w:1.6});kpWave(e.x,e.y-6,110,'#6ac0e8',{lw:8});SFX.play('shatter')},
   draw(e){if(!e.n)kfx('b1',2,e.t<.05?0:1,e.x-ux*20,e.y-uy*20-46,185,1,a);else{const q=(e.t-e.n)/.42;kfx('b1',2,q<.5?2:3,e.x+ux*50,e.y+uy*50-46,235+q*30,q>.5?(1-q)*2:1,a)}}})}});
kpAdd({k:'tuyet-anh',n:'Tuyết Ảnh Kiếm',w:['Tuyết','Ảnh','Kiếm'],wt:'kiem',el:'bang',ic:67,ink,mp:26,cd:13,T:.42,grade:T,price:800,
 eff:'Lùi lại 120, để người băng thế thân dụ yêu thú thường 1,4 giây rồi nổ ×320% và đóng băng 1,2 giây',desc:'Thứ ngươi vừa chém là tuyết. Người thật đang đứng sau lưng tuyết mà cười.'},
 {ev:[.06],rg:200,aim:['self',130],sp:(t,T,S)=>S('phaphong',t<.14?0:t<.24?1:t<.34?2:3),
 fn(K,ux,uy){const bst=kBoost(),x=P.x,y=P.y;P.tx=1.4;let left=120;
  KPR.push({k:'btuong',t:0,step(e,dt){if(left>0){const m=Math.min(left,620*dt);left-=m;const nx=P.x-ux*m,ny=P.y-uy*m;if(P.ko<=0&&walkOK(nx,ny)){P.x=nx;P.y=ny}else left=0}
    if(!e.n&&e.t<1.4)each(b=>{if(b.boss||b.guard||b.stun>0||Math.hypot(b.x-x,b.y-y)>280)return;b.st='idle';b.tm=.4;b.cd=Math.max(b.cd||0,.3);const dx=x-b.x,dy=y-b.y,d=Math.hypot(dx,dy);b.dir=boarDir(dx,dy);if(d>58){const m=135*dt,ox=b.x,oy=b.y;b.x+=dx/d*m;b.y+=dy/d*m;resolve(b,ox,oy,1)}});
    if(!e.n&&e.t>=1.4){e.n=1;P.tx=0;each(b=>{if(qR(b,x,y,130)){kHit(b,2.35,kO('bang',{kb:26,heavy:1,bst}));kpFrz(b,1.2)}});dumHit(x,y,130,2.35);kpBoom('bang',x,y,140,2);shake(7,.3);hitStop(.06);SFX.play('shatter')}return e.t<1.85},
   draw(e){const k=e.t;if(k<1.4){const S=212,f=k<.1?0:k<1.05?1:2;kfx('b2',0,f,x+(k>1.05?Math.sin(k*70)*1.8:0),y-S*.46+6,S,Math.min(1,k*14),0)}else kfx('b2',0,3,x,y-58,250+(k-1.4)*170,(1.85-k)*2.6,(k-1.4)*.5)}});kpBurst('bang',x,y-20,16,240,{r:60});SFX.play('absorb')}});
kpAdd({k:'bang-nguyen',n:'Băng Nguyên Quyền',w:['Băng','Nguyên','Quyền'],wt:'quyen',el:'bang',ic:68,ink,mp:26,cd:11,T:.72,grade:T,price:800,
 eff:'Đấm đất thành sân băng 1,5 giây ×210%: địch trượt chậm 60%, chịu thêm 20% sát thương; cuối cùng gai băng ×130%',desc:'Một quyền chạm đất, ba trượng quanh người thành mặt hồ mùa đông.'},
 {ev:[.3],rg:180,aim:['self',175],sp:(t,T,S)=>S('hauthu',t<.12?0:t<.28?1:t<.52?2:3),
 fn(){const bst=kBoost(),x=P.x,y=P.y;each(b=>{if(qR(b,x,y,175))kHit(b,1.3,kO('bang',{kb:14,heavy:1,bst}))});dumHit(x,y,175,1.3);
  KPR.push({k:'bsan',t:0,step(e){if(e.t<1.5)each(b=>{if(qR(b,x,y,175)){bSlow(b,.25,.4);b.iceT=.2}});if(!e.n&&e.t>=1.12){e.n=1;each(b=>{if(qR(b,x,y,175))kHit(b,.8,kO('bang',{kb:18,heavy:1,bst}))});dumHit(x,y,175,.8);kpBurst('bang',x,y-10,34,420,{r:250});shake(5,.24);SFX.play('shatter')}return e.t<1.8},draw(){},
   g(e){const k=e.t;kfx('b2',1,k<.09?0:k<1.12?1:k<1.5?2:3,x,y-4,k<.09?300:415,k>1.5?(1.8-k)*3.3:.9,0)}});kpBoom('bang',x,y,160,1);shake(5,.26);SFX.play('hitH')}});
kpAdd({k:'bang-phuong',n:'Băng Phượng Toàn Thiên',w:['Băng','Phượng','Toàn','Thiên'],wt:'quyen',el:'bang',ic:69,ink,mp:52,cd:38,T:1.05,grade:U,price:3000,minLv:7,ult:1,
 eff:'Hư ảnh phượng băng lượn một vòng quanh người ×113%, rồi lao thẳng 460 ×296% và đóng băng 1,5 giây',desc:'Phượng hoàng lửa thì ai cũng biết. Con này lạnh, và nó chỉ bay một vòng.'},
 {ev:[.2],rg:420,aim:['lane',460,150],sp:(t,T,S)=>S('manhho',t<.16?0:t<.7?1:t<.9?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),H1=new Set(),H2=new Set(),a0=a-Math.PI*2;SFX.play('perfect');
  KPR.push({k:'bphuong',t:0,d:0,x:P.x,y:P.y,r:a0,step(e,dt){if(e.t<.62){const q=e.t/.62,z=a0+q*Math.PI*2,R=118*Math.min(1,.45+q);e.x=P.x+Math.cos(z)*R;e.y=P.y+Math.sin(z)*R*.72;e.r=z+Math.PI/2*(1-Math.max(0,q-.82)/.18);e.ox=P.x+ux*118;e.oy=P.y+uy*85;
     each(b=>{if(!H1.has(b)&&qR(b,e.x,e.y,74)){H1.add(b);kHit(b,1.3,kO('bang',{kb:6,bst}));bSlow(b,2,.5)}})}
    else if(e.d<400){if(!e.n){e.n=1;e.x=e.ox;e.y=e.oy;e.r=a;kpWave(P.x,P.y-4,170,'#6ac0e8',{lw:11});shake(5,.24);SFX.play('grand')}const v=820*dt;e.d+=v;e.x+=ux*v;e.y+=uy*v;
     each(b=>{if(!H2.has(b)&&qR(b,e.x,e.y,82)){H2.add(b);kHit(b,3.4,kO('bang',{kb:24,heavy:1,bst}));kpFrz(b,1.5)}});if(e.d>=400){e.end=e.t;kpBoom('bang',e.x,e.y,150,2);shake(10,.4);hitStop(.07);SFX.play('shatter')}}
    if(!e.end&&Math.random()<dt*70)kpBurst('bang',e.x,e.y-60,1,110,{r:80});if(scene==='home'&&e.n&&!e.dm&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<90){e.dm=1;dumHit(e.x,e.y,90,4.7)}return !e.end||e.t<e.end+.4},
   draw(e){if(e.end){const q=(e.t-e.end)/.4;kfx('b3',2,q<.6?2:3,e.x,e.y-50,310+q*60,(1-q)*1.8,0);return}const f=Math.floor(e.t*14)%4,S=e.n?290:235;if(e.n&&gfxFx())for(let i=1;i<3;i++)kfx('b3',0,f,e.x-ux*i*34,e.y-uy*i*34-62,S,.28-i*.08,e.r);kfx('b3',0,f,e.x,e.y-62,S,Math.min(1,e.t*7),e.r)}})}});
kpAdd({k:'han-uyen',n:'Hàn Uyên Tuyết Bạo',w:['Hàn','Uyên','Tuyết','Bạo'],wt:'thuong',el:'bang',ic:70,ink,mp:52,cd:38,T:1.55,grade:U,price:3000,minLv:7,ult:1,
 eff:'Bão tuyết quanh thân 1,4 giây, 6 nhịp ×34%, cuối cùng nổ băng ×252%; kẻ đang bị đóng băng chịu thêm ×77%',desc:'Mũi thương khuấy gió, tuyết từ vực sâu tràn lên. Lúc gió lặng cũng là lúc mọi thứ vỡ.'},
 {ev:[.16,.36,.56,.76,.96,1.16,1.36],rg:200,aim:['self',200],sp:(t,T,S)=>t<1.34?S('hoanhtao',Math.floor(t*11)%4):S('camthuong',t<1.42?1:2),
 fn(K){if(!K.ev){KULT=1.5;kGround('b2',1,[[0,.06],[1,.94]],P.x,P.y,430,1.3,{dy:-2,al:.6,follow:1});KPR.push({k:'bbao',t:0,step(e,dt){if(Math.random()<dt*60)kpBurst('bang',P.x,P.y-50,1,300,{r:330});return P.ks===K&&e.t<1.24},draw(e){const f=Math.floor(e.t*15)%4,S=430*Math.min(1,.5+e.t*2.4);kfx('b3',1,f,P.x,P.y-S*.12,S,Math.min(.9,e.t*7,(1.24-e.t)*8),0)}})}
  if(K.ev<6){each(b=>{if(qR(b,P.x,P.y,195)){kHit(b,.35,kO('bang',{kb:2}));bSlow(b,1.2,.4)}});if(K.ev%3===0)dumHit(P.x,P.y,195,1.05);shake(3,.16);if(K.ev%2===0)SFX.play('swing',.7);return}
  each(b=>{if(qR(b,P.x,P.y,215)){const z=b.frz>0;b.frz=0;kHit(b,2.6+(z?.8:0),kO('bang',{kb:50,heavy:1}));kpBurst('bang',b.x,b.y-40,8,320,{r:40})}});dumHit(P.x,P.y,215,2.6);
  const x=P.x,y=P.y;KPR.push({k:'bno',t:0,step:e=>e.t<.6,draw(e){const k=e.t;kfx('b3',2,k<.05?0:k<.12?1:k<.36?2:3,x,y-26,430+k*50,k>.36?(.6-k)*4:1,0)}});kpWave(x,y-4,320,'#6ac0e8',{lw:18,L:.55});kpBurst('bang',x,y-30,54,700,{r:160});kpFlash(x,y-40,220,'#7cc8f0',.22,.5);shake(12,.5);hitStop(.1);SFX.play('shatter')}});
}
// sân băng: địch đứng trên chịu thêm 20% sát thương · thế thân: ẩn người thật
{const _h=hitBoar;hitBoar=function(d,o={}){_h(B&&B.iceT>0&&!o.dot?Math.round(d*1.2):d,o)}}
{const _b=boarStatus;boarStatus=function(dt){_b(dt);if(B.iceT>0)B.iceT-=dt;if(B.wkT>0)B.wkT-=dt}}
{const _u=updateKP;updateKP=function(dt){_u(dt);if(P.tx>0)P.tx-=dt}}
