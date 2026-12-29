// KẾT ẤN, sáu hệ còn lại: Kim, Mộc, Thủy, Thổ, Quang, Ám. Khung kết ấn ở ket-an.js; mỗi bộ đủ bốn ấn, trúng hết cũng 620% Tấn Công.
// Nét riêng: Kim xuyên giáp · Mộc trói chân và hồi Sinh Lực · Thủy cuốn cả hàng · Thổ choáng và bồi Linh Thuẫn · Quang làm lóa · Ám hút Sinh Lực.
const AN2_MOC=.012,AN2_THUAN=.25;   // Mộc: phần Sinh Lực hồi mỗi nhịp trúng · Thổ: phần Linh Thuẫn bồi lại khi thi triển
Object.assign(AN_MAU,{kim:'#fff0b0',moc:'#d6ffc8',thuy:'#cdeaff',tho:'#ffe0b4',quang:'#fffbe0',am:'#d9ccff'});
for(const [d,C] of [
 [{k:'van-nhan',n:'Vạn Nhận Quy Tông Ấn',w:['Vạn','Nhận','Quy','Tông'],el:'kim',ic:101,cd:35,ink:'#ffeebc',eff:'Kết bốn ấn gọi mười hai phi kiếm vàng sau lưng, lần lượt lao vào mục tiêu ×25% mỗi thanh, rồi kiếm luân giáng xuống ×320%. Xuyên một phần Phòng Thủ',desc:'Vạn lưỡi đều có chủ, ấn thành thì cùng quay về một chỗ.'},{chu:[0,7,4,8],R:200,rg:620}],
 [{k:'thanh-de',n:'Thanh Đế Trường Sinh Ấn',w:['Thanh','Đế','Trường','Sinh'],el:'moc',ic:102,cd:36,ink:'#dcffd0',eff:'Kết bốn ấn cho cỏ hoa mọc kín đất, dây leo trói chân (trừ boss) và hút sinh cơ sáu nhịp ×40%, rồi đóa sen khổng lồ nở bung ×380%. Mỗi nhịp trúng hồi 1,2% Sinh Lực',desc:'Hoa nở trên xác kẻ địch, gốc rễ lại nối về tay người kết ấn.'},{chu:[3,9,2,7],R:230,rg:560}],
 [{k:'bich-hai',n:'Bích Hải Triều Sinh Ấn',w:['Bích','Hải','Triều','Sinh'],el:'thuy',ic:103,cd:35,ink:'#d6ecff',eff:'Kết bốn ấn gọi hai đợt sóng dữ quét thẳng về phía mục tiêu ×120%, ×160%, đẩy lùi mọi kẻ trên đường, rồi thủy long cuộn lên ×340%',desc:'Triều lên không cần trăng, chỉ cần một đôi tay.'},{chu:[10,3,9,0],R:200,rg:600}],
 [{k:'tran-nhac',n:'Huyền Quy Trấn Nhạc Ấn',w:['Huyền','Quy','Trấn','Nhạc'],el:'tho',ic:104,cd:38,ink:'#ffe8c8',eff:'Kết bốn ấn gọi Huyền Quy từ trời đè xuống ×320% và làm choáng, đất đá trồi lên hai vòng ×150% mỗi vòng. Thi triển xong được bồi lại 25% Linh Thuẫn',desc:'Núi có thể dời, Huyền Quy đã nằm thì không ai dời nổi.'},{chu:[9,11,0,4],R:220,rg:560}],
 [{k:'hao-thien',n:'Hạo Thiên Thánh Quang Ấn',w:['Hạo','Thiên','Thánh','Quang'],el:'quang',ic:105,cd:36,ink:'#fff6d8',eff:'Kết bốn ấn mở thánh trận dưới chân địch, vầng dương treo cao chiếu sáu nhịp ×45%, rồi cột sáng giáng xuống ×350% làm lóa mắt',desc:'Dưới ánh sáng này không có chỗ nào gọi là bóng tối.'},{chu:[8,7,3,5],R:240,rg:600}],
 [{k:'thuc-nguyet',n:'U Minh Thực Nguyệt Ấn',w:['U','Minh','Thực','Nguyệt'],el:'am',ic:106,cd:36,ink:'#e2d8ff',eff:'Kết bốn ấn cho trăng dần bị nuốt, tám oan hồn từ minh hồ lao ra cắn xé ×35% mỗi con. Trăng tắt hẳn thì vỡ tan ×340%. Hút lại một phần sát thương thành Sinh Lực',desc:'Khi trăng chỉ còn một viền sáng, dưới đất đã có thứ mở mắt.'},{chu:[6,1,5,10],R:230,rg:600}]])anThem(d,C);
