// Yêu thú chạy đất đánh người đang ngự kiếm. Trúc Cơ loài nào cũng đánh được, Luyện Khí từ Tầng 7 mới đủ sức.
// Hai kiểu: Đằng Không (lấy đà rồi vồ thẳng lên trời, đón đầu hướng bay) và Xạ Thiên (bắn yêu khí đuổi theo). Phóng đúng lúc vẫn né được, trúng qua khiên thì rơi kiếm.
const KK_T=.44,KK_CD=[4.2,2.1],KK_XA=[330,480],KK={   // tên chiêu, màu, kiểu: v vồ · x xạ · hai chữ là chọn ngẫu nhiên
 heo:['Phi Thiên Húc','#e0a060','v'],soi:['Khiếu Nguyệt Vồ','#bfe0ff','v'],bao:['Lôi Đằng Trảo','#c08aff','v'],cao:['Hồ Ảnh Đằng Không','#d0a0ff','v'],vuon:['Đằng Không Quyền','#e0b070','vx'],
 xa:['Độc Tiễn Xạ Thiên','#8fd860','x'],nhen:['Thiên Ti Xạ','#c9a0ff','xv'],coc:['Hàn Băng Xạ Thiên','#9fe0ff','x'],da:['Phi Thạch Kích Không','#c8d0d8','x']},KK_D=[],KK_V={x:0,y:0,px:0,py:0};
const kkCo=b=>!YFLY[b.yt]&&!/^(con|mac|xac)$/.test(b.yt||'')&&!b.fake&&!b.ng&&(b.tc||b.lv>=7);
const kkThay=b=>pkTren()&&P.fly&&P.ko<=0&&!(P.safe>0)&&!stealthOn()&&!phuHide()&&!(AO.t>0)&&!(b.stun>0||b.frz>0||b.par>0||b.phuStk>0||b.rootT>0);
{const _=updateBoar;updateBoar=function(dt){const b=B;
 if(b.st==='bkt'||b.st==='bkv'){if(b.ma||SG||DU)return _(dt);kkTick(b,dt);return}
 if(!b.ma&&!SG&&!DU&&!LTS.o&&FIGHT()&&P.fly&&YFLY[b.yt]&&b.st==='chase'&&kkThay(b)){const dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy),v=b.tc?300:120;if(d>60&&d<620){b.x+=dx/d*v*dt;b.y+=dy/d*v*dt}}   // chim đuổi theo trên không
 if(!b.ma&&!SG&&!DU&&!LTS.o&&FIGHT()&&b.st==='chase'&&P.fly&&kkCo(b)&&kkThay(b)){const tc=b.tc?1:0,dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy);
  if(!(b.khT>t0)&&d<KK_XA[tc]&&!b.back){const k=KK[tcSp(b)]||KK.heo;b.kk=k[2][(Math.random()*k[2].length)|0];b.st='bkt';b.tt=b.tt0=tc?.5:.7;b.jz=0;b.hid=0;b.kkH=0;b.kkN=0;floats.push({x:b.x,y:b.y-120*(b.sc||1),t:1.2,s:k[0]+'!',c:k[1],big:tc});SFX.play('grunt');return}
  if(tc&&d>70&&d<620){const ox=b.x,oy=b.y;b.x+=dx/d*120*dt;b.y+=dy/d*120*dt;resolve(b,ox,oy,1)}}   // Trúc Cơ bám theo dưới đất nhanh hơn
 _(dt)}}
