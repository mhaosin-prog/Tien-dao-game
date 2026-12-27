// Băng Sơn Liệt Địa: lúc tụ lực chỉ có khí thế ép xuống (an), đất nguyên vẹn; quyền giáng xuống đất mới nứt và sụp ba tầng liền nhau (auto).
// UY ÁP HUYỀN GIAI: chiêu còn treo trên trời thì đất phía dưới đã nứt vòng tròn và lún xuống ba đợt.
// Kẻ thấp hơn một cảnh giới lớn (yêu thú lẫn người chơi) đứng trong vùng: đợt 1 chậm còn một nửa, đợt 2 còn 12%, đợt 3 bị ép dính xuống đất, không động đậy, không ra chiêu.
// Cùng cảnh giới lớn trở lên không bị gì. Vùng dời đi thì hố cũ lấp dần, hố mới lún lại nhanh.
// Người chơi: máy của người BỊ ép tự tính (như luật trúng đòn ở solo.js), dựa vào bóng của đối thủ đang diễn trên máy mình.
const AC_T=[.7,1.5,2.4],AC_F=[1,.5,.12,0],AC_SAU=[.115,.2,.3],AC_RK=1.45,AC_E=.61;let ACP=[],AC_ALL=[];   // ACP: hố của mình (tráo theo bóng) · AC_ALL: mọi hố đang thấy
const acCanh=L=>L>16?2:L>12?1:0,acCua=b=>acCanh(b.ng||b.ta?b.lv:b.tc?13:Math.min(12,b.lv||1));
const acTrong=(p,x,y)=>((x-p.x)/p.R)**2+((y-p.y)/(p.R*AC_E))**2<.96;
const acMuc=(x,y,c,G)=>{let m=0;for(const p of AC_ALL)if(!p.tan&&!(p.auto&&p.t>1.7)&&p.canh>c&&p.G!==G&&p.n>m&&acTrong(p,x,y))m=p.n;return m};
const acSau=(x,y)=>{let d=0;for(const p of AC_ALL)if(p.D>.5&&acTrong(p,x,y))d+=p.D;return d},acDi=()=>P.acM>0?AC_F[P.acM]:1,acXa=()=>!!HGS||KPR.some(e=>e.k==='hg'&&!HT[e.hk]&&e.t-(e.no||0)<1.7);
const ACI={},acI=n=>ACI[n]||(ACI[n]=tuSan(loadImg('fx/ac-'+n+'.webp'))),acDat=()=>scene==='mine'?2:scene==='dam'?1:0;
function acTick(dt){
 const S=HGS&&(HGS.ph==='treo'||HGS.ph==='giang')?HGS:null;let c=ACP[ACP.length-1];if(c&&c.tan)c=null;
 if(S&&S.t<.2){acI('ho-'+acDat());for(const n of ['ep','chan','da'])acI(n);if(hgE()[0])acI('nut-'+hgE()[0])}
 if(S&&S.ph==='treo'&&S.t>=AC_T[0]){const R=HG_R[S.k]*AC_RK,g2=HG2[S.k],sx=g2?P.x:S.x,sy=g2?P.y:S.y;if(c&&Math.hypot(sx-c.x,(sy-c.y)/AC_E)>R*.4){c.tan=.001;c=null}
  if(!c){c={x:sx,y:sy,R,n:0,cho:0,D:0,ep:9,tan:0,s:Math.random()*99,el:'',canh:acCanh(P.lv),G:SG,dat:acDat(),an:S.k==='bang-son'||g2?1:0,t:0};ACP.push(c);while(ACP.length>3)ACP.shift()}
  c.el=hgE()[0]||'';c.cho-=dt;if(c.n<AC_T.filter(t=>S.t>=t).length&&c.cho<=0){acDot(c);c.cho=.4}}
 else if(c&&!c.auto&&(c.an&&!S||!acXa()))c.tan=.001;
 for(const e of KPR)if(e.k==='hg'&&e.hk==='bang-son'&&e.no&&!e.ho){e.ho=1;ACP=ACP.filter(p=>!p.an);ACP.push({x:e.x,y:e.y,R:HG_R['bang-son']*AC_RK,n:0,cho:0,D:0,ep:9,tan:0,s:Math.random()*99,el:e.E[0]||'',canh:acCanh(P.lv),G:SG,dat:acDat(),auto:1,t:0})}
 for(let i=ACP.length-1;i>=0;i--){const p=ACP[i];p.ep+=dt;p.t+=dt;if(p.auto&&!p.tan){p.cho-=dt;if(p.n<3&&p.cho<=0){acDot(p);p.cho=.17}if(p.t>5.4)p.tan=.001}const T=p.tan||!p.n||p.an?0:AC_SAU[p.n-1]*p.R;p.D+=(T-p.D)*Math.min(1,dt*(p.tan?3.4:15));if(p.tan){p.tan+=dt;if(p.tan>1.2)ACP.splice(i,1)}}}
