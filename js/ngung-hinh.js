// Trúc Cơ: LINH DỊCH NHẬP THỂ. Giữ biểu tượng linh căn để ngắm như chiêu ngoại phóng, giữ tiếp 1 giây cho tụ đầy rồi thả: linh dịch nhập thân (vẽ và luật từng hệ ở nhap-the.js, nhap-the2.js).
// Không giới hạn thời gian: giữ được bao lâu tùy Linh Khí, mỗi giây cháy gấp rưỡi một lần bật. Chạm biểu tượng hoặc cạn Linh Khí thì tan, lúc đó mới bắt đầu hồi NH_CD giây.
// Vô là Quy Tắc, không ngưng hình: HƯ VÔ BỘ, bước hẳn vào hư không. Không ai thấy, không gì chạm tới, ở bao lâu cũng được miễn còn Linh Khí; cạn thì bị hư không đẩy ra.
// Chưa dùng khi đấu người (DU): máy đối thủ chưa diễn lại được các hình này. Hư Vô Bộ thì vẫn tránh được người đánh lén ở Hoang Dã.
const NH_CD=25,NH_TU=1;
const NHD={kim:['Vạn Kiếm Nhập Thể','vạn kiếm giáng xuống nhập thân. Mỗi nhát chém phóng thêm một đạo kiếm quang xuyên yêu thú, sát thương 35% Tấn Công'],moc:['Thanh Mộc Nhập Thể','cỏ hoa trồi lên quanh người, bước tới đâu mọc tới đó. Hồi 2% Sinh Lực mỗi giây'],
 thuy:['Thương Hải Nhập Thể','sóng lớn cuộn vào thân, đỡ sát thương bằng 25% Sinh Lực và quật lại kẻ đánh 60% Tấn Công'],hoa:['Xích Viêm Nhập Thể','mưa lửa đổ xuống, liệt hỏa nhập thân. Đòn trúng thiêu đốt thêm 30% Tấn Công trong 1,5 giây, cứ 3 giây một thiên thạch rơi vào yêu thú gần nhất'],
 tho:['Hậu Thổ Nhập Thể','đá núi bay lên ghép thành giáp, giảm 30% sát thương nhận vào. Cứ 3 đòn trúng lại một lần địa chấn'],loi:['Lôi Đình Nhập Thể','mây sét tụ lại, ba đạo lôi đình giáng xuống người. Chạy nhanh hơn 15%, đòn đánh trúng giật thêm 15% Tấn Công và lan sang hai con gần đó, cứ 3 giây trời giáng sét vào yêu thú gần nhất'],
 bang:['Huyền Băng Nhập Thể','đất quanh người đóng băng, yêu thú đứng trong đó 1,8 giây thì bị đông cứng'],quang:['Thánh Quang Nhập Thể','cột sáng từ trời chiếu xuống. Cứ 3 giây lóe sáng: yêu thú lóa mắt, mình sạch độc, lửa, lưới, choáng'],am:['U Ảnh Nhập Thể','nhật thực che trời, bóng tối nhập thân. Bóng đánh theo từng đòn, sát thương 30%'],vo:['Hư Vô Bộ','']};
