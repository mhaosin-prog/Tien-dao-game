// Mỏ Linh Thạch: mạch quặng đào bằng cuốc khoáng, Thạch Giáp Thú canh mỏ, đổi bầy yêu thú / đồ rơi khi ra vào mỏ.
// Quặng: Sắt, Đồng (Mỏ Ngoài), Linh Thạch Khoáng (trong hầm), Huyết Tinh Thạch (Linh Mạch, rất hiếm).
const ORE_DEF={   // [id, tên, giá bán, thời gian đào (giây), hồi lại (giây), cột trong sheet, mô tả]
 sat:['quang-sat','Quặng Sắt',4,3,60,0,'Quặng sắt thô lẫn đá xám, vân kim loại lấp lánh. Thợ Rèn dùng luyện thép rèn binh khí, giáp trụ.'],
 dong:['quang-dong','Quặng Đồng',5,3.5,75,1,'Quặng đồng màu cam nâu, lốm đốm gỉ xanh. Thợ Rèn dùng đúc chuôi kiếm, khoá giáp, đinh tán.'],
 linh:['linh-khoang','Linh Thạch Khoáng',14,6,120,2,'Tinh thể linh thạch còn nguyên khí mạch, chưa qua mài giũa. Dùng chế trận kỳ, bán cũng được giá.'],
 huyet:['huyet-tinh','Huyết Tinh Thạch',80,14,600,3,'Tinh thạch đỏ thẫm kết từ máu yêu thú thấm xuống linh mạch qua trăm năm. Cực hiếm, nguyên liệu rèn bộ Huyết Nha.'],
 thiet:['huyen-thiet','Huyền Thiết Khoáng',30,8,150,8,'Quặng đen ánh lam, nặng gấp ba sắt thường, vân bạc chạy ngầm bên trong. Bộ trang bị Trúc Cơ nào cũng cần.'],
 ngoc:['thanh-phong-ngoc','Thanh Phong Ngọc',90,14,420,9,'Ngọc xanh trong, vân gió xoáy ngầm trong đá, áp tai nghe tiếng gió. Nguyên liệu rèn bộ Thanh Loan.']};
const ORE_TC={thiet:1,ngoc:1};   // chỉ người Trúc Cơ mới đào nổi
for(const k in ORE_DEF){const [id,name,sell,T,R,col,desc]=ORE_DEF[k];
 ITEMS[id]={id,k:id,name,sell,cat:'yeu',type:'Khoáng thạch · Mỏ Linh Thạch',grade:k==='huyet'||ORE_TC[k]?'Nhị Giai':'Nhất Giai',icon:'assets/items/'+id+'.png',
  main:['Nguyên liệu','Thợ Rèn'],sub:[['Nguồn',k==='huyet'||ORE_TC[k]?'Linh Mạch (Mỏ Linh Thạch)':'Mạch quặng · Thạch Giáp Thú'],['Thời gian đào',T+' giây'],['Giá bán','💎 '+sell]],sec2:'✦ Thông tin',desc,_img:loadImg('items/'+id+'.png')}}
const oreImg=loadImg('mine/ore-nodes.webp'),oreImg2=loadImg('mine/ore-nodes2.webp'),pickaxeImg=loadImg('sprites/kp-cuockhoang.webp');
// mạch quặng (toạ độ ảnh): st 1 = còn quặng, 0 = đã cạn (đang hồi)
const ONODES=[['sat',1060,450],['sat',1146,1256],['sat',905,700],['dong',880,1170],['dong',1164,624],['dong',1080,1390],
 ['linh',1580,500],['linh',1860,840],['linh',1800,1260],['linh',2160,740],['linh',2500,840],['linh',2300,950],['huyet',2390,750],
 ['thiet',1990,860],['thiet',2130,920],['thiet',2430,920],['thiet',2230,820],['ngoc',2530,720],['ngoc',2350,840]]
 .map(([k,x,y])=>({k,x:x*MSC,y:y*MSC,st:1,rt:0,t:Math.random()*6,fin:0}));
