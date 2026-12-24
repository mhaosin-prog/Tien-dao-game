// Boss Mặc Lân Mãng (Thủy, tầng 12) ở Huyền Đàm, Hắc Thủy Đàm. Dạng Luyện Khí; lên Trúc Cơ tiến hoá thành Mặc Giao, Kim Đan thành Mặc Giao Long.
// Chiêu: Táp · Mặc Thủy (vũng mực, tối màn hình) · Triền Thân (vòng siết hở một khe) · Triều Dâng (sóng quét, chừa một làn trống)
//        · Hắc Oa (xoáy nước hút, trồi lên táp; trượt thì choáng) · Lột Xác (nửa máu, một lần: để lại xác giả nổ mực, sau đó nhanh hơn)
let MAC_HP=68,MAC_ATK=3.6,MAC_LAN=.65;   // huyết mạch long tộc: máu, công vượt xa yêu thú khác; Long Lân: chỉ nhận 65% sát thương trừ lúc choáng
const MAC_RESP=150,MCC=384,MIMG=loadImg('enemies/mac.webp'),MIM2=loadImg('enemies/mac2.webp');
YT.mac={n:'Mặc Lân Mãng',el:'thuy',hp:MAC_HP,atk:MAC_ATK,def:1.6,sp:150,S:330,base:.8,rg:620,sh:84,av:[132,196,120],im:MIMG};
YT.xac={n:'Xác Lột',el:'thuy',hp:.5,atk:1,def:.2,sp:0,S:330,base:.8,rg:0,sh:80,av:[110,410,170],im:MIM2};
YLOOT.mac=[];YLOOT.xac=[];
for(const [id,name,sell,p,desc] of [['mac-lan','Mặc Lân',60,1,'Vảy đen của Mặc Lân Mãng, viền ánh lam, nước không thấm, đao kiếm khó xuyên. Vật liệu quý, để dành rèn trang bị cảnh giới Trúc Cơ.'],['giao-chau','Giao Châu',160,.4,'Viên châu kết trong đầu mãng xà sắp hoá giao, bên trong như có sóng cuộn. Vật liệu cực quý, để dành cho cảnh giới Trúc Cơ.']])
 ITEMS[id]={id,k:id,name,sell,p,cat:'yeu',type:'Yêu liệu · Mặc Lân Mãng',grade:'Nhị Giai',icon:'assets/items/'+id+'.png',main:['Nguyên liệu','Trúc Cơ'],sub:[['Nguồn','Mặc Lân Mãng (Hắc Thủy Đàm)'],['Tỉ lệ rơi',Math.round(p*100)+'%'],['Giá bán','💎 '+sell]],sec2:'✦ Thông tin',desc,_img:loadImg('items/'+id+'.png')};
