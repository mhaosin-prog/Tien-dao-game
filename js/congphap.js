// Công pháp Hoàng Giai Hạ Phẩm: 3 Quyền · 3 Kiếm · 3 Thương. Mua ở Lão Thủ Thư, lĩnh ngộ trong Nhẫn Trữ Vật,
// trang bị vào 5 ô dưới Tâm Pháp (tab Công Pháp) → hiện thành nút chiêu quanh nút Đánh. Chiêu phải hợp vũ khí đang cầm.
const KP_IMG={cast:loadImg('sprites/kp-cast.webp'),phaphong:loadImg('sprites/kp-phaphong.webp'),luuvan:loadImg('sprites/kp-luuvan.webp'),
 hoanhtao:loadImg('sprites/kp-hoanhtao.webp'),phithuong:loadImg('sprites/kp-phithuong.webp'),khaison:loadImg('sprites/kp-khaison.webp'),manhho:loadImg('sprites/kp-manhho.webp'),hauthu:loadImg('sprites/kp-hauthu.webp'),giokiem:loadImg('sprites/kp-giokiem.webp'),camthuong:loadImg('sprites/kp-camthuong.webp')};
const KP_DIM={cast:[301,292],phaphong:[346,305],luuvan:[348,280],hoanhtao:[431,304],phithuong:[369,301],khaison:[281,302],manhho:[291,302],hauthu:[281,302],giokiem:[330,294],camthuong:[348,305]};
const KP_FX={quyen:loadImg('fx/kpquyen.webp'),kiem:loadImg('fx/kpkiem.webp'),thuong:loadImg('fx/kpthuong.webp'),tp1:loadImg('fx/kptp1.webp'),tp2:loadImg('fx/kptp2.webp'),tp3:loadImg('fx/kptp3.webp'),tp4:loadImg('fx/kptp4.webp')};
const KP_RING=loadImg('fx/kpring.webp');
const KP_ICON='assets/ui/kp-icons.webp';
const WT_N={quyen:'Quyền (tay không)',kiem:'Kiếm',thuong:'Thương'},WT_EM={quyen:'👊',kiem:'🗡️',thuong:'🔱'};
const KP_DEF=[
 {k:'thiet-quyen',n:'Thiết Quyền Công',w:['Thiết','Quyền','Công'],wt:'quyen',ic:0,ink:'#7a3a08',mp:12,cd:6,T:.75,
  eff:'Liên hoàn 3 quyền ×83% Tấn Công',desc:'Quyền pháp nhập môn, tôi luyện nắm đấm cứng như sắt, ra quyền liên tiếp không ngừng.'},
 {k:'khai-son',n:'Khai Sơn Chưởng',w:['Khai','Sơn','Chưởng'],wt:'quyen',ic:1,ink:'#7a5208',mp:16,cd:7,T:.8,
  eff:'Chưởng lực bay thẳng, xuyên địch ×260%, hất văng xa',desc:'Dồn khí vào lòng bàn tay, một chưởng đẩy ra như muốn xẻ núi.'},
 {k:'manh-ho',n:'Mãnh Hổ Quyền',w:['Mãnh','Hổ','Quyền'],wt:'quyen',ic:2,ink:'#7a1e08',mp:18,cd:7,T:.85,
  eff:'Lao tới như hổ vồ ×240%, gây choáng 0,8 giây',desc:'Mô phỏng thế hổ vồ mồi, thân lao tới, quyền như vuốt hổ xé gió.'},
 {k:'co-so-kiem',n:'Cơ Sở Kiếm Pháp',w:['Cơ','Sở','Kiếm','Pháp'],wt:'kiem',ic:3,ink:'#0e4a5a',mp:12,cd:6,T:.8,
  eff:'3 nhát chém hình nguyệt ×83% Tấn Công',desc:'Kiếm pháp căn bản của người tu kiếm: chém, bổ, hất, chiêu nào cũng vững.'},
 {k:'pha-phong',n:'Phá Phong Kiếm',w:['Phá','Phong','Kiếm'],wt:'kiem',ic:4,ink:'#0e3e6a',mp:16,cd:7,T:.7,
  eff:'Đột thứ xuyên qua địch ×260%, lướt tới 200',desc:'Kiếm nhanh như gió, người theo kiếm mà đi, một đường đâm xuyên qua tất cả.'},
 {k:'luu-van',n:'Lưu Vân Kiếm Pháp',w:['Lưu','Vân','Kiếm','Pháp'],wt:'kiem',ic:5,ink:'#2a4a6a',mp:20,cd:8,T:.9,
  eff:'Xoay kiếm như mây cuộn, 2 đợt ×135% xung quanh',desc:'Kiếm thế như mây trôi nước chảy, xoay thân một vòng, kiếm khí bao phủ bốn phía.'},
 {k:'thiet-thuong',n:'Thiết Thương Pháp',w:['Thiết','Thương','Pháp'],wt:'thuong',ic:6,ink:'#6a0e0e',mp:12,cd:6,T:.8,
  eff:'3 mũi đâm thẳng ×83%, tầm xa',desc:'Thương pháp nhập môn, mũi thương như rồng, đâm liên tiếp ba lần.'},
 {k:'hoanh-tao',n:'Hoành Tảo Thiên Quân',w:['Hoành','Tảo','Thiên','Quân'],wt:'thuong',ic:7,ink:'#5a0e22',mp:18,cd:7,T:.8,
  eff:'Quét ngang nửa vòng ×265%, hất lùi mạnh',desc:'Một thương quét ngang, thế như nghìn quân càn lướt, đẩy lùi mọi kẻ địch phía trước.'},
 {k:'phi-thuong',n:'Phi Thương Thuật',w:['Phi','Thương','Thuật'],wt:'thuong',ic:8,ink:'#7a1414',mp:18,cd:8,T:.75,
  eff:'Ném thương bay xa 450 rồi quay về, mỗi lượt ×135%',desc:'Lấy khí dẫn thương, phóng đi như sao băng rồi gọi về tay.'},

 // ===== Hoàng Giai Trung Phẩm: dung hợp linh căn, phải có linh căn tương ứng mới lĩnh ngộ được; phẩm linh căn càng cao càng mạnh =====
 {k:'hau-tho',n:'Hậu Thổ Chấn Địa',w:['Hậu','Thổ','Chấn','Địa'],wt:'quyen',el:'tho',ic:9,ink:'#6a4a10',mp:24,cd:8,T:.95,grade:'Hoàng Giai Trung Phẩm',price:700,
  eff:'Nhảy lên đấm xuống đất, sóng chấn quanh thân ×290%, choáng 1 giây',desc:'Mượn sức dày nặng của đất, một quyền giáng xuống khiến mặt đất rạn nứt, chấn động lan ra bốn phía.'},
 {k:'loi-quang',n:'Lôi Quang Thiểm Kiếm',w:['Lôi','Quang','Thiểm','Kiếm'],wt:'kiem',el:'loi',ic:10,ink:'#3a1a6a',mp:24,cd:8,T:.75,grade:'Hoàng Giai Trung Phẩm',price:750,
  eff:'Hoá tia chớp lướt 280, xuyên tối đa 3 địch ×290%, mỗi con bị sét đánh thêm, tê liệt',desc:'Người theo kiếm hoá thành tia chớp, chưa thấy bóng đã thấy sét, kẻ địch trên đường đều trúng lôi kích.'},
 {k:'phan-thien',n:'Phần Thiên Kiếm',w:['Phần','Thiên','Kiếm'],wt:'kiem',el:'hoa',ic:11,ink:'#7a1a08',mp:22,cd:8,T:.75,grade:'Hoàng Giai Trung Phẩm',price:700,
  eff:'Chém vòng cung lửa lớn ×300%, thiêu đốt, để lại thảm lửa 3 giây',desc:'Dồn hỏa linh vào thân kiếm, một nhát vung ra như muốn thiêu cả bầu trời.'},
 {k:'bon-loi',n:'Bôn Lôi Thương',w:['Bôn','Lôi','Thương'],wt:'thuong',el:'loi',ic:12,ink:'#2a1a6a',mp:24,cd:8,T:.8,grade:'Hoàng Giai Trung Phẩm',price:750,
  eff:'Mang sét xung phong 320, mọi địch trên đường ×290% và choáng 0,8 giây',desc:'Thương dẫn lôi đình, người thương hợp nhất lao đi như sấm rền, càn quét cả đường thẳng.'},
 {k:'han-suong',n:'Hàn Sương Thương',w:['Hàn','Sương','Thương'],wt:'thuong',el:'bang',ic:13,ink:'#0e3a5a',mp:22,cd:8,T:.8,grade:'Hoàng Giai Trung Phẩm',price:700,
  eff:'Quét nửa vòng sương giá ×315%, làm chậm mạnh; địch dưới 40% máu bị đóng băng',desc:'Hàn khí theo mũi thương toả ra, nơi thương quét qua kết thành sương giá.'},
 {k:'quy-thuy',n:'Quy Thủy Thương Pháp',w:['Quy','Thủy','Thương','Pháp'],wt:'thuong',el:'thuy',ic:14,ink:'#0e3a6a',mp:26,cd:8,T:1.05,grade:'Hoàng Giai Trung Phẩm',price:800,
  eff:'Xoáy nước hút địch quanh 230 tụ lại, rồi một mũi đâm xuyên cả cụm ×224%',desc:'Vạn thủy quy nguyên: xoáy nước cuốn kẻ địch về một chỗ, rồi một thương đâm xuyên tất cả.'},

 // ===== Hoàng Giai Thượng Phẩm: tuyệt kỹ, uy lực lớn, hồi chiêu dài; cần Luyện Khí tầng 7 =====
 {k:'am-anh',n:'Ám Ảnh Phân Thân Quyền',w:['Ám','Ảnh','Phân','Thân'],wt:'quyen',el:'am',ic:15,ink:'#2a0e4a',mp:45,cd:25,T:1.4,grade:'Hoàng Giai Thượng Phẩm',price:2600,minLv:7,ult:1,
  eff:'Tách 3 phân thân bóng tối, cả 4 cùng đấm liên hoàn một mục tiêu, tổng ×490%',desc:'Hoá thân vào bóng tối, một thành bốn, quyền ảnh vây kín kẻ địch không chừa đường thoát.'},
 {k:'loi-hoa',n:'Lôi Hỏa Bạo Quyền',w:['Lôi','Hỏa','Bạo','Quyền'],wt:'quyen',el:['loi','hoa'],ic:16,ink:'#6a1a08',mp:50,cd:28,T:1.1,grade:'Hoàng Giai Thượng Phẩm',price:3000,minLv:7,ult:1,
  eff:'Dồn sét và lửa vào một quyền, nổ tung bán kính lớn ×390%, thiêu đốt và tê liệt',desc:'Lôi hỏa song tu, một quyền dung hợp hai luồng linh lực đối nghịch, nổ tung như thiên kiếp.'},
 {k:'thien-loi',n:'Thiên Lôi Kiếm Ý',w:['Thiên','Lôi','Kiếm','Ý'],wt:'kiem',el:'loi',ic:17,ink:'#2a1a6a',mp:45,cd:21,T:1.4,grade:'Hoàng Giai Thượng Phẩm',price:2600,minLv:7,ult:1,
  eff:'Giơ kiếm dẫn thiên lôi: 5 tia sét đánh xuống những kẻ gần nhất, mỗi tia ×230% (một địch tối đa 2 tia), choáng',desc:'Lấy kiếm làm cầu, dẫn thiên lôi giáng thế. Kiếm chỉ đến đâu, sấm sét theo tới đó.'},
 {k:'bang-phong',n:'Băng Phong Thiên Lý',w:['Băng','Phong','Thiên','Lý'],wt:'kiem',el:'bang',ic:18,ink:'#0e3a5a',mp:45,cd:25,T:.85,grade:'Hoàng Giai Thượng Phẩm',price:2600,minLv:7,ult:1,
  eff:'Một nhát chém tạo con đường băng dài 600, đóng băng mọi kẻ trên đường 2 giây, ×400%',desc:'Một kiếm chém ra, hàn khí ngưng kết nghìn dặm, vạn vật trên đường đều hoá thành băng.'},
 {k:'hoa-long',n:'Hỏa Long Phá Thiên Thương',w:['Hỏa','Long','Phá','Thiên'],wt:'thuong',el:'hoa',ic:19,ink:'#7a1a08',mp:50,cd:25,T:.85,grade:'Hoàng Giai Thượng Phẩm',price:2800,minLv:7,ult:1,
  eff:'Đâm ra rồng lửa bay thẳng 700, xuyên mọi kẻ ×420%, thiêu đốt, để lại vệt lửa',desc:'Mũi thương hoá rồng, hỏa long gầm thét phá trời mà đi, thiêu rụi mọi thứ trên đường.'},
 {k:'son-ha',n:'Sơn Hà Trấn Ngục Thương',w:['Sơn','Hà','Trấn','Ngục'],wt:'thuong',el:'tho',ic:20,ink:'#5a3a10',mp:55,cd:32,T:1,grade:'Hoàng Giai Thượng Phẩm',price:3000,minLv:7,ult:1,
  eff:'Cắm thương xuống đất, núi đá nhốt quái trong vòng 4 giây, gai đá trồi 3 đợt, mỗi đợt ×142%',desc:'Một thương trấn núi sông, đá núi dựng thành ngục, kẻ địch bị nhốt chỉ còn chờ chết.'},
];
const EL_N={kim:'Kim',moc:'Mộc',thuy:'Thủy',hoa:'Hỏa',tho:'Thổ',loi:'Lôi',am:'Ám',bang:'Băng',quang:'Quang'},EL_EM={tho:'⛰️',loi:'⚡',hoa:'🔥',bang:'❄️',thuy:'🌊',kim:'⚜️',moc:'🌿',am:'🌑',quang:'☀️'};
const KPS=[],KPD={};
const kEls=d=>[].concat(d.el||[]),kElN=d=>kEls(d).map(e=>EL_N[e]).join(' + '),hasEls=d=>kEls(d).every(rootHas);
// KPX: chiêu viết theo khung mới (kp-quang.js…): {ev:mốc giờ, fn(K,ux,uy,a), tick(K,dt,ux,uy), sp(t,T,S,N,rep), rg:tầm tự nhắm, aim, reach}
const KPX={},KP_SOLID={};
function kpItem(d){
 const it={id:'kp-'+d.k,k:d.k,def:d,name:d.n,price:d.price||150,cat:'cong',type:'Công Pháp · '+WT_N[d.wt]+(d.el?' · '+kElN(d):''),grp:'Công Pháp · '+WT_N[d.wt],grade:d.grade||'Hoàng Giai Hạ Phẩm',
  icon:'assets/items/book-hoang.webp',main:['Hiệu quả',d.eff],sub:[['Vũ khí',WT_N[d.wt]]].concat(d.el?[['Linh căn cần',kEls(d).map(e=>EL_EM[e]+' '+EL_N[e]).join(' + ')]].concat(d.minLv?[['Cảnh giới cần','Luyện Khí tầng '+d.minLv]]:[]):[],[['Linh Khí / Hồi chiêu',d.mp+' / '+d.cd+' giây'],['Giá','💎 '+(d.price||150)]]),sec2:'✦ Thông tin',
  desc:d.desc+(d.el?' Cần linh căn '+kElN(d)+' mới lĩnh ngộ được; cảm ứng thuộc tính đó càng cao uy lực càng lớn.':'')+' Trang bị ở tab Công Pháp để dùng.',use:1,learn:1,kp:1,useTxt:'📖 Lĩnh Ngộ'};
 ITEMS[it.id]=it;KPS.push(it);KPD[d.k]=d;return it;
}
for(const d of KP_DEF)kpItem(d);
function kpAdd(d,x){kpItem(d);KPX[d.k]=x;KP_EV[d.k]=x.ev;if(x.aim)KP_AIM[d.k]=x.aim;if(x.reach)KP_REACH[d.k]=x.reach;if(x.d8)KP_P8[d.k]=1}
// bìa sách: 3 hoặc 4 chữ trên nhãn giấy, biểu tượng vũ khí trong ô tròn
function makeKBook(d){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(bookImg,0,0,256,256);
 const n=d.w.length,sp=n>3?21:26,fs=n>3?19:22;
 g.save();g.translate(152,82);g.rotate(-.26);g.textAlign='center';g.textBaseline='middle';g.fillStyle=d.ink;
 g.font='bold '+fs+'px "Noto Serif","Times New Roman",serif';d.w.forEach((w,i)=>g.fillText(w,0,(i-(n-1)/2)*sp));g.restore();
 g.save();g.translate(208,155);g.font='22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(d.el?EL_EM[kEls(d)[0]]:WT_EM[d.wt],0,1);g.restore();
 drawSubBadge(g,d.grade||'Hoàng Giai Hạ Phẩm');   // huy hiệu Hạ / Trung / Thượng Phẩm
 return c;
}
function kpBooks(){for(const it of KPS){const c=makeKBook(it.def);it._img=c;try{it.icon=c.toDataURL('image/png')}catch(_){}}if(typeof charPanel!=='undefined')charPanel.refresh()}
subBadgeReady(kpBooks);
// ===== trạng thái =====
P.kp={learned:{},eq:[null,null,null,null,null]};P.ks=null;
let KCD={};let KPR=[];KPR.push=function(...a){for(const o of a)if((P.ks||KMUL)&&o&&o.k!=='fx'&&typeof kpDmgMul==='function'){o.km=curKM();o.kbs=kBoost()}return Array.prototype.push.apply(this,a)};let KULT=0;   // hồi chiêu; hiệu ứng / đạn đang bay
const wType=()=>!P.weapon?'quyen':P.weapon.img===spearAtkImg?'thuong':'kiem';
function learnKP(id){
 if(!P.root||P.lv<1){toast('Cần đạt Luyện Khí Tầng 1 mới lĩnh ngộ được công pháp');return false}
 if(id in P.kp.learned){toast('Đã lĩnh ngộ '+ITEMS[id].name);return false}
 {const d=ITEMS[id].def;if(d.minLv&&P.lv<d.minLv){toast(d.n+' cần Luyện Khí tầng '+d.minLv+' (Hậu Kỳ) mới lĩnh ngộ được');return false}
  if(d.el&&!hasEls(d)){toast(d.n+' cần linh căn '+kElN(d)+', đạo hữu chưa đủ linh căn');return false}}
 P.kp.learned[id]=1;let e=P.kp.eq.indexOf(null);if(e>=kpEqCap())e=-1;if(e>=0)P.kp.eq[e]=id;
 SFX.play('ascend');spark(P.x,P.y-60,'#ffe08a',14,90,.9,40);toast('Lĩnh ngộ '+ITEMS[id].name+(e>=0?' · đã trang bị ô '+(e+1):kpEqCap()?' · vào tab Công Pháp để trang bị':' · ô trang bị công pháp mở khi đạt Luyện Khí Hậu Kỳ'));
 kpButtons();return true;
}
function kpEquip(id,slot){
 const i=P.kp.eq.indexOf(id);if(i>=0)P.kp.eq[i]=null;
 if(slot!=null){const cap=kpEqCap();if(slot<0){slot=P.kp.eq.indexOf(null);if(slot>=cap)slot=-1}
  if(slot<0){toast(cap?'Đã dùng hết '+cap+' ô trang bị công pháp, gỡ bớt một bộ':'Ô trang bị công pháp mở khi đạt Luyện Khí Hậu Kỳ');if(i>=0)P.kp.eq[i]=id;return}
  if(slot>=cap){toast('Ô trang bị thứ '+(slot+1)+' mở khi đạt '+kpSlotReq(slot));if(i>=0)P.kp.eq[i]=id;return}P.kp.eq[slot]=id}
 kpButtons();
}
// ===== nút chiêu quanh nút Đánh =====
const KB=[];for(let i=0;i<5;i++){const b=document.getElementById('ks'+i);KB.push(b);
 b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();b.classList.add('tap');setTimeout(()=>b.classList.remove('tap'),120);kpPress(i,b,e)})}
