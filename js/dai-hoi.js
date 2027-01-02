// ĐẠI HỘI ĐẤU GIÁ: tối thứ Bảy 19:30 (giờ Việt Nam), 10 món, chỉ người chơi tranh với nhau. Phần luật chơi và máy chủ; màn hình ở dai-hoi-ui.js.
// Máy chủ không tự chạy chương trình: mọi máy cùng đọc một bảng ghi rồi tự tính ra cùng một đồng hồ. Luật (tools/firebase-rules.json) kiểm từng lần trả giá: đúng giờ, cao hơn một bước, không tự vượt mình.
// dg/gui/{mã} đồ người chơi gửi {u,nv,ten,m,g,v,at} · dg/da/{mã} = phiên đã đem món đó ra bán · dg/ds/{phiên} {mo, at, l:{a..j:{g khởi điểm,v giá trị,u,nv,ten,m,id,tr món trước}}} · dg/gia/{phiên}/{a..j} giá đang dẫn {u,nv,ten,g,at,mo,n} hoặc {x:1,mo,at} không ai mua.
// dgt/thu {p,mo} phiên thử gần nhất (mở từ Quản Trị) · dgm/{phiên}/{uid} người đang ngồi trong sảnh.
// Ở nhân vật: P.dh={giu:{phiên+món:{p,k,g}} linh thạch đang giữ, gui:{mã:{m,g,v,t,ok}} đồ đang gửi, tin:{p,l}} tin đã mua. Trừ tiền, trả tiền, nhận đồ luôn ghi chung một lần lưu nên tắt ngang không mất, không thừa.
const DH_GOC=217800000,DH_TUAN=6048e5,DH_KHAI=2975;   // thứ Bảy 12:30 UTC đầu tiên của đồng hồ máy · một tuần · tuần khai trương (09/01/2027)
const DH_CD=20e3,DH_T0=30e3,DH_NGHI=7e3,DH_TRE=2e3,DH_BAO=9e5,DH_DAI=2*36e5,DH_N=10,DH_PHI=.2,DH_GUI_MAX=3,DH_MIN=200,DH_K='abcdefghij',DH_GIU=2;   // DH_GIU: số món quý nhà đấu giá luôn đem ra
const DHO={lech:0,ok:0,p:'',mo:0,S:null,gia:{},off:[],thu:null,mat:{},cho:{},ban:0,thuT:0,bao:{},mk:0,ds:0,toi:0};
// Giờ máy chủ. Đếm bằng đồng hồ chạy của trang (chỉnh giờ điện thoại không đổi được) cộng độ lệch đo từ máy chủ. Máy ngủ dậy hoặc giờ máy bị chỉnh thì đo lại.
const DHO_M=Date.now()-performance.now(),dhMay=()=>DHO_M+performance.now();Object.assign(DHO,{dong:0,fb:0,can:0,sy:0,nhay:0,sau:0});
async function dhDongBo(){if(DHO.sy)return;DHO.sy=1;try{
  if(DHO.fb&&started&&dhCo()&&SAVE.slot&&CL.u===MANG.uid){const t0=dhMay();if(await dhLuu()){const t1=dhMay(),at=await clHan(MANG.T.lay('luu/'+MANG.uid+'/'+SAVE.slot+'/at'),9000);if(at>0){DHO.lech=Math.max(at-t1,Math.min(at-t0,DHO.lech));DHO.dong=1;DHO.can=0;return}}}
  const r=await fetch('version.json?g='+Math.random().toString(36).slice(2),{cache:'no-store'}),d=Date.parse(r.headers.get('date')||'');if(d>0){if(!DHO.fb||DHO.can)DHO.lech=d+500-dhMay();DHO.dong=1;DHO.can=0}}catch(e){console.warn('Chưa lấy được giờ máy chủ')}finally{DHO.sy=0}}
