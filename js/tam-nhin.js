// TẦM NHÌN: dưới Luyện Khí Trung Kỳ, bản đồ ngoài trấn là sương mù, chỉ thấy quanh bản thân. Từ Trung Kỳ thấy toàn cảnh.
// Bản đồ không đánh dấu yêu thú, dược liệu, boss, quặng, lãnh thổ: thứ đó để dành cho thần thức sau này.
const TN_R=720,TN={c:null,m:null},tnMu=()=>P.lv<4&&!DU&&/^(wild|mine|dam)$/.test(scene);   // tầm thấy, đơn vị thế giới (rộng hơn màn hình một chút)
const tnCong=m=>m[0]==='⛩️'||m[0]==='🌀'&&scene==='dam';   // lối về nhà: đã đi qua nên vẫn nhớ
const tnThay=m=>!tnMu()||tnCong(m)||Math.hypot(m[2]-P.x,m[3]-P.y)<TN_R*.8,tnBen=()=>mapMarks().filter(tnThay);
function tnChu(rows){if(tnMu())rows.push('<div class="fmr"><i>☁️</i><span><b>Sương mù</b><small>Thần thức còn yếu, chỉ thấy quanh mình. Đạt Luyện Khí Trung Kỳ, Tầng 4 sẽ thấy toàn bản đồ</small></span></div>')}
function tnMay(){   // tấm mây mù lặp được, vẽ một lần
 if(TN.m)return TN.m;const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.fillStyle='#2b3b45';g.fillRect(0,0,S,S);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
 for(let i=0;i<90;i++){const x=r()*S,y=r()*S,R=18+r()*52,v=r(),q=v<.55?'176,196,204':'20,32,40',a=.05+r()*.09;for(const dx of [-S,0,S])for(const dy of [-S,0,S]){const X=x+dx,Y=(y+dy);if(X<-R*1.6||X>S+R*1.6||Y<-R||Y>S+R)continue;g.save();g.translate(X,Y);g.scale(1.6,.8);const G=g.createRadialGradient(0,0,0,0,0,R);G.addColorStop(0,'rgba('+q+','+a+')');G.addColorStop(1,'rgba('+q+',0)');g.fillStyle=G;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.restore()}}
 return TN.m=c}
{const _=drawMapView;drawMapView=function(g,cw,ch,cx,cy,sc,full,...r){_(g,cw,ch,cx,cy,sc,full,...r);if(!tnMu())return;
 const c=TN.c||(TN.c=document.createElement('canvas')),w=Math.max(2,Math.round(cw)),h=Math.max(2,Math.round(ch));if(c.width!==w||c.height!==h){c.width=w;c.height=h}const f=c.getContext('2d'),X=x=>(x-cx)*sc+cw/2,Y=y=>(y-cy)*sc+ch/2,px=X(P.x),py=Y(P.y),R=TN_R*sc;
 f.globalCompositeOperation='source-over';f.globalAlpha=1;f.fillStyle='#22313a';f.fillRect(0,0,w,h);const M=tnMay();for(const [v,a] of [[9,.75],[-6,.5]]){f.globalAlpha=a;const ox=((t0*v-(v>0?cx*sc:cx*sc*.98))%256+256)%256-256,oy=((v*13-cy*sc)%256+256)%256-256;for(let x=ox;x<w;x+=256)for(let y=oy;y<h;y+=256)f.drawImage(M,x,y)}
 f.globalAlpha=1;f.globalCompositeOperation='destination-out';const G=f.createRadialGradient(px,py,R*.55,px,py,R);G.addColorStop(0,'rgba(0,0,0,1)');G.addColorStop(.55,'rgba(0,0,0,.72)');G.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=G;f.beginPath();f.arc(px,py,R,0,7);f.fill();
 g.drawImage(c,0,0,cw,ch);const fs=full?16:12;g.textAlign='center';g.textBaseline='middle';
 for(const m of mapMarks())if(tnCong(m)){const x=X(m[2]),y=Y(m[3]);if(x<-10||y<-10||x>cw+10||y>ch+10)continue;g.font=fs+'px system-ui';g.fillStyle='#fff';g.fillText(m[0],x,y);if(full){g.font='bold 11px system-ui';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(m[1],x,y+fs*.95);g.fillStyle='#ffe2a0';g.fillText(m[1],x,y+fs*.95)}}
 g.textBaseline='alphabetic';drawPlayerArrow(g,px,py,full?7:5)}}
// mình đánh trúng thì mới biết Sinh Lực của yêu thú mạnh hơn
{const _=hitBoar;hitBoar=function(...a){if(B&&!SG)B.loT=t0||.01;return _(...a)}}
