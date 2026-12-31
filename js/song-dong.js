// HIỆU ỨNG SỐNG: thay ảnh ghép sẵn bằng từng vật bay riêng. Chiêu đầu tiên: Kiếm Khí Trường Hà.
// Chỉ đổi phần nhìn, không đụng sát thương. sdN: số thanh theo mức đồ họa (thấp, vừa, cao).
const SD_H=[];for(let i=0;i<160;i++)SD_H.push([hashJ(i*3+1),hashJ(i*7+2),hashJ(i*11+5),hashJ(i*17+9)]);
const sdN=n=>Math.round(n*[.42,.7,1][gfxFx()]*(tuNhe()?.7:1)),sdEl=(E,i)=>E[1]&&i%3===1?E[1]:E[0];
// đường sông treo trên trời: uốn lượn, hai đầu vuốt lên
const sdDuong=(X,Y,R,v)=>{const p=v*2-1;return [X+p*R,Y+Math.sin(p*4.2-t0*1.9)*34+Math.sin(p*8.4-t0*3.1)*10-Math.pow(Math.abs(p),3)*46]};
function sdKiem(k,E,i,x,y,S,a,r,o){hgO(k,sdEl(E,i),0,x,y,S,a,Object.assign({r,fy:Math.cos(r)<0},o||{}))}
// treo chiêu: kiếm từ quanh người bay lên nhập dòng, dòng dày dần khi tụ
function sdTreo(S,E,X,Y){for(const e of E)hgI('bach-quyen',e);const R=640,n=sdN(52+40*S.tu),W=54+44*S.tu;
 for(let i=0;i<n;i++){const [a,b,c,d]=SD_H[i],lop=i/n,w=.16+.13*b,v=(t0*w+a)%1,q=sdDuong(X,Y,R,v),z=sdDuong(X,Y,R,v+.012),g=Math.atan2(z[1]-q[1],z[0]-q[0]),o=(c*2-1)*W*(.55+.45*Math.sin(v*3.14)),bob=Math.sin(t0*(3+3*d)+i*1.7)*7;
  let x=q[0]-Math.sin(g)*o,y=q[1]+Math.cos(g)*o+bob,r=g+Math.sin(t0*4+i)*.07,A=Math.min(1,Math.sin(v*3.1416)*2.6)*(.55+.45*lop);const nh=(S.t-i/n*1.1)/.55;if(nh<=0)continue;
  if(nh<1){const m=nvE(nh),sx=P.x+(a*2-1)*150,sy=P.y-20-60*b,tx=x,ty=y;x=sx+(x-sx)*m;y=sy+(y-sy)*m*m;r=Math.atan2((ty-sy)*2*m+.01,tx-sx);A*=Math.min(1,nh*3)}
  sdKiem(S.k,E,i,x,y,(120+84*lop)*(.85+.3*d),A,r,i%6===0?{sx:1.55,sy:.8}:0)}}