setInterval(()=>{const j=Date.now()-dhMay();if(Math.abs(j-DHO.nhay)>3000){DHO.nhay=j;DHO.can=1;DHO.sau=0}if((DHO.can||!DHO.dong)&&performance.now()>DHO.sau){DHO.sau=performance.now()+3e4;dhDongBo()}},2000);dhDongBo();
// nhân vật dựng từ mã sao lưu chỉ để chơi: không đưa đồ, linh thạch sang người khác hay sang tông
const nkChan=()=>SAVE.nk?'Nhân vật khôi phục từ mã sao lưu chỉ để chơi, không góp, bán, mua với người khác được':'';
// đếm số lần đưa đồ ra ngoài, để tai-khoan.js biết bản nào đã giao dịch
P.gd=0;SAVE_P.push('gd');{const _=saveApply;saveApply=function(d){P.gd=0;_(d)}}const gdDem=()=>{P.gd=(P.gd|0)+1};
const dhGio=()=>dhMay()+DHO.lech,dhNv=()=>String(SAVE.made||0),dhCo=()=>clCo()&&!CL.nghi;
const dhKho=()=>{let o=P.dh;if(!o||typeof o!=='object')o=P.dh={};for(const k of ['giu','gui'])if(!o[k]||typeof o[k]!=='object')o[k]={};return o};
// phiên đang diễn ra hoặc sắp tới
function dhKe(){const t=dhGio(),T=DHO.thu;if(T&&T.p&&t<T.mo+36e5&&t>T.mo-DH_BAO&&DHO.xong!==T.p)return {p:T.p,mo:T.mo,thu:1};const w=Math.max(DH_KHAI,Math.ceil((t-DH_GOC-DH_DAI)/DH_TUAN));return {p:'w'+w,mo:DH_GOC+w*DH_TUAN}}
const dhBuoc=g=>Math.max(10,Math.ceil(g*.005)*10),dhSap=()=>{const k=dhKe(),t=dhGio();return t>=k.mo-DH_BAO?k:null};
// ===== giá trị một món =====
const DH_HG={'Huyền Giai Hạ Phẩm':30000,'Huyền Giai Trung Phẩm':48000,'Huyền Giai Thượng Phẩm':90000};
function dhTri(it){if(!it||it.id===STONE_ID||/^(bao-do|thu-|ruong)/.test(it.id)||/^dp-/.test(it.id)&&it.grade==='Nhị Phẩm')return 0;   // đan phương Nhị Phẩm chỉ rơi ra, không mua bán
 if(it.cat==='cong'&&DH_HG[it.grade]&&!(it.price>0))return DH_HG[it.grade];return Math.round(Math.max(it.price||0,(it.sell||0)*2.2))}
const dhGiaKhoi=v=>({min:Math.max(20,Math.ceil(v*.3)),max:Math.max(40,Math.floor(v*1.5)),goi:Math.max(20,Math.round(v*.6/10)*10)});
// ===== gói một món thành chữ để gửi, và mở ra =====
function dhGoi(id,n){const it=ITEMS[id];if(!it)return null;if(!it.inst)return {id,n};const g=JSON.parse(JSON.stringify(gearGhi(id)));delete g.id;return {id:g.t,n:1,g}}
function dhMoGoi(m,duoi){try{if(typeof m==='string')m=JSON.parse(m);if(!m||typeof m.id!=='string'||!ITEMS[m.id])return null;const n=Math.max(1,Math.min(9999,m.n|0));if(!m.g)return ITEMS[m.id].inst?null:{id:m.id,n};
  const g=m.g;if(!g.st||Object.values(g.st).some(v=>typeof v!=='number'||!isFinite(v)||v<0||v>1e7))return null;const id=m.id+'#'+(duoi||(++gSeq)+Math.random().toString(36).slice(2,5));if(ITEMS[id])return {id,n:1};return gearDoc(Object.assign({},g,{t:m.id,id}))?{id,n:1}:null}catch(e){console.warn('Gói đồ hỏng',e);return null}}