subBadgeReady(kpBooks);
const AN_TAI2={'van-nhan':['kpk3'],'thanh-de':['kpm1','kpm2','kpm3'],'bich-hai':['kpt3','kpt2'],'tran-nhac':['kpo3'],'hao-thien':['quang2'],'thuc-nguyet':['kpa3']};
{const _=anTai;anTai=k=>{if(!AN_TAI2[k])return _(k);const e=KPD[k].el;anAnh('ac-nut-'+e);pbKinh(AN_MAU[e]);hgI('bang-son',e);hgI('xa-nhat',e);AN_TAI2[k].forEach(anAnh)}}
// kẻ trong vùng: ưu tiên mục tiêu chính, không thì bất kỳ; nhip chẵn đánh mục tiêu chính, nhịp lẻ chia cho cả bầy
const anKe=(e,R)=>{const A=[];each(b=>{if(Math.hypot(b.x-e.x,(b.y-e.y)*1.32)<R+boarR(b)*.6)A.push(b)});return e.tg&&A.includes(e.tg)?e.tg:A[(Math.random()*A.length)|0]};
const anBam=(e,dt,T)=>{if(e.tg&&e.tg.st!=='dead'&&e.t<T){const q=Math.min(1,dt*9);e.x+=(e.tg.x-e.x)*q;e.y+=(e.tg.y-e.y)*q}};
function anPhong(e,x0,y0,R,L){const m=anKe(e,R),g=Math.random()*TAU,r=Math.random()*R*.6,x=m?m.x:e.x+Math.cos(g)*r,y=m?m.y:e.y+Math.sin(g)*r*.7;const o={x0,y0,x,y,m,t:e.t,L};e.bolt.push(o);return o}
const anToi=(e,mul)=>{for(const o of e.bolt){if(o.m&&o.m.st!=='dead'&&!o.xong){o.x=o.m.x;o.y=o.m.y}if(!o.xong&&e.t-o.t>=o.L){o.xong=1;if(o.m&&o.m.st!=='dead')hgNo(e,o.x,o.y,55,mul,{kb:3});kpBurst(hgHat(e.E[0]),o.x,o.y-40,7,300,{r:30});shake(2,.1);SFX.play('hitH')}}};
const anQuat=(e,i)=>{const g=-Math.PI+(i+.5)/12*Math.PI;return [e.x0+Math.cos(g)*165,e.y0-100+Math.sin(g)*125]};
Object.assign(HG_STEP,{
 'van-nhan'(e,dt){anBam(e,dt,1.9);for(let i=0;i<12;i++)hgLan(e,'k'+i,.42+i*.1,()=>{const [x,y]=anQuat(e,i);anPhong(e,x,y,230,.16).i=i;SFX.play('swing',1.5)});anToi(e,.25);
  hgLan(e,'n',2.1,()=>{hgNo(e,e.x,e.y,200,3.2,{to:1,kb:24,stun:.5});hgChan(e,270,15)});return e.t<4.8},
 'thanh-de'(e){const R=230;for(let i=0;i<6;i++)hgLan(e,'t'+i,.4+i*.28,()=>{const n=hgNo(e,e.x,e.y,R,.4,{kb:0,stun:i?0:1.3});if(n)P.hp=Math.min(ST.hp,P.hp+ST.hp*AN2_MOC);kpBurst('la',e.x+RA(-R,R)*.7,e.y+RA(-R,R)*.4,8,200,{r:60});if(!i){shake(5,.3);SFX.play('voidBurst')}});
  hgLan(e,'n',2.35,()=>{hgNo(e,e.x,e.y,R,3.8,{to:1,kb:22,stun:.4});hgChan(e,290,14)});return e.t<5},
 'bich-hai'(e,dt){anBam(e,dt,1.5);const c=Math.cos(e.a),s=Math.sin(e.a);for(let w=0;w<2;w++){const v=e.t-.12-w*.5;if(v<0||v>.8)continue;const p=-50+v*950;hgLan(e,'s'+w,0,()=>{SFX.play('voidBurst');shake(5,.4)});const D=e['d'+w]||(e['d'+w]=new Set());each(o=>{if(D.has(o))return;const dx=o.x-e.x0,dy=o.y-e.y0,al=dx*c+dy*s,sd=Math.abs(dx*s-dy*c);if(Math.abs(al-p)<80&&sd<165+boarR(o)*.6){D.add(o);hgNo(e,0,0,0,w?1.6:1.2,{chi:o,kb:24});hitStop(.03)}});if(Math.random()<dt*40)kpBurst('nuoc',e.x0+c*p,e.y0+s*p-40,4,260,{r:90})}
  hgLan(e,'n',1.75,()=>{hgNo(e,e.x,e.y,200,3.4,{to:1,kb:20,stun:.5});hgChan(e,270,14)});return e.t<4.6},
 'tran-nhac'(e,dt){anBam(e,dt,.5);hgLan(e,'g',0,()=>{if(!SG&&khCo())P.kh=Math.min(khMax(),(P.kh||0)+khMax()*AN2_THUAN)});
  hgLan(e,'n',.72,()=>{hgNo(e,e.x,e.y,220,3.2,{to:1,kb:20,stun:.8});hgChan(e,290,18)});
  for(let r=0;r<2;r++)hgLan(e,'v'+r,1.2+r*.42,()=>{hgNo(e,e.x,e.y,250+r*70,1.5,{to:r,kb:14});shake(8,.35);SFX.play('crack');const n=9+r*4;for(let i=0;i<n;i++){const g=i/n*TAU+r*.2,R=170+r*105;e.bolt.push([e.x+Math.cos(g)*R,e.y+Math.sin(g)*R*.68,e.t,i%2]);if(i%2)tcCrk(e.x+Math.cos(g)*R,e.y+Math.sin(g)*R*.68,70,g)}});return e.t<5},
 'hao-thien'(e,dt){const R=240;anBam(e,dt,.45);for(let i=0;i<6;i++)hgLan(e,'t'+i,.55+i*.24,()=>{hgNo(e,e.x,e.y,R,.45,{kb:0});kpWave(e.x,e.y-4,R*1.05,HG_C.quang,{lw:7,L:.35});SFX.play('absorb');const g=i*2.4,r=R*(.35+.09*i);e.bolt.push([e.x+Math.cos(g)*r,e.y+Math.sin(g)*r*.68,e.t])});
  hgLan(e,'n',2.15,()=>{hgNo(e,e.x,e.y,R,3.5,{to:1,kb:20,stun:.5});hgChan(e,290,15)});return e.t<4.8},
 'thuc-nguyet'(e,dt){const R=230;anBam(e,dt,1.9);for(let i=0;i<8;i++)hgLan(e,'q'+i,.45+i*.17,()=>{const g=i*2.4+e.q*6;anPhong(e,e.x+Math.cos(g)*R,e.y+Math.sin(g)*R*.62,R,.3).g=g;SFX.play('swing',.7)});anToi(e,.35);
  hgLan(e,'n',2.2,()=>{hgNo(e,e.x,e.y,R,3.4,{to:1,kb:20,stun:.5});hgChan(e,290,15)});return e.t<4.9}});
