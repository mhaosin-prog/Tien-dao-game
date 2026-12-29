// Yêu thú tiên hiệp đợt 1. Mỗi loài một thiên phú, một cách đánh:
//  Bích Lân Xà (Mộc): nấp trong cỏ, cắn lén, phun vũng độc.   Cử Phụ (Thổ): ném đá vòng cung, áp sát thì nhảy lùi.
//  Hỏa Nha (Hỏa): bầy 5–6 con lượn vòng, thay nhau bổ nhào.   Huyễn Hồ (Quang): tách ảo ảnh, mê hoặc đi ngược hướng.
// Đợt 2: Quỷ Diện Chu (Ám): giăng lưới, kéo mồi lại cắn, chết nở nhện con.   Hàn Thiềm (Băng): lưỡi cuốn mồi rồi phun hàn khí, bị thương thì đóng băng tự hồi.
//  Cổ Điêu (Kim): thét choáng, bổ nhào từ trời; trượt thì vuốt kẹt trong đất, lộ sơ hở.   Lôi Giác Báo (Lôi): lao 3 lần vẽ tam giác sét, khép lại thì nổ.
// Luật chung: loài KHÔNG gắn với tầng. Khu vực quyết định tầng, huyết mạch (hp/atk/def) quyết định mạnh yếu khi cùng tầng.
// Diện mạo giữ nguyên suốt Luyện Khí; đột phá đại cảnh giới mới tiến hoá (thêm hình ở YT[..] sau này).
const YC=288;   // ô ảnh: 4 cột × 8 hàng (đi xuống, lên, ngang, gục | đánh xuống, lên, ngang, chiêu riêng)
const YT={
 xa:{n:'Bích Lân Xà',el:'moc',hp:0.75,atk:1.05,def:0.6,sp:118,S:124,base:.845,rg:135,sh:30,av:[104,150,84]},
 vuon:{n:'Cử Phụ',el:'tho',hp:1.25,atk:1.1,def:1.05,sp:112,S:150,base:.915,rg:285,sh:34,av:[90,24,108]},
 qua:{n:'Hỏa Nha',el:'hoa',hp:0.4,atk:0.65,def:0.35,sp:235,S:116,base:.79,rg:300,sh:20,av:[96,60,96]},
 cao:{n:'Huyễn Hồ',el:'quang',hp:0.85,atk:1.2,def:0.65,sp:158,S:146,base:.85,rg:250,sh:34,av:[86,112,104]},
 nhen:{n:'Quỷ Diện Chu',el:'am',hp:1.08,atk:0.95,def:1,sp:112,S:156,base:.86,rg:290,sh:40,av:[92,84,104]},
 coc:{n:'Hàn Thiềm',el:'bang',hp:1.45,atk:0.92,def:1.2,sp:150,S:138,base:.845,rg:285,sh:38,av:[92,104,104]},
 dieu:{n:'Cổ Điêu',el:'kim',hp:0.8,atk:1.4,def:0.7,sp:190,S:176,base:.75,rg:310,sh:32,av:[96,60,96]},
 bao:{n:'Lôi Giác Báo',el:'loi',hp:0.92,atk:1.25,def:0.8,sp:188,S:144,base:.855,rg:275,sh:34,av:[90,92,100]},
 con:{n:'Nhện Con',el:'am',hp:.13,atk:.4,def:.3,sp:172,S:170,base:.835,rg:500,sh:15,av:[110,144,68],im:'nhen'}};
for(const k in YT)YT[k].im=loadImg('enemies/'+(YT[k].im||k)+'.webp');
const yON=()=>scene==='wild'||scene==='dam';   // cảnh có bầy yêu thú tiên hiệp
const YAREA={   // [tầng thấp, tầng cao], điểm nhà (theo ô), tỉ lệ từng loài
 tay:{L:[2,6],w:{xa:5,nhen:4,coc:1,cao:1,vuon:1}},dong:{L:[3,7],w:{cao:4,bao:4,nhen:2,qua:1}},bac:{L:[1,4],w:{vuon:4,coc:4,dieu:2,xa:1}},nam:{L:[4,8],w:{qua:4,bao:3,dieu:3,vuon:1}}};
const YFLY={qua:62,dieu:84},YRESP=28,YG=[],YP=[],YZ=[],YL=[];   // nhóm yêu thú, vật đang bay, vùng nguy hiểm dưới đất
{const _s=setBoarLv;setBoarLv=function(b,L){_s(b,L);const q=b.yt&&YT[b.yt];if(!q)return;const k=SER[L];b.max=b.hp=Math.round(230*k*q.hp);b.atk=Math.round(23*k*q.atk);b.def=Math.round(11*k*q.def);b.sc=Math.min(1.3,.96+.035*(L-1));b.skCd=1+Math.random()*2}}
function yHome(ar){
 for(let k=0;k<260;k++){const tx=5+Math.random()*86,ty=9+Math.random()*43,dx=tx-CX,dy=ty-CY,a=Math.abs(dx)>Math.abs(dy)?(dx>0?'dong':'tay'):(dy>0?'nam':'bac');if(a!==ar||Math.hypot(dx,dy)<8||wDeep(tx*TL,ty*TL)<18)continue;   // ven rừng chỉ có lợn rừng
  const x=tx*TL,y=ty*TL;if(inBossZone(x,y,4*TL)||Math.hypot(x-P.x,y-P.y)<720||YG.some(g=>g.x&&Math.hypot(g.x-x,g.y-y)<420)||PACKS.some(g=>Math.hypot(g.hx-x,g.hy-y)<520))continue;   // không chen vào nhà của bầy khác
  let ok=walkWild(x,y,1);for(let i=0;i<6&&ok;i++)ok=walkWild(x+Math.cos(i)*90,y+Math.sin(i)*70,1);if(ok)return [x,y]}
 return null}
function yFill(g,sp,x,y,L){   // đặt một nhóm mới tại chỗ
 for(const b of g.m){const i=BOARS.indexOf(b);if(i>=0)BOARS.splice(i,1)}
 g.m=[];g.x=x;g.y=y;g.sp=sp;g.rot=Math.random()*6.28;g.dt=1;g.ill=2;g.fk=null;const n=sp==='qua'?5+(Math.random()<.4?1:0):1;
 for(let i=0;i<n;i++){const a=i/n*6.283,b=Object.assign(newBoar(x+Math.cos(a)*(i?46:0),y+Math.sin(a)*(i?34:0)),{yt:sp,g,hx:x,hy:y,fin:.6,face:1,h:YFLY[sp]||0,tm:.5+Math.random()*2});if(!walkOK(b.x,b.y,1)){b.x=x;b.y=y}
  setBoarLv(b,L);if(sp==='xa'){b.st='hide';b.hid=1}g.m.push(b);BOARS.push(b)}}
function yRoll(g){const A=YAREA[g.ar],h=yHome(g.ar);if(!h)return;let s=0,sp='xa';for(const k in A.w)s+=A.w[k];let r=Math.random()*s;for(const k in A.w){if(r<A.w[k]){sp=k;break}r-=A.w[k]}
 if(wDeep(h[0],h[1])<25&&!/^(vuon|coc|xa)$/.test(sp))sp=Math.random()<.5?'vuon':'coc';   // chưa vào sâu: chỉ loài hiền
 const b=Math.min(A.L[1],wCap(h[0],h[1])),a=Math.min(A.L[0],b),L=Math.min(b,a+Math.floor((b-a+1)*Math.pow(Math.random(),1.2)));yFill(g,sp,h[0],h[1],L)}
for(const ar of ['tay','tay','tay','dong','dong','dong','bac','bac','bac','nam','nam','nam']){const g={ar,m:[]};YG.push(g);yRoll(g)}
function ytCall(sp){   // gọi yêu thú để thử (bảng quản trị)
 if(!yON())return '';let x=P.x+260,y=P.y;for(let i=0;i<16;i++){const a=i*.39,u=P.x+Math.cos(a)*270,v=P.y+Math.sin(a)*210;if(walkOK(u,v,1)){x=u;y=v;break}}
 const g={ar:'',m:[],one:1};YG.push(g);yFill(g,sp,x,y,Math.max(1,Math.min(12,P.lv||1)));return 'Đã gọi '+YT[sp].n+' · Tầng '+Math.max(1,P.lv||1)}
