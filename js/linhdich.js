// Trúc Cơ: linh khí trong đan điền hoá dịch. Lượng nước theo tu vi thật: vừa lên Sơ Kỳ chỉ là một vũng nhỏ dưới đáy, Đỉnh Phong viên mãn mới gần đầy.
// Dùng ở ba chỗ: cảnh hoá dịch lúc đột phá, màn nội thị, ô nhỏ trong bảng Linh Căn. Từ Trúc Cơ, kinh mạch khép lại, bảng bên phải chuyển sang pháp khiếu.
const LD_0=.13,LD_1=.94,ldCao=(f=ddFill())=>LD_0+(LD_1-LD_0)*Math.max(0,Math.min(1,f));   // chiều cao mặt nước / đường kính đan điền
const LD_D=['Linh khí đã hoá dịch, mới chỉ là một vũng nhỏ dưới đáy đan điền.','Linh dịch dâng lên thành hồ, sóng khẽ vỗ thành đan điền.','Hồ linh dịch sâu quá nửa đan điền, mặt nước nặng và lặng.','Linh dịch gần ngập đan điền, mỗi giọt nặng như thuỷ ngân.','Linh dịch đầy ắp. Bước sau là ngưng dịch kết đan.'];
const ldMau=(p,s=1)=>{const L=(P.root?P.root.el:[]).map(k=>hexRgb(ELI[k].c).toString().split(',').map(Number));if(!L.length)L.push([140,220,255]);return L.map(c=>'rgba('+c.map((v,i)=>Math.round((v+([190,238,255][i]-v)*p)*s))+',')};
function ldDai(q,L,a,lech=0){const n=L.length;if(n===1){q.addColorStop(0,L[0]+a+')');return q}for(let i=0;i<=n*2;i++){const u=i/(n*2),v=((u+lech)%1+1)%1*n,k=v|0,m=v-k,A=L[k%n],B=L[(k+1)%n];q.addColorStop(u,m<.5?A+a+')':B+a+')')}return q}
// mặt nước trong cầu tâm (X,Y) bán kính R · h chiều cao 0..1 · son: độ sóng sánh · giot: có giọt ngưng từ khí rơi xuống
function ldNuoc(g,X,Y,R,h,t,son=0,giot=0){if(h<=.002)return;const ys=Y+R-2*R*h,dy=ys-Y,c=Math.sqrt(Math.max(0,R*R-dy*dy)),ry=c*.17,ng=Math.sin(t*1.1)*.008+Math.sin(t*7)*son*.07,D=ldMau(.12,.85),S=ldMau(.3),B=ldMau(.7);
 g.save();g.beginPath();g.arc(X,Y,R,0,7);g.clip();
 // ánh nước hắt lên thành đan điền
 g.globalCompositeOperation='lighter';{const q=g.createRadialGradient(X,ys,c*.1,X,ys,c*1.25);q.addColorStop(0,S[0]+'.30)');q.addColorStop(1,S[S.length-1]+'0)');g.fillStyle=q;g.fillRect(X-R,ys-R,2*R,2*R)}
 g.globalCompositeOperation='source-over';g.translate(X,ys);g.rotate(ng);
 // thân nước
 const than=()=>{g.beginPath();g.moveTo(-c,0);g.ellipse(0,0,c,ry,0,Math.PI,0,true);g.lineTo(R*1.1,0);g.lineTo(R*1.1,2*R);g.lineTo(-R*1.1,2*R);g.lineTo(-R*1.1,0);g.closePath()};
 g.fillStyle='rgba(20,104,146,.86)';than();g.fill();g.fillStyle=ldDai(g.createLinearGradient(-c,0,c,0),D,.3,Math.sin(t*.25)*.12);than();g.fill();
 {const sau=2*R*h,q=g.createLinearGradient(0,0,0,sau);q.addColorStop(0,'rgba(170,240,255,.42)');q.addColorStop(.35,'rgba(90,200,235,.08)');q.addColorStop(1,'rgba(2,14,34,.62)');g.fillStyle=q;than();g.fill();
  // vân sáng lay động trong lòng nước
  g.save();than();g.clip();g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=0;i<7;i++){const u=(i+.5)/7,y=ry*.9+sau*.8*u,w=c*(1-u*.45);g.strokeStyle=B[i%B.length]+(.26-.2*u)+')';g.lineWidth=Math.max(.6,R*.008);g.beginPath();for(let j=0;j<=14;j++){const x=-w*.75+w*1.5*j/14,z=y+Math.sin(j*.9+t*1.5+i*2.1)*R*.014+Math.sqrt(Math.max(0,1-(x/c)**2))*ry*.5;g[j?'lineTo':'moveTo'](x,z)}g.stroke()}
  for(let i=0;i<9;i++){const u=(t*.16+i*.381)%1,x=Math.sin(i*2.7)*c*.62,y=sau*(1-u);if(y<ry)continue;g.globalAlpha=Math.sin(u*Math.PI)*.8;g.fillStyle='#eaffff';g.beginPath();g.arc(x+Math.sin(t*2+i)*R*.012,y,R*(.006+.004*(i%3)),0,7);g.fill()}g.restore()}
 // mặt nước
 g.save();g.beginPath();g.ellipse(0,0,c,ry,0,0,7);g.clip();{const q=g.createLinearGradient(0,-ry,0,ry);q.addColorStop(0,'rgba(28,112,150,.9)');q.addColorStop(1,'rgba(96,206,232,.92)');g.fillStyle=q}g.fillRect(-c,-ry,2*c,2*ry);g.save();g.scale(1,ry/c);
 // linh khí từng thuộc tính còn tan dở: dải màu mềm cuốn trong nước
 g.lineCap='round';for(let i=0;i<S.length*2;i++){const a=t*.3+i*Math.PI/S.length,r=c*(.42+.22*(i%2));for(const [w,al] of [[.34,.10],[.2,.14],[.09,.22]]){g.strokeStyle=S[i%S.length]+al+')';g.lineWidth=c*w;g.beginPath();for(let j=0;j<=10;j++){const b=a+j*.13,z=r*(1-.045*j);g[j?'lineTo':'moveTo'](Math.cos(b)*z,Math.sin(b)*z)}g.stroke()}}
 g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=0;i<13;i++){const y=c*(-.86+.143*i),w=Math.sqrt(Math.max(0,c*c-y*y)),x=Math.sin(i*2.9+t*.35)*w*.55,l=w*(.16+.12*Math.sin(i*1.7+t*.8));g.strokeStyle='rgba(235,255,255,'+(.2+.16*Math.sin(t*1.6+i*1.3))+')';g.lineWidth=c*.045;g.beginPath();for(let j=0;j<=8;j++){const u=j/8*2-1;g[j?'lineTo':'moveTo'](x+l*u,y+Math.sin(u*3+t*2+i)*c*.03)}g.stroke()}
 {const q=g.createRadialGradient(-c*.25,-c*.35,0,-c*.25,-c*.35,c*.75);q.addColorStop(0,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(-c,-c,2*c,2*c)}
 const vong=(u,x)=>{if(u<=0||u>=1)return;for(let k=0;k<2;k++){g.strokeStyle='rgba(245,255,255,'+(1-u)*(k?.35:.75)+')';g.lineWidth=Math.max(.8,c*.022*(1-u));g.beginPath();g.arc(x,0,Math.max(.1,c*(.05+.75*u)*(k?.6:1)),0,7);g.stroke()}};
 const T=2.6,gi=Math.floor(t/T),gu=t/T-gi,gx=Math.sin(gi*2.3)*c*.4;if(giot)vong((gu-.5)/.45,gx);if(son>.02)for(let k=0;k<3;k++)vong(((t*1.1+k/3)%1),0);
 g.restore();g.restore();
 g.strokeStyle='rgba(225,252,255,.8)';g.lineWidth=Math.max(.8,R*.009);g.beginPath();g.ellipse(0,0,c*.995,ry,0,0,Math.PI);g.stroke();g.strokeStyle='rgba(225,252,255,.32)';g.beginPath();g.ellipse(0,0,c*.995,ry,0,Math.PI,2*Math.PI);g.stroke();
 if(giot&&gu>.2&&gu<.5){const v=(gu-.2)/.3;ldGiot(g,gx,-R*.62*(1-v*v),R*.034,t,S,1+.5*v)}
 g.restore();
 // viền kính phản sáng dưới đáy
 g.save();g.globalCompositeOperation='lighter';g.strokeStyle=B[0]+'.35)';g.lineWidth=R*.014;const a0=Math.asin(Math.min(1,dy/R));g.beginPath();g.arc(X,Y,R*.985,a0+.06,Math.PI-a0-.06);g.stroke();g.restore()}
