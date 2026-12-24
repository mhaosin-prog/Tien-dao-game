// Công pháp hệ Thủy: đẩy lùi, làm chậm, nhốt địch, hồi Linh Khí. Cần linh căn Thủy.
for(const i of [1,2,3]){KP_FX['t'+i]=loadImg('fx/kpt'+i+'.webp');KP_SOLID['t'+i]=.3}
function tMp(v){if(P.ko>0||P.mp>=ST.mp)return;P.mp=Math.min(ST.mp,P.mp+v);floats.push({x:P.x,y:P.y-172,t:.9,s:'+'+v+' Linh Khí',c:'#8fd4ff'})}
const kSlow=(b,t,k,sh='t2')=>{if(b.st!=='dead'){b.slow=Math.max(b.slow||0,t);b.slowK=k;b.slowE=b.slow+.05;b.slowEl=sh}};   // sh: vẽ gợn nước / vũng tối thay cho vòng băng
// sóng nước nhìn ngang: chân sóng nằm ở by phần ô ảnh, chỉ lật trái phải chứ không xoay
const tSong=(sh,row,f,x,y,s,a,ux,by)=>kfx(sh,row,f,x,y-(by-.5)*s,s,a,ux<0?Math.PI:0);
// một lớp sóng lao tới: trúng mỗi địch một lần, đẩy theo hướng sóng
function tWave(o){const hit=new Set(),bst=kBoost();KPR.push({k:'twave',t:-(o.dl||0),d:0,x:P.x+o.ux*30,y:P.y+o.uy*26,
 step(e,dt){if(e.t<0)return;if(!e.on){e.on=1;SFX.play('swing',.7);if(o.big)shake(3+o.big*2,.2)}
  if(e.d<o.len){const v=o.sp*dt;e.d+=v;e.x+=o.ux*v;e.y+=o.uy*v;if(Math.random()<dt*(o.big?55:34))kpBurst('giot',e.x+o.ux*o.s*.2,e.y-o.s*.35,2,170,{r:o.s*.35});
   each(b=>{if(hit.has(b)||!qR(b,e.x,e.y,o.r))return;hit.add(b);kHit(b,o.mul,kO('thuy',{kb:o.kb,heavy:!!o.big,bst}));kSlow(b,1.5,.55)});
   if(!e.dm&&scene==='home'&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<o.r){e.dm=1;dumHit(e.x,e.y,o.r,o.mul)}
   if(e.d>=o.len){e.end=e.t;kpWave(e.x,e.y-4,o.r*1.7,'#4a9ae0',{lw:8+(o.big||0)*3});kpBurst('giot',e.x,e.y-30,16+(o.big||0)*12,420,{r:o.r*.7});if(hit.size&&o.mp)tMp(o.mp)}}
  return !e.end||e.t<e.end+.42},
 draw(e){if(e.t<0)return;const k=Math.min(1,e.d/o.len),q=e.end?(e.t-e.end)/.42:0;
  if(!e.end){if(gfxFx()&&!o.big)tSong(o.sh,1,o.fr(k),e.x-o.ux*26,e.y-o.uy*20,o.s*.94,.32,o.ux,o.by);tSong(o.sh,1,o.fr(k),e.x,e.y,o.s*(.72+.28*Math.min(1,k*2.5)),Math.min(1,e.t*9),o.ux,o.by)}
  else tSong(o.sh,1,3,e.x,e.y,o.s*(1+.12*q),(1-q)*1.3,o.ux,o.by)}})}
{const T='Hoàng Giai Trung Phẩm',U='Hoàng Giai Thượng Phẩm',ink='#0e3a6a';
kpAdd({k:'doan-thuy',n:'Đoạn Thủy Kiếm',w:['Đoạn','Thủy','Kiếm'],wt:'kiem',el:'thuy',ic:48,ink,mp:16,cd:7,T:.64,price:200,
 eff:'Tia nước mảnh cắt thẳng 330, ×260%; trúng địch thì hồi 8 Linh Khí',desc:'Nước mềm nhất thiên hạ, nén lại thành một đường thì cắt được cả sắt thép.'},
 {ev:[.22],d8:1,rg:330,aim:['lane',330,50],sp:(t,T,S,N)=>N(1,t<.12?0:t<.22?1:t<.44?2:3),
 fn(K,ux,uy,a){let n=0;each(b=>{if(inLane(b,P.x,P.y,ux,uy,330,50)){n++;kHit(b,1.8,kO('thuy',{kb:12,heavy:1}))}});dumHit(P.x+ux*150,P.y+uy*150,150,1.8);if(n)tMp(8);
  const x=P.x+ux*178,y=P.y+uy*178-48;fxK('t1',0,0,3,x,y,350,.4,a);for(let i=1;i<6;i++)kpBurst('giot',P.x+ux*i*60,P.y+uy*i*60-48,4,170,{r:14});kpWave(P.x+ux*330,P.y+uy*330-40,60,'#4a9ae0',{lw:6});shake(3,.16)}});
kpAdd({k:'trieu-tich',n:'Triều Tịch Chưởng',w:['Triều','Tịch','Chưởng'],wt:'quyen',el:'thuy',ic:49,ink,mp:16,cd:7,T:.66,price:200,
 eff:'Đẩy ra một con sóng cuốn xa 230, ×260%, đẩy lùi mạnh và làm chậm 1,5 giây',desc:'Chưởng ra như thuỷ triều lên, không ai đứng yên được trước con nước.'},
 {ev:[.24],rg:230,reach:60,aim:['lane',230,130],sp:(t,T,S)=>S('khaison',t<.1?0:t<.24?1:t<.48?2:3),
 fn(K,ux,uy){tWave({ux,uy,len:215,sp:460,s:230,r:66,mul:1.65,kb:95,sh:'t1',by:.75,fr:k=>k<.2?0:k<.45?1:2});shake(2,.14)}});
kpAdd({k:'tich-thuy',n:'Tích Thủy Xuyên Thạch',w:['Tích','Thủy','Xuyên','Thạch'],wt:'thuong',el:'thuy',ic:50,ink,mp:16,cd:7,T:.64,price:200,
 eff:'Dồn lực vào một giọt nước, đâm một địch ×285%, bỏ qua 35% Phòng Thủ',desc:'Nước chảy đá mòn. Người luyện thương này dồn trăm năm nước chảy vào một giọt.'},
 {ev:[.1,.26],d8:1,rg:250,aim:['lane',240,50],sp:(t,T,S,N)=>N(2,t<.14?0:t<.26?1:t<.46?2:3),
 fn(K,ux,uy,a){if(!K.ev){fxK('t1',2,0,1,P.x+ux*95,P.y+uy*95-48,200,.17,a);return}
  let g=null,d0=1e9;each(b=>{if(inLane(b,P.x,P.y,ux,uy,240,50)){const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<d0){d0=d;g=b}}});const x=g?g.x:P.x+ux*185,y=g?g.y:P.y+uy*185;if(g)kHit(g,2.3,kO('thuy',{kb:34,heavy:1,pier:.35}));dumHit(P.x+ux*120,P.y+uy*120,110,2.3);
  fxK('t1',2,2,3,x,y-44,240,.42,a);kpWave(x,y-6,105,'#4a9ae0',{lw:8});kpBurst('giot',x,y-44,26,480,{a,w:1.7});kpFlash(x,y-44,80,'#9fdcff',.16,.6);shake(4,.2);hitStop(.04)}});