// ===== đồ của nhà đấu giá: tính từ tên phiên nên máy nào cũng ra như nhau =====
function dhNha(p,so){const r=chRng(p+'|nha'),I=k=>ITEMS[k],mot=A=>A[Math.floor(r()*A.length)],ng=(a,b)=>a+Math.floor(r()*(b-a+1)),L=[],co=new Set();
 const them=(it,n,gia)=>{if(!it||co.has(it.id))return false;co.add(it.id);const v=Math.round(gia*n/10)*10;L.push({m:{id:it.id,n},v,g:Math.max(20,Math.round(v*.5/10)*10)});return true};
 const kp=g=>KPS.filter(i=>!i.def.hg&&i.def.grade===g),q2=PILLS.filter(p=>p.q2),quy=q2.filter(p=>p.grp==='Trân phẩm'&&p.k!=='co-co'),duoc=s=>Object.values(ITEMS).filter(i=>s.test(i.id));
 const HIEM=()=>{const c=r();if(c<.05){const g=r()<.72?'Huyền Giai Hạ Phẩm':'Huyền Giai Trung Phẩm',i=mot(KPS.filter(i=>i.def.hg&&i.grade===g));return i&&them(i,1,DH_HG[g])}
  if(c<.4)return them(mot(kp('Hoàng Giai Thượng Phẩm')),1,3600);if(c<.66){const q=mot(quy);return q&&them(q,ng(1,2),q.price*1.5)}if(c<.84)return them(I('pk-'+mot(Object.keys(PK_LOAI))),1,1900);const i=mot(duoc(/^duoc-n2-\d\d-a2$/));return i&&them(i,ng(2,4),i.sell*2.4)};
 const THUONG=[()=>{const q=mot(q2.filter(q=>q.grp!=='Trân phẩm'));return them(q,ng(2,4),q.price)},()=>{const q=mot(PILLS.filter(q=>!q.q2)),i=I(pqId(q.id,r()<.35?3:2));return i&&i.price>0&&them(i,ng(3,5),i.price)},()=>them(mot(kp('Hoàng Giai Trung Phẩm')),1,900),
  ()=>{const i=mot(duoc(/^duoc-n2-\d\d-a1$/));return i&&them(i,ng(3,6),i.sell*2.2)},()=>{const i=mot(SEEDS.filter(i=>i.grade==='Nhị Phẩm'));return i&&them(i,ng(8,14),i.price*3)},
  ()=>{const [k,g,a,b]=mot([['huyen-thiet',80,6,12],['huyet-tinh',200,2,5],['thanh-phong-ngoc',220,2,4],['yeu-dan-2',620,1,2],['ch-thach',45,8,16]]);return them(I(k),ng(a,b),g)},()=>them(I('phu-giay-3'),ng(4,8),300),
  ()=>them(I(mot(['pdt-loi','pdt-ho','pdt-dt','tdt-sat','tdt-kim','tdt-loi'])),1,900),()=>{const i=I(phuId(mot(CH_PHU),2,1,3));return i&&them(i,ng(2,4),i.sell*2)}];
 for(let n=0;L.length<DH_GIU&&n<60;n++)HIEM();for(let n=0;L.length<so&&n<200;n++)mot(THUONG)();return L}
// mười món của phiên: đồ quý của nhà + đồ người chơi gửi, nhiều quá thì lấy giá trị cao, thiếu thì nhà bù. Món quý nhất bán cuối
function dhXep(p,gui,da,han){const A=Object.entries(gui||{}).filter(([id,q])=>q&&!(da||{})[id]&&q.at<=han&&dhMoGoi(q.m,'xem'+id)).map(([id,q])=>({id,u:q.u,nv:q.nv,ten:String(q.ten||'').slice(0,16),m:q.m,g:q.g,v:q.v})),N=dhNha(p,DH_N).map(q=>({id:'',u:'',nv:'',ten:'',m:JSON.stringify(q.m),g:q.g,v:q.v}));
 const L=N.slice(0,DH_GIU).concat(A).sort((a,b)=>b.v-a.v).slice(0,DH_N);for(const q of N.slice(DH_GIU)){if(L.length>=DH_N)break;L.push(q)}L.sort((a,b)=>b.v-a.v);const cuoi=L.shift(),r=chRng(p+'|xep');for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}L.push(cuoi);return L}