let MAC=null;const MB=[],MZ=[],MW2=[];   // cầu mực đang bay, vũng mực, đợt sóng
function macClear(){MB.length=MZ.length=MW2.length=0;P.inkT=0}
function macSpawn(){MAC=Object.assign(newBoar(DBZ.x,DBZ.y),{yt:'mac',boss:1,hx:DBZ.x,hy:DBZ.y,face:1,h:0,g:{m:[],ar:''}});setBoarLv(MAC,12);MAC.sc=1;MAC.cd=1.5;BOARS.push(MAC);if(typeof saveBosses==='function')saveBosses()}
function macReborn(){for(let i=BOARS.length-1;i>=0;i--)if(BOARS[i].yt==='xac')BOARS.splice(i,1);const b=MAC;for(const k in b)delete b[k];Object.assign(b,newBoar(DBZ.x,DBZ.y),{yt:'mac',boss:1,hx:DBZ.x,hy:DBZ.y,face:1,h:0,fin:.6,g:{m:[],ar:''}});setBoarLv(b,12);b.sc=1;b.cd=1.5;if(Math.hypot(P.x-b.x,P.y-b.y)<1500){banner.s='Mặc Lân Mãng đã tái xuất!';banner.t=3;shake(4,.3)}}
const mSay=(b,s)=>floats.push({x:b.x,y:b.y-230,t:1.3,s,c:'#9ff0f0',big:1});
const mSplash=(x,y,s=170)=>{E2MAC.push({x,y,s,t:0});SFX.play('hitH');shake(4,.2)},E2MAC=[];
const mIn=(x,y,m=0)=>((x-DBZ.x)/(DBZ.r+m))**2+((y-DBZ.y)/((DBZ.r+m)*DBZ.k))**2<1;
const mP2=b=>b.p2?.76:1;   // nửa máu trở xuống: báo trước và nghỉ ngắn hơn
function mPick(b,d){const L=[['ink',3],['coil',d<330?3:1],['wave',2.4],['whirl',2.4]].filter(x=>x[0]!==b.last);let s=L.reduce((a,x)=>a+x[1],0)*Math.random();for(const x of L){if((s-=x[1])<0)return x[0]}return 'ink'}
function macTick(dt){
 const b=B;boarStatus(dt);if(B!==b)B=b;b.t+=dt;if(b.fl>0)b.fl-=dt;if(b.fin>0)b.fin-=dt;if(b.cd>0)b.cd-=dt;if(b.skCd>0)b.skCd-=dt;
 const mvs=(vx,vy,sp)=>{const n=Math.hypot(vx,vy)||1,ox=b.x,oy=b.y,k=sp*dt*(b.slow>0?.75:1);b.x+=vx/n*k;b.y+=vy/n*k;if(!walkDam(b.x,b.y,1)){b.x=ox;b.y=oy}};
 if(b.st==='dead'){b.ft+=dt;b.hid=0;b.zy=0;if(!b.fell&&b.ft>.4){b.fell=1;mSplash(b.x,b.y,220);for(const o of BOARS)if(o.yt==='xac'&&o.st!=='dead'){o.st='dead';o.ft=9}MB.length=MW2.length=0}if(b.ft>MAC_RESP)macReborn();return}
 if(b.stun>0&&!/^(coil|dive|whirl|molt|under)$/.test(b.st)){b.stun-=dt;return}b.stun=0;
 const dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy*1.2),look=()=>{b.dir=boarDir(dx,dy);if(Math.abs(dx)>8)b.face=dx<0?-1:1},gone=P.ko>0||!mIn(P.x,P.y,170);
 if(b.tt>0)b.tt-=dt;const k=b.tt0?1-b.tt/b.tt0:0;
 if(b.st==='idle'){b.dir='down';b.hp=Math.min(b.max,b.hp+b.max*.04*dt);if(b.p2&&b.hp>=b.max)b.p2=0;if(P.ko<=0&&!stealthOn()&&mIn(P.x,P.y,-20)){look();ySet(b,'wake',1.3);banner.s='Mặc Lân Mãng thức giấc!';banner.t=3;SFX.play('hurt');shake(6,.6)}return}
 if(b.st==='home'){mvs(b.hx-b.x,b.hy-b.y,220);b.dir=boarDir(b.hx-b.x,b.hy-b.y);b.face=b.hx<b.x?-1:1;b.hp=Math.min(b.max,b.hp+b.max*.06*dt);if(Math.hypot(b.hx-b.x,b.hy-b.y)<20)b.st='idle';else if(!gone&&mIn(P.x,P.y,-20))b.st='chase';return}
 // nửa máu: Lột Xác một lần
 if(b.st==='chase'&&!b.p2&&b.hp<b.max*.5){ySet(b,'molt',1.1);mSay(b,'Lột Xác!');SFX.play('shatter');return}
 switch(b.st){
 case 'wake':if(b.tt<=0){b.st='chase';b.cd=.5;b.skCd=1.2}break;
 case 'mtele':if(b.tt>.16)yLock(b,dx,dy);if(b.tt<=0){ySet(b,'mbite',.42);SFX.play('snort')}break;
 case 'mbite':if(k<.6)mvs(b.cx,b.cy,520*(1-k));if(k>.12&&k<.75)yHit(b,112,1.25,b.x,b.y);if(b.tt<=0){b.st='chase';b.cd=1.3*mP2(b)}break;
 case 'ink':look();if(b.tt<=0){const n=b.p2?5:3;for(let i=0;i<n;i++){const a=i*2.4+Math.random(),r=i?90+Math.random()*120:0,lead=P.moving?V[P.dir]:[0,0];MB.push({x0:b.x+b.face*70,y0:b.y-170,x:P.x+lead[0]*60*(i?0:1)+Math.cos(a)*r,y:P.y+lead[1]*46*(i?0:1)+Math.sin(a)*r*.65,t:-i*.09,D:.75,b})}SFX.play('swing');ySet(b,'rest',.6*mP2(b))}break;
 case 'coilt':{b.cxp=P.x;b.cyp=P.y;if(b.tt<=0&&plKin(b)){ySet(b,'daze',2.4);b.zy=0;mSay(b,'Siết hụt!');break}if(b.tt<=0){b.x=b.cxp;b.y=b.cyp;ySet(b,'coil',b.p2?2.3:2.8,{R:205,in:1});b.zy=b.y-120;SFX.play('snort')}break}
 case 'coil':{const R=b.R=205-135*Math.max(0,(k-.12)/.88);b.zy=b.y-R*.62;const px=P.x-b.x,py=P.y-b.y,q=Math.hypot(px/R,py/(R*.64)),a=Math.atan2(py/.64,px),gap=a>1.05&&a<2.25;
   if(P.ko<=0&&!gap&&q>.74&&q<1.22&&!plKin(b)){const s=q<1?.74:1.22,ox=P.x,oy=P.y;P.x=b.x+px/q*s;P.y=b.y+py/q*s;if(!walkDam(P.x,P.y)){P.x=ox;P.y=oy}}   // thân rắn chắn đường, chỉ khe giữa đầu và đuôi là hở
   const inside=q<=1;if(!inside&&q>1.15&&k<.96){ySet(b,'daze',2.4);b.zy=0;mSay(b,'Siết hụt!');break}
   if(b.tt<=0){b.zy=0;if(inside&&P.ko<=0){const h=P.hp;P.dash=0;mHurt(b,b.atk*2,b.x,b.y-1,.7);if(P.hp<h)floats.push({x:P.x,y:P.y-168,t:1.1,s:'Bị siết!',c:'#ff9ab0',big:1});shake(6,.3);b.st='chase';b.cd=1.2}else ySet(b,'daze',2.4)}break}
 case 'roar':if(b.tt<=0){b.st='waves';b.tt=b.tt0=b.p2?4.4:3.1}break;
 case 'waves':look();if(b.tt<=0){b.st='chase';b.cd=.8}break;
 case 'dive':if(b.tt<=0){b.hid=1;mSplash(b.x,b.y,200);const a=Math.random()*6.283;let x=P.x+Math.cos(a)*90,y=P.y+Math.sin(a)*60;if(!mIn(x,y,-90)){x=P.x+(DBZ.x-P.x)*.3;y=P.y+(DBZ.y-P.y)*.3}b.x=x;b.y=y;ySet(b,'whirl',b.p2?2.8:3.3)}break;
 case 'whirl':{const R=250;if(P.ko<=0&&P.dash<=0&&d<R&&!plKin(b)){const f=(60+95*k)*dt,n=Math.hypot(dx,dy)||1,ox=P.x,oy=P.y;if(n>12){P.x-=(dx/n+dy/n*.5)*f;P.y-=(dy/n-dx/n*.5)*f;resolve(P,ox,oy,0)}}
   if(b.tt<=0){b.hid=0;look();mSplash(b.x,b.y,260);if(P.ko<=0&&d<112){mHurt(b,b.atk*1.8,b.x,b.y,.5);ySet(b,'rest',.8)}else{ySet(b,'daze',2.6);mSay(b,'Táp hụt!')}}break}
 case 'molt':if(b.tt<=0){const o=Object.assign(newBoar(b.x,b.y),{yt:'xac',g:{m:[]},face:b.face,h:0,st:'xsit',life:10,hx:b.x,hy:b.y});setBoarLv(o,12);o.sc=1;BOARS.push(o);b.p2=1;b.hid=1;mSplash(b.x,b.y,200);if(TGT.b===b){TGT.b=o;TGT.lock=0}const a=Math.atan2(P.y-b.y,P.x-b.x),c=[a,a+1,a-1,a+3].map(z=>[P.x+Math.cos(z)*230,P.y+Math.sin(z)*150]).find(z=>mIn(z[0],z[1],-60))||[DBZ.x,DBZ.y];b.x=c[0];b.y=c[1];ySet(b,'under',2.4)}break;
 case 'under':if(b.tt<=0){b.hid=0;look();mSplash(b.x,b.y,230);ySet(b,'wake',.8);mSay(b,'Cuồng Nộ!')}break;
 case 'rest':case 'daze':if(b.tt<=0){b.st='chase';b.cd=.4*mP2(b)}break;
 default:{b.st='chase';look();if(gone){b.away=(b.away||0)+dt;if(b.away>1.6||P.ko>0){b.away=0;b.st='home'}return}b.away=0;if(stealthOn())return;
  if(!(b.skCd>0)&&!(b.cd>0)){const s=mPick(b,d);b.last=s;b.skCd=(3.4+Math.random()*1.4)*mP2(b);
   if(s==='ink'){ySet(b,'ink',.85*mP2(b));mSay(b,'Mặc Thủy!')}else if(s==='coil'){ySet(b,'coilt',.8);mSay(b,'Triền Thân!')}
   else if(s==='wave'){ySet(b,'roar',1);mSay(b,'Triều Dâng!');SFX.play('hurt');shake(5,.5);const n=b.p2?2:1,s0=Math.random()<.5?1:-1;for(let i=0;i<n;i++){const o=(Math.random()<.5?-1:1)*(70+Math.random()*90),lim=DBZ.r*DBZ.k-90,gy=Math.max(DBZ.y-lim,Math.min(DBZ.y+lim,(i?DBZ.y+(Math.random()-.5)*lim:P.y)+o));MW2.push({s:i%2?-s0:s0,gy,g:88,t:-1.15-i*1.35,b,hit:0,sp:430})}}
   else{ySet(b,'dive',.6);mSay(b,'Hắc Oa!')}return}
  if(d<175&&!(b.cd>0)){yLock(b,dx,dy);ySet(b,'mtele',.62*mP2(b),{len:240});return}
  if(d>135)mvs(dx,dy,(b.p2?190:150)*(d>420?1.5:1))}}}