function mineNodeBlock(x,y){for(const n of ONODES){const dx=(x-n.x)/44,dy=(y-n.y+4)/18;if(dx*dx+dy*dy<1)return true}return false}
// ===== Thạch Giáp Thú =====
const ROCK_SP=[[1000,640,4,5],[1132,1092,4,5],[1250,900,4,5],[1850,870,5,6],[1660,500,5,6],[1860,1280,6,7],[1720,1220,6,7]];
// Linh Mạch: ổ 5 Thạch Giáp Thú tầng 8–10. Thạch Giáp Thú Vương là dạng Trúc Cơ của chúng (trucco.js), không còn là boss đứng sẵn
const MBZ={x:2330*MSC,y:825*MSC,r:290*MSC,k:.63};
{const _s=setBoarLv;setBoarLv=function(b,L){_s(b,L);if(!b.rock)return;   // da đá dày: máu, giáp cao; chậm hơn lợn rừng
 const hm=b.boss?16:b.guard?2.6:1.6,dm=b.boss?1.4:b.guard?1.35:1.7;b.max=b.hp=Math.round(b.max*hm);b.def=Math.round(b.def*dm);b.atk=Math.round(b.atk*(b.boss?1.44:.95));b.sc=b.boss?1.4:b.guard?1.35:Math.min(1.35,1.12+.04*(L-4))}}
const newRNest=i=>{const a=i/5*6.283-1.57,x=MBZ.x+Math.cos(a)*250,y=MBZ.y+Math.sin(a)*145,L=i?8+(i&1):10,o=Object.assign(newBoar(x,y),{rock:1,nest:1,hx:x,hy:y,la:L,lb:L,dir:'down'});setBoarLv(o,L);return o};
let MINE_B=ROCK_SP.map(([x,y,a,b])=>{const o=Object.assign(newBoar(x*MSC,y*MSC),{rock:1,hx:x*MSC,hy:y*MSC,la:a,lb:b,dir:'left'});setBoarLv(o,a+((Math.random()*(b-a+1))|0));return o}).concat([0,1,2,3,4].map(newRNest)),MINE_D=[],WILD_B=null,WILD_D=null,WILD_YG=[];
function rockDeadTick(){   // hồi sinh tại chỗ canh khi người chơi đã đi xa
 if(B.ft<(B.nest?90:35)||Math.hypot(B.hx-P.x,B.hy-P.y)<520)return;
 B.x=B.hx;B.y=B.hy;setBoarLv(B,B.la+((Math.random()*(B.lb-B.la+1))|0));B.st='idle';B.tm=1.5;B.dir='down';B.fin=.6;B.kb=0;B.stun=0;B.burn=null;B.slow=0;B.frz=0;B.par=0;B.skCd=2}
{const _u=updateBoar;updateBoar=function(dt){
 if(B.rock&&!B.boss&&!B.guard&&B.st==='move'&&Math.hypot(B.hx-B.x,B.hy-B.y)>300){const n=Math.hypot(B.hx-B.x,B.hy-B.y);B.wx=(B.hx-B.x)/n;B.wy=(B.hy-B.y)/n;B.dir=boarDir(B.wx,B.wy)}   // không rời xa chỗ canh
 _u(dt)}}
{const _sd=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){if(!(B&&B.rock))return _sd(x,y,L,boss,wolf);
 let i=0;const add=(id,n)=>{const a=-1.2-Math.random()*.8+i*.9;i++;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*70+(Math.random()-.5)*40,vy:Math.random()*30,z:0,vz:240+Math.random()*60,t:0})};
 if(B.boss){const A=(id,n)=>{const a=Math.random()*6.28,s=60+Math.random()*90;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5,z:0,vz:260+Math.random()*80,t:0})};
  A('huyet-tinh',2);A('linh-khoang',4);A('quang-sat',4);A('quang-dong',3);for(let k=0;k<3;k++)A('yeu-dan-1',1);A(STONE_ID,40+((Math.random()*31)|0));return}
 if(B.nest){add('linh-khoang',1+(Math.random()<.5?1:0));add('quang-sat',2);if(Math.random()<.6)add('yeu-dan-1',1);if(Math.random()<.15)add('huyet-tinh',1);return}
 if(Math.random()<.65)add('quang-sat',1+(Math.random()<.4?1:0));if(Math.random()<.35)add('quang-dong',1);if(Math.random()<.22)add('linh-khoang',1);
 if(Math.random()<YD_P[Math.min(12,L)])add('yeu-dan-1',1);if(Math.random()<.5)add(STONE_ID,2+((Math.random()*4)|0))}}