// ===== vẽ =====
const anDat=(e,u,S,a,b)=>{if(u>0)hgO('bang-son',e.E[0],3,e.x,e.y+acSau(e.x,e.y),S*nvE(u/.22),hgTan(u,a,b),{ay:.64,sang:e.E[0]==='am'?0:.14+.1*Math.sin(t0*5)})},anNoVe=(e,u,S)=>{if(u<0||u>1)return;const k=e.E[0];hgO('xa-nhat',k,2,e.x,e.y+20,S*(.6+.4*nvE(u/.18)),hgTan(u,.45,1),{ay:.88,sang:.4*hgTan(u,.05,.5)});hgO('bang-son',k,1,e.x,e.y+22,S*.86*(.6+.4*nvE(u/.2)),hgTan(u,.42,.95),{ay:.88})},anVg=(e,S,T)=>anO(anAnh('ac-nut-'+e.E[0]),0,0,1,1,e.x,e.y,S*nvE(e.t/.35),Math.min(1,e.t*4)*hgTan(e.t,T,T+.25)*.9,{});
Object.assign(HG_DAT,{
 'van-nhan'(e){anVg(e,440,2);anDat(e,e.t-2.1,480,1.9,2.6)},
 'thanh-de'(e){const t=e.t;anO(anAnh('kpm2'),t<.25?0:t<.7?1:t<2.35?2:3,0,4,3,e.x,e.y,(640*nvE(t/.45)),Math.min(1,t*5)*hgTan(t,2.6,3.6),{});anDat(e,t-2.35,480,1.8,2.6)},
 'bich-hai'(e){const u=e.t-1.3;if(u>0&&e.t<3.4)anO(anAnh('kpt2'),1+(t0*7|0)%2,2,4,3,e.x,e.y,460*nvE(u/.3),.9*hgTan(u,1.3,2),{});anDat(e,e.t-1.75,460,2,2.8)},
 'tran-nhac'(e){const u=e.t/.72;if(u<1){ctx.save();ctx.globalAlpha=.18+.4*u;ctx.fillStyle='#1a0f06';ctx.beginPath();ctx.ellipse(e.x,e.y,90+130*u,(90+130*u)*.6,0,0,7);ctx.fill();ctx.restore();anVg(e,470,.6)}anDat(e,e.t-.72,600,3.2,4.1)},
 'hao-thien'(e){const t=e.t;anO(anAnh('quang2'),t<.3?0:t<2.1?1+(t0*8|0)%2:3,1,4,2,e.x,e.y,760*nvE(t/.4),Math.min(1,t*4)*hgTan(t,2.6,3.4),{l:1});anVg(e,560,2.2);anDat(e,t-2.15,470,1.8,2.5)},
 'thuc-nguyet'(e){const t=e.t;anO(anAnh('kpa3'),(t0*6|0)%4,1,4,3,e.x,e.y,720*nvE(t/.45),Math.min(1,t*4)*hgTan(t,2.7,3.5),{});anDat(e,t-2.2,500,1.9,2.6)}});
