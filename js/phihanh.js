// Ngự Kiếm Phi Hành (Trúc Cơ trở lên). Có kiếm là bay được: ô Phi Hành có kiếm thì đạp thanh đó, vũ khí vẫn cầm trên tay; ô trống thì đạp chính thanh kiếm đang trang bị, đáp xuống kiếm về lại tay.
// Hai mức bay, người chơi tự chọn bằng nút Chạy: Thường và Nhanh (hao Linh Khí gấp đôi). Tốc độ không phụ thuộc thanh kiếm nào; phi kiếm chuyên dụng chỉ đỡ hao Linh Khí. Bay được ở Hoang Dã và Hắc Thủy Đàm.
// Trên không: đòn cận chiến của thú chạy đất không với tới; chim, đạn, chiêu lớn và người khác vẫn đánh trúng. Trúng đòn lọt qua khiên thì rơi kiếm. Ra tay hay dùng phù là tự đáp xuống.
const PK_T=['Hạ Phẩm','Trung Phẩm','Thượng Phẩm'],PK_MP=60,PK_SP=[330,480],PK_CAO=50,PK_ROI=3,PK_DEN=.5;   // PK_DEN: giây để kiếm bay tới dưới chân
const PK=[{n:'Thanh Phong Phi Kiếm',mp:50,c:['#eafff6','#7fd8c0','#1f6a5c'],g:500,doi:{'yeu-dan-2':1}},{n:'Lưu Vân Phi Kiếm',mp:40,c:['#f2fbff','#86c4ff','#2a5aa8'],g:1500,doi:{'yeu-dan-2':3}},{n:'Kinh Hồng Phi Kiếm',mp:30,c:['#fff8dc','#ffc860','#a85a1a'],g:4000,doi:{'yeu-dan-2':6}}];
// thân kiếm nằm ngang, mũi chỉ sang phải (vẽ tạm bằng mã, có ảnh thật thì thay)
function pkVe(i){const [a,b,c]=PK[i].c,o=mkC(64,20),g=o.getContext('2d'),R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 R(16,7,38,6,'#10222a');R(54,8,4,4,'#10222a');R(58,9,3,2,'#10222a');R(16,8,38,4,b);R(16,8,38,2,a);R(54,9,4,2,a);R(20,11,30,1,c);for(let k=0;k<3;k++)R(23+k*9,9,4,2,c);
 R(12,3,5,14,'#10222a');R(13,4,3,12,'#e8b84a');R(13,4,1,12,'#fff0b8');R(4,7,9,6,'#10222a');R(5,8,7,4,c);R(6,8,1,4,'#e8b84a');R(9,8,1,4,'#e8b84a');R(1,7,4,6,'#10222a');R(2,8,2,4,'#e8b84a');return o}
PK.forEach((k,i)=>{k.im=pkVe(i);const ic=mkC(192,192),g=ic.getContext('2d');g.imageSmoothingEnabled=false;g.translate(96,96);g.rotate(-.78);g.shadowColor=k.c[1];g.shadowBlur=16;g.drawImage(k.im,-92,-29,184,58);const u=ic.toDataURL(),id='phi-kiem-'+i;
 ITEMS[id]={id,k:id,name:k.n,cat:'trang',type:'Phi hành · Phi kiếm',grade:PK_T[i],icon:u,price:k.g,doi:k.doi,slot:6,pk:i,main:['Hao Linh Khí khi bay',k.mp+' / giây (kiếm thường '+PK_MP+')'],sub:[['Ô trang bị','Phi Hành'],['Yêu cầu','Trúc Cơ Kỳ'],['Vũ khí','Vẫn cầm trên tay khi bay'],['Đổi bằng',Object.keys(k.doi).map(q=>k.doi[q]+' '+ITEMS[q].name).join(', ')+' · 💎 '+k.g]],sec2:'✦ Thông tin',desc:'Kiếm rèn riêng để ngự không, đỡ hao Linh Khí. Bay được ở Hoang Dã và Hắc Thủy Đàm. Ra tay hoặc bị đánh trúng qua khiên thì phải đáp xuống.',_img:Object.assign(new Image(),{src:u})};SMITH_BUY.push(ITEMS[id])});
