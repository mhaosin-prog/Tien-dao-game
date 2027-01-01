// THIÊN BẢO CÁC: nhà đấu giá ở Thiên Cơ Thành. Mỗi ngày (giờ máy) một phiên 5 món, tranh giá với sáu người trong thành.
// Hàng và túi tiền của mọi người tính từ hạt giống (nhân vật + ngày) nên tắt mở lại không đổi. Lưu P.dg={k:ngày,i:số món đã lên sàn,q:[[mã món,số lượng,giá chốt,người mua]]}.
// Món vừa lên sàn là tính đã qua: thoát giữa chừng thì mất món đó, không được đấu lại. Đối thủ không biết người chơi có bao nhiêu tiền.
const DG_N=5,DG_NHIP=3.1,DG_HG=.03;   // số món, giây giữa hai tiếng gọi, tỉ lệ một ngày có Huyền Giai
// túi: [ít nhất, nhiều nhất] · th: mức thích theo loại hàng (thiếu thì lấy k) · gap: giây suy nghĩ · dam: khả năng giơ tay mỗi nhịp · cho: chỉ vào cuộc khi đã gọi lần hai · nong: bị người chơi vượt giá thì hăng thêm · nhat: bị nâng mạnh thì chùn
const DG_NG=[
 {k:'nu',n:'Lâm Tiểu Dược',c:'Nữ tu hái thuốc',mau:'#7fd8b4',tui:[500,2200],k0:.62,th:{duoc:1.12,giong:1.15,dan:.95,phu:.7},gap:[1.1,2.4],dam:.6,nhat:.84,
  ra:['Tiểu nữ xin thêm một chút.','Cái này… tiểu nữ trả!','Hay là để cho tiểu nữ đi mà.'],bo:['Thôi, hết tiền mua thuốc mất.','Cao quá, tiểu nữ không theo nổi.'],thang:['A, mua được rồi!']},
 {k:'kiem',n:'Cố Hàn',c:'Kiếm tu trẻ',mau:'#9ac4ff',tui:[1600,6500],k0:.55,th:{sach:1.12,khoang:.8,khi:.95},gap:[.8,1.8],dam:.66,nong:1.05,
  ra:['Ta trả.','Thêm.','Không nhường.'],bo:['… Không đáng.','Thôi.'],thang:['Của ta.']},
 {k:'tan',n:'Lão Hồ',c:'Tán tu già',mau:'#d8b27a',tui:[900,4200],k0:.72,th:{duoc:.85,khoang:.9,phu:.95,dan:.85},gap:[1.2,2.2],dam:.8,cho:1,nhat:.9,
  ra:['Khoan, khoan! Còn lão nữa.','Lão góp vui một tiếng.','Gọi chậm thôi, tai lão kém.'],bo:['Thôi, để tiền uống rượu.','Giá này thì lão chịu.'],thang:['Hề hề, rẻ rồi, rẻ rồi.']},
 {k:'cong',n:'Kim Đa Bảo',c:'Công tử nhà giàu',mau:'#f0b04a',tui:[4200,16000],k0:.8,th:{sach:.9,khi:1.05,hiem:1.05,giong:.3,duoc:.55},gap:[.5,1.3],dam:.7,nong:1.11,nhay:.34,
  ra:['Bổn công tử thêm!','Có mấy viên đá mà cũng đắn đo?','Tính vào sổ nhà ta!'],bo:['Hừ, nhường ngươi đấy.','Món này cũng thường thôi.'],thang:['Thấy chưa? Bổn công tử đã muốn là được.']},
 {k:'ba',n:'Hắc Y Bà Bà',c:'Bà lão bí ẩn',mau:'#b8a8c8',tui:[7000,42000],k0:.3,th:{hiem:1.14,sach:.5,khi:.6},gap:[1.4,2.6],dam:.72,
  ra:['Già này muốn nó.','Thêm.','Khà khà…'],bo:['Chưa phải lúc.','Để lại cho ngươi vậy.'],thang:['Cuối cùng cũng về tay già.']},
 {k:'han',n:'Thiết Sơn',c:'Đại hán luyện thể',mau:'#e08a6a',tui:[1200,5200],k0:.58,th:{khoang:1.12,dan:.9,khi:1,duoc:.7},gap:[.6,1.5],dam:.68,nong:1.08,
  ra:['Ta lấy! Ai dám tranh?','Thêm nữa!','Lèo tèo thế mà cũng gọi là giá à?'],bo:['Mẹ kiếp, đắt thế!','Thôi, về vác đá tiếp.'],thang:['Ha ha ha! Gói lại cho ta!']}];