// xác lột: đánh vào (hoặc để quá lâu) thì nứt rồi nổ mực
function xacTick(dt){const b=B;boarStatus(dt);if(B!==b)B=b;b.t+=dt;if(b.fl>0)b.fl-=dt;b.kb=0;b.stun=0;if(b.st==='dead'){b.ft+=dt;return}if(b.st==='xsit'){b.life-=dt;if(b.life<=0||b.hp<b.max)ySet(b,'xcrack',1);return}
 b.tt-=dt;if(b.tt<=0){b.st='dead';b.ft=0;b.bang=1;if(P.ko<=0&&inOv(P.x,P.y,b.x,b.y,165,.62))mHurt(b,MAC.atk*1.2,b.x,b.y,.4);for(let i=0;i<5;i++){const a=i*1.257;MZ.push({x:b.x+Math.cos(a)*(i?95:0),y:b.y+Math.sin(a)*(i?60:0),t:0,D:8})}kpWave(b.x,b.y-4,165,'#6a5ab0',{lw:12});shake(6,.3);SFX.play('shatter');if(TGT.b===b){TGT.b=null;TGT.lock=0}}}
{const _u=updateBoar;updateBoar=function(dt){if(B.yt==='mac')macTick(dt);else if(B.yt==='xac')xacTick(dt);else _u(dt)}}
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B;if(b&&b.yt==='xac'){if(b.st==='xsit')ySet(b,'xcrack',.9);if(b.st!=='dead'){b.fl=.13;if(!o.dot&&!(b.sy>0)){b.sy=1;floats.push({x:b.x,y:b.y-190,t:1.1,s:'Xác giả! Tránh ra!',c:'#d8c8ff',big:1})}}return}
 if(b&&b.yt==='mac'&&b.st!=='dead'){if(b.hid)return;if(b.st==='daze')d=Math.round(d*1.4);else{d=Math.max(1,Math.round(d*MAC_LAN));if(!(b.lanT>t0)){b.lanT=t0+9;floats.push({x:b.x,y:b.y-250,t:1.2,s:'Long Lân hộ thể',c:'#9fe8ff'})}}}
 _h(d,o);if(b&&b.yt==='mac'){if(b.st!=='dead')b.kb=0;else if(!b.won){b.won=1;b.hid=0}}}}
{const _s=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){if(!(B&&(B.yt==='mac'||B.yt==='xac')))return _s(x,y,L,boss,wolf);if(B.yt==='xac')return;
 const A=(id,n)=>{const a=Math.random()*6.28,s=60+Math.random()*90;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5,z:0,vz:260+Math.random()*80,t:0})};
 A('mac-lan',2+(Math.random()<.5?1:0));if(Math.random()<.4)A('giao-chau',1);for(let i=0;i<4;i++)A('yeu-dan-1',1);A('linh-khoang',3);A(STONE_ID,60+((Math.random()*41)|0));if(Math.random()<.6)A('kdt-huyet-'+FG_P[(Math.random()*6)|0],1);if(Math.random()<.5)A('pdt-'+['loi','ho','dt'][(Math.random()*3)|0],1);ytBook(B,1)}}