const pkLaKiem=it=>!!it&&(it.pk!==undefined||!!it.weapon&&it.weapon.img!==spearAtkImg);
// thanh kiếm sẽ đạp: {im, c: [chuôi x,y, mũi x,y] trong ảnh, mau, mp, tay: đang mượn kiếm trên tay}
const PK_MAU={lang:'#bfe0ff',hac:'#a8b4c8',huyet:'#ff6a5a',loan:'#8fd8ff'};
function pkCo(){for(const o of [6,2]){const id=EQUIP[o],it=id&&ITEMS[id];if(!pkLaKiem(it))continue;if(it.pk!==undefined){const k=PK[it.pk];return {im:k.im,c:[2,10,61,10],mau:k.c[1],mp:k.mp,tay:0}}
 let q=it.gear?'gear/'+it.gear.set+'-'+it.gear.p:'items/'+id;if(!P8I[q])q='items/thanh-van-kiem';return {im:P8IC[q],c:P8I[q],mau:it.gear&&PK_MAU[it.gear.set]||'#7fe6d0',mp:PK_MP,tay:o===2?1:0}}return null}
const pkHao=()=>{const k=pkCo();return BUFF['ngu-phong']?0:(k?k.mp:PK_MP)*(P.run?2:1)};
const pkCho=()=>started&&P.lv>12&&(scene==='wild'||scene==='dam')&&!FD.to&&!DU&&!DKP.st,pkBay=()=>P.fly?1:0;
const pkB=document.createElement('button');pkB.id='bay';pkB.hidden=true;pkB.setAttribute('aria-label','Ngự kiếm phi hành');pkB.innerHTML='<i></i><b class="nb">Ngự kiếm</b>';document.getElementById('run').after(pkB);
function pkLen(){if(!pkCho())return;if(!pkCo()){toast('Cần một thanh kiếm: trang bị kiếm trên tay, hoặc đặt vào ô Phi Hành');return}if(P.flk>0){toast('Vừa rơi kiếm, chờ '+Math.ceil(P.flk)+' giây');return}if(P.lock||P.ko>0||P.hurt>0||P.ks||P.atk>0||P.skill>0||P.webT>0||typeof phuUnder==='function'&&phuUnder())return;if(P.mp<PK_MP*3){toast('Không đủ Linh Khí để ngự kiếm');return}
 setMed(0);P.fly=1;P.flh=P.flh||0;P.flA=0;P.moving=false;SFX.play('dash');dkpFx('ngu-kiem',2,P.x,P.y+6,210,.78,[.13,.17,.17,.3]);dust(P.x,P.y-2,8,0,0,95,1.2)}
