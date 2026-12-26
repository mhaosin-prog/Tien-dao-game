// UY ÁP HUYỀN GIAI: chiêu còn treo trên trời thì đất phía dưới đã nứt vòng tròn và lún xuống ba đợt.
// Đợt 1: yêu thú thấp hơn một cảnh giới lớn bị chậm còn một nửa. Đợt 2: gần như không nhấc nổi chân (12%). Đợt 3: bị ép dính xuống đất, không động đậy.
// Yêu thú cùng cảnh giới lớn trở lên (Trúc Cơ gặp Trúc Cơ) không bị gì. Vùng dời đi thì hố cũ lấp dần, hố mới lún lại nhanh.
const AC_T=[.7,1.5,2.4],AC_F=[1,.5,.12,0],AC_D=[20,25,30],AC_R=[1.55,1.16,.8],AC_E=.66,ACP=[];
const acCanh=L=>L>16?2:L>12?1:0,acDuoi=b=>b.st!=='dead'&&b.st!=='ken'&&!b.ng&&!b.fake&&acCanh(b.tc?13:Math.min(12,b.lv||1))<acCanh(P.lv);
const acTrong=(p,x,y,i)=>{const R=p.R*AC_R[i];return ((x-p.x)/R)**2+((y-p.y)/(R*AC_E))**2<1};
// mức áp chế lên một yêu thú: 0 không bị gì, 1..3 theo số đợt đã giáng
const acMuc=b=>{let m=0;for(const p of ACP)if(!p.tan&&p.n>m&&acTrong(p,b.x,b.y,0))m=p.n;return m};
function acSau(x,y){let d=0;for(const p of ACP)for(let i=0;i<3;i++)if(p.d[i]>.2&&acTrong(p,x,y,i))d+=p.d[i];return d}
function acTick(dt){
 const S=HGS&&(HGS.ph==='treo'||HGS.ph==='giang')?HGS:null;let c=ACP[ACP.length-1];if(c&&c.tan)c=null;
 if(S&&S.ph==='treo'&&S.t>=AC_T[0]){if(c&&Math.hypot(S.x-c.x,(S.y-c.y)/AC_E)>c.R*.55){c.tan=.001;c=null}
  if(!c){c={x:S.x,y:S.y,R:HG_R[S.k],n:0,cho:0,d:[0,0,0],ep:0,tan:0,s:Math.random()*99,el:hgE()[0]||''};ACP.push(c);while(ACP.length>3)ACP.shift()}
  c.el=hgE()[0]||'';c.cho-=dt;if(c.n<AC_T.filter(t=>S.t>=t).length&&c.cho<=0){acDot(c);c.cho=.4}}
 else if(c&&!hgXa())c.tan=.001;
 for(let i=ACP.length-1;i>=0;i--){const p=ACP[i];if(p.ep>0)p.ep=Math.max(0,p.ep-dt*2.2);for(let j=0;j<3;j++){const T=p.tan||j>=p.n?0:AC_D[j];p.d[j]+=(T-p.d[j])*Math.min(1,dt*(p.tan?3.2:11))}if(p.tan){p.tan+=dt;if(p.tan>1.3)ACP.splice(i,1)}}}
function acDot(p){const i=p.n++,R=p.R*AC_R[i],c=HG_C[p.el||'trang'];p.ep=1;hitStop(.045+i*.02);shake(8+i*4,.45);SFX.play('hitH');SFX.play('crack');if(i===2)SFX.play('grunt');
 for(let k=0,n=9+i;k<n;k++){const a=k/n*TAU+i*.3,x=p.x+Math.cos(a)*R,y=p.y+Math.sin(a)*R*AC_E;if(!i&&k%2)tcCrk(p.x+Math.cos(a)*R*1.16,p.y+Math.sin(a)*R*AC_E*1.16,62+Math.random()*30,a);dust(x,y,3,Math.cos(a)*50,Math.sin(a)*30,70,1.5);kpBurst('da',x,y-6,3,210,{r:20})}
 kpWave(p.x,p.y,R*1.25,c,{lw:10,L:.5});if(typeof tcBreak==='function'&&i)tcBreak(p.x,p.y,R);let m=0;for(const b of BOARS)if(acDuoi(b)&&acTrong(p,b.x,b.y,0)&&m++<1)floats.push({x:b.x,y:b.y-110*(b.sc||1),t:1.1,s:['Uy áp!','Áp chế!','Không nhúc nhích nổi!'][i],c})}
{const _=updateKP;updateKP=function(dt){if(!SG)acTick(dt);return _(dt)}}
{const _=switchScene;switchScene=function(to){ACP.length=0;return _(to)}}
{const _=updateBoar;updateBoar=function(dt){const b=B;if(!ACP.length||SG||!acDuoi(b)){if(b.ac){b.ac=Math.max(0,b.ac-dt*4);b.acX=undefined}return _(dt)}const m=acMuc(b);b.ac=(b.ac||0)+((m/3)-(b.ac||0))*Math.min(1,dt*8);if(m<3)b.acX=undefined;if(!m)return _(dt);
 if(m>=3){if(b.acX===undefined){b.acX=b.x;b.acY=b.y}const x=b.acX,y=b.acY;b.x=x;b.y=y;b.stun=Math.max(b.stun||0,.12);b.kb=0;b.h=(b.h||0)*Math.max(0,1-dt*8);_(dt);if(b.st!=='dead'){b.x=x;b.y=y}return}_(dt*AC_F[m])}}