// một giọt linh dịch tròn, bóng
function ldGiot(g,x,y,r,t,S,dai=1){g.save();g.translate(x,y);const w=1+.06*Math.sin(t*9);g.scale(w/Math.sqrt(dai),dai/w);
 g.globalCompositeOperation='lighter';{const q=g.createRadialGradient(0,0,r*.6,0,0,r*2.2);q.addColorStop(0,S[0]+'.45)');q.addColorStop(1,S[0]+'0)');g.fillStyle=q;g.beginPath();g.arc(0,0,r*2.2,0,7);g.fill()}
 g.globalCompositeOperation='source-over';g.beginPath();g.arc(0,0,r,0,7);g.fillStyle='rgba(34,140,184,.95)';g.fill();g.fillStyle=ldDai(g.createLinearGradient(-r,-r*.4,r,r*.4),S,.36,t*.12);g.fill();
 {const q=g.createRadialGradient(0,-r*.1,r*.35,0,0,r);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.75,'rgba(4,16,30,.28)');q.addColorStop(1,'rgba(225,252,255,.75)');g.fillStyle=q;g.fill()}
 g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.ellipse(-r*.36,-r*.42,r*.24,r*.13,-.7,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(r*.4,r*.45,r*.08,0,7);g.fill();g.restore()}