// ===== đồng hồ chung: món nào đang lên sàn, còn bao lâu =====
function dhTT(S,gia,now){let mo=S.mo;const n=Object.keys(S.l).length;for(let i=0;i<n;i++){const k=DH_K[i],r=gia[k];if(!r)return {i,k,mo,het:mo+DH_T0,st:now<mo?'cho':now<=mo+DH_T0?'mo':'treo'};
  if(r.x){mo=r.mo+DH_T0+DH_NGHI;continue}const h=r.at+DH_CD;if(now<=h+DH_TRE)return {i,k,mo:r.mo,het:h,r,st:now<=h?'mo':'go'};mo=h+DH_NGHI}return {i:n,k:'',mo,het:mo,st:'het'}}
const dhTTn=()=>DHO.S?dhTT(DHO.S,DHO.gia,dhGio()):null;
// một món đã ngã ngũ chưa: null chưa · {ban:0} không ai mua · {ban:1,r}
function dhKq(S,gia,k,now){const T=dhTT(S,gia,now),j=DH_K.indexOf(k),r=gia[k],het=now>S.mo+DH_DAI;if(!(T.i>j||het))return null;return r&&!r.x?{ban:1,r}:{ban:0}}
// ===== nối vào một phiên =====
async function dhGan(p,mo){if(DHO.p===p||DHO.ban)return;DHO.ban=1;try{dhThoi();let S=await clHan(MANG.T.lay('dg/ds/'+p),12000);
  if(!S){const han=Math.min(mo-DH_BAO,1e15),[g,d]=await Promise.all([clHan(MANG.T.lay('dg/gui'),12000),clHan(MANG.T.lay('dg/da'),12000)]),L=dhXep(p,g,d,p[0]==='t'?dhGio():han),l={};L.forEach((q,i)=>{l[DH_K[i]]=Object.assign({tr:i?DH_K[i-1]:''},q)});
   await MANG.T.dat('dg/ds/'+p,{mo,at:MANG.T.gio(),l}).catch(e=>{if(!clLuat(e))throw e});S=await clHan(MANG.T.lay('dg/ds/'+p),12000);if(!S)throw {code:'PERMISSION_DENIED'}
   for(const k in S.l)if(S.l[k].id)MANG.T.dat('dg/da/'+S.l[k].id,p).catch(()=>{})}
  if(S.mo!==mo||!S.l)throw {code:'ds'};for(const k in S.l){const q=S.l[k];q.o=dhMoGoi(q.m,'dh'+p+k)||{id:STONE_ID,n:1}}
  const G=await clHan(MANG.T.lay('dg/gia/'+p),12000)||{};DHO.p=p;DHO.mo=mo;DHO.S=S;DHO.gia=G;DHO.nk={};const nhan=(k,v)=>{if(DHO.p!==p)return;if(v&&v.u!==MANG.uid&&v.at>dhGio())DHO.lech=v.at-dhMay();   // giờ máy chủ đã qua mốc này thì đồng hồ mình đang chậm
   if(v&&typeof v.at==='number')DHO.gia[k]=v;else delete DHO.gia[k];if(typeof dhDoi==='function')dhDoi(k);dhSoat()};
  for(const ev of ['child_added','child_changed'])DHO.off.push(MANG.T.nghe('dg/gia/'+p,ev,nhan,mangHong));DHO.off.push(MANG.T.nghe('dg/gia/'+p,'child_removed',k=>nhan(k,null),mangHong))}
 catch(e){console.warn('Chưa nối được phiên đấu giá',e);DHO.nghi=Date.now()+15e3;if(clLuat(e))DHO.luat=1}finally{DHO.ban=0}}