const DG_LOAI={dan:'Đan dược',sach:'Công pháp',duoc:'Dược liệu',giong:'Hạt giống',khoang:'Vật liệu',phu:'Phù, trận',khi:'Pháp khí',hiem:'Trân phẩm'};
const dgBuoc=g=>g<500?20:g<2000?50:g<6000?150:g<20000?400:1000;
// ===== hàng của một ngày =====
function dgHang(key){const r=chRng(key+'|dg'),I=k=>ITEMS[k],mot=A=>A[Math.floor(r()*A.length)],so=(a,b)=>a+Math.floor(r()*(b-a+1)),L=[],co=new Set(),hoc=i=>i.id in P.kp.learned||invN(i.id)>0;
 const them=(it,n,gia,loai)=>{if(!it||co.has(it.id))return false;co.add(it.id);const g=Math.round(gia*n/10)*10;L.push({id:it.id,n,gia:g,khoi:Math.max(20,Math.round(g*.5/10)*10,Math.ceil((it.sell||0)*n*1.06/10)*10),loai});return true};
 const sach=g=>{const A=KPS.filter(i=>i.def.grade===g&&!hoc(i)),B=A.filter(i=>hasEls(i.def));return B.length&&r()<.65?mot(B):mot(A)},q2=PILLS.filter(p=>p.q2),quy=q2.filter(p=>p.grp==='Trân phẩm'&&p.k!=='co-co');
 const THUONG=[
  ()=>{const p=mot(q2.filter(p=>p.grp!=='Trân phẩm'));return them(p,so(2,4),p.price,'dan')},
  ()=>{const p=mot(PILLS.filter(p=>!p.q2)),q=r()<.35?3:2,i=I(pqId(p.id,q));return i&&them(i,so(2,3),chGia('',i),'dan')},
  ()=>{const i=sach('Hoàng Giai Trung Phẩm');return i&&them(i,1,900,'sach')},
  ()=>{const i=mot(Object.values(ITEMS).filter(i=>/^duoc-n2-\d\d-a1$/.test(i.id)));return i&&them(i,so(3,6),i.sell*2.2,'duoc')},
  ()=>{const i=mot(SEEDS.filter(i=>i.grade==='Nhị Phẩm'));return i&&them(i,so(8,14),i.price*3,'giong')},
  ()=>{const [k,g,a,b]=mot([['huyen-thiet',80,6,12],['huyet-tinh',200,2,5],['thanh-phong-ngoc',220,2,4],['yeu-dan-2',620,1,2],['ch-thach',45,8,16]]);return them(I(k),so(a,b),g,'khoang')},
  ()=>them(I('phu-giay-3'),so(4,8),300,'phu'),
  ()=>{const k=mot(['pdt-loi','pdt-ho','pdt-dt','tdt-sat','tdt-kim','tdt-loi']);return them(I(k),1,900,'phu')},
  ()=>{const i=I(phuId(mot(CH_PHU),2,1,3));return them(i,so(2,4),i.sell*2,'phu')}];
 let n=0;while(L.length<DG_N-1&&n++<60)mot(THUONG)();
 const cuoi=r();let ok=false;
 if(cuoi<DG_HG){const hg=r()<.72?'Huyền Giai Hạ Phẩm':'Huyền Giai Trung Phẩm',A=KPS.filter(i=>i.def.hg&&i.grade===hg&&!hoc(i));const i=mot(A);ok=i&&them(i,1,hg==='Huyền Giai Hạ Phẩm'?30000:48000,'hiem')}
 for(let t=0;t<12&&!ok;t++){const c=r();if(c<.4){const i=sach('Hoàng Giai Thượng Phẩm');ok=i&&them(i,1,3600,'hiem')}
  else if(c<.66){const p=mot(quy);ok=them(p,so(1,2),p.price*1.5,'hiem')}
  else if(c<.84){const i=I('pk-'+mot(Object.keys(PK_LOAI)));ok=them(i,1,1900,'khi')}
  else{const i=mot(Object.values(ITEMS).filter(i=>/^duoc-n2-\d\d-a2$/.test(i.id)));ok=i&&them(i,so(2,4),i.sell*2.4,'hiem')}}
 return L}