for(const b of BOARS.filter(b=>!b.yt&&!b.wolf&&!b.boss&&!b.guard))boarSpot(b);   // xếp lại bầy lợn: đủ con yếu ở ven rừng
// ===== trạng thái xấu trên người chơi =====
// chiêu của con b có bị vách trận chặn trước khi tới người chơi không · tới điểm (x,y) không (trận pháp kín, tran2.js viết lại hai hàm này)
function plKin(b){return false}
function kinAt(x,y,b){return false}
function plDot(k,t,dps){if(P.ko>0)return;P.dots=P.dots||{};const o=P.dots[k];if(!o)floats.push({x:P.x,y:P.y-168,t:1,s:k==='doc'?'Trúng độc!':'Bén lửa!',c:k==='doc'?'#b8e83a':'#ff9a4a'});P.dots[k]={t:Math.max(t,o?o.t:0),dps:Math.max(dps,o?o.dps:0),tk:o?o.tk:0}}
function plFree(s){if(!(P.webT>0))return;P.webT=0;floats.push({x:P.x,y:P.y-160,t:.9,s,c:'#bfeee0'});kpBurst('khoi',P.x,P.y-20,5,120,{r:24})}
function plWeb(t){P.webT=t*(typeof ccMul==='function'?ccMul():1);P.moving=0;floats.push({x:P.x,y:P.y-165,t:1.2,s:'Dính lưới! Phóng để thoát',c:'#e0d0ff',big:1})}
{const _d=dash;dash=function(a){const o=P.dash;_d(a);if(P.dash>0&&!(o>0))plFree('Cắt lưới!')}}
function plTick(dt){if(P.ko>0){P.dots=null;P.mezT=P.webT=P.slT=0;return}if(P.slT>0)P.slT-=dt;if(P.webT>0){P.webT-=dt;if(P.ks&&KPD[P.ks.k]&&(kEls(KPD[P.ks.k])||[]).includes('hoa'))plFree('Đốt lưới!')}if(P.mezT>0)P.mezT-=dt;if(!P.dots)return;
 for(const k in P.dots){const o=P.dots[k];o.t-=dt;o.tk+=dt;if(o.tk>=.6){o.tk-=.6;const d=khDo(Math.max(1,Math.round(o.dps*.6)));if(P.hp>1&&d>0){P.hp=Math.max(1,P.hp-d);floats.push({x:P.x+(Math.random()-.5)*26,y:P.y-138,t:.6,s:'-'+d,c:k==='doc'?'#b8e83a':'#ff9a4a'})}spark(P.x,P.y-50,k==='doc'?'#b8e83a':'#ff9a4a',4,40,.5,-10)}if(o.t<=0)delete P.dots[k]}}
// ===== vật bay và vùng nguy hiểm =====
function yThrow(k,b,x,y,D,H,dmg){YP.push({k,b,sx:b.x+(b.face||1)*20,sy:b.y-(k==='da'?118:k==='doc'?66:k==='to'?60:b.h+44)*b.sc,x,y,t:0,D,H,dmg})}
const yR={doc:50,da:58,lua:46,to:62};
function yLand(p){const R=yR[p.k],hit=inOv(P.x,P.y,p.x,p.y,R,.62);
 if(p.k==='da'){if(hit)mHurt(p.b,p.dmg,p.x,p.y-1,.35);kpBurst('da',p.x,p.y-8,16,340,{r:40});kpWave(p.x,p.y-3,86,'#c08a3a',{lw:7});if(Math.hypot(p.x-P.x,p.y-P.y)<520){shake(3,.16);SFX.play('hitH')}}
 else if(p.k==='to'){YZ.push({k:'to',x:p.x,y:p.y,t:0,D:5,b:p.b,tk:0});kpWave(p.x,p.y-3,70,'#d8c8ff',{lw:5});if(hit&&!dashInv()&&P.ko<=0){plWeb(1.9);if(p.b.st!=='dead'){ySet(p.b,'npull',.95)}}}
 else if(p.k==='doc'){if(hit){mHurt(p.b,p.dmg,p.x,p.y-1);plDot('doc',4,p.b.atk*.12)}YZ.push({k:'doc',x:p.x,y:p.y,t:0,D:3,b:p.b,tk:0});kpBurst('la',p.x,p.y-8,8,180,{r:40})}
 else{if(hit){mHurt(p.b,p.dmg,p.x,p.y-1);plDot('lua',2.5,p.b.atk*.14)}YZ.push({k:'lua',x:p.x,y:p.y,t:0,D:2,b:p.b,tk:0});kpBurst('tan',p.x,p.y-8,10,240,{r:30})}}
function yWorld(dt){
 for(let i=YP.length-1;i>=0;i--){const p=YP[i];p.t+=dt;if(p.t>=p.D){YP.splice(i,1);yLand(p)}}
 for(let i=YZ.length-1;i>=0;i--){const z=YZ[i];z.t+=dt;z.tk-=dt;if(z.t>=z.D){YZ.splice(i,1);continue}if(z.k==='to'){if(z.t>.3&&P.ko<=0&&!dashInv()&&!plKin(z.b)&&inOv(P.x,P.y,z.x,z.y,58,.62)){if(P.ks&&KPD[P.ks.k]&&(kEls(KPD[P.ks.k])||[]).includes('hoa')){YZ.splice(i,1);kpBurst('tan',z.x,z.y-8,14,240,{r:44})}else P.slT=Math.max(P.slT||0,.15)}continue}
  if(z.tk<=0&&P.ko<=0&&!dashInv()&&inOv(P.x,P.y,z.x,z.y,yR[z.k],.62)){z.tk=.5;plDot(z.k,z.k==='doc'?2.5:1.6,z.b.atk*(z.k==='doc'?.1:.13))}}}
