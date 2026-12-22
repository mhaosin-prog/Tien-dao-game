// Công pháp hệ Mộc: trói chân, trúng độc, hồi phục. Cần linh căn Mộc.
function mHeal(p,t){const h=ST.hp*p*elPow('moc');if(P.ko>0)return;if(t){HOT.push({hp:h,t,d:t});floats.push({x:P.x,y:P.y-150,t:1,s:'Hồi xuân',c:'#8ff0a0'});return}if(P.hp>=ST.hp)return;P.hp=Math.min(ST.hp,P.hp+h);floats.push({x:P.x,y:P.y-150,t:.9,s:'+'+Math.round(h),c:'#8ff0a0'})}
// hiệu ứng nằm trên mặt đất: vẽ dưới chân nhân vật và yêu thú
const kGround=(sh,row,fr,x,y,s,dur,o={})=>KPR.push(Object.assign({k:'gr',t:0,step:e=>e.t<dur&&(!o.follow||(e.gx=P.x,e.gy=P.y,true)),draw(){},gx:x,gy:y,g(e){const k=e.t/dur;let f=fr.length-1;for(let i=0,c=0;i<fr.length;i++){c+=fr[i][1];if(k<c){f=i;break}}kfx(sh,row,fr[f][0],e.gx,e.gy+(o.dy||0),s,Math.min(1,e.t*8,(1-k)*5)*(o.al||1),0)}},{}));
{const _g=drawKPGround;drawKPGround=function(){for(const e of KPR)if(e.g)e.g(e);_g()}}
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#1a5a2a';
kpAdd({k:'thanh-moc',n:'Thanh Mộc Quyền',w:['Thanh','Mộc','Quyền'],wt:'quyen',el:'moc',ic:39,ink,mp:16,cd:6,T:.72,price:200,
 eff:'2 quyền ×95%, măng trúc trồi lên dưới chân địch; trúng thì hồi 2% Sinh Lực',desc:'Quyền chạm đất trời, xuân ý theo đó mà lên. Kẻ trúng quyền, măng trúc mọc xuyên bàn chân.'},
 {ev:[.16,.42],rg:200,reach:62,aim:['fan',118,.95],sp:t=>[fistImg,ACW,CH,t<.1?0:t<.3?1:t<.38?0:4],
 fn(K,ux,uy,a){let n=0;const l=K.ev===1;each(b=>{if(inCone(b,P.x,P.y,a,115,.95)){n++;const x=b.x,y=b.y;kHit(b,.95,kO('moc',{kb:l?30:10,heavy:l}));if(n<4)fxK('m1',0,l?0:0,l?3:1,x,y-(l?54:40),l?172:124,l?.55:.28,0);kpWave(x,y-4,l?80:52,'#8ff0a0',{lw:6})}});
  if(!n)fxK('m1',0,0,l?3:1,P.x+ux*75,P.y+uy*65-46,130,l?.5:.28,0);else if(!K.hl){K.hl=1;mHeal(.02)}dumHit(P.x+ux*60,P.y+uy*60,65,.95)}});
kpAdd({k:'phi-diep',n:'Phi Diệp Kiếm',w:['Phi','Diệp','Kiếm'],wt:'kiem',el:'moc',ic:40,ink,mp:16,cd:7,T:.6,price:200,
 eff:'5 phiến lá sắc như dao bay hình quạt, mỗi lá ×60% (một địch trúng tối đa 3 lá)',desc:'Trích một phiến lá cũng có thể giết người, huống chi là năm phiến.'},
 {ev:[.22],d8:1,rg:320,aim:['fan',330,.5],sp:(t,T,S,N)=>N(1,t<.12?0:t<.22?1:t<.42?2:3),
 fn(K,ux,uy,a){const bst=kBoost(),cnt=new Map();for(let i=0;i<5;i++){const q=a+(i-2)*.2,cx=Math.cos(q),cy=Math.sin(q);KPR.push({k:'mla',t:0,d:0,x:P.x+cx*25,y:P.y+cy*25,
   step(e,dt){const v=640*dt;e.x+=cx*v;e.y+=cy*v;e.d+=v;if(Math.random()<dt*22)kpBurst('la',e.x,e.y-46,1,50);let h=0;each(b=>{if(h||(cnt.get(b)||0)>=3||!qR(b,e.x,e.y,20))return;h=1;cnt.set(b,(cnt.get(b)||0)+1);kHit(b,.6,kO('moc',{kb:8,bst}));spark(e.x,e.y-45,'#8ff0a0',5,70,.4,20)});
    if(scene==='home'&&i===2&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<45){dumHit(e.x,e.y,50,1.8);return false}return !h&&e.d<330},
   draw(e){for(let j=1;j<4;j++)kfx('m1',1,j&1,e.x-cx*j*20,e.y-cy*j*20-48,92,(.3-j*.08)*Math.min(1,(330-e.d)/60),q);kfx('m1',1,Math.floor(e.t*16+i)%4,e.x,e.y-48,104,Math.min(1,(330-e.d)/60),q)}})}}});
