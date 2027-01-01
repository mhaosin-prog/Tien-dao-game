// CỬA HÀNG: ai bán gì. Hàng theo đợt đổi 4 lần mỗi ngày (0, 6, 12, 18 giờ theo giờ máy), số lượng có hạn. Hàng cố định luôn có.
// Hàng của một đợt tính từ hạt giống (nhân vật + đợt + người bán) nên tắt mở lại không đổi; chỉ lưu số đã mua ở P.cho={k:đợt,b:{người|món:số},h:ngày nhận hạt,tp:đã nhận tâm pháp}.
const CH_KY=6*36e5,chKy=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/CH_KY)},chNgay=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
function chKho(){let o=P.cho;if(!o||typeof o!=='object')o=P.cho={};if(!o.b||typeof o.b!=='object')o.b={};const k=chKy();if(o.k!==k){o.k=k;o.b={}}return o}
const chCon_=()=>{const d=new Date(),m=Math.ceil((CH_KY-((d.getTime()-d.getTimezoneOffset()*6e4)%CH_KY))/6e4);return 'hàng mới sau '+(m>=60?Math.floor(m/60)+' giờ ':'')+(m%60?m%60+' phút':'')};
function chRng(t){let h=2166136261;for(const c of t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h=h+0x6D2B79F5|0;let x=Math.imul(h^h>>>15,1|h);x=x+Math.imul(x^x>>>7,61|x)^x;return ((x^x>>>14)>>>0)/4294967296}}
// phù và trận dùng được ngay, loại thường. Đồ nghề, tàn đồ của hai nghề này để dành cho trấn khác
const CH_PHU=['dinh','hoa','tt','ao','don'],CH_TRAN=['tu','khon','hoi','vu','bang','du'];
let CHB={};   // hàng đã xếp của từng người
function chHang(v){const o=chKho(),key=o.k+'|'+(P.lv>=7?1:0)+(SAVE.made||0)+'|'+(P.root?P.root.el.join():'');if(CHB[v]&&CHB[v].key===key)return CHB[v].G;
 const r=chRng(key+'|'+v),so=(a,b)=>a+Math.floor(r()*(b-a+1)),rut=(A,n)=>{const L=[...A],R=[];while(L.length&&R.length<n)R.push(L.splice(Math.floor(r()*L.length),1)[0]);return R},I=k=>ITEMS[k],G=[],N={};
 const nhom=(t,L)=>{const q=[];for(const [it,n] of L)if(it&&!(it.id in N)){N[it.id]=n;q.push(it)}if(q.length)G.push({t,L:q})},vo=1/0;
 const nhat=PILLS.filter(p=>!p.q2),nhi=PILLS.filter(p=>p.q2),quy=nhi.filter(p=>p.grp==='Trân phẩm'&&p.k!=='co-co'),kp=g=>KPS.filter(i=>!i.def.hg&&i.def.grade===g),hop=A=>{const B=A.filter(i=>hasEls(i.def));return B.length?B:A},tp=i=>I(pqId(i.id,2)),ti=(p)=>r()<p;
 // sách theo đợt: một nửa hợp linh căn người chơi
 const sach=(g,n)=>{const A=kp(g),a=rut(hop(A),Math.ceil(n/2));return a.concat(rut(A.filter(i=>!a.includes(i)),n-a.length)).map(i=>[i,1])};
 if(v==='merchant'){
  const cb=nhat.filter(p=>p.k==='sinh-co'||p.k==='hoi-khi');
  nhom('Đan dược Nhất Phẩm',cb.map(i=>[i,so(6,10)]).concat(rut(nhat.filter(p=>!cb.includes(p)),6).map(i=>[i,so(3,6)]),ti(.25)?rut(nhat,so(1,2)).map(i=>[tp(i),1]):[]));
  if(P.lv>=7)nhom('Đan dược Nhị Phẩm',rut(nhi.filter(p=>p.grp!=='Trân phẩm'),3).map(i=>[i,so(1,2)]).concat(ti(.08)?rut(quy,1).map(i=>[i,1]):[]));   // chưa tới Hậu Kỳ thì chưa bày ra
  nhom('Phù lục',rut(CH_PHU,4).map(k=>[I(phuId(k,0,1,0)),so(2,4)]).concat(rut(CH_PHU,1).map(k=>[I(phuId(k,1,1,0)),so(1,2)])));
  nhom('Trận kỳ',rut(CH_TRAN,3).map(k=>[I(trId(k,0,1)),1]).concat(ti(.4)?rut(CH_TRAN,1).map(k=>[I(trId(k,1,1)),1]):[]));
  nhom('Công pháp',['co-so-kiem','thiet-thuong','thiet-quyen'].map(k=>[I('kp-'+k),1]).concat(sach('Hoàng Giai Hạ Phẩm',4),sach('Hoàng Giai Trung Phẩm',2)));
  nhom('Tàn phương, tàn đồ',rut(DL_DPS,4).map(i=>[i,1]).concat(rut(FG_P,2).map(q=>[I('kdt-lang-'+q),1])));
  nhom('Hàng hiếm',(ti(.12)?sach('Hoàng Giai Thượng Phẩm',1):[]).concat(ti(.15)?[[I('pk-'+rut(Object.keys(PK_LOAI),1)[0]),1]]:[]).concat(ti(.2)&&P.lv>=7?[[I(phuId('ho',0,2,0)),1]]:[]));}
 else if(v==='thuthu'){
  nhom('Tâm pháp Hoàng Giai',TPS.filter(i=>/^Hoàng/.test(i.grade)).map(i=>[i,vo]));
  nhom('Công pháp Hoàng Giai',sach('Hoàng Giai Hạ Phẩm',6).concat(sach('Hoàng Giai Trung Phẩm',3),ti(.2)?sach('Hoàng Giai Thượng Phẩm',1):[]));
  nhom('Công pháp Luyện Thể',LT_SACH.map(i=>[i,vo]));
  if(chMoQT())nhom('Quản Trị · mọi công pháp để thử',KPS.concat(TPS,Object.keys(BDCP).map(k=>I('bd-'+k))).filter(i=>!(i.id in N)).map(i=>[i,vo]))}
 else if(v==='danlao'){
  nhom('Đan lò',DL_LOS.map(i=>[i,vo]));
  nhom('Đan dược Nhất Phẩm',rut(nhat,10).map(i=>[i,so(4,8)]).concat(rut(nhat,3).filter(()=>ti(.6)).map(i=>[tp(i),so(1,2)])));
  nhom('Sách và đan đột phá',DL_BOOKS.map(i=>[i,vo]))}
 else if(v==='duoclao'){
  const H=Object.values(ITEMS).filter(i=>/^duoc-n[12]-\d\d$/.test(i.id)),h1=H.filter(i=>i.grade==='Nhất Phẩm'),h2=H.filter(i=>i.grade==='Nhị Phẩm');
  nhom('Dược liệu',rut(h1,16).map(i=>[i,so(6,14)]).concat(ti(.3)?rut(h2,so(1,2)).map(i=>[i,1]):[]));
  nhom('Hạt giống',rut(DL_SEEDS,12).map(i=>[i,so(3,8)]).concat(ti(.2)?rut(SEEDS.filter(i=>i.grade==='Nhị Phẩm'),1).map(i=>[i,1]):[]));
  nhom('Thuốc ngâm, cao dán',[[I('lt-goi-xanh'),3],[I('lt-goi-do'),2]].concat(ti(.35)?[[I('lt-goi-vang'),1]]:[],[[I('lt-cao'),5]]))}
 else if(v==='smith'){
  nhom('Đồ nghề',['lo-ren','lks-book','bo-sua','bao-xeng','ho-khi-phu'].map(k=>[I(k),vo]));
  nhom('Vật liệu rèn',[[I('quang-sat'),so(10,20)],[I('quang-dong'),so(8,16)],[I('linh-khoang'),so(2,5)]].concat(rut(VAN_E,4).map(k=>[I('dvt-'+k),so(8,16)])));
  nhom('Hàng hiếm',(ti(.35)?[[I('ch-thach'),so(1,2)]]:[]).concat(ti(.25)?[[I(rut(['huyen-thiet','huyen-thiet','huyet-tinh','thanh-phong-ngoc'],1)[0]),so(1,2)]]:[]));
  nhom('Trang bị',rut(FG_P,4).map(q=>[I('tb-lang-'+q+'-0'),1]).concat(ti(.15)?[[I('tb-lang-'+rut(FG_P,1)[0]+'-1'),1]]:[]));
  nhom('Phi kiếm',[0,1,2].map(i=>[I('phi-kiem-'+i),vo]))}
 else if(v==='phusu'){   // Phù Các ở Thiên Cơ Thành
  nhom('Đồ nghề',['phu-an','lps-book','phu-but-1','phu-but-2','phu-but-3'].map(k=>[I(k),vo]));
  nhom('Giấy, mực',[[I('phu-giay'),vo],[I('phu-chusa'),vo],[I('phu-giay-2'),so(12,24)],[I('phu-giay-3'),so(2,5)]]);
  nhom('Tàn phù đồ',rut(PHU_DEF.filter(d=>d.shop),4).map(d=>[I('pdt-'+d.k),so(1,3)]).concat(ti(.12)?[[I('pdt-'+rut(['loi','ho','dt'],1)[0]),1]]:[]));
  nhom('Phù lục',rut(CH_PHU,5).map(k=>[I(phuId(k,0,1,0)),so(3,6)]).concat(rut(CH_PHU,3).map(k=>[I(phuId(k,1,1,1)),so(1,3)]),ti(.35)?rut(CH_PHU,1).map(k=>[I(phuId(k,2,1,2)),1]):[],P.lv>=7&&ti(.3)?[[I(phuId('ho',0,2,0)),1]]:[]))}
 else if(v==='transu'){   // Trận Các
  nhom('Đồ nghề',['tran-ban','lts-book','khac-dao'].map(k=>[I(k),vo]));
  nhom('Vật liệu khắc trận',[[I('tran-thach'),vo]].concat([...new Set(TRF.flatMap(d=>Object.keys(d.mat)))].filter(k=>k!=='tran-thach'&&I(k)&&I(k).cat==='phu').map(k=>[I(k),so(4,10)])));
  nhom('Tàn trận đồ',rut(TRF.filter(d=>d.shop),4).map(d=>[I('tdt-'+d.k),so(1,3)]).concat(ti(.12)?[[I('tdt-'+rut(['sat','kim','loi'],1)[0]),1]]:[]));
  nhom('Trận kỳ',rut(CH_TRAN,4).map(k=>[I(trId(k,0,1)),so(1,2)]).concat(rut(CH_TRAN,2).map(k=>[I(trId(k,1,1)),1]),ti(.25)?rut(CH_TRAN,1).map(k=>[I(trId(k,2,1)),1]):[]))}
 CHB[v]={key,G,N};return G}