function dhThoi(){for(const f of DHO.off)f();DHO.off=[];DHO.p='';DHO.S=null;DHO.gia={}}
// ===== trả giá =====
const dhCuaToi=r=>r&&r.u===MANG.uid&&r.nv===dhNv(),dhThap=(S,k,r)=>r&&!r.x?r.g+dhBuoc(r.g):S.l[k].g;
async function dhTra(k,g){const S=DHO.S,T=dhTTn();if(!S||!T||T.k!==k||T.st!=='mo')return 'Món này đã hết giờ';const q=S.l[k],r=DHO.gia[k];g=Math.floor(g);
 if(!dhCo())return 'Cần đăng nhập Google và nhân vật được lưu trên tài khoản';if(SAVE.nk)return nkChan();if(q.u===MANG.uid)return 'Đây là đồ bạn gửi, không tự trả giá được';if(r&&r.u===MANG.uid)return 'Bạn đang dẫn giá rồi';if(DHO.cho[k])return 'Đang gửi giá, chờ một chút';
 if(!(g>=dhThap(S,k,r)))return 'Phải từ '+dhThap(S,k,r).toLocaleString('vi')+' trở lên';if(g>1e9)return 'Giá quá lớn';if(stoneN()<g)return 'Không đủ linh thạch';
 const key=DHO.p+k,o=dhKho();if(o.giu[key])dhNhaTien(key);if(!invTake(STONE_ID,g))return 'Không đủ linh thạch';o.giu[key]={p:DHO.p,k,g};DHO.cho[k]=1;gdDem();saveNow();const t0=dhMay();
 try{await clHan(MANG.T.dat('dg/gia/'+DHO.p+'/'+k,{u:MANG.uid,nv:dhNv(),ten:P.name,g,at:MANG.T.gio(),mo:T.mo,n:(r&&r.n||0)+1}),9000);CL.dem=Math.max(CL.dem,52);const x=DHO.gia[k],t1=dhMay();if(dhCuaToi(x)&&t1-t0<3000)DHO.lech=Math.max(x.at-t1,Math.min(x.at-t0,DHO.lech));return ''}
 catch(e){if(clLuat(e)){dhNhaTien(key);return 'Có người vừa trả trước bạn'}if(o.giu[key])o.giu[key].tr=Date.now();return 'Mạng chậm, đang chờ máy chủ trả lời'}
 finally{delete DHO.cho[k];dhSoat()}}
function dhNhaTien(key){const o=dhKho(),h=o.giu[key];if(!h)return 0;delete o.giu[key];invPut(STONE_ID,h.g);saveNow();charPanel.refresh();return h.g}
// đối chiếu tiền đang giữ với bảng giá: bị vượt thì trả ngay, thắng thì nhận đồ
function dhXet(S,gia,p){const o=dhKho(),now=dhGio();let doi=0;if(!o.xong||typeof o.xong!=='object')o.xong={};
 for(const k in gia){const r=gia[k],key=p+k;if(!r.x&&dhCuaToi(r)&&!o.giu[key]&&!o.xong[key]&&!DHO.cho[k]&&invTake(STONE_ID,r.g)){o.giu[key]={p,k,g:r.g};saveNow();charPanel.refresh()}}   // lần trả giá tới máy chủ trễ: giữ tiền bù
 for(const key in o.giu){const h=o.giu[key];if(h.p!==p||DHO.cho[h.k])continue;const r=gia[h.k];
  if(!dhCuaToi(r)||r.g!==h.g){if(h.tr&&Date.now()-h.tr<2e4)continue;dhNhaTien(key);doi=1;toast('Có người trả cao hơn, trả lại bạn 💎 '+h.g.toLocaleString('vi'));continue}
  if(now<=r.at+DH_CD+DH_TRE)continue;const q=S.l[h.k],m=dhMoGoi(q.m);if(!m){dhNhaTien(key);continue}delete o.giu[key];for(const x in o.xong)if(!x.startsWith(p))delete o.xong[x];o.xong[key]=1;invPut(m.id,m.n);saveNow();charPanel.refresh();doi=1;clDay();if(typeof dhThang==='function')dhThang(h.k,m,r.g)}return doi}
