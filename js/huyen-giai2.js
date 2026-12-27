// HUYỀN GIAI TỤ LỰC TẠI CHỖ: Bách Quyền Quy Nhất, Nhất Kiếm Đoạn Không, Bá Vương Xung Trận. Khung chung ở huyen-giai.js.
// Lúc tụ: đứng yên (P.hgG), kéo cần xoay hướng, chịu đòn còn một nửa (takeDmg), chỉ có khí thế, đất nguyên vẹn. Tung ra mới có hình lớn và nứt đất.
// Chuỗi trạng thái: treo → danh (đang ra chiêu, S.th đếm giây) → hết. e.x0,y0: chỗ đứng lúc tung · e.x,y: điểm cuối · e.D: độ dài đường đánh.
KP_IMG.bachquyen=loadImg('sprites/kp-bachquyen.webp');KP_IMG.rutkiem=loadImg('sprites/kp-rutkiem.webp');KP_IMG.xungtran=loadImg('sprites/kp-xungtran.webp');
KP_DIM.bachquyen=KP_DIM.rutkiem=KP_DIM.xungtran=[360,302];
// điểm cầm vũ khí từng khung: [chuôi x,y, mũi x,y, góc, dài] · rutkiem khung 0,1,3: vỏ kiếm bên hông
P8KP.rutkiem=[[[0.5,-134.7,161.2,-23.0,0.607,196],[18.3,-110.4,179.0,1.3,0.607,196],[84.2,-152.1,246.0,-144.0,0.05,162],[-8.1,-123.9,152.6,-12.2,0.607,196]],[[-26.8,-133.1,-173.8,-3.7,2.42,196],[-7.1,-118.9,-154.1,10.5,2.42,196],[92.4,-137.6,244.6,-193.1,-0.35,162],[-19.3,-132.4,-166.3,-3.0,2.42,196]],[[32.0,-122.0,-144.4,-37.7,2.696,196],[114.9,-123.4,-61.5,-39.1,2.696,196],[86.9,-164.9,248.9,-164.9,0,162],[103.6,-139.6,-72.8,-55.3,2.696,196]]];P8KP.xungtran=[[[-113.8,-46.3,166.3,-211.2,-0.532,325],[-113.6,-175.9,160.8,-1.7,0.565,325],[-128.5,-92.4,190.6,-153.9,-0.19,325],[-161.9,-171.7,144.7,-63.8,0.338,325]],[[-60.3,21.7,87.2,-267.9,-1.1,325],[-88.1,-15.9,100.9,-280.2,-0.95,325],[-56.8,1.4,90.6,-288.2,-1.1,325],[-37.6,0.3,80.2,-302.6,-1.2,325]],[[-101.8,-34.8,164.5,-221.0,-0.61,325],[-82.7,-174.9,189.2,3.0,0.579,325],[-99.7,-114.1,225.2,-122.4,-0.026,325],[-136.1,-147.0,182.3,-82.0,0.201,325]]];
const HG2_D={'bach-quyen':620,'doan-khong':860,'ba-vuong':620},HG2_T={'bach-quyen':1.62,'doan-khong':1.05,'ba-vuong':.9},HG2_CHAY=.5,HG2_TACH=.55,HG2_VO=1.9;
for(const [k,a] of [['bach-quyen','bachquyen'],['doan-khong','rutkiem'],['ba-vuong','xungtran']])KPX[k].sp=(t,T,S)=>S(a,t|0);
P.hgG=0;
const hg2Huong=a=>D8[((Math.round(a/(Math.PI/4))%8)+8)%8],hg2Co=()=>HGS?!!HG2[HGS.k]:KPR.some(e=>e.k==='hg'&&HG2[e.hk]&&e.t<2.2);
function hg2Van(S){P.hgG=1;P.moving=false;P.run=false;S.a=Math.atan2(S.y-P.y,S.x-P.x);S.gk=0;P.dir=hg2Huong(S.a);dust(P.x,P.y,10,0,0,130,1.6)}
const hg2Trong=(e,b,L,w)=>{const c=Math.cos(e.a),s=Math.sin(e.a),dx=b.x-e.x0,dy=b.y-e.y0,al=dx*c+dy*s,sd=Math.abs(dx*s-dy*c);return al>-40&&al<L&&sd<w+boarR(b)*.6};
// chốt hướng và điểm cuối ngay lúc tung
function hg2Chot(S,man){if(SG){S.a=S.a0;S.D=S.k==='doan-khong'?860:Math.max(200,Math.min(640,Math.hypot(S.x-P.x,S.y-P.y)));return}
 if(man&&man.dist)S.a=man.a;const a=S.a,c=Math.cos(a),s=Math.sin(a),e={a,x0:P.x,y0:P.y},M=HG2_D[S.k];let D=M;
 if(S.k!=='doan-khong'){const xa=S.k==='ba-vuong';let q=xa?0:1e9;each(b=>{if(b.hid||!hg2Trong(e,b,M,xa?95:110))return;const al=(b.x-P.x)*c+(b.y-P.y)*s;q=xa?Math.max(q,al):Math.min(q,al)});if(q>0&&q<1e9)D=Math.max(xa?320:240,Math.min(M,q+(xa?70:10)));else if(!xa)D=520}
 if(S.k==='ba-vuong'){let ok=0,ho=0;for(let r=10;r<=D;r+=10){if(walkOK(P.x+c*r,P.y+s*r,0)&&P.x+c*r>50&&P.x+c*r<W-50&&P.y+s*r>80&&P.y+s*r<H-50){ok=r;ho=0}else if((ho+=10)>90)break}D=Math.max(20,ok)}
 S.D=D;S.x=P.x+c*D;S.y=P.y+s*D}