// chỗ đáp gần nhất đứng được
function pkCho2(x,y){if(walkOK(x,y))return [x,y];for(let r=16;r<1200;r+=16)for(let i=0;i<20;i++){const a=i/20*6.2832+r,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r;if(u>20&&v>20&&u<W-20&&v<H-20&&walkOK(u,v))return [u,v]}return null}
function pkXuong(roi){if(!P.fly)return;const q=pkCho2(P.x,P.y);P.fly=0;P.flg=q&&(q[0]!==P.x||q[1]!==P.y)?q:null;if(roi){P.flk=PK_ROI;floats.push({x:P.x,y:P.y-170,t:1.3,s:'Rơi kiếm!',c:'#ff9a7a',big:1});shake(4,.25)}}
const pkTren=()=>(P.flh||0)>.45;
tapBtn(pkB,()=>{P.fly?pkXuong():pkLen()});
const pkRL=document.querySelector('#run .nb');
function pkTick(dt){
 const cho=pkCho();setHid(pkB,!cho);if(cho)tcI('ngu-kiem');pkB.classList.toggle('on',!!P.fly);if(pkRL)setTxt(pkRL,P.fly?'Nhanh':'Chạy');if(P.flk>0)P.flk-=dt;
 if(P.fly){if(!cho||!pkCo()||P.lock||P.ko>0)pkXuong(P.ko>0);else{P.mp=Math.max(0,P.mp-pkHao()*dt);P.khT=Math.max(P.khT||0,0);if(P.mp<=0){toast('Cạn Linh Khí, phải đáp xuống');pkXuong()}}}
 if(P.fly){const a=P.flA||0;P.flA=a+dt;if(a<.12&&P.flA>=.12)SFX.play('swing',1.3);if(a<PK_DEN&&P.flA>=PK_DEN){const c=pkCo(),y=P.y-PK_CAO;dkpFx('ngu-kiem',0,P.x,y+10,190,.57,[.08,.13,.18,.24]);kpWave(P.x,y+4,64,c.mau,{lw:4});SFX.play('perfect')}P.flh=Math.min(1,(P.flh||0)+dt*2.6)}
 else if(P.flh>0){if(P.flg){const [x,y]=P.flg,d=Math.hypot(x-P.x,y-P.y),m=700*dt;P.moving=false;if(d<=m){P.x=x;P.y=y;P.flg=null}else{P.x+=(x-P.x)/d*m;P.y+=(y-P.y)/d*m}P.flh=Math.max(.3,P.flh-dt)}else P.flh=Math.max(0,P.flh-dt*(P.flk>0?5:3));if(!P.flh){dust(P.x,P.y-2,9,0,0,80,1.1);SFX.play('step')}}
 if(P.fly&&P.moving&&Math.random()<dt*26){const u=V[P.dir]||[0,1];spark(P.x-u[0]*34+(Math.random()-.5)*10,P.y-PK_CAO*P.flh+8-u[1]*16,pkCo().mau,P.run?2:1,26,.7,0)}}
{const _=updateFx;updateFx=function(dt){_(dt);if(!SG)pkTick(dt)}}
// đi lại trên không: chỉ bị mép bản đồ cản
{const _=resolve;resolve=function(o,ox,oy,b){if(o===P&&!SG&&(P.fly||P.flg)){P.x=Math.max(30,Math.min(W-30,P.x));P.y=Math.max(60,Math.min(H-20,P.y));return}return _(o,ox,oy,b)}}
{const _=switchScene;switchScene=function(...a){P.fly=0;P.flh=0;P.flg=null;return _(...a)}}
// ra tay, thiền, dùng phù: đáp xuống trước
const pkChan=()=>{if(!(P.fly||P.flh>0)||SG)return false;if(P.fly){pkXuong()}return true};
{const _=attack;attack=function(...a){if(!pkChan())return _(...a)}}{const _=kpCast;kpCast=function(...a){if(!pkChan())return _(...a)}}
{const _=setMed;setMed=function(v){if(v&&pkChan())return;return _(v)}}{const _=usePhu;usePhu=function(id){if(pkChan()){toast('Đáp xuống đã rồi mới dùng phù');return false}return _(id)}}
{const _=dash;dash=function(a){if(P.flg)return;return _(a)}}
// ai đánh tới được người đang bay
{const _=yHit;yHit=function(b,...a){if(!SG&&pkTren()&&!YFLY[b.yt]&&!LTS.o)return 0;return _(b,...a)}}
{const _=hurtPlayer;hurtPlayer=function(d,x,y){if(SG||!pkTren()||LTS.o)return _(d,x,y);if(!PX.aoe&&B&&FIGHT()&&!YFLY[B.yt]&&!B.ng)return;const h=P.hp;_(d,x,y);if(P.hp<h)pkXuong(1)}}
// ===== vẽ =====
// dáng ngự kiếm, 5 góc nhìn × 3 hàng (nhảy lên, gió 1, gió 2): p8-bay5 chắp tay sau lưng, p8-bayk5 một tay cầm vũ khí (ảnh để nắm tay trống, vũ khí ghép vào)
P8IMG.bay5=loadImg('sprites/p8-bay5.webp');P8IMG.bayk5=loadImg('sprites/p8-bayk5.webp');
const PK_TAY=[[-55,-82],[-37,-82],[2,-77],[54,-81],[57,-82]],PK_GK=[2.05,2.35,2.75,.75,.95],PK_GT=[-1.95,-2.05,-2.15,-1.2,-1.1];   // chỗ nắm tay; góc kiếm (mũi chúc ra sau), góc thương (mũi hướng lên)
function pkNguoi(x,y,sx,sy){
 if(P.atk>0||P.ks||P.rec>0||P.skill>0||P.hurt>0||P.ko>0||P.dash>0||P.blood>0||P.phc||P.phg)return false;
 const cam=P.weapon&&P8K,im=P8IMG[cam?'bayk5':'bay5'];if(!im.naturalWidth)return false;const c=P8C5[P.dir],s=SH/CH,w=320,bay=P.fly||P.flT,r=!bay||P.flA<PK_DEN?0:1+(Math.floor(t0*(P.moving?P.run?9:6:2.6))%2);
 ctx.save();ctx.translate(x,y);if(D8_LEFT[P.dir])ctx.scale(-1,1);ctx.scale(sx*s,sy*s);
 if(P.moving&&c>0&&c<4){ctx.rotate(P.run?.1:.05)}   // hơi đổ người theo hướng bay
 const ve=()=>ctx.drawImage(im,c*w,r*P8H,w,P8H,-w/2,-P8B,w,P8H);
 if(!cam)ve();else{const [hx,hy]=PK_TAY[c],th=wType()==='thuong',vk=()=>{if(th){const a=PK_GT[c];p8Line(P8K,hx-Math.cos(a)*120,hy-Math.sin(a)*120,a,310)}else{const a=PK_GK[c];p8Line(P8K,hx-Math.cos(a)*15,hy-Math.sin(a)*15,a,172)}};
  ve();vk();ctx.save();ctx.beginPath();ctx.ellipse(hx,hy,13,12,0,0,7);ctx.clip();ve();ctx.restore()}
 ctx.restore();return true}
