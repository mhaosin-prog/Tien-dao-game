// Công pháp hệ Hỏa: thiêu đốt, nổ, đốt máu đổi sức mạnh. Cần linh căn Hỏa.
for(const i of [1,2]){KP_FX['f'+i]=loadImg('fx/kpf'+i+'.webp');KP_SOLID['f'+i]=.32}
const fBurn=(b,t,m)=>{if(b.st!=='dead'){const d=Math.max(1,ST.atkT*m*elPow('hoa'));if(!b.burn||b.burn.t<t||b.burn.dps<d)b.burn={t:Math.max(t,b.burn?b.burn.t:0),dps:Math.max(d,b.burn?b.burn.dps:0),tk:0}}};
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#7a1a08';
kpAdd({k:'xich-viem',n:'Xích Viêm Kiếm',w:['Xích','Viêm','Kiếm'],wt:'kiem',el:'hoa',ic:78,ink,mp:16,cd:7,T:.62,price:200,
 eff:'Chém ×149%, vết chém để lại tường lửa 1,4 giây, 4 nhịp ×24%, thiêu đốt',desc:'Kiếm đi qua chỗ nào, chỗ đó còn cháy thêm một lúc.'},
 {ev:[.2],d8:1,rg:200,reach:80,aim:['fan',145,1],sp:(t,T,S,N)=>N(1,t<.12?0:t<.2?1:t<.4?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),x=P.x+ux*92,y=P.y+uy*70+8;each(b=>{if(inCone(b,P.x,P.y,a,140,1)){kHit(b,1.25,kO('hoa',{kb:10,heavy:1,bst}));fBurn(b,3,.12)}});dumHit(P.x+ux*75,P.y+uy*65,75,2);
  KPR.push({k:'ftuong',t:0,n:0,step(e,dt){if(Math.random()<dt*22)kpBurst('tan',x,y-30,1,120,{r:130});if(e.n<4&&e.t>=.3+e.n*.3){e.n++;each(b=>{if(Math.abs(b.x-x)<88+boarR(b)&&Math.abs(b.y-y)<46+boarR(b)*.6){kHit(b,.2,kO('hoa',{kb:2,bst}));fBurn(b,3,.12)}})}return e.t<1.75},
   draw(e){const k=e.t,S=210,f=k<.08?0:k<.18?1:k<1.4?(Math.floor(k*9)%3?2:1):3;kfx('f1',0,f,x,y-S*.23,S*(1+.02*Math.sin(k*19)),k>1.4?(1.75-k)*2.8:1,Math.floor(k*5)%2&&f!==3?0:0)}});kpBurst('tan',x,y-30,20,420,{a,w:1.6})}});
kpAdd({k:'liet-diem',n:'Liệt Diễm Chưởng',w:['Liệt','Diễm','Chưởng'],wt:'quyen',el:'hoa',ic:79,ink,mp:16,cd:7,T:.68,price:200,
 eff:'In chưởng lửa ×70%, 1 giây sau phát nổ ×175% lan ra xung quanh, thiêu đốt',desc:'Vỗ vai một cái rồi quay đi. Đếm đến một.'},
 {ev:[.24],rg:200,reach:62,aim:['fan',120,.9],sp:(t,T,S)=>S('khaison',t<.1?0:t<.22?1:t<.48?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),L=[];each(b=>{if(inCone(b,P.x,P.y,a,118,.9)){kHit(b,.6,kO('hoa',{kb:16,bst}));L.push([Math.hypot(b.x-P.x,b.y-P.y),b])}});dumHit(P.x+ux*66,P.y+uy*62,66,2.1);L.sort((p,q)=>p[0]-q[0]);const g=L[0]&&L[0][1];let x=g?g.x:P.x+ux*80,y=g?g.y:P.y+uy*68;
  KPR.push({k:'fan',t:0,step(e){if(!e.n&&g&&g.st!=='dead'){x=g.x;y=g.y}if(!e.n&&e.t>=1){e.n=1;each(b=>{if(qR(b,x,y,98)){kHit(b,1.5,kO('hoa',{kb:40,heavy:1,bst}));fBurn(b,3,.14)}});kpWave(x,y-6,150,'#f07a2a',{lw:11});kpBurst('tan',x,y-44,34,480,{r:50});shake(6,.28);hitStop(.05);SFX.play('grand')}return e.t<1.55},
   draw(e){const k=e.t;if(k<1)kfx('f1',1,k<.1?0:1,x,y-48,(k<.1?120:118+k*16)*(1+.07*Math.sin(k*k*34)),1,0);else kfx('f1',1,k<1.24?2:3,x,y-48,200+(k-1)*110,k>1.24?(1.55-k)*3.2:1,0)}});kpBurst('tan',x,y-46,14,300,{a,w:2})}});