function hg2Tung(S,e){S.ph='danh';S.th=0;S.e=e;e.a=S.a;e.D=S.D;e.x0=P.x;e.y0=P.y;e.x=P.x+Math.cos(S.a)*S.D;e.y=P.y+Math.sin(S.a)*S.D;P.hgG=1;P.dir=hg2Huong(S.a);HGP.t=0;
 if(S.k==='ba-vuong'){P.hgL=1;P.safe=Math.max(P.safe||0,.6);dust(P.x,P.y,16,-Math.cos(S.a)*160,-Math.sin(S.a)*110,120,2);SFX.play('roar')}if(S.k==='doan-khong'){SFX.play('swing',.7);if(!SG)hitStop(.09)}}
const hg2Pos=(e,t)=>{const u=Math.max(0,Math.min(1,t/HG2_CHAY)),q=u<.5?2*u*u:1-2*(1-u)*(1-u);return .35*u+.65*q};
function hg2Danh(S,dt){S.th+=dt;const e=S.e;P.moving=false;
 if(S.k==='ba-vuong'){if(S.th<HG2_CHAY+.08){P.hgL=1;const q=hg2Pos(e,e.t)*e.D;if(!SG){P.safe=Math.max(P.safe||0,.25);P.x=e.x0+Math.cos(e.a)*q;P.y=e.y0+Math.sin(e.a)*q}if(Math.random()<dt*50)dust(P.x,P.y,2,-Math.cos(e.a)*120,-Math.sin(e.a)*90,60,1.6)}else if(P.hgL){P.hgL=0;P.safe=Math.max(P.safe||0,.3)}}
 if(S.th>=HG2_T[S.k])hgXoa()}
function hg2Tick(S,dt){P.hgG=1;P.dash=0;P.atk=0;P.moving=false;P.run=false;
 if(S.ph==='danh'){hg2Danh(S,dt);return true}
 const vx=joy.x+held.right-held.left,vy=joy.y+held.down-held.up;let a=S.a,D=S.k==='doan-khong'?620:420;if(Math.hypot(vx,vy)>.25){S.tay=1;a=Math.atan2(vy,vx)}
 else if(!S.tay){const b=S.b=S.b&&S.b.st!=='dead'&&!S.b.hid&&BOARS.includes(S.b)&&Math.hypot(S.b.x-P.x,S.b.y-P.y)<HG2_D[S.k]?S.b:hgGan(P.x,P.y);if(b){a=Math.atan2(b.y-P.y,b.x-P.x);D=Math.max(120,Math.hypot(b.x-P.x,b.y-P.y))}}
 let q=a-S.a;q=Math.atan2(Math.sin(q),Math.cos(q));S.a+=q*Math.min(1,dt*10);S.x=P.x+Math.cos(S.a)*D;S.y=P.y+Math.sin(S.a)*D;P.dir=hg2Huong(S.a);
 if(S.tu>.3&&Math.random()<dt*6*S.tu)shake(S.k==='doan-khong'?1:1+2*S.tu,.12);return false}