const yMark=(x,y,r,k,c='255,70,40')=>{ctx.save();ctx.fillStyle='rgba('+c+',.16)';ctx.beginPath();ctx.ellipse(x,y,r,r*.62,0,0,7);ctx.fill();ctx.fillStyle='rgba('+c+',.3)';ctx.beginPath();ctx.ellipse(x,y,r*k,r*.62*k,0,0,7);ctx.fill();ctx.strokeStyle='rgba('+c+',.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,r,r*.62,0,0,7);ctx.stroke();ctx.restore()};
function yWeb(x,y,S,a,rot=0,f=.62){const im=YT.nhen.im;if(!im.complete||a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(1,f);ctx.rotate(rot);ctx.drawImage(im,2*YC,7*YC,YC,YC,-S/2,-S/2,S,S);ctx.restore()}
function yZig(x0,y0,x1,y1,a,w,sd){const n=Math.max(3,Math.round(Math.hypot(x1-x0,y1-y0)/26)),L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineJoin=ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(x0,y0);for(let i=1;i<n;i++){const o=((Math.sin(i*12.9+sd*7.3)*43758.5)%1)*19;ctx.lineTo(x0+(x1-x0)*i/n+nx*o,y0+(y1-y0)*i/n+ny*o)}ctx.lineTo(x1,y1);
 for(const [c,l] of [['rgba(140,70,255,'+a*.35+')',w*4],['rgba(180,110,255,'+a*.75+')',w*2],['rgba(250,235,255,'+a+')',w]]){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke()}ctx.restore()}
{const _g=drawKPGround;drawKPGround=function(){
 if(yON()){for(const z of YZ){const a=Math.min(1,z.t*5,(z.D-z.t)*2.5);if(z.k==='to')yWeb(z.x,z.y,150*Math.min(1,.4+z.t*4),a*.85);else if(z.k==='doc'){ctx.save();ctx.globalAlpha=a*.55;ctx.fillStyle='#5f9a1e';ctx.beginPath();ctx.ellipse(z.x,z.y,50,31,0,0,7);ctx.fill();ctx.fillStyle='#a8d832';ctx.beginPath();ctx.ellipse(z.x-4,z.y-2,36,20,0,0,7);ctx.fill();ctx.globalAlpha=a*.9;ctx.fillStyle='#d8f470';for(let i=0;i<5;i++){const q=(z.t*1.3+i*.37)%1;ctx.beginPath();ctx.arc(z.x+Math.cos(i*2.4)*28,z.y+Math.sin(i*2.4)*13-q*9,4*(1-q)+1,0,7);ctx.fill()}ctx.restore()}else kfx('f1',0,Math.floor(z.t*9)%2,z.x,z.y-24,112,a,0)}
  for(const p of YP)yMark(p.x,p.y,yR[p.k],p.t/p.D,p.k==='doc'?'150,210,40':p.k==='to'?'200,170,255':'255,90,40');
  for(const l of YL){const a=Math.min(1,(l.D-l.t)*4),s=Math.floor(l.t*14);yZig(l.x0,l.y0-4,l.x1,l.y1-4,a*(.75+.25*Math.sin(l.t*40)),2.4,s)}
  for(const b of BOARS){if(!b.yt||b.st==='dead')continue;const k=b.tt0?1-b.tt/b.tt0:0;
   if(b.st==='dcry')yMark(b.x,b.y,215,k,'255,210,90');else if(b.st==='lshell')yMark(b.x,b.y,140,Math.max(0,k*1.5-.5),'120,210,255');
   else if(b.st==='lbre'||b.st==='lcone'){const A=Math.atan2(b.cy,b.cx);ctx.save();ctx.translate(b.x,b.y-4);ctx.scale(1,.8);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,LCR,A-.55,A+.55);ctx.closePath();ctx.fillStyle='rgba(110,200,255,.18)';ctx.fill();ctx.strokeStyle='rgba(150,225,255,.8)';ctx.lineWidth=2;ctx.stroke();if(b.st==='lbre'){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,LCR*k,A-.55,A+.55);ctx.closePath();ctx.fill()}ctx.restore()}
   else if(b.st==='bend'){const v=b.tri;ctx.save();ctx.beginPath();ctx.moveTo(v[0][0],v[0][1]);ctx.lineTo(v[1][0],v[1][1]);ctx.lineTo(v[2][0],v[2][1]);ctx.closePath();ctx.fillStyle='rgba(170,90,255,'+(.12+.38*k)+')';ctx.fill();ctx.restore()}
   else if(b.st==='dtele'){const T=[b.x+b.cx*b.len,b.y+b.cy*b.len];yMark(T[0],T[1],64,k)}
   if(/^(xtele|xpop|qtele|ctele|ntele|ltele|bdtele|btele|ktele)$/.test(b.st)){const L=b.len||150,W=b.st==='qtele'||b.st==='ltele'?46:b.st==='ktele'?26:54;ctx.save();ctx.translate(b.x,b.y-6);ctx.rotate(Math.atan2(b.cy,b.cx));ctx.fillStyle='rgba(255,60,40,.14)';ctx.fillRect(0,-W/2,L,W);ctx.fillStyle='rgba(255,70,40,'+(.2+.2*k)+')';ctx.fillRect(0,-W/2,L*k,W);ctx.strokeStyle='rgba(255,90,60,.7)';ctx.lineWidth=2;ctx.strokeRect(0,-W/2,L,W);ctx.restore()}
   else if(b.st==='cmez'){ctx.save();ctx.strokeStyle='rgba(190,120,255,'+(.4+.4*k)+')';ctx.fillStyle='rgba(170,90,255,'+(.06+.12*k)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(b.x,b.y,250,155,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(b.x,b.y,250*k,155*k,0,0,7);ctx.stroke();ctx.restore()}}}
 _g()}}
{const _d=drawKP;drawKP=function(){_d();if(yON())for(const p of YP){const q=p.t/p.D,x=p.sx+(p.x-p.sx)*q,y=p.sy+(p.y-p.sy)*q-Math.sin(q*Math.PI)*p.H;
  if(p.k==='to')yWeb(x,y,34+66*q,1,p.t*5,1);
  else if(p.k==='da')kfx('o1',2,Math.floor(p.t*12)%3,x,y,64,1,p.t*7);
  else if(p.k==='lua'){const vx=p.x-p.sx,vy=p.y-p.sy-Math.cos(q*Math.PI)*p.H*Math.PI;kfx('f1',2,Math.floor(p.t*14)%2,x,y,78,1,Math.atan2(vy,vx))}
  else{ctx.fillStyle='#5f9a1e';for(let i=3;i>=0;i--){const u=Math.max(0,q-i*.05),X=p.sx+(p.x-p.sx)*u,Y=p.sy+(p.y-p.sy)*u-Math.sin(u*Math.PI)*p.H;ctx.fillStyle=i?'#8ec22c':'#c8f04a';ctx.beginPath();ctx.arc(X,Y,8.5-i*1.6,0,7);ctx.fill()}}}
 if(yON())for(const b of BOARS){if(!b.yt||b.st==='dead')continue;
  if(b.st==='ltong'){const m=lMouth(b),L=b.tl||0;ctx.save();ctx.lineCap='round';ctx.strokeStyle='#5a1a2c';ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(m[0],m[1]);ctx.lineTo(b.tx,b.ty);ctx.stroke();ctx.strokeStyle='#e0607c';ctx.lineWidth=9;ctx.stroke();ctx.fillStyle='#5a1a2c';ctx.beginPath();ctx.arc(b.tx,b.ty,12,0,7);ctx.fill();ctx.fillStyle='#f08aa0';ctx.beginPath();ctx.arc(b.tx,b.ty,9,0,7);ctx.fill();ctx.restore()}
  else if(b.st==='npull'&&P.webT>0){ctx.save();ctx.strokeStyle='rgba(235,225,255,.9)';ctx.lineWidth=2;for(const o of [-9,0,9]){ctx.beginPath();ctx.moveTo(b.x+(b.face||1)*34,b.y-44);ctx.quadraticCurveTo((b.x+P.x)/2,(b.y+P.y)/2-40+o,P.x,P.y-46+o*2);ctx.stroke()}ctx.restore()}}
 if(P.webT>0&&P.ko<=0)yWeb(P.x,P.y-52,118,.8,0,1);
 if(P.mezT>0&&P.ko<=0){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const z=P.t*4+i*.9;ctx.fillStyle='rgba(190,110,255,'+(.75-i*.07)+')';ctx.beginPath();ctx.arc(P.x+Math.cos(z)*28,P.y-128+Math.sin(z)*9,5-i*.45,0,7);ctx.fill()}ctx.restore()}}}
// ===== bộ não =====
const yAg=(b,d,r)=>!stealthOn()&&!(P.safe>0)&&P.ko<=0&&!BUFF['an-tuc']&&d<r;
const ySay=(b,s,c='#ff6a6a')=>floats.push({x:b.x,y:b.y-b.h-YT[b.yt].S*.66*b.sc-16,t:.8,s,c});
const yLock=(b,dx,dy)=>{const n=Math.hypot(dx,dy)||1;b.cx=dx/n;b.cy=dy/n;b.dir=boarDir(dx,dy);if(Math.abs(dx)>6)b.face=dx<0?-1:1};
const ySet=(b,s,t,o)=>{b.st=s;b.tt=b.tt0=t;b.hitD=0;if(o)Object.assign(b,o)};
const yLate=b=>Math.max(.6,1-.035*(b.lv-1));   // tầng cao báo trước ngắn hơn
function ytTick(dt){
 const b=B,q=YT[b.yt];boarStatus(dt);if(B!==b)B=b;b.t+=dt;if(b.fl>0)b.fl-=dt;if(b.fin>0)b.fin-=dt;for(const k of ['cd','skCd','hopCd','mzCd'])if(b[k]>0)b[k]-=dt;
 const sm=b.slow>0?(b.slowK||.6):1,step=(dx,dy)=>{const ox=b.x,oy=b.y;b.x+=dx*sm;b.y+=dy*sm;resolve(b,ox,oy,1)};
 if(b.kb>0){b.kb-=dt;const s=b.kbv*Math.max(0,b.kb/b.kb0);step(b.kx*s*dt,b.ky*s*dt)}
 if(b.st==='dead'){b.ft+=dt;b.hid=0;if(b.h>0){b.h=Math.max(0,b.h-190*dt);if(!b.h)dust(b.x,b.y-2,6,0,0,60,1)}if(b.yt==='nhen'&&!b.spn&&b.ft>.35){b.spn=1;yBrood(b)}return}
 if(b.fake&&(b.life-=dt)<=0){yPop(b);return}
 if(b.stun>0){b.stun-=dt;if(b.stun>.25&&/^(xtele|xpop|xspit|vthrow|vslap|qtele|qspit|ctele|cill|cmez|ntele|nweb|ltele|lbre|lcone|dcry|dtele|broar|bdtele|btele|ktele)$/.test(b.st)){b.st='chase';b.cd=Math.max(b.cd||0,.6);b.jz=0}if(YFLY[b.yt]&&b.h>18)b.h=Math.max(18,b.h-160*dt);return}
 const dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy*1.2),mv=(vx,vy,sp)=>{const n=Math.hypot(vx,vy)||1;step(vx/n*sp*dt,vy/n*sp*dt)},look=()=>{b.dir=boarDir(dx,dy);if(Math.abs(dx)>8)b.face=dx<0?-1:1};
 if(b.yt==='qua'&&b.st!=='qdive'&&b.h<62)b.h=Math.min(62,b.h+90*dt);if(b.yt==='dieu'&&!/^(ddive|dstuck|dtired)$/.test(b.st)&&b.h<84)b.h=Math.min(84,b.h+110*dt);
 if(b.st==='idle'||b.st==='move'){
  if(yAg(b,d,q.rg)){b.st='chase';ySay(b,'!');for(const o of b.g.m)if(o!==b&&o.st!=='dead'&&(o.st==='idle'||o.st==='move'))o.st='chase';return}
  b.tm-=dt;if(b.st==='move'){mv(b.wx,b.wy,q.sp*.4);b.dir=boarDir(b.wx,b.wy);b.face=b.wx<0?-1:1}
  if(b.tm<=0){if(b.st==='move'){b.st='idle';b.tm=1+Math.random()*2}else if(b.yt==='xa'&&!b.fake){b.st='hide';b.hid=1}else{b.st='move';b.tm=1+Math.random()*1.2;const far=Math.hypot(b.hx-b.x,b.hy-b.y)>170,a=far?Math.atan2(b.hy-b.y,b.hx-b.x):Math.random()*6.28;b.wx=Math.cos(a);b.wy=Math.sin(a)}}return}
 if(b.st==='chase'&&(P.ko>0||stealthOn()||d>620)){b.st='idle';b.tm=1.2;b.jz=0;return}
 if(b.tt>0)b.tt-=dt;
 YAI[b.yt](b,dt,dx,dy,d,mv,step,look,q)}
