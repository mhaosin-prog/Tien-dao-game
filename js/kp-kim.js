// Công pháp hệ Kim: xuyên giáp, chảy máu, xích khoá, khiên chuông. Cần linh căn Kim.
// Phần đầu file: trạng thái dùng chung cho các hệ (chảy máu, trúng độc, phá giáp, trói chân, xích).
for(const [k,f] of [['k1','kpk1'],['k2','kpk2'],['k3','kpk3'],['m1','kpm1'],['m2','kpm2'],['m3','kpm3']]){KP_FX[k]=loadImg('fx/'+f+'.webp');KP_SOLID[k]=k[0]==='k'?.45:.2}
// ===== hạt phụ: tia thép (kim), lá và cánh hoa (moc), sóng chấn =====
const KPT=[],KPT_MAX=[60,130,240];
function kpBurst(ty,x,y,n,pw,o={}){n=Math.round(n*[.35,.7,1][gfxFx()]);for(let i=0;i<n&&KPT.length<KPT_MAX[gfxFx()];i++){const a=o.a!==undefined?o.a+(Math.random()-.5)*(o.w||1):Math.random()*6.283,v=pw*(.35+Math.random()*.9);
 KPT.push({ty,x:x+(Math.random()-.5)*(o.r||10),y:y+(Math.random()-.5)*(o.r||10)*.7,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.75-(ty==='kim'?40:30),t:0,L:ty==='kim'?.28+Math.random()*.34:.7+Math.random()*.8,s:ty==='kim'?1.2+Math.random()*2:4+Math.random()*5,q:Math.random()*6.28,w:(Math.random()-.5)*9,c:ty==='kim'?['#fff6d0','#ffd76a','#e8f2ff','#ffb84a'][i&3]:ty==='hoa'?['#ffc4dc','#ff9cc4','#ffe4ee'][i%3]:['#8ff0a0','#5fd080','#c4f58a'][i%3]})}}
function kpWave(x,y,r,c,o={}){KPT.push({ty:'song',x,y,r,c,t:0,L:o.L||.42,lw:o.lw||9})}
function kpFlash(x,y,r,c,L=.16){KPT.push({ty:'loe',x,y,r,c:hexRgb(c),t:0,L})}
{const _u=updateKP;updateKP=function(dt){_u(dt);for(let i=KPT.length-1;i>=0;i--){const p=KPT[i];p.t+=dt;if(p.t>=p.L){KPT.splice(i,1);continue}if(p.vx===undefined)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.q+=p.w*dt;
  if(p.ty==='kim'){p.vy+=520*dt;p.vx*=1-1.6*dt}else{p.vx*=1-2.6*dt;p.vy=p.vy*(1-2.6*dt)+46*dt;p.x+=Math.sin(p.t*7+p.q)*18*dt}}}}
{const _d=drawKP;drawKP=function(){_d();if(!KPT.length)return;ctx.save();
 for(const p of KPT){const k=p.t/p.L,a=1-k;
  if(p.ty==='song'){const e=1-(1-k)**3,r=p.r*e;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=p.c;ctx.globalAlpha=a*.85;ctx.lineWidth=p.lw*a+1;ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.52,0,0,7);ctx.stroke();ctx.globalAlpha=a*.3;ctx.lineWidth=p.lw*2.6*a+1;ctx.stroke()}
  else if(p.ty==='loe'){const r=p.r*(.7+.5*k),g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba(255,255,245,'+.7*a+')');g.addColorStop(.35,'rgba('+p.c+','+.42*a+')');g.addColorStop(1,'rgba('+p.c+',0)');ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r,r*2,r*2)}
  else if(p.ty==='kim'){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a*1.6);ctx.strokeStyle=p.c;ctx.lineWidth=p.s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);ctx.stroke()}
  else{ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(1,a*2);ctx.fillStyle=p.c;const c=Math.cos(p.q),s=Math.sin(p.q),w=p.s*(.25+.75*Math.abs(Math.sin(p.t*6+p.q)))*.5;ctx.beginPath();ctx.moveTo(p.x+c*p.s,p.y+s*p.s);ctx.quadraticCurveTo(p.x-s*w,p.y+c*w,p.x-c*p.s,p.y-s*p.s);ctx.quadraticCurveTo(p.x+s*w,p.y-c*w,p.x+c*p.s,p.y+s*p.s);ctx.fill()}}
 ctx.restore()}}