kpAdd({k:'hoa-vu',n:'Hỏa Vũ Thương',w:['Hỏa','Vũ','Thương'],wt:'thuong',el:'hoa',ic:80,ink,mp:16,cd:8,T:.72,price:200,
 eff:'Khều 6 quả cầu lửa bay vòng lên rồi rơi xuống chỗ chọn, mỗi quả ×66% (một địch tối đa 4 quả)',desc:'Thương vẩy một cái, lửa bay lên trời. Trời trả lại sáu lần.'},
 {ev:[.24],rg:300,aim:['pos',300,95],sp:(t,T,S)=>S('phithuong',t<.12?0:t<.24?1:t<.48?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'?K.tg:null,x=K.pd?P.x+ux*K.pd:g?g.x:P.x+ux*170,y=K.pd?P.y+uy*K.pd:g?g.y:P.y+uy*145,C=new Map(),sx=P.x,sy=P.y;SFX.play('swing',.7);
  for(let i=0;i<6;i++){const z=i*2.4,X=x+Math.cos(z)*38*(i?1:0),Y=y+Math.sin(z)*24*(i?1:0),D=.5+i*.03,H=150+i%3*26;KPR.push({k:'fcau',t:-i*.07,step(e,dt){if(e.t<0)return;if(e.t<D){if(Math.random()<dt*26)kpBurst('tan',e.x||sx,(e.y||sy),1,70,{r:12});return}if(!e.n){e.n=1;each(b=>{if((C.get(b)||0)<4&&qR(b,X,Y,62)){C.set(b,(C.get(b)||0)+1);kHit(b,.48,kO('hoa',{kb:5,bst}));fBurn(b,2.5,.1)}});if(i%3===0)dumHit(X,Y,62,.96);kpWave(X,Y-3,72,'#f07a2a',{lw:6});kpBurst('tan',X,Y-10,9,300,{r:30});shake(3,.14);if(i%2===0)SFX.play('hitH')}return e.t<D+.42},
    draw(e){if(e.t<0)return;if(e.t<D){const q=e.t/D,px=sx+(X-sx)*q,py=sy-60+(Y-sy+60)*q-Math.sin(q*Math.PI)*H,vx=(X-sx)/D,vy=(Y-sy+60)/D-Math.cos(q*Math.PI)*H*Math.PI/D,r=Math.atan2(vy,vx);e.x=px;e.y=py;kfx('f1',2,Math.floor(e.t*16)%2,px-Math.cos(r)*22,py-Math.sin(r)*22,92,1,r)}else{const k=(e.t-D)/.42,S=126;kfx('f1',2,k<.6?2:3,X,Y-S*.34,S,k>.6?(1-k)*2.5:1,0)}}})}}});