function acDot(p){const i=p.n++,R=p.R,gan=Math.hypot(p.x-cam.x,p.y-cam.y)<900;p.ep=0;if(!gan)return;if(p.an){shake(4+i*3,.35);SFX.play(i===2?'grunt':'voidOpen');if(!SG)acTen(p,i);return}if(!SG)hitStop(.045+i*.02);shake(8+i*4,.45);SFX.play('hitH');SFX.play('crack');if(i===2)SFX.play('grunt');
 for(let k=0,n=7+i*2;k<n;k++){const a=k/n*TAU+i*.3;dust(p.x+Math.cos(a)*R,p.y+Math.sin(a)*R*AC_E,3,Math.cos(a)*50,Math.sin(a)*30,70,1.5)}
 if(typeof tcBreak==='function'&&i)tcBreak(p.x,p.y,R*.9);if(!SG)acTen(p,i)}
function acTen(p,i){let m=0;for(const b of BOARS)if(b.st!=='dead'&&acCua(b)<p.canh&&acTrong(p,b.x,b.y)&&m++<1)floats.push({x:b.x,y:b.y-110*(b.sc||1),t:1.1,s:['Uy áp!','Áp chế!','Không nhúc nhích nổi!'][i],c:HG_C[p.el||'trang']})}
// gom mọi hố đang thấy, rồi xét mình và người khác có bị ép không
function acGom(dt){AC_ALL=ACP.slice();const L=soDich().filter(D=>D.G&&D.G.M);for(const D of L){const a=D.G.s[SO_I.ACP];if(a.length)AC_ALL.push(...a)}
 const du=DU?DU.t>=0&&!DU.xong:!(P.safe>0),m=AC_ALL.length&&du&&P.ko<=0&&!P.hgL&&!P.hvb?acMuc(P.x,P.y,acCanh(P.lv),null):0,cu=P.acM||0;P.acM=m;
 if(m>cu){floats.push({x:P.x,y:P.y-165,t:1.3,s:['','Uy áp! Bước chân nặng trĩu','Bị áp chế!','Không nhúc nhích nổi!'][m],c:'#ffb0a0',big:m>1});if(m>=3){P.atk=P.rec=P.dash=0;P.cq=0;P.atkHeld=0;P.run=false;if(P.ks)P.ks=null}}
 if(m)for(const D of L)if(D.G.s[SO_I.ACP].some(p=>!p.tan&&acTrong(p,P.x,P.y)))D.thu=performance.now();
 P.acV=(P.acV||0)+(m/3-(P.acV||0))*Math.min(1,dt*8);for(const D of L){const g=gP(D.G),n=AC_ALL.length&&!g.hgL?acMuc(g.x,g.y,acCanh(g.lv),D.G):0;g.acV=(g.acV||0)+(n/3-(g.acV||0))*Math.min(1,dt*8)}}
{const _=updateKP;updateKP=function(dt){acTick(dt);if(!SG)acGom(dt);return _(dt)}}
{const _=switchScene;switchScene=function(to){ACP=[];AC_ALL=[];P.acM=0;P.acV=0;return _(to)}}
const acKhoa=n=>!SG&&P.acM>=n;
{const _=attack;attack=function(...a){if(!acKhoa(3))return _(...a)}}{const _=dash;dash=function(...a){if(!acKhoa(2))return _(...a);floats.push({x:P.x,y:P.y-150,t:.7,s:'Bị ép, không lướt nổi!',c:'#ffb0a0'})}}
{const _=kpCast;kpCast=function(...a){if(!acKhoa(3))return _(...a)}}{const _=cast2;cast2=function(...a){if(!acKhoa(3))return _(...a)}}{const _=skill;skill=function(...a){if(!acKhoa(3))return _(...a)}}
{const _=updateBoar;updateBoar=function(dt){const b=B;if(!AC_ALL.length||SG||b.ng||b.fake||b.st==='dead'||b.st==='ken'){if(b.ac)b.ac=Math.max(0,b.ac-dt*4);b.acX=undefined;return _(dt)}
 const m=acMuc(b.x,b.y,acCua(b),0);b.ac=(b.ac||0)+((m/3)-(b.ac||0))*Math.min(1,dt*8);if(m<3)b.acX=undefined;if(!m)return _(dt);
 if(m>=3){if(b.acX===undefined){b.acX=b.x;b.acY=b.y}const x=b.acX,y=b.acY;b.x=x;b.y=y;b.stun=Math.max(b.stun||0,.12);b.kb=0;b.h=(b.h||0)*Math.max(0,1-dt*8);_(dt);if(b.st!=='dead'){b.x=x;b.y=y}return}_(dt*AC_F[m])}}