function hg2Bong(S,dt){P.hgG=1;P.moving=false;if(S.ph==='danh'){hg2Danh(S,dt);return}S.tu=Math.min(1,S.t/HG_TU);const q=Math.min(1,dt*7);S.x+=(S.nx-S.x)*q;S.y+=(S.ny-S.y)*q;S.a=Math.atan2(S.y-P.y,S.x-P.x);P.dir=hg2Huong(S.a)}
// dáng người theo từng nhịp
function hg2Dang(S,k){if(!S)return null;let f=0;const t=S.th||0;
 if(k==='bach-quyen')f=S.ph==='treo'?S.t<.3?0:1:t<1.02?2+((t/.08|0)%2):t<1.14?1:3;
 else if(k==='doan-khong')f=S.ph==='treo'?S.t<.35?0:1:t<.24?2:3;
 else f=S.ph==='treo'?S.t<.35?0:1:t<HG2_CHAY?2:3;
 return {k,t:f+.01,T:9}}
// ===== sát thương =====
Object.assign(HG_STEP,{
 'bach-quyen'(e,dt){const c=Math.cos(e.a),s=Math.sin(e.a);
  for(let i=0;i<12;i++)hgLan(e,'p'+i,.14+i*.08,()=>{hgNo(e,0,0,105,.22,{lan:e.D+70,kb:1,stun:.18});shake(3,.1);if(i%2)SFX.play('hit',1+.03*i);const q=e.D-20+RA(-30,40),o=RA(-60,60);kpBurst(hgHat(e.E[i%2&&e.E[1]?1:0]),e.x0+c*q-s*o,e.y0+s*q+c*o-40,8,300,{r:26})});
  hgLan(e,'h',1.06,()=>{shake(7,.3);SFX.play('voidOpen')});
  hgLan(e,'q',1.32,()=>{hgNo(e,0,0,130,3.4,{lan:e.D+90,to:1,kb:40,stun:.8});e.no2=e.t;hgChan(e,250,16)});
  hgLan(e,'n',1.46,()=>{hgNo(e,e.x,e.y,235,.96,{kb:24});kpWave(e.x,e.y,470,hgMau(e,1),{lw:15,L:.55});SFX.play('crack')});return e.t<6.4},
 'doan-khong'(e,dt){const c=Math.cos(e.a),s=Math.sin(e.a);
  hgLan(e,'k',.02,()=>each(b=>{if(!b.boss&&hg2Trong(e,b,e.D,115))b.stun=Math.max(b.stun||0,.6)}));
  hgLan(e,'c',HG2_TACH,()=>{hgNo(e,0,0,115,5.2,{lan:e.D,to:1,kb:4,stun:1});hitStop(.14);shake(17,.8);SFX.play('voidBurst');SFX.play('crack');PTS.nhay=Math.max(PTS.nhay,.8);
   for(let i=0;i<9;i++){const q=e.D*(i+.5)/9;tcCrk(e.x0+c*q,e.y0+s*q,85,e.a);kpBurst(hgHat(e.E[i%2&&e.E[1]?1:0]),e.x0+c*q,e.y0+s*q-40,9,420,{r:60})}kpFlash(e.x0+c*e.D/2,e.y0+s*e.D/2-40,380,hgMau(e),.2)});
  if(e.t>HG2_TACH&&e.t<HG2_VO)each(b=>{if(b.boss||b.ng||!hg2Trong(e,b,e.D,190))return;const sd=-(b.x-e.x0)*s+(b.y-e.y0)*c,v=Math.sign(sd)*Math.min(Math.abs(sd),130*dt),ox=b.x,oy=b.y;b.x+=s*v;b.y-=c*v;resolve(b,ox,oy,1)});   // khe hư không hút vào đường kiếm
  hgLan(e,'v',HG2_VO,()=>{hgNo(e,0,0,150,1.8,{lan:e.D,kb:34});shake(11,.5);SFX.play('voidBurst');for(let i=0;i<5;i++){const q=e.D*(i+.5)/5;kpWave(e.x0+c*q,e.y0+s*q-30,210,i%2?'#ffffff':hgMau(e,1),{lw:10,L:.45});kpBurst(hgHat(e.E[0]),e.x0+c*q,e.y0+s*q-40,14,560,{r:70})}});return e.t<6.2},
 'ba-vuong'(e,dt){const c=Math.cos(e.a),s=Math.sin(e.a),q=hg2Pos(e,e.t)*e.D;e.chay=e.chay||new Set();
  if(e.t<HG2_CHAY+.06){each(b=>{const dx=b.x-e.x0,dy=b.y-e.y0,al=dx*c+dy*s,sd=Math.abs(dx*s-dy*c);if(al<(e.q0||0)-60||al>q+85||sd>95+boarR(b)*.6)return;
    if(!e.chay.has(b)){e.chay.add(b);hgNo(e,0,0,0,3.6,{chi:b,to:1,kb:6,stun:.9});shake(8,.2);SFX.play('hitH');kpBurst('da',b.x,b.y-30,8,420,{r:40})}
    if(!b.boss&&!b.ng&&b.st!=='dead'&&al<q+70){const v=Math.min(q+70,e.D+60)-al,ox=b.x,oy=b.y;if(v>0){b.x+=c*v;b.y+=s*v;resolve(b,ox,oy,1)}}});
   if(q-(e.qn||0)>70){e.qn=q;shake(5,.12)}e.q0=q}
  hgLan(e,'d',HG2_CHAY+.08,()=>{hgNo(e,e.x+c*50,e.y+s*50,235,1.8,{to:1,kb:44});hgChan(e,250,15)});
  const n=Math.max(1,Math.round(e.D/125));for(let i=0;i<=n;i++)hgLan(e,'g'+i,HG2_CHAY+.02+i*.07,()=>{const x=e.x0+c*e.D*i/n,y=e.y0+s*e.D*i/n;(e.phun=e.phun||[]).push([x,y,e.t,i%2]);hgNo(e,x,y,i===n?240:145,1.6,{mot:1,kb:8});SFX.play('crack');shake(5,.16);kpBurst(hgHat(e.E[i%2&&e.E[1]?1:0]),x,y-20,9,460,{r:44})});return e.t<6}});
