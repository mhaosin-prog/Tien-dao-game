// Ngự Kiếm Phi Hành (Trúc Cơ trở lên): phải trang bị phi kiếm ở ô Phi Hành. Bay qua mọi vật cản ở Hoang Dã và Hắc Thủy Đàm, tốn Linh Khí theo giây.
// Trên không: đòn cận chiến của thú chạy đất không với tới; chim, đạn, chiêu lớn và người khác vẫn đánh trúng. Trúng đòn lọt qua khiên thì rơi kiếm. Ra tay hay dùng phù là tự đáp xuống.
const PK_T=['Hạ Phẩm','Trung Phẩm','Thượng Phẩm'],PK_MP=60,PK_CAO=50,PK_ROI=3;
const PK=[{n:'Thanh Phong Phi Kiếm',sp:330,c:['#eafff6','#7fd8c0','#1f6a5c'],g:500,doi:{'yeu-dan-2':1}},{n:'Lưu Vân Phi Kiếm',sp:400,c:['#f2fbff','#86c4ff','#2a5aa8'],g:1500,doi:{'yeu-dan-2':3}},{n:'Kinh Hồng Phi Kiếm',sp:480,c:['#fff8dc','#ffc860','#a85a1a'],g:4000,doi:{'yeu-dan-2':6}}];
// thân kiếm nằm ngang, mũi chỉ sang phải (vẽ tạm bằng mã, có ảnh thật thì thay)
function pkVe(i){const [a,b,c]=PK[i].c,o=mkC(64,20),g=o.getContext('2d'),R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 R(16,7,38,6,'#10222a');R(54,8,4,4,'#10222a');R(58,9,3,2,'#10222a');R(16,8,38,4,b);R(16,8,38,2,a);R(54,9,4,2,a);R(20,11,30,1,c);for(let k=0;k<3;k++)R(23+k*9,9,4,2,c);
 R(12,3,5,14,'#10222a');R(13,4,3,12,'#e8b84a');R(13,4,1,12,'#fff0b8');R(4,7,9,6,'#10222a');R(5,8,7,4,c);R(6,8,1,4,'#e8b84a');R(9,8,1,4,'#e8b84a');R(1,7,4,6,'#10222a');R(2,8,2,4,'#e8b84a');return o}
PK.forEach((k,i)=>{k.im=pkVe(i);const ic=mkC(192,192),g=ic.getContext('2d');g.imageSmoothingEnabled=false;g.translate(96,96);g.rotate(-.78);g.shadowColor=k.c[1];g.shadowBlur=16;g.drawImage(k.im,-92,-29,184,58);const u=ic.toDataURL(),id='phi-kiem-'+i;
 ITEMS[id]={id,k:id,name:k.n,cat:'trang',type:'Phi hành · Phi kiếm',grade:PK_T[i],icon:u,price:k.g,doi:k.doi,slot:6,pk:i,main:['Tốc độ bay',k.sp+'%'],sub:[['Ô trang bị','Phi Hành'],['Yêu cầu','Trúc Cơ Kỳ'],['Hao tổn',PK_MP+' Linh Khí mỗi giây'],['Đổi bằng',Object.keys(k.doi).map(q=>k.doi[q]+' '+ITEMS[q].name).join(', ')+' · 💎 '+k.g]],sec2:'✦ Thông tin',desc:'Đạp kiếm mà bay, núi rừng sông suối không còn cản lối. Bay được ở Hoang Dã và Hắc Thủy Đàm. Ra tay hoặc bị đánh trúng qua khiên thì phải đáp xuống.',_img:Object.assign(new Image(),{src:u})};ITEMS[id].main[1]='+'+Math.round((k.sp/200-1)*100)+'% so với chạy';SMITH_BUY.push(ITEMS[id])});
const pkCo=()=>{const i=EQUIP[6],it=i&&ITEMS[i];return it&&it.pk!==undefined?PK[it.pk]:null};
const pkCho=()=>started&&P.lv>12&&!!pkCo()&&(scene==='wild'||scene==='dam')&&!FD.to&&!DU&&!DKP.st,pkBay=()=>P.fly?1:0;
const pkB=document.createElement('button');pkB.id='bay';pkB.hidden=true;pkB.setAttribute('aria-label','Ngự kiếm phi hành');pkB.innerHTML='<i></i><b class="nb">Ngự kiếm</b>';document.getElementById('run').after(pkB);
function pkLen(){if(!pkCho())return;if(P.flk>0){toast('Vừa rơi kiếm, chờ '+Math.ceil(P.flk)+' giây');return}if(P.lock||P.ko>0||P.hurt>0||P.ks||P.atk>0||P.skill>0||P.webT>0||typeof phuUnder==='function'&&phuUnder())return;if(P.mp<PK_MP*3){toast('Không đủ Linh Khí để ngự kiếm');return}
 setMed(0);P.fly=1;P.flh=P.flh||0;P.moving=false;SFX.play('swing',1.3);kpWave(P.x,P.y-4,80,pkCo().c[1],{lw:7});dust(P.x,P.y-2,10,0,0,90,1.2)}