function kkTick(b,dt){const tc=b.tc?1:0,k=KK[tcSp(b)]||KK.heo;tcBase(b,dt);if(B!==b)B=b;if(b.st==='dead'){b.jz=0;return}b.kb=0;
 const ngung=()=>{b.st='chase';b.jz=0;b.khT=t0+KK_CD[tc]*(.8+Math.random()*.5)*tcTm(b);b.cd=Math.max(b.cd||0,.4)};
 if(b.st==='bkt'){if(b.frz>0||b.par>0||b.phuStk>0||!tc&&b.stun>.2){ngung();return}b.stun=0;b.tt-=dt;const dx=P.x-b.x,dy=P.y-b.y,n=Math.hypot(dx,dy)||1;b.cx=dx/n;b.cy=dy/n;b.dir=boarDir(dx,dy);if(Math.abs(dx)>8)b.face=dx<0?-1:1;if(Math.random()<dt*20)dust(b.x+(Math.random()-.5)*70,b.y,1,0,-50,20,1.1);
  if(b.tt>0)return;if(!pkTren()||P.ko>0||n>KK_XA[tc]*1.7){ngung();return}
  if(b.kk==='x'){const N=tc?3:1;b.kkN=(b.kkN||0)+1;kkBan(b,k,tc);if(b.kkN<N){b.tt=.17;return}ngung();return}
  let tx=P.x+KK_V.x*KK_T*.85-b.x,ty=P.y+KK_V.y*KK_T*.85-b.y;const l=Math.hypot(tx,ty)||1,m=Math.min(l,tc?560:360);b.kkx=tx/l*m/KK_T;b.kky=ty/l*m/KK_T;b.st='bkv';b.tt=b.tt0=KK_T*2;SFX.play('swing',.7);dust(b.x,b.y-2,12,0,0,110,1.3);if(tc)tcCrk(b.x,b.y,58);return}
 b.stun=0;b.tt-=dt;const u=1-b.tt/b.tt0,s=u<.5?1:.35,ox=b.x,oy=b.y;b.jz=Math.sin(Math.min(1,u)*Math.PI)*(PK_CAO+26);b.x+=b.kkx*s*dt;b.y+=b.kky*s*dt;if(!inKho(b.x,b.y)){b.x=ox;b.y=oy}
 if(!b.kkH&&u>.28&&u<.68&&pkTren()&&Math.hypot(P.x-b.x,(P.y-b.y)*1.15)<(tc?84:60)){b.kkH=1;if(dashInv())perfectDodge();else{kpFlash(P.x,P.y-PK_CAO-40,90,k[1],.22,.8);mHurt(b,b.atk*(tc?1.2:1),b.x,b.y-1);SFX.play('hitH')}}
 if(b.tt<=0){if(!walkOK(b.x,b.y,1)){const q=pkCho2(b.x,b.y);if(q){b.x=q[0];b.y=q[1]}}dust(b.x,b.y-2,12,0,0,100,1.3);if(tc){tcCrk(b.x,b.y,70);shake(2,.14)}SFX.play('step');ngung()}}