function pkZ(){const h=P.flh||0;if(!(h>0))return 0;const e=h*h*(3-2*h),a=P.flA||0;let z=PK_CAO*e;if(P.fly||a>0&&P.flT){if(a<PK_DEN)z+=30*Math.sin(Math.min(1,a/PK_DEN)*Math.PI);else if(a<PK_DEN+.28)z-=9*Math.sin((a-PK_DEN)/.28*Math.PI);else z+=Math.sin((a-PK_DEN-.28)*2.6)*3}return z}   // độ cao đang bay
// chân người cao hơn mặt đất bao nhiêu: bay, đứng trên chiêu Huyền Giai (dương), đứng trong hố lún (âm)
function nguCao(){return pkZ()-(typeof AC_ALL!=='undefined'&&AC_ALL.length&&!(HGS&&HGS.h>4)?acSau(P.x,P.y):0)}const nguTren=()=>!SG&&HGS&&HGS.h>20;
const pkNang=f=>{const z=nguCao();if(!z)return f();ctx.save();ctx.translate(0,-z);f();ctx.restore()};
{const _=sprite;sprite=function(x,y,f,bob,sx,sy){const h=P.flh||0;if(!(h>0)||P.ko>0)return _(x,y,f,bob,sx,sy);
 const k=pkCo()||{im:PK[0].im,c:[2,10,61,10],mau:PK[0].c[1],tay:0},e=h*h*(3-2*h),z=pkZ(),u=V[P.dir]||[0,1],A=DIRANG[P.dir]||0,mv=P.moving;
 ctx.fillStyle='rgba(0,0,0,'+(.34-.14*e)+')';ctx.beginPath();ctx.ellipse(x,y-2,28-7*e,7-2*e,0,0,7);ctx.fill();
 const a=P.flA||0,len=P.fly||P.flT,den=len&&a<PK_DEN,zk=PK_CAO*(len?1:e),vx=k.c[2]-k.c[0],vy=k.c[3]-k.c[1];
 const kiem=(kx,ky,goc,ty,al)=>{ctx.save();ctx.globalAlpha*=al;ctx.translate(kx,ky);ctx.scale(1,.62+.38*(1-ty));ctx.rotate(goc);ctx.shadowColor=k.mau;ctx.shadowBlur=gfxFx()?10:0;const q=122*ty/Math.hypot(vx,vy);ctx.rotate(-Math.atan2(vy,vx));ctx.scale(q,q);ctx.imageSmoothingEnabled=k.c[1]!==k.c[3];if(k.im.width)ctx.drawImage(k.im,-(k.c[0]+vx*.5),-(k.c[1]+vy*.5));ctx.restore()};
 const vet=(P0,P1,w,al,dac)=>{let G=k.mau+al;if(!dac){G=ctx.createLinearGradient(P1[0],P1[1],P0[0],P0[1]);G.addColorStop(0,k.mau+al);G.addColorStop(1,k.mau+'00')}ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=G;ctx.lineCap=dac?'butt':'round';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(P0[0],P0[1]);ctx.lineTo(P1[0],P1[1]);ctx.stroke();ctx.restore()};
 let sau=null;
 if(den){   // kiếm rời tay (hoặc từ xa) lượn một vòng ra sau lưng rồi lao tới dưới chân
  const at=w=>{w=Math.max(0,Math.min(1,w));const q=1-Math.pow(1-w,2.2),sd=u[0]<-.1?1:-1,S=k.tay?[u[0]*14,-62-z]:[-u[0]*70+sd*250,-230],M=[(Math.abs(u[0])>.1?-u[0]*210:sd*190),-120+u[1]*-30],E=[0,-zk+2];return [x+(1-q)**2*S[0]+2*q*(1-q)*M[0]+q*q*E[0],y+(1-q)**2*S[1]+2*q*(1-q)*M[1]+q*q*E[1]]};
  const w=a/PK_DEN,p=at(w),o=at(w-.05),n=Math.max(0,(w-.82)/.18),g=Math.atan2(p[1]-o[1],p[0]-o[0]);let d=A-g;d=Math.atan2(Math.sin(d),Math.cos(d));
  const ve=()=>{for(let i=0;i<9;i++)vet(at(w-.05*(i+1)),at(w-.05*i),13-i*1.3,['cc','b4','9c','84','6c','54','3c','28','14'][i],1);kiem(p[0],p[1],g+d*n,.75+.25*w,Math.min(1,a*9))};
  if(p[1]>y-z-6)ve();else sau=ve}
 else{const lx=x,ly=len?y-zk-(z-zk)*.85+2:y-z+2;if(mv){const L=P.run?120:64,q=t0*(P.run?12:8),c0=[0,1,2,1][(q|0)%4],Z=P.run?230:165;vet([lx-u[0]*L,ly-u[1]*L*.6],[lx,ly],9,'88');ctx.save();ctx.translate(lx,ly);ctx.scale(1,.72);ctx.rotate(A);tcO('ngu-kiem',P.run?0:c0,1,0,0,Z,.8,.5,P.run?.6+.2*Math.sin(t0*30):.62);ctx.restore()}
  if(!len&&k.tay)kiem(x+(1-e)*u[0]*12,ly-(1-e)*46,A-(1-e)*2.4,.5+.5*e,Math.min(1,e*3));else kiem(lx,ly,A,len?1:.6+.4*e,len?1:Math.min(1,e*2.5))}
  const wp=P.weapon,wk=P8K;if(k.tay&&h>.12){P.weapon=null;P8K=null}P.moving=false;P.bongTat=1;try{if(!pkNguoi(x,y-z,sx,sy))_(x,y-z,f,0,sx,sy)}finally{P.weapon=wp;P8K=wk;P.moving=mv;P.bongTat=0}if(sau)sau()}}
