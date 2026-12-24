// Công pháp hệ Lôi: nhanh, nảy sang nhiều địch, tê liệt. Cần linh căn Lôi.
for(const i of [1,2]){KP_FX['l'+i]=loadImg('fx/kpl'+i+'.webp');KP_SOLID['l'+i]=.4}
const lPar=(b,t)=>{if(b.boss||b.st==='dead')return;const p=B;B=b;paralyze(t);B=p};
// tia sét nối hai điểm (kéo giãn ảnh theo chiều dài)
function lTia(x1,y1,x2,y2,dur=.24,w=1){KPR.push({k:'ltia',t:0,step:e=>e.t<dur,draw(e){const im=KP_FX.l1,dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy);if(!im.complete||d<8)return;const h=Math.min(150,70+d*.3)*w,a=Math.min(1,(1-e.t/dur)*2.2),f=1+Math.floor(e.t*26)%2;ctx.save();ctx.translate(x1,y1);ctx.rotate(Math.atan2(dy,dx));if(Math.floor(e.t*26)%4>1)ctx.scale(1,-1);ctx.globalAlpha=a;ctx.drawImage(im,f*256+16,38,222,182,-6,-h/2,d+12,h);if(gfxFx()){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.5;ctx.drawImage(im,f*256+16,38,222,182,-6,-h/2,d+12,h)}ctx.restore()}})}
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#2a1a6a';
kpAdd({k:'kinh-trap',n:'Kinh Trập Kiếm',w:['Kinh','Trập','Kiếm'],wt:'kiem',el:'loi',ic:84,ink,mp:16,cd:6,T:.46,price:200,
 eff:'Chém nhanh ×230%, tia điện nhảy sang 2 địch gần đó ×125%, tê liệt 0,4 giây',desc:'Tiếng sấm đầu xuân gọi côn trùng dậy. Tiếng kiếm này thì ru chúng ngủ.'},
 {ev:[.12],d8:1,rg:200,reach:80,aim:['fan',145,1],sp:(t,T,S,N)=>N(1,t<.06?0:t<.12?1:t<.28?2:3),
 fn(K,ux,uy,a){const M=[];each(b=>{if(inCone(b,P.x,P.y,a,140,1)){kHit(b,1.65,kO('loi',{kb:8,heavy:1}));lPar(b,.4);M.push(b)}});dumHit(P.x+ux*80,P.y+uy*70,78,1.65);const x=P.x+ux*84,y=P.y+uy*74;lTia(P.x+ux*24,P.y+uy*20-52,P.x+ux*165,P.y+uy*150-48,.24);kpBurst('dien',x,y-46,14,300,{r:60});
  let c=M[0]&&M.sort((p,q)=>Math.hypot(q.x-P.x,q.y-P.y)-Math.hypot(p.x-P.x,p.y-P.y))[0],n=0;const H=new Set(M);while(c&&n<2){let g=null,d0=190;each(b=>{const d=Math.hypot(b.x-c.x,b.y-c.y);if(!H.has(b)&&d<d0){d0=d;g=b}});if(!g)break;H.add(g);lTia(c.x,c.y-42,g.x,g.y-42,.3);kHit(g,.9,kO('loi',{kb:6}));lPar(g,.4);kpWave(g.x,g.y-6,70,'#8a5ae0',{lw:6});c=g;n++}shake(3,.16);SFX.play('crack')}});