const dhSoat=()=>{if(DHO.S&&started&&dhCo())dhXet(DHO.S,DHO.gia,DHO.p)};
// đẩy bản lưu lên máy chủ và chờ xong
async function dhLuu(){for(let i=0;i<40&&CL.ban;i++)await new Promise(r=>setTimeout(r,200));const r=CL.r;await clDay();return CL.r>r}
// ===== gửi đồ =====
async function dhGui(id,n,g){if(!dhCo()||CL.u!==MANG.uid)return 'Cần đăng nhập Google để gửi đồ';if(SAVE.nk)return 'Nhân vật khôi phục từ mã sao lưu không gửi đồ được';const o=dhKho(),it=ITEMS[id];if(Object.keys(o.gui).length>=DH_GUI_MAX)return 'Mỗi lần gửi được nhiều nhất '+DH_GUI_MAX+' món';
 const v=dhTri(it)*n,R=dhGiaKhoi(v);if(v<DH_MIN)return 'Món phải trị giá từ '+DH_MIN+' linh thạch';g=Math.floor(g);if(!(g>=R.min&&g<=R.max))return 'Giá khởi điểm từ '+R.min.toLocaleString('vi')+' tới '+R.max.toLocaleString('vi');
 const m=dhGoi(id,n);if(!m)return 'Món này không gửi được';const ma='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),s=JSON.stringify(m);if(s.length>1900)return 'Món này không gửi được';if(!invTake(id,n))return 'Không đủ số lượng';o.gui[ma]={m,g,v,t:Date.now(),ok:0};gdDem();saveNow();charPanel.refresh();
 const tra=()=>{delete o.gui[ma];const x=dhMoGoi(m);if(x)invPut(x.id,x.n);saveNow();charPanel.refresh()};
 if(!await dhLuu()){tra();return 'Chưa lưu được lên tài khoản nên chưa gửi đồ'}   // bản lưu không còn món đó phải lên máy chủ trước
 try{await clHan(MANG.T.dat('dg/gui/'+ma,{u:MANG.uid,nv:dhNv(),ten:P.name,m:s,g,v,at:MANG.T.gio()}),12000);o.gui[ma].ok=1;saveNow();return ''}catch(e){if(clLuat(e)){tra();return 'Máy chủ từ chối, đồ đã trả lại nhẫn'}return 'Mạng chậm. Đồ đang nằm ở mục Đồ của tôi, lát nữa sẽ tự đối chiếu'}}
// rút về khi chưa lên danh sách
async function dhRut(ma){const o=dhKho(),q=o.gui[ma];if(!q)return '';const k=dhKe(),t=dhGio();if(t>k.mo-DH_BAO-3e3&&t<k.mo+36e5)return 'Danh sách phiên này đã chốt, xong phiên mới rút được';try{const da=await clHan(MANG.T.lay('dg/da/'+ma),9000);if(da)return 'Món này đã lên danh sách đấu giá';await clHan(MANG.T.xoa('dg/gui/'+ma),9000)}catch(e){return 'Chưa nối được máy chủ, thử lại sau'}
 if(!o.gui[ma])return '';delete o.gui[ma];const x=dhMoGoi(q.m);if(x)invPut(x.id,x.n);saveNow();charPanel.refresh();clDay();return ''}
