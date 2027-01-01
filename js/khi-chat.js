// KHÍ CHẤT THEO CẢNH GIỚI: làn khí chạy quanh người, nhìn là biết ai tu vi cao hơn. Màu theo linh căn.
// Luyện Khí: linh khí là hơi nên mỏng, bay lượn, càng lên kỳ càng nhiều. Trúc Cơ: khí đã hoá dịch nên thành dải nước uốn quanh, chân gợn sóng, sỏi đá bị khí áp nhấc lơ lửng.
// Không lưu hạt nào: mọi thứ tính thẳng từ thời gian, nên vẽ được cho cả người chơi khác (P lúc đó là của họ). Tắt ở Cài Đặt (GFX.kc).
const KC_C=new Map();
function kcDom(c){let i=KC_C.get(c);if(i)return i;i=mkC(32,32);const g=i.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.22,c+'.8)');q.addColorStop(.55,c+'.28)');q.addColorStop(1,c+'0)');g.fillStyle=q;g.fillRect(0,0,32,32);if(KC_C.size>40)KC_C.clear();KC_C.set(c,i);return i}
// kỳ → [số làn khí, độ rõ, cao, hạt sáng]
const KC_LK=[[2,.3,78,0],[3,.38,98,2],[5,.44,116,5],[6,.52,130,8]];
const kcAn=()=>GFX.kc===0||P.lv<1||!P.root||P.ko>0||P.blood>0||stealthOn()||phuHide()||typeof ND==='object'&&ND.ph==='lc';
function kcHat(im,x,y,s,a){ctx.globalAlpha=a;ctx.drawImage(im,x-s/2,y-s/2,s,s)}
function kcVe(truoc){if(kcAn())return;const tc=P.lv>LV_MAX,ky=tc?Math.min(3,P.lv-LV_MAX-1):phaseIdx(P.lv),M=ldMau(.25),n=M.length,x=P.x,y=P.y-4,nhe=gfxFx()===0,t=t0+((P.name||'').length*1.7),nhanh=P.med?1.5:P.moving?.8:1,G0=ctx.globalAlpha;
 ctx.save();ctx.globalCompositeOperation='lighter';
 if(!tc){const [N,A,H,D]=KC_LK[ky],s0=nhe?8:13;
  for(let i=0;i<N;i++){const u=(t*.17*nhanh+i/N+Math.sin(i*7.1)*.06+1)%1.3,mau=M[i%n],b=A*(P.med?1.3:1),L=[];for(let j=0;j<=s0;j++){const v=u-j*(.3/s0);if(v<0||v>1)continue;const a=i*2.4+v*5.2+t*.25,z=Math.sin(a),R=(31+12*Math.sin(v*2.6+i))*(1-.22*v);L.push([x+Math.cos(a)*R,y-4-v*H+z*R*.26,z,Math.sin(v*Math.PI)*Math.sin(Math.PI*Math.min(1,(j+.6)/(s0+.6)))])}
   ctx.lineCap='round';for(let p=0;p<2;p++)for(let j=1;j<L.length;j++){const q=L[j-1],e=L[j];if((q[2]+e[2]>0)!==truoc)continue;const w=e[3];ctx.globalAlpha=Math.min(1,G0*b*w*(p?1.9:1.1));ctx.strokeStyle=p?'rgba(240,252,255,1)':mau+'1)';ctx.lineWidth=p?1.3*w+.2:5*w+.5;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(e[0],e[1]);ctx.stroke()}}
  if(!nhe)for(let i=0;i<D;i++){const u=(t*(.24+i%3*.06)+i*.37)%1,a=i*1.9+t*.5,z=Math.sin(a);if(z>0!==truoc)continue;kcHat(kcDom(M[i%n]),x+Math.cos(a)*(20+i%4*7),y-u*(H+14)+z*7,7,G0*Math.sin(u*Math.PI))}
  if(ky===3&&!truoc)kcVong(x,y+3,M,t,G0*.5,2)}
 else{const N=2+(ky>1?1:0),s0=nhe?16:26;
  if(!truoc)kcVong(x,y+3,M,t,G0*(.62+ky*.1),3);
  // dải linh dịch: thân đặc, sống dải sáng, chảy liên tục
  for(let i=0;i<N;i++){const im=kcDom(M[i%n]),L=[];for(let j=0;j<=s0;j++){const v=j/s0,a=i/N*6.283+v*(5.2+ky*.5)-t*(1.15+.1*i),z=Math.sin(a),R=(35-10*v)*(1+.1*Math.sin(t*2+v*9+i));L.push([x+Math.cos(a)*R,y-6-v*(118+ky*6)+z*R*.27+Math.sin(t*1.7+v*6)*2,z,Math.sin(Math.min(1,v*1.12)*Math.PI)])}
   for(let p=0;p<2;p++){ctx.lineCap='round';for(let j=1;j<L.length;j++){const q=L[j-1],e=L[j];if((q[2]+e[2]>0)!==truoc)continue;const w=e[3];ctx.globalAlpha=G0*w*(p?.85:.34)*(.75+.25*e[2]);ctx.strokeStyle=p?'rgba(235,252,255,1)':M[i%n]+'1)';ctx.lineWidth=p?1.5*w+.3:6.5*w+.6;ctx.beginPath();ctx.moveTo(q[0],q[1]-(p?1.2:0));ctx.lineTo(e[0],e[1]-(p?1.2:0));ctx.stroke()}}
   // giọt linh dịch chạy dọc dải
   if(!nhe)for(let d=0;d<2;d++){const f=((t*.5+d*.5+i*.3)%1)*s0,e=L[f|0];if(e&&e[2]>0===truoc)kcHat(im,e[0],e[1],12*e[3]+3,G0*e[3]*.9)}}
  // khí áp: sỏi nhỏ lơ lửng quanh chân
  ctx.globalCompositeOperation='source-over';const S=nhe?4:5+ky*2;for(let i=0;i<S;i++){const a=i*2.4+t*.35*(i%2?1:-.8),z=Math.sin(a);if(z>0!==truoc)continue;const R=40+i%3*9,h=10+i*37%26+Math.sin(t*1.6+i*1.3)*5,X=x+Math.cos(a)*R,Y=y+z*R*.3,r=1.7+i%3*.8;ctx.globalAlpha=G0*.28;ctx.fillStyle='#10160e';ctx.beginPath();ctx.ellipse(X,Y+3,r*1.5,r*.6,0,0,7);ctx.fill();ctx.globalAlpha=G0*.95;ctx.save();ctx.translate(X,Y-h);ctx.rotate(t*(i%2?.9:-.7)+i);ctx.fillStyle='#3b3a3a';ctx.fillRect(-r-.7,-r-.7,2*r+1.4,2*r+1.4);ctx.fillStyle=i%2?'#8d8a84':'#a39c90';ctx.fillRect(-r,-r,2*r,2*r);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(-r,-r,r,r*.7);ctx.restore()}}
 ctx.restore();ctx.globalAlpha=G0}
// gợn dưới chân: Đỉnh Phong là khí tản, Trúc Cơ là sóng nước
function kcVong(x,y,M,t,a,n){for(let i=0;i<n;i++){const u=(t*.32+i/n)%1,R=16+u*44;ctx.globalAlpha=a*(1-u)*Math.min(1,u*5)*.55;ctx.strokeStyle=M[i%M.length]+'1)';ctx.lineWidth=3.2*(1-u)+.6;ctx.beginPath();ctx.ellipse(x,y,R,R*.3,0,0,7);ctx.stroke()}}
{const _=drawRootBack;drawRootBack=function(){_();kcVe(false)}}{const _=drawRootFront;drawRootFront=function(){_();kcVe(true)}}