kpAdd({k:'chuong-tam',n:'Chưởng Tâm Lôi',w:['Chưởng','Tâm','Lôi'],wt:'quyen',el:'loi',ic:85,ink,mp:16,cd:8,T:.64,price:200,
 eff:'Đẩy ra cầu sét bay chậm 1,4 giây, giật mọi địch trong 85 quanh nó, 7 nhịp ×38%',desc:'Giữ một tia chớp trong lòng bàn tay đã khó. Khó hơn là thả nó đi từ từ.'},
 {ev:[.24],rg:240,reach:60,aim:['lane',230,130],sp:(t,T,S)=>S('khaison',t<.1?0:t<.24?1:t<.46?2:3),
 fn(K,ux,uy){const bst=kBoost();KPR.push({k:'lcau',t:0,tk:.14,n:0,x:P.x+ux*50,y:P.y+uy*44,step(e,dt){if(e.t<1.4){e.x+=ux*145*dt;e.y+=uy*145*dt;e.tk+=dt;if(e.tk>=.19&&e.n<7){e.tk-=.19;e.n++;let k=0;each(b=>{if(!qR(b,e.x,e.y,85))return;kHit(b,.32,kO('loi',{kb:2,bst}));if(e.n===3)lPar(b,.4);if(k++<4)lTia(e.x,e.y-52,b.x,b.y-40,.15,.7)});if(e.n%3===1)dumHit(e.x,e.y,85,.75);if(k&&e.n%2)SFX.play('crack')}}
     else if(!e.z){e.z=1;kpWave(e.x,e.y-6,130,'#8a5ae0',{lw:8});kpBurst('dien',e.x,e.y-50,16,320,{r:60});SFX.play('shatter')}return e.t<1.62},
   draw(e){const k=e.t;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(e.x,e.y,28,9,0,0,7);ctx.fill();if(k<1.4)kfx('l1',1,Math.floor(k*13)%3,e.x,e.y-54+Math.sin(k*8)*4,126*Math.min(1,.3+k*5),1,0);else kfx('l1',1,3,e.x,e.y-54,170+(k-1.4)*160,(1.62-k)*4.6,0)}});kpBurst('dien',P.x+ux*50,P.y+uy*44-50,8,220);SFX.play('swing',.7)}});
kpAdd({k:'tinh-dien',n:'Tĩnh Điện Thương',w:['Tĩnh','Điện','Thương'],wt:'thuong',el:'loi',ic:86,ink,mp:13,cd:5,T:.54,price:200,
 eff:'Đâm ×123% và tích 1 quả cầu điện (giữ 10 giây); lần thứ ba phóng mũi sét xa 380 ×340%, tê liệt',desc:'Hai lần đầu chỉ là chào hỏi.'},
 {ev:[.18],d8:1,rg:300,aim:['lane',300,60],sp:(t,T,S,N)=>N(2,t<.1?0:t<.18?1:t<.36?2:3),
 fn(K,ux,uy,a){const c=(P.tdT>0?P.td:0)||0;if(c<2){let n=0;each(b=>{if(inLane(b,P.x,P.y,ux,uy,200,58)){n++;kHit(b,1.05,kO('loi',{kb:14}))}});dumHit(P.x+ux*100,P.y+uy*100,95,1.05);P.td=c+1;P.tdT=10;P.tdA=0;lTia(P.x+ux*40,P.y+uy*36-50,P.x+ux*215,P.y+uy*205-50,.2,.7);kpBurst('dien',P.x,P.y-50,8,200,{r:60});return}
  P.td=0;P.tdT=0;each(b=>{if(inLane(b,P.x,P.y,ux,uy,380,86)){kHit(b,2.9,kO('loi',{kb:30,heavy:1}));lPar(b,.8)}});dumHit(P.x+ux*170,P.y+uy*170,170,2.9);
  KPR.push({k:'lmui',t:0,x:P.x,y:P.y,step:e=>e.t<.36,draw(e){const k=e.t,d=90+Math.min(1,k/.12)*170;for(let i=2;i>=0;i--)kfx('l1',2,3,e.x+ux*(d-i*58),e.y+uy*(d-i*58)-50,250,(1-k/.36)*(1.3-i*.4),a)}});for(let i=1;i<6;i++){const q=i*68;kpBurst('dien',P.x+ux*q,P.y+uy*q-48,5,240,{r:40})}kpWave(P.x+ux*380,P.y+uy*360-20,120,'#8a5ae0',{lw:10});kpWave(P.x,P.y-4,120,'#8a5ae0',{lw:8});shake(7,.3);hitStop(.06);SFX.play('grand')}});