// đồ đã gửi: bán được thì nhận 80%, không ai mua thì nhận lại đồ
const dhPS={};   // phiên cũ đã đọc
async function dhPhienCu(p){if(p===DHO.p&&DHO.S)return {S:DHO.S,gia:DHO.gia};const c=dhPS[p];if(c&&Date.now()-c.t<6e4)return c;const S=await clHan(MANG.T.lay('dg/ds/'+p),12000);if(!S||!S.l)return null;return dhPS[p]={S,gia:await clHan(MANG.T.lay('dg/gia/'+p),12000)||{},t:Date.now()}}
async function dhThu(){if(DHO.thuT||!started||!dhCo()||CL.u!==MANG.uid)return;DHO.thuT=1;const o=dhKho();try{
  for(const ma of Object.keys(o.gui)){const q=o.gui[ma];let p=await clHan(MANG.T.lay('dg/da/'+ma),12000);if(!p){if(!q.ok){const g=await clHan(MANG.T.lay('dg/gui/'+ma),12000);if(g)q.ok=1;else if(Date.now()-q.t>6e4){delete o.gui[ma];const x=dhMoGoi(q.m);if(x)invPut(x.id,x.n);saveNow();toast('Món gửi đấu giá chưa tới máy chủ, đã trả lại nhẫn')}}continue}
   const C=await dhPhienCu(String(p));if(!C)continue;const k=Object.keys(C.S.l).find(k=>C.S.l[k].id===ma);if(!k)continue;q.ph=p;const R=dhKq(C.S,C.gia,k,dhGio());if(!R||!o.gui[ma])continue;
   delete o.gui[ma];if(R.ban){const n=Math.floor(R.r.g*(1-DH_PHI));saveNow();lthThuong(n,'Bán được '+(ITEMS[q.m.id]||{}).name);saveNow();toast((ITEMS[q.m.id]||{}).name+' bán được 💎 '+R.r.g.toLocaleString('vi')+', trừ phí 20% còn '+n.toLocaleString('vi'))}
   else{const x=dhMoGoi(q.m);if(x)invPut(x.id,x.n);saveNow();toast((ITEMS[q.m.id]||{}).name+' không ai mua, đã trả lại nhẫn')}charPanel.refresh();clDay();MANG.T.xoa('dg/gui/'+ma).catch(()=>{});if(typeof dhVeLai==='function')dhVeLai()}
  for(const key in o.giu){const h=o.giu[key];if(h.p===DHO.p||DHO.cho[h.k])continue;const C=await dhPhienCu(h.p);if(C)dhXet(C.S,C.gia,h.p)}}   // tiền giữ ở phiên trước, lúc tắt game giữa chừng
 catch(e){console.warn('Chưa đối chiếu được đồ đấu giá',e)}finally{DHO.thuT=0}}
// ===== nhịp: báo trước 15 phút, nối phiên, đánh dấu món không ai mua =====
let dhCd=0,dhThuCd=3;
function dhNhipNen(dt){if((dhCd-=dt)>0||!started||SG)return;dhCd=.5;if(!dhCo()){if(DHO.p)dhThoi();DHO.ok=0;return}
 if(!DHO.ok){DHO.ok=1;const T=MANG.T;for(const f of DHO.offT||[])f();DHO.offT=['child_added','child_changed'].map(ev=>T.nghe('dgt',ev,(k,v)=>{if(k==='thu'&&v&&typeof v.mo==='number')DHO.thu=v},()=>{}));DHO.offT.push(T.lech(v=>{if(!v)return;DHO.lech=v+Date.now()-dhMay();DHO.fb=DHO.dong=1;DHO.can=0}));   // nghe liên tục: lúc vừa nối, số này còn là 0
 dhThuCd=3}
 if((dhThuCd-=.5)<=0){dhThuCd=45;const o=dhKho();if(Object.keys(o.gui).length||Object.keys(o.giu).length)dhThu()}
 const k=dhSap(),now=dhGio();if(!k){if(DHO.p&&now>DHO.mo+36e5)dhThoi();return}
 if(DHO.p!==k.p){if(!DHO.ban&&!(DHO.nghi>Date.now()))dhGan(k.p,k.mo);return}
 const T=dhTTn();if(T.st==='het'&&k.thu&&now>T.mo+6e4&&$('dhP').hidden){DHO.xong=DHO.p;dhThoi();return}
 if(P.lv>=THN_TANG&&!P.lock&&!DU){const con=k.mo-now;if(con>0&&!DHO.bao[k.p+'1']){DHO.bao[k.p+'1']=1;dhBao(con)}else if(con<=0&&T.st!=='het'&&!DHO.bao[k.p+'2']){DHO.bao[k.p+'1']=DHO.bao[k.p+'2']=1;dhBao(0)}}
 if(T.st==='treo'&&now>T.mo+DH_T0+DH_TRE+300&&!(DHO.mk>performance.now())){DHO.mk=performance.now()+2500+Math.random()*1500;setTimeout(()=>{const t=dhTTn();if(t&&t.k===T.k&&t.st==='treo'&&clCo())MANG.T.dat('dg/gia/'+DHO.p+'/'+T.k,{x:1,mo:T.mo,at:MANG.T.gio()}).catch(()=>{})},Math.random()*700)}
 dhSoat()}