kpAdd({k:'dang-tien',n:'Đằng Tiên Thương',w:['Đằng','Tiên','Thương'],wt:'thuong',el:'moc',ic:41,ink,mp:16,cd:7,T:.68,price:200,
 eff:'Dây leo từ mũi thương quất xa 280, ×170%, kéo địch lại gần',desc:'Thương ngắn nhưng dây leo dài, chạy đâu cũng bị lôi về trước mũi thương.'},
 {ev:[.22],d8:1,rg:280,aim:['lane',285,70],sp:(t,T,S,N)=>N(2,t<.12?0:t<.22?1:t<.46?2:3),
 fn(K,ux,uy,a){const L=[];each(b=>{if(inLane(b,P.x,P.y,ux,uy,280,70)){kHit(b,1.7,kO('moc',{kb:1,stun:.35}));if(!b.boss&&b.st!=='dead')L.push(b)}});dumHit(P.x+ux*140,P.y+uy*140,130,1.7);
  fxK('m1',2,0,3,P.x+ux*165,P.y+uy*165-50,310,.46,a);for(let i=1;i<7;i++)kpBurst('la',P.x+ux*i*46,P.y+uy*i*46-50,4,130,{r:26});KPR.push({k:'mkeo',t:0,draw(){},step(e,dt){if(e.t>.12)for(const b of L){if(b.st==='dead')continue;const dx=P.x+ux*75-b.x,dy=P.y+uy*65-b.y,d=Math.hypot(dx,dy);if(d<12||Math.hypot(b.x-P.x,b.y-P.y)<82)continue;const m=Math.min(d,900*Math.sqrt(elSup(b))*dt),ox=b.x,oy=b.y;b.x+=dx/d*m;b.y+=dy/d*m;b.kb=0;resolve(b,ox,oy,1)}return e.t<.38}})}});
kpAdd({k:'kho-moc',n:'Khô Mộc Phùng Xuân',w:['Khô','Mộc','Phùng','Xuân'],wt:'quyen',el:'moc',ic:42,ink,mp:26,cd:12,T:.85,grade:T,price:800,
 eff:'Hoa nở quanh thân ×150%, hồi 10% Sinh Lực trong 4 giây',desc:'Cây khô gặp xuân, dưới chân hoa nở. Người bị thương ngửi hương mà lành.'},
 {ev:[.12,.34],rg:180,aim:['self',165],sp:(t,T,S)=>S('hauthu',t<.14?0:t<.32?1:t<.62?2:3),
 fn(K){if(!K.ev){kGround('m2',0,[[0,.16],[1,.16],[2,.48],[3,.2]],P.x,P.y,390,1.35,{dy:-14});return}each(b=>{if(qR(b,P.x,P.y,165))kHit(b,1.5,kO('moc',{kb:50,heavy:1}))});dumHit(P.x,P.y,165,1.5);mHeal(.1,4);kpWave(P.x,P.y-4,215,'#8ff0a0',{lw:12,L:.5});kpBurst('hoa',P.x,P.y-20,34,330,{r:170});kpBurst('la',P.x,P.y-20,18,300,{r:120});kpFlash(P.x,P.y-40,150,'#7dffa0',.24);shake(4,.24)}});