function yHit(b,r,m,sx,sy,o){if(b.hitD||Math.hypot(P.x-b.x,(P.y-b.y)*1.2)>r)return 0;b.hitD=1;const h=P.hp;mHurt(b,b.atk*m*(b.fake?.3:1),sx===undefined?b.x:sx,sy===undefined?b.y:sy,o&&o.stun);return P.hp<h}
function yBrood(b){ySay(b,'Nhện con!','#e0d0ff');kpBurst('khoi',b.x,b.y-20,8,200,{r:40});for(let i=0;i<3;i++){const a=i*2.09+Math.random(),o=Object.assign(newBoar(b.x+Math.cos(a)*34,b.y+Math.sin(a)*24),{yt:'con',g:b.g,hx:b.hx,hy:b.hy,face:1,h:0,st:'chase',cd:.5+i*.35});if(!walkOK(o.x,o.y,1)){o.x=b.x;o.y=b.y}setBoarLv(o,b.lv);b.g.m.push(o);BOARS.push(o)}}
const LCR=205,lMouth=b=>[b.x+(b.cx||0)*30*b.sc,b.y-40*b.sc+(b.cy||0)*12];
const yLead=(b,k)=>{b.tx=P.x+(P.moving?V[P.dir][0]*60*k:0);b.ty=P.y+(P.moving?V[P.dir][1]*46*k:0)};
const plPull=(x,y,s)=>{if(dashInv()||plKin(B))return;const dx=x-P.x,dy=y-P.y,n=Math.hypot(dx,dy)||1,ox=P.x,oy=P.y,m=Math.min(n,s);P.x+=dx/n*m;P.y+=dy/n*m;resolve(P,ox,oy,0)};
const YAI={
 nhen(b,dt,dx,dy,d,mv,step,look){switch(b.st){
  case 'nweb':look();if(b.tt>.25)yLead(b,1);if(b.tt<=0){yThrow('to',b,b.tx,b.ty,.5,60,0);b.st='chase';b.skCd=5+Math.random()*2;b.cd=.5;SFX.play('swing',.6)}break;
  case 'npull':look();if(P.webT>0&&d>78)plPull(b.x,b.y,250*dt);if(b.tt<=0||d<=78||!(P.webT>0)){yLock(b,dx,dy);if(d<140){ySet(b,'ntele',.42,{len:120})}else b.st='chase'}break;
  case 'ntele':if(b.tt>.14)yLock(b,dx,dy);if(b.tt<=0)ySet(b,'nbite',.42);break;
  case 'nbite':{const k=1-b.tt/b.tt0;if(k<.5)step(b.cx*330*dt,b.cy*330*dt);if(k>.12&&k<.75&&yHit(b,72,1.25)){plDot('doc',4,b.atk*.12);b.hp=Math.min(b.max,b.hp+b.max*(b.tc?.012:.06));ySay(b,'Hút máu','#ff8aa8')}if(b.tt<=0){b.st='chase';b.cd=1.4+Math.random()*.5}break}
  default:look();if(d<108&&b.cd<=0){yLock(b,dx,dy);ySet(b,'ntele',.52*yLate(b),{len:120})}else if(d>125&&d<370&&!(b.skCd>0)&&b.cd<=0){ySet(b,'nweb',.85*yLate(b));ySay(b,'Giăng lưới!','#e0d0ff')}
   else if(!(b.skCd>0)&&d<215&&b.cd>0)mv(-dx,-dy,130);   // cắn xong lùi ra để giăng lưới tiếp
   else if(b.skCd>1.4&&d<190&&d>112&&!(P.webT>0))mv(-dy*(b.sd=b.sd||(Math.random()<.5?-1:1)),dx*b.sd,84);else if(d>84)mv(dx,dy,112)}},
 con(b,dt,dx,dy,d,mv,step,look){if(b.st==='kbite'){const k=1-b.tt/b.tt0;b.jz=Math.sin(Math.min(1,k)*Math.PI)*22;step(b.cx*290*dt,b.cy*290*dt);if(k>.3)yHit(b,44,1);if(b.tt<=0){b.jz=0;b.st='chase';b.cd=1.1+Math.random()*.6}return}
  if(b.st==='ktele'){if(b.tt<=0)ySet(b,'kbite',.3);return}
  look();if(d<86&&b.cd<=0){yLock(b,dx,dy);ySet(b,'ktele',.36,{len:90})}else if(d>50){const n=Math.hypot(dx,dy)||1,s=Math.sin(b.t*6+b.hp)*.6;mv(dx/n-dy/n*s,dy/n+dx/n*s,172)}},
 coc(b,dt,dx,dy,d,mv,step,look){
  if(b.st==='chase'&&(b.shN||0)<1&&b.hp<b.max*.45){b.shN=1;ySet(b,'lshell',3);ySay(b,'Băng Giáp!','#a8e8ff');kpBurst('bang',b.x,b.y-30,12,200,{r:40});SFX.play('shatter');return}
  switch(b.st){
  case 'ltele':if(b.tt>.16){yLock(b,dx,dy)}if(b.tt<=0){const m=lMouth(b);ySet(b,'ltong',.5,{tx:m[0],ty:m[1],got:0});SFX.play('swing')}break;
  case 'ltong':{const k=1-b.tt/b.tt0,m=lMouth(b),L=b.len*(k<.4?k/.4:Math.max(0,1-(k-.4)/.6));if(b.got){plPull(b.x+b.cx*62,b.y+b.cy*46,720*dt);b.tx=P.x;b.ty=P.y-48}else{b.tx=m[0]+b.cx*L;b.ty=m[1]+b.cy*L;
    const px=P.x-b.x,py=P.y-b.y,al=px*b.cx+py*b.cy,of=Math.abs(-px*b.cy+py*b.cx);if(!b.hitD&&k<.55&&P.ko<=0&&!dashInv()&&al>10&&al<L+26&&of<30){b.hitD=1;const h=P.hp;mHurt(b,b.atk*.5,b.x,b.y);if(P.hp<h){b.got=1;floats.push({x:P.x,y:P.y-160,t:.9,s:'Bị cuốn!',c:'#ff9ab0'})}}}
   if(b.tt<=0){if(b.got){yLock(b,dx,dy);ySet(b,'lbre',.62)}else{b.st='chase';b.cd=.9}b.skCd=3.6+Math.random()*1.4;b.got=0}break}
  case 'lbre':if(b.tt>.3)yLock(b,dx,dy);if(b.tt<=0){ySet(b,'lcone',1,{ck:0});SFX.play('absorb')}break;
  case 'lcone':{b.ck-=dt;const A=Math.atan2(b.cy,b.cx),m=lMouth(b);for(let i=0;i<4;i++)if(Math.random()<dt*38)kpBurst(i<3?'bang':'khoi',m[0]+Math.cos(A+(Math.random()-.5))*(30+Math.random()*140),m[1]+30+Math.sin(A+(Math.random()-.5))*(20+Math.random()*110),1,120,{r:14});
   if(b.ck<=0){b.ck=.3;const px=P.x-b.x,py=(P.y-b.y)*1.25,q=Math.hypot(px,py);let da=Math.atan2(py,px)-A;da=Math.atan2(Math.sin(da),Math.cos(da));if(q<LCR&&Math.abs(da)<(q<60?1.1:.58)&&P.ko<=0&&!dashInv()){mHurt(b,b.atk*.42,b.x,b.y);if(!plKin(b))P.slT=Math.max(P.slT||0,1.4)}}
   if(b.tt<=0){b.st='chase';b.cd=1.3+Math.random()*.5}break}
  case 'lshell':b.hp=Math.min(b.max,b.hp+b.max*(b.tc?.01:.05)*dt);if(b.tt<=0){kpBurst('bang',b.x,b.y-24,18,340,{r:60});kpWave(b.x,b.y-4,140,'#8fdcff',{lw:10});SFX.play('shatter');if(P.ko<=0&&inOv(P.x,P.y,b.x,b.y,140,.62)){mHurt(b,b.atk*1.1,b.x,b.y);if(!plKin(b))P.slT=2}b.st='chase';b.cd=.8}break;
  default:look();if(d>95&&d<270&&!(b.skCd>0)&&b.cd<=0){yLock(b,dx,dy);ySet(b,'ltele',.66*yLate(b),{len:285});return}
   if(d<150&&b.cd<=0){yLock(b,dx,dy);ySet(b,'lbre',.8*yLate(b));return}
   if(d>88){const f=Math.floor(b.t*9)%4;mv(dx,dy,f===1||f===2?150:24)}}},
 dieu(b,dt,dx,dy,d,mv,step,look){switch(b.st){
  case 'dcry':look();if(b.tt<=0){kpWave(b.x,b.y-4,215,'#ffd86a',{lw:12});kpWave(b.x,b.y-b.h-30,120,'#fff0c0',{lw:6});shake(3,.25);SFX.play('hurt');b.crCd=9+Math.random()*3;if(P.ko<=0&&inOv(P.x,P.y,b.x,b.y,215,.62)){const h=P.hp;mHurt(b,b.atk*.35,b.x,b.y,.85);if(P.hp<h){yLock(b,dx,dy);ySet(b,'dtele',.62,{len:d+6});return}}b.st='chase';b.cd=.8}break;
  case 'dtele':if(b.tt>.24){yLock(b,dx,dy);b.len=Math.min(420,d+6)}if(b.tt<=0){ySet(b,'ddive',Math.max(.24,b.len/900));SFX.play('swing',.7)}break;
  case 'ddive':{const k=1-b.tt/b.tt0;b.h=84*(1-Math.min(1,k*1.1));step(b.cx*b.len/b.tt0*dt,b.cy*b.len/b.tt0*dt);if(b.tt<=0){b.h=0;const hit=P.ko<=0&&inOv(P.x,P.y,b.x,b.y,64,.7),h=P.hp;if(hit)mHurt(b,b.atk*1.5,b.x,b.y-1,.3);kpBurst('da',b.x,b.y-6,12,280,{r:34});kpWave(b.x,b.y-3,80,'#ffd86a',{lw:7});shake(4,.2);SFX.play('hitH');ySet(b,'dstuck',P.hp<h?1.1:2);ySay(b,'Kẹt vuốt!','#ffe08a')}break}
  case 'dstuck':if(b.tt<=0)ySet(b,'dtired',.45);break;
  case 'dtired':if(b.tt<=0){b.st='chase';b.cd=1.6+Math.random()*.7}break;
  default:{const s=b.sd=b.sd||(Math.random()<.5?-1:1),n=Math.hypot(dx,dy)||1,o=d>235?.9:d<165?-.9:0;look();if(b.h<70){mv(-dx,-dy,90);return}
   if(!(b.crCd>0)&&d<200&&b.cd<=0){ySet(b,'dcry',.95*yLate(b));ySay(b,'Thét!','#ffe08a');return}
   if(d<330&&b.cd<=0){yLock(b,dx,dy);ySet(b,'dtele',.72*yLate(b),{len:d+6});return}
   mv(-dy/n*s+dx/n*o,dx/n*s+dy/n*o,190)}}},
 bao(b,dt,dx,dy,d,mv,step,look){switch(b.st){
  case 'broar':look();if(b.tt<=0){const a0=Math.atan2(b.y-P.y,b.x-P.x),R=165;b.pt=[1,2,3].map(i=>[P.x+Math.cos(a0+i*2.094)*R,P.y+Math.sin(a0+i*2.094)*R*.8]);b.tri=[[b.x,b.y]];b.bn=0;yBolt(b)}break;
  case 'bdtele':if(b.tt<=0){ySet(b,'bdash',Math.max(.14,b.len/1050));SFX.play('swing',.7)}break;
  case 'bdash':{const s=b.len/b.tt0*dt;step(b.cx*s,b.cy*s);const l=b.ln;if(l){l.x1=b.x;l.y1=b.y;l.t=0}yHit(b,46,.6);if(b.tt<=0){b.bn++;if(b.bn<3){b.tri.push([b.x,b.y]);yBolt(b)}else{const v=b.tri[0];if(l){l.x1=v[0];l.y1=v[1]}ySet(b,'bend',.62);ySay(b,'Lôi Trận!','#d0a0ff')}}break}
  case 'bend':if(b.tt<=0){const v=b.tri,cx=(v[0][0]+v[1][0]+v[2][0])/3,cy=(v[0][1]+v[1][1]+v[2][1])/3;if(P.ko<=0&&yIn(P.x,P.y,v))mHurt(b,b.atk*1.6,cx,cy,.6);for(const l of YL)if(l.b===b)l.t=l.D-.15;for(let i=0;i<3;i++)YL.push({b,x0:cx,y0:cy,x1:v[i][0],y1:v[i][1],t:0,D:.3,tk:9});kpBoom&&kpBurst('dien',cx,cy-14,18,340,{r:80});kpWave(cx,cy-4,150,'#b478ff',{lw:12});shake(5,.25);SFX.play('hitH');b.st='chase';b.cd=1.1;b.skCd=7+Math.random()*2.5;b.tri=null}break;
  case 'btele':if(b.tt>.14)yLock(b,dx,dy);if(b.tt<=0){ySet(b,'bclaw',.34);SFX.play('snort')}break;
  case 'bclaw':{const k=1-b.tt/b.tt0;if(k<.7)step(b.cx*470*dt,b.cy*470*dt);if(k>.15)yHit(b,60,1.1);if(b.tt<=0){b.st='chase';b.cd=1.5+Math.random()*.6}break}
  default:{look();if(!(b.skCd>0)&&d<300&&d>70&&b.cd<=0){ySet(b,'broar',.8*yLate(b));ySay(b,'Lôi Giác!','#d0a0ff');return}
   if(d<150&&b.cd<=0){yLock(b,dx,dy);ySet(b,'btele',.5*yLate(b),{len:150});return}
   const n=Math.hypot(dx,dy)||1,s=b.sd=b.sd||(Math.random()<.5?-1:1),o=d>190?1.1:d<110?-.8:.15;mv(-dy/n*s+dx/n*o,dx/n*s+dy/n*o,d>260?188:140)}}},
 xa(b,dt,dx,dy,d,mv,step,look){switch(b.st){
  case 'hide':if(!b.tc)b.hp=Math.min(b.max,b.hp+b.max*.02*dt);if(yAg(b,d,135)){b.face=dx<0?-1:1;yLock(b,dx,dy);ySet(b,'xpop',.46*yLate(b),{len:185});grass(b.x,b.y,8,0,90);SFX.play('step')}break;
  case 'xpop':if(b.tt>.14)yLock(b,dx,dy);if(Math.random()<dt*30)grass(b.x+(Math.random()-.5)*50,b.y,1,0,60);if(b.tt<=0){b.hid=0;ySet(b,'xbite',.42,{am:1});SFX.play('snort')}break;
  case 'xtele':if(b.tt>.14)yLock(b,dx,dy);if(b.tt<=0)ySet(b,'xbite',.42,{am:0});break;
  case 'xbite':{const k=1-b.tt/b.tt0;if(k<.6)step(b.cx*(b.am?640:520)*(1-k)*dt,b.cy*(b.am?640:520)*(1-k)*dt);if(k>.08&&k<.7&&yHit(b,60,b.am?1.35:1))plDot('doc',5,b.atk*.13);if(b.tt<=0){b.st='chase';b.cd=1.3+Math.random()*.5}break}
  case 'xspit':if(b.tt>.2){look();b.tx=P.x+(P.moving?V[P.dir][0]*46:0);b.ty=P.y+(P.moving?V[P.dir][1]*36:0)}if(b.tt<=0){yThrow('doc',b,b.tx,b.ty,.55,70,b.atk*.7);b.st='chase';b.skCd=4+Math.random()*2;b.cd=.5;SFX.play('swing',.6)}break;
  default:look();if(d<118&&b.cd<=0){yLock(b,dx,dy);ySet(b,'xtele',.5*yLate(b),{len:150})}else if(d>135&&d<340&&b.skCd<=0&&b.cd<=0){ySet(b,'xspit',.7*yLate(b));ySay(b,'Độc!','#b8e83a')}
   else if(d>74){const n=Math.hypot(dx,dy)||1,s=Math.sin(b.t*5)*.55;mv(dx/n-dy/n*s,dy/n+dx/n*s,118)}}},
 vuon(b,dt,dx,dy,d,mv,step,look){switch(b.st){
  case 'vthrow':look();if(b.tt>.22){b.tx=P.x+(P.moving?V[P.dir][0]*70:0);b.ty=P.y+(P.moving?V[P.dir][1]*54:0)}if(b.tt<=0){yThrow('da',b,b.tx,b.ty,.62,96,b.atk*1.3);ySet(b,'vend',.38);b.skCd=2+Math.random()*1.2;SFX.play('swing')}break;
  case 'vend':case 'vtaunt':if(b.tt<=0)b.st='chase';break;
  case 'vhop':{const k=1-b.tt/b.tt0;b.jz=Math.sin(Math.min(1,k)*Math.PI)*58;step(b.cx*430*dt,b.cy*430*dt);if(b.tt<=0){b.jz=0;dust(b.x,b.y-2,8,0,0,70,1.1);b.hopCd=2.8+Math.random();b.skCd=Math.min(b.skCd||0,.35);if(Math.random()<.35){ySet(b,'vtaunt',.95);ySay(b,'Hừ!','#ffd27a')}else b.st='chase'}break}
  case 'vslap':if(b.tt>.12)yLock(b,dx,dy);if(b.tt<=0){yHit(b,88,1.1);dust(b.x+b.cx*50,b.y+b.cy*30,6,0,0,60,1);SFX.play('hit');ySet(b,'vend',.4);b.cd=1.4}break;
  default:look();
   if(d<140&&!(b.hopCd>0)){const a0=Math.atan2(-dy,-dx);let ok=null;for(const o of [0,.6,-.6,1.2,-1.2]){const c=Math.cos(a0+o),s=Math.sin(a0+o);if([60,120,180].every(r=>walkOK(b.x+c*r,b.y+s*r*.9,1))){ok=[c,s];break}}   // tìm đường nhảy lùi; bị dồn góc thì phải đánh gần
    if(ok){b.cx=ok[0];b.cy=ok[1];ySet(b,'vhop',.44);return}b.hopCd=1.2}
   if(d<98&&b.cd<=0){yLock(b,dx,dy);ySet(b,'vslap',.46*yLate(b));return}
   if(d<450&&d>100&&!(b.skCd>0)){ySet(b,'vthrow',.85*yLate(b));return}
   if(d>330)mv(dx,dy,112);else if(d<215)mv(-dx,-dy,82);else mv(-dy*(b.sd=b.sd||(Math.random()<.5?-1:1)),dx*b.sd,58)}},
 qua(b,dt,dx,dy,d,mv,step,look){const g=b.g;switch(b.st){
  case 'qtele':if(b.tt>.16){yLock(b,dx,dy);b.len=Math.min(420,d+170)}if(b.tt<=0){ySet(b,'qdive',b.len/640,{});SFX.play('swing',.7)}break;
  case 'qdive':{const k=1-b.tt/b.tt0;b.h=k<.35?62-48*k/.35:k>.75?14+48*(k-.75)/.25:14;step(b.cx*640*dt,b.cy*640*dt);if(Math.random()<dt*40)kpBurst('tan',b.x,b.y-b.h-20,1,60,{r:16});if(yHit(b,50,1))plDot('lua',2,b.atk*.16);if(b.tt<=0){b.st='chase';b.cd=1.6}break}
  case 'qspit':look();if(b.tt<=0){yThrow('lua',b,P.x+(P.moving?V[P.dir][0]*40:0),P.y+(P.moving?V[P.dir][1]*30:0),.5,34,b.atk*.8);b.st='chase';b.cd=1.8;SFX.play('swing',.6)}break;
  default:{const i=g.m.indexOf(b),a=i/g.m.length*6.283+g.rot,R=178,tx=P.x+Math.cos(a)*R,ty=P.y+Math.sin(a)*R*.68,ex=tx-b.x,ey=ty-b.y,e=Math.hypot(ex,ey);if(e>8){mv(ex,ey,Math.min(235,60+e*2.4));if(e>70)b.dir=boarDir(ex,ey),b.face=ex<0?-1:1;else look()}else look()}}},
 cao(b,dt,dx,dy,d,mv,step,look){const g=b.g;switch(b.st){
  case 'cill':look();if(b.tt<=0){yClone(b);b.st='chase';b.cd=.7}break;
  case 'cmez':look();if(b.tt<=0){b.st='chase';b.cd=.9;b.mzCd=9+Math.random()*3;if(P.ko<=0&&!dashInv()&&!plKin(b)&&inOv(P.x,P.y,b.x,b.y,250,.62)){P.mezT=1.5;floats.push({x:P.x,y:P.y-168,t:1.3,s:'Mê hoặc! Đi ngược hướng',c:'#d0a0ff',big:1});SFX.play('hurt')}else if(P.ko<=0)floats.push({x:P.x,y:P.y-160,t:.8,s:'Thoát mê hoặc',c:'#bfeee0'});kpWave(b.x,b.y-4,250,'#b478ff',{lw:12})}break;
  case 'ctele':if(b.tt>.18){yLock(b,dx,dy);b.len=Math.min(300,d+40)}if(b.tt<=0){ySet(b,'cpounce',.36,{sx:b.x,sy:b.y});SFX.play('snort')}break;
  case 'cpounce':{const k=1-b.tt/b.tt0;b.jz=Math.sin(Math.min(1,k)*Math.PI)*42;step(b.cx*b.len/.36*dt,b.cy*b.len/.36*dt);if(k>.35)yHit(b,60,1.2);if(b.tt<=0){b.jz=0;dust(b.x,b.y-2,5,0,0,50,1);b.st='chase';b.cd=1.9+Math.random()*.8}break}
  default:look();
   if(!b.fake&&!g.fk&&g.ill<=0&&d<420){ySet(b,'cill',.95*yLate(b));ySay(b,'Ảo Ảnh!','#d0a0ff');return}
   if(!b.fake&&!(b.mzCd>0)&&d<225&&b.cd<=0){ySet(b,'cmez',1.15*yLate(b));ySay(b,'Mê Hoặc!','#d0a0ff');return}
   if(d<250&&d>60&&b.cd<=0){yLock(b,dx,dy);ySet(b,'ctele',.55*yLate(b),{len:200});return}
   if(d>265)mv(dx,dy,158);else{const n=Math.hypot(dx,dy)||1,s=b.sd=b.sd||(Math.random()<.5?-1:1),o=d<170?-.7:.25;mv(-dy/n*s+dx/n*o,dx/n*s+dy/n*o,128)}}}};