const inKho=(x,y)=>x>30&&y>50&&x<W-30&&y<H-20;
function kkBan(b,k,tc){const h0=60*(b.sc||1),n=tc?(b.kkN-2)*.13:0,a=Math.atan2(P.y+KK_V.y*.3-b.y,P.x+KK_V.x*.3-b.x)+n,v=tc?640:460;KK_D.push({b,x:b.x+(b.face||1)*14,y:b.y,h:h0,a,v,t:0,c:k[1],d:b.atk*(tc?.7:.85),ve:[]});SFX.play('swing',.6)}
function kkDan(dt){for(let i=KK_D.length-1;i>=0;i--){const o=KK_D[i];o.t+=dt;o.ve.unshift([o.x,o.y-o.h]);if(o.ve.length>9)o.ve.pop();const g=Math.atan2(P.y-o.y,P.x-o.x);let d=g-o.a;d=Math.atan2(Math.sin(d),Math.cos(d));o.a+=Math.max(-2.2*dt,Math.min(2.2*dt,d));o.x+=Math.cos(o.a)*o.v*dt;o.y+=Math.sin(o.a)*o.v*dt;const H=pkZ()+46;o.h+=(H-o.h)*Math.min(1,dt*7);
  if(P.ko<=0&&!(P.safe>0)&&Math.hypot(P.x-o.x,P.y-o.y)<36&&Math.abs(H-o.h)<60){KK_D.splice(i,1);if(dashInv())perfectDodge();else{mHurt(o.b,o.d,o.x,o.y);kpFlash(o.x,o.y-o.h,70,o.c,.2,.8)}continue}
  if(o.t>1.5||scene!=='wild'&&scene!=='dam'&&scene!=='mine'){kpBurst('tan',o.x,o.y-o.h,4,120,{r:14});KK_D.splice(i,1)}}}
{const _=updateFx;updateFx=function(dt){_(dt);if(SG)return;if(dt>0){const k=Math.min(1,dt*10);KK_V.x+=((P.x-KK_V.px)/dt-KK_V.x)*k;KK_V.y+=((P.y-KK_V.py)/dt-KK_V.y)*k;if(Math.hypot(KK_V.x,KK_V.y)>1100)KK_V.x=KK_V.y=0;KK_V.px=P.x;KK_V.py=P.y;if(KK_D.length)kkDan(dt)}}}
// ===== vẽ =====
{const _=drawBoar;drawBoar=function(){const b=B;if(b.st!=='bkt'&&b.st!=='bkv')return _();const s=b.st,sp=tcSp(b),v=s==='bkv',j=b.ma&&v?Math.max(0,Math.sin((1-(b.tt||0)/(b.tt0||1))*Math.PI))*(PK_CAO+26):b.jz||0;b.jz=j;
 b.st=b.yt?v?{vuon:'vhop',cao:'cpounce',nhen:'nbite',bao:'bclaw'}[b.yt]||'chase':{xa:'xspit',vuon:b.kk==='x'?'vthrow':'btele',nhen:b.kk==='x'?'nweb':'ntele',coc:'lbre',cao:'ctele'}[b.yt]||'btele':v?b.boss?'rush':b.wolf?'pounce':'rush':'tele';
 try{if(v&&j>0){const c=(KK[sp]||KK.heo)[1],a=Math.atan2((b.kky||0)*.7-(b.tt>b.tt0/2?190:-190),b.kkx||0);ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(b.x,b.y-j-36*(b.sc||1));ctx.rotate(a);const g=ctx.createLinearGradient(0,0,-130,0);g.addColorStop(0,c+'88');g.addColorStop(1,c+'00');ctx.fillStyle=g;for(const o of [-22,0,22])ctx.fillRect(-130,o-4,130,o?5:9);ctx.restore()}
  if(b.boss&&!b.yt&&j){ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(b.x,b.y-2,44,11,0,0,7);ctx.fill();ctx.save();ctx.translate(0,-j);b.jz=0;try{_()}finally{b.jz=j;ctx.restore()}}else _()}finally{b.st=s}}}
// vòng báo trước dưới bóng người chơi, đạn yêu khí
{const _=drawKPGround;drawKPGround=function(){_();if(SG||!P.fly)return;for(const b of BOARS)if(b.st==='bkt'&&!b.ma){const u=1-Math.max(0,b.tt)/b.tt0,r=64-24*u;ctx.save();ctx.strokeStyle='rgba(255,84,60,'+(.35+.5*u)+')';ctx.lineWidth=3;ctx.setLineDash([10,7]);ctx.lineDashOffset=-t0*50;ctx.beginPath();ctx.ellipse(P.x,P.y-2,r,r*.42,0,0,7);ctx.stroke();ctx.restore()}}}
{const _=drawKP;drawKP=function(){_();if(SG)return;for(const o of KK_D){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(let i=1;i<o.ve.length;i++){ctx.globalAlpha=(1-i/9)*.7;ctx.strokeStyle=o.c;ctx.lineWidth=11-i;ctx.beginPath();ctx.moveTo(...o.ve[i-1]);ctx.lineTo(...o.ve[i]);ctx.stroke()}ctx.globalAlpha=1;ctx.fillStyle=o.c;ctx.beginPath();ctx.arc(o.x,o.y-o.h,8,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(o.x,o.y-o.h,4,0,7);ctx.fill();ctx.restore()}}}
{const _=switchScene;switchScene=function(...a){KK_D.length=0;return _(...a)}}