// mỗi lần đòn hệ Kim / Mộc chạm địch
function kpImpact(b,o){if(o.elk!=='kim'&&o.elk!=='moc')return;const y=b.y-38*(b.sc||1),a=Math.atan2(b.y-P.y,b.x-P.x);
 if(o.elk==='kim'){kpBurst('kim',b.x,y,o.heavy?16:7,o.heavy?420:290,{a,w:2.2});kpFlash(b.x,y,o.heavy?70:42,'#ffd27a')}
 else{kpBurst('la',b.x,y,o.heavy?11:5,o.heavy?260:180);if(o.heavy)kpBurst('hoa',b.x,y,5,220);kpFlash(b.x,y,o.heavy?62:38,'#7dffa0')}}
const kO=(el,o={})=>Object.assign({el:1,elk:el},o);
function kpDot(b,k,t,dps,c){if(b.st==='dead')return;b.kdot=b.kdot||{};b.kdot[k]={t,dps:Math.max(1,dps),tk:0,c}}   // cùng loại: làm mới, không cộng dồn
function kpRoot(b,t){if(b.st==='dead')return;if(b.boss){b.slow=Math.max(b.slow||0,t);b.slowK=.5;return}if(b.ccImm>0)return;t*=Math.sqrt(elSup(b));b.stun=Math.max(b.stun||0,t);b.ccImm=t+3;b.rootT=b.rootT0=t}
function kpTether(L,t){const g={t,L};for(const b of L)b.link=g}
{const _b=boarStatus;boarStatus=function(dt){_b(dt);if(B.st==='dead'){B.kdot=null;B.link=null;B.rootT=0;B.brkT=0;return}
 if(B.brkT>0)B.brkT-=dt;if(B.rootT>0)B.rootT-=dt;
 if(B.link){if(B.link.L[0]===B||B.link.L[0].st==='dead'&&B.link.L.find(b=>b.st!=='dead')===B)B.link.t-=dt;if(B.link.t<=0)B.link=null}
 if(B.kdot)for(const k in B.kdot){const d=B.kdot[k];d.t-=dt;d.tk+=dt;if(d.tk>=.5){d.tk-=.5;spark(B.x,B.y-40*(B.sc||1),d.c,3,40,.5,k==='mau'?-10:30);hitBoar(Math.max(1,Math.round(d.dps*.5)),{dot:1});if(B.st==='dead')return}if(d.t<=0)delete B.kdot[k]}}}
{const _v=voidDef;voidDef=function(D){return _v(B&&B.brkT>0?D*.8:D)}}
{let on=0;const _h=hitBoar;hitBoar=function(d,o={}){const b=B,g=b&&b.link;_h(d,o);if(on||!g||!(g.t>0))return;on=1;for(const q of g.L)if(q!==b&&q.st!=='dead'&&q.link===g){B=q;hitBoar(Math.max(1,Math.round(d*.4)),{dot:1})}B=b;on=0}}
// ===== chuông vàng =====
{const _e=elBeforeHurt;elBeforeHurt=function(dmg,sx,sy){if(P.bell>0&&B&&B.st!=='dead'){const d=takeDmg(dmg*amCut(B),B.atk);P.bell-=d;P.bellH=.18;floats.push({x:P.x,y:P.y-150,t:.8,s:'Chặn '+d,c:'#ffd76a'});SFX.play('hitH');if(P.bell<=0)bellBreak();return true}return _e(dmg,sx,sy)}}
function bellBreak(){P.bell=0;P.bellT=0;const pb=B;each(b=>{if(qR(b,P.x,P.y,150))kHit(b,1.5,kO('kim',{kb:70,heavy:1,bst:P.bellB||2}))});B=pb;fxK('k2',0,3,3,P.x,P.y-62,300,.5,0);kpWave(P.x,P.y-6,190,'#ffd76a',{lw:13});kpBurst('kim',P.x,P.y-60,42,560,{r:70});kpFlash(P.x,P.y-60,170,'#ffd27a',.2);shake(7,.36);SFX.play('shatter')}
{const _u=updateKP;updateKP=function(dt){_u(dt);if(P.bell>0){P.bellT-=dt;P.bellH-=dt;if(P.bellT<=0||P.ko>0)P.bell=0}}}
{const _f=elemFront;elemFront=function(){_f();if(P.bell>0)kfx('k2',0,Math.floor(P.t*6)%3,P.x,P.y-66,186,Math.min(.8,P.bellT*2)*(P.bellH>0?1.25:1),0)}}
// xích và rễ trên người yêu thú
{const _f=boarFxFront;boarFxFront=function(){_f();if(B.st==='dead')return;const sc=B.sc||1;
 if(B.rootT>0)fx2('moc',0,B.rootT0-B.rootT<.12?0:B.rootT>.25?2:3,B.x,B.y-44*sc,135*sc,Math.min(1,B.rootT*3)*.75);
 if(B.link){const a=Math.min(1,B.link.t*2);kfx('k2',2,B.link.t>3.5?2:1,B.x,B.y-34*sc,125*sc,a,0);const L=B.link.L,i=L.indexOf(B),n=L[i+1];
  if(n&&n.link===B.link){const im=KP_FX.k2,x=B.x,y=B.y-34*sc,dx=n.x-x,dy=n.y-34*(n.sc||1)-y,d=Math.hypot(dx,dy);if(im.complete&&d>20){ctx.save();ctx.globalAlpha=a*.95;ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx));for(let u=0;u<d;u+=70){const w=Math.min(70,d-u);ctx.drawImage(im,8,625,238*w/70,30,u,-5,w,9)}ctx.restore()}}}}}
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#6a4a08';
kpAdd({k:'kim-cuong',n:'Kim Cương Quyền',w:['Kim','Cương','Quyền'],wt:'quyen',el:'kim',ic:30,ink,mp:16,cd:6,T:.66,price:200,
 eff:'Một quyền cứng như kim cương ×200%, bỏ qua 30% Phòng Thủ',desc:'Kim khí ngưng kết trên nắm đấm thành tinh thể kim cương, chạm vào giáp trụ thì giáp trụ vỡ.'},
 {ev:[.08,.26],rg:200,reach:62,aim:['fan',120,.85],sp:(t,T,S)=>S('khaison',t<.1?0:t<.24?1:t<.48?2:3),
 fn(K,ux,uy,a){const x=P.x+ux*72,y=P.y+uy*62;if(!K.ev){fxK('k1',0,0,1,x,y-46,170,.2,0);return}each(b=>{if(inCone(b,P.x,P.y,a,120,.85))kHit(b,2,kO('kim',{kb:44,heavy:1,pier:.3}))});dumHit(x,y,70,2);fxK('k1',0,2,3,x,y-46,225,.4,0);kpWave(x,y-8,130,'#ffd76a');kpBurst('kim',x,y-46,26,480,{r:40});shake(4,.2)}});