kpAdd({k:'doc-dang',n:'Độc Đằng Kiếm',w:['Độc','Đằng','Kiếm'],wt:'kiem',el:'moc',ic:43,ink,mp:24,cd:9,T:.72,grade:T,price:750,
 eff:'Chém tung bào tử độc trước mặt ×180%, trúng độc 5 giây',desc:'Lưỡi kiếm quấn dây độc, một nhát chém ra, khói vàng xanh ăn vào tận xương.'},
 {ev:[.24],d8:1,rg:230,reach:85,aim:['at',95,115],sp:(t,T,S,N)=>N(1,t<.12?0:t<.24?1:t<.46?2:3),
 fn(K,ux,uy){const x=P.x+ux*95,y=P.y+uy*82;each(b=>{if(qR(b,x,y,115)){kHit(b,1.8,kO('moc',{kb:14,heavy:1}));kpDot(b,'doc',5,ST.atkT*.28*elPow('moc'),'#b8e83a')}});dumHit(x,y,115,1.8);fxK('m2',1,0,3,x,y-32,325,.95,0);kpWave(x,y-4,165,'#c8f04a',{lw:10,L:.5});kpBurst('la',x,y-30,18,260,{r:80});shake(3,.18)}});
kpAdd({k:'ban-can',n:'Bàn Căn Thương',w:['Bàn','Căn','Thương'],wt:'thuong',el:'moc',ic:44,ink,mp:25,cd:10,T:.85,grade:T,price:750,
 eff:'Rễ cây trồi lên thành hàng trước mặt, 3 đợt ×70%, trói chân 1,2 giây',desc:'Cắm thương xuống đất, trăm rễ nghe lệnh, từng lớp trồi lên khoá chặt chân địch.'},
 {ev:[.2,.34,.48],rg:270,aim:['lane',300,110],sp:(t,T,S)=>S('camthuong',t<.1?0:t<.2?1:t<.6?2:3),
 fn(K,ux,uy){const d=80+K.ev*92,x=P.x+ux*d,y=P.y+uy*d;each(b=>{if(qR(b,x,y,78)){kHit(b,.7,kO('moc',{kb:2,heavy:K.ev===2}));kpRoot(b,1.2)}});dumHit(x,y,75,.7);fxK('m2',2,0,3,x,y-66,200+K.ev*22,.85,0);kpWave(x,y,105+K.ev*14,'#8ff0a0',{lw:8});kpBurst('la',x,y-30,14,280,{r:60});dust(x,y,8,0,0,100,1.2);shake(4+K.ev,.18);SFX.play('crack')}});
kpAdd({k:'hoa-khai',n:'Nhất Quyền Hoa Khai',w:['Nhất','Quyền','Hoa','Khai'],wt:'quyen',el:'moc',ic:45,ink,mp:50,cd:36,T:.75,grade:U,price:2900,minLv:7,ult:1,
 eff:'Một quyền gieo hạt vào địch, 0,8 giây sau hoa nở bung ×450% quanh đó và hồi 10% Sinh Lực',desc:'Một quyền nhẹ như gieo hạt. Hạt nảy mầm, hoa nở, người tàn.'},
 {ev:[.24],rg:250,reach:66,aim:['at',90,150],sp:(t,T,S)=>S('khaison',t<.1?0:t<.22?1:t<.5?2:3),
 fn(K,ux,uy){const bst=kBoost();let tg=K.tg&&K.tg.st!=='dead'&&Math.hypot(K.tg.x-P.x,K.tg.y-P.y)<190?K.tg:nearBoar(P.x+ux*70,P.y+uy*60,110);KPR.push({k:'mhoa',t:0,n:0,x:tg?tg.x:P.x+ux*90,y:tg?tg.y:P.y+uy*78,
  step(e){if(tg&&tg.st!=='dead'&&!e.n){e.x=tg.x;e.y=tg.y}if(!e.n&&e.t>=.8){e.n=1;let h=0;each(b=>{if(qR(b,e.x,e.y,150)){h=1;kHit(b,4.5,kO('moc',{kb:55,heavy:1,stun:.4,bst}))}});dumHit(e.x,e.y,150,4.5);if(h)mHeal(.1);kpFlash(e.x,e.y-46,170,'#ff9cc4',.2);kpWave(e.x,e.y-6,270,'#ff9cc4',{lw:17,L:.55});kpWave(e.x,e.y-6,180,'#c8ffd8',{lw:9,L:.4});kpBurst('hoa',e.x,e.y-46,70,560,{r:50});kpBurst('la',e.x,e.y-46,24,460);shake(9,.42);hitStop(.08);SFX.play('grand')}return e.t<1.5},
  draw(e){const y=e.y-46,f=e.t<.45?0:e.t<.8?1:e.t<1.12?2:3,s=e.t<.8?190+e.t*60:350+(e.t-.8)*70;kfx('m3',0,f,e.x,y,s,e.t>1.2?(1.5-e.t)/.3:Math.min(1,e.t*8),e.t<.8?e.t*2:0)}});SFX.play('absorb')}});