// khí còn sót lại lơ lửng trên mặt nước
const ldKhi=(g,X,Y,R,t,a)=>{if(a<=.01)return;g.save();g.globalAlpha=a;ddGas(g,X,Y,R,.15,t,.82,-.24);g.restore()};
function ldNgam(g,X,Y,R,t){ldKhi(g,X,Y,R,t,.3*(1-ddFill()));ldNuoc(g,X,Y,R,ldCao(),t,0,1)}
// ===== cảnh hoá dịch: 0–2,5 khí cuộn và co ép · 2,5 ngưng thành giọt · 3,7–4,2 giọt rơi · sau đó thành vũng nước nhỏ =====
const LD_T=8.4,LD_E={kn:2.5,roi:3.65,cham:4.15};
function ldCanh(g,X,Y,Z,R,o,dt){const t=o.t,E=LD_E,h1=ldCao(0),S=ldMau(.35);if(o.ev<1&&t>E.kn){o.ev=1;SFX.play('voidOpen')}if(o.ev<2&&t>E.cham){o.ev=2;SFX.play('ascend');NTP.classList.add('sh');o.hat=[];const ys=Y+R-2*R*h1;for(let i=0;i<46;i++){const a=-Math.PI/2+(Math.random()-.5)*2.1,v=R*(1.1+Math.random()*2.1);o.hat.push([X+(Math.random()-.5)*R*.2,ys,Math.cos(a)*v*.62,Math.sin(a)*v,R*(.008+Math.random()*.018)])}}
 g.save();g.beginPath();g.arc(X,Y,R*1.01,0,7);g.clip();
 const ep=smo((t-.4)/2),tan=smo((t-E.kn)/.8);o.rt=(o.rt||0)+dt*(1+9*ep*(1-tan));
 if(t<E.kn+.8){g.save();g.beginPath();g.arc(X,Y,R*(1-.72*ep)*.97,0,7);g.clip();ddGas(g,X,Y,R,3,o.rt,(1-.72*ep)*(1-.5*tan)||.01,.8*ep*(1-tan));if(ep>.3)ddGas(g,X,Y,R,2,-o.rt*1.3,(1-.8*ep)*(1-.5*tan)||.01,.5*ep*(1-tan));g.restore()}
 if(t>E.kn)ldKhi(g,X,Y,R,t,.3*smo((t-E.kn)/1.2));
 // sợi khí bị hút vào tâm
 if(t>.5&&t<E.kn+.3){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=0;i<30;i++){const u=(t*.6+i*.137)%1,al=Math.sin(u*Math.PI)*Math.min(1,(t-.5)*2);g.strokeStyle=S[i%S.length]+'1)';for(let j=0;j<7;j++){const f=v=>{const r=R*(.08+.92*Math.pow(1-v,1.3)),a=i*2.4+v*v*4.6;return [X+Math.cos(a)*r,Y+Math.sin(a)*r]},v=u-j*.035;if(v<.035)break;const A=f(v),B2=f(v-.035);g.globalAlpha=al*.62*(1-j/7);g.lineWidth=R*.017*(1-j/8);g.beginPath();g.moveTo(...A);g.lineTo(...B2);g.stroke()}}g.restore()}
 const lo=smo((t-E.kn+.25)/.7),q=Math.max(0,(t-E.roi)/(E.cham-E.roi)),rg=R*.185*lo,yd=Y+R-2*R*h1;
 if(t>E.cham){const u=t-E.cham;ldNuoc(g,X,Y,R,h1*(1-Math.pow(1-Math.min(1,u/.9),3)),t,Math.max(0,1-u/2.4),u>2.4?1:0)}
 if(lo>0&&t<E.cham)ldGiot(g,X,Y+(yd-Y)*q*q,rg*(1+.05*Math.sin(t*11)*(1-q)),t,S,1+.35*q);
 if(o.hat){g.save();g.globalCompositeOperation='lighter';o.hat=o.hat.filter(p=>{p[3]+=R*5.2*dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;if(p[1]>yd+R*.03)return 0;g.fillStyle=(p[4]*1e4|0)%3?'rgba(120,220,245,.9)':S[(p[4]*1e4|0)%S.length]+'.9)';g.beginPath();g.arc(p[0],p[1],p[4],0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(p[0]-p[4]*.3,p[1]-p[4]*.3,p[4]*.4,0,7);g.fill();return 1});g.restore()}
 for(const [t0_,L,m] of [[E.kn,.7,1],[E.cham,.8,.6]]){const u=(t-t0_)/L;if(u>0&&u<1){const y=m<1?yd:Y;g.save();g.globalCompositeOperation='lighter';const r=R*(.2+.9*smo(u)),z=g.createRadialGradient(X,y,0,X,y,r);z.addColorStop(0,'rgba(240,255,255,'+.75*(1-u)*m+')');z.addColorStop(1,S[S.length-1]+'0)');g.fillStyle=z;g.fillRect(X-R*1.1,y-R*1.4,R*2.2,R*2.8);g.restore()}}
 g.restore();if(t<E.kn)ddPulse(g,X,Y,Z,[smo((t-.1)/1.2),smo((t-.6)/1.2),smo((t-1.1)/1.2)],Math.min(1,t*2)*(1-smo((t-2.1)/.4)),t*.13)}