kpAdd({k:'due-kim',n:'Duệ Kim Kiếm',w:['Duệ','Kim','Kiếm'],wt:'kiem',el:'kim',ic:31,ink,mp:16,cd:7,T:.72,price:200,
 eff:'3 nhát cắt mảnh như sợi tóc ×65%, sau đó vết cắt mở ra gây chảy máu 3 giây',desc:'Kiếm quá nhanh, vết cắt quá mảnh. Kẻ địch chỉ biết mình trúng kiếm khi máu đã chảy.'},
 {ev:[.12,.22,.32,.46],d8:1,rg:220,reach:72,aim:['fan',135,1],sp:(t,T,S,N,rep)=>t<.36?rep(3,.36):N(0,3),
 fn(K,ux,uy,a){const x=P.x+ux*82,y=P.y+uy*72;if(K.ev<3){each(b=>{if(inCone(b,P.x,P.y,a,130,1)){kHit(b,.65,kO('kim',{kb:4}));K.hit.add(b)}});if(K.ev===0)dumHit(x,y,75,1.95);fxK('k1',1,K.ev,K.ev,x,y-46,220,.13,0,{al:1})}
  else{for(const b of K.hit)kpDot(b,'mau',3,ST.atkT*.2*elPow('kim'),'#ff5a5a');fxK('k1',1,3,3,x,y-46,260,.36,0);kpBurst('kim',x,y-46,24,430);kpFlash(x,y-46,110,'#ffe2a0',.14);shake(3,.16);SFX.play('hitH')}}});