// Lôi Giác Báo: báo trước một đoạn rồi lao, để lại đường sét
function yBolt(b){const p=b.pt[b.bn],dx=p[0]-b.x,dy=p[1]-b.y;yLock(b,dx,dy);ySet(b,'bdtele',(b.bn?.3:.36)*yLate(b),{len:Math.max(40,Math.hypot(dx,dy))});b.ln={b,x0:b.x,y0:b.y,x1:b.x,y1:b.y,t:0,D:2.6,tk:.3};YL.push(b.ln)}
function yIn(x,y,v){let s=0;for(let i=0;i<3;i++){const a=v[i],c=v[(i+1)%3],k=(c[0]-a[0])*(y-a[1])-(c[1]-a[1])*(x-a[0]);s+=k>0?1:-1}return Math.abs(s)===3}
function yLines(dt){for(let i=YL.length-1;i>=0;i--){const l=YL[i];l.t+=dt;l.tk-=dt;if(l.t>=l.D||(l.b.st==='dead'&&l.t>.2)){YL.splice(i,1);continue}
 if(l.tk<=0&&P.ko<=0&&!dashInv()){const vx=l.x1-l.x0,vy=l.y1-l.y0,L=vx*vx+vy*vy;if(L<900)continue;const k=Math.max(0,Math.min(1,((P.x-l.x0)*vx+(P.y-l.y0)*vy)/L));if(Math.hypot(P.x-l.x0-vx*k,P.y-l.y0-vy*k)<20){for(const o of YL)o.tk=.8;mHurt(l.b,l.b.atk*.4,l.x0+vx*k,l.y0+vy*k)}}}}