function dgKho(){let o=P.dg;const k=chNgay();if(!o||typeof o!=='object'||o.k!==k||!Array.isArray(o.q))o=P.dg={k,i:0,q:[]};return o}
const dgKhoa=()=>dgKho().k+'|'+(SAVE.made||0);
let DGP={k:''};const dgPhien=()=>{const k=dgKhoa();if(DGP.k!==k){DGP={k,L:dgHang(k)};const r=chRng(k+'|tui');DGP.tui=DG_NG.map(g=>{const u=r();return Math.round((g.tui[0]+(g.tui[1]-g.tui[0])*u*u)/10)*10})}return DGP};
// túi còn lại của từng người sau các món đã chốt
const dgTui=()=>{const t=dgPhien().tui.slice();for(const q of dgKho().q)if(q[3]>=0)t[q[3]]-=q[2];return t};
// ===== một món trên sàn: máy trạng thái thuần, không đụng giao diện =====
// ai: -1 chưa ai, 0..5 đối thủ, 9 người chơi. ev(loại, người, giá) báo ra ngoài
function dgMo(m,tui,rng,ev){const S={m,gia:0,ai:-1,t:0,goi:0,xong:false,cho:null,ev,rng,n:0,phien:0};
 S.ng=DG_NG.map((g,i)=>{const th=m.loai in g.th?g.th[m.loai]:g.k0,v=m.gia*th*(.72+rng()*.5),muc=Math.min(tui[i],v);return {i,muc,dau:muc,max:Math.min(tui[i],m.gia*1.7),bo:muc<m.khoi,im:muc<m.khoi}});return S}
const dgKe=S=>S.ai<0?S.m.khoi:S.gia+dgBuoc(S.gia);   // giá thấp nhất cho lượt kế
function dgRa(S,ai,gia){const cu=S.ai,nhay=S.gia&&gia>=S.gia+dgBuoc(S.gia)*3;S.ai=ai;S.gia=gia;S.t=0;S.goi=0;S.cho=null;S.n++;S.ev('ra',ai,gia);
 for(const q of S.ng){const g=DG_NG[q.i];if(q.bo||q.i===ai)continue;
  if(ai===9&&q.i===cu&&g.nong)q.muc=Math.min(q.max,q.muc*g.nong);
  if(ai===9&&nhay){if(g.nhat)q.muc*=g.nhat;else if(g.nhay)q.muc=Math.min(q.max,q.muc*1.05)}
  if(q.muc<dgKe(S)){q.bo=true;if(!q.im)S.ev('bo',q.i)}}
 dgHen(S)}
function dgHen(S){const ke=dgKe(S),L=S.ng.filter(q=>!q.bo&&q.i!==S.ai&&q.muc>=ke&&(!DG_NG[q.i].cho||S.goi>=2||S.ai<0&&S.goi>=1));const M=[];
 for(const q of L){const g=DG_NG[q.i];if(S.rng()>g.dam)continue;M.push({i:q.i,t:S.t+g.gap[0]+S.rng()*(g.gap[1]-g.gap[0])})}
 if(!M.length){S.cho=null;return}M.sort((a,b)=>a.t-b.t);S.cho=M[0]}
function dgBuocGio(S,dt){if(S.xong)return;S.t+=dt;
 if(S.cho&&S.t>=S.cho.t){const q=S.ng[S.cho.i],g=DG_NG[q.i];let gia=dgKe(S);S.cho=null;if(q.muc>=gia){if(g.nhay&&S.ai>=0&&S.rng()<g.nhay)gia=Math.min(Math.floor(q.muc/10)*10,gia+dgBuoc(gia)*(1+Math.floor(S.rng()*3)));dgRa(S,q.i,gia);return}}
 if(S.t>=DG_NHIP*(S.goi+1)){S.goi++;if(S.goi>=3+(S.ai<0?1:0)){S.xong=true;S.ev('chot',S.ai,S.gia);return}S.ev('goi',S.goi);dgHen(S);if(S.cho&&S.cho.t>DG_NHIP*(S.goi+1)-.15)S.cho.t=DG_NHIP*(S.goi+1)-.15}}
// người chơi trả giá
function dgTra(S,gia){if(S.xong||S.ai===9||gia<dgKe(S)||stoneN()<gia)return false;dgRa(S,9,gia);return true}
P.dg={};SAVE_P.push('dg');{const _=saveApply;saveApply=function(d){P.dg={};_(d)}}