kpAdd({k:'pha-giap',n:'Phá Giáp Thương',w:['Phá','Giáp','Thương'],wt:'thuong',el:'kim',ic:32,ink,mp:16,cd:7,T:.66,price:200,
 eff:'Mũi thương xoáy như mũi khoan ×190%, giảm 20% Phòng Thủ địch trong 5 giây',desc:'Thương xoay như khoan thép, giáp dày đến đâu cũng thủng một lỗ.'},
 {ev:[.12,.26],d8:1,rg:230,aim:['lane',215,64],sp:(t,T,S,N)=>N(2,t<.14?0:t<.26?1:t<.48?2:3),
 fn(K,ux,uy,a){if(!K.ev){fxK('k1',2,0,1,P.x+ux*95,P.y+uy*95-50,170,.16,a);return}each(b=>{if(inLane(b,P.x,P.y,ux,uy,215,64)){b.brkT=5;kHit(b,1.9,kO('kim',{kb:24,heavy:1}));floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-34,t:.8,s:'Phá giáp',c:'#ffd76a'})}});dumHit(P.x+ux*120,P.y+uy*120,100,1.9);fxK('k1',2,1,3,P.x+ux*135,P.y+uy*135-50,255,.38,a);kpBurst('kim',P.x+ux*215,P.y+uy*215-50,26,420,{a:a+Math.PI,w:1.7});for(let i=1;i<4;i++)KPT.push({ty:'song',x:P.x+ux*i*70,y:P.y+uy*i*70-46,r:34+i*9,c:'#e8f2ff',t:-0.0,L:.26+i*.05,lw:4});shake(4,.2)}});
kpAdd({k:'kim-chung',n:'Kim Chung Tráo',w:['Kim','Chung','Tráo'],wt:'quyen',el:'kim',ic:33,ink,mp:26,cd:14,T:.6,grade:T,price:800,
 eff:'Chuông vàng úp quanh thân 5 giây, chặn lượng sát thương bằng 15% Sinh Lực; khi vỡ thì nổ ×150%',desc:'Chân khí hoá chuông đồng, đao thương chém vào chỉ nghe một tiếng boong.'},
 {ev:[.22],rg:120,aim:['self',150],sp:(t,T,S)=>S('hauthu',t<.12?0:t<.25?1:2),
 fn(){P.bell=ST.hp*.15*elPow('kim');P.bellT=5;P.bellH=.2;P.bellB=kBoost();kpWave(P.x,P.y-4,150,'#ffd76a',{lw:11});kpWave(P.x,P.y-4,95,'#fff3c0',{L:.6,lw:6});kpBurst('kim',P.x,P.y-20,22,330,{r:60});shake(4,.24);SFX.play('grand')}});
kpAdd({k:'kim-luan',n:'Kim Luân Trảm',w:['Kim','Luân','Trảm'],wt:'kiem',el:'kim',ic:34,ink,mp:25,cd:10,T:.55,grade:T,price:750,
 eff:'2 đĩa vàng xoay quanh người 3 giây, mỗi lần chạm địch ×35%',desc:'Kiếm khí cuộn tròn thành hai vầng kim luân, bay quanh thân như nhật nguyệt.'},
 {ev:[.18],rg:140,aim:['self',130],sp:(t,T,S)=>S('luuvan',Math.floor(t/T*4)%4),
 fn(){const bst=kBoost();for(let i=0;i<2;i++)KPR.push({k:'kluan',t:0,hits:new Map(),x:P.x,y:P.y,a:i*Math.PI,
  step(e,dt){e.a+=6.2*dt;const r=92*Math.min(1,e.t*5);e.x=P.x+Math.cos(e.a)*r;e.y=P.y+Math.sin(e.a)*r*.72;if(P.ko>0)return false;
   each(b=>{if((e.hits.get(b)||-9)<e.t-.4&&Math.hypot(b.x-e.x,(b.y-e.y)*1.2)<44+boarR(b)){e.hits.set(b,e.t);kHit(b,.35,kO('kim',{kb:8,bst}))}});if(Math.random()<dt*26)kpBurst('kim',e.x,e.y-44,1,120,{r:50});return e.t<3},
  draw(e){for(let i=1;i<5;i++){const r=92*Math.min(1,e.t*5),q=e.a-i*.17;kfx('k2',1,0,P.x+Math.cos(q)*r,P.y+Math.sin(q)*r*.72-44,100-i*5,(.3-i*.06)*Math.min(1,(3-e.t)*4),0)}kfx('k2',1,Math.floor(e.t*18)%4,e.x,e.y-44,104,Math.min(1,e.t*6,(3-e.t)*4),0)}})}});