kpAdd({k:'phan-tam',n:'Phần Tâm Quyền',w:['Phần','Tâm','Quyền'],wt:'quyen',el:'hoa',ic:81,ink,mp:24,cd:16,T:.55,grade:T,price:800,
 eff:'Đốt 5% Sinh Lực của mình, bùng lửa ×140% quanh thân; 6 giây sau đó mọi đòn mạnh thêm 20%',desc:'Lửa này không mượn trời đất. Lửa này nhóm bằng máu mình.'},
 {ev:[.24],rg:130,aim:['self',130],sp:(t,T,S)=>S('hauthu',t<.12?0:t<.24?1:t<.42?2:3),
 fn(){const d=Math.min(P.hp-1,Math.round(ST.hp*.05));if(d>0){P.hp-=d;floats.push({x:P.x,y:P.y-150,t:.9,s:'-'+d,c:'#ff7a7a'})}each(b=>{if(qR(b,P.x,P.y,130)){kHit(b,.9,kO('hoa',{kb:50,heavy:1}));fBurn(b,3,.14)}});dumHit(P.x,P.y,130,.9);P.pt=6;P.ptA=0;const x=P.x,y=P.y;fxK('f2',0,0,0,x,y-56,250,.3,0);
  floats.push({x:P.x,y:P.y-172,t:1.2,s:'Phần Tâm! +30%',c:'#ffb060'});kpWave(x,y-4,185,'#f07a2a',{lw:13});kpBurst('tan',x,y-50,40,520,{r:60});shake(6,.28);SFX.play('perfect')}});
kpAdd({k:'hoa-hoan',n:'Hỏa Hoàn Thương',w:['Hỏa','Hoàn','Thương'],wt:'thuong',el:'hoa',ic:82,ink,mp:26,cd:11,T:.7,grade:T,price:800,
 eff:'Vòng lửa rộng 165 khép lại, kéo địch vào giữa ×100%, rồi cột lửa phun lên ×220%, thiêu đốt',desc:'Không cần đuổi. Vẽ một vòng, đợi vòng nhỏ lại.'},
 {ev:[.24],rg:250,aim:['pos',250,160],sp:(t,T,S)=>S('camthuong',t<.1?0:t<.24?1:t<.5?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'?K.tg:null,x=K.pd?P.x+ux*K.pd:g?g.x:P.x+ux*130,y=K.pd?P.y+uy*K.pd:g?g.y:P.y+uy*110,H=new Set();SFX.play('absorb');
  KPR.push({k:'fvong',t:0,step(e,dt){const R=165*(1-Math.min(1,e.t/.7)*.76);if(!e.n)each(b=>{const dx=x-b.x,dy=y-b.y,d=Math.hypot(dx,dy*1.4);if(d>170+boarR(b))return;if(!H.has(b)&&d>R-34){H.add(b);kHit(b,.7,kO('hoa',{kb:1,bst}));fBurn(b,3,.12)}if(!b.boss&&d>R-20&&d>26){const m=Math.min(d,300*Math.sqrt(elSup(b))*dt),n=Math.hypot(dx,dy)||1,ox=b.x,oy=b.y;b.x+=dx/n*m;b.y+=dy/n*m;b.kb=0;resolve(b,ox,oy,1)}});
    if(!e.n&&e.t>=.7){e.n=1;each(b=>{if(qR(b,x,y,92)){if(!H.has(b))kHit(b,.7,kO('hoa',{kb:1,bst}));kHit(b,1.55,kO('hoa',{kb:34,heavy:1,stun:.4,bst}));fBurn(b,4,.14)}});dumHit(x,y,92,2.25);kpWave(x,y-4,170,'#f07a2a',{lw:12});kpBurst('tan',x,y-50,44,560,{r:60});shake(7,.3);hitStop(.06);SFX.play('grand')}return e.t<1.2},
   g(e){if(e.n)return;const q=e.t/.7,S=[400,400,320][Math.min(2,Math.floor(q*3))],f=q<.4?0:q<.78?1:2,s=f===0?410-q*170:f===1?430-(q-.4)*330:360-(q-.78)*300;kfx('f2',1,f,x,y-s*.06,s,Math.min(1,e.t*10),0)},
   draw(e){if(!e.n)return;const k=e.t-.7,S=300;kfx('f2',1,3,x,y-S*.38,S*(k<.06?.75+k*4:1+.02*Math.sin(k*50)),k>.3?(.5-k)*5:1,0)}})}});