// dòng đổ: v 0→.38 lao từ trời xuống, .38→1 cuốn dọc mặt đất, cuối dòng hất lên
const sdUon=(v,t)=>Math.sin(v*11-t*4.5)*62;
function sdDo(e,v,L){const c=Math.cos(e.a),s=Math.sin(e.a),p0=-L/2-330,p1=-L/2+30;if(v<.38){const u=v/.38,p=p0+(p1-p0)*u;const m=sdUon(v,e.t)*(1-u*.4);return [e.x+c*p-s*m,e.y+s*p+c*m-40-430*(1-u)*(1-u*u*.6)-Math.sin(u*3.14)*38]}const u=(v-.38)/.62,p=p1+(L+20)*u;const m=sdUon(v,e.t)*.6;return [e.x+c*p-s*m,e.y+s*p+c*m-40-Math.pow(u,5)*120]}
const _sdDat=HG_DAT['truong-ha'],SD_TH=[[-150,-34],[150,-30],[-60,-74],[70,-70],[-200,20],[205,24],[0,-24],[-105,48],[110,50],[0,78]];
HG_VE['truong-ha']=function(e){const t=e.t,L=760,c=Math.cos(e.a),s=Math.sin(e.a),n=sdN(110);
 if(t<2)for(let i=0;i<n;i++){const [a,b,q,d]=SD_H[i],lop=i/n,v=(t-i/n*.85-.02*a)/(.78+.2*b);if(v<=0||v>=1)continue;const A=sdDo(e,v,L),B=sdDo(e,Math.min(1,v+.02),L),g=Math.atan2(B[1]-A[1]+.001,B[0]-A[0]+.001),o=(q*2-1)*(46+66*Math.min(1,v*1.6)),w=Math.sin(v*13-t*7+a*2)*13*(v>.38?1:.3);
   sdKiem(e.hk,e.E,i,A[0]-s*o,A[1]+c*o*.8+w,(140+96*lop)*(.85+.3*d),Math.min(1,v*7)*Math.min(1,(1-v)*6),g+Math.sin(t*9+i)*.06,i%5===0?{sx:1.7,sy:.85}:{sang:i%2?.25:0})}
 // mưa kiếm: mỗi thanh một góc, một lúc
 for(let i=0;i<SD_TH.length;i++){const T=.42+i*.035,v=(t-T)/.24;if(v<=0||v>=1)continue;const [x,y]=SD_TH[i],k=(SD_H[i][1]-.5)*.5,h=640*(1-v*v);sdKiem(e.hk,e.E,i,e.x+x-Math.sin(k)*h*-1,e.y+y-70-h,190,Math.min(1,v*5),1.57+k,{sang:.35})}
 if(t>=.72&&t<1.75){const u=t-.72,no=nvE(u/.16),lac=1+.1*Math.exp(-u*5)*Math.sin(u*38);
  hgHai(e.E,(el,q,i)=>hgO(e.hk,el,2,e.x,e.y+22,720*(.6+.4*no),q*hgTan(u,.22,.62),{ay:.88,fx:i,sy:(.35+.65*no)*lac,sx:1+.08*u,sang:.35*hgTan(u,.05,.4)}));
  // kiếm bị hất văng ra tứ phía, xoay tít rồi rơi
  for(let i=0,m=sdN(22);i<m;i++){const [a,b,q]=SD_H[i+40],g=a*TAU,r=(150+330*b)*nvE(u/.8),h=(230+260*q)*u*(1.05-u)*2.6,y=e.y+Math.sin(g)*r*.62-h;sdKiem(e.hk,e.E,i,e.x+Math.cos(g)*r,y,96+50*q,hgTan(u,.6,1.03),g+u*(b>.5?13:-13))}}};
// kiếm trận: từng thanh cắm xuống, rung, mỗi giây nhổ lên rồi đâm lại theo làn sóng (đúng nhịp sát thương), hết giờ thì bay đi
HG_DAT['truong-ha']=function(e){if(e.t<.66)return;const u=e.t-.7,Y0=acSau(e.x,e.y),A=hgTan(u,6,6.8);
 hgHai(e.E,(el,q,i)=>hgO('bach-quyen',el,3,e.x,e.y+Y0,540*nvE((u+.04)/.25),q*A,{ay:.64,fx:i,sang:.14+.12*Math.sin(t0*5)}));
 for(const i of [2,3,1,0,6,4,5,7,8,9]){const [x,y]=SD_TH[i],a=SD_H[i],t=e.t-(.66+i*.035);if(t<0)continue;let h=0,r=1.57+(a[1]-.5)*.5+.16*Math.exp(-t*4)*Math.sin(t*42)+Math.sin(t0*2.2+i*1.3)*.025,al=1;
  const w=(e.t-1.7-(i%5)*.05+.34)%1;if(e.t>1.36+(i%5)*.05&&e.t<6.95){if(w<.34){const v=w/.34;h=v<.72?96*nvE(v/.72):96*(1-((v-.72)/.28)**2)}else r+=.1*Math.exp(-(w-.34)*7)*Math.sin((w-.34)*46)}
  if(u>5.95+i*.05){const v=(u-5.95-i*.05)/.5;if(v>=1)continue;h=520*v*v;al=1-v;r=1.57+(r-1.57)*(1-v)+3.1416*Math.min(1,v*2)}
  const S=172,X=e.x+x,G=e.y+y+Y0;ctx.save();if(h<60){ctx.beginPath();ctx.rect(X-140,G-460,280,464);ctx.clip()}sdKiem(e.hk,e.E,i,X,G-S*.37-h,S,al,r,{fy:0,sang:.2+.15*Math.sin(t0*6+i)});ctx.restore();
  if(h<4&&w>.34&&w<.44&&e.t>1.4&&!tuNhe())dust(X,G,1,0,0,50,.8)}};