// ===== hướng chiêu =====
// chạm nhanh: tự nhắm (mục tiêu đang ghim / yêu thú gần nhất / hướng đang nhìn). Giữ ≥0,2 giây hoặc kéo: hiện vùng chiêu, kéo để chỉnh hướng, thả tay: tung chiêu.
// Kéo về sát nút rồi thả: tự nhắm. Kéo ra ngoài vòng huỷ (góc trên) rồi thả: huỷ chiêu.
// kiểu vùng: fan [tầm, nửa góc], lane [dài, rộng], self [bán kính], at [cách, bán kính] (tâm trước mặt), pos [tầm tối đa, bán kính] (kéo xa gần chọn chỗ), tgt [tầm] (một mục tiêu)
const KP_AIM={'thiet-quyen':['fan',105,.9],'manh-ho':['lane',290,90],'co-so-kiem':['fan',125,1.15],'khai-son':['lane',400,90],'pha-phong':['lane',260,70],
 'luu-van':['self',150],'thiet-thuong':['lane',170,56],'hoanh-tao':['fan',185,1.6],'phi-thuong':['lane',450,56],'hau-tho':['self',175],'loi-quang':['lane',300,80],
 'phan-thien':['fan',205,1.3],'bon-loi':['lane',340,90],'han-suong':['fan',190,1.6],'quy-thuy':['at',150,150,270],'am-anh':['tgt',280],'loi-hoa':['at',110,200],
 'thien-loi':['self',420],'bang-phong':['lane',600,96],'hoa-long':['lane',700,100],'son-ha':['pos',260,190]};