// ===== ảo ảnh của Huyễn Hồ: con thật có bóng dưới chân, ảo ảnh thì không =====
function yClone(b){const g=b.g,a0=Math.random()*6.28,L=[b];g.fk=[];g.ill=15;
 for(let i=0;i<3;i++){const o=Object.assign(newBoar(b.x,b.y),{yt:'cao',g,hx:b.hx,hy:b.hy,fake:1,life:9+Math.random(),face:b.face,h:0,st:'chase',cd:.8+Math.random()*1.2});setBoarLv(o,b.lv);o.hp=Math.max(1,b.hp);o.max=b.max;o.sc=b.sc;o.tcf=b.tc;L.push(o);g.fk.push(o);BOARS.push(o)}
 L.sort(()=>Math.random()-.5).forEach((o,i)=>{const a=a0+i*Math.PI/2;for(const r of [190,150,110]){const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r*.72;if(walkOK(x,y,1)){o.x=x;o.y=y;break}}kpBurst('khoi',o.x,o.y-34,8,190,{r:46});kpBurst('sao',o.x,o.y-34,5,190,{r:40})});if(TGT.b===b){TGT.lock=0;TGT.t=.3}SFX.play('absorb')}
function yPop(o){if(o.st==='dead')return;o.st='dead';o.ft=99;o.gone=1;kpBurst('khoi',o.x,o.y-34,10,200,{r:44});kpBurst('sao',o.x,o.y-34,8,220,{r:30});if(TGT.b===o){TGT.b=null;TGT.t=0;TGT.lock=0}}
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B;if(b&&b.fake){if(b.st!=='dead'){floats.push({x:b.x,y:b.y-100,t:.9,s:'Ảo ảnh!',c:'#d0a0ff'});SFX.play('shatter');yPop(b)}return}
 if(b&&b.hid&&b.st!=='dead'){b.hid=0;b.st='chase';b.stun=.8;floats.push({x:b.x,y:b.y-110,t:1,s:'Lộ mặt!',c:'#ffd27a'})}
 if(b&&b.st==='lshell')d=Math.max(1,Math.round(d*.3));else if(b&&b.st==='dstuck')d=Math.round(d*1.35);_h(d,o)}}   // băng giáp chịu đòn, kẹt vuốt thì đau hơn
{const _u=updateBoar,T=typeof pxDecoy==='function'?pxDecoy(ytTick):ytTick;updateBoar=function(dt){if(B.yt)T(dt);else _u(dt)}}
// Hộ thân sau khi tỉnh lại: 5 giây không bị đánh, ra tay là hết
function safeTick(dt){if(!(P.safe>0))return;P.safe-=dt;P.dots=null;P.mezT=P.webT=0;if(P.atk>0||P.ks||P.skill>0)P.safe=0}
{const _d=drawRootFront;drawRootFront=function(){_d();if(!(P.safe>0))return;ctx.save();ctx.strokeStyle='rgba(150,240,220,'+(.35+.3*Math.sin(t0*8))*Math.min(1,P.safe)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(P.x,P.y-52,40,66,0,0,7);ctx.stroke();ctx.restore()}}
// Yêu thú mạnh không theo ra vùng yếu: vượt ranh giới vùng của mình thì bỏ đuổi, quay vào sâu và hồi máu
{const _u=updateBoar;updateBoar=function(dt){const b=B;
 if(b.tc)b.back=0;if(scene==='wild'&&!b.tc&&!b.boss&&!b.guard&&!b.fake&&b.yt!=='con'&&b.lv&&b.st!=='dead'){const sl=b.wolf?1:0;{const c=wCap(b.x,b.y);if(c<8&&b.lv-sl>c)b.back=3}
  if(b.back>0&&/^(chase|idle|move|hide)$/.test(b.st)&&!(b.stun>0)&&!(b.kb>0)){
   b.back-=dt;b.t+=dt;if(b.fl>0)b.fl-=dt;if(b.fin>0)b.fin-=dt;b.st='move';b.tm=.6;b.hid=0;boarStatus(dt);if(b.st==='dead')return;
   const dx=b.x-47.5*TL,dy=b.y-4.6*TL,a=Math.atan2(dy,dx)+Math.sin(b.t*.7+b.lv)*.7,ox=b.x,oy=b.y,sp=150*dt;b.wx=Math.cos(a);b.wy=Math.sin(a);b.x+=b.wx*sp;b.y+=b.wy*sp;resolve(b,ox,oy,1);b.dir=boarDir(b.wx,b.wy);b.face=b.wx<0?-1:1;b.hp=Math.min(b.max,b.hp+b.max*.12*dt);
   if(Math.hypot(b.x-ox,b.y-oy)<sp*.3){b.stk=(b.stk||0)+dt;if(b.stk>5&&!b.yt&&!b.wolf&&Math.hypot(b.x-P.x,b.y-P.y)>900){b.stk=0;boarSpot(b);setBoarLv(b,rollBoarLv(b.x,b.y))}}else b.stk=0;return}}
 _u(dt)}}
{const _w=updateWolves;updateWolves=function(dt){_w(dt);safeTick(dt);plTick(dt);if(!yON())return;yWorld(dt);yLines(dt);
 for(let i=YG.length-1;i>=0;i--){const g=YG[i];g.rot+=dt*.75;if(g.ill>0)g.ill-=dt;
  if(g.fk){const dead=!g.m.some(b=>b.st!=='dead');for(const o of g.fk){if(dead)yPop(o);if(o.gone){const j=BOARS.indexOf(o);if(j>=0)BOARS.splice(j,1)}}g.fk=g.fk.filter(o=>!o.gone);if(!g.fk.length)g.fk=null}
  if(g.sp==='qua'){const L=g.m.filter(b=>b.st==='chase'&&!(b.stun>0)&&!(b.cd>0));if(g.m.some(b=>b.st==='chase')){g.dt-=dt;if(g.dt<=0&&L.length){g.dt=.75+Math.random()*.5;const b=L[(Math.random()*L.length)|0],d=Math.hypot(P.x-b.x,P.y-b.y);if(d<330){if(Math.random()<.3)ySet(b,'qspit',.55);else{yLock(b,P.x-b.x,P.y-b.y);ySet(b,'qtele',.56*yLate(b),{len:d+170})}}}}
   for(let m=0;m<g.m.length;m++)for(let n=m+1;n<g.m.length;n++){const a=g.m[m],b=g.m[n];if(a.st==='dead'||b.st==='dead'||a.st==='qdive'||b.st==='qdive')continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<54&&d>.1){const k=(54-d)*.5*Math.min(1,dt*7);for(const [q,s] of [[a,-1],[b,1]]){const x=q.x+dx/d*k*s,y=q.y+dy/d*k*s;if(walkOK(x,y,1)){q.x=x;q.y=y}}}}}
  if(g.m.length&&g.m.every(b=>b.st==='dead')){const t=Math.min(...g.m.map(b=>b.ft));if(g.one){if(t>4){for(const b of g.m){const j=BOARS.indexOf(b);if(j>=0)BOARS.splice(j,1)}YG.splice(i,1)}}else if(t>YRESP)yRoll(g)}else if(!g.m.length&&!g.one&&Math.random()<dt*.2)yRoll(g)}}}