// đổi bầy yêu thú và đồ rơi trên đất khi ra / vào mỏ
function mineSwap(from,to){
 const kd=s=>s==='mine'||s==='dam'||s==='thap'?s:'wild',a=kd(from),b=kd(to);if(a===b)return;
 const o=BOARS.splice(0),d=DROPS.splice(0),yg=YG.splice(0);if(a==='mine'){MINE_B=o;MINE_D=d}else if(a==='dam'){DAM_B=o;DAM_D=d;DAM_YG.push(...yg)}else if(a!=='thap'){WILD_B=o;WILD_D=d;WILD_YG=yg}
 if(b==='mine'){BOARS.push(...MINE_B);DROPS.push(...MINE_D)}else if(b==='dam'){BOARS.push(...DAM_B);DROPS.push(...DAM_D);YG.push(...DAM_YG.splice(0))}else if(WILD_B&&b!=='thap'){BOARS.push(...WILD_B);DROPS.push(...WILD_D);YG.push(...WILD_YG);WILD_B=null}
 YP.length=YZ.length=YL.length=0;if(typeof macClear==='function')macClear();
 TGT.b=null;TGT.t=0;TGT.lock=0;if(typeof E2!=='undefined')E2.length=0;if(typeof ES!=='undefined')ES.wall=null;if(typeof MSK!=='undefined')MSK.length=0;P.mine=null;
}
// ===== đào quặng =====
const mineBtn=document.getElementById('mineBtn');let mnAct=null,mnZone='',mnTip=0;
function updateMine(dt){
 updateMSK(dt);
 for(const n of ONODES){n.t+=dt;if(n.fin>0)n.fin-=dt;if(!n.st){n.rt-=dt;if(n.rt<=0){n.st=1;n.fin=.8}}}
 if(scene!=='mine'){setHid(mineBtn,true);P.mine=null;return}
 if(!FD.to){const z=mineZone(P.x,P.y);if(z!==mnZone){mnZone=z;banner.s='Mỏ Linh Thạch · '+z+(z==='Linh Mạch'?' · Linh khí ×2':z==='Lán Thợ Mỏ'?' · An toàn':'');banner.t=3}}
 if(!mnTip&&started){mnTip=1;toast('Mỏ Linh Thạch: Thạch Giáp Thú tầng 4–7 canh mỏ, Linh Mạch là ổ của những con tầng 8–10. Lại gần mạch quặng bấm ⛏️ để đào.')}
 const ok=started&&!P.lock&&!P.ks&&P.ko<=0&&!FD.to;let best=null,bd=95;
 if(ok&&!P.mine)for(const n of ONODES){if(!n.st)continue;const d=Math.hypot(P.x-n.x,(P.y-n.y)*1.2);if(d<bd){bd=d;best=n}}
 updateDig(dt);mnAct=P.mine?null:best;setHid(mineBtn,!mnAct);
 if(mnAct){const t='⛏️ Đào '+ITEMS[ORE_DEF[mnAct.k][0]].name;if(mineBtn._t!==t){mineBtn._t=t;mineBtn.querySelector('b').textContent=t}}
}
mineBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const n=mnAct;if(!n||P.ks||P.mine)return;if(INV.length>=INV_CAP&&!invN(ORE_DEF[n.k][0])){toast('Nhẫn trữ vật đã đầy, chưa đào được');return}
 if(ORE_TC[n.k]&&P.lv<13){toast(ITEMS[ORE_DEF[n.k][0]].name+' cứng vô cùng, Trúc Cơ Kỳ mới đào nổi');return}
 if(n.k==='huyet'&&P.lv<6){toast('Huyết Tinh Thạch cứng như sắt nguội, cần tu vi Luyện Khí Tầng 6 mới đào nổi');return}
 setMed(0);P.atk=0;P.dash=0;P.dir=angDir(Math.atan2(n.y-P.y,n.x-P.x));P.mine={n,t:0,T:ORE_DEF[n.k][3],ev:-1};
 if(n.k==='huyet'){elReveal();toast('Linh mạch rung động… cả khu Linh Mạch đã nhận ra!')}});