// ===== mực, sóng =====
function macWorld(dt){if(P.inkT>0)P.inkT-=dt;if(P.ko>0)P.inkT=0;if(scene!=='dam')return;
 for(let i=MB.length-1;i>=0;i--){const m=MB[i];m.t+=dt;if(m.t<m.D)continue;MB.splice(i,1);if(P.ko<=0&&inOv(P.x,P.y,m.x,m.y,78,.62)){const h=P.hp;mHurt(m.b,m.b.atk*.75,m.x,m.y-1);if(P.hp<h)inkOn()}if(!kinAt(m.x,m.y,m.b))MZ.push({x:m.x,y:m.y,t:0,D:9});if(Math.hypot(m.x-P.x,m.y-P.y)<700)SFX.play('hit')}
 for(let i=MZ.length-1;i>=0;i--){const z=MZ[i];z.t+=dt;if(z.t>=z.D){MZ.splice(i,1);continue}if(P.ko<=0&&!dashInv()&&!plKin(MAC)&&z.t>.25&&inOv(P.x,P.y,z.x,z.y,74,.62)){inkOn();P.slT=Math.max(P.slT||0,.2)}}
 for(let i=MW2.length-1;i>=0;i--){const w=MW2[i];w.t+=dt;if(w.t<=0)continue;const E=DBZ.r+90;w.x=DBZ.x-w.s*E+w.s*w.sp*w.t;if((w.x-DBZ.x)*w.s>E){MW2.splice(i,1);continue}
  if(!w.hit&&P.ko<=0&&Math.abs(P.x-w.x)<38&&Math.abs(P.y-w.gy)>w.g-14&&mIn(P.x,P.y,60)&&!dashInv()){w.hit=1;const h=P.hp;mHurt(w.b,w.b.atk*1.15,w.x-w.s*30,P.y,.35);if(P.hp<h){P.kx=w.s;P.ky=0}}}
 for(let i=E2MAC.length-1;i>=0;i--){E2MAC[i].t+=dt;if(E2MAC[i].t>.7)E2MAC.splice(i,1)}}
