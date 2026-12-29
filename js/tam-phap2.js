// TÂM PHÁP HUYỀN GIAI, dành cho Trúc Cơ. Khác Hoàng Giai về chất: ngoài chỉ số còn có CHÂN Ý, linh dịch tự vận chuyển sinh ra chiêu khi đánh hoặc khi bị đánh.
// Chân ý có ngay từ Nhập Môn, mạnh dần theo thuần thục (½ → 65% → 80% → đủ); Viên Mãn mở thêm một tầng nữa.
// Hạ Phẩm (Sơ Kỳ, ai cũng luyện được, Lão Thủ Thư bán) · Trung Phẩm (Trung Kỳ, cần đúng linh căn, rơi từ yêu thú Trúc Cơ).
// Từ Trúc Cơ có thêm ô PHỤ TU: một quyển Hoàng Giai chạy cùng, nửa hiệu lực.
// Đấu người: đòn sinh từ chân ý được máy của người bị đánh diễn lại qua bóng đối thủ (như mọi chiêu khác); phản kích khi bị đánh thì gửi 'r'.
// P.cy: trạng thái chân ý của từng người {n đếm, tg giây, t... mốc}. CYV: hình đang diễn.
const TP2_F=[.5,.65,.8,1],TP2=[],TP2D={},CY_NG=1.5;let CYV=[];   // CY_NG: hai lần bộc phát cách nhau ít nhất 1,5 giây, để chiêu nhiều nhịp không kích liên tục
{const D=[
 {k:'huyen-nguyen',n:'Huyền Nguyên Chân Công',w:['Huyền','Nguyên','Chân','Công'],em:'💠',grp:'Tu luyện',srcs:['stone','hit'],src:'hấp thụ linh thạch, đánh trúng địch',main:['Linh Khí / Tu luyện / Hồi Linh Khí','+60% / +70% / +40%'],
  cy:['Chu Thiên Tuần Hoàn','mỗi đòn trúng địch rút về 1% Linh Khí tối đa'],vm:'Linh Khí trên 80%: sát thương +12%',desc:'Linh dịch chảy thành vòng, đi hết một chu thiên lại về đan điền, dùng mãi không cạn.'},
 {k:'huyet-ha',n:'Huyết Hà Chân Kinh',w:['Huyết','Hà','Chân','Kinh'],em:'🩸',grp:'Công',srcs:['hit','kill'],src:'đánh trúng, hạ địch',main:['Tấn Công / Tỷ Lệ CM','+28% / +4%'],
  cy:['Huyết Hà','mỗi đòn trúng tích 1 tầng huyết khí, mỗi tầng +2% sát thương; đủ 10 tầng huyết hà bộc phát quanh địch ×180% (cách nhau ít nhất 1,5 giây)'],vm:'Từ 5 tầng trở lên: hút 3% sát thương thành Sinh Lực',desc:'Khí huyết hóa thành sông, càng đánh càng dâng, dâng tới đỉnh thì vỡ bờ.'},
 {k:'bat-diet',n:'Bất Diệt Kim Thân',w:['Bất','Diệt','Kim','Thân'],em:'🛡️',grp:'Thủ',srcs:['hurt'],src:'chịu đòn',main:['Sinh Lực / Phòng Thủ / Kháng Hiệu Ứng','+30% / +30% / +12%'],
  cy:['Kim Thân','Sinh Lực dưới 40%: kim thân hộ thể 5 giây, giảm 60% sát thương phải nhận (mỗi 60 giây)'],vm:'Kim thân tan: hồi 15% Sinh Lực',desc:'Thân này đã qua vạn kiếp, đao binh chạm vào chỉ nghe tiếng chuông.'},
 {k:'canh-kim',n:'Canh Kim Kiếm Điển',w:['Canh','Kim','Kiếm','Điển'],em:'⚔️',grp:'Công',el:'kim',srcs:['hit'],src:'đánh trúng địch',main:['Tấn Công / Tỷ Lệ CM','+26% / +6%'],
  cy:['Vạn Kiếm Tùy Tâm','mỗi đòn trúng thứ 6, kiếm trận từ đất dựng lên ×190%, bỏ qua 30% Phòng Thủ (cách nhau ít nhất 1,5 giây)'],vm:'Kiếm trận dựng thêm lần nữa sau nửa giây, bằng một nửa',desc:'Canh kim chi khí sắc bén nhất thiên hạ. Kiếm không ở tay, kiếm ở khắp nơi.'},
 {k:'van-moc',n:'Vạn Mộc Trường Xuân Công',w:['Vạn','Mộc','Trường','Xuân'],em:'🌳',grp:'Dưỡng sinh',el:'moc',srcs:['regen','hurt'],src:'hồi phục Sinh Lực, chịu đòn',main:['Sinh Lực / Hồi Sinh Lực cả khi giao chiến','+40% / 0,6%/giây'],
  cy:['Khô Mộc Phùng Xuân','Sinh Lực dưới 50%: rừng thiêng mọc quanh thân, hồi 25% trong 5 giây và trói chân kẻ địch gần (mỗi 45 giây)'],vm:'Thọ nguyên +30 năm',desc:'Cây khô gặp xuân lại nảy chồi. Còn một hơi thở là còn cả cánh rừng.'},
 {k:'thuong-hai',n:'Thương Hải Quy Nguyên Quyết',w:['Thương','Hải','Quy','Nguyên'],em:'🌊',grp:'Linh lực',el:'thuy',srcs:['stone','cast'],src:'hấp thụ linh thạch, thi triển công pháp',main:['Linh Khí / Hồi Linh Khí / Tấn Công','+80% / +60% / +12%'],
  cy:['Triều Sinh Triều Lạc','cứ 3 lần thi triển công pháp, thủy triều dâng quanh thân ×240% và trả lại 12% Linh Khí'],vm:'Kẻ bị triều cuốn chậm một nửa trong 3 giây',desc:'Trăm sông đổ về biển, biển lại hóa mưa về nguồn. Linh lực đi rồi lại đến.'},
 {k:'cuu-duong',n:'Cửu Dương Phần Thiên Công',w:['Cửu','Dương','Phần','Thiên'],em:'🔥',grp:'Công',el:'hoa',srcs:['hit'],src:'đánh trúng địch',main:['Tấn Công / Sát Thương CM','+26% / +20%'],
  cy:['Dương Hỏa Ấn','mỗi đòn trúng in một ấn lên địch, đủ 4 ấn thì nổ ×170% lan ra xung quanh (mỗi địch cách 1,5 giây)'],vm:'Vụ nổ gây thiêu đốt 3 giây',desc:'Trong thân có chín mặt trời, mỗi lần ra tay là một lần mặt trời mọc.'},
 {k:'huyen-hoang',n:'Huyền Hoàng Hậu Thổ Kinh',w:['Huyền','Hoàng','Hậu','Thổ'],em:'⛰️',grp:'Thủ',el:'tho',srcs:['hurt'],src:'chịu đòn',main:['Sinh Lực / Phòng Thủ','+25% / +40%'],
  cy:['Địa Mạch Phản Chấn','chịu 4 đòn, địa trụ trồi lên quanh thân ×220% và làm choáng (mỗi 5 giây một lần)'],vm:'Mỗi lần phản chấn nhận khiên bằng 10% Sinh Lực',desc:'Đại địa chịu muôn vật giẫm lên mà không oán. Nhưng khi đại địa nổi giận, núi cũng phải dời.'},
 {k:'cuu-tieu',n:'Cửu Tiêu Lôi Điển',w:['Cửu','Tiêu','Lôi','Điển'],em:'⚡',grp:'Công',el:'loi',srcs:['hit','run','dash'],src:'đánh trúng, chạy, Phóng',main:['Tấn Công / Tốc Độ','+22% / +18'],
  cy:['Thiên Lôi Dẫn','mỗi 4 giây, đòn trúng kế tiếp dẫn lôi giáng ×200%, đánh lan 2 kẻ gần đó bằng nửa'],vm:'Đòn bạo kích rút ngắn 1 giây chờ',desc:'Chín tầng trời, tầng nào cũng có sấm. Kẻ luyện thành thì sấm nghe theo tay mình.'},
 {k:'huyen-am',n:'Huyền Âm Băng Phách Công',w:['Huyền','Âm','Băng','Phách'],em:'❄️',grp:'Khống chế',el:'bang',srcs:['hit','hurt'],src:'đánh trúng, chịu đòn',main:['Tấn Công / Phòng Thủ / Sinh Lực','+15% / +22% / +12%'],
  cy:['Hàn Phách Lĩnh Vực','kẻ địch trong 200 bước chậm 30%; đánh trúng kẻ trong vực có 12% đóng băng 1,2 giây và băng nổ ×150%'],vm:'Tỉ lệ đóng băng lên 20%',desc:'Đi tới đâu, sương giá theo tới đó. Đứng gần cũng thấy máu mình đặc lại.'},
 {k:'dai-nhat',n:'Đại Nhật Quang Minh Kinh',w:['Đại','Nhật','Quang','Minh'],em:'☀️',grp:'Công thủ',el:'quang',srcs:['hit','stone'],src:'đánh trúng, hấp thụ linh thạch',main:['Tấn Công / Sinh Lực','+20% / +18%'],
  cy:['Đại Nhật Lâm Không','khi giao chiến, cứ 10 giây nhật luân bừng lên sau lưng ×180% quanh thân, làm lóa mắt và hồi 6% Sinh Lực'],vm:'Nhật luân xóa mọi độc, lửa, chậm trên người',desc:'Một vầng đại nhật mọc sau lưng, tà ma không còn chỗ trốn.'},
 {k:'u-minh',n:'U Minh Phệ Hồn Kinh',w:['U','Minh','Phệ','Hồn'],em:'👻',grp:'Ma đạo',el:'am',srcs:['kill','hit'],src:'hạ địch, đánh trúng',main:['Tấn Công / Hút máu','+24% / 4% sát thương'],
  cy:['Bách Quỷ Dạ Hành','hạ địch hoặc mỗi 12 đòn trúng thu 1 oán hồn (tối đa 5): mỗi hồn +3% sát thương, cứ 4 giây cùng lao vào địch ×45% mỗi hồn'],vm:'Gục ngã: đốt 5 hồn để sống lại với 25% Sinh Lực (mỗi 5 phút)',desc:'Kẻ chết dưới tay ta đều thành binh của ta.'}];
 const HB=loadImg('items/book-huyen.webp');for(const d of D){d.hg=1;d.tier=d.el?1:0;d.minLv=d.el?14:13;d.xf=d.el?4:3;d.ink='#1c0f30';d.price=d.el?60000:40000;TP2D[d.k]=d;
  const it={id:'tp-'+d.k,k:d.k,def:d,name:d.n,price:d.price,sell:d.price/10,cat:'cong',type:'Tâm Pháp Huyền Giai · '+d.grp,grp:'Tâm Pháp · '+d.grp,grade:'Huyền Giai '+TP_TIER[d.tier],icon:'assets/items/book-huyen.webp',main:d.main,
   sub:[['Chân ý',d.cy[0]],['',d.cy[1]],['Viên Mãn',d.vm],['Yêu cầu','Trúc Cơ '+(d.el?'Trung':'Sơ')+' Kỳ'+(d.el?' · linh căn '+EL_NAME[d.el]:'')],['Thuần thục nhờ','Tu luyện, '+d.src],['Nguồn',d.el?'Yêu thú Trúc Cơ':'Lão Thủ Thư · 💎 '+d.price]],sec2:'✦ Thông tin',desc:d.desc,use:1,learn:1,useTxt:'📖 Lĩnh Ngộ'};
  ITEMS[it.id]=it;TP2.push(it);if(!d.el)TPS.push(it)}
 const bia=()=>subBadgeReady(()=>{for(const it of TP2){const d=it.def,c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(HB,0,0,256,256);g.save();g.translate(152,82);g.rotate(-.26);g.textAlign='center';g.textBaseline='middle';g.fillStyle=d.ink;g.font='bold 19px "Noto Serif","Times New Roman",serif';d.w.forEach((w,i)=>g.fillText(w,0,(i-1.5)*21));g.restore();g.save();g.translate(208,155);g.font='22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(d.em,0,1);g.restore();drawSubBadge(g,it.grade);it._img=c;try{it.icon=c.toDataURL('image/png')}catch(_){}}charPanel.refresh()});
 if(HB.complete&&HB.naturalWidth)bia();else HB.addEventListener('load',bia,{once:true})}
const tp2K=()=>{const id=P.tp.main;return P.lv>12&&id&&ITEMS[id]&&ITEMS[id].def.hg?ITEMS[id].def.k:''};
const tp2F=k=>tp2K()===k?TP2_F[tpStage('tp-'+k)]:0,tp2VM=k=>tp2K()===k&&tpStage('tp-'+k)===3;
function tp2Mod(s){const k=tp2K();if(!k)return;const f=tp2F(k),q=s.pc,C={'huyen-nguyen':{mp:.6},'huyet-ha':{atk:.28,cr:4},'bat-diet':{hp:.3,def:.3,re:12},'canh-kim':{atk:.26,cr:6},'van-moc':{hp:.4},'thuong-hai':{mp:.8,atk:.12},'cuu-duong':{atk:.26,cd:20},'huyen-hoang':{hp:.25,def:.4},'cuu-tieu':{atk:.22,sp:18},'huyen-am':{atk:.15,def:.22,hp:.12},'dai-nhat':{atk:.2,hp:.18},'u-minh':{atk:.24}}[k];
 for(const m of ['atk','hp','def','mp'])if(C[m])q[m]+=C[m]*f;if(C.cr)s.crT+=C.cr*f;if(C.cd)s.cd+=Math.round(C.cd*f);if(C.sp)s.spd+=Math.round(C.sp*f);if(C.re)s.resTp+=Math.round(C.re*f)}
// ----- chân ý -----
const cyP=()=>{const k=tp2K();if(!P.cy||P.cy.k!==k)P.cy={k,n:0,tang:0,hon:0,cd:0,t:0};return P.cy};
const cyHoi=v=>{if(SG||P.ko>0)return;P.hp=Math.min(ST.hp,P.hp+v)};
const cyXa=()=>!coDich()&&!BOARS.some(b=>b.st!=='dead'&&!b.fake&&Math.hypot(b.x-P.x,b.y-P.y)<520&&(b.aggro||b.st==='chase'||t0-(P.cyDanh||-99)<4))&&t0-(P.cyDanh||-99)>4;
function cyMul(){const k=tp2K();if(!k)return 1;const c=cyP(),f=tp2F(k);return k==='huyet-ha'?1+.02*c.tang*f:k==='u-minh'?1+.03*c.hon*f:k==='huyen-nguyen'&&tp2VM(k)&&P.mp>ST.mp*.8?1.12:1}
function cyTake(){return P.cyKT>0?1-.6*(P.cyKF||1):1}
function cyHinh(im,i,x,y,w,o={}){if(CYV.length>24)CYV.shift();CYV.push(Object.assign({im,i,x,y,w,t:0,T:.6,ay:.8,tr:0},o))}
function cyDanh(b,mul,o={}){if(!b||b.st==='dead')return;const pb=B;B=b;try{const r=rollDmg(mul,1);const uy=o.uy?1/defMul(ST.atk,voidDef(b.def||0))*defMul(ST.atk,voidDef((b.def||0)*(1-o.uy))):1;hitBoar(r.d*uy,Object.assign({crit:r.crit,_cy:1},o))}finally{B=pb}}
const cyLan=(x,y,R)=>pbQuanh(x,y,R),cyKh=(b,t,k)=>{if(b.ccImm>0||b.st==='dead')return 0;const u=b.boss?t*.4:t*Math.sqrt(elSup(b));b.stun=Math.max(b.stun||0,u);b.ccImm=u+3;if(k)b[k]=u;if(k==='frz')b.frz0=u;if(k==='rootT')b.rootT0=u;return 1};
function cyHit(b,o,dealt){const k=tp2K();if(!k)return;const c=cyP(),f=tp2F(k),x=b.x,y=b.y;P.cyDanh=t0;
 if(k==='huyen-nguyen'){if(!SG&&!(c.cd>0)){c.cd=.35;P.mp=Math.min(ST.mp,P.mp+ST.mp*.01*f);if(!(c.hv>t0)){c.hv=t0+1.2;cyHinh('hut',0,x,y-50,60,{T:.7})}}}
 else if(k==='huyet-ha'){c.tang=Math.min(10,c.tang+1);c.t=6;if(tp2VM(k)&&c.tang>=5)cyHoi(dealt*.03);if(c.tang>=10&&!(c.cd>0)){c.tang=0;c.cd=CY_NG;cyHinh('huyet',1,x,y,430,{ay:.74,T:.75});cyHinh('huyet',0,x,y-60,300,{ay:.5,T:.4});for(const e of cyLan(x,y,170))cyDanh(e,1.8*f,{kb:26});cyAm(7)}}
 else if(k==='canh-kim'){if(++c.n>=6&&!(c.cd>0)){c.n=0;c.cd=CY_NG;const no=m=>{cyHinh(['truong-ha','kim'],2,x,y+16,320*(m===1?1:.8),{ay:.9,T:.65});for(const e of cyLan(x,y,120))cyDanh(e,1.9*f*m,{kb:12,uy:.3})};no(1);if(tp2VM(k))c.lai={t:.5,x,y};cyAm(6)}}
 else if(k==='cuu-duong'){if(b.cyA===undefined||t0-b.cyAt>8)b.cyA=0;b.cyA++;b.cyAt=t0;if(b.cyA>=4&&!(b.cyNg>t0&&b.cyNg<t0+9)){b.cyA=0;b.cyNg=t0+CY_NG;cyHinh(['bat-hoang','hoa'],1,x,y+14,380,{ay:.76,T:.7});for(const e of cyLan(x,y,140)){cyDanh(e,1.7*f,{kb:30});if(tp2VM(k)&&e.st!=='dead')e.burn={t:3,dps:Math.max(1,ST.atkT*.12),tk:0}}cyAm(8)}}
 else if(k==='cuu-tieu'){if(o.crit&&tp2VM(k)&&c.cd>0)c.cd-=1;if(!(c.cd>0)){c.cd=4;cyHinh(['ba-vuong','loi'],2,x,y+18,330,{ay:.88,T:.55,cao:1});cyDanh(b,2*f,{kb:14,stun:.25});const L=cyLan(x,y,260).filter(e=>e!==b).slice(0,2);for(const e of L){cyHinh(['ba-vuong','loi'],2,e.x,e.y+14,220,{ay:.88,T:.5,tr:.08});cyDanh(e,1*f,{kb:8})}cyAm(8)}}
 else if(k==='huyen-am'){if(Math.hypot(b.x-P.x,b.y-P.y)<230&&Math.random()<(tp2VM(k)?.2:.12)&&cyKh(b,1.2,'frz')){cyHinh(['bat-hoang','bang'],1,x,y+14,300,{ay:.76,T:.8});cyDanh(b,1.5*f,{kb:0});cyAm(5)}}
 else if(k==='u-minh'){cyHoi(dealt*.04*f);if(++c.n>=12){c.n=0;c.hon=Math.min(5,c.hon+1);cyHinh('hut',0,x,y-50,70,{T:.9,am:1})}}}
function cyAm(m){if(!SG||1)shake(m,.25);SFX.play(m>6?'voidBurst':'crack',.8)}
// bị đánh: d sát thương, b kẻ đánh, D đường nối nếu là người
function cyHurt(d,b,D){const k=tp2K();if(!k||SG)return;const c=cyP(),f=tp2F(k);P.cyDanh=t0;
 if(k==='huyen-hoang'){c.n++;if(c.n>=4&&!(c.cd>0)){c.n=0;c.cd=5;cyHinh(['bang-son','tho'],1,P.x,P.y+20,430,{ay:.84,T:.8});cyHinh('nut-tho',0,P.x,P.y,400,{T:.9,dat:1});for(const e of cyLan(P.x,P.y,190)){if(e.ng){const L=D&&D.b===e?D:LKS.find(q=>q.b===e);if(L)guiD(L,'r',soR(ST.atkT*2.2*f*.5))}else cyDanh(e,2.2*f,{kb:40,stun:.6,heavy:true})}if(tp2VM(k))P.gShield=Math.max(P.gShield||0,ST.hp*.1);cyAm(9);floats.push({x:P.x,y:P.y-165,t:1,s:'Địa Mạch Phản Chấn!',c:'#f0c078'})}}}
{const _=kpCast;kpCast=function(i,man){const a=P.ks,h=HGS,r=_(i,man);if((P.ks&&P.ks!==a)||(HGS&&HGS!==h))cyTrieu();return r}}
function cyTrieu(){if(tp2K()!=='thuong-hai')return;const c=cyP(),f=tp2F('thuong-hai');if(SG)return;tpOn(null,'cast',4);if(++c.n<3)return;c.n=0;c.song={t:.25};if(coDich())duGui('kb','trieu')}   // máy người ra chiêu đếm, máy kia chỉ diễn khi được báo
{const _=hitBoar;hitBoar=function(dmg,o={}){const b=B,h0=b&&yM(b),r=_(dmg,o);if(!b||o.dot||o._cy||o._vn||b.fake||!tp2K())return r;const d=Math.max(0,h0-yM(b));if(d>0||b.ng)cyHit(b,o,d);return r}}
{const _=hurtPlayer;hurtPlayer=function(d,x,y){const h=P.hp,k=typeof KC==='object'&&KC?KC.hp:0,b=B;_(d,x,y);if(P.hp<h||(KC&&KC.hp<k)||P.kh<(P.cyKh||0))cyHurt(d,b);cyChet()}}
function cyChet(){if(SG||!(P.ko>0)||!tp2VM('u-minh')||P.cyRev>t0)return;const c=cyP();if(c.hon<5)return;c.hon=0;P.cyRev=t0+300;P.ko=0;P.hp=Math.round(ST.hp*.25);banner.s='Bách Quỷ Thế Mệnh';banner.t=2.5;SFX.play('grand');cyHinh(['bat-hoang','am'],1,P.x,P.y+14,420,{ay:.76,T:.9})}
{const _=boarDie;boarDie=function(kb){const b=B;_(kb);if(SG||!b||b.fake)return;if(tp2K()==='u-minh'){const c=cyP();c.hon=Math.min(5,c.hon+1);cyHinh('hut',0,b.x,b.y-50,80,{T:1,am:1})}if(b.tc)tp2Roi(b)}}
// sách rơi từ yêu thú Trúc Cơ: ưu tiên linh căn của mình, chưa có quyển nào thì gấp đôi
function tp2Roi(b){const A=TP2.filter(i=>i.def.el),co=i=>i.id in P.tp.learned||invN(i.id),N=A.filter(i=>!co(i)),M=N.filter(i=>rootHas(i.def.el));if(!N.length)return;if(Math.random()>[.1,.16,.24,.35][Math.min(3,b.tg||0)]*(A.some(co)?1:2))return;const L=M.length&&Math.random()<.75?M:N,it=L[(Math.random()*L.length)|0];
 DROPS.push({id:it.id,n:1,x:b.x,y:b.y+6,vx:RA(-60,60),vy:30,z:0,vz:420,t:0});floats.push({x:b.x,y:b.y-200,t:2.6,s:'Huyền Giai xuất thế: '+it.name+'!',c:'#d8b0ff',big:1})}
function cyTick(dt){const k=tp2K();if(!SG){for(const e of CYV)e.t+=dt;if(CYV.length)CYV=CYV.filter(e=>e.t<e.T+e.tr)}
 if(P.cyKT>0&&(P.cyKT-=dt)<=0){P.cyKT=0;if(tp2VM('bat-diet')){cyHoi(ST.hp*.15);floats.push({x:P.x,y:P.y-160,t:1.2,s:'+'+soR(ST.hp*.15).toLocaleString('vi-VN'),c:'#ffe08a'})}}
 if(P.cyMoc>0){P.cyMoc-=dt;cyHoi(ST.hp*.25*(P.cyMF||1)/5*dt)}
 if(!k||!started||P.ko>0)return;const c=cyP(),f=tp2F(k);P.cyKh=P.kh;if(c.cd>0)c.cd-=dt;
 if(c.t>0&&(c.t-=dt)<=0)c.tang=0;
 if(c.lai&&(c.lai.t-=dt)<=0){const q=c.lai;c.lai=null;cyHinh(['truong-ha','kim'],2,q.x+20,q.y+16,250,{ay:.9,T:.6});for(const e of cyLan(q.x,q.y,120))cyDanh(e,.95*f,{kb:8,uy:.3})}
 if(c.song&&(c.song.t-=dt)<=0){c.song=null;cyHinh(['bat-hoang','thuy'],1,P.x,P.y+18,560,{ay:.76,T:.85});cyHinh('nut-thuy',0,P.x,P.y,520,{T:.9,dat:1,no:1});for(const e of cyLan(P.x,P.y,250)){cyDanh(e,2.4*f,{kb:46});if(tp2VM(k)){e.slow=Math.max(e.slow||0,3);e.slowK=.5}}if(!SG)P.mp=Math.min(ST.mp,P.mp+ST.mp*.12*f);cyAm(9)}
 if(!SG&&k==='van-moc'&&P.hp<ST.hp&&P.hp>0)P.hp=Math.min(ST.hp,P.hp+ST.hp*.006*f*dt);
 if(!SG&&k==='bat-diet'&&P.hp<ST.hp*.4&&!(c.cd>0)){c.cd=60;P.cyKT=5;P.cyKF=f;cyHinh(['bat-hoang','kim'],1,P.x,P.y+14,360,{ay:.76,T:.7});SFX.play('perfect');floats.push({x:P.x,y:P.y-165,t:1.4,s:'Bất Diệt Kim Thân!',c:'#ffe08a',big:1})}
 if(!SG&&k==='van-moc'&&P.hp<ST.hp*.5&&!(c.cd>0)&&P.hp>0){c.cd=45;P.cyMoc=5;P.cyMF=f;P.cyMT=t0;for(const e of cyLan(P.x,P.y,220))if(!e.ng)cyKh(e,2,'rootT');SFX.play('voidOpen');floats.push({x:P.x,y:P.y-165,t:1.4,s:'Khô Mộc Phùng Xuân!',c:'#a4f58c',big:1})}
 if(k==='huyen-am'&&FIGHT())for(const e of cyLan(P.x,P.y,200)){e.slow=Math.max(e.slow||0,.3);if(!(e.slowK<.7))e.slowK=1-.3*f}
 if(k==='dai-nhat'){if(cyXa())c.t9=Math.min(c.t9||0,9);else{c.t9=(c.t9||0)+dt;if(c.t9>=10){c.t9=0;P.cyNh=t0;cyHinh(['bat-hoang','quang'],1,P.x,P.y+18,540,{ay:.76,T:.85});for(const e of cyLan(P.x,P.y,250)){cyDanh(e,1.8*f,{kb:20});cyKh(e,1,'blind')}cyHoi(ST.hp*.06*f);if(tp2VM(k)&&!SG){P.dots=null;P.slow=0;P.slowT=0}cyAm(9)}}}
 if(k==='u-minh'&&c.hon>0){c.th=(c.th||0)+dt;if(c.th>=4){const L=cyLan(P.x,P.y,420).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(L.length&&!cyXa()){c.th=0;for(let i=0;i<c.hon;i++)CYV.push({im:'hon',i:0,x:P.x+Math.cos(i*1.26)*50,y:P.y-90+Math.sin(i*1.26)*20,b:L[i%L.length],w:120,t:0,T:.5,ay:.5,tr:i*.07});c.dh={t:.5,L,n:c.hon}}else c.th=3.5}
  if(c.dh&&(c.dh.t-=dt)<=0){const q=c.dh;c.dh=null;for(let i=0;i<q.n;i++)cyDanh(q.L[i%q.L.length],.45*f,{kb:4})}}}
{const _=updateGear;updateGear=function(dt){_(dt);cyTick(dt)}}
// ----- vẽ -----
const cyAnh=im=>Array.isArray(im)?hgI(im[0],im[1]):im==='huyet'?pkAnh('assets/fx/tp-huyet.webp'):im.startsWith('nut-')?pkAnh('assets/fx/ac-nut-'+im.slice(4)+'.webp'):null;
function cyVe(e){const u=(e.t-e.tr)/e.T;if(u<0||u>1)return;
 if(e.im==='hut'){for(let i=0;i<5;i++){const v=u*1.35-i*.07;if(v<=0||v>=1)continue;const w=v*v;pbI(PF('khi'),0,5,1,e.x+(P.x-e.x)*w+Math.sin(i*2+v*7)*22*(1-v),e.y+(P.y-60-e.y)*w-34*Math.sin(v*Math.PI),e.w*(1-.6*v),.85,t0*6+i)}return}
 if(e.im==='hon'){const b=e.b,x=e.x+(b.x-e.x)*u*u,y=e.y+(b.y-50-e.y)*u*u-50*Math.sin(u*Math.PI);pbI(hgI('that-tinh','am'),0,4,1,x,y,e.w*(1-.25*u),u>.85?(1-u)/.15:1,u*9);return}
 const im=cyAnh(e.im);if(!im)return;const n=e.im.startsWith&&e.im.startsWith('nut-')?1:4,k=Math.min(1,u*5),w=e.w*(.55+.45*k*(2-k)),A=u<.55?1:(1-u)/.45,h=w*(im.height/(im.width/n));pbI(im,e.i,n,1,e.x,e.y+(n===1?0:h*(.5-e.ay)),w,A)}
{const _=visObjs;visObjs=function(){const o=_();if(!SG)for(const e of CYV)if(!e.dat)o.push({y:e.y+(e.im==='hut'||e.im==='hon'?70:26),f:()=>cyVe(e)});return o}}
{const _=pbVeDat;pbVeDat=function(){_();if(!SG)for(const e of CYV)if(e.dat)cyVe(e);const k=tp2K();if(!k||P.ko>0)return;const d=TP2D[k],el=d.el||{'huyen-nguyen':'thuy','huyet-ha':'hoa','bat-diet':'kim'}[k];
 // tọa thiền: trận văn của tâm pháp hiện dưới thân
 if(P.med){P.cyMe=Math.min(1,(P.cyMe||0)+gdt*1.2);pbI(lkNut(el),0,1,1,P.x,P.y,250*(.96+.04*Math.sin(t0*2)),.85*P.cyMe);pbVong(P.x,P.y,86,60,VAN_SAC[el],.95*P.cyMe,21,12,.5)}else P.cyMe=0;
 if(k==='huyen-am'&&FIGHT()&&!cyXa())pbI(lkNut('bang'),0,1,1,P.x,P.y,410,.6);
 if(P.cyMoc>0){const u=Math.min(1,(t0-(P.cyMT||0))*3,P.cyMoc*2);pbI(lkNut('moc'),0,1,1,P.x,P.y,330*(.7+.3*u),u)}}}
{const _=pkLuon;pkLuon=function(sau){const k=tp2K();if(k&&P.ko<=0&&sau){if(P.cyNh&&t0-P.cyNh<1.6){const u=(t0-P.cyNh)/1.6;pbI(hgI('that-tinh','quang'),1,4,1,P.x,P.y-92,250*(.6+.4*Math.min(1,u*5)),u<.6?1:(1-u)/.4,t0*.6)}
   if(P.cyKT>0){const u=Math.min(1,(5-P.cyKT)*4,P.cyKT*3);pbI(hgI('that-tinh','kim'),1,4,1,P.x,P.y-70,215,.9*u,t0*.4)}}
  _(sau);if(k&&P.ko<=0&&P.cy&&P.cy.k===k&&!P.med){const c=P.cy;if(k==='u-minh')for(let i=0;i<c.hon;i++){const a=t0*1.9+i*TAU/5,s=Math.sin(a);if((s<0)===!!sau)pbI(hgI('that-tinh','am'),0,4,1,P.x+Math.cos(a)*60,P.y-96+s*18+4*Math.sin(t0*3+i),58,.92,a)}
   if(k==='huyet-ha'&&c.tang>0)pbVong(P.x,P.y-40,46,17,'#ff5a4a',.35+.06*c.tang,13+c.tang*.7,c.tang,2.2,!!sau)}}}