kpAdd({k:'thuy-kinh',n:'Thủy Kính Kiếm',w:['Thủy','Kính','Kiếm'],wt:'kiem',el:'thuy',ic:51,ink,mp:26,cd:11,T:.55,grade:T,price:800,
 eff:'Gương nước đứng trước người 6 giây, chịu 3 đòn: chặn 70% sát thương và phản lại ×80%',desc:'Kiếm vẽ một vòng, nước dựng thành gương. Đánh vào gương là đánh vào chính mình.'},
 {ev:[.2],rg:120,aim:['self',90],sp:(t,T,S,N)=>N(1,t<.12?0:t<.22?1:t<.4?2:3),
 fn(){P.tk={n:3,t:6,h:0,bst:kBoost(),km:curKM(),s:0};kGround('t2',2,[[0,.2],[1,.3],[2,.3],[3,.2]],P.x,P.y,230,.8,{dy:-6});kpWave(P.x,P.y-4,130,'#4a9ae0',{lw:9});kpBurst('giot',P.x,P.y-50,22,300,{r:60});SFX.play('absorb')}});
kpAdd({k:'thuy-lao',n:'Thủy Lao Ấn',w:['Thủy','Lao','Ấn'],wt:'quyen',el:'thuy',ic:52,ink,mp:26,cd:10,T:.68,grade:T,price:800,
 eff:'Bong bóng nước úp xuống chỗ chọn ×114%, nhốt địch 1,8 giây rồi vỡ ×196%',desc:'Kết ấn thành lao, nước vây bốn phía. Càng vùng vẫy càng chìm.'},
 {ev:[.24],rg:240,aim:['pos',240,85],sp:(t,T,S)=>S('hauthu',t<.12?0:t<.24?1:t<.48?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'?K.tg:null,x=K.pd?P.x+ux*K.pd:g?g.x:P.x+ux*130,y=K.pd?P.y+uy*K.pd:g?g.y:P.y+uy*110;
  each(b=>{if(qR(b,x,y,85)){kHit(b,.7,kO('thuy',{kb:2,bst}));kpRoot(b,1.8);b.rootT=0}});dumHit(x,y,85,.7);kGround('t2',2,[[1,.3],[2,.5],[3,.2]],x,y,290,2,{});
  KPR.push({k:'tlao',t:0,step(e,dt){if(Math.random()<dt*9)kpBurst('giot',x,y-60,1,70,{r:120});if(!e.n&&e.t>=1.8){e.n=1;each(b=>{if(qR(b,x,y,95)){kHit(b,1.2,kO('thuy',{kb:45,heavy:1,bst}));kSlow(b,2,.55)}});dumHit(x,y,90,1.2);kpWave(x,y-6,175,'#4a9ae0',{lw:12});kpBurst('giot',x,y-56,42,540,{r:90});shake(5,.24);SFX.play('shatter')}return e.t<2.15},
   draw(e){const k=e.t;if(k<.14)kfx('t2',1,0,x,y-56,250,k*8,0);else if(k<1.8){const s=236+8*Math.sin(k*7);kfx('t2',1,k>1.35&&Math.floor(k*11)%2?2:Math.floor(k*3.2)%2+1,x,y-56,s*Math.min(1,.7+(k-.14)*3),.88,0)}else kfx('t2',1,3,x,y-56,270+(k-1.8)*160,(2.15-k)*3.4,0)}});SFX.play('absorb')}});