kpAdd({k:'loi-bo',n:'Lôi Bộ Quyền',w:['Lôi','Bộ','Quyền'],wt:'quyen',el:'loi',ic:87,ink,mp:26,cd:10,T:.74,grade:T,price:800,
 eff:'Chớp tới từng địch trong tầm 280, tối đa 3 lần, mỗi quyền ×88%, quyền cuối ×118% và tê liệt',desc:'Người ở đây, sấm ở kia, nắm đấm thì ở cả hai nơi.'},
 {ev:[.14,.32,.5],rg:280,reach:62,aim:['self',280],sp:t=>[fistImg,ACW,CH,(t%.18)<.05?0:(t%.18)<.14?1:4],
 fn(K,ux,uy){const l=K.ev===2,L=[];K.da=K.da||new Map();each(b=>{const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<280+boarR(b))L.push([(K.da.get(b)||0)*1000+(b===K.tg&&!K.ev?-500:d),b])});L.sort((p,q)=>p[0]-q[0]);const g=L[0]&&L[0][1];
  if(!g){kpBurst('dien',P.x+ux*60,P.y+uy*50-50,8,240);dumHit(P.x+ux*66,P.y+uy*60,70,.9);return}K.da.set(g,(K.da.get(g)||0)+1);
  const ox=P.x,oy=P.y,n=Math.hypot(P.x-g.x,P.y-g.y)||1,dd=56+boarR(g)*.6;let sd=[[(P.x-g.x)/n,(P.y-g.y)/n],[1,0],[-1,0]].map(v=>[g.x+v[0]*dd,g.y+v[1]*dd*.8]).find(p=>{const m=Math.ceil(Math.hypot(p[0]-ox,p[1]-oy)/18);for(let i=1;i<=m;i++)if(!walkOK(ox+(p[0]-ox)*i/m,oy+(p[1]-oy)*i/m))return false;return true});   // đường đi phải thông: không chớp xuyên tường
  if(sd&&Math.hypot(sd[0]-ox,sd[1]-oy)>24){P.x=sd[0];P.y=sd[1];lTia(ox,oy-50,P.x,P.y-50,.26);const S=170;for(const [x,y] of [[ox,oy]])KPR.push({k:'lbuoc',t:0,step:e=>e.t<.3,draw(e){kfx('l2',0,e.t<.14?1:3,x,y-S*.38,S,(1-e.t/.3)*1.4,0)}})}
  P.dir=Math.abs(g.x-P.x)>Math.abs(g.y-P.y)?(g.x<P.x?'left':'right'):(g.y<P.y?'up':'down');K.a=Math.atan2(g.y-P.y,g.x-P.x);kHit(g,l?1.1:.82,kO('loi',{kb:l?46:4,heavy:l}));if(l)lPar(g,.8);each(b=>{if(b!==g&&qR(b,g.x,g.y,52))kHit(b,.4,kO('loi',{kb:6}))});fxK('l2',0,2,3,g.x,g.y-44,l?210:150,.28,K.ev*.5);kpWave(g.x,g.y-6,l?130:80,'#8a5ae0',{lw:l?10:6});shake(l?6:3,.18);if(l)hitStop(.05);SFX.play(l?'hitH':'crack')}});