// ===== khắc hệ: đúng hệ khắc +20%, cùng hệ −20% =====
const KHAC={kim:['moc'],moc:['tho'],tho:['thuy','loi'],thuy:['hoa'],hoa:['kim','bang'],bang:['moc'],loi:['thuy','am'],quang:['am'],am:['quang']},ytEl=b=>b.yt?YT[b.yt].el:b.rock?'tho':null;
const ytKhac=(e,b)=>{const t=ytEl(b);return !t||!e?1:e===t?.8:(KHAC[e]||[]).includes(t)?1.2:1};
{let last=0;const _k=kHit;kHit=function(b,m,o={}){
 if(b&&o.el&&b.yt){const e=o.elk||(P.ks&&KPD[P.ks.k]&&(kEls(KPD[P.ks.k])||[])[0]);if(e==='hoa'){   // lửa: đốt lưới, phá băng giáp
  for(let i=YZ.length-1;i>=0;i--)if(YZ[i].k==='to'&&Math.hypot(YZ[i].x-b.x,YZ[i].y-b.y)<170){kpBurst('tan',YZ[i].x,YZ[i].y-8,10,220,{r:40});YZ.splice(i,1)}
  if(b.st==='lshell'){b.st='chase';b.stun=1.6;b.cd=1;ySay(b,'Vỡ băng!','#ffb36a');kpBurst('bang',b.x,b.y-24,18,320,{r:44});SFX.play('shatter')}}}
if(b&&o.el&&!b.fake){const e=o.elk||(P.ks&&KPD[P.ks.k]&&kEls(KPD[P.ks.k])[0]),k=ytKhac(e,b);if(k!==1){m*=k;if(b.st!=='dead'&&t0-last>.7){last=t0;floats.push({x:b.x,y:b.y-(b.h||0)-118*(b.sc||1),t:.9,s:k>1?'Khắc hệ!':'Kháng',c:k>1?'#ffe08a':'#9fb4b0'})}}}_k(b,m,o)}}
// ===== rơi đồ: yêu đan, linh thạch và sách công pháp đúng hệ =====
function ytBook(b,k=1){const e=ytEl(b);if(!e||b.fake||b.yt==='con')return;const L=b.lv,boss=!!b.boss,r=Math.random()/k,g=boss?(r<.35?'Thượng':r<.8?'Trung':''):r<.0025*Math.max(0,L-5)?'Thượng':r<.004+.0022*L?'Trung':r<.03+.005*L?'Hạ':'';if(!g)return;
 const A=KPS.filter(it=>it.def.el&&kEls(it.def).includes(e)&&it.grade.includes(g)),N=A.filter(it=>!P.kp.learned[it.id]),S=N.length?N:A;if(!S.length)return;const it=S[(Math.random()*S.length)|0];
 DROPS.push({id:it.id,n:1,x:b.x,y:b.y+6,vx:(Math.random()-.5)*60,vy:20,z:0,vz:320,t:0});floats.push({x:b.x,y:b.y-150,t:1.8,s:'📖 '+it.name,c:'#ffe08a',big:1})}
{const _s=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B;if(!(b&&b.yt)){_s(x,y,L,boss,wolf);if(b&&b.rock)ytBook(b,b.boss?1:.6);return}
 if(b.yt==='con'){if(Math.random()<.12)DROPS.push({id:'to-nhen',n:1,x,y:y+4,vx:0,vy:20,z:0,vz:260,t:0});return}
 const c=b.yt==='qua'?.35:b.yt==='cao'?1.5:1.1,add=(id,n)=>DROPS.push({id,n,x,y:y+4,vx:(Math.random()-.5)*110,vy:Math.random()*30,z:0,vz:240+Math.random()*60,t:0});if(Math.random()<YD_P[Math.min(12,L)]*c)add('yeu-dan-1',1);if(Math.random()<.5*c)add(STONE_ID,1+((Math.random()*(1+L*.6))|0));for(const [id,p] of YLOOT[b.yt]){if(Math.random()<p)add(id,1);if(L>=4&&Math.random()<p*.5)add(id,1)}ytBook(b,b.yt==='qua'?.35:b.yt==='cao'?1.4:1)}}