function dhBao(con){const p=Math.max(1,Math.round(con/6e4));banner.s=con?'Đại Hội Đấu Giá · còn '+p+' phút':'Đại Hội Đấu Giá bắt đầu!';banner.t=4;SFX.play('grand');toast(con?'Còn '+p+' phút nữa Đại Hội Đấu Giá mở. Tới Thiên Bảo Các ở Thiên Cơ Thành, gặp Chưởng Quỹ':'Mười món báu vật đang chờ. Gặp Chưởng Quỹ ở Thiên Bảo Các để vào sảnh')}
{const _=updateMinimap;updateMinimap=function(dt){_(dt);dhNhipNen(dt||.016)}}
MANG.khi.push(vao=>{if(!vao){for(const f of DHO.offT||[])f();DHO.offT=[];dhThoi();DHO.ok=0;DHO.thu=null}});
// mở một phiên thử (Quản Trị): bắt đầu sau một phút
async function dhMoThu(){if(!dhCo())return 'Cần đăng nhập Google trước';const mo=Math.round(dhGio())+6e4,p='t'+mo.toString(36);try{await clHan(MANG.T.dat('dgt/thu',{p,mo}),9000);DHO.thu={p,mo};return ''}catch(e){return mangLoi(e)}}
// ===== tin tức ở Tuý Tiên Lâu =====
const DH_TIN=60,DH_TIN_MAX=3;
async function dhTin(){if(!dhCo())return ndNoi([['tan','Tin này lão ghi sổ, mà sổ thì cần tên. Đăng nhập Google rồi lại đây.']]);const k=dhKe(),o=dhKho();if(!o.tin||o.tin.p!==k.p)o.tin={p:k.p,l:[]};const T=o.tin;
 const ke=l=>l.map(q=>'<b>'+((ITEMS[q[0]]||{}).name||'?')+(q[1]>1?' ×'+q[1]:'')+'</b>, khởi điểm '+q[2].toLocaleString('vi')).join('; ');
 if(T.l.length>=DH_TIN_MAX)return ndNoi([['tan','Lão biết gì là kể hết rồi: '+ke(T.l)+'. Hết thật rồi!']]);
 let L;try{const S=DHO.p===k.p&&DHO.S;if(S){const t=dhTTn();L=Object.keys(S.l).filter(x=>DH_K.indexOf(x)>t.i).map(x=>S.l[x])}else{const [g,d]=await Promise.all([clHan(MANG.T.lay('dg/gui'),9000),clHan(MANG.T.lay('dg/da'),9000)]);L=dhXep(k.p,g,d,dhGio())}}catch(e){return ndNoi([['tan','Hôm nay gió to, lão nghe không rõ. Lát nữa hỏi lại nhé.']])}
 L=L.map(q=>{const x=dhMoGoi(q.m,'xem'+(q.id||q.m.length));return x&&[x.id.replace(/#.*/,''),x.n,q.g]}).filter(q=>q&&!T.l.some(a=>a[0]===q[0]&&a[1]===q[1]));if(!L.length)return ndNoi([['tan','Phiên này chẳng còn gì để kể nữa rồi.']]);
 nvChon((T.l.length?'Lão đã kể: '+ke(T.l)+'. Nghe thêm không? ':'Lão quen mấy tay khuân đồ ở Thiên Bảo Các. ')+'Một tin '+DH_TIN+' linh thạch, đủ tiền một vò rượu.',[['Đưa '+DH_TIN+' linh thạch, nghe một tin',()=>{if(!invTake(STONE_ID,DH_TIN)){ndNoi([['tan','Túi ngươi còn rỗng hơn vò rượu của lão.']]);return}const q=L[Math.random()*L.length|0];T.l.push(q);saveNow();charPanel.refresh();ndNoi([['tan','Ghé tai lại đây… Phiên '+(k.thu?'này':'tối thứ Bảy')+' có '+ke([q])+'.'],['tan',DHO.p===k.p?'Tin này chắc như đinh, lão thấy tận mắt.':'Chín phần là thật. Còn một phần là lỡ có người gửi món quý hơn chen vào.']])}],['Thôi, để tiền trả giá',()=>{}]],'tan')}
P.dh={};SAVE_P.push('dh');{const _=saveApply;saveApply=function(d){P.dh={};_(d)}}
