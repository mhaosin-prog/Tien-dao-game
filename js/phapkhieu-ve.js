// Hình vẽ của bảng Pháp Khiếu (luật chơi ở phapkhieu.js).
// Khiếu chưa mở không vẽ gì. Phát tán: linh khí màu linh căn chảy trong thân, thoát ra da, rồi một khiếu cộng hưởng hiện ra.
// Hình giới bích, sao khiếu: assets/truc-co/khieu.webp (5 cột loại × 6 hàng: nguyên, nứt, sắp vỡ, đã mở, khiếu ẩn, chưa dò). Linh dịch: linh-trieu.webp (đầu rồng nước, va đập, phá vỡ, rót đầy).
// Đan điền là hồ linh dịch, mực nước đúng bằng tu vi đang có. Xung kích: nước cuộn thành ba đợt sóng đập vào giới bích, hồ cạn dần.
const KH_DOT=[1,1.55,2.15],KH_VO=2.15;
const khO=(g,c,h,x,y,S)=>{const i=tcI('khieu');if(!i)return 0;g.drawImage(i,c*144,h*144,144,144,x-S/2,y-S/2,S,S);return 1};
const khN4=(g,c,h,x,y,S,ax=.5,ay=.5)=>{const i=tcI('linh-trieu');if(!i)return 0;g.drawImage(i,c*256,h*256,256,256,x-S*ax,y-S*ay,S,S);return 1};
function khKhung(now){
 if(khP.hidden){KHW.run=0;return}
 const dt=Math.min(.05,(now-KHW.l)/1000);KHW.l=now;KHW.t+=dt;
 const cw=khCv.clientWidth,ch=khCv.clientHeight,R=Math.min(2,devicePixelRatio||1);
 if(khCv.width!==Math.round(cw*R)||khCv.height!==Math.round(ch*R)){khCv.width=Math.round(cw*R);khCv.height=Math.round(ch*R)}
 const g=khCv.getContext('2d'),k=Math.min(cw/214,ch/236),ox=(cw-200*k)/2,oy=2*k,t=KHW.t,f=KHW.fx,Do=f&&f.k==='do',Dh=f&&f.k==='danh',o=khS(),TAU=6.2832;
 KHW.k=k;KHW.ox=ox;KHW.oy=oy;{const q=cw+'x'+ch;if(KHW.nenK!==q){KHW.nenK=q;khNen()}}g.setTransform(R,0,0,R,0,0);g.clearRect(0,0,cw,ch);
 let sx=0,sy=0;
 if(Dh)KH_DOT.forEach((d,q)=>{if(f.t>d&&f.t<d+.3){const m=(d+.3-f.t)*(q===2?f.kq.vo?30:14:8)*f.luc;sx=(Math.random()-.5)*m;sy=(Math.random()-.5)*m}});
 g.translate(ox+sx,oy+sy);g.scale(k,k);
 const quang=(x,y,r,c,a)=>{if(!(a>0)||!(r>0))return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=Math.min(1,a);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=1};
 const vong=(x,y,r,c,w,a)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.globalAlpha=1};
 const n=khSo(),toa=Do?Math.min(1,f.t/.8)*Math.min(1,Math.max(0,(3.3-f.t)/.9)):0,EC=P.root?P.root.el.map(q=>ELI[q].c):['#7ff0cf'];
 // ===== nền: vầng sáng, vòng đạo, đài Đạo Cơ của chính mình =====
 quang(100,112,122,'rgba(70,180,165,.5)',.16+.3*n/99+.4*toa);
 {const S=tcI('dao-co-'+(P.dc|0));if(S){g.globalAlpha=.62;g.drawImage(S,-8,196-216*.45,216,216);g.globalAlpha=1}}
 // ===== linh khí thoát ra khỏi da =====
 g.globalCompositeOperation='lighter';
 if(Do&&f.t>.45&&f.t<2.3)for(let j=0;j<4;j++){const [dx,y]=KH_D[(Math.random()*99)|0],a=Math.atan2(y-120,dx)+(Math.random()-.5)*.9;KHW.khi.push({x:100+dx,y,vx:Math.cos(a)*(13+Math.random()*24),vy:Math.sin(a)*(13+Math.random()*24)-9,t:0,D:1+Math.random()*.9,c:EC[(Math.random()*EC.length)|0],s:3+Math.random()*6})}
 for(let i=KHW.khi.length-1;i>=0;i--){const h=KHW.khi[i];h.t+=dt;if(h.t>h.D){KHW.khi.splice(i,1);continue}const u=h.t/h.D;h.x+=(h.vx+Math.sin(h.t*4+h.s)*9)*dt;h.y+=(h.vy+Math.cos(h.t*3+h.s)*6)*dt;quang(h.x,h.y,h.s*(.7+u*1.3),h.c,.42*Math.sin(u*Math.PI))}
 if(Do)for(let j=0;j<3;j++){const u=(f.t-.5-j*.5)/1.3;if(u>0&&u<1){g.save();g.translate(100,118);g.scale(1+u*.42,1+u*.42);g.translate(-100,-118);g.strokeStyle=EC[j%EC.length];g.globalAlpha=(1-u)*.5;g.lineWidth=1.8*(1-u)+.3;g.stroke(khThan);g.stroke(khDau);g.restore()}}
 g.globalCompositeOperation='source-over';g.globalAlpha=1;
 // ===== thân: ngọc trong, viền sáng, khí chảy bên trong =====
 g.save();g.shadowColor=toa>0?EC[0]:'rgba(120,235,205,.75)';g.shadowBlur=(9+12*toa)*k;
 {const B=g.createLinearGradient(0,4,0,214);B.addColorStop(0,'rgba(20,58,62,.96)');B.addColorStop(.55,'rgba(9,32,38,.97)');B.addColorStop(1,'rgba(5,19,25,.98)');g.fillStyle=B;g.fill(khThan,'evenodd');g.fill(khDau)}g.restore();
 g.save();{const q=new Path2D(khThan);q.addPath(khDau);g.clip(q,'evenodd')}g.globalCompositeOperation='lighter';
 quang(86,60,70,'rgba(120,220,205,.28)',.8);quang(100,168,58,'rgba(90,190,255,.34)',.65+.35*toa);
 for(let i=0;i<9;i++){const u=(t*.05+KHW.dc0*.2+i/9)%1,a=i*2.4;quang(100+Math.sin(a+t*.3)*(14+u*46),196-u*190,17,i%3?'rgba(80,200,190,.5)':EC[i%EC.length],.24*Math.sin(u*Math.PI)*(1+toa*1.8))}
 if(Do&&f.t<2.6){const u=Math.min(1,f.t/1.1);for(let i=0;i<42;i++){const m=(i*7+1)%99,v=Math.max(0,Math.min(1,u*1.5-(i%7)*.07));if(v<=0)continue;const q=khCat(khDuong(m),v);quang(100+q[0],q[1],4.4,EC[i%EC.length],.62*(1-Math.max(0,f.t-1.9)/.7))}}
 g.restore();g.strokeStyle='rgba(175,250,228,.62)';g.lineWidth=.75;g.stroke(khThan);g.stroke(khDau);
 // ===== khiếu đã mở: sao trong thân, nối nhau thành chòm =====
 const MO=[];for(let i=0;i<101;i++)if(khMo(i)&&!(Dh&&f.i===i&&f.t<KH_VO+1.2))MO.push(i);
 g.globalCompositeOperation='lighter';
 for(let a=1;a<MO.length;a++){const [x1,y1]=KH_D[MO[a]];let b=-1,m=26;for(let c=0;c<a;c++){const d=Math.hypot(KH_D[MO[c]][0]-x1,KH_D[MO[c]][1]-y1);if(d<m){m=d;b=c}}if(b<0)continue;const [x2,y2]=KH_D[MO[b]];g.strokeStyle='rgba(200,250,240,.8)';g.lineWidth=.45;g.globalAlpha=.26+.12*Math.sin(t*1.7+a);g.beginPath();g.moveTo(100+x1,y1);g.lineTo(100+x2,y2);g.stroke()}g.globalAlpha=1;
 for(const i of MO){const [dx,y]=KH_D[i],x=100+dx,an=i>98,L=an?5:khLoai()[i][0],c=an?KH_AN[i].c:KH_L[L][5],z=(an?2.6:1.25+L*.32)*(1+.14*Math.sin(t*2.1+i*1.3)),l=z*(L>2?2.6:1.7),w=z*.17;quang(x,y,z*3.4,c,.42);
  g.globalAlpha=.86+.14*Math.sin(t*2.1+i*1.3);if(an?khO(g,i===99?1:3,4,x,y,i===99?25:22):khO(g,L,3,x,y,8.6+L*1.7)){g.globalAlpha=1;continue}
  g.fillStyle='#fff';g.globalAlpha=.95;g.beginPath();g.moveTo(x,y-l);g.quadraticCurveTo(x+w,y-w,x+l*.8,y);g.quadraticCurveTo(x+w,y+w,x,y+l);g.quadraticCurveTo(x-w,y+w,x-l*.8,y);g.quadraticCurveTo(x-w,y-w,x,y-l);g.fill();g.globalAlpha=1}
 g.globalCompositeOperation='source-over';
 // ===== đan điền: hồ linh dịch =====
 let muc=P.exp/expNeed();
 if(Dh){const u=Math.max(0,Math.min(1,(f.t-.25)/1.75)),x=f.e0-f.chi*u;muc=(f.t<2.4?x:x+(P.exp-x)*Math.min(1,(f.t-2.4)/.5))/expNeed()}
 muc=Math.max(0,Math.min(1,muc));KHW.muc+=(muc-KHW.muc)*Math.min(1,dt*(Dh?14:5));
 {const cx=100,cy=173,r=14.5,mu=KHW.muc,sg=Dh&&f.t<2.3?1.9:Do?1.3:.7,yy=cy+r-2*r*(.06+.88*mu);quang(cx,cy,r*2.1,'rgba(90,190,255,.55)',.55+.3*mu);
  g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.fillStyle='rgba(4,16,30,.92)';g.fill();g.clip();
  for(const [ph,al,dy] of [[1.7,.5,-1],[0,.95,0]]){g.beginPath();g.moveTo(cx-r-1,cy+r+1);for(let x=-r-1;x<=r+1;x+=1.2)g.lineTo(cx+x,yy+dy+Math.sin(x*.42+t*3.1+ph)*sg+Math.sin(x*.2-t*2.2+ph)*sg*.6);g.lineTo(cx+r+1,cy+r+1);const W=g.createLinearGradient(0,yy-2,0,cy+r);W.addColorStop(0,'#d6fbff');W.addColorStop(.16,'#62cdfb');W.addColorStop(1,'#154aa8');g.globalAlpha=al;g.fillStyle=W;g.fill()}
  g.globalAlpha=.8;g.fillStyle='#eaffff';if(mu>.06)for(let i=0;i<5;i++){const u=(t*.5+i*.23)%1;if(u<.95){g.beginPath();g.arc(cx+Math.sin(i*2.6+t)*r*.6,cy+r-u*(cy+r-yy),.5+.35*(i%2),0,TAU);g.fill()}}
  g.restore();g.globalAlpha=1;if(!khO(g,4,4,cx,cy,r*2*144/104)){vong(cx,cy,r,'rgba(210,248,255,.85)',.8,1);g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=1.1;g.beginPath();g.arc(cx,cy,r-2.4,3.5,4.4);g.stroke()}}
 // ===== giới bích =====
 const gioi=(i,hien)=>{const [dx,y]=KH_D[i],x=100+dx,an=i>98,st=o.m[i]||'0',dang=Dh&&f.i===i,biet=an||(dang?f.t>KH_DOT[0]||f.biet:st!=='0'),c=an?KH_AN[i].c:biet?KH_L[khLoai()[i][0]][5]:'#cfeee6',r=(an?8:6.6)*hien;quang(x,y,r*3,c,.42*hien+.12*Math.sin(t*3));
  let nu=i<99?Math.min(1,(o.n[i]||0)/khCan(i)):0;if(dang){const p1=f.kq.vo?1:Math.min(1,f.nu0+f.a/khCan(i));nu=f.nu0+(p1-f.nu0)*KH_DOT.filter(d=>f.t>d).length/3;if(!f.kq.vo&&f.t>2.45)nu+=(f.kq.da-nu)*Math.min(1,(f.t-2.45)/.6)}
  {const L=an?0:khLoai()[i][0],S=r*2*144/104,rung=dang?.35*Math.sin(f.t*60)*(KH_DOT.some(d=>f.t>d&&f.t<d+.25)?1:0):0;g.globalAlpha=Math.min(1,hien*1.05);
   if(an?khO(g,i===99?0:2,4,x+rung,y,S):biet?khO(g,L,nu>.55?2:nu>.02?1:0,x+rung,y,S):khO(g,0,5,x+rung,y,S)){g.globalAlpha=1;if(biet||nu<=.02||an)return}g.globalAlpha=1}
  g.save();g.translate(x,y);const q=g.createRadialGradient(-r*.3,-r*.35,.3,0,0,Math.max(.4,r));q.addColorStop(0,'rgba(255,255,255,.8)');q.addColorStop(.35,'rgba(130,200,205,.55)');q.addColorStop(1,'rgba(14,40,52,.92)');g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();vong(0,0,r,c,1.1,1);
  g.rotate(t*.5);g.lineWidth=.5;g.strokeStyle=c;g.globalAlpha=.75*hien;for(const m of [.62,.84]){g.beginPath();for(let j=0;j<=6;j++){const a=j*TAU/6+(m>.7?.52:0);g[j?'lineTo':'moveTo'](Math.cos(a)*r*m,Math.sin(a)*r*m)}g.stroke()}g.restore();g.globalAlpha=1;
  if(nu>.02){g.strokeStyle='#fff';g.lineWidth=.6;const m=3+Math.round(nu*6);for(let j=0;j<m;j++){const a=j*2.4+i;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a+.35)*r*.45,y+Math.sin(a+.35)*r*.45);g.lineTo(x+Math.cos(a-.1)*r*(.55+nu*.45),y+Math.sin(a-.1)*r*(.55+nu*.45));g.stroke()}}};
 for(const i of khNut())if(!(Dh&&f.i===i))gioi(i,KHW.sel===i?1:.62);
 if(KHW.sel>=0&&!f&&!KHW.che){const [dx,y]=KH_D[KHW.sel];g.setLineDash([3,2.2]);g.lineDashOffset=-t*7;vong(100+dx,y,(KHW.sel>98?11.5:khMo(KHW.sel)?6:10)+.6*Math.sin(t*4),'#fff3c0',.8,1);g.setLineDash([])}
 // ===== phát tán: điểm sáng chập chờn khắp thân, rồi một khiếu cộng hưởng hiện ra =====
 if(Do){const t1=f.t;f.t+=dt;KHW.dc0+=dt;const [dx,y]=KH_D[f.i],x=100+dx,c=f.i>98?KH_AN[f.i].c:'#dffcf4';g.globalCompositeOperation='lighter';
  if(f.t>1.1&&f.t<2.5)for(let j=0;j<11;j++){const q=KH_D[(f.i*3+j*17+((f.t*5)|0)*29)%99];quang(100+q[0],q[1],4.5,EC[j%EC.length],.5*Math.sin((f.t*5)%1*Math.PI))}
  if(f.t>1.9&&f.t<3){const u=Math.min(1,(f.t-1.9)/.85);for(let j=0;j<22;j++){const a=j*.62+f.t*5,d=(1-u)*(26+j*1.3);quang(x+Math.cos(a)*d,y+Math.sin(a)*d,2.1,EC[j%EC.length],.85)}}
  if(t1<2.75&&f.t>=2.75){SFX.play('perfect');for(let j=0;j<16;j++){const a=j/16*TAU;KHW.hat.push({x,y,vx:Math.cos(a)*34,vy:Math.sin(a)*34,t:0,D:.6,c,s:0,a})}}
  if(f.t>2.75){const u=Math.min(1,(f.t-2.75)/.6);vong(x,y,6+u*30,c,1.6,1-u)}
  g.globalCompositeOperation='source-over';if(f.t>2.6)gioi(f.i,Math.min(1,(f.t-2.6)/.4));if(f.t>3.4)khXong()}
 // ===== xung kích =====
 if(Dh){const t1=f.t;f.t+=dt;const an=f.i>98,c=an?KH_AN[f.i].c:KH_L[khLoai()[f.i][0]][5],p=f.p||(f.p=khTron(khDuong(f.i))),[dx,y]=KH_D[f.i],x=100+dx;if(f.t<KH_VO||!f.kq.vo)gioi(f.i,1);
  const da=Math.max(0,Math.min(1,(f.t-.2)/.72)),du=Math.max(0,Math.min(1,(f.t-1.95)/.42));   // đầu và đuôi dòng nước
  if(da>0&&du<1){const pts=[],N=30;for(let j=0;j<=N;j++){const u=du+(da-du)*j/N,q=khCat(p,u),q0=khCat(p,Math.max(0,u-.02)),q2=khCat(p,Math.min(1,u+.02)),a=Math.atan2(q2[1]-q0[1],q2[0]-q0[0])+1.5708,song=KH_DOT.reduce((m,d)=>m+Math.exp(-(((u-(f.t-d+.55)/.55)*5.2)**2)),0),w=(1.5+2.1*f.luc)*(1+song*1.15)*(j===N&&da<1?.35:1),lac=Math.sin(u*13-f.t*15)*1.2;pts.push([100+q[0]+Math.cos(a)*lac,q[1]+Math.sin(a)*lac,a,w])}
   const dai=(m,cl,al)=>{g.globalAlpha=al;g.fillStyle=cl;g.beginPath();pts.forEach((q,j)=>g[j?'lineTo':'moveTo'](q[0]+Math.cos(q[2])*q[3]*m,q[1]+Math.sin(q[2])*q[3]*m));for(let j=N;j>=0;j--){const q=pts[j];g.lineTo(q[0]-Math.cos(q[2])*q[3]*m,q[1]-Math.sin(q[2])*q[3]*m)}g.fill();g.globalAlpha=1};
   g.save();g.shadowColor='#5fd8f0';g.shadowBlur=7*k;dai(1.2,'#1d5f86',.8);g.restore();dai(1,'#3f9fc4',.95);dai(.55,'#9fe9f2',.85);
   g.strokeStyle='#f2ffff';g.lineWidth=.7;g.beginPath();pts.forEach((q,j)=>g[j?'lineTo':'moveTo'](q[0]+Math.cos(q[2])*q[3]*.5,q[1]+Math.sin(q[2])*q[3]*.5));g.stroke();
   KH_DOT.forEach((d,q)=>{const u=q?(f.t-d+.55)/.55:(f.t-.2)/.72;if(u<=.12||u>=1.04)return;const w=Math.min(1,u),A0=khCat(p,Math.max(0,w-.05)),A1=khCat(p,w),a=Math.atan2(A1[1]-A0[1],A1[0]-A0[0]),S=(30+12*f.luc)*(q===2?1.22:1);g.save();g.translate(100+A1[0],A1[1]);g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1);g.globalAlpha=Math.min(1,(u-.12)*5);khN4(g,(f.t*12|0)%4,0,0,0,S,.86,.55);g.restore()});
   if(Math.random()<dt*70){const q=pts[(Math.random()*N)|0],s=Math.random()<.5?1:-1;KHW.giot.push({x:q[0]+Math.cos(q[2])*q[3]*s,y:q[1]+Math.sin(q[2])*q[3]*s,vx:Math.cos(q[2])*s*(8+Math.random()*16),vy:Math.sin(q[2])*s*(8+Math.random()*16)-8,t:0,D:.6,r:.5+Math.random()*.7})}}
  KH_DOT.forEach((d,q)=>{if(!(t1<d&&f.t>=d))return;const cuoi=q===2,vo=cuoi&&f.kq.vo;SFX.play(vo?'shatter':cuoi?'hitH':'hit');if(vo)SFX.play(an||f.kq.mot?'grand':'ascend');
   for(let j=0,m=vo?40:14+q*5;j<m;j++){const a=Math.random()*TAU,v=(vo?34:20)+Math.random()*(vo?60:34);KHW.giot.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-14,t:0,D:.55+Math.random()*.5,r:.6+Math.random()*1.1})}
   if(vo)for(let j=0;j<30;j++){const a=Math.random()*TAU,v=30+Math.random()*62;KHW.hat.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,D:.6+Math.random()*.6,c:j%3?c:'#fff',s:1,a})}});
  g.globalCompositeOperation='lighter';KH_DOT.forEach((d,q)=>{if(f.t<=d||f.t>=d+.55)return;const u=(f.t-d)/.55,vo=q===2&&f.kq.vo;{const e=f.t-d,lon=1+f.luc*.25;if(vo){const c4=e<.1?0:e<.24?1:e<.42?2:3,S=(c4===0?70:c4===1?74:66+e*50)*lon;g.globalCompositeOperation='source-over';g.globalAlpha=c4===3?Math.max(0,1-(e-.42)/.13):1;khN4(g,c4,2,x,y,S)}else{const c4=e<.12?1:e<.3?2:3,A0=khCat(p,.94),a=Math.atan2(y-A0[1],dx-A0[0]);g.save();g.translate(x,y);g.globalCompositeOperation='source-over';g.globalAlpha=c4===3?Math.max(0,1-(e-.3)/.25):1;if(c4===1){g.rotate(a);khN4(g,1,1,0,0,46*lon,.64,.5)}else khN4(g,c4,1,0,0,(c4===2?38+e*30:50)*lon);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='lighter'}
   vong(x,y,6+u*(vo?48:20)*(.6+f.luc*.5),vo?'#fff3c4':'#a8ecff',2.4*(1-u)+.4,1-u);quang(x,y,(vo?34:15)*(1-u*.4),vo?'#fff6d8':'#9fe4ff',(1-u)*.9)});g.globalCompositeOperation='source-over';
  if(f.kq.vo&&f.t>KH_VO+.45&&tcI('linh-trieu')){const u=Math.min(1,(f.t-KH_VO-.45)/.75)*3,c4=Math.min(3,u|0),m=u-c4,S=(an?8:6.6)*2*256/150,mo=Math.max(0,1-(f.t-KH_VO-1.25)/.2);g.globalAlpha=mo;khN4(g,c4,3,x,y,S);if(c4<3&&m>.5){g.globalAlpha=(m-.5)*2*mo;khN4(g,c4+1,3,x,y,S)}g.globalAlpha=1}
  else if(f.kq.vo&&f.t>KH_VO+.15&&!tcI('linh-trieu')){const u=Math.min(1,(f.t-KH_VO-.15)/.75),r=an?8:6.6,yy=y+r-2*r*u;g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();g.fillStyle='rgba(6,24,44,.85)';g.fillRect(x-r,y-r,r*2,r*2);g.beginPath();g.moveTo(x-r,y+r);for(let q=-r;q<=r;q+=1)g.lineTo(x+q,yy+Math.sin(q*.9+f.t*11)*.7*(1-u));g.lineTo(x+r,y+r);const W=g.createLinearGradient(0,yy-.1,0,y+r);W.addColorStop(0,'#e8fdff');W.addColorStop(.25,'#6fd2ff');W.addColorStop(1,'#1c57b8');g.fillStyle=W;g.fill();g.restore();vong(x,y,r,c,1,1);if(u>=1)quang(x,y,20,c,.8*Math.max(0,1-(f.t-KH_VO-.9)/.5))}
  const e=$('khTv');if(e)e.textContent=khVN(KHW.muc*expNeed());if(f.t>(f.kq.vo?3.6:3.15))khXong()}
 // ===== giọt nước, mảnh giới bích =====
 for(let i=KHW.giot.length-1;i>=0;i--){const h=KHW.giot[i];h.t+=dt;if(h.t>h.D){KHW.giot.splice(i,1);continue}h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=70*dt;h.vx*=.97;g.globalAlpha=1-h.t/h.D;g.fillStyle='#7fd8ff';g.beginPath();g.arc(h.x,h.y,h.r,0,TAU);g.fill();g.fillStyle='#f4ffff';g.beginPath();g.arc(h.x-h.r*.3,h.y-h.r*.3,h.r*.4,0,TAU);g.fill()}g.globalAlpha=1;
 g.globalCompositeOperation='lighter';for(let i=KHW.hat.length-1;i>=0;i--){const h=KHW.hat[i];h.t+=dt;if(h.t>h.D){KHW.hat.splice(i,1);continue}h.x+=h.vx*dt;h.y+=h.vy*dt;h.vx*=.94;h.vy=h.vy*.94+26*dt;g.globalAlpha=1-h.t/h.D;g.fillStyle=h.c;if(h.s){g.save();g.translate(h.x,h.y);g.rotate(h.a+h.t*7);g.beginPath();g.moveTo(-2.4,-1.4);g.lineTo(2.6,0);g.lineTo(-1.4,1.9);g.fill();g.restore()}else{g.beginPath();g.arc(h.x,h.y,.9,0,TAU);g.fill()}}g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(!KHW.fx&&KHW.sel<0&&!KHW.che&&(KHW.nl=(KHW.nl||0)+dt)>1){KHW.nl=0;khVe()}   // Linh Khí đang hồi: cập nhật số
 requestAnimationFrame(khKhung)}