function digCancel(why){P.mine=null;floats.push({x:P.x,y:P.y-150,t:.9,s:why,c:'#ff9a8a'})}
const DIG_P=.8;   // một nhát cuốc: cầm, giơ, bổ, kéo
function updateDig(dt){
 const k=P.mine;if(!k)return;
 if(!k.n.st){P.mine=null;return}
 if(P.hurt>0){digCancel('Bị tấn công, ngắt đào');return}
 if(movingInput()||P.ks||P.atk>0||P.dash>0||P.ko>0||P.med){digCancel('Ngắt đào');return}
 if(k.n.k==='huyet')elReveal();
 k.t+=dt;const sw=Math.floor(k.t/DIG_P),ph=(k.t%DIG_P)/DIG_P;
 if(ph>=.5&&k.ev<sw){k.ev=sw;const n=k.n,c=n.k==='linh'?'#9fe8ff':n.k==='huyet'?'#ff7a7a':n.k==='dong'?'#e8a060':'#c8c8c8';   // bổ trúng: đá vụn, tia lửa
  dust(n.x,n.y-10,4,0,0,60,.9);spark(n.x+(Math.random()-.5)*30,n.y-30,c,5,90,.45,18);shake(1.5,.08);SFX.play('hit')}
 if(k.t>=k.T){const n=k.n,[id,name]=ORE_DEF[n.k];P.mine=null;
  const cnt=n.k==='sat'?1+((Math.random()*3)|0):n.k==='dong'?1+(Math.random()<.5?1:0):n.k==='linh'?1+(Math.random()<.3?1:0):n.k==='thiet'?2+((Math.random()*3)|0):n.k==='ngoc'?1+(Math.random()<.4?1:0):1;
  if(INV.length>=INV_CAP&&!invN(id)){toast('Nhẫn trữ vật đã đầy');return}
  invAdd(id,cnt);let msg='+'+cnt+' '+name;
  if(n.k==='linh'){const s=3+((Math.random()*4)|0);invPut(STONE_ID,s);msg+=' · +'+s+' linh thạch'}
  n.st=0;n.rt=ORE_DEF[n.k][4];msg+=vMo(n.k);floats.push({x:n.x,y:n.y-70,t:1.2,s:msg,c:n.k==='huyet'?'#ff9a9a':'#ffe2a0',big:n.k==='huyet'?1:0});
  spark(n.x,n.y-40,n.k==='linh'?'#9fe8ff':n.k==='huyet'?'#ff7a7a':'#ffe2a0',12,90,.7,30);shake(3,.15);SFX.play(n.k==='huyet'?'perfect':'absorb');charPanel.refresh();nqSu('dao')}
}
{const _k=kpSprite;kpSprite=function(){if(P.mine&&!P.ks){const ph=(P.mine.t%DIG_P)/DIG_P;return [pickaxeImg,331,302,ph<.22?0:ph<.5?1:ph<.75?2:3]}return _k()}}
{const _d=drawPickBar;drawPickBar=function(){_d();const k=P.mine;if(!k||scene!=='mine')return;const w=76,h=8,x=P.x-w/2,y=P.y+16,f=Math.min(1,k.t/k.T),nm=ITEMS[ORE_DEF[k.n.k][0]].name;
 ctx.save();ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-2,y-2,w+4,h+4);ctx.fillStyle=k.n.k==='huyet'?'#ff7a7a':k.n.k==='linh'?'#8fe0ff':'#e8c890';ctx.fillRect(x,y,w*f,h);
 ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.75)';const s='Đang đào '+nm+' · '+Math.ceil(k.T-k.t)+'s';
 ctx.strokeText(s,P.x,y+h+14);ctx.fillStyle='#fff';ctx.fillText(s,P.x,y+h+14);ctx.restore()}}