function inkOn(){if(!(P.inkT>.4)){floats.push({x:P.x,y:P.y-168,t:1.2,s:'Mực che mắt!',c:'#b8a8ff',big:1});SFX.play('fade')}P.inkT=Math.max(P.inkT||0,3.2)}
{const _w=updateWolves;updateWolves=function(dt){_w(dt);macWorld(dt)}}
const m2=(c,r,x,y,S,a=1,rot=0,f=1)=>{if(!MIM2.complete||a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);if(rot)ctx.rotate(rot);if(f<0)ctx.scale(1,-1);ctx.drawImage(MIM2,c*MCC,r*MCC,MCC,MCC,-S/2,-S/2,S,S);ctx.restore()};
{const _g=drawKPGround;drawKPGround=function(){if(scene==='dam')macGround();_g()}}
function macGround(){const t=t0;
 if(Math.abs(P.x-DBZ.x)<DBZ.r+1100&&Math.abs(P.y-DBZ.y)<DBZ.r+800){ctx.save();ctx.strokeStyle='rgba(200,40,40,.42)';ctx.lineWidth=5;ctx.setLineDash([22,16]);ctx.lineDashOffset=-t*20;ctx.beginPath();ctx.ellipse(DBZ.x,DBZ.y,DBZ.r,DBZ.r*DBZ.k,0,0,7);ctx.stroke();ctx.restore()}
 for(const z of MZ){const a=Math.min(1,z.t*5,(z.D-z.t)*1.5);m2(z.t<.3?2:3,2,z.x,z.y,(z.t<.3?190:215)*(.96+.04*Math.sin(t*3+z.x)),a*.92)}
 for(const m of MB)if(m.t>-.3)yMark(m.x,m.y,78,Math.max(0,m.t/m.D),'120,90,220');
 for(const w of MW2){if(w.t>0)continue;const E=DBZ.r,H=DBZ.r*DBZ.k,k=Math.max(0,1+w.t/1.15);if(w.t<-1.15)continue;ctx.save();ctx.beginPath();ctx.ellipse(DBZ.x,DBZ.y,E,H,0,0,7);ctx.clip();ctx.fillStyle='rgba(255,70,50,'+(.1+.14*k)+')';ctx.fillRect(DBZ.x-E,DBZ.y-H,E*2,w.gy-w.g-DBZ.y+H);ctx.fillRect(DBZ.x-E,w.gy+w.g,E*2,DBZ.y+H-w.gy-w.g);ctx.fillStyle='rgba(90,255,190,'+(.16+.08*Math.sin(t*14))+')';ctx.fillRect(DBZ.x-E,w.gy-w.g,E*2,w.g*2);ctx.fillStyle='rgba(200,255,235,.75)';ctx.font='bold 26px system-ui';ctx.textAlign='center';for(let i=-2;i<=2;i++)ctx.fillText(w.s>0?'›››':'‹‹‹',DBZ.x+i*E*.36+w.s*((t*90)%60),w.gy+8);ctx.restore()}
 for(const b of BOARS){if(b.st==='dead')continue;const k=b.tt0?1-b.tt/b.tt0:0;
  if(b.yt==='xac'&&b.st==='xcrack')yMark(b.x,b.y,165,k,'150,110,255');
  if(b.yt!=='mac')continue;
  if(b.st==='mtele'){ctx.save();ctx.translate(b.x,b.y-8);ctx.rotate(Math.atan2(b.cy,b.cx));ctx.fillStyle='rgba(255,60,40,.14)';ctx.fillRect(0,-52,b.len,104);ctx.fillStyle='rgba(255,70,40,'+(.2+.2*k)+')';ctx.fillRect(0,-52,b.len*k,104);ctx.strokeStyle='rgba(255,90,60,.7)';ctx.lineWidth=2;ctx.strokeRect(0,-52,b.len,104);ctx.restore()}
  else if(b.st==='coilt'){ctx.save();ctx.strokeStyle='rgba(255,90,60,'+(.4+.5*k)+')';ctx.lineWidth=16;ctx.beginPath();ctx.ellipse(P.x,P.y,205,131,0,2.25,2.25+(6.283-1.2)*k);ctx.stroke();ctx.restore()}
  else if(b.st==='coil'){ctx.save();const a=.35+.25*Math.sin(t*12);ctx.fillStyle='rgba(90,255,190,'+a+')';ctx.beginPath();ctx.ellipse(b.x-b.R*.08,b.y+b.R*.66,b.R*.24,b.R*.13,0,0,7);ctx.fill();ctx.restore()}
  else if(b.st==='whirl'){ctx.save();ctx.translate(b.x,b.y);ctx.scale(1,.6);const g=ctx.createRadialGradient(0,0,10,0,0,250);g.addColorStop(0,'rgba(2,8,14,.95)');g.addColorStop(.45,'rgba(10,34,48,.8)');g.addColorStop(1,'rgba(20,70,84,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,250,0,7);ctx.fill();ctx.lineCap='round';for(let i=0;i<7;i++){ctx.strokeStyle='rgba(150,230,235,'+(.6-.05*i)+')';ctx.lineWidth=5-.4*i;ctx.beginPath();for(let j=0;j<=16;j++){const u=j/16,r=235*(1-u)**1.1*(.55+.45*((i*.37+1)%1))+14,z=i*.9+u*3.6-t*(4+3*k);ctx[j?'lineTo':'moveTo'](Math.cos(z)*r,Math.sin(z)*r)}ctx.stroke()}ctx.strokeStyle='rgba(255,80,60,'+(.3+.6*k)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,112,0,7);ctx.stroke();ctx.restore()}
  else if(b.st==='under'){for(let i=0;i<5;i++){const q=(t*1.6+i*.2)%1;ctx.strokeStyle='rgba(160,230,235,'+(1-q)*.6+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(b.x+Math.sin(i*7)*40,b.y+Math.cos(i*5)*22,10+40*q,6+24*q,0,0,7);ctx.stroke()}}}}
function macFrame(b){const r=b.dir==='down'?0:b.dir==='up'?1:2,k=b.tt0?1-b.tt/b.tt0:0,w=(n,s)=>Math.floor(b.t*s)%n;
 switch(b.st){case 'dead':return [3,b.ft<.3?0:b.ft<.7?1:2];case 'idle':return [4,0];case 'wake':return [7,2];case 'mtele':return [4+r,k<.5?0:1];case 'mbite':return [4+r,k<.72?2:3];case 'ink':return [7,k<.7?0:1];case 'rest':return [7,1];case 'roar':return [7,2];case 'waves':return [4+r,0];case 'dive':return [4+r,k<.5?1:2];case 'daze':return [7,3];case 'molt':return [7,k<.5?0:2];case 'coilt':return [r,w(4,14)];default:return [r,w(4,8)]}}
const MTC=mkC(MCC,MCC),mtx=MTC.getContext('2d');function mTint(im,sx,sy,c){return tintC(im,sx,sy,MCC,MCC,c)}
// nửa vòng thân: phần sau vẽ dưới người chơi, phần trước (đầu, đuôi) vẽ đè lên
function macRing(b,front){const S=b.R*2/.72,f=Math.floor(b.t*9)%4,k=b.tt0?1-b.tt/b.tt0:0,c=k>.8?2:k>.6?1:f?0:3,cut=.5,y0=b.y-S*.48,h=MCC*cut;ctx.save();if(b.fl>0)ctx.filter='brightness(1.6)';if(front)ctx.drawImage(MIM2,c*MCC,h,MCC,MCC-h,b.x-S/2,y0+S*cut,S,S*(1-cut));else ctx.drawImage(MIM2,c*MCC,0,MCC,h,b.x-S/2,y0,S,S*cut);ctx.restore()}
function drawMac(){const b=B,q=YT[b.yt];if(b.hid)return;let al=1,oy=0;
 if(b.yt==='xac'){if(b.st==='dead'&&b.ft>3)return;const k=b.tt0?1-b.tt/b.tt0:0,c=b.st==='dead'?3:b.st==='xcrack'?(k<.6?1:2):0;if(b.st==='dead')al=Math.min(1,3-b.ft);ctx.save();ctx.globalAlpha=al;ctx.translate(b.x+(b.st==='xcrack'?Math.sin(b.t*50)*2.5:0),b.y);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,-3,86,20,0,0,7);ctx.fill();if(b.face<0)ctx.scale(-1,1);ctx.drawImage(MIM2,c*MCC,MCC,MCC,MCC,-q.S*.445,-q.S*.77,q.S,q.S);ctx.restore();return}
 if(!MIMG.complete)return;if(b.st==='dead'){if(b.ft>4.6)return;if(b.ft>3){al=1-(b.ft-3)/1.6;oy=(b.ft-3)*16}}if(b.fin>0)al=Math.min(al,1-b.fin/.6);
 if(b.st==='coil'){boarFxBack();macRing(b,0);return}
 boarFxBack();const [row,f]=macFrame(b),S=q.S,sx=f*MCC,sy=row*MCC,side=row===2||row===3||row>=6,tele=/^(mtele|ink|roar|dive|coilt|wake|molt)$/.test(b.st),by=row===0?.77:row===1?.76:row===2?.7:row===3?.73:.8;
 ctx.save();ctx.translate(b.x+(tele?Math.sin(b.t*42)*2:b.st==='daze'?Math.sin(b.t*5)*3:0),b.y+oy);ctx.globalAlpha=al;if(b.st!=='dead')glow(b.p2?'120,80,255':'50,200,220',0,-12,130,36,al*(.42+.14*Math.sin(b.t*3)));ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(0,-3,q.sh,q.sh*.24,0,0,7);ctx.fill();
 if(side&&b.face<0)ctx.scale(-1,1);const x0=row>=6?-S*.44:-S/2;ctx.drawImage(MIMG,sx,sy,MCC,MCC,x0,-S*by,S,S);
 if(b.fl>0){ctx.globalAlpha=al*Math.min(1,b.fl/.1)*.7;ctx.drawImage(mTint(MIMG,sx,sy,'#fff'),x0,-S*by,S,S)}else if(tele){ctx.globalAlpha=al*(.12+.26*(.5+.5*Math.sin(b.t*26)));ctx.drawImage(mTint(MIMG,sx,sy,'#ff3b2f'),x0,-S*by,S,S)}ctx.restore();
 boarFxFront();if(b.st!=='dead'&&al>.5){const hy=b.y-S*.74;ctx.fillStyle='#0d1a2a';ctx.fillRect(b.x-55,hy,110,8);ctx.fillStyle=b.p2?'#a06aff':'#36c0d0';ctx.fillRect(b.x-54,hy+1,108*b.hp/b.max,6);ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(0,0,0,.8)';const s=q.n+' · Tầng '+b.lv;ctx.strokeText(s,b.x,hy-6);ctx.fillStyle='#8ff0f0';ctx.fillText(s,b.x,hy-6)}
 if(b.st==='daze'){ctx.fillStyle='#ffe066';for(let i=0;i<4;i++){const a=t0*5+i*1.57;ctx.beginPath();ctx.arc(b.x+b.face*60+Math.cos(a)*34,b.y-120+Math.sin(a)*10,5,0,7);ctx.fill()}}}
{const _d=drawBoar;drawBoar=function(){if(B.yt==='mac'||B.yt==='xac')drawMac();else _d()}}
{const _v=visObjs;visObjs=function(){const o=_v();if(scene==='dam'){if(MAC&&MAC.st==='coil'){const b=MAC;o.push({y:b.y+b.R*.45,f:()=>macRing(b,1)})}
 for(const w of MW2)if(w.t>0)for(let y=DBZ.y-DBZ.r*DBZ.k+20;y<DBZ.y+DBZ.r*DBZ.k+30;y+=58){if(Math.abs(y-10-w.gy)<w.g||((w.x-DBZ.x)/(DBZ.r+70))**2+((y-DBZ.y)/(DBZ.r*DBZ.k+50))**2>1)continue;const f=Math.floor(t0*9+y)%3;o.push({y:y+8,f:()=>{ctx.save();ctx.translate(w.x,y);if(w.s<0)ctx.scale(-1,1);const im=KPT2W;if(im.complete){ctx.globalAlpha=.55;ctx.fillStyle='#12485a';ctx.beginPath();ctx.ellipse(0,-24,58,36,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';ctx.drawImage(im,f*im.width/4,0,im.width/4,im.height/2,-105,-140,210,210)}ctx.restore()}})}}return o}}
const KPT2W=loadImg('fx/thuy2.webp');
{const _d=drawKP;drawKP=function(){_d();if(scene!=='dam')return;for(const m of MB)if(m.t>0){const q=m.t/m.D,x=m.x0+(m.x-m.x0)*q,H=130,y=m.y0+(m.y-m.y0)*q-Math.sin(q*Math.PI)*H,a=Math.atan2(m.y-m.y0-Math.cos(q*Math.PI)*H*Math.PI,m.x-m.x0);m2(0,2,x,y,120,1,a,Math.cos(a)<0?-1:1)}
 for(const z of MZ)if(z.t<.35)m2(1,2,z.x,z.y-34,190,1-z.t/.35);
 if(KPT2W.complete)for(const e of E2MAC){const im=KPT2W,f=Math.min(3,Math.floor(e.t/.7*4));ctx.save();ctx.globalCompositeOperation='lighter';ctx.drawImage(im,f*im.width/4,im.height/2,im.width/4,im.height/2,e.x-e.s*.75,e.y-e.s*.95,e.s*1.5,e.s*1.5);ctx.restore()}}}
// mực che mắt: chỉ còn thấy một khoảng quanh người
{const _r=drawRootScreen;drawRootScreen=function(){if(P.inkT>0&&P.ko<=0){const a=Math.min(1,P.inkT*1.2,1)*.9,s=VH/520*zoom,x=(P.x-cam.x)*s+VW/2,y=(P.y-60-cam.y)*s+VH/2,R=165*s,g=ctx.createRadialGradient(x,y,R*.55,x,y,R*1.7);g.addColorStop(0,'rgba(8,6,20,0)');g.addColorStop(.55,'rgba(8,6,20,'+a*.72+')');g.addColorStop(1,'rgba(8,6,20,'+a+')');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}_r()}}
{const _a=ytAvatar;ytAvatar=function(b,x,y){const q=YT[b.yt];if(b.yt==='mac'||b.yt==='xac'){const [a,c,s]=q.av;if(q.im.complete)ctx.drawImage(q.im,a,c,s,s,x-18,y-18,36,36)}else _a(b,x,y)}}
function macCall(){if(scene!=='dam'){damG=1;goScene('dam');setTimeout(()=>{P.x=DBZ.x;P.y=DBZ.y+DBZ.r*DBZ.k+130},900);return 'Đang tới Huyền Đàm'}P.x=DBZ.x;P.y=DBZ.y+DBZ.r*DBZ.k+130;return 'Đã tới rìa Huyền Đàm'}