kpAdd({k:'cuu-duong',n:'Cửu Dương Phần Thiên',w:['Cửu','Dương','Phần','Thiên'],wt:'kiem',el:'hoa',ic:83,ink,mp:52,cd:38,T:1.2,grade:U,price:3000,minLv:7,ult:1,
 eff:'9 mặt trời lửa xoay quanh người rồi lần lượt lao vào địch trong tầm 340, mỗi quả nổ ×57% (một địch tối đa 8 quả)',desc:'Ngày xưa có chín mặt trời, người ta phải bắn rơi tám. Hôm nay rơi cả chín.'},
 {ev:[.22],rg:340,aim:['self',330],sp:(t,T,S)=>S('giokiem',t<.14?0:t<.62?1:t<1?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),C=new Map();KULT=1.2;SFX.play('perfect');
  for(let i=0;i<9;i++){const z0=i*2*Math.PI/9;KPR.push({k:'fduong',t:0,x:P.x,y:P.y,step(e,dt){const go=.46+i*.085;if(e.end)return e.t<e.end+.4;if(e.t<go){const R=112*Math.min(1,e.t*5),z=z0+e.t*5.2;e.x=P.x+Math.cos(z)*R;e.y=P.y+Math.sin(z)*R*.62;if(P.ko>0)return false;return}
     if(!e.go){e.go=1;const L=[];each(b=>{const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<340+boarR(b)&&(C.get(b)||0)<8)L.push([b===K.tg?-1:d,b])});L.sort((p,q)=>p[0]-q[0]);e.mt=L.length?L[i%Math.min(3,L.length)][1]:null;e.tx=e.mt?e.mt.x:P.x+ux*(110+i*24)+Math.cos(z0)*40;e.ty=e.mt?e.mt.y:P.y+uy*(95+i*20)+Math.sin(z0)*26;SFX.play('swing',.7)}
     if(e.mt&&e.mt.st!=='dead'){e.tx=e.mt.x;e.ty=e.mt.y}const dx=e.tx-e.x,dy=e.ty-e.y,d=Math.hypot(dx,dy),v=880*dt;if(Math.random()<dt*50)kpBurst('tan',e.x,e.y-55,1,90,{r:20});
     if(d>v){e.x+=dx/d*v;e.y+=dy/d*v;return}e.x=e.tx;e.y=e.ty;e.end=e.t;each(b=>{if((C.get(b)||0)<8&&qR(b,e.x,e.y,80)){C.set(b,(C.get(b)||0)+1);kHit(b,.58,kO('hoa',{kb:i===8?46:5,heavy:i===8,bst}));fBurn(b,4,.14)}});if(i%3===0)dumHit(e.x,e.y,80,1.7);kpWave(e.x,e.y-4,i===8?230:120,'#f07a2a',{lw:i===8?16:8});kpBurst('tan',e.x,e.y-40,i===8?40:10,i===8?640:360,{r:50});shake(i===8?11:4,i===8?.45:.16);if(i===8)hitStop(.08);SFX.play(i===8?'grand':'hitH')},
    draw(e){if(!e.end){const s=e.go?92:78*Math.min(1,e.t*6);kfx('f2',2,e.go?1+Math.floor(e.t*12)%2:Math.floor(e.t*8+i)%2?1:2,e.x,e.y-56,s,Math.min(1,e.t*7),e.t*2+i)}else{const q=(e.t-e.end)/.4,s=(i===8?300:165)*(1+q*.2);kfx('f2',2,3,e.x,e.y-s*.2,s,(1-q)*1.5,0)}}})}}});
}
// ===== Phần Tâm: mọi đòn mạnh thêm 20% =====
{const _h=hitBoar;hitBoar=function(d,o={}){_h(P.pt>0&&!o.dot&&!o.phu?Math.round(d*1.2):d,o)}}
{const _u=updateKP;updateKP=function(dt){_u(dt);if(P.pt>0){P.pt-=dt;P.ptA+=dt;if(P.ko>0)P.pt=0;else if(Math.random()<dt*14)kpBurst('tan',P.x,P.y-30,1,120,{r:60})}}}
{const _b=elemBack;elemBack=function(){_b();if(P.pt>0){const S=196;kfx('f2',0,1+Math.floor(P.ptA*9)%3,P.x,P.y-S*.34+4,S,Math.min(.85,P.ptA*4,P.pt*1.5),0)}}}