// ===== vẽ =====
const YTC=document.createElement('canvas');YTC.width=YTC.height=YC;const ytx=YTC.getContext('2d');
function ytTint(im,sx,sy,c){return tintC(im,sx,sy,YC,YC,c)}
function ytFrame(b){   // [hàng, khung]
 const r=b.dir==='down'?0:b.dir==='up'?1:2,k=b.tt0?1-b.tt/b.tt0:0,w=(n,s)=>Math.floor(b.t*s)%n;
 if(b.yt==='con')return [7,3];if(b.st==='dead')return [3,b.ft<.2?0:b.ft<.5||b.h>4?1:b.ft<1.5?2:3];
 switch(b.st){case 'hide':return [7,0];case 'xpop':return [7,k<.45?1:2];case 'xspit':return [6,k<.4?0:1];case 'xtele':return [4+r,k<.45?0:1];case 'xbite':return [4+r,k<.75?2:3];
  case 'vthrow':return [4+r,k<.38?0:1];case 'vend':return [4+r,k<.45?2:3];case 'vslap':return [4+r,k<.6?3:2];case 'vhop':return [7,k<.12?0:k<.88?1:2];case 'vtaunt':return [7,3];
  case 'qtele':return [4+r,w(2,12)];case 'qdive':return [4+r,k<.12?1:k<.8?2:3];case 'qspit':return [7,k<.4?0:k<.86?1:2];
  case 'cill':return [7,Math.min(3,Math.floor(k*4))];case 'cmez':return [7,k<.3?0:1];case 'ctele':return [4+r,0];case 'cpounce':return [4+r,k<.4?1:k<.9?2:3];
  case 'nweb':return [7,k<.5?0:1];case 'npull':return [4+r,1];case 'ntele':return [4+r,k<.45?0:1];case 'nbite':return [4+r,k<.7?2:3];
  case 'ltele':return [4+r,k<.6?0:1];case 'ltong':return [4+r,2];case 'lbre':return [7,k<.55?0:1];case 'lcone':return [7,2];case 'lshell':return [7,3];
  case 'dcry':return [7,k<.55?0:1];case 'dtele':return [4+r,w(2,10)];case 'ddive':return [4+r,2];case 'dstuck':return [7,2];case 'dtired':return [7,3];
  case 'broar':return [7,k<.45?0:1];case 'bdtele':return r===2?[7,2]:[4+r,0];case 'bdash':return r===2?[7,2]:[r,w(4,18)];case 'bend':return [7,3];case 'btele':return [4+r,0];case 'bclaw':return [4+r,k<.35?1:k<.85?2:3]}
 if(YFLY[b.yt])return [r,w(4,b.stun>0?4:b.yt==='dieu'?7:11)];if(b.st==='idle')return b.yt==='xa'?[4+r,0]:b.yt==='vuon'?[r,1]:b.yt==='coc'||b.yt==='nhen'?[r,0]:[4+r,3];if(b.stun>0)return b.yt==='xa'?[4+r,0]:[4+r,3];return [r,w(4,b.st==='move'?6:b.yt==='cao'?12:9)]}
function drawYt(){const b=B,q=YT[b.yt],T2=(b.tc||b.tcf||hmTo(b))&&q.im2,im=T2&&b.st==='nat'&&q.im3&&q.im3.complete&&q.im3.naturalWidth?q.im3:T2||q.im;if(b.gone||!im.complete)return;let al=1,oy=0;if(b.st==='dead'){if(b.ft>3.3)return;if(b.ft>2.3){al=Math.max(0,3.3-b.ft);oy=(b.ft-2.3)*6}}if(b.fin>0)al=Math.min(al,1-b.fin/.6);
 if(!b.hid)boarFxBack();const [row,f]=ytFrame(b),S=q.S,sx=f*YC,sy=row*YC,side=row===2||row===3||row===6||row===7,tele=/^(xpop|xtele|xspit|vthrow|vslap|qtele|qspit|ctele|ntele|nweb|ltele|lbre|dcry|dtele|bdtele|btele|ktele|broar)$/.test(b.st),up=(b.h||0)+(b.jz||0);
 ctx.save();ctx.translate(b.x+(tele?Math.sin(b.t*42)*1.4:b.hid&&Math.sin(b.t*1.7)>.93?Math.sin(b.t*40)*1.6:0),b.y+oy);ctx.globalAlpha=al;
 if(b.lv>=4&&b.st!=='dead'&&!b.hid&&!b.fake&&b.yt!=='qua'&&b.yt!=='con')glow(b.lv<6?'180,120,255':b.lv<8?'255,170,80':'255,80,60',0,-8,46*b.sc,14*b.sc,al*(.4+.15*Math.sin(b.t*3)));
 if(!b.fake&&!b.hid){const z=q.sh*b.sc*(1-Math.min(.45,up/160));ctx.fillStyle='rgba(0,0,0,'+(b.yt==='cao'?.45:.35)+')';ctx.beginPath();ctx.ellipse(0,-2,z,z*.25,0,0,7);ctx.fill()}
 ctx.translate(0,-up+(YFLY[b.yt]&&b.h>30&&b.st!=='dead'?Math.sin(b.t*5)*3:0));ctx.scale(b.sc,b.sc);if(side&&(b.face||1)<0)ctx.scale(-1,1);const by=(b.yt==='xa'&&row===7)||(b.st==='dead'&&b.yt!=='con')?.84+(b.yt==='vuon'?.075:b.yt==='qua'||b.yt==='dieu'?.05:b.yt==='xa'&&T2?.045:b.yt==='xa'||b.yt==='cao'?0:.02):b.st==='dstuck'||b.st==='dtired'?T2?.862:.825:T2?q.base+.012:q.base;
 ctx.drawImage(im,sx,sy,YC,YC,-S/2,-S*by,S,S);
 if(b.fl>0){ctx.globalAlpha=al*Math.min(1,b.fl/.1)*.85;ctx.drawImage(ytTint(im,sx,sy,'#fff'),-S/2,-S*by,S,S)}else if(tele){ctx.globalAlpha=al*(.15+.3*(.5+.5*Math.sin(b.t*26)));ctx.drawImage(ytTint(im,sx,sy,'#ff3b2f'),-S/2,-S*by,S,S)}
 ctx.restore();if(b.hid)return;
 if(up){ctx.save();ctx.translate(0,-up)}boarFxFront();if(up)ctx.restore();
 if(b.st!=='dead'&&al>.5){const hy=b.y-up-S*(b.yt==='qua'?.66:b.yt==='vuon'?.78:b.yt==='xa'?.52:b.yt==='con'?.36:b.yt==='dieu'?.68:.6)*b.sc-10;ctx.fillStyle='#e6f2ef';ctx.fillRect(b.x-22,hy,44,5);ctx.fillStyle='#d65a5a';ctx.fillRect(b.x-22,hy,44*b.hp/b.max,5);
  if(b.yt==='con'&&TGT.b!==b)return;if(b.yt==='qua'&&b!==b.g.m.find(o=>o.st!=='dead')&&TGT.b!==b)return;ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.7)';const s=bName(b)+' · '+lvTxt(b);ctx.strokeText(s,b.x,hy-4);ctx.fillStyle=b.tc||b.tcf?'#ffd060':BLV_C[b.lv]||'#e6f2ef';ctx.fillText(s,b.x,hy-4)}}
{const _d=drawBoar;drawBoar=function(){if(B.yt)drawYt();else _d()}}
function ytAvatar(b,x,y){const q=YT[b.yt],[a,c,s]=(b.tc||b.tcf)&&q.av2||q.av;const im=(b.tc||b.tcf)&&q.im2||q.im;if(im.complete)ctx.drawImage(im,a,c,s,s,x-18,y-18,36,36)}