const nhMp=()=>Math.round(1500*SER[P.lv]/170*tpElCost()),hvTon=()=>Math.round(4000*SER[P.lv]/170);   // Linh Khí: một lần ngưng hình · mỗi giây trong hư không
const nhGioi=k=>P.lv<13||!NHD[k]?'':'<br><b>'+(k==='vo'?'Hư Vô Bộ</b> (giữ 1 giây): bước vào hư không, đứng yên trong đó, không ai thấy, không gì chạm tới, tốn '+hvTon().toLocaleString('vi-VN')+' Linh Khí mỗi giây. Đánh, dùng chiêu hoặc chạm lại biểu tượng thì bước ra; cạn Linh Khí thì bị đẩy ra':NHD[k][0]+'</b> (giữ đầy 1 giây rồi thả): '+NHD[k][1]+'. Tốn '+nhMp().toLocaleString('vi-VN')+' Linh Khí để bật, rồi cháy '+Math.round(nhMp()*1.5).toLocaleString('vi-VN')+' mỗi giây cho tới khi chạm lại biểu tượng hoặc cạn Linh Khí. Tan xong hồi '+NH_CD+' giây');
let NH=null;const NHC={},NHF=[],NHQ=[],NHS={sw:0,noi:0};P.hvb=0;P.hvCd=0;
const hkIm=loadImg('fx/hu-khong.webp');
const nhCo=k=>P.lv>12&&!DU&&!SG&&FIGHT()&&P.ko<=0&&!(NHC[k]>0)&&P.mp>=nhMp()&&!!NHD[k]&&k!=='vo'&&!(P.nhG>0)&&!(NH&&NH.k===k);
const nhGan=(x,y,r,bo)=>{let o=null,m=r;for(const b of BOARS){if(b.st==='dead'||b.hid||b===bo)continue;const d=Math.hypot(b.x-x,b.y-y);if(d<m){m=d;o=b}}return o};
const nhDanh=(b,m,o)=>{EPK=NH?NH.k:null;try{return exHit(b,m,o)}finally{EPK=null}};
function nhTung(k,a){if(!nhCo(k))return false;if(P.hvS)return true;if(P.hvb)hvRa('danh');aimUpdate(a);if(NH)nhTan();P.mp-=nhMp();setMed(0);elReveal();
 NH={k,t:0,T:99,s:scene,act:0,cd:.7,n:0,x:P.x,y:P.y};
 return ntMo(k)}
function nhTan(){if(NH)NHC[NH.k]=NH_CD;NH=null}
// chạm lại biểu tượng: thu linh dịch về
function nhThu(k){if(!NH||NH.k!==k||SG)return false;if(NH.t<NT_LE)return true;nhTan();SFX.play('swing',.5);return true}
function nhTick(dt){
 for(const k in NHC)if(NHC[k]>0)NHC[k]-=dt;for(let i=NHF.length-1;i>=0;i--)if((NHF[i].t+=dt)>.45)NHF.splice(i,1);
 if(AIM&&AIM.on&&AIM.k!=='vo'){if(nhCo(AIM.k)){const c=AIM.tu||0;AIM.tu=Math.min(1,c+dt/NH_TU);if(c<1&&AIM.tu>=1){SFX.play('perfect');floats.push({x:P.x,y:P.y-185,t:1.1,s:NHD[AIM.k][0],c:ELI[AIM.k].c,big:1})}}else AIM.tu=0}
 if(P.lv>12&&P.root&&!P.nhBiet&&started&&!P.lock&&FIGHT()&&!DU){P.nhBiet=1;toast(elOwn('vo')?'Trúc Cơ: giữ biểu tượng Vô 1 giây để bước vào hư không. Các linh căn khác giữ đầy 1 giây rồi thả thì linh dịch nhập thể':'Trúc Cơ: linh dịch đã nhập được vào thân. Giữ biểu tượng linh căn đầy 1 giây rồi thả để bật, chạm lại để thu về')}
 if(!NH)return;const N=NH,k=N.k;if(DU||P.ko>0||!FIGHT()||scene!==N.s||P.lv<13||(N.t+=dt)<0){nhTan();return}
 if(N.t>NT_LE){const h=nhMp()*1.5;P.mp=Math.max(0,P.mp-h*dt);N.T=N.t+P.mp/h;if(P.mp<=0){floats.push({x:P.x,y:P.y-172,t:1.4,s:'Cạn Linh Khí, linh dịch tan!',c:ELI[k].c,big:1});nhTan();return}if(N.T-N.t<5&&!N.bao){N.bao=1;floats.push({x:P.x,y:P.y-172,t:1.3,s:'Linh Khí sắp cạn!',c:'#ffb0a0'})}else if(N.T-N.t>8)N.bao=0}
 if(N.act>0)N.act-=dt;N.cd-=dt;
 if(k==='loi')ntLoiTick(N,dt);else nvTick(N,dt)}