// ===== vẽ mặt đất =====
Object.assign(HG_DAT,{
 'bach-quyen'(e){if(!e.no2)return;const u=e.t-e.no2;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),560*nvE(u/.22),q*hgTan(u,3.8,5),{ay:.6,fx:i,sang:.16+.12*Math.sin(t0*5)}))},
 'doan-khong'(e){const u=e.t-HG2_TACH;if(u<0)return;const m=e.D/2,c=Math.cos(e.a),s=Math.sin(e.a),k=.62+.38*Math.abs(c);hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x0+c*m,e.y0+s*m,e.D*1.08*nvE(u/.18),q*hgTan(u,4.2,5.5),{r:e.a,fy:c<0,ay:.625,sy:k,fx:i,sang:.16+.12*Math.sin(t0*5)}))},
 'ba-vuong'(e){const S=230,c=Math.cos(e.a),s=Math.sin(e.a),q=e.t<HG2_CHAY?hg2Pos(e,e.t)*e.D:e.D,n=Math.ceil(e.D/S),A=hgTan(e.t,4.6,5.9);if(q<8)return;ctx.save();ctx.translate(e.x0,e.y0);ctx.rotate(e.a);if(c<0)ctx.scale(1,-1);ctx.beginPath();ctx.rect(0,-S,q,S*2);ctx.clip();
  for(let j=0;j<n;j++)hgHai(e.E,(el,al,i)=>hgO(e.hk,el,3,(j+.5)*S,0,S+1,A*al,{ay:.69,fx:j%2,sang:.14+.12*Math.sin(t0*5+j)}));ctx.restore()}});