const KP_COL={tho:'#e0a84a',loi:'#b48cff',hoa:'#ff7a3a',bang:'#8fe0ff',thuy:'#5ab0ff',am:'#b06aff',quang:'#ffe9a0',kim:'#ffd24a',moc:'#7fe07a'};
let KAIM=null;
const kpCancelEl=document.createElement('div');kpCancelEl.id='kpCancel';kpCancelEl.textContent='✕ Kéo lên đây để huỷ chiêu';kpCancelEl.hidden=true;document.body.appendChild(kpCancelEl);
function kpPress(i,b,e){const id=P.kp.eq[i];if(!id)return;const d=ITEMS[id].def;
 const p={i,k:d.k,id:e.pointerId,x:e.clientX,y:e.clientY,on:0,dx:0,dy:0,len:0,b};KAIM=p;
 p.tm=setTimeout(()=>{if(KAIM===p&&kpCanAim(d)){p.on=1;b.classList.add('aim');kpCancelEl.hidden=false}},200);
 const off=()=>{clearTimeout(p.tm);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',cc);b.classList.remove('aim','cancel');kpCancelEl.hidden=true;kpCancelEl.classList.remove('on')};
 const mv=ev=>{if(ev.pointerId!==p.id)return;p.dx=ev.clientX-p.x;p.dy=ev.clientY-p.y;p.len=Math.hypot(p.dx,p.dy);if(p.len>22&&!p.on&&kpCanAim(d)){p.on=1;b.classList.add('aim');kpCancelEl.hidden=false}
  p.cancel=p.on&&ev.clientY<innerHeight*.28;b.classList.toggle('cancel',!!p.cancel);kpCancelEl.classList.toggle('on',!!p.cancel)};
 const up=ev=>{if(ev.pointerId!==p.id)return;off();if(KAIM!==p)return;KAIM=null;
  if(p.cancel){toast('Huỷ chiêu');return}
  if(p.on&&p.len>22){kpAimCalc(p);kpCast(i,p)}else kpCast(i)};
 const cc=ev=>{if(ev.pointerId!==p.id)return;off();if(KAIM===p)KAIM=null};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',cc)}
const kpCanAim=d=>started&&!paused&&wType()===d.wt&&(!((KCD[d.k]||0)>0)||!!HTS&&HTS.k===d.k)&&!P.ks;   // Trung Phẩm đang bật: vẫn kéo ngắm được cho từng thức
// tính hướng/điểm đang ngắm (thế giới): kéo thì theo tay, chưa kéo thì như tự nhắm
function kpAimCalc(p){const S=KP_AIM[p.k]||['fan',150,1];
 if(p.len>22){p.a=Math.atan2(p.dy,p.dx);p.tg=null;
  if(S[0]==='tgt'){let best=null,bs=1e9;if(FIGHT())for(const b of BOARS){if(b.st==='dead')continue;const dd=Math.hypot(b.x-P.x,b.y-P.y);if(dd>S[1]*1.2)continue;let df=Math.atan2(b.y-P.y,b.x-P.x)-p.a;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;df=Math.abs(df);if(df>.6)continue;if(df*300+dd*.3<bs){bs=df*300+dd*.3;best=b}}p.tg=best;if(best)p.a=Math.atan2(best.y-P.y,best.x-P.x)}
  p.dist=S[0]==='pos'?Math.max(60,S[1]*Math.min(1,p.len/100)):0}
 else{const am=kpAim(S[1]);p.a=am.a;p.tg=am.tg;p.dist=S[0]==='pos'?(am.tg?Math.min(S[1],Math.hypot(am.tg.x-P.x,am.tg.y-P.y)):110):0}}
function drawKPAim(){const p=KAIM;if(!p||!p.on||!started)return;kpAimCalc(p);
 const S=KP_AIM[p.k]||['fan',150,1],d=KPD[p.k],col=p.cancel?'#ff5a5a':KP_COL[kEls(d)[0]]||'#ffe08a',a=p.a,c=Math.cos(a),sn=Math.sin(a);
 ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=3;ctx.shadowColor=col;ctx.shadowBlur=8;const pulse=.22+.1*Math.sin(t0*10);
 const ring=(x,y,r)=>{ctx.globalAlpha=pulse;ctx.beginPath();ctx.ellipse(x,y,r,r*.8,0,0,7);ctx.fill();ctx.globalAlpha=.85;ctx.stroke()};
 const arrow=(x,y)=>{ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(x+c*18,y+sn*18);ctx.lineTo(x-sn*12-c*4,y+c*12-sn*4);ctx.lineTo(x+sn*12-c*4,y-c*12-sn*4);ctx.closePath();ctx.fill()};
 switch(S[0]){
  case 'fan':ctx.globalAlpha=pulse;ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.arc(P.x,P.y,S[1],a-S[2],a+S[2]);ctx.closePath();ctx.fill();ctx.globalAlpha=.85;ctx.stroke();arrow(P.x+c*S[1]*.62,P.y+sn*S[1]*.62);break;
  case 'lane':ctx.translate(P.x,P.y);ctx.rotate(a);ctx.globalAlpha=pulse;ctx.fillRect(10,-S[2]/2,S[1],S[2]);ctx.globalAlpha=.85;ctx.strokeRect(10,-S[2]/2,S[1],S[2]);
   ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(S[1]+10,0);ctx.lineTo(S[1]-14,-S[2]/2+4);ctx.lineTo(S[1]-14,S[2]/2-4);ctx.closePath();ctx.fill();break;
  case 'self':ring(P.x,P.y,S[1]);break;
  case 'at':{const x=P.x+c*S[1],y=P.y+sn*S[1];if(S[3]){ctx.save();ctx.translate(P.x,P.y);ctx.rotate(a);ctx.globalAlpha=pulse*.7;ctx.fillRect(10,-35,S[3],70);ctx.restore()}ring(x,y,S[2]);arrow(P.x+c*40,P.y+sn*40);break}
  case 'pos':{const x=P.x+c*p.dist,y=P.y+sn*p.dist;ctx.globalAlpha=.5;ctx.setLineDash([8,8]);ctx.beginPath();ctx.ellipse(P.x,P.y,S[1],S[1]*.8,0,0,7);ctx.stroke();ctx.setLineDash([]);ring(x,y,S[2]);break}
  case 'tgt':{ctx.globalAlpha=.4;ctx.setLineDash([8,8]);ctx.beginPath();ctx.ellipse(P.x,P.y,S[1],S[1]*.8,0,0,7);ctx.stroke();ctx.setLineDash([]);
   if(p.tg){const b=p.tg,rx=b.boss?100:46*(b.sc||1);ctx.globalAlpha=.6;ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.globalAlpha=.95;ctx.beginPath();ctx.ellipse(b.x,b.y-2,rx,rx*.34,0,0,7);ctx.stroke()}
   else{ctx.globalAlpha=.7;ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.lineTo(P.x+c*S[1],P.y+sn*S[1]);ctx.stroke();arrow(P.x+c*S[1],P.y+sn*S[1])}break}
 }
 ctx.restore()}
function kpButtons(){
 KB.forEach((b,i)=>{const id=P.kp.eq[i],d=id&&ITEMS[id].def;b.hidden=!d;if(!d)return;
  b.style.setProperty('--ix',d.ic%16);b.style.setProperty('--iy',Math.floor(d.ic/16));b.dataset.wt=d.an?'an':d.wt;b.title=d.n});
}
kpButtons();
function updateKPBtns(){
 const wt=wType();
 KB.forEach((b,i)=>{const id=P.kp.eq[i];if(!id)return;const d=ITEMS[id].def,cd=KCD[d.k]||0;
  setVar(b,'--cd',(cd/d.cd).toFixed(3));setCls(b,'dis',d.wt!==wt||(cd<=0&&P.mp<d.mp));setCls(b,'wt',d.wt!==wt)});
}
// ===== tung chiêu =====
function kpAim(rg){
 let tg=null;
 if(FIGHT()){
  if(TGT.lock&&TGT.b&&TGT.b.st!=='dead'&&Math.hypot(TGT.b.x-P.x,TGT.b.y-P.y)<rg*1.3)tg=TGT.b;
  else tg=nearBoar(P.x,P.y,rg);
 }
 let a;if(tg)a=Math.atan2(tg.y-P.y,tg.x-P.x);
 else if(joy.x||joy.y||held.right-held.left||held.down-held.up)a=Math.atan2(joy.y+held.down-held.up,joy.x+held.right-held.left);
 else a=DIRANG[P.dir];
 return {a,tg};
}
function kpCast(i,man){
 const id=P.kp.eq[i];if(!id||!started)return;const d=ITEMS[id].def;
 if(paused||P.lock||P.hvS||P.nhG>0||P.ko>0||P.hurt>0||P.ks||P.dash>0||FD.to)return;
 const wt=wType();if(d.wt!==wt){toast(d.n+' cần '+WT_N[d.wt]+(d.wt==='quyen'?' · tháo vũ khí ra':' · trang bị '+WT_N[d.wt]));return}
 if(d.el&&!hasEls(d)){toast(d.n+' cần linh căn '+kElN(d));return}
 if((KCD[d.k]||0)>0){toast(d.n+' đang hồi, chờ '+Math.ceil(KCD[d.k])+' giây');return}
 if(ST.mp<=0){toast('Chưa có Linh Khí để vận công pháp');return}
 const mpc=Math.round(d.mp*rootSave()*(BUFF['nguyen-linh']?.75:1)*(P.loT>0?.85:1));   // Nguyên Linh Đan: công pháp tốn ít Linh Khí hơn
 if(P.mp<mpc){toast('Linh Khí không đủ (cần '+mpc+')');return}
 P.loK=P.loT>0?d.k:'';P.loT=gearSet('loan')>=4?5+d.T:0;   // Thanh Loan 4 món: công pháp nối tiếp trong 5 giây
 P.mp-=mpc;KCD[d.k]=ADM&&ADM.cd?0:d.cd;setMed(0);
 P.atk=0;P.cq=0;P.cwin=0;P.rec=0;P.atkHeld=0;
 const am=man?{a:man.a,tg:man.tg}:kpAim({'phi-thuong':450,'khai-son':400,'pha-phong':260,'loi-quang':300,'bon-loi':330,'quy-thuy':300,'am-anh':280,'thien-loi':420,'bang-phong':600,'hoa-long':700,'son-ha':260,'loi-hoa':240}[d.k]||KPX[d.k]&&KPX[d.k].rg||220);
 P.dir=kpDir(d.k,am.a);P.ks={k:d.k,t:0,T:d.T,a:am.a,tg:am.tg,ev:0,hit:new Set(),sx:P.x,sy:P.y,pd:man&&man.dist||0,man:!!man};
 if(!d.ult)floats.push({x:P.x,y:P.y-160,t:1,s:d.n,c:'#ffe08a'});SFX.play('perfect');
 if(d.ult){banner.s='✦ '+d.n+' ✦';banner.t=1.8;KULT=.9;shake(3,.25)}   // tuyệt kỹ: tên chiêu lớn, màn hình tối lại thoáng chốc
}
// sát thương công pháp: Tấn Công × hệ số, trừ Phòng Thủ (vẫn tính luyện Tấn Công và hiệu ứng thuộc tính đang bật)
// Hệ số cân bằng Hoàng Giai (v9.99): số trong kHit của từng chiêu × hệ số này = đúng % ghi trong mô tả. Tổng một lần tung ở Nhập Môn: Hạ ~260%, Trung ~305%, Thượng ~445% Tấn Công.
const KP_CAN={'thiet-quyen':.926,'khai-son':1.182,'manh-ho':1.333,'co-so-kiem':.833,'pha-phong':1.3,'luu-van':1.227,'thiet-thuong':.833,'hoanh-tao':1.472,'phi-thuong':.964,'hau-tho':1.45,'loi-quang':1.611,'phan-thien':1.364,'bon-loi':1.208,'han-suong':1.37,'quy-thuy':1.179,'am-anh':.817,'loi-hoa':.78,'thien-loi':1.15,'bang-phong':1.143,'hoa-long':1.05,'son-ha':.944,'quang-minh':1.275,'than-hi':1.444,'luu-quang':1.368,'dai-nhat':1.425,'van-quang':1.375,'quan-nhat':1.524,'pho-chieu':1.62,'thien-quang':1.06,'cuu-nhat':.88,'kim-cuong':1.275,'due-kim':1.256,'pha-giap':1.368,'kim-chung':1.333,'kim-luan':1.571,'kim-toa':1.5,'thien-cuong':.854,'van-kiem':.824,'bao-vu':.989,'thanh-moc':1.184,'phi-diep':1.444,'dang-tien':1.529,'kho-moc':2.033,'doc-dang':1.694,'ban-can':1.405,'hoa-khai':.878,'phi-hoa':1.06,'phuoc-long':1.038,'doan-thuy':1.444,'trieu-tich':1.576,'tich-thuy':1.239,'thuy-kinh':.615,'thuy-lao':1.632,'thien-ha':.967,'no-hai':.967,'giao-long':.883,'vo-anh':1.333,'thuc-cot':1.5,'u-minh':1.27,'da-hanh':1.318,'phe-huyet':1.295,'toa-hon':1.605,'nguyet-thuc':.968,'van-quy':.981,'ngung-suong':1.3,'han-tuc':1.368,'bang-truy':1.541,'tuyet-anh':1.362,'bang-nguyen':1.619,'bang-phuong':.872,'han-uyen':.968,'liet-tho':1.27,'ban-thach':1.119,'phi-nham':1.514,'trong-nhac':1.545,'sa-bao':1.533,'thach-kiem':.872,'huyen-vu':.83,'xich-viem':1.195,'liet-diem':1.167,'hoa-vu':1.38,'phan-tam':1.556,'hoa-hoan':1.422,'cuu-duong':.981,'kinh-trap':1.394,'chuong-tam':1.183,'tinh-dien':1.172,'loi-bo':1.077,'loi-thu':.872};let KBS=0;   // KBS: hệ số của chiêu đã rời tay (chưởng, rồng, thương ném…), 0 = lấy theo chiêu đang thi triển
const kBoost=()=>KBS||(P.ks&&KP_CAN[P.ks.k]||1)*(P.ks&&P.loK===P.ks.k?1.2:1);
function kHit(b,mul,o={}){
 if(!b||b.st==='dead')return;mul*=o.bst||kBoost();const pb=B;B=b;if(o.el)mul*=elPow(o.elk||(P.ks&&KPD[P.ks.k]&&kEls(KPD[P.ks.k])[0]));   // công pháp thuộc tính: nhân theo % cảm ứng thuộc tính đó
 const crit=Math.random()*100<ST.crT;let dm=ST.atkT*mul*curKM()*tpDmgMul()*(crit?ST.cd/100:1);dm=Math.max(1,Math.round(dm*defMul(ST.atkT,voidDef(b.def||0)*(1-(o.pier||0)))));
 kpImpact(b,o);hitBoar(dm,{raw:1,kb:o.kb||18,stun:o.stun&&!b.boss?o.stun*(o.el?Math.sqrt(elSup(b)):1):0,crit,heavy:o.heavy});if(o.after&&b.st!=='dead')o.after(b,dm);B=pb;
}
const inCone=(b,x,y,a,r,half)=>{const dx=b.x-x,dy=b.y-y,dd=Math.hypot(dx,dy);if(dd>r+boarR(b))return false;let df=Math.atan2(dy,dx)-a;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;return Math.abs(df)<half||dd<boarR(b)+20};
const inLane=(b,x,y,ux,uy,len,w)=>{const rx=b.x-x,ry=b.y-y,al=rx*ux+ry*uy,sd=Math.abs(rx*uy-ry*ux);return al>-20&&al<len+boarR(b)&&sd<w/2+boarR(b)};
function each(f){if(FIGHT())for(const b of BOARS)if(b.st!=='dead')f(b)}
let KMUL=0;   // hệ số cảnh giới lĩnh ngộ của chiêu đang gây sát thương (0 = lấy theo chiêu đang thi triển)
const curKM=()=>KMUL||(P.ks&&typeof kpDmgMul==='function'?kpDmgMul(P.ks.k):1);
function dumHit(x,y,r,mul){if(scene==='home'&&Math.hypot(DUM.x-x,(DUM.y-y)*1.4)<r+30){DUM.wb=.45;floats.push({x:DUM.x,y:DUM.y-DUM.h-10,t:.8,s:'-'+Math.round(ST.atkT*mul*curKM()*kBoost())});SFX.play('hit')}}
const fxK=(sh,row,f0,f1,x,y,s,dur,rot,o={})=>KPR.push(Object.assign({k:'fx',sh,row,f0,f1,x,y,s,dur,rot,t:0},o));
function kpEvent(K,d){   // thời điểm ra đòn của từng chiêu
 const a=K.a,ux=Math.cos(a),uy=Math.sin(a),cx=P.x,cy=P.y;
 if(KPX[K.k]){KPX[K.k].fn(K,ux,uy,a);return}
 switch(K.k){
  case 'thiet-quyen':{const px=cx+ux*60,py=cy+uy*60;each(b=>{if(inCone(b,cx,cy,a,95,.9))kHit(b,.9,{kb:14})});dumHit(px,py,60,.9);
   fxK('quyen',0,0,3,px+ux*20,py-55,120,.3,a);dust(px,py,2,ux*60,0,30);break}
  case 'khai-son':KPR.push({k:'palm',x:cx+ux*40,y:cy+uy*40,ux,uy,a,d:0,hit:new Set(),t:0});shake(2,.15);break;
  case 'manh-ho':{const px=cx+ux*50,py=cy+uy*50;each(b=>{if(inCone(b,cx,cy,a,110,1))kHit(b,1.8,{kb:40,stun:.8,heavy:1})});dumHit(px,py,70,1.8);
   fxK('quyen',2,2,3,px+ux*20,py-55,170,.4,a);shake(3,.18);break}
  case 'co-so-kiem':{const px=cx+ux*55,py=cy+uy*55;each(b=>{if(inCone(b,cx,cy,a,115,1.15))kHit(b,1,{kb:14})});dumHit(px,py,70,1);
   fxK('kiem',0,K.ev===2?2:K.ev,K.ev===2?3:K.ev,px,py-55,K.ev===2?170:140,.28,a,{flip:K.ev===1});break}
  case 'pha-phong':break;   // sát thương tính trong lúc lướt
  case 'luu-van':{each(b=>{if(Math.hypot(b.x-cx,(b.y-cy)*1.25)<150+boarR(b))kHit(b,1.1,{kb:30})});dumHit(cx,cy,150,1.1);
   if(K.ev===0)fxK('kiem',2,0,3,cx,cy-40,320,.75,0);break}
  case 'thiet-thuong':{const px=cx+ux*80,py=cy+uy*80;each(b=>{if(inLane(b,cx,cy,ux,uy,165,56))kHit(b,1,{kb:16})});dumHit(px,py,60,1);
   fxK('thuong',0,0,3,cx+ux*95,cy+uy*95-55,190,.28,a);break}
  case 'hoanh-tao':{each(b=>{if(inCone(b,cx,cy,a,175,1.6))kHit(b,1.8,{kb:120,heavy:1})});dumHit(cx+ux*60,cy+uy*60,110,1.8);
   fxK('thuong',1,0,3,cx+ux*60,cy+uy*60-50,300,.45,a);shake(3,.2);break}
  case 'hau-tho':{const px=cx+ux*30,py=cy+uy*20;each(b=>{if(Math.hypot(b.x-px,(b.y-py)*1.3)<175+boarR(b))kHit(b,2,{el:1,kb:70,stun:1,heavy:1})});dumHit(px,py,175,2);
   fxK('tp1',0,0,3,px,py-6,380,.65,0,{flat:1});shake(6,.3);dust(px,py,14,0,0,120,1.4);SFX.play('hitH');break}
  case 'phan-thien':{const px=cx+ux*70,py=cy+uy*70;each(b=>{if(inCone(b,cx,cy,a,195,1.3))kHit(b,2.2,{el:1,kb:40,heavy:1,after:(b,dm)=>{b.burn={t:3,dps:Math.max(1,dm*.12),tk:0}}})});dumHit(px,py,110,2.2);
   fxK('tp1',2,0,3,cx+ux*70,cy+uy*70-50,300,.5,a);E2.push({k:'patch',x:cx+ux*110,y:cy+uy*110,t:0,tk:0});shake(3,.2);break}
  case 'han-suong':{each(b=>{if(inCone(b,cx,cy,a,180,1.6))kHit(b,2.3,{el:1,kb:60,after:b=>{b.slow=2.5;b.slowK=.45;if(!b.boss&&b.hp<b.max*.4&&!(b.ccImm>0)){const t=1.5*Math.sqrt(elSup(b));b.frz=t;b.frz0=t;b.stun=Math.max(b.stun||0,t);b.ccImm=t+3;floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-30,t:1,s:'Đóng Băng!',c:'#bfeeff'})}}})});
   dumHit(cx+ux*60,cy+uy*60,110,2.3);fxK('tp2',1,0,3,cx+ux*60,cy+uy*60-50,320,.5,a);break}
  case 'quy-thuy':if(K.ev===0){K.vx=cx+ux*150;K.vy=cy+uy*150;KPR.push({k:'vortex',x:K.vx,y:K.vy,t:0,tk:0});SFX.play('perfect')}
   else{const len=Math.hypot(K.vx-cx,K.vy-cy)+120,vx=(K.vx-cx)/(len-120||1),vy=(K.vy-cy)/(len-120||1);each(b=>{if(inLane(b,cx,cy,vx,vy,len,70))kHit(b,1.9,{el:1,kb:50,heavy:1})});dumHit(K.vx,K.vy,90,1.9);
    fxK('thuong',0,0,3,cx+vx*110,cy+vy*110-55,230,.3,Math.atan2(vy,vx));shake(3,.15)}break;
  case 'am-anh':{const tg=K.tg&&K.tg.st!=='dead'?K.tg:nearBoar(cx,cy,140);
   if(K.ev===0){K.cl=[0,1,2].map(i=>({a:a+2.1+i*1.4}));const ox=tg?tg.x:cx+ux*60,oy=tg?tg.y:cy+uy*60;for(const c of K.cl){c.x=ox+Math.cos(c.a)*75;c.y=oy+Math.sin(c.a)*55;fxK('tp3',0,0,3,c.x,c.y-50,200,.5,0)}KPR.push({k:'clones',K,t:0})}
   if(tg)kHit(tg,.5,{el:1,kb:4,stun:.25});else dumHit(cx+ux*60,cy+uy*60,80,.5);
   if(K.ev===11&&K.cl)for(const c of K.cl)fxK('tp3',0,1,3,c.x,c.y-50,220,.45,0);break}
  case 'loi-hoa':{const px=cx+ux*90,py=cy+uy*70;each(b=>{if(Math.hypot(b.x-px,(b.y-py)*1.25)<200+boarR(b))kHit(b,5,{el:1,kb:110,stun:.8,heavy:1,after:(b,dm)=>{b.burn={t:4,dps:Math.max(1,dm*.08),tk:0}}})});dumHit(px,py,200,5);
   fxK('tp3',1,0,3,px,py-30,480,.7,0);shake(9,.45);hitStop(.08);SFX.play('hitH');break}
  case 'thien-loi':if(K.ev===0){fxK('tp4',2,0,3,cx,cy-150,330,.9,0);shake(3,.2)}
   else{const L=[];each(b=>{if(Math.hypot(b.x-cx,b.y-cy)<420)L.push(b)});L.sort((p,q)=>Math.hypot(p.x-cx,p.y-cy)-Math.hypot(q.x-cx,q.y-cy));
    const b=L.length&&K.ev<=2*L.length?L[(K.ev-1)%Math.min(5,L.length)]:null;   // một địch tối đa 2 tia
    if(b){fxPlay('loi',2,b.x,b.y-150,340,.55);kHit(b,2,{el:1,kb:20,stun:.8,heavy:1})}else{const r=Math.random()*6.28;fxPlay('loi',2,cx+Math.cos(r)*160,cy+Math.sin(r)*100-150,320,.55);dumHit(cx,cy,300,2)}shake(4,.18)}break;
  case 'bang-phong':{each(b=>{if(inLane(b,cx,cy,ux,uy,600,96))kHit(b,3.5,{el:1,kb:20,heavy:1,after:b=>{b.slow=4;b.slowK=.4;if(!b.boss){const t=2*Math.sqrt(elSup(b));b.frz=t;b.frz0=t;b.stun=Math.max(b.stun||0,t);b.ccImm=t+3}}})});
   for(let i=0;i<3;i++)fxK('tp4',0,0,3,cx+ux*(110+i*190),cy+uy*(110+i*190)-30,260,.9,a,{t:-i*.06});dumHit(cx+ux*200,cy+uy*200,200,3.5);shake(4,.25);break}
  case 'hoa-long':KPR.push({k:'dragon',x:cx+ux*50,y:cy+uy*50,ux,uy,a,d:0,hit:new Set(),t:0,pt:0});shake(4,.2);break;
  case 'son-ha':{const tg=K.tg&&K.tg.st!=='dead'?K.tg:null,px=K.pd?cx+ux*K.pd:tg?tg.x:cx+ux*110,py=K.pd?cy+uy*K.pd:tg?tg.y:cy+uy*90,R=190,inn=[];
   each(b=>{if(Math.hypot(b.x-px,(b.y-py)*1.3)<R+boarR(b))inn.push(b)});KPR.push({k:'prison',x:px,y:py,R,inn,t:0,w:0});dumHit(px,py,R,1.5);shake(7,.35);dust(px,py,16,0,0,140,1.5);SFX.play('hitH');break}
  case 'phi-thuong':KPR.push({k:'spear',x:cx+ux*30,y:cy+uy*30,ux,uy,a,d:0,back:0,hit:new Set(),t:0});break;
 }
}
// lịch ra đòn [thời điểm] của mỗi chiêu
const KP_REACH={'am-anh':55,'loi-hoa':80,'son-ha':120,'thiet-quyen':60,'co-so-kiem':70,'luu-van':80,'thiet-thuong':120,'hoanh-tao':110,'hau-tho':70,'phan-thien':110,'han-suong':110,'quy-thuy':140};
const KP_EV={'thiet-quyen':[.14,.36,.58],'khai-son':[.3],'manh-ho':[.4],'co-so-kiem':[.16,.4,.62],'pha-phong':[],'luu-van':[.25,.55],'thiet-thuong':[.16,.4,.62],'hoanh-tao':[.32],'phi-thuong':[.3],'hau-tho':[.45],'loi-quang':[],'phan-thien':[.3],'bon-loi':[],'han-suong':[.32],'quy-thuy':[.25,.78],'am-anh':[.15,.25,.35,.45,.55,.65,.75,.85,.95,1.05,1.15,1.25],'loi-hoa':[.55],'thien-loi':[.35,.6,.75,.9,1.05,1.2],'bang-phong':[.3],'hoa-long':[.3],'son-ha':[.4]};
function updateKP(dt){
 for(const k in KCD)if(KCD[k]>0)KCD[k]=Math.max(0,KCD[k]-dt*(BUFF['van-phap']?1.45:BUFF['thong-mach']?1.3:1));   // Thông Mạch Đan: hồi chiêu nhanh 30%
 if(KULT>0)KULT=Math.max(0,KULT-dt);
 const K=P.ks;
 if(K){
  if(P.ko>0||(P.hurt>0&&!KPD[K.k].ult)){P.ks=null}
  else{
   K.t+=dt;const d=KPD[K.k],ev=KP_EV[K.k];
   // theo dõi mục tiêu trong lúc vận chiêu (trừ lúc đang lướt)
   if(K.tg&&K.tg.st!=='dead'&&K.k!=='pha-phong'&&K.k!=='manh-ho'&&K.k!=='loi-quang'&&K.k!=='bon-loi'){K.a=Math.atan2(K.tg.y-P.y,K.tg.x-P.x);P.dir=kpDir(K.k,K.a)}
   // áp sát mục tiêu đầu chiêu (tối đa 130) để đòn cận chiến không chém vào khoảng không
   const RE=KP_REACH[K.k];if(RE&&K.tg&&K.tg.st!=='dead'&&K.t<.16&&(K.mv||0)<130){const dx=K.tg.x-P.x,dy=K.tg.y-P.y,dd=Math.hypot(dx,dy);
    if(dd>RE){const m=Math.min(dd-RE,800*dt,130-(K.mv||0)),ox=P.x,oy=P.y;P.x+=dx/dd*m;P.y+=dy/dd*m;resolve(P,ox,oy,0);K.mv=(K.mv||0)+m}}
   while(K.ev<ev.length&&K.t>=ev[K.ev]){kpEvent(K,d);K.ev++}
   const ux=Math.cos(K.a),uy=Math.sin(K.a);
   if(KPX[K.k]&&KPX[K.k].tick)KPX[K.k].tick(K,dt,ux,uy);
   if(K.k==='manh-ho'&&K.t>.08&&K.t<.36&&!(K.tg&&K.tg.st!=='dead'&&Math.hypot(K.tg.x-P.x,K.tg.y-P.y)<55+boarR(K.tg))&&(K.mv||0)<230){const m=230/.28*dt;K.mv=(K.mv||0)+m;const ox=P.x,oy=P.y;P.x+=ux*m;P.y+=uy*m;resolve(P,ox,oy,0);
    if(Math.random()<dt*30)dust(P.x,P.y-2,1,-ux*60,0,25);if(!K.fx){K.fx=1;fxK('quyen',2,0,1,0,0,150,.3,K.a,{follow:1})}}
   if(K.k==='pha-phong'&&K.t>.14&&K.t<.36){const m=210/.22*dt,ox=P.x,oy=P.y;P.x+=ux*m;P.y+=uy*m;resolve(P,ox,oy,0);
    each(b=>{if(!K.hit.has(b)&&Math.hypot(b.x-P.x,(b.y-P.y)*1.25)<60+boarR(b)){K.hit.add(b);kHit(b,2,{kb:40,heavy:1})}});
    if(!K.fx){K.fx=1;dumHit(P.x+ux*120,P.y+uy*120,120,2);fxK('kiem',1,0,3,0,0,240,.36,K.a,{follow:1,off:70})}}
   if(K.k==='loi-quang'&&K.t>.14&&K.t<.34){const m=280/.2*dt,ox=P.x,oy=P.y;P.x+=ux*m;P.y+=uy*m;resolve(P,ox,oy,0);
    each(b=>{if(!K.hit.has(b)&&K.hit.size<3&&Math.hypot(b.x-P.x,(b.y-P.y)*1.25)<60+boarR(b)){K.hit.add(b);kHit(b,1.8,{el:1,kb:30,stun:.7,heavy:1});fxPlay('loi',2,b.x,b.y-150,300,.5);shake(3,.15)}});
    if(Math.random()<dt*40)spark(P.x,P.y-50,'#d8c0ff',2,60,.4,20);if(!K.fx){K.fx=1;dumHit(P.x+ux*140,P.y+uy*140,140,1.8);fxK('tp1',1,0,3,0,0,300,.42,K.a,{follow:1,off:90})}}
   if(K.k==='bon-loi'&&K.t>.12&&K.t<.47){const m=320/.35*dt,ox=P.x,oy=P.y;P.x+=ux*m;P.y+=uy*m;resolve(P,ox,oy,0);
    each(b=>{if(!K.hit.has(b)&&Math.hypot(b.x-P.x,(b.y-P.y)*1.25)<70+boarR(b)){K.hit.add(b);kHit(b,2.4,{el:1,kb:60,stun:.8,heavy:1})}});
    if(Math.random()<dt*30)spark(P.x,P.y-40,'#c8b8ff',2,70,.4,20);if(!K.fx){K.fx=1;dumHit(P.x+ux*160,P.y+uy*160,160,2.4);fxK('tp2',0,0,3,0,0,300,.5,K.a,{follow:1,off:80})}}
   if(K.t>=K.T)P.ks=null;
  }
 }
 for(let i=KPR.length-1;i>=0;i--){const e=KPR[i];e.t+=dt;KMUL=e.km||1;KBS=e.kbs||0;if(stepKP(e,dt)===false)KPR.splice(i,1)}KMUL=KBS=0;   // chưởng, rồng, thương ném, ngục đá… giữ hệ số lúc tung chiêu
}
function stepKP(e,dt){
 if(e.step)return e.step(e,dt);
 switch(e.k){
  case 'fx':return e.t<e.dur;
  case 'palm':{const v=720*dt;e.x+=e.ux*v;e.y+=e.uy*v;e.d+=v;
   each(b=>{if(!e.hit.has(b)&&Math.hypot(b.x-e.x,(b.y-e.y)*1.3)<55+boarR(b)){e.hit.add(b);kHit(b,2.2,{kb:110,heavy:1})}});
   if(scene==='home'&&!e.dm&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<60){e.dm=1;dumHit(e.x,e.y,60,2.2)}
   if(e.d>=400){fxK('quyen',1,3,3,e.x,e.y-50,170,.35,e.a);return false}return true}
  case 'dragon':{const v=950*dt;e.x+=e.ux*v;e.y+=e.uy*v;e.d+=v;e.pt+=v;
   if(e.pt>=170){e.pt=0;if(FIGHT())E2.push({k:'patch',x:e.x,y:e.y,t:0,tk:0})}
   each(b=>{if(!e.hit.has(b)&&inLane(b,e.x-e.ux*60,e.y-e.uy*60,e.ux,e.uy,120,110)){e.hit.add(b);kHit(b,4,{el:1,elk:'hoa',kb:70,heavy:1,after:(b,dm)=>{b.burn={t:4,dps:Math.max(1,dm*.06),tk:0}}})}});
   if(scene==='home'&&!e.dm&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<80){e.dm=1;dumHit(e.x,e.y,80,4)}
   return e.d<700}
  case 'prison':{e.w+=dt;   // ngục đá: giữ quái trong vòng, 3 đợt gai đá
   for(const b of e.inn){if(b.st==='dead'||b.boss)continue;const dx=b.x-e.x,dy=(b.y-e.y)*1.3,d=Math.hypot(dx,dy),lim=e.R-35;if(d>lim){b.x=e.x+dx/d*lim;b.y=e.y+dy/d*lim/1.3;b.kb=0}}
   for(const at of [.35,1.65,2.95])if(e.w>=at&&e.w-dt<at){for(const b of e.inn)if(b.st!=='dead'){fxK('tho2',0,0,3,b.x,b.y-55,190,.7,0);kHit(b,1.5,{el:1,elk:'tho',kb:6,stun:.5})}shake(3,.15)}
   return e.t<4.3}
  case 'clones':return P.ks===e.K&&e.t<1.5;
  case 'vortex':{const k=e.t;if(k<.6){e.tk+=dt;each(b=>{const dx=e.x-b.x,dy=e.y-b.y,d=Math.hypot(dx,dy*1.2);if(d<230+boarR(b)&&d>20&&!b.boss){const m=Math.min(d-20,260*dt),ox=b.x,oy=b.y;b.x+=dx/d*m;b.y+=dy/d*m;resolve(b,ox,oy,1)}});
    if(e.tk>=.2){e.tk-=.2;each(b=>{if(Math.hypot(b.x-e.x,(b.y-e.y)*1.2)<120+boarR(b))kHit(b,.3,{el:1,elk:'thuy',kb:2})})}}return k<.85}
  case 'spear':{const v=900*dt;
   if(!e.back){e.x+=e.ux*v;e.y+=e.uy*v;e.d+=v;if(e.d>=450){e.back=1;e.hit=new Set()}}
   else{const dx=P.x-e.x,dy=P.y-40-e.y,n=Math.hypot(dx,dy)||1;e.a=Math.atan2(dy,dx);e.x+=dx/n*v;e.y+=dy/n*v;if(n<40)return false}
   each(b=>{if(!e.hit.has(b)&&Math.hypot(b.x-e.x,(b.y-e.y)*1.3)<40+boarR(b)){e.hit.add(b);kHit(b,1.4,{kb:30})}});
   if(scene==='home'&&Math.hypot(DUM.x-e.x,DUM.y-e.y)<50&&!e['dm'+e.back]){e['dm'+e.back]=1;dumHit(e.x,e.y,50,1.4)}
   return e.t<3}
 }
}
function kfx(sh,row,f,x,y,s,a,rot,flip){const img=sh==='tho2'?EL2_FX.tho:KP_FX[sh];if(!img.complete||a<=0)return;
 ctx.save();ctx.globalAlpha=Math.min(1,a);if(!KP_SOLID[sh])ctx.globalCompositeOperation='lighter';ctx.translate(x,y);   // Kim, Mộc: ảnh có khối, vẽ thường
 // ảnh hướng sang phải: xoay theo góc; hướng sang trái thì lật dọc để hiệu ứng không bị lộn ngược
 ctx.rotate(rot);if(Math.cos(rot)<0)ctx.scale(1,-1);if(flip)ctx.scale(1,-1);
 ctx.drawImage(img,f*256,row*256,256,256,-s/2,-s/2,s,s);
 if(KP_SOLID[sh]>0&&gfxFx()){const S=s*1.05;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a)*KP_SOLID[sh];ctx.drawImage(img,f*256,row*256,256,256,-S/2,-S/2,S,S)}   // lớp phát sáng
 ctx.restore()}