// ảnh phân thân đánh theo
for(const _ of [hitBoar])hitBoar=function(d,o={}){const b=B,h0=b&&b.hp;_(d,o);if(SG||DU||!NH||NH.k!=='am'||!b||o.dot||o._nh||!(b.hp<h0)||NHQ.length>5)return;NHQ.push({b,d:Math.max(1,Math.round((h0-b.hp)*.3*elPow('am'))),t:.14})};
function nhTheo(dt){for(let i=NHQ.length-1;i>=0;i--){const q=NHQ[i];if((q.t-=dt)>0)continue;NHQ.splice(i,1);if(q.b.st==='dead'||!BOARS.includes(q.b))continue;const pb=B;B=q.b;hitBoar(q.d,{raw:1,_nh:1,kb:3,stop:.01});B=pb;if(NH){NH.act=.22;NH.tg=[q.b.x,q.b.y-40]}}}
// thủy giao đỡ sát thương trước khiên linh khí
for(const _ of [khDo])khDo=function(d){if(SG||!NH||NH.k!=='thuy'||!(NH.hp>0)||!(d>0))return _(d);const x=Math.min(NH.hp,d);NH.hp-=x;NHS.do=1;floats.push({x:P.x-26,y:P.y-126,t:.8,s:'Thủy thuẫn -'+Math.round(x),c:'#8fd8ff'});if(NH.hp<=0){floats.push({x:P.x,y:P.y-172,t:1.1,s:'Thủy thuẫn vỡ!',c:'#8fd8ff'})}return d-x>.5?_(d-x):0};
// nham khôi: yêu thú quanh nó tưởng đó là người chơi. Trạng thái xấu trúng nó thì không dính sang mình
const nhMoi=x=>!SG&&!DU&&!NHS.sw&&!(typeof LTS!=='undefined'&&LTS.o)&&NH&&NH.k==='tho'&&NH.hp>0&&NH.s===scene&&Math.hypot(x.x-NH.x,x.y-NH.y)<430;
const nhDoi=(fn,x)=>function(...a){const c=x();if(!c||!nhMoi(c))return fn(...a);const S={};for(const k of ['x','y','webT','mezT','slT','dots','moving','kx','ky','hurt'])S[k]=P[k];NHS.sw=1;P.x=NH.x;P.y=NH.y;P.hurt=0;try{return fn(...a)}finally{Object.assign(P,S);NHS.sw=0}};
updateBoar=nhDoi(updateBoar,()=>B);updateWolves=nhDoi(updateWolves,()=>P);
for(const _ of [hurtPlayer])hurtPlayer=function(d,x,y){
 if(SG||DU)return _(d,x,y);
 if(NHS.sw){if(NH&&!(NH.im>t0)){NH.im=t0+.25;const m=Math.max(1,Math.round(d));NH.hp-=m;NH.act=.25;floats.push({x:NH.x+(Math.random()-.5)*30,y:NH.y-150,t:.7,s:'-'+m,c:'#e8c890'});SFX.play('hit');dust(NH.x,NH.y,4,0,0,60,.8);if(NH.hp<=0){SFX.play('shatter');shake(4,.2);nhTan()}}return}
 if(P.hvb)return;
 if(NH&&NH.k==='bang'&&NH.cd<=0&&B&&FIGHT()&&P.ko<=0&&!(P.safe>0)&&!(P.hurt>0)&&!dashInv()){NH.cd=5;NH.act=.35;SFX.play('shatter');kpBurst('bang',P.x,P.y-60,14,260,{r:50});floats.push({x:P.x,y:P.y-160,t:1,s:'Băng kính đỡ đòn!',c:'#bfeaff'});if(B.st!=='dead')kpFrz(B,2);return}
 NHS.do=0;const b=B;_(d,x,y);if(NHS.do&&b&&FIGHT()&&b.st!=='dead'&&!(NHS.qt>t0)&&Math.hypot(b.x-P.x,b.y-P.y)<220){NHS.qt=t0+.8;const N=NH;if(!N)NH={k:'thuy'};nhDanh(b,.6,{kb:50,heavy:1});NH=N;if(N)N.act=.35;fx1('thuy',1,b.x,b.y-30,190,.4)}B=b};