// ===== vẽ chiêu =====
Object.assign(HG_VE,{
 'bach-quyen'(e){const t=e.t,c=Math.cos(e.a),s=Math.sin(e.a),X=e.x0,Y=e.y0-52,fy=c<0;
  if(t<1.35)for(let i=0,n=[20,28,36][gfxFx()];i<n;i++){const T=i*1.0/n,v=(t-T)/.24;if(v<0||v>1.12)continue;const o=(hashJ(i*7+3)-.5)*190*(1-.45*v),r=30+(e.D-30)*Math.min(1,v),Z=(130+80*hashJ(i*3+1))*(.6+.5*Math.min(1,v*2));hgO(e.hk,e.E[i%3===2&&e.E[1]?1:0],0,X+c*r-s*o,Y+s*r+c*o,Z,Math.min(1,v*6)*(v>1?1-(v-1)/.12:1),{r:e.a,fy,sang:.3})}
  if(t>1.04&&t<1.34){   // trăm quyền nhập một
   const v=(t-1.04)/.28,q=v<.3?0:Math.pow((v-.3)/.7,1.6),r=60+(e.D-60)*Math.min(1,q),Z=560*(.35+.65*nvE(v/.35))*(1+.15*e.tu);glow(hexRgb(hgMau(e)),X+c*r,Y+s*r,Z*.6,Z*.5,.5);hgHai(e.E,(el,al,i)=>hgO(e.hk,el,1,X+c*(r-Z*.18),Y+s*(r-Z*.18),Z*(i?1.06:1),al,{r:e.a,fy:i?!fy:fy,sang:.35}))}
  if(e.no2){const u=t-e.no2;if(u<.9)hgHai(e.E,(el,al,i)=>hgO(e.hk,el,2,e.x+c*150,e.y-46+s*150,720*(.55+.45*nvE(u/.16)),al*hgTan(u,.4,.9),{r:e.a,fy:i?!fy:fy,sang:.4*hgTan(u,.05,.4)}))}},
 'doan-khong'(e){const t=e.t,c=Math.cos(e.a),s=Math.sin(e.a),D=e.D,X=e.x0+c*D/2,Y=e.y0+s*D/2-46,fy=c<0;
  if(t<HG2_TACH+.12){const u=Math.min(1,t/.07),A=t<HG2_TACH?1:1-(t-HG2_TACH)/.12;ctx.save();ctx.translate(e.x0,e.y0-46);ctx.rotate(e.a);ctx.beginPath();ctx.rect(-20,-500,(D+60)*u+20,1000);ctx.clip();ctx.globalCompositeOperation='lighter';
    const w=(t<.2?9-30*t:3)+1.2*Math.sin(t0*60),g=ctx.createLinearGradient(0,0,D,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.12,'rgba('+hexRgb(hgMau(e))+',.9)');g.addColorStop(.88,'rgba('+hexRgb(hgMau(e,1))+',.9)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.globalAlpha=A;ctx.strokeStyle=g;ctx.lineWidth=w*3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(D,0);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=w;ctx.stroke();ctx.restore();
    if(t<.42)hgHai(e.E,(el,al,i)=>hgO(e.hk,el,0,X,Y+(i?8:0),D*1.06,al*A*hgTan(t,.16,.42)*u,{r:e.a,fy,ay:.44,sang:.5}))}
  const u=t-HG2_TACH;if(u>=0&&t<HG2_VO+.12){const mo=u<.2?nvE(u/.2):1-.12*Math.sin(t0*5)-.25*Math.max(0,(t-HG2_VO+.35)/.35),A=t>HG2_VO?1-(t-HG2_VO)/.12:1;glow(hexRgb(hgMau(e)),X,Y,D*.5,150,.35*A);hgHai(e.E,(el,al,i)=>{if(i)ctx.save(),ctx.globalCompositeOperation='lighter';hgO(e.hk,el,1,X,Y,D*1.04,(i?.7:1)*A,{r:e.a,fy,sy:.78*mo,sang:.25});if(i)ctx.restore()})}
  const v=t-HG2_VO;if(v>=0&&v<.85)for(let j=0;j<3;j++){const q=D*(j+.5)/3-D/2;hgHai(e.E,(el,al,i)=>hgO(e.hk,el,2,X+c*q,Y+s*q,(j===1?560:430)*(.6+.6*nvE(v/.35)),al*hgTan(v,.3,.85),{r:e.a,fy,fx:(j+i)&1,sang:.4*hgTan(v,.05,.4)}))}},
 'ba-vuong'(e){const c=Math.cos(e.a);for(const [x,y,T,j] of e.phun||[]){const v=e.t-T;if(v>.95)continue;const el=e.E[j&&e.E[1]?1:0];hgO(e.hk,el,2,x,y+14,330,hgTan(v,.5,.95),{ay:.93,sy:.3+.8*nvE(v/.16),fx:j,sang:.3})}
  // chiến mã lao tiếp rồi tan
  const u=e.t-HG2_CHAY;if(u>.02&&u<.55){const q=e.D+u*620,A=hgTan(u,.05,.55);hgHai(e.E,(el,al,i)=>hg2Ngua(e,e.x0+c*q,e.y0+Math.sin(e.a)*q,A*al*(i?.6:1),el))}}});
function hg2Ngua(e,x,y,A,el){const c=Math.cos(e.a),s=Math.sin(e.a),L=c<0,g=Math.max(-.5,Math.min(.5,s*.5))*(L?-1:1),n=Math.sin(e.t*26);hgO(e.hk,el,1,x,y+14-Math.abs(n)*9,330*(1+.12*e.tu),A,{ay:.82,r:g+n*.035*(L?-1:1),fx:L,sang:.25})}
// ===== khí thế lúc tụ, vẽ sau và trước người =====
// điểm dồn lực: [x,y] trên màn, lấy theo dữ liệu tay nắm; quyền thì là nắm tay kéo về sau và lòng tay trước
const HG2_Q=[[[-55,-100],[62,-150]],[[-68,-135],[60,-88]],[[-31,-98],[62,-128]]];
function hg2Diem(S){const d=cardDir(P.dir),r=d==='down'?0:d==='up'?1:2,s=SH/CH,l=D8_LEFT[P.dir]?-1:1,f=S.ph==='treo'&&S.t<.35?0:1,q=(x,y)=>[P.x+x*s*l,P.y+y*s];
 if(S.k==='bach-quyen')return HG2_Q[r].map(p=>q(...p));const m=P8KP[S.k==='doan-khong'?'rutkiem':'xungtran'][r][f];return S.k==='doan-khong'?[q(m[0]*.76+m[2]*.24,m[1]*.76+m[3]*.24),q(m[2],m[3])]:[q(m[2],m[3]),q(m[0],m[1])]}
function hg2Sau(S){if(S.ph==='danh'){if(S.k==='ba-vuong'&&S.th<HG2_CHAY+.05){const e=S.e;hgHai(e.E,(el,al,i)=>hg2Ngua(e,P.x,P.y,Math.min(1,S.th*9)*al*(i?.6:1),el))}return}
 const E=hgE(),c=HG_C[E[0]||'trang'],u=S.tu,A=Math.min(1,S.t*2.5);hgKhiThe(S);const [p]=hg2Diem(S);glow(hexRgb(c),p[0],p[1],50+60*u,50+60*u,(.35+.3*u)*A);
 if(S.k==='bach-quyen'&&E[0])hgHai(E,(el,z,i)=>hgCau(el,p[0],p[1],(80+70*u)*(i?.8:1),.8*A*z,i));
 // tàn ảnh của chính người, dao động hai bên
 if(S.k==='bach-quyen'&&S.va&&!S.lai&&gfxFx()&&u>.15){S.lai=1;try{for(let i=0;i<2;i++){ctx.save();ctx.globalAlpha=.26*u;const v=S.va.slice();v[0]+=(i?1:-1)*(14+10*u)*(.7+.3*Math.sin(t0*21+i*2));sprite(...v);ctx.restore()}}finally{S.lai=0}}}
function hg2Truoc(S){const u=S.tu,G=gfxFx();
 if(S.ph==='danh'){const e=S.e;if(S.k==='ba-vuong'&&S.th<HG2_CHAY+.12){const A=S.th<HG2_CHAY?Math.min(1,S.th*10):1-(S.th-HG2_CHAY)/.12,c=Math.cos(e.a),s=Math.sin(e.a);hgHai(e.E,(el,al,i)=>hgO(e.hk,el,0,P.x+c*70,P.y-62+s*70,(400+(i?26:0))*(1+.1*e.tu),A*al*.85,{r:e.a,fy:c<0,sy:.8,sang:.35}))}
  if(S.k==='bach-quyen'&&S.th<1.02){const c=HG_C[e.E[0]||'trang'];glow(hexRgb(c),P.x+Math.cos(e.a)*48,P.y-62+Math.sin(e.a)*40,46,46,.7)}return}
 const E=hgE(),c=HG_C[E[0]||'trang'],c2=E[1]?HG_C[E[1]]:'#ffffff',A=Math.min(1,S.t*2.5),K=hg2Diem(S),[X,Y]=K[0];ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 const nK=S.k==='bach-quyen'?2:1;
 for(let j=0;j<nK;j++){const [x0,y0]=K[j],keo=S.k==='doan-khong'?.55:.9;for(let i=0,n=[14,22,32][G]/nK|0;i<n;i++){const v=(t0*(keo+.7*u)+i*.618+j*.3)%1,z=Math.min(1,v+.12),f=w=>{const r=(200+90*u)*Math.pow(1-w,1.25),g=i*i*1.7+i*.9+w*3*(j?-1:1);return [x0+Math.cos(g)*r,y0+Math.sin(g)*r*.8]},m=f(v),k=f(z);ctx.strokeStyle='rgba('+hexRgb(i%4===0?'#ffffff':i%2?c:c2)+','+(.35+.45*u)*A*Math.min(1,v*4)+')';ctx.lineWidth=1.6+2.6*v*(1+u);ctx.beginPath();ctx.moveTo(m[0],m[1]);ctx.lineTo(k[0],k[1]);ctx.stroke()}}
 if(S.k==='doan-khong'){   // ánh kiếm rỉ ra từ miệng vỏ, vòng khí co về
  const [tx,ty]=K[1],a=Math.atan2(ty-Y,tx-X)+Math.PI,l=(34+120*u)*(.85+.15*Math.sin(t0*23));for(let i=0;i<5;i++){const z=a+1.57+(i-2)*.32*(1-.5*u),w=i===2?1:.5;ctx.strokeStyle='rgba('+hexRgb(i===2?'#ffffff':i%2?c:c2)+','+(.45+.5*u)*A*w+')';ctx.lineWidth=(i===2?3:2)*(1+u);for(const h of [1,-1]){ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(z)*l*w*h,Y+Math.sin(z)*l*w*h);ctx.stroke()}}
  for(let i=0;i<3;i++){const v=1-(t0*.55+i/3)%1,r=46+v*260;ctx.strokeStyle='rgba('+hexRgb(c)+','+(.6*(1-v)+.08)*A+')';ctx.lineWidth=1.5+3*(1-v);ctx.beginPath();ctx.ellipse(P.x,P.y,r,r*AC_E,0,0,7);ctx.stroke()}}
 if(S.k==='ba-vuong'){   // thương khí chảy dọc cán lên mũi, gió rít ngược về sau
  const [bx,by]=K[1],dx=X-bx,dy=Y-by,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;for(let k=0;k<3;k++){ctx.strokeStyle='rgba('+hexRgb(k===2?'#ffffff':k?c2:c)+','+(.5+.4*u)*A+')';ctx.lineWidth=(k===2?1.6:4)*(1+.5*u);ctx.beginPath();for(let i=0;i<=14;i++){const v=i/14,w=Math.sin(v*12-t0*18+k*2.1)*(6+7*u)*(1-v*.8);ctx[i?'lineTo':'moveTo'](bx+dx*v+nx*w,by+dy*v+ny*w)}ctx.stroke()}
  const co=Math.cos(S.a),si=Math.sin(S.a);for(let i=0;i<[6,9,12][G];i++){const v=(t0*(1.4+u)+i*.618)%1,o=((i*53)%100/50-1)*80,q=120-v*(300+120*u),x=P.x+co*q-si*o,y=P.y-50+si*q+co*o,l=(40+60*u)*Math.sin(v*3.14);ctx.strokeStyle='rgba('+hexRgb(i%2?c:'#ffffff')+','+(.2+.35*u)*A*Math.sin(v*3.14)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-co*l,y-si*l);ctx.stroke()}}
 ctx.restore();
 if(S.va&&!S.lai){S.lai=1;ctx.save();ctx.globalAlpha*=.62;try{sprite(...S.va)}finally{ctx.restore();S.lai=0}}   // người và vũ khí nổi lại trên quầng sáng
 for(let j=0;j<nK;j++){const [x,y]=K[j],k=j?.75:1,R=(9+12*u+1.5*Math.sin(t0*13+j))*k;glow(hexRgb(c),x,y,R*2.2,R*2.2,(.5+.25*u)*A);if(E[0]&&S.k!=='doan-khong')hgHai(E,(el,z,i)=>hgCau(el,x,y,(46+36*u)*(i?.8:1)*k,A*z,i));
  ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,1,x,y,R);g.addColorStop(0,'rgba(255,255,255,'+(.6+.3*u)*A+')');g.addColorStop(.4,'rgba('+hexRgb(c)+','+.6*A+')');g.addColorStop(1,'rgba('+hexRgb(c)+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();ctx.restore()}}