Object.assign(HG_VE,{
 'van-nhan'(e){const im=anAnh('kpk3'),t=e.t;for(let i=0;i<12;i++){if(t>.42+i*.1)continue;const [x,y]=anQuat(e,i),v=nvE(Math.min(1,Math.max(0,(t-i*.018)/.22)));anO(im,0,1,4,3,x,y+30*(1-v),215,v,{r:Math.atan2(e.y-60-y,e.x-x)})}
  for(const o of e.bolt){const u=(t-o.t)/o.L;if(u<1){const a=Math.atan2(o.y-45-o.y0,o.x-o.x0),x=o.x0+(o.x-o.x0)*u,y=o.y0+(o.y-45-o.y0)*u;for(let j=2;j>=0;j--)anO(im,j?1:0,1,4,3,x-Math.cos(a)*j*46,y-Math.sin(a)*j*46,225,j?.3:1,{r:a})}else if(u<2.6)anO(im,3,1,4,3,o.x,o.y-45,150,1-(u-1)/1.6,{})}
  if(t>1.45&&t<2.1){const u=(t-1.45)/.65,h=u<.6?300:300*(1-((u-.6)/.4)**2);anO(im,2,1,4,3,e.x,e.y-h-20,430*nvE(u/.4),Math.min(1,u*4),{r:t*9})}
  const u=t-2.1;anNoVe(e,u,620);if(u>0&&u<.5)anO(im,3,1,4,3,e.x,e.y-70,420+300*u,1-u*2,{})},
 'thanh-de'(e){const t=e.t,A=anAnh('kpm2'),B=anAnh('kpm3');if(t<2.75)for(let i=0;i<7;i++){const g=i*.898+e.q*6,r=i?165:0,v=t-.18-i*.05;if(v<0||r===0)continue;const y=e.y+Math.sin(g)*r*.62;anO(A,v<.12?0:v<.26?1:t<2.35?2:3,2,4,3,e.x+Math.cos(g)*r,y+14,190,hgTan(t,2.4,2.75),{ay:.95,fx:i%2})}
  if(t>.75&&t<2.9){const u=(t-.75)/1.6,S=u<1?120+330*nvE(u):450+500*(t-2.35);anO(B,u<.18?0:u<.5?1:t<2.35?2:3,0,4,3,e.x,e.y-90-20*Math.sin(t*3),S,t<2.35?1:hgTan(t-2.35,.1,.55),{r:t<2.35?t*.7:1.6})}
  anNoVe(e,t-2.35,640)},
 'bich-hai'(e){const im=anAnh('kpt3'),c=Math.cos(e.a),s=Math.sin(e.a),t=e.t,L=[];for(let w=0;w<2;w++){const v=t-.12-w*.5;if(v<0||v>.95)continue;const p=-50+Math.min(.8,v)*950;for(let j=-1;j<2;j++)L.push([e.x0+c*p-s*j*105,e.y0+s*p+c*j*105,v,w,j])}L.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,v,w,j] of L)anO(im,v<.1?0:v<.55?1:v<.8?2:3,1,4,3,x,y+26,(w?330:270)*(.7+.3*nvE(v/.15)),Math.min(1,v*9)*hgTan(v,.78,.95),{ay:.95,fx:c<0});
  const u=t-1.3;if(u>0&&u<1.5)anO(im,u<.15?0:u<.4?1:u<1.05?2:3,2,4,3,e.x,e.y+30,u<.45?330:460,hgTan(u,1.15,1.5),{ay:.93,sy:u<.45?1:1+.04*Math.sin(t0*14)});anNoVe(e,t-1.75,560)},
 'tran-nhac'(e){const im=anAnh('kpo3'),t=e.t;for(const [x,y,T,fx] of e.bolt){const v=t-T;if(v>1.1)continue;anO(im,v<.08?0:v<.75?1:3,0,4,3,x,y+18,150,hgTan(v,.8,1.1),{ay:.95,fx,sy:.4+.6*nvE(v/.14)})}
  if(t<.72){const u=t/.72;anO(im,0,1,4,3,e.x,e.y+20-780*(1-u*u),430,Math.min(1,t*6),{ay:.93,fx:Math.cos(e.a)<0})}else if(t<3.1){const u=t-.72;anO(im,u<.1?1:u<1.75?2:3,1,4,3,e.x,e.y+24,430+(u<.12?40*(1-u/.12):0),hgTan(u,1.95,2.35),{ay:.93,fx:Math.cos(e.a)<0,sy:u<.14?.82+.18*u/.14:1})}
  const u=t-.72;if(u>0&&u<.9)hgO('bang-son','tho',1,e.x,e.y+22,640*(.6+.4*nvE(u/.2)),hgTan(u,.3,.85)*.9,{ay:.88})},
 'hao-thien'(e){const t=e.t,Y=Math.max(Math.min(e.y-330,e.y0-285),VIEW.y0+110),A=Math.min(1,t*3)*hgTan(t,2.4,2.9);for(const [x,y,T] of e.bolt){const v=t-T;if(v<.5)anO(anAnh('quang2'),v<.07?0:v<.2?1:v<.33?2:3,0,4,2,x,y+18,250,hgTan(v,.3,.5),{l:1,ay:.92,sy:1.5})}
  if(A>0){const S=200+90*nvE(t/.6)+(t>1.7?120*Math.min(1,(t-1.7)/.45):0);hgO('xa-nhat','quang',1,e.x,Y,S,A,{sang:.25+.2*Math.sin(t0*7),r:0})}anNoVe(e,t-2.15,700)},
 'thuc-nguyet'(e){const im=anAnh('kpa3'),t=e.t,Y=Math.max(Math.min(e.y-310,e.y0-285),VIEW.y0+110);for(const o of e.bolt){const u=(t-o.t)/o.L;if(u>=1.5)continue;const v=Math.min(1,u),x=o.x0+(o.x-o.x0)*v,y=o.y0-20-70*Math.sin(v*3.14)+(o.y-40-o.y0+20)*v;anO(im,(t0*12|0)%4,2,4,3,x,y,170,u<1?Math.min(1,u*4):1-(u-1)*2,{fx:o.x<o.x0,sx:1+.2*v})}
  if(t<2.75){const u=t-2.2,c=t<.8?0:t<1.5?1:t<2.2?2:3,S=u<0?230*nvE(t/.45)+(c===2?26*Math.sin(t0*16)*.3+30:0):270+160*u;if(c<3&&c!==2)anO(im,2,0,4,3,e.x,Y,S*1.12,.35*Math.min(1,t*3),{});anO(im,c,0,4,3,e.x,Y+(u>0?u*120:0),S,Math.min(1,t*4)*(u>0?hgTan(u,.12,.55):1),{})}anNoVe(e,t-2.2,660)}});
