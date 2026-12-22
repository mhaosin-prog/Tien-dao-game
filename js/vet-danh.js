// Vệt đánh: lưỡi liềm sáng quét theo hướng nhân vật nhìn, đổi bên theo từng đòn; đòn cuối lớn và sáng hơn hẳn.
// Tay không trắng ấm, kiếm xanh ngọc, thương dài (đòn 3 là vệt đâm thẳng). Bật thuộc tính nào thì vệt mang màu thuộc tính đó.
const VET=[];let vetArm=0;
const VET_A={right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2};
// r: bán kính, w: độ dày, sp: góc quét (rad), life: giây tồn tại — theo đòn 1, 2, 3
const VET_K={quyen:{c:[255,214,176],r:[78,82,94],w:[19,20,30],sp:[1.8,1.9,2.9],life:[.26,.26,.36]},
 kiem:{c:[130,240,214],r:[78,84,100],w:[14,15,25],sp:[2.1,2.2,3],life:[.26,.27,.36]},
 thuong:{c:[255,196,120],r:[102,106,132],w:[14,16,22],sp:[2.2,2.3,0],life:[.32,.34,.34]}};
const VET_TH={up:[32,0],ur:[6,16],ul:[-6,16],dr:[4,-30],dl:[-4,-30],right:[0,-11],left:[0,-11]};
const vetRgb={};function vetHex(h){return vetRgb[h]||(vetRgb[h]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)))}
function vetColor(d,n){const ks=Object.keys(EL);if(!ks.length)return d;const k=ks[n%ks.length];return k==='am'?[168,96,255]:vetHex(ELI[k].c)}
{const _s=startAtk;startAtk=function(step){_s(step);vetArm=1}}
function vetTick(dt){
 for(let i=VET.length-1;i>=0;i--){VET[i].t+=dt;if(VET[i].t>=VET[i].life)VET.splice(i,1)}
 if(P.atk<=0){vetArm=0;return}
 if(!vetArm||!P.sw)return;vetArm=0;
 const C=curCombo();if(!C)return;const K=VET_K[wType()]||VET_K.quyen,n=Math.min(2,Math.max(0,P.cs)),big=n===2;
 VET.push({t:0,life:K.life[n],a:VET_A[P.dir],dir:P.dir,s:(n===1?-1:1)*(!P.weapon&&P.dir==='down'&&!big?-1:1),r:K.r[n],w:K.w[n],sp:K.sp[n],th:C.thrust?1:0,big,c:vetColor(K.c,n)});
 if(big){const v=V[P.dir];dust(P.x+v[0]*30,P.y-2,5,v[0]*70,v[1]*20,50,1.1);shake(1.6,.1)}
}
{const _u=updatePills;updatePills=function(dt){_u(dt);vetTick(dt)}}
function vetDraw(q){
 const k=q.t/q.life,grow=Math.min(1,k/.38),fade=k<.45?1:1-(k-.45)/.55,x=P.x,y=P.y-44,[r,g,b]=q.c,col=(a,m)=>'rgba('+[r,g,b].map(c=>Math.round(c+(255-c)*m)).join(',')+','+a+')';
 ctx.save();ctx.translate(x,y);
 if(q.th){   // đâm: mũi vệt thẳng lao ra
  const o=VET_TH[q.dir];if(o)ctx.translate(o[0],o[1]);   // khớp với đường mũi thương
  ctx.rotate(q.a);const L=(q.r+30)*(1-(1-grow)*(1-grow)),s=20+L*Math.max(0,k-.35)*.9;
  for(const [w,m,a] of [[q.w,0,.55],[q.w*.5,.55,.8],[q.w*.2,1,.95]]){ctx.fillStyle=col(a*fade,m);ctx.beginPath();ctx.moveTo(s,0);ctx.lineTo(L*.72,-w/2);ctx.lineTo(L,0);ctx.lineTo(L*.72,w/2);ctx.fill()}
  ctx.restore();return}
 ctx.scale(1,.88);const N=gfxFx()?22:12,R=q.r*(.9+.12*grow),A0=q.a-q.s*q.sp/2,A1=A0+q.s*q.sp*(1-(1-grow)*(1-grow));
 // góc trên màn hình bị ép dẹt theo trục dọc nên dùng thẳng góc của hướng nhìn
 const cres=(wd,off,style)=>{ctx.fillStyle=style;ctx.beginPath();for(let i=0;i<=N;i++){const u=i/N,a=A0+(A1-A0)*u;ctx.lineTo(Math.cos(a)*(R+off),Math.sin(a)*(R+off))}
  for(let i=N;i>=0;i--){const u=i/N,a=A0+(A1-A0)*u,f=Math.sin(Math.PI*Math.min(1,u*.86+.07))*(.55+.45*u);ctx.lineTo(Math.cos(a)*(R+off-wd*f),Math.sin(a)*(R+off-wd*f))}ctx.fill()};
 cres(q.w*1.7,3,col(.2*fade,0));cres(q.w,0,col(.62*fade,.15));cres(q.w*.55,-1,col(.8*fade,.6));cres(q.w*.22,-1,'rgba(255,255,255,'+.95*fade*(q.big?1:.85)+')');
 if(gfxFx()&&grow<1){const e=glowImg(q.c.join(',')),s=q.w*.75;ctx.globalAlpha=.55;ctx.globalCompositeOperation='lighter';ctx.drawImage(e,Math.cos(A1)*R-s,Math.sin(A1)*R-s,s*2,s*2)}   // đầu vệt loé sáng
 ctx.restore();
}
// quay lưng: vệt ở phía trước nhân vật nên vẽ sau lưng áo; các hướng khác vẽ đè lên
{const _b=elemBack;elemBack=function(){_b();for(const q of VET)if(q.dir[0]==='u')vetDraw(q)}}
{const _f=elemFront;elemFront=function(){_f();for(const q of VET)if(q.dir[0]!=='u')vetDraw(q)}}