// chỗ đáp gần nhất đứng được
function pkCho2(x,y){if(walkOK(x,y))return [x,y];for(let r=16;r<1200;r+=16)for(let i=0;i<20;i++){const a=i/20*6.2832+r,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r;if(u>20&&v>20&&u<W-20&&v<H-20&&walkOK(u,v))return [u,v]}return null}
function pkXuong(roi){if(!P.fly)return;const q=pkCho2(P.x,P.y);P.fly=0;P.flg=q&&(q[0]!==P.x||q[1]!==P.y)?q:null;if(roi){P.flk=PK_ROI;floats.push({x:P.x,y:P.y-170,t:1.3,s:'Rơi kiếm!',c:'#ff9a7a',big:1});shake(4,.25)}}
const pkTren=()=>(P.flh||0)>.45;
tapBtn(pkB,()=>{P.fly?pkXuong():pkLen()});
function pkTick(dt){
 const cho=pkCho();setHid(pkB,!cho);pkB.classList.toggle('on',!!P.fly);if(P.flk>0)P.flk-=dt;
 if(P.fly){if(!cho||P.lock||P.ko>0)pkXuong(P.ko>0);else{P.mp=Math.max(0,P.mp-PK_MP*dt);P.khT=Math.max(P.khT||0,0);if(P.mp<=0){toast('Cạn Linh Khí, phải đáp xuống');pkXuong()}}}
 if(P.fly)P.flh=Math.min(1,(P.flh||0)+dt*2.6);
 else if(P.flh>0){if(P.flg){const [x,y]=P.flg,d=Math.hypot(x-P.x,y-P.y),m=700*dt;P.moving=false;if(d<=m){P.x=x;P.y=y;P.flg=null}else{P.x+=(x-P.x)/d*m;P.y+=(y-P.y)/d*m}P.flh=Math.max(.3,P.flh-dt)}else P.flh=Math.max(0,P.flh-dt*(P.flk>0?5:3));if(!P.flh){dust(P.x,P.y-2,9,0,0,80,1.1);SFX.play('step')}}
 if(P.fly&&P.moving&&Math.random()<dt*26){const u=V[P.dir]||[0,1];spark(P.x-u[0]*34+(Math.random()-.5)*10,P.y-PK_CAO*P.flh+8-u[1]*16,pkCo().c[1],1,26,.7,0)}}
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
function pkZ(){const h=P.flh||0;if(!(h>0))return 0;const e=h*h*(3-2*h);return PK_CAO*e+(e>.9?Math.sin(t0*2.6)*3:0)}   // độ cao đang bay
const pkNang=f=>{const z=pkZ();if(!z)return f();ctx.save();ctx.translate(0,-z);f();ctx.restore()};
{const _=sprite;sprite=function(x,y,f,bob,sx,sy){const h=P.flh||0;if(!(h>0)||P.ko>0)return _(x,y,f,bob,sx,sy);
 const k=pkCo()||PK[P.flq||0],e=h*h*(3-2*h),z=pkZ(),u=V[P.dir]||[0,1],A=DIRANG[P.dir]||0,mv=P.moving;
 ctx.fillStyle='rgba(0,0,0,'+(.34-.14*e)+')';ctx.beginPath();ctx.ellipse(x,y-2,28-7*e,7-2*e,0,0,7);ctx.fill();
 ctx.save();ctx.translate(x,y-z+2);if(mv){ctx.globalCompositeOperation='lighter';const L=70,G=ctx.createLinearGradient(0,0,-u[0]*L,-u[1]*L*.6);G.addColorStop(0,k.c[1]+'aa');G.addColorStop(1,k.c[1]+'00');ctx.strokeStyle=G;ctx.lineCap='round';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-u[0]*L,-u[1]*L*.6);ctx.stroke();ctx.globalCompositeOperation='source-over'}
 ctx.scale(1,.62);ctx.rotate(A);ctx.shadowColor=k.c[1];ctx.shadowBlur=gfxFx()?10:0;const w=118*Math.min(1,.4+e*.7);ctx.imageSmoothingEnabled=false;ctx.drawImage(k.im,-w/2,-w*.156,w,w*.312);ctx.restore();
 P.moving=false;P.bongTat=1;try{_(x,y-z,f,0,sx,sy)}finally{P.moving=mv;P.bongTat=0}}}
pkB.style.setProperty('--bay','url('+ITEMS['phi-kiem-1'].icon+')');