function drawKP(){
 drawKUltW();
 for(const e of KPR){
  if(e.draw){e.draw(e);continue}
  if(e.k==='fx'){if(e.t<0)continue;const k=e.t/e.dur,f=Math.min(e.f1,e.f0+Math.floor(k*(e.f1-e.f0+1)));let x=e.x,y=e.y;
   if(e.follow){x=P.x+Math.cos(e.rot)*(e.off||40);y=P.y-55+Math.sin(e.rot)*(e.off||40)}
   kfx(e.sh,e.row,f,x,y,e.s,(1-Math.max(0,k-.6)/.4)*(e.al||1),e.rot,e.flip)}
  else if(e.k==='dragon'){kfx('tp3',2,Math.floor(e.t*10)%4,e.x,e.y-55,300,1-Math.max(0,e.d-600)/100,e.a)}
  else if(e.k==='prison'){}   // vẽ ở lớp mặt đất (drawKPGround)
  else if(e.k==='prison_'){const k=e.t,f=k<.2?0:k<.4?1:k<3.9?2:3,al=k>3.9?Math.max(0,1-(k-3.9)/.4):1;if(KP_RING.complete){ctx.save();ctx.globalAlpha=al;const S=e.R*2.6;ctx.drawImage(KP_RING,f*256,0,256,256,e.x-S/2,e.y-S*.5,S,S);ctx.restore()}}
  else if(e.k==='clones'){const K=e.K;if(K.cl)for(const c of K.cl)drawClone(c,K)}
  else if(e.k==='vortex'){const f=e.t<.55?Math.min(2,Math.floor(e.t*6)):3;kfx('tp2',2,f,e.x,e.y-10,300+f*20,1-Math.max(0,e.t-.7)/.15,0)}
  else if(e.k==='palm'){const f=Math.min(2,Math.floor(e.t*8));kfx('quyen',1,f,e.x,e.y-50,130+f*20,1,e.a)}
  else if(e.k==='spear'){kfx('thuong',2,Math.floor(e.t*12)%4,e.x,e.y-(e.back?0:50),190,1,e.a)}
 }
}
// động tác nhân vật khi vận công pháp: trả về [ảnh, rộng ô, cao ô, khung] hoặc null
const KP_P8={'co-so-kiem':1,'thiet-thuong':1,'bang-phong':1,'hoa-long':1,'phan-thien':1,'bon-loi':1};
const kpDir=(k,a)=>KP_P8[k]?D8[(Math.round(a/(Math.PI/4))+8)%8]:angDir(a);
// p8: chiêu dùng lại khung đánh thường (đủ 8 hướng) → {p8:[đòn 0–2, nhịp 0–3]}
function kpSprite(){
 const K=P.ks;if(!K)return null;const t=K.t,T=K.T;
 const N=(cs,f)=>({p8:[cs,f]}),rep=(n,dur)=>{const u=(t%dur)/dur*n,c=Math.floor(u);return N(c%3,Math.min(3,Math.floor((u-c)*4)))};
 const S=(k,f)=>[KP_IMG[k],KP_DIM[k][0],KP_DIM[k][1],f];
 switch(K.k){
  case 'thiet-quyen':return [fistImg,ACW,CH,Math.floor((t%.66)/.11)%6];
  case 'khai-son':return S('khaison',t<.12?0:t<.26?1:t<.6?2:3);
  case 'manh-ho':return S('manhho',t<.08?0:t<.36?1:t<.56?2:3);
  case 'co-so-kiem':return rep(3,.7);
  case 'pha-phong':return S('phaphong',t<.14?0:t<.22?1:t<.4?2:3);
  case 'luu-van':return S('luuvan',Math.floor(t/T*8)%4);
  case 'thiet-thuong':return rep(3,.7);
  case 'hoanh-tao':return S('hoanhtao',t<.16?0:t<.3?1:t<.5?2:3);
  case 'phi-thuong':return S('phithuong',t<.14?0:t<.26?1:t<.5?2:3);
  case 'am-anh':return [fistImg,ACW,CH,Math.floor(t*16)%6];
  case 'loi-hoa':return S('khaison',t<.2?0:t<.5?1:t<.85?2:3);
  case 'thien-loi':return S('giokiem',t<.12?0:t<.26?1:t<1.2?2+(Math.floor(t*6)%2):3);
  case 'bang-phong':return N(0,t<.12?0:t<.26?1:t<.5?2:3);
  case 'hoa-long':return N(2,t<.14?0:t<.28?1:t<.6?2:3);
  case 'son-ha':return S('camthuong',t<.18?0:t<.34?1:t<.8?2:3);
  case 'hau-tho':return S('hauthu',t<.15?0:t<.4?1:t<.72?2:3);
  case 'loi-quang':return S('phaphong',t<.14?0:t<.22?1:t<.42?2:3);
  case 'phan-thien':return N(1,t<.12?0:t<.26?1:t<.48?2:3);
  case 'bon-loi':return N(2,t<.12?0:t<.5?2:3);
  case 'han-suong':return S('hoanhtao',t<.16?0:t<.3?1:t<.5?2:3);
  case 'quy-thuy':return t<.6?S('hoanhtao',Math.floor(t*10)%4):N(2,t<.72?1:t<.9?2:3);
 }
 if(KPX[K.k])return KPX[K.k].sp(t,T,S,N,rep);
 return null;
}
// ===== chọn công pháp cho ô trang bị (tab Công Pháp) =====
const kpPick=document.createElement('div');kpPick.id='kpPick';kpPick.hidden=true;
kpPick.innerHTML='<div class="tpbox"><div class="ibar"><span class="ibt" id="kpT">📜 Công Pháp</span><button class="ix" id="kpX">✕</button></div><div class="tplist" id="kpList"></div></div>';
document.getElementById('cp').appendChild(kpPick);
let kpSlot=-1;
function openKPPick(slot,only){
 kpSlot=slot;const L=document.getElementById('kpList'),ids=only?[only]:Object.keys(P.kp.learned);
 document.getElementById('kpT').textContent=slot>=0?'📜 Trang bị vào ô '+(slot+1):'📜 Công Pháp';
 if(!ids.length)L.innerHTML='<div class="tpempty">Chưa lĩnh ngộ công pháp nào.<br>Mua sách ở <b>Lão Thủ Thư</b> hoặc <b>Thương Nhân</b> (Thanh Vân Trấn), rồi bấm Lĩnh Ngộ trong Nhẫn Trữ Vật.</div>';
 else L.innerHTML=ids.map(id=>{const it=ITEMS[id],d=it.def,s=P.kp.eq.indexOf(id),here=slot>=0&&s===slot;
  return '<div class="tpr'+(s>=0?' on':'')+'"><img src="'+it.icon+'" alt=""><div class="tpi"><b>'+it.name+'</b><small>'+(d.an?'✋ Kết ấn':WT_EM[d.wt]+' '+WT_N[d.wt])+' · 💧'+d.mp+' · ⏱'+d.cd+'s</small><small>'+d.eff+'</small>'+
   (s>=0?'<small class="vm ok">Đang ở ô '+(s+1)+'</small>':'')+'</div>'+((here||(slot<0&&s>=0))?'<button class="rm" data-id="'+id+'">Gỡ xuống</button>':'<button data-id="'+id+'">Trang Bị</button>')+'</div>'}).join('');
 kpPick.hidden=false;
}
kpPick.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b)return;const id=b.dataset.id,s=P.kp.eq.indexOf(id);
 if((kpSlot>=0&&s===kpSlot)||(kpSlot<0&&s>=0))kpEquip(id,null);else kpEquip(id,kpSlot);kpPick.hidden=true;renderCong()});