// ===== Hư Vô Bộ =====
function hvBam(btn,e){if(P.hvS)return;if(P.hvb){hvRa();return}const p={id:e.pointerId};try{btn.setPointerCapture(e.pointerId)}catch(_){}P.hvTu=.001;
 const xong=ev=>{if(ev.pointerId!==p.id)return;btn.removeEventListener('pointerup',xong);btn.removeEventListener('pointercancel',xong);const c=P.hvTu;P.hvTu=0;if(!P.hvb&&!p.vao&&ev.type==='pointerup'&&c>0&&c<.4)elToggle('vo')};P.hvP=p;btn.addEventListener('pointerup',xong);btn.addEventListener('pointercancel',xong)}
function hvVao(){const no=s=>{toast(s);return 0};if(DU)return no('Đang quyết đấu, chưa bước vào hư không được');if(!FIGHT())return no('Nơi này yên ổn, không cần bước vào hư không');if(P.ko>0||P.lock||FD.to||P.hvS)return 0;if(P.hvCd>0)return no('Hư không còn chấn động, chờ '+Math.ceil(P.hvCd)+' giây');if(P.mp<hvTon())return no('Linh Khí không đủ, hư không không mở');
 return hvBuoc('vao')}
// kieu: 0 bước ra thong thả, 'danh' xé hư không ra đòn ngay, 'im' hiện lại không động tác, 'day' cạn Linh Khí bị hất văng
function hvRa(kieu){if(!P.hvb)return;P.hvb=0;P.safe=0;P.hvCd=kieu==='day'?10:3;SFX.play('voidBurst');
 if(kieu==='day'){P.mp=0;hvBuoc('day');kpWave(P.x,P.y-4,220,'#b48cff',{lw:12});shake(6,.4);floats.push({x:P.x,y:P.y-175,t:1.6,s:'Cạn Linh Khí, hư không đẩy ra!',c:'#d8b8ff',big:1})}
 else if(!kieu)hvBuoc('ra');else if(kieu==='danh')hvKhe(P.x-hvHuong()*34,P.y,hvHuong(),.07,.12,.25,210)}