kpAdd({k:'thien-ha',n:'Thiên Hà Đảo Quải',w:['Thiên','Hà','Đảo','Quải'],wt:'kiem',el:'thuy',ic:53,ink,mp:50,cd:25,T:.95,grade:U,price:2900,minLv:7,ult:1,
 eff:'Thác trời đổ xuống chỗ chọn ×203%, xối tiếp 5 nhịp ×48%, làm chậm 50%',desc:'Kiếm chỉ lên trời, sông Ngân rách một đường, nước chín tầng trời đổ ngược xuống nhân gian.'},
 {ev:[.3],rg:270,aim:['pos',270,140],sp:(t,T,S)=>S('giokiem',t<.14?0:t<.3?1:t<.75?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'?K.tg:null,x=K.pd?P.x+ux*K.pd:g?g.x:P.x+ux*135,y=K.pd?P.y+uy*K.pd:g?g.y:P.y+uy*115;kGround('t2',2,[[1,.12],[2,.7],[3,.18]],x,y,470,1.9,{});
  KPR.push({k:'tthac',t:0,n:0,step(e,dt){
    if(!e.n&&e.t>=.24){e.n=1;each(b=>{if(qR(b,x,y,140)){kHit(b,2.1,kO('thuy',{kb:30,heavy:1,stun:.5,bst}));kSlow(b,2.5,.5)}});dumHit(x,y,140,2.1);kpWave(x,y-4,260,'#4a9ae0',{lw:16,L:.55});kpWave(x,y-4,160,'#bfeaff',{lw:7,L:.4});kpBurst('giot',x,y-20,56,680,{r:130});kpFlash(x,y-50,190,'#7cc8ff',.2,.6);shake(10,.45);hitStop(.07);SFX.play('grand')}
    else if(e.n&&e.n<6&&e.t>=.24+e.n*.2){e.n++;each(b=>{if(qR(b,x,y,140)){kHit(b,.5,kO('thuy',{kb:3,bst}));kSlow(b,2,.5)}});if(e.n%2)dumHit(x,y,140,1);kpWave(x,y-4,190,'#4a9ae0',{lw:7});shake(3,.14)}
    if(e.n&&e.t<1.4&&Math.random()<dt*70)kpBurst('giot',x,y-16,2,420,{r:170});return e.t<1.75},
   draw(e){const S=470,cy=y-S*.4+10,k=e.t;if(k<.24)kfx('t3',0,0,x,cy-(1-k/.24)*120,S,k*7,0);else if(k<1.38){const f=k<.32?1:2,j=Math.sin(k*34)*3;kfx('t3',0,f,x+j,cy,S*(1+.02*Math.sin(k*21)),1,0)}else kfx('t3',0,3,x,cy,S,(1.75-k)*2.7,0)}})}});