document.getElementById('kpX').addEventListener('click',()=>{kpPick.hidden=true});
kpPick.addEventListener('pointerdown',e=>{if(e.target===kpPick)kpPick.hidden=true});

// phân thân bóng tối: vẽ lại nhân vật (động tác đấm) phủ màu tím sẫm, quay về phía mục tiêu
const CLC=document.createElement('canvas');CLC.width=ACW;CLC.height=CH;const clx=CLC.getContext('2d');
function drawClone(c,K){if(!fistImg.complete)return;const tg=K.tg&&K.tg.st!=='dead'?K.tg:null,dx=(tg?tg.x:P.x)-c.x,dy=(tg?tg.y:P.y)-c.y;
 const dir=Math.abs(dx)>=Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'),row=dir==='down'?0:dir==='up'?1:2,f=(Math.floor(K.t*16)+((c.a*10)|0))%6;
 clx.globalCompositeOperation='source-over';clx.clearRect(0,0,ACW,CH);clx.drawImage(fistImg,f*ACW,row*CH,ACW,CH,0,0,ACW,CH);
 clx.globalCompositeOperation='source-atop';clx.fillStyle='rgba(40,10,70,.78)';clx.fillRect(0,0,ACW,CH);
 const w=ACW*SH/CH;ctx.save();ctx.translate(c.x,c.y);if(dir==='left')ctx.scale(-1,1);ctx.globalAlpha=.82;ctx.drawImage(CLC,-w/2,-SH,w,SH);ctx.restore()}
// tuyệt kỹ: màn tối thoáng chốc (vẽ theo toạ độ màn hình)
// vẽ trước hiệu ứng chiêu: cảnh vật tối đi còn chiêu vẫn sáng rực
function drawKUlt(){}
function drawKUltW(){if(KULT<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(5,5,15,'+(.38*Math.min(1,KULT/.3))+')';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}
function drawKPGround(){drawKPAim();for(const e of KPR)if(e.k==='prison'){const k=e.t,f=k<.2?0:k<.4?1:k<3.9?2:3,al=k>3.9?Math.max(0,1-(k-3.9)/.4):1;
 if(KP_RING.complete){ctx.save();ctx.globalAlpha=al;const S=e.R*2.6;ctx.drawImage(KP_RING,f*256,0,256,256,e.x-S/2,e.y-S*.5,S,S);ctx.restore()}}}