// ===== vẽ =====
{const _=drawObj;drawObj=function(o){const d=ACP.length&&!SG?acSau(o.x,o.y):0;if(!d)return _(o);ctx.save();ctx.translate(0,d);_(o);ctx.restore()}}
{const _=drawBoar;drawBoar=function(){const b=B,d=ACP.length&&!SG?acSau(b.x,b.y):0,q=b.st==='dead'?0:b.ac||0;if(!d&&q<.02)return _();ctx.save();ctx.translate(b.x+(q>.5?Math.sin(t0*47+b.x)*1.6*q:0),b.y+d);ctx.scale(1+.13*q,1-.3*q);ctx.translate(-b.x,-b.y);try{_()}finally{ctx.restore()}}}
{const _=sprite;sprite=function(x,y,f,bob,sx,sy){const d=ACP.length&&!SG&&!(HGS&&HGS.h>4)&&Math.hypot(x-P.x,y-P.y)<40?acSau(P.x,P.y):0;return _(x,y+d,f,bob,sx,sy)}}
const acNg=(s,k)=>{const v=Math.sin(s*12.9+k*78.2)*43758.5;return v-Math.floor(v)};
function acVong(x,y,R,s,j){ctx.beginPath();for(let k=0;k<=46;k++){const a=k/46*TAU,r=1+(acNg(s,k%46)-.5)*j;ctx[k?'lineTo':'moveTo'](x+Math.cos(a)*R*r,y+Math.sin(a)*R*AC_E*r)}}
function acHo(p){const A=p.tan?Math.max(0,1-p.tan/1.3):1,c=hexRgb(HG_C[p.el||'trang']),m=ctx.getTransform(),cv_=ctx.canvas,y0=p.y;let D=0;
 for(let i=0;i<3;i++){const d=p.d[i];if(d<.4)continue;const R=p.R*AC_R[i],E=R*AC_E,y=y0+D,s=p.s+i*7;
  // đáy hố: chính mặt đất đang vẽ, dời xuống d
  ctx.save();ctx.beginPath();ctx.ellipse(p.x,y,R,E,0,0,7);ctx.clip();ctx.beginPath();ctx.ellipse(p.x,y+d,R,E,0,0,7);ctx.clip();
  const X0=Math.max(0,Math.floor(m.a*(p.x-R)+m.e)),X1=Math.min(cv_.width,Math.ceil(m.a*(p.x+R)+m.e)),Y0=Math.max(0,Math.floor(m.d*(y-E)+m.f)),Y1=Math.min(cv_.height,Math.ceil(m.d*(y+E)+m.f));
  if(X1>X0&&Y1>Y0){ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(cv_,X0,Y0,X1-X0,Y1-Y0,X0,Y0+Math.round(d*m.d),X1-X0,Y1-Y0);ctx.setTransform(m)}
  const g=ctx.createRadialGradient(p.x,y+d,R*.45,p.x,y+d,R);g.addColorStop(0,'rgba(10,5,2,'+(.06+.11*i)*A+')');g.addColorStop(1,'rgba(10,5,2,'+(.42+.09*i)*A+')');ctx.fillStyle=g;ctx.fillRect(p.x-R,y-E,R*2,E*2+d);
  ctx.strokeStyle='rgba(0,0,0,'+.42*A+')';ctx.lineWidth=d*1.1;ctx.beginPath();ctx.ellipse(p.x,y+d+d*.4,R,E,0,Math.PI*1.02,Math.PI*1.98);ctx.stroke();ctx.restore();
  // vách đất lộ ra ở mép trên
  ctx.save();ctx.beginPath();ctx.ellipse(p.x,y,R,E,0,0,7);ctx.clip();const w=ctx.createLinearGradient(0,y-E,0,y+E*.2);w.addColorStop(0,['#7a5230','#6a4526','#5a3a20'][i]);w.addColorStop(.4,['#54341c','#472c17','#3a2413'][i]);w.addColorStop(1,'#22130a');ctx.fillStyle=w;ctx.beginPath();ctx.ellipse(p.x,y,R+2,E+2,0,0,7);ctx.ellipse(p.x,y+d,R,E,0,0,7);ctx.fill('evenodd');
  ctx.strokeStyle='rgba(20,10,4,.55)';ctx.lineWidth=2;for(let k=0;k<26;k++){const a=Math.PI*(1.04+.92*(k+acNg(s,k)*.7)/26),x=p.x+Math.cos(a)*R,v=y+Math.sin(a)*E;ctx.beginPath();ctx.moveTo(x,v);ctx.lineTo(x+(acNg(s,k+50)-.5)*8,v+d);ctx.stroke()}ctx.restore();
  // mép nứt: vết đen, lõi sáng màu hệ, tia nứt tỏa ra ngoài
  ctx.save();ctx.lineJoin='round';ctx.globalAlpha=A;acVong(p.x,y,R,s,.05);ctx.strokeStyle='rgba(18,9,4,.85)';ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle='rgba(240,200,140,.55)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(p.x,y+3,R,E,0,.15,Math.PI-.15);ctx.stroke();
  const L=.45+.3*Math.sin(t0*6+i)+p.ep*.5;const tia=()=>{for(let k=0;k<13;k++){const a=k/13*TAU+acNg(s,k)*.4,l=(i?16:34)+acNg(s,k+20)*(i?26:62);let x=p.x+Math.cos(a)*R,v=y+Math.sin(a)*E;ctx.beginPath();ctx.moveTo(x,v);for(let q=1;q<4;q++){const z=a+(acNg(s,k*4+q)-.5)*1.1;x+=Math.cos(z)*l/3;v+=Math.sin(z)*l/3*AC_E;ctx.lineTo(x,v)}ctx.stroke()}};
  ctx.strokeStyle='rgba(18,9,4,.8)';ctx.lineWidth=4;tia();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba('+c+','+Math.min(1,L)*A+')';ctx.lineWidth=1.8;tia();acVong(p.x,y,R,s,.05);ctx.lineWidth=2.4;ctx.stroke();ctx.restore();D+=d}}
{const _=drawKPGround;drawKPGround=function(){if(!SG)for(const p of ACP)acHo(p);_()}}
// cột uy áp: luồng khí đè từ chiêu xuống mặt đất
{const _=drawKP;drawKP=function(){const S=HGS,p=ACP[ACP.length-1];if(!SG&&S&&S.ph==='treo'&&S.t>.4){const u=Math.min(1,(S.t-.4)*1.5),n=p&&!p.tan?p.n:0,R=HG_R[S.k]*(n>0?1.3:1),c=hexRgb(HG_C[hgE()[0]||'trang']),T=VIEW.y0-20,y=S.y;ctx.save();ctx.globalCompositeOperation='lighter';
  const g=ctx.createLinearGradient(0,T,0,y);g.addColorStop(0,'rgba('+c+','+(.02+.01*n)*u+')');g.addColorStop(1,'rgba('+c+','+(.05+.03*n)*u+')');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(S.x-R*.62,T);ctx.lineTo(S.x+R*.62,T);ctx.lineTo(S.x+R,y);ctx.ellipse(S.x,y,R,R*AC_E,0,0,Math.PI);ctx.closePath();ctx.fill();
  const N=[12,20,30][gfxFx()];ctx.lineCap='round';for(let k=0;k<N;k++){const a=k*2.399,r=Math.sqrt((k+.5)/N),v=(t0*(1.5+.5*n)+k*.381)%1,gy=y+Math.sin(a)*r*R*AC_E,gx=S.x+Math.cos(a)*r*R,tx=S.x+Math.cos(a)*r*R*.66,x=tx+(gx-tx)*v,Y=T+(gy-T)*v,l=70+40*n;ctx.strokeStyle='rgba('+(k%3?c:'255,255,255')+','+(.16+.1*n)*u*Math.sin(v*3.14)+')';ctx.lineWidth=k%3?3:1.6;ctx.beginPath();ctx.moveTo(x,Y-l);ctx.lineTo(x,Y);ctx.stroke()}
  if(p&&p.ep>0){const q=1-p.ep;ctx.strokeStyle='rgba(255,255,255,'+p.ep*.8+')';ctx.lineWidth=10*p.ep+2;const h=p.y-420*(1-Math.min(1,q*2.6));ctx.beginPath();ctx.ellipse(p.x,h,R*1.05,R*AC_E*1.05,0,0,7);ctx.stroke()}ctx.restore()}
 _()}}