const chMoQT=()=>{const b=document.getElementById('admBtn');return !!b&&b.style.display!=='none'};
const chCon=(v,it)=>{chHang(v);const n=CHB[v].N[it.id];return n===undefined?1/0:n===1/0?n:Math.max(0,n-(chKho().b[v+'|'+it.id]|0))};
// Đan Lão bán đan đắt hơn Thương Nhân một phần tư; quặng chưa có giá bán thì lấy ba lần giá thu mua
const CH_DO={'pdt-loi':900,'pdt-ho':900,'pdt-dt':900,'tdt-sat':900,'tdt-kim':900,'tdt-loi':900};   // tàn đồ hiếm chỉ rơi từ yêu thú mạnh, trong thành thỉnh thoảng có
const chGia=(v,it)=>{const g=CH_DO[it.id]||it.price||(it.price===undefined||it.sell>0?(it.sell||1)*3:0);const s=v==='danlao'&&it.pq!==undefined?Math.round(g*1.25):g,m=nmGiam(v);return s>0&&m?Math.max(1,Math.round(s*(1-m))):s};   // thiện cảm cao thì bớt giá (nhan-mach.js)
function chMua(v,it,n){const o=chKho();if(CHB[v]&&CHB[v].N[it.id]<1/0)o.b[v+'|'+it.id]=(o.b[v+'|'+it.id]|0)+n;saveNow()}
// quà: tâm pháp nhập môn (một lần) ở Lão Thủ Thư · hạt giống mỗi ngày ở Dược Lão
const chTp=()=>TPS.filter(i=>i.grade==='Hoàng Giai Hạ Phẩm'&&!(i.id in P.tp.learned)&&!invN(i.id));
function chQua(v){const o=chKho();if(v==='thuthu'&&!o.tp)return chTp().length?{co:1,t:'Tâm pháp nhập môn, chọn một cuốn miễn phí'}:null;
 if(v==='duoclao')return o.h===chNgay()?{co:0,t:'Hôm nay đã nhận hạt giống, mai lại tới'}:{co:1,t:'Hạt giống miễn phí hôm nay'};return null}
function chNhan(v){const o=chKho(),q=chQua(v);if(!q||!q.co)return;if(v==='thuthu'){ndChon();return}let it;{const L=SEEDS.filter(i=>i.grade===(Math.random()<.05?'Nhị Phẩm':'Nhất Phẩm'));it=L[Math.random()*L.length|0];o.h=chNgay()}
 invPut(it.id,1);SFX.play('perfect');toast('Nhận được '+it.name+(it.grade==='Nhị Phẩm'?' · Nhị Phẩm!':''));saveNow()}