kpAdd({k:'phi-hoa',n:'Vạn Diệp Phi Hoa',w:['Vạn','Diệp','Phi','Hoa'],wt:'kiem',el:'moc',ic:46,ink,mp:50,cd:35,T:.85,grade:U,price:2900,minLv:7,ult:1,
 eff:'Lốc xoáy hoa lá lao tới, cuốn theo yêu thú, 12 nhịp ×35%',desc:'Một kiếm khuấy động gió xuân, vạn lá nghìn hoa đều thành lưỡi kiếm.'},
 {ev:[.28],d8:1,rg:300,aim:['lane',300,200],sp:(t,T,S)=>S('luuvan',Math.floor(t/T*6)%4),
 fn(K,ux,uy){const bst=kBoost();KPR.push({k:'mloc',t:0,tk:.11,n:0,x:P.x+ux*60,y:P.y+uy*52,
  step(e,dt){const v=(e.t<1?210:60)*dt,ox=e.x,oy=e.y;e.x+=ux*v;e.y+=uy*v;e.tk+=dt;
   each(b=>{if(b.boss||!qR(b,e.x,e.y,105))return;const dx=e.x-b.x,dy=e.y-b.y,d=Math.hypot(dx,dy);if(d>16){const m=Math.min(d,230*Math.sqrt(elSup(b))*dt),x0=b.x,y0=b.y;b.x+=dx/d*m;b.y+=dy/d*m;resolve(b,x0,y0,1)}});
   if(e.tk>=.115&&e.n<12){e.tk-=.115;e.n++;each(b=>{if(qR(b,e.x,e.y,108))kHit(b,.35,kO('moc',{kb:1,bst}))});if(e.n%4===1)dumHit(e.x,e.y,110,1.4)}if(Math.random()<dt*60)kpBurst(Math.random()<.6?'hoa':'la',e.x,e.y-60-Math.random()*130,1,260,{r:110});if(e.t-dt<=1.42&&e.t>1.42){kpWave(e.x,e.y-4,230,'#ff9cc4',{lw:13});kpBurst('hoa',e.x,e.y-80,40,480,{r:80})}return e.t<1.5},
  draw(e){kfx('m3',1,(Math.floor(e.t*14)+2)%4,e.x,e.y-108,340,Math.min(.35,e.t*3,(1.5-e.t)*2),0);kfx('m3',1,Math.floor(e.t*14)%4,e.x,e.y-112,300,Math.min(.95,e.t*6,(1.5-e.t)*5),0)}});SFX.play('swing',.7)}});
kpAdd({k:'phuoc-long',n:'Phược Long Đằng Thương',w:['Phược','Long','Đằng','Thương'],wt:'thuong',el:'moc',ic:47,ink,mp:52,cd:40,T:1,grade:U,price:3000,minLv:7,ult:1,
 eff:'Cắm thương, dây leo toả tám hướng quật ×400% trong tầm 230, trói chân 2 giây',desc:'Dây leo trói được cả rồng. Một thương cắm xuống, tám hướng không còn đường lui.'},
 {ev:[.3,.44],rg:230,aim:['self',230],sp:(t,T,S)=>S('camthuong',t<.14?0:t<.3?1:t<.75?2:3),
 fn(K){if(!K.ev){kGround('m3',2,[[0,.14],[1,.14],[2,.5],[3,.22]],P.x,P.y,560,1.15,{dy:-22});SFX.play('crack');return}each(b=>{if(qR(b,P.x,P.y,230)){kHit(b,4,kO('moc',{kb:4,heavy:1}));kpRoot(b,2)}});dumHit(P.x,P.y,220,4);kpWave(P.x,P.y-4,310,'#8ff0a0',{lw:16,L:.55});kpWave(P.x,P.y-4,190,'#e0ffe8',{lw:8,L:.4});kpBurst('la',P.x,P.y-20,56,560,{r:200});kpFlash(P.x,P.y-20,230,'#7dffa0',.24);shake(9,.42);SFX.play('hitH')}});
}
subBadgeReady(kpBooks);