// dải ngắm trên mặt đất
function hg2Vong(S){const E=hgE(),c=HG_C[E[0]||'trang'],u=Math.min(1,S.t*3),D=HG2_D[S.k]*u,w=S.k==='bach-quyen'?105:S.k==='doan-khong'?70:95;ctx.save();ctx.translate(P.x,P.y);ctx.rotate(S.a);ctx.scale(1,.62+.38*Math.abs(Math.sin(S.a)));
 const g=ctx.createLinearGradient(0,0,D,0);g.addColorStop(0,'rgba('+hexRgb(c)+',0)');g.addColorStop(.2,'rgba('+hexRgb(c)+','+(.13+.05*Math.sin(t0*7))+')');g.addColorStop(1,'rgba('+hexRgb(c)+',.04)');ctx.fillStyle=g;ctx.fillRect(50,-w*.8,D-50,w*1.6);ctx.strokeStyle=c;ctx.lineWidth=3;ctx.globalAlpha=.8;ctx.setLineDash([26,16]);ctx.lineDashOffset=-t0*90;for(const h of [-1,1]){ctx.beginPath();ctx.moveTo(60,h*w*.8);ctx.lineTo(D,h*w*.8);ctx.stroke()}ctx.setLineDash([]);
 ctx.lineWidth=5;for(let i=0;i<4;i++){const v=(t0*.7+i/4)%1,x=70+v*(D-90);ctx.globalAlpha=.7*Math.sin(v*3.14);ctx.beginPath();ctx.moveTo(x-18,-w*.42);ctx.lineTo(x,0);ctx.lineTo(x-18,w*.42);ctx.stroke()}
 ctx.restore();ctx.save();ctx.translate(P.x,P.y);ctx.scale(1,.62);ctx.lineWidth=7;ctx.globalAlpha=.85;ctx.strokeStyle=S.tu>=1?'#ffe9a0':E[1]?HG_C[E[1]]:'#ffffff';ctx.beginPath();ctx.arc(0,0,62,-Math.PI/2,-Math.PI/2+S.tu*TAU);ctx.stroke();ctx.restore()}