// ===== vẽ =====
function drawNode(n){
 const S=n.k==='linh'||n.k==='huyet'||n.k==='ngoc'?135:122,o2=!!ORE_TC[n.k],im=o2?oreImg2:oreImg,col=o2?ORE_DEF[n.k][5]-8+(n.st?0:2):ORE_DEF[n.k][5]+(n.st?0:4),al=n.fin>0?1-n.fin/.8:1;
 ctx.save();ctx.globalAlpha=al;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(n.x,n.y-2,S*.3,S*.09,0,0,7);ctx.fill();
 if(n.st&&(n.k==='linh'||n.k==='huyet'||o2))glow(n.k==='linh'?'120,220,255':n.k==='thiet'?'110,140,220':n.k==='ngoc'?'90,240,210':'255,80,80',n.x,n.y-S*.4,S*.6,S*.55,.3+.15*Math.sin(n.t*2.4));
 if(im.complete&&im.naturalWidth)ctx.drawImage(im,col*300,0,300,300,n.x-S/2,n.y-S*292/300,S,S);
 if(n.st&&n===mnAct){ctx.globalAlpha=.5+.3*Math.sin(n.t*6);ctx.strokeStyle='#ffe2a0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(n.x,n.y-2,S*.36,S*.12,0,0,7);ctx.stroke()}
 if(n.st&&n.k==='huyet'&&Math.random()<.06)spark(n.x+(Math.random()-.5)*50,n.y-S*.6,'#ffb0b0',1,30,.6,10);
 ctx.restore()}
function mineObjs(){
 const out=[];for(const n of ONODES)if(n.x>VIEW.x0-120&&n.x<VIEW.x1+120&&n.y>VIEW.y0-40&&n.y<VIEW.y1+200)out.push({y:n.y,f:()=>drawNode(n)});
 for(const e of MSK)if(e.k==='spike'&&e.t>=0)out.push({y:e.y,f:()=>drawSpike(e)});
 return out.concat(mineOccItems([P].concat(BOARS.filter(b=>b.st!=='dead'))))}
// biển "Lối xuống Mạch Sâu" ở hầm dưới
function drawMineSigns(){if(scene!=='mine')return;const x=1995*MSC,y=1150*MSC,d=Math.hypot(P.x-x,P.y-y),a=Math.max(0,Math.min(1,(520-d)/160));if(a<=0)return;
 ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='bold 20px system-ui';const s='⬇ Lối xuống Mạch Sâu',w=ctx.measureText(s).width+30;
 ctx.fillStyle='rgba(28,16,10,.82)';ctx.strokeStyle='#c9a45a';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect?ctx.roundRect(x-w/2,y-30,w,50,8):ctx.rect(x-w/2,y-30,w,50);ctx.fill();ctx.stroke();
 ctx.fillStyle='#f3d79a';ctx.fillText(s,x,y-6);ctx.font='13px system-ui';ctx.fillStyle='#ff9a8a';ctx.fillText('Sắp mở',x,y+12);ctx.restore();
 if(d<110&&!drawMineSigns.t){drawMineSigns.t=1;toast('Lối xuống Mạch Sâu đã bị đá lở chặn, chưa thể đi qua')}else if(d>200)drawMineSigns.t=0}