kpAdd({k:'kim-toa',n:'Kim Tỏa Thương',w:['Kim','Tỏa','Thương'],wt:'thuong',el:'kim',ic:35,ink,mp:25,cd:10,T:.8,grade:T,price:800,
 eff:'Phóng xích vàng khoá tối đa 3 địch trong tầm 300, mỗi con ×220%; 4 giây sau đó đánh một con thì các con kia chịu 40%',desc:'Mũi thương kéo theo xích vàng, một lần khoá lại thì sống chết có nhau.'},
 {ev:[.3],d8:1,rg:300,aim:['self',300],sp:(t,T,S,N)=>N(2,t<.16?0:t<.3?1:t<.55?2:3),
 fn(K,ux,uy,a){const L=[];each(b=>{const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<300+boarR(b))L.push([b===K.tg?-1:d,b])});L.sort((m,n)=>m[0]-n[0]);const S=L.slice(0,3).map(q=>q[1]);
  for(const b of S){b.link=null;KPR.push({k:'kxich',t:0,b,step:e=>e.t<.3,draw(e){const im=KP_FX.k2,x=P.x,y=P.y-55,dx=b.x-x,dy=b.y-34-y,D=Math.hypot(dx,dy)*Math.min(1,e.t/.1);if(!im.complete)return;ctx.save();ctx.globalAlpha=Math.min(1,(.3-e.t)*8);ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx));for(let u=0;u<D;u+=90){const w=Math.min(90,D-u);ctx.drawImage(im,8,625,238*w/90,30,u,-6,w,12)}ctx.restore()}});kHit(b,2.2,kO('kim',{kb:4,stun:.5,heavy:1}))}
  const A=S.filter(b=>b.st!=='dead');if(A.length>1)kpTether(A,4);for(const b of S)kpWave(b.x,b.y-6,85,'#ffb84a',{lw:7});dumHit(P.x+ux*120,P.y+uy*120,180,2.2);shake(5,.26);SFX.play('crack')}});
kpAdd({k:'thien-cuong',n:'Thiên Cương Phá Quân',w:['Thiên','Cương','Phá','Quân'],wt:'quyen',el:'kim',ic:36,ink,mp:50,cd:38,T:1,grade:U,price:2900,minLv:7,ult:1,
 eff:'Hư ảnh cự quyền giáp vàng giáng xuống chỗ chọn ×480%, choáng 1,2 giây',desc:'Thiên cương chính khí hoá thành nắm đấm giáp vàng, một quyền giáng xuống, vạn quân tan vỡ.'},
 {ev:[.2,.52],rg:260,aim:['pos',260,150],sp:(t,T,S)=>S('hauthu',t<.2?0:t<.48?1:t<.8?2:3),
 fn(K,ux,uy){if(!K.ev){const tg=K.tg&&K.tg.st!=='dead'?K.tg:null;K.px=K.pd?P.x+ux*K.pd:tg?tg.x:P.x+ux*130;K.py=K.pd?P.y+uy*K.pd:tg?tg.y:P.y+uy*110;
   KPR.push({k:'kfist',t:0,step:e=>e.t<1,draw(e){const S=390,f=e.t<.28?0:e.t<.44?1:e.t<.72?2:3,dr=e.t<.32?-300*(1-(e.t/.32)**2):0;ctx.fillStyle='rgba(0,0,0,'+.3*Math.min(1,e.t*3,(1-e.t)*3)+')';ctx.beginPath();ctx.ellipse(K.px,K.py,130*Math.min(1,e.t*3),46*Math.min(1,e.t*3),0,0,7);ctx.fill();kfx('k3',0,f,K.px,K.py-S*.3+dr,S,e.t>.75?(1-e.t)*4:Math.min(1,e.t*8)*.92,0)}});return}
  each(b=>{if(qR(b,K.px,K.py,150))kHit(b,4.8,kO('kim',{kb:60,stun:1.2,heavy:1}))});dumHit(K.px,K.py,150,4.8);kpWave(K.px,K.py,270,'#ffd76a',{lw:18,L:.5});kpWave(K.px,K.py,180,'#ffffff',{lw:9,L:.36});kpBurst('kim',K.px,K.py-16,70,700,{r:120});kpFlash(K.px,K.py-30,250,'#ffd27a',.24);shake(12,.5);hitStop(.09);dust(K.px,K.py,16,0,0,130,1.4);SFX.play('hitH')}});