kpAdd({k:'no-hai',n:'Nộ Hải Cuồng Đào',w:['Nộ','Hải','Cuồng','Đào'],wt:'quyen',el:'thuy',ic:54,ink,mp:50,cd:25,T:1.1,grade:U,price:2900,minLv:7,ult:1,
 eff:'3 lớp sóng dữ nối nhau, lớp sau cao hơn lớp trước: ×106%, ×135%, ×203%, đẩy lùi',desc:'Sóng trước chưa tan, sóng sau đã tới. Biển giận thì không có bờ.'},
 {ev:[.22,.52,.84],rg:320,aim:['lane',330,190],sp:(t,T,S)=>S('manhho',t<.1?0:t<.22?1:Math.floor(t*6)%2?2:3),
 fn(K,ux,uy){const i=K.ev;tWave({ux,uy,len:[270,295,325][i],sp:[470,500,540][i],s:[250,320,410][i],r:[76,90,108][i],mul:[1.1,1.4,2.1][i],kb:[26,30,95][i],sh:'t3',by:.905,big:i+1,fr:k=>i===0?k<.7?0:2:k<.12?0:k<.72?1:2});if(i===2)hitStop(.05)}});
kpAdd({k:'giao-long',n:'Giao Long Xuất Hải',w:['Giao','Long','Xuất','Hải'],wt:'thuong',el:'thuy',ic:55,ink,mp:52,cd:28,T:.95,grade:U,price:3000,minLv:7,ult:1,
 eff:'Hư ảnh giao long trồi lên dưới chân địch ×415%, choáng 1 giây, trúng thì hồi 20 Linh Khí',desc:'Cắm thương xuống, mặt đất hoá mặt biển. Dưới đáy có thứ gì đó mở mắt.'},
 {ev:[.3],rg:270,aim:['pos',270,145],sp:(t,T,S)=>S('camthuong',t<.14?0:t<.3?1:t<.72?2:3),
 fn(K,ux,uy){const bst=kBoost(),g=K.tg&&K.tg.st!=='dead'?K.tg:null,x=K.pd?P.x+ux*K.pd:g?g.x:P.x+ux*135,y=K.pd?P.y+uy*K.pd:g?g.y:P.y+uy*115;
  each(b=>{if(qR(b,x,y,150))kSlow(b,.8,.3)});kGround('t2',2,[[1,.2],[2,.6],[3,.2]],x,y,480,1.7,{});shake(4,.3);SFX.play('grunt');
  KPR.push({k:'tlong',t:0,step(e,dt){if(e.t<1.2&&Math.random()<dt*60)kpBurst('giot',x,y-20,2,440,{r:150});
    if(!e.n&&e.t>=.36){e.n=1;let h=0;each(b=>{if(qR(b,x,y,150)){h=1;kHit(b,4.7,kO('thuy',{kb:50,heavy:1,stun:1,bst}))}});dumHit(x,y,150,4.7);if(h)tMp(20);kpWave(x,y-4,280,'#4a9ae0',{lw:18,L:.55});kpWave(x,y-4,180,'#bfeaff',{lw:8,L:.4});kpBurst('giot',x,y-60,64,700,{r:110});kpFlash(x,y-120,190,'#7cc8ff',.22,.6);shake(12,.5);hitStop(.09);SFX.play('grand')}return e.t<1.65},
   draw(e){const S=282,k=e.t,f=k<.18?0:k<.36?1:k<1.2?2:3,s=S*(f>1?.8+Math.min(.05,(k-.36)*.3):1);kfx('t3',2,f,x,y-s*.4+8+(k<.36?0:Math.sin(k*8)*3),s,k>1.2?(1.65-k)*2.4:Math.min(1,k*8),0)}})}});
}
// ===== gương nước: chặn 70%, phản lại =====
{const _e=elBeforeHurt;elBeforeHurt=function(dmg,sx,sy){const g=P.tk;if(!g||!B||B.st==='dead')return _e(dmg,sx,sy);
 const b=B,full=takeDmg(dmg*amCut(b),b.atk),d=Math.max(1,Math.round(full*.3)),a=Math.atan2(sy-P.y,sx-P.x);P.hp=Math.max(1,P.hp-d);P.hurt=.25;g.n--;g.h=.3;g.s=sx<P.x?-1:1;
 floats.push({x:P.x,y:P.y-150,t:.9,s:'Phản chiếu!',c:'#bfeaff'},{x:P.x,y:P.y-128,t:.7,s:'-'+d,c:'#ff7a7a'});const mx=P.x+g.s*42,my=P.y-62;kpWave(mx,my,90,'#4a9ae0',{lw:8});kpBurst('giot',mx,my,18,420,{a,w:1.4});SFX.play('hitH');
 KMUL=g.km;kHit(b,1.3,kO('thuy',{kb:50,heavy:1,bst:g.bst}));KMUL=0;B=b;if(g.n<=0)tkBreak();return true}}
function tkBreak(){const g=P.tk;P.tk=null;fxK('t2',0,3,3,P.x+(g.s||1)*42,P.y-62,210,.4,0);kpBurst('giot',P.x+(g.s||1)*42,P.y-62,22,380,{r:60});SFX.play('shatter')}
{const _u=updateKP;updateKP=function(dt){_u(dt);const g=P.tk;if(!g)return;g.t-=dt;g.h-=dt;if(P.dir==='left')g.s=-1;else if(P.dir==='right')g.s=1;else if(!g.s)g.s=1;if(P.ko>0)P.tk=null;else if(g.t<=0)tkBreak()}}
{const _f=elemFront;elemFront=function(){_f();const g=P.tk;if(!g)return;const k=6-g.t;kfx('t2',0,k<.14?0:g.h>0?2:1,P.x+g.s*42,P.y-62+Math.sin(P.t*3)*2,g.h>0?172:160,Math.min(.86,g.t*3),0);for(let i=0;i<g.n;i++){ctx.fillStyle='#bfeaff';ctx.beginPath();ctx.arc(P.x+g.s*42+(i-(g.n-1)/2)*9,P.y+22,2.6,0,7);ctx.fill()}}}