// Nhất Kiếm: trời đất lặng đi, cánh hoa và bụi rơi rất chậm quanh người
{const _=drawKP;drawKP=function(){_();if(SG)return;const S=HGS;if(!S||S.k!=='doan-khong'||S.ph!=='treo')return;const A=Math.min(1,S.t*1.5),c=HG_C[hgE()[0]||'trang'];ctx.save();for(let i=0;i<[14,22,32][gfxFx()];i++){const v=(i*.618+t0*.045)%1,x=VIEW.x0+(VIEW.x1-VIEW.x0)*((i*.377+Math.sin(t0*.25+i)*.02)%1),y=VIEW.y0+(VIEW.y1-VIEW.y0)*v,z=4+(i*7)%5;ctx.save();ctx.translate(x,y);ctx.rotate(t0*.3+i);ctx.globalAlpha=A*.8*Math.sin(v*3.14);ctx.fillStyle=i%3?c:'#ffffff';ctx.beginPath();ctx.ellipse(0,0,z,z*.45,0,0,7);ctx.fill();ctx.restore()}ctx.restore()}}
// camera nhìn chếch về phía sắp đánh để thấy trọn đường chiêu
let hg2Cx=0,hg2Cy=0;{const _=camUpdate;camUpdate=function(dt){const S=HGS,e=!S&&KPR.find(e=>e.k==='hg'&&(HG2[e.hk]||e.cuoi)&&e.t<2.2),a=S&&HG2[S.k]?S.a:e?e.a:null,xa=S&&S.ph==='danh'&&S.k==='ba-vuong'?40:e&&e.hk==='ba-vuong'?30:170,q=Math.min(1,dt*4);hg2Cx+=((a===null?0:Math.cos(a)*xa)-hg2Cx)*q;hg2Cy+=((a===null?0:Math.sin(a)*xa*.6)-hg2Cy)*q;if(Math.abs(hg2Cx)+Math.abs(hg2Cy)<1){hg2Cx=hg2Cy=0;return _(dt)}const x=P.x,y=P.y;P.x+=hg2Cx;P.y+=hg2Cy;try{return _(dt)}finally{P.x=x;P.y=y}}}