function hvTick(dt){if(P.hvCd>0)P.hvCd-=dt;if(P.hvTu>0&&!P.hvb){P.hvTu+=dt;if(P.hvTu>=1){P.hvTu=0;if(P.hvP)P.hvP.vao=1;hvVao()}}
 if(!P.hvb)return;P.hvT+=dt;P.x=P.hvG[0];P.y=P.hvG[1];P.dash=0;P.moving=false;if(P.ko>0||DU||!FIGHT()||FD.to||P.lock){hvRa('im');return}if(P.atk>0||P.ks||P.skill>0||P.med||P.mine||P.pick||P.fly){hvRa('danh');return}
 P.safe=Math.max(P.safe||0,.3);P.slT=0;P.mp-=hvTon()*dt;if(P.mp<=0)hvRa('day')}
{const _=cast2;cast2=function(...a){if(!SG){if(P.hvS)return;if(P.hvb)hvRa('danh')}_(...a)}}
{const _=updateMinimap;updateMinimap=function(dt){if(!SG){hvDien(dt);hvTick(dt);nhTick(dt);nhTheo(dt)}_(dt)}}
{const _=switchScene;switchScene=function(to){if(P.hvb)hvRa('im');P.hvS=null;HVR.length=0;HVA=0;NHQ.length=0;return _(to)}}
// ===== vẽ: cột 0 đang ngưng, 1 đứng yên, 2 ra tay, 3 tan =====
{const _=visObjs;visObjs=function(){const o=_();if(SG||!NH||!FIGHT())return o;const N=NH;if(N.k==='am')o.push({y:N.y,f:()=>{ctx.save();ctx.globalAlpha=.78*Math.min(1,Math.max(0,N.t-NT_LE)*4);ctx.filter='brightness(.16) contrast(1.1)';sprite(N.x,N.y,P.dir==='left',0,1,1);ctx.restore();if(N.act>0&&N.tg){ctx.save();ctx.strokeStyle='rgba(90,70,150,'+N.act*3+')';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(N.x,N.y-60);ctx.lineTo(N.tg[0],N.tg[1]);ctx.stroke();ctx.restore()}}});return o}}
// vòng tụ khi đang giữ, và thế giới nhìn từ trong hư không
{const _=drawPickBar;drawPickBar=function(){_();if(SG)return;const u=AIM&&AIM.on&&AIM.tu>0?AIM.tu:P.hvTu>.18?P.hvTu:0;
 if(u>0){const c=AIM&&AIM.on?ELI[AIM.k].c:'#c9a0ff';ctx.save();ctx.lineWidth=6;ctx.strokeStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(P.x,P.y-62,76,0,7);ctx.stroke();ctx.strokeStyle=u>=1?'#fff':c;ctx.shadowColor=c;ctx.shadowBlur=u>=1?18:8;ctx.beginPath();ctx.arc(P.x,P.y-62,76,-Math.PI/2,-Math.PI/2+u*6.2832);ctx.stroke();ctx.restore()}
 if(HVA<=0)return;const x=VIEW.x0,y=VIEW.y0,w=VIEW.x1-x,h=VIEW.y1-y,a=HVA,px=P.x,py=P.y-60;ctx.save();ctx.globalAlpha=a;const g=ctx.createRadialGradient(px,py,60,px,py,w*.55);g.addColorStop(0,'rgba(20,8,50,.12)');g.addColorStop(.35,'rgba(14,6,40,.6)');g.addColorStop(1,'rgba(5,2,16,.9)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
 if(hkIm.complete&&hkIm.naturalWidth){ctx.globalCompositeOperation='lighter';const p=1.04+.03*Math.sin(t0*.9);ctx.globalAlpha=a*(.8+.2*Math.sin(t0*1.7));ctx.drawImage(hkIm,x-w*(p-1)/2,y-h*(p-1)/2,w*p,h*p);ctx.globalCompositeOperation='source-over'}
 if(!P.hvb){ctx.restore();return}ctx.globalAlpha=.7*a;ctx.save();glow('190,140,255',P.x,P.y-58,60,74,.35);sprite(P.x,P.y,P.dir==='left',0,1,1);ctx.restore();ctx.globalAlpha=a;const s=Math.ceil(P.mp/hvTon());ctx.font='bold 15px system-ui';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.75)';const t='Hư không · còn '+s+' giây';ctx.strokeText(t,P.x,P.y-172);ctx.fillStyle=s<=3?'#ff9a9a':'#e2ccff';ctx.fillText(t,P.x,P.y-172);ctx.restore()}}
{const _=syncElBar;syncElBar=function(){_();if(P.lv<13)return;for(const b of elBar.children){const k=b.dataset.k;setCls(b,'nh',k==='vo'?!!P.hvb:!!(NH&&NH.k===k));setCls(b,'nhs',k!=='vo'&&nhCo(k))}}}

// ===== động tác bước vào, bước ra, bị hất khỏi hư không =====
// khe rách mở trước mặt, nhân vật cất bước đi qua, phần thân đã qua miệng khe thì khuất, rồi khe khép lại
const HVR=[],HV_MO=.32,HV_DI=.55,HV_XA=66;let HVA=0,HV_SP=0;P.hvS=null;
const hvHuong=()=>D8_LEFT[P.dir]||P.dir==='left'?-1:1;
function hvKhe(x,y,sg,mo,giu,dong,s){const J=[];for(let i=0;i<18;i++)J.push(.72+Math.random()*.42);HVR.push({x,y,sg,mo,giu,dong,s,t:0,J,H:Array.from({length:14},()=>[Math.random()*6.28,70+Math.random()*90,Math.random(),2+Math.random()*6|0])});if(HVR.length>4)HVR.shift()}
// đi được bao xa về phía đó mà không vướng cây, đá
function hvThong(sg,m){const x=P.x,y=P.y;let d=0;while(d<m){const ox=P.x,oy=P.y;P.x+=sg*6;resolve(P,ox,oy,0);clampP();if(Math.abs(P.x-ox-sg*6)>1||Math.abs(P.y-oy)>1)break;d+=6}P.x=x;P.y=y;return Math.min(d,m)}
// Trúc Cơ chỉ đứng yên trong hư không, ra ở đúng khe đã vào, quay về phía chỗ cũ. Kim Đan sau này mới đi lại được rồi hiện ra nơi khác.
function hvBuoc(k){let sg=k==='vao'||!P.hvG?hvHuong():k==='ra'?P.hvG[2]:-P.hvG[2],xa=k==='day'?110:k==='ra'?58:HV_XA;if(P.fly)pkXuong();setMed(0);P.atk=0;P.ks=null;P.skill=0;P.mine=null;P.pick=null;P.dash=0;
 const di=k==='day'?-sg:sg;let d=hvThong(di,xa);if(k!=='day'&&d<xa){const e=hvThong(-sg,xa);if(e>d){sg=-sg;d=e}}
 P.dir=sg<0?'left':'right';P.hvS={k,t:0,sg,x0:P.x,y0:P.y,d,xa};TGT.b=null;TGT.t=0;TGT.lock=0;
 if(k==='vao'){hvKhe(P.x+sg*xa,P.y,sg,HV_MO,HV_DI+.02,.3,235);SFX.play('voidOpen');banner.s='Bước vào hư không';banner.t=1.8}
 else if(k==='ra')hvKhe(P.x,P.y,sg,.2,.42,.28,235);else{hvKhe(P.x,P.y,sg,.1,.35,.4,300);P.hurt=1.15}return 1}
function hvDien(dt){for(let i=HVR.length-1;i>=0;i--){const r=HVR[i];r.t+=dt;if(r.t>=r.mo+r.giu+r.dong)HVR.splice(i,1)}
 HVA=P.hvb?Math.min(1,HVA+dt/.45):Math.max(0,HVA-dt/.3);const S=P.hvS;if(!S)return;
 if(P.ko>0||FD.to||P.lock||DU){P.hvS=null;return}S.t+=dt;P.safe=Math.max(P.safe||0,.15);P.atk=0;P.ks=null;P.dash=0;P.y=S.y0;
 if(S.k==='vao'){const u=Math.max(0,Math.min(1,(S.t-HV_MO)/HV_DI));P.x=S.x0+S.sg*(S.xa+22)*u;
  if(u>=1){P.x=S.x0+S.sg*S.d;P.hvS=null;P.hvb=1;P.hvG=[P.x,P.y,-S.sg];P.hvT=0;P.dots=null;P.webT=P.mezT=P.slT=0;kpWave(S.x0+S.sg*S.xa,P.y-4,120,'#b48cff',{lw:6})}}
 else if(S.k==='ra'){const u=Math.max(0,Math.min(1,(S.t-.16)/.46));P.x=S.x0+S.sg*S.d*u;if(u>=1)P.hvS=null}
 else{const u=Math.min(1,S.t/.45);P.x=S.x0-S.sg*S.d*(1-(1-u)*(1-u));if(u>=1){P.hvS=null;P.safe=0;P.hurt=.7;dust(P.x,P.y-2,8,-S.sg*60,0,50,1);shake(4,.2)}}}
{const _=sprite;sprite=function(x,y,flip,bob,sx,sy){if(SG||HV_SP)return _(x,y,flip,bob,sx,sy);const S=P.hvS;
 if(!S||Math.abs(x-P.x)>1){if(P.hvb&&P.hvT<.6){const a=ctx.globalAlpha;ctx.globalAlpha=a*Math.max(0,Math.min(1,(P.hvT-.25)/.35));_(x,y,flip,bob,sx,sy);ctx.globalAlpha=a;return}return _(x,y,flip,bob,sx,sy)}
 const day=S.k==='day',rx=S.k==='vao'?S.x0+S.sg*S.xa:S.x0,di=S.k==='vao'?S.t>HV_MO:S.t>.16,ben=S.k==='ra'?S.sg:-S.sg,m=P.moving,r=P.run,t=P.t;   // ben: phía còn thuộc về thế giới này
 ctx.save();ctx.beginPath();if(ben<0)ctx.rect(x-600,y-400,rx+3-(x-600),500);else ctx.rect(rx-3,y-400,700,500);ctx.clip();
 HV_SP=1;P.run=false;P.moving=!day&&di;const b=P.moving?-Math.abs(Math.sin(P.t*8*Math.PI/2))*2:0;
 try{_(x,y-(day?Math.sin(Math.min(1,S.t/.45)*Math.PI)*44:0),P.dir==='left',b,sx,sy)}finally{HV_SP=0;P.moving=m;P.run=r;ctx.restore()}}}
function hvMo(r){return r.t<r.mo?1-Math.pow(1-r.t/r.mo,3):r.t<r.mo+r.giu?1:Math.max(0,1-Math.pow((r.t-r.mo-r.giu)/r.dong,2))}
const kheIm=loadImg('fx/khe-hu-khong.webp');
function hvVeKhe(r,truoc){if(!truoc&&kheIm.complete&&kheIm.naturalWidth){const u=r.t/r.mo,v=(r.t-r.mo-r.giu)/r.dong,f=u<1?Math.min(3,u*4|0):v<0?r.t-r.mo<.09?3:(r.t*11|0)%2?4:5:v<.4?6:7,s=r.s*1.0787,a=v>.75?Math.max(0,(1-v)/.25):1;
  glow('150,80,255',r.x,r.y-72,r.s*.4,r.s*.5,.35*hvMo(r));ctx.save();ctx.globalAlpha=a;ctx.drawImage(kheIm,f%4*384,(f/4|0)*384,384,384,r.x-s/2,r.y-72-s/2,s,s);ctx.restore();return}const o=hvMo(r),im=VOID_IMG.rift,cy=r.y-72;if(o<=0)return;const H=r.s*.42*Math.min(1,o*1.5),W=r.s*.15*o;ctx.save();ctx.translate(r.x,cy);
 if(!truoc)glow('150,80,255',0,0,W*3+30,H*1.15,.5*o);
 if(!truoc&&im.complete&&im.naturalWidth){const f=o<.3?0:o<.55?1:o<.85?2:(r.t*14|0)%2?3:2;ctx.save();ctx.scale(.62*(.5+.5*o),1);ctx.rotate(Math.PI/4);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,o*2);const s=r.s*1.02;ctx.drawImage(im,f*192,0,192,192,-s/2,-s/2,s,s);ctx.restore()}
 if(!truoc){ctx.beginPath();const n=r.J.length;for(let i=0;i<n;i++){const a=i/n*6.2832,q=r.J[i]*(1+.05*Math.sin(r.t*22+i*2)),c=Math.sin(a),x=Math.cos(a)*W*q*(1-.35*Math.abs(c)),y=c*H*(Math.abs(c)>.9?1.08:q>1?1:.94);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();
  const g=ctx.createRadialGradient(0,0,2,0,0,H);g.addColorStop(0,'#000');g.addColorStop(.55,'#05010f');g.addColorStop(1,'#1c0a3c');ctx.fillStyle=g;ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='#e9d8ff';for(let i=0;i<16;i++){const x=((i*37+r.t*30)%80-40)*W/40,y=((i*61)%160-80)*H/80;ctx.globalAlpha=.35+.5*Math.abs(Math.sin(r.t*6+i));ctx.fillRect(x,y,i%4?1.6:2.6,i%4?1.6:2.6)}ctx.restore();
  ctx.shadowColor='#a85cff';ctx.shadowBlur=14;ctx.lineWidth=3.2;ctx.strokeStyle='#c994ff';ctx.stroke()}
 else{const mau=[];for(const h of r.H){const u=(r.t*1.5+h[2])%1,R=h[1]*(1-u)+6;mau.push([Math.cos(h[0]+u*1.6)*R,Math.sin(h[0]+u*1.6)*R*.9,Math.sin(u*Math.PI)*o,h[3]])}for(const q of mau)moteDraw(q[3],q[0],q[1],15,q[2]);
 }
 ctx.restore()}
{const _=visObjs;visObjs=function(){const o=_();if(!SG)for(const r of HVR){o.push({y:r.y-1,f:()=>hvVeKhe(r,0)});o.push({y:r.y+1,f:()=>hvVeKhe(r,1)})}return o}}
// lúc thân đã khuất sau khe thì thanh máu trên đầu cũng khuất theo
function hvKhuat(){const S=P.hvS;return !SG&&(P.hvb&&P.hvT<.45||!!S&&(S.k==='vao'?S.t>HV_MO+HV_DI*.62:S.t<.26))}