function ldMo(xong){ntOpen({hoa:1,T:LD_T,done:()=>setTimeout(xong,350),pre:'Đột phá Trúc Cơ',title:'Khí Hoá Dịch',sub:'Khí đầy đan điền bị ép lại, chỉ còn một vũng linh dịch nhỏ. Mới là Sơ Kỳ.<br><em>Kinh mạch khép lại, từ nay khai mở pháp khiếu.</em>'})}
// ===== bảng bên phải ở Trúc Cơ: pháp khiếu thay cho kinh mạch =====
function khTom(){const n=khSo(),cap=KH_CAP[P.lv-13],K=khTong()||{a:0},D=ST.kd||0,L=khS().m?khLoai():null,m=KM.filter(x=>kmLv(x.k)>=3).length,co=kmN()>0;let s='';if(L)for(let i=0;i<101;i++)if(khMo(i)){const [x,y]=KH_D[i],c=i>98?KH_AN[i].c:KH_L[L[i][0]][5];s+='<circle cx="'+(100+x)+'" cy="'+y+'" r="'+(i>98?4:2.3)+'" fill="'+c+'" style="filter:drop-shadow(0 0 2px '+c+')"/>'}
 const h=ldCao(),y=172+9-18*h,c='#4cc0e6';s='<circle cx="100" cy="172" r="9.6" fill="#071a24" stroke="#d9ae58" stroke-width="1"/><clipPath id="ldC"><circle cx="100" cy="172" r="9"/></clipPath><rect clip-path="url(#ldC)" x="90" y="'+y+'" width="20" height="20" fill="'+c+'"/>'+s;
 $('kmF').innerHTML=kmFigure('t',s);$('kmL').innerHTML='';
 $('kmI').innerHTML='<div class="kmt"><p class="ef"><em>Linh Khí +'+khP1(K.a)+' · Điểm '+khVN(D)+'</em></p><p>'+(co?'Kinh mạch đã khép, giữ lại phần đã thông ('+m+'/8 mạch viên mãn).':'Kinh mạch đã khép, chưa thông mạch nào.')+'</p></div><button class="kmgo" id="khGo"><b>Khai mở khiếu</b><small>đã mở '+n+' / '+cap+'</small></button>';$('khGo').onclick=khOpen}