kpAdd({k:'van-kiem',n:'Vạn Kiếm Quy Tông',w:['Vạn','Kiếm','Quy','Tông'],wt:'kiem',el:'kim',ic:37,ink,mp:50,cd:36,T:1.05,grade:U,price:2900,minLv:7,ult:1,
 eff:'12 kiếm khí dựng quanh mục tiêu rồi cùng lao vào tâm, 4 đợt ×135%, bỏ qua 20% Phòng Thủ',desc:'Vạn kiếm cùng một gốc, một niệm vừa động, thảy đều quay về.'},
 {ev:[.2],d8:1,rg:330,aim:['pos',300,115],sp:(t,T,S)=>S('giokiem',t<.12?0:t<.24?1:t<.85?2+(Math.floor(t*6)%2):3),
 fn(K,ux,uy){const bst=kBoost(),tg=K.tg&&K.tg.st!=='dead'?K.tg:null;KPR.push({k:'kvan',t:0,n:0,x:K.pd?P.x+ux*K.pd:tg?tg.x:P.x+ux*150,y:K.pd?P.y+uy*K.pd:tg?tg.y:P.y+uy*130,
  step(e,dt){if(tg&&!K.pd&&tg.st!=='dead'&&e.t<.7){e.x=tg.x;e.y=tg.y}
   while(e.n<4&&e.t>=.78+e.n*.07){e.n++;each(b=>{if(qR(b,e.x,e.y,112))kHit(b,1.35,kO('kim',{kb:3,pier:.2,heavy:e.n===4,bst}))});if(e.n===1)dumHit(e.x,e.y,115,5.4);kpBurst('kim',e.x,e.y-40,20,520);kpFlash(e.x,e.y-40,95+e.n*28,'#ffe2a0',.14);shake(4+e.n*1.5,.16);if(e.n===4){kpWave(e.x,e.y-6,220,'#ffd76a',{lw:14});kpBurst('kim',e.x,e.y-40,40,680)}if(e.n===4)fxK('k3',1,3,3,e.x,e.y-40,300,.4,0)}return e.t<1.06},
  draw(e){const y=e.y-40;if(e.t>.8)kfx('k3',1,2,e.x,y,250,(1.06-e.t)*4,0);for(let i=0;i<12;i++){const u=e.t-i*.035;if(u<0||e.t>.98)continue;const q=i*Math.PI/6+e.t*.9,k=Math.max(0,Math.min(1,(e.t-.7-(i%4)*.05)/.12)),r=165*(1-k)+20*k+(k?0:14*Math.sin(Math.min(1,u*5)*1.57)-14);kfx('k3',1,k>0?1:0,e.x+Math.cos(q)*r,y+Math.sin(q)*r*.8,128,Math.min(1,u*7)*(k>=1?.4:.95),Math.atan2(-Math.sin(q)*.8,-Math.cos(q)))}}});SFX.play('perfect')}});
kpAdd({k:'bao-vu',n:'Bạo Vũ Kim Thương',w:['Bạo','Vũ','Kim','Thương'],wt:'thuong',el:'kim',ic:38,ink,mp:50,cd:35,T:1.25,grade:U,price:2900,minLv:7,ult:1,
 eff:'Đâm như mưa rào: 10 mũi hình quạt tầm 250, mỗi mũi ×45%',desc:'Mưa rào trút xuống mái hiên, tiếng thương còn dày hơn tiếng mưa.'},
 {ev:[.16,.25,.34,.43,.52,.61,.7,.79,.88,.98],d8:1,rg:260,reach:130,aim:['fan',250,.55],sp:(t,T,S,N)=>t<.14?N(2,0):t<1?N(2,1+Math.floor(t*11)%2):N(2,3),
 fn(K,ux,uy,a){const z=K.ev===9;each(b=>{if(inCone(b,P.x,P.y,a,250,.55))kHit(b,.45,kO('kim',{kb:z?60:3,heavy:z}))});if(K.ev%3===0)dumHit(P.x+ux*130,P.y+uy*130,130,1.35);const j=((K.ev*7)%5-2)*.07;
  fxK('k3',2,z?2:[0,1,2][K.ev%3],z?3:[0,1,2][K.ev%3],P.x+ux*140,P.y+uy*140-50,z?310:270,z?.4:.12,a+(z?0:j));kpBurst('kim',P.x+ux*180,P.y+uy*180-50,z?46:6,z?640:380,{a,w:z?1.5:.9,r:90});if(z){kpFlash(P.x+ux*170,P.y+uy*170-50,190,'#ffe2a0',.2);kpWave(P.x+ux*170,P.y+uy*170,190,'#e8f2ff',{lw:11})}shake(z?8:2,z?.36:.08);SFX.play('swing',1.3+K.ev*.05)}});
}
subBadgeReady(kpBooks);