kpAdd({k:'loi-thu',n:'Lôi Thú Bôn Đằng',w:['Lôi','Thú','Bôn','Đằng'],wt:'thuong',el:'loi',ic:88,ink,mp:52,cd:38,T:.95,grade:U,price:3000,minLv:7,ult:1,
 eff:'Hư ảnh kỳ lân sét phi nước đại qua dải dài 520 ×270%, sét đánh theo dấu chân ×70% (một địch tối đa 2 lần), tê liệt 1 giây',desc:'Kỳ lân lành không giẫm lên cỏ non. Con này thì không nhìn xuống.'},
 {ev:[.26],rg:460,aim:['lane',520,170],sp:(t,T,S)=>S('phithuong',t<.14?0:t<.26?1:t<.6?2:3),
 fn(K,ux,uy){const bst=kBoost(),H=new Set(),C=new Map(),r=ux<0?Math.PI:0,x0=P.x,y0=P.y;KULT=1.1;SFX.play('grunt');kpWave(P.x-ux*60,P.y-uy*50,150,'#8a5ae0',{lw:11});
  KPR.push({k:'lky',t:0,d:-70,q:0,x:P.x-ux*70,y:P.y-uy*70,step(e,dt){if(e.d<520){const v=640*dt;e.d+=v;e.x+=ux*v;e.y+=uy*v}else if(!e.end){e.end=e.t;kpWave(e.x,e.y-4,200,'#8a5ae0',{lw:13});kpBurst('dien',e.x,e.y-60,26,420,{r:120})}if(!e.end&&Math.random()<dt*60)kpBurst('dien',e.x-ux*50,e.y-40,1,160,{r:110});
    each(b=>{if(!H.has(b)&&e.d>0&&qR(b,e.x,e.y,88)){H.add(b);kHit(b,3.1,kO('loi',{kb:22,heavy:1,bst}));lPar(b,1);hitStop(.04);shake(7,.25);SFX.play('hitH')}});if(!e.dm&&scene==='home'&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<90){e.dm=1;dumHit(e.x,e.y,90,4.7)}
    if(e.d>e.q*82&&e.q<7){const i=e.q++,s=i&1?1:-1,x=x0+ux*(i*82+20)-uy*s*30,y=y0+uy*(i*82+20)+ux*s*24;KPR.push({k:'lset',t:-.2,km:e.km,step(z){if(z.t<0)return;if(!z.n&&z.t>=.05){z.n=1;each(b=>{if((C.get(b)||0)<2&&qR(b,x,y,82)){C.set(b,(C.get(b)||0)+1);kHit(b,.8,kO('loi',{kb:6,bst}))}});kpWave(x,y-3,105,'#8a5ae0',{lw:8});kpBurst('dien',x,y-16,10,320,{r:50});shake(5,.2);SFX.play('crack')}return z.t<.4},draw(z){if(z.t<0)return;const S=290,k=z.t;kfx('l2',2,k<.05?0:k<.2?2:k<.27?1:3,x,y-S*.37,S,k>.2?(.4-k)*5:1,0)}})}
    return !e.end||e.t<e.end+.28},
   draw(e){const S=300,al=e.end?1-(e.t-e.end)/.28:Math.min(1,e.t*8),f=Math.floor(e.t*13)%4;if(!e.end&&gfxFx())kfx('l2',1,(f+3)%4,e.x-ux*40,e.y-uy*40-S*.33,S,al*.26,r);kfx('l2',1,f,e.x,e.y-S*.33,S,al*.95,r)}})}});
}
// ===== cầu điện của Tĩnh Điện Thương =====
{const _u=updateKP;updateKP=function(dt){_u(dt);if(P.tdT>0){P.tdT-=dt;P.tdA+=dt;if(P.tdT<=0||P.ko>0){P.td=0;P.tdT=0}}}}
{const _f=elemFront;elemFront=function(){_f();if(!(P.td>0&&P.tdT>0))return;const al=Math.min(1,P.tdT*2,P.tdA*5);for(let i=0;i<P.td;i++){const z=P.t*3.2+i*Math.PI,x=P.x+Math.cos(z)*46,y=P.y-58+Math.sin(z)*16;kfx('l1',1,Math.floor(P.t*12+i)%3,x,y,46,al,0)}}}
subBadgeReady(kpBooks);