// ===== vẽ =====
{const _=drawObj;drawObj=function(o){const d=AC_ALL.length?acSau(o.x,o.y):0;if(!d)return _(o);ctx.save();acCat(o.x,o.y);ctx.translate(0,d);_(o);ctx.restore()}}
// vật đứng trong hố: phần lọt xuống dưới mép trước bị mép hố che
function acCat(x,y){for(const p of AC_ALL)if(p.D>.5&&acTrong(p,x,y)){ctx.beginPath();ctx.rect(p.x-3e3,p.y-4e3,6e3,4e3);ctx.ellipse(p.x,p.y,p.R*1.01,p.R*AC_E*1.01,0,0,Math.PI);ctx.clip()}}
const acNen=(x,y,d,q,f)=>{ctx.save();if(d)acCat(x,y);ctx.translate(x+(q>.5?Math.sin(t0*47+x)*1.6*q:0),y+d);ctx.scale(1+.13*q,1-.28*q);ctx.translate(-x,-y);try{return f()}finally{ctx.restore()}};
{const _=drawBoar;drawBoar=function(){const b=B,d=AC_ALL.length?acSau(b.x,b.y):0,q=b.st==='dead'?0:b.ac||0;if(!d&&q<.02)return _();acNen(b.x,b.y,d,q,_)}}
{const _=sprite;sprite=function(x,y,f,bob,sx,sy){if(HGS&&HGS.h>4||Math.hypot(x-P.x,y-P.y)>40)return _(x,y,f,bob,sx,sy);const d=AC_ALL.length?acSau(P.x,P.y):0,q=P.acV||0;if(!d&&q<.02)return _(x,y,f,bob,sx,sy);return acNen(P.x,P.y,d,q,()=>_(x,y,f,bob,sx,sy))}}
const acNg=(s,k)=>{const v=Math.sin(s*12.9+k*78.2)*43758.5;return v-Math.floor(v)};
// ảnh: miệng hố 3 cột (đợt 1..3), ô 640×424, tâm (321,200), bán kính 257 · vòng nứt ô 640×450, tâm (320,252), bán kính 250
function acHo(p){const A=p.tan?Math.max(0,1-p.tan/1.2):1,m=ctx.getTransform(),cv_=ctx.canvas,d=p.D,R=p.R,E=R*AC_E,x=p.x,y=p.y,c=hexRgb(HG_C[p.el||'trang']),im=acI('ho-'+p.dat),k=R/257;if(d<.6&&!p.n)return;if(p.an){acSong(p);return}
 ctx.save();ctx.beginPath();ctx.ellipse(x,y,R,E,0,0,7);ctx.clip();ctx.beginPath();ctx.ellipse(x,y+d,R,E,0,0,7);ctx.clip();   // đáy hố: chính mặt đất đang vẽ, dời xuống d
 const X0=Math.max(0,Math.floor(m.a*(x-R)+m.e)),X1=Math.min(cv_.width,Math.ceil(m.a*(x+R)+m.e)),Y0=Math.max(0,Math.floor(m.d*(y-E)+m.f)),Y1=Math.min(cv_.height,Math.ceil(m.d*(y+E)+m.f));
 const O=scene==='wild'?WCO:scene==='dam'?DCO:null;   // vẽ lại đúng mấy ô đất, không chép ngược từ màn hình (chép ngược bắt GPU dừng chờ)
 if(O){const Z=O.sz,n=v=>Math.floor(v/Z);for(let j=n(y-E-d);j<=n(y+E);j++)for(let i=n(x-R);i<=n(x+R);i++){const o=i>=0&&j>=0&&O.map.get(i+j*64);if(o)ctx.drawImage(o.c,i*Z-.5,j*Z-.5+d,Z+1,Z+1)}}
 else if(X1>X0&&Y1>Y0){ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(cv_,X0,Y0,X1-X0,Y1-Y0,X0,Y0+Math.round(d*m.d),X1-X0,Y1-Y0);ctx.setTransform(m)}
 const g=ctx.createRadialGradient(x,y+d,R*.35,x,y+d,R);g.addColorStop(0,'rgba(10,5,2,'+.13*p.n*A+')');g.addColorStop(1,'rgba(10,5,2,'+(.35+.12*p.n)*A+')');ctx.fillStyle=g;ctx.fillRect(x-R,y-E,R*2,E*2+d);ctx.strokeStyle='rgba(0,0,0,'+.45*A+')';ctx.lineWidth=d*.7;ctx.beginPath();ctx.ellipse(x,y+d*1.25,R,E,0,Math.PI*1.02,Math.PI*1.98);ctx.stroke();ctx.restore();
 if(im.complete&&im.naturalWidth&&p.n){ctx.save();ctx.globalAlpha=A;ctx.drawImage(im,(p.n-1)*640,0,640,424,x-321*k,y-200*k,640*k,424*k);ctx.restore()}
 // vòng nứt của hệ trên đáy hố; khí trắng thì chỉ có khe sáng
 const q=R*.74/250,nut=p.el&&!p.auto&&acI('nut-'+p.el),u=Math.min(1,p.n/2)*A*Math.min(1,.55+p.ep*2);if(nut&&nut.complete&&nut.naturalWidth){const w=1+.05*Math.exp(-p.ep*5);ctx.save();ctx.globalAlpha=u*(.82+.18*Math.sin(t0*7));ctx.drawImage(nut,x-320*q*w,y+d-252*q*w,640*q*w,450*q*w);if(p.el!=='am'&&!tuNhe()){ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=.25+.2*Math.sin(t0*9);ctx.drawImage(nut,x-320*q*w,y+d-252*q*w,640*q*w,450*q*w)}ctx.restore()}
  else if(!p.auto){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba('+c+','+(.4+.25*Math.sin(t0*6))*A+')';ctx.lineWidth=2.4;const r=R*.74;ctx.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,z=1+(acNg(p.s,i%40)-.5)*.08;ctx[i?'lineTo':'moveTo'](x+Math.cos(a)*r*z,y+d+Math.sin(a)*r*AC_E*z)}ctx.stroke();for(let i=0;i<12;i++){const a=i/12*TAU+acNg(p.s,i)*.4;let X=x+Math.cos(a)*r,Y=y+d+Math.sin(a)*r*AC_E;ctx.beginPath();ctx.moveTo(X,Y);for(let j=1;j<4;j++){const z=a+(acNg(p.s,i*4+j)-.5)*1.2,l=10+acNg(p.s,i+j*9)*14;X+=Math.cos(z)*l;Y+=Math.sin(z)*l*AC_E;ctx.lineTo(X,Y)}ctx.stroke()}ctx.restore()}
 acSong(p)}
// sóng chấn mỗi đợt
function acSong(p){const x=p.x,y=p.y,R=p.R;if(p.ep<.42){const s=acI('chan'),f=Math.min(3,p.ep/.105|0),Z=R*2.5;if(s.complete&&s.naturalWidth){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.9;ctx.drawImage(s,f*448,0,448,448,x-Z/2,y-Z*.555*1.05,Z,Z*1.05);ctx.restore()}}}
{const _=drawKPGround;drawKPGround=function(){if(!SG)for(const p of AC_ALL)acHo(p);_()}}
// khí ép từ trời xuống, đất đá văng: vẽ trên cùng
const ACN={};function acNhuom(c){const im=acI('ep');if(!im.complete||!im.naturalWidth)return null;if(!ACN[c]){const v=document.createElement('canvas');v.width=im.naturalWidth;v.height=im.naturalHeight;const g=v.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.6;g.fillStyle=c;g.fillRect(0,0,v.width,v.height);ACN[c]=v}return ACN[c]}
function acKhi(){const S=HGS,p=ACP[ACP.length-1];
 if(S&&S.ph==='treo'&&S.t>.35&&!HG2[S.k]){const n=p&&!p.tan?p.n:0,im=acNhuom(HG_C[hgE()[0]||'trang']),R=HG_R[S.k]*1.3,k=R/186,u=Math.min(1,(S.t-.35)*1.6),y=S.y+acSau(S.x,S.y),c=HG_C[hgE()[0]||'trang'];if(im){ctx.save();ctx.globalCompositeOperation='lighter';const W=448*k,H=W*1.12,a=[.36,.36,.34,.32][n]*u,f=(t0*9|0)%2&&n?n-1:n;ctx.globalAlpha=a*(.85+.15*Math.sin(t0*17));ctx.drawImage(im,f*448,0,448,448,S.x-W/2,y-H*.826,W,H);if(hgE()[0]){glow(hexRgb(c),S.x,y-H*.4,W*.42,H*.5,.12+.06*n)}ctx.restore()}}
 for(const q of ACP)if(!q.an&&q.ep<.62){const im=acI('da');if(im.complete&&im.naturalWidth){const f=Math.min(3,q.ep/.155|0),Z=q.R*2.08*(1+.12*q.ep);ctx.save();ctx.globalAlpha=q.ep>.45?Math.max(0,(.62-q.ep)/.17):1;ctx.drawImage(im,f*448,0,448,448,q.x-Z/2,q.y-Z*.62,Z,Z);ctx.restore()}}}
{const _=drawKP;drawKP=function(){acKhi();_()}}
