// NHIỆM VỤ NGÀY · TUẦN · ĐẶC BIỆT (bảng riêng, mở bằng nút Nhiệm Vụ trong khung nút).
// Ngày: 8 việc, mỗi việc 25 điểm, qua nửa đêm (giờ máy) là thay. Mốc 40, 80, 120, 160 điểm mở rương. Tuần: 7 việc khó, thay mỗi thứ Hai; xong cả 7 được 1.000 linh thạch và rương tự chọn một công pháp Hoàng Giai Thượng Phẩm.
// Đặc biệt: 3 việc vượt sức, cũng thay mỗi thứ Hai. Lưu ở P.nvq={ng:{k,b,L,m},tu:{k,b,L,x},db:{k,b,L}}; mỗi việc {i:khóa,a:tham số,n:cần,c:đã làm,x:đã nhận,s:tập đã thấy}. b: bậc cảnh giới lúc giao, quyết định thưởng.
const NQ_MUL=[1,1.6,2.2,3,12],NQ_MOC=[40,80,120,160],NQ_MT=[30,60,100,160],NQ_DIEM=25,NQ_DT=15,NQ_TT=150,NQ_TUAN=1000,NQ_TEN=['Ngày','Tuần','Đặc Biệt'];
const nqBac=()=>P.lv<=3?0:P.lv<=6?1:P.lv<=9?2:P.lv<=12?3:4,nqTron=v=>v>=1000?Math.round(v/50)*50:Math.round(v/5)*5,nqTien=(v,b)=>nqTron(v*NQ_MUL[b]);
const nqNgayK=()=>Math.floor((dhGio()+252e5)/864e5),nqTuanK=()=>Math.floor((nqNgayK()+3)/7);   // 1/1/1970 là thứ Năm, cộng 3 để tuần bắt đầu từ thứ Hai
const nqMo=()=>started&&!!P.root&&P.lv>=1&&(!P.ctr||P.nd>=100||P.nd>=60&&P.nd<99),nqIt=id=>withVer(ITEMS[id].icon),nqR=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),nqRut=(A,n)=>{const L=[...A],R=[];while(L.length&&R.length<n)R.push(L.splice(Math.floor(Math.random()*L.length),1)[0]);return R};
// yêu thú và yêu liệu hợp từng bậc
const NQ_SP=[['heo','soi'],['heo','soi','xa','vuon','nhen','coc'],['soi','xa','vuon','cao','nhen','coc'],['soi','xa','cao','nhen','coc','dieu','bao'],['soi','cao','nhen','coc','dieu','bao']],NQ_SN={heo:'Lợn Rừng',soi:'Thanh Lang'},nqSn=s=>NQ_SN[s]||(YSRC[s]||[s])[0],nqSi=s=>s==='heo'?'nanh-lon-rung':s==='soi'?'nanh-soi':YLOOT[s][0][0];
const nqLieu=b=>NQ_SP[b].flatMap(s=>s==='heo'?['da-lon-rung','nanh-lon-rung']:s==='soi'?['da-soi','nanh-soi']:[YLOOT[s][0][0]]);
const nqCoLo=()=>FURN.some(f=>ITEMS[f.id]&&ITEMS[f.id].lo)||INV.some(o=>ITEMS[o.id]&&ITEMS[o.id].lo),nqKy=b=>b.tc?13+(b.tg||0):b.lv||0;
// t: lời · ic: hình · ev: việc được tính · ok: điều kiện riêng · n: số cần theo bậc · dk: khi nào được giao · a: rút tham số · g: nhóm
const NQ={
 // ngày
 giet:{g:'A',t:q=>'Hạ '+q.n+' yêu thú',ic:()=>'nanh-lon-rung',ev:'giet',n:[6,10,12,12,15]},
 gloai:{g:'A',t:q=>'Hạ '+q.n+' con '+nqSn(q.a),ic:q=>nqSi(q.a),ev:'giet',ok:(q,d)=>tcSp(d)===q.a,n:[4,4,5,5,6],a:b=>nqRut(NQ_SP[b],1)[0]},
 gtang:{g:'A',t:q=>'Hạ '+q.n+' yêu thú ngang cảnh giới trở lên',ic:()=>'yeu-dan-1',ev:'giet',ok:(q,d)=>nqKy(d)>=Math.min(P.lv,13),n:[3,3,4,4,2]},
 nop:{g:'B',t:q=>'Nộp '+q.n+' '+ITEMS[q.a].name,ic:q=>q.a,nop:q=>[[q.a,q.n]],n:[3,4,5,5,5],a:b=>nqRut(nqLieu(b),1)[0]},
 hai:{g:'B',t:q=>'Hái '+q.n+' cây dược liệu ngoài trời',ic:()=>'duoc-n1-01',ev:'hai',n:[3,4,5,5,6]},
 dao:{g:'B',t:q=>'Đào '+q.n+' mạch quặng',ic:()=>'quang-sat',ev:'dao',n:[3,4,5,6,6],dk:()=>P.lv>=4},
 gieo:{g:'C',t:()=>'Gieo một hạt giống',ic:()=>SEEDS[0].id,ev:'gieo',n:[1,1,1,1,1]},
 tuoi:{g:'C',t:q=>'Tưới ruộng '+q.n+' lần',ic:()=>SEEDS[1].id,ev:'tuoi',n:[2,2,3,3,3]},
 thu:{g:'C',t:()=>'Thu hoạch một cây ở Gia Viên',ic:()=>'duoc-n1-03',ev:'thu',n:[1,1,1,1,1]},
 thien:{g:'C',t:q=>'Ngồi thiền '+q.n/60+' phút',ic:()=>'yeu-dan-1',ev:'thien',gio:1,n:[300,480,600,600,900]},
 moc:{g:'C',t:q=>'Đánh trúng mộc nhân '+q.n+' đòn',ic:()=>'thanh-van-kiem',ev:'moc',n:[30,40,50,50,60]},
 tro:{g:'D',t:q=>'Trò chuyện với '+q.n+' người trong trấn',ic:()=>'thu-su-phu',ev:'tro',n:[2,2,3,3,3]},
 mua:{g:'D',t:()=>'Mua một món ở trấn',ic:()=>'dan-sinh-co',ev:'mua',n:[1,1,1,1,1]},
 ban:{g:'D',t:q=>'Bán '+q.n+' món bất kỳ',ic:()=>STONE_ID,ev:'ban',n:[3,5,6,8,8]},
 chieu:{g:'D',t:q=>'Tung công pháp '+q.n+' lần',ic:()=>'kp-co-so-kiem',ev:'chieu',n:[10,15,20,20,20],dk:()=>P.kp.eq.some(Boolean)},
 dan1:{g:'D',t:()=>'Luyện thành một mẻ đan',ic:()=>'dan-tu-khi',ev:'dan',n:[1,1,1,1,1],dk:()=>P.lv>=7&&nqCoLo()},
 // tuần
 tgiet:{w:'A',t:q=>'Hạ '+q.n+' yêu thú',ic:()=>'nanh-soi',ev:'giet',n:[60,80,100,100,120]},
 tloai:{w:'A',t:q=>'Hạ '+q.n+' con '+nqSn(q.a),ic:q=>nqSi(q.a),ev:'giet',ok:(q,d)=>tcSp(d)===q.a,n:[20,20,22,22,25],a:b=>nqRut(NQ_SP[b],1)[0]},
 ttang:{w:'A',t:q=>'Hạ '+q.n+' yêu thú ngang cảnh giới trở lên',ic:()=>'yeu-dan-1',ev:'giet',ok:(q,d)=>nqKy(d)>=Math.min(P.lv,13),n:[15,15,15,15,6]},
 tcao:{w:'A',t:q=>'Hạ '+q.n+' yêu thú hơn mình ít nhất một tầng',ic:()=>'yeu-dan-1',ev:'giet',ok:(q,d)=>nqKy(d)>P.lv,n:[5,5,5,3,2],dk:()=>P.lv<11||P.lv>12&&P.lv<16},
 tdau:{w:'A',t:q=>'Hạ '+q.n+' Đầu Đàn Thanh Lang',ic:()=>'da-soi',ev:'giet',ok:(q,d)=>!!d.wolf&&!!d.lead,n:[2,3,4,4,5]},
 tnop:{w:'B',t:q=>'Nộp '+q.a.length+' loại yêu liệu, mỗi loại '+q.n,ic:q=>q.a[0],nop:q=>q.a.map(i=>[i,q.n]),n:[4,3,3,4,4],a:b=>nqRut(nqLieu(b),[3,4,5,5,5][b])},
 thai:{w:'B',t:q=>'Hái '+q.n+' cây dược liệu ngoài trời',ic:()=>'duoc-n1-01',ev:'hai',n:[18,22,25,25,30]},
 thloai:{w:'B',t:q=>'Hái đủ '+q.n+' loại dược liệu khác nhau',ic:()=>'duoc-n1-05',ev:'hai',tap:d=>hGoc(d.id),n:[6,8,9,10,10]},
 tdao:{w:'B',t:q=>'Đào '+q.n+' mạch quặng',ic:()=>'linh-khoang',ev:'dao',n:[15,20,25,25,30],dk:()=>P.lv>=4},
 tren:{w:'C',t:q=>'Rèn thành '+q.n+' trang bị',ic:()=>'lo-ren',ev:'ren',n:[1,1,2,2,2],dk:()=>P.lv>=4},
 tcuong:{w:'C',t:q=>'Cường hóa thành công '+q.n+' lần',ic:()=>'ch-thach',ev:'cuong',n:[3,4,5,6,8],dk:()=>P.lv>=4},
 tdan:{w:'C',t:q=>'Luyện thành '+q.n+' mẻ đan',ic:()=>'dan-tu-khi',ev:'dan',n:[3,3,4,5,6],dk:()=>P.lv>=7},
 tngam:{w:'C',t:q=>'Ngâm thuốc '+q.n+' lần',ic:()=>'lt-goi-xanh',ev:'ngam',n:[2,3,3,3,3],dk:()=>P.lv<=12},
 tthien:{w:'C',t:q=>'Ngồi thiền '+q.n/60+' phút',ic:()=>'yeu-dan-1',ev:'thien',gio:1,n:[2400,3600,4800,4800,7200]},
 tchieu:{w:'C',t:q=>'Tung công pháp '+q.n+' lần',ic:()=>'kp-co-so-kiem',ev:'chieu',n:[80,120,150,150,150],dk:()=>P.kp.eq.some(Boolean)},
 tthu:{w:'C',t:q=>'Thu hoạch '+q.n+' cây ở Gia Viên',ic:()=>'duoc-n1-03',ev:'thu',n:[8,10,12,12,15]},
 // đặc biệt
 dtc:{t:q=>q.b>3?'Đánh bại một yêu thú Trúc Cơ hơn mình ít nhất một kỳ':'Đánh bại một yêu thú Trúc Cơ',ic:()=>'yeu-dan-2',ev:'giet',ok:(q,d)=>!!d.tc&&(q.b<4||nqKy(d)>=Math.min(16,P.lv+1)),n:[1,1,1,1,1],ta:'Chúng có lãnh thổ riêng, nằm sâu trong Hoang Dã, đầm và mỏ.',th:b=>({d:b>3?8000:2000,v:[['nhi',1],['trung',1]]})},
 dhai:{t:q=>'Hái '+(q.n>1?q.n+' cây':'một cây')+' dược liệu Nhị Phẩm',ic:()=>'duoc-n2-01',ev:'hai',ok:(q,d)=>d.rare>0,n:[1,1,1,1,4],ta:'Mọc ở vùng sâu. Nhổ lên dễ kinh động yêu thú, tính sẵn đường lui.',th:b=>({d:b>3?5000:1000,v:[['thuong',2],['yeu-dan-1',3]]})},
 dcao:{t:()=>'Hạ một yêu thú hơn mình ít nhất ba tầng',ic:()=>'yeu-dan-1',ev:'giet',ok:(q,d)=>nqKy(d)>=P.lv+3,n:[1,1,1,1,1],ta:'Tên đỏ, Sinh Lực hiện ???. Trận pháp, phù lục đều tính.',th:()=>({d:1200,v:[['trung',1],['thuong',1]]})},
 dmac:{t:()=>'Đánh bại Mặc Lân Mãng',ic:()=>'mac-lan',ev:'giet',ok:(q,d)=>d.yt==='mac',n:[1,1,1,1,1],ta:'Nó ngủ trong đầm nước đen, sâu nhất Hắc Thủy Đàm.',th:b=>({d:b>3?10000:3000,v:[['nhi',2],['ch-thach',20]]})}};
// ===== giao việc =====
const nqTao=(i,b)=>{const D=NQ[i],q={i,n:D.n[b],c:0,x:0,b};if(D.a)q.a=D.a(b);if(D.tap)q.s=[];return q};
function nqGiao(){const b=nqBac(),o=P.nvq&&typeof P.nvq==='object'?P.nvq:(P.nvq={}),n=nqNgayK(),t=nqTuanK(),hop=k=>!NQ[k].dk||NQ[k].dk();let moi=0;if(o.ng&&!DHO.dong)return 0;   // chưa biết giờ máy chủ thì chưa thay việc
 if(o.ng&&o.ng.k>n)o.ng.k=n;for(const g of [o.tu,o.db])if(g&&g.k>t)g.k=t;
 if(!o.ng||o.ng.k!==n||!Array.isArray(o.ng.L)){const L=[];for(const g of ['A','B','C','D'])L.push(...nqRut(Object.keys(NQ).filter(k=>NQ[k].g===g&&hop(k)),2));o.ng={k:n,b,L:L.map(k=>nqTao(k,b)),m:[0,0,0,0]};moi=1}
 if(!o.tu||o.tu.k!==t||!Array.isArray(o.tu.L)){const L=[];for(const [g,c] of [['A',3],['B',2],['C',2]])L.push(...nqRut(Object.keys(NQ).filter(k=>NQ[k].w===g&&hop(k)),c));const du=Object.keys(NQ).filter(k=>NQ[k].w&&hop(k)&&!L.includes(k));L.push(...nqRut(du,7-L.length));o.tu={k:t,b,L:L.map(k=>nqTao(k,b)),x:0};moi=1}
 if(!o.db||o.db.k!==t||!Array.isArray(o.db.L)){o.db={k:t,b,L:['dtc','dhai',P.lv<=9?'dcao':'dmac'].map(k=>nqTao(k,b))};moi=1}
 return moi}
const nqNhom=i=>P.nvq?[P.nvq.ng,P.nvq.tu,P.nvq.db][i]:null,nqCo=q=>{const D=NQ[q.i];return D.nop?Math.min(...D.nop(q).map(([i,n])=>Math.min(1,invN(i)/n))):Math.min(1,q.c/q.n)},nqDu=q=>!q.x&&nqCo(q)>=1,nqDiem=()=>P.nvq&&P.nvq.ng?P.nvq.ng.L.reduce((a,q)=>a+(q.x?NQ_DIEM:0),0):0;
const nqCho=i=>{const o=nqNhom(i);if(!o)return 0;let n=o.L.filter(q=>NQ[q.i]&&nqDu(q)).length;if(i===0)n+=NQ_MOC.filter((m,j)=>!o.m[j]&&nqDiem()>=m).length;if(i===1&&!o.x&&o.L.every(q=>q.x))n++;return n};
// ===== ghi nhận việc đã làm =====
function nqSu(ev,n=1,d){if(SG||DU||!P.nvq||!nqMo())return;for(let i=0;i<3;i++){const o=nqNhom(i);if(!o)continue;for(const q of o.L){const D=NQ[q.i];if(!D||q.x||D.ev!==ev||q.c>=q.n||D.ok&&!D.ok(q,d))continue;
  if(D.tap){const k=D.tap(d);if(q.s.includes(k))continue;q.s.push(k);q.c=q.s.length}else q.c=Math.min(q.n,q.c+n);if(q.c>=q.n){toast('Xong nhiệm vụ '+NQ_TEN[i].toLowerCase()+': '+D.t(q));SFX.play('perfect')}}}
 if(!nqP.hidden&&ev!=='thien')nqVe()}
{const _=boarDie;boarDie=function(k){const b=B,l=b&&{tc:b.tc,tg:b.tg,lv:b.lv,yt:b.yt,wolf:b.wolf,lead:b.lead,rock:b.rock};_(k);if(b&&!b.fake&&!b.ng&&!window.THU_CAN&&b.yt!=='con'&&b.yt!=='xac')nqSu('giet',1,l)}}
{const _=chMua;chMua=function(v,it,n){_(v,it,n);nqSu('mua')}}{const _=lthBan;lthBan=function(it,n,t){_(it,n,t);nqSu('ban',n)}}
{const _=nmCong;nmCong=function(k,v){const r=_(k,v);nqSu('tro');return r}}{const _=kpCast;kpCast=function(...a){const m=P.mp;_(...a);if(!SG&&P.mp<m-.5)nqSu('chieu')}}
{const _=chDo;chDo=function(...a){const r=_(...a);if(r===1)nqSu('cuong');return r}}
let nqT=0,nqTm=0,nqTh=0;{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(SG||!started)return;if(P.med&&!paused)nqTh+=dt;const m=ltKho().tam,t=m&&m.t>0?m.t:0;if(t>nqTm+60&&nqTm>=0)nqSu('ngam');nqTm=t;if((nqT-=dt)>0)return;nqT=1;if(nqTh>=1){const s=Math.floor(nqTh);nqTh-=s;nqSu('thien',s)}
  const mo=nqMo();setCls(document.body,'conv',mo);if(!mo)return;if(nqGiao()){if(!nqP.hidden)nqVe();saveNow()}const c=nqCho(0)+nqCho(1)+nqCho(2);setHid(nqBtn.lastChild,!c);setTxt(nqBtn.lastChild,String(c));if(!nqP.hidden)nqGio()}}
// ===== trả thưởng =====
const nqDan=(q2,q)=>{const L=PILLS.filter(p=>p.price&&(q2?p.q2&&p.grp!=='Trân phẩm':!p.q2)),p=L[nqR(0,L.length-1)];return q2?p.id:pqId(p.id,q)};
function nqSach(g){const A=KPS.filter(i=>!i.def.hg&&i.grade==='Hoàng Giai '+g+' Phẩm'),B=A.filter(i=>!(i.id in P.kp.learned)&&!invN(i.id)),C=(B.length?B:A),D=C.filter(i=>hasEls(i.def));return nqRut(D.length&&Math.random()<.7?D:C,1)[0].id}
const nqVat=k=>k==='nhi'?nqDan(1):k==='thuong'?nqDan(0,2):k==='trung'?nqSach('Trung'):k;
function nqPhat(d,v,ly,e){const r=e&&e.getBoundingClientRect(),G=new Map();for(const [k,n] of v){if(/^(nhi|thuong|trung)$/.test(k))for(let i=0;i<n;i++){const id=nqVat(k);G.set(id,(G.get(id)||0)+1)}else G.set(k,(G.get(k)||0)+n)}for(const [id,n] of G)invPut(id,n);
 if(d)lthThuong(d,ly,r?{sx:r.left+r.width/2,sy:r.top+r.height/2}:null);charPanel.refresh();if(G.size)setTimeout(()=>nqHien([...G],d?'':ly),d?900:0);saveNow()}
// mốc điểm ngày: càng cao càng nhiều yêu liệu, càng dễ ra đan và sách
function nqMocV(j,b){const v=nqRut(nqLieu(b),j<2?1:2).map(i=>[i,nqR(1,2)+(j>1?1:0)]);if(Math.random()<[.08,.12,.2,.4][j]){const r=Math.random();v.push([nqDan(0,r<.5?0:r<.87?1:2),1])}if(Math.random()<[.01,.03,.06,.15][j]){const r=Math.random();v.push([nqSach(r<.74?'Hạ':r<.97?'Trung':'Thượng'),1])}return v}
function nqNhan(i,j,e){const o=nqNhom(i),q=o&&o.L[j];if(!q||!nqDu(q))return;const D=NQ[q.i];if(D.nop)for(const [id,n] of D.nop(q))if(!invTake(id,n))return;q.x=1;q.c=q.n;
 if(i===0)nqPhat(nqTien(NQ_DT,o.b),[],'Nhiệm vụ ngày · +'+NQ_DIEM+' điểm',e);else if(i===1)nqPhat(nqTien(NQ_TT,o.b),[],'Nhiệm vụ tuần '+o.L.filter(a=>a.x).length+' / 7',e);else{const t=D.th(o.b);nqPhat(t.d,t.v,'Nhiệm vụ đặc biệt',e)}nqVe()}
function nqMocN(j,e){const o=P.nvq.ng;if(o.m[j]||nqDiem()<NQ_MOC[j]){toast(o.m[j]?'Mốc này đã nhận rồi':'Cần '+NQ_MOC[j]+' điểm, đang có '+nqDiem());return}o.m[j]=1;nqPhat(nqTien(NQ_MT[j],o.b),nqMocV(j,o.b),'Mốc '+NQ_MOC[j]+' điểm',e);nqVe()}
function nqTuanN(e){const o=P.nvq.tu;if(o.x||!o.L.every(q=>q.x)){toast(o.x?'Tuần này đã nhận rồi':'Hoàn thành và nhận thưởng đủ 7 nhiệm vụ trước đã');return}o.x=1;nqPhat(NQ_TUAN,[['ruong-chon',1]],'Hoàn thành nhiệm vụ tuần',e);nqVe()}
// ===== bảng =====
const nqP=ndEl('nqP','<div class="nqb"><aside><h2>Nhiệm Vụ</h2><div class="nqt"></div><p></p></aside><main></main><button class="dkpx" aria-label="Đóng">✕</button></div>'),nqM=nqP.querySelector('main');let nqTab=0;
const nqBtn=document.createElement('button');nqBtn.id='nvuBtn';nqBtn.setAttribute('aria-label','Nhiệm vụ');nqBtn.innerHTML='<span>Nhiệm vụ</span><i hidden></i>';kgR.prepend(nqBtn);
const nqRg=(h,c,x='')=>'<span class="nqr" style="background-position:'+c*100/3+'% '+h*100/3+'%;background-image:url('+withVer('assets/maps/ruong.webp')+')" '+x+'></span>';
const nqCon=()=>{const d=new Date(dhGio()+252e5),h=24*60-d.getUTCHours()*60-d.getUTCMinutes(),ng=6-(d.getUTCDay()+6)%7,f=m=>m>=60?Math.floor(m/60)+' giờ '+(m%60?m%60+' phút':''):m+' phút';return nqTab===0?f(h):(ng?ng+' ngày ':'')+f(h)};
const nqGio=()=>setTxt(nqP.querySelector('aside p'),'Việc mới sau '+nqCon());
function nqThe(q,i,j){const D=NQ[q.i],u=nqCo(q),du=nqDu(q),N=D.nop&&D.nop(q),so=D.gio?Math.floor(q.c/60)+' / '+q.n/60+' phút':N?N.length>1?N.filter(([a,n])=>invN(a)>=n).length+' / '+N.length+' loại':Math.min(q.n,invN(q.a))+' / '+q.n:q.c+' / '+q.n,o=nqNhom(i);
 const th=i===2?D.th(o.b):{d:nqTien(i?NQ_TT:NQ_DT,o.b),v:[]},V={nhi:'Đan Nhị Phẩm',thuong:'Đan Thượng Phẩm',trung:'Công pháp Trung Phẩm'};
 return '<div class="nqq'+(q.x?' xong':du?' du':'')+(i===2?' db':'')+'"><img src="'+nqIt(D.ic(q))+'" alt=""><div><b>'+D.t(q)+'</b>'+(D.ta&&!q.x?'<small>'+D.ta+'</small>':'')+(N&&N.length>1&&!q.x?'<small class="n">'+N.map(([a,n])=>'<span class="'+(invN(a)>=n?'ok':'')+'">'+ITEMS[a].name+' '+Math.min(n,invN(a))+'/'+n+'</span>').join(' · ')+'</small>':'')+(q.x?'':'<u><i style="width:'+(u*100).toFixed(1)+'%"></i><span>'+so+'</span></u>')+'<em>💎 '+th.d.toLocaleString('vi')+(i===0?' · ✦ '+NQ_DIEM+' điểm':'')+th.v.map(([k,n])=>' · '+(V[k]||ITEMS[k].name)+(n>1?' ×'+n:'')).join('')+'</em></div>'+(q.x?'<s>Đã nhận</s>':du?'<button data-q="'+j+'">'+(N?'Nộp':'Nhận')+'</button>':'')+'</div>'}
function nqVe(){const o=nqNhom(nqTab);if(!o)return;const y=nqM.scrollTop;nqP.querySelector('.nqt').innerHTML=NQ_TEN.map((t,i)=>{const c=nqCho(i);return '<button data-t="'+i+'"'+(i===nqTab?' class="on"':'')+'>'+t+(c?'<i>'+c+'</i>':'')+'</button>'}).join('');nqGio();let d='';
 if(nqTab===0){const p=nqDiem();d='<div class="nqd"><div class="p"><b>'+p+'</b><small>điểm hôm nay</small></div><div class="t"><u><i style="width:'+Math.min(100,p/160*100)+'%"></i></u>'+NQ_MOC.map((m,j)=>{const r=o.m[j],c=!r&&p>=m;return '<button data-m="'+j+'" class="'+(r?'roi':c?'mo':'')+'" style="left:'+m/1.6+'%">'+nqRg(j<2?0:1,r?3:c?1:0)+'<b>'+m+'</b><small>💎 '+nqTien(NQ_MT[j],o.b)+'</small></button>'}).join('')+'</div></div>'}
 else if(nqTab===1){const n=o.L.filter(q=>q.x).length,c=!o.x&&n>=o.L.length;d='<div class="nqw'+(c?' mo':'')+'">'+nqRg(2,o.x?3:c?1:0)+'<div><b>Xong cả 7 việc</b><small>💎 1.000 và rương tự chọn một công pháp <em>Hoàng Giai Thượng Phẩm</em></small><p>'+o.L.map(q=>'<i class="'+(q.x?'on':'')+'"></i>').join('')+'<span>'+n+' / 7</span></p></div>'+(o.x?'<s>Đã nhận</s>':'<button data-w="1"'+(c?'':' class="dis"')+'>Nhận</button>')+'</div>'}
 else d='<p class="nqx">Những việc vượt quá sức mình, thưởng rất hậu. Không làm được cũng không mất gì. Mỗi thứ Hai thay một lượt.</p>';
 const L=o.L.map((q,j)=>[q,j]).filter(a=>NQ[a[0].i]).sort((a,b)=>(a[0].x-b[0].x)||(nqDu(b[0])-nqDu(a[0])));nqM.innerHTML=d+'<div class="nql'+(nqTab===2?' mot':'')+'">'+L.map(([q,j])=>nqThe(q,nqTab,j)).join('')+'</div>';nqM.scrollTop=y}
function nqMoB(){if(DU){toast('Đang so tài, chưa mở nhiệm vụ được');return}if(P.lock||!nqMo())return;nqGiao();TD.thoi();if(!nqCho(nqTab)){const i=[0,1,2].find(i=>nqCho(i));if(i!==undefined)nqTab=i}nqP.hidden=false;nqM.scrollTop=0;nqVe();SFX.play('step')}
tapBtn(nqBtn,nqMoB);nqP.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target===nqP){nqP.hidden=true;eatClick()}});
nqP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if(b.classList.contains('dkpx')){nqP.hidden=true;eatClick()}else if(D.t){nqTab=+D.t;nqM.scrollTop=0;SFX.play('step');nqVe()}else if(D.q)nqNhan(nqTab,+D.q,b);else if(D.m)nqMocN(+D.m,b);else if(D.w)nqTuanN(b)});
// ===== hiện món vừa nhận =====
const nqH=ndEl('nqH');nqH.addEventListener('pointerdown',e=>{e.stopPropagation();if(performance.now()-nqH._t>500){nqH.hidden=true;eatClick()}});
function nqHien(L,ly){nqH._t=performance.now();nqH.innerHTML='<div'+(ly?'>':' class="ha">')+(ly?'<h3>'+ly+'</h3>':'')+'<section>'+L.map(([id,n],i)=>'<figure style="animation-delay:'+i*.13+'s"><img src="'+nqIt(id)+'" alt=""><b>×'+n+'</b><figcaption>'+ITEMS[id].name+'<small>'+(ITEMS[id].grade||'')+'</small></figcaption></figure>').join('')+'</section><p>Chạm để đóng</p></div>';nqH.hidden=false;SFX.play('grand')}
// ===== rương tự chọn =====
ITEMS['ruong-chon']={id:'ruong-chon',name:'Hắc Long Bảo Rương',cat:'phuong',type:'Bảo vật · Rương tự chọn',grade:'Hoàng Giai Thượng Phẩm',icon:'assets/items/ruong-chon.webp',main:['Chọn một','công pháp Hoàng Giai Thượng Phẩm'],sub:[['Nguồn','Hoàn thành 7 nhiệm vụ tuần'],['Mở ra','tự chọn đúng một cuốn']],sec2:'✦ Thông tin',desc:'Rương đen viền vàng chạm đầu rồng. Người mở nghĩ tới cuốn nào, trong rương có đúng cuốn đó.',use:1,useTxt:'🎁 Mở Rương',nosell:1,sell:0,_img:loadImg('items/ruong-chon.webp')};
const nqC=ndEl('nqC');let nqCs='';nqC.addEventListener('pointerdown',e=>e.stopPropagation());
function nqChon(){const L=KPS.filter(i=>!i.def.hg&&i.grade==='Hoàng Giai Thượng Phẩm').map(i=>[i,(i.id in P.kp.learned)||invN(i.id)>0,hasEls(i.def)]).sort((a,b)=>(a[1]-b[1])||(b[2]-a[2])),s=nqCs&&ITEMS[nqCs];
 nqC.innerHTML='<div class="nqcb"><button class="dkpx" aria-label="Đóng">✕</button><h2>Chọn một cuốn công pháp</h2><div class="nqcl">'+L.map(([i,co,hop])=>'<button data-k="'+i.id+'" class="'+(i.id===nqCs?'on':'')+(co?' co':'')+'"><img src="'+withVer(i.icon)+'" alt=""><b>'+i.name+'</b><small>'+WT_N[i.def.wt]+(i.def.el?' · '+kElN(i.def):'')+'</small><em class="'+(co?'':hop?'h':'k')+'">'+(co?'Đã có':hop?'Hợp linh căn':'Thiếu linh căn')+'</em></button>').join('')+'</div><div class="nqcd">'+(s?'<p><b>'+s.name+'</b> · '+s.def.eff+'</p><button class="go">Lấy cuốn này</button>':'<p>Chạm một cuốn để xem. Chỉ được lấy một, chọn rồi không đổi lại.</p>')+'</div></div>'}
nqC.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('dkpx')){nqC.hidden=true;return}if(b.dataset.k){const y=nqC.querySelector('.nqcl').scrollTop;nqCs=b.dataset.k;SFX.play('step');nqChon();nqC.querySelector('.nqcl').scrollTop=y;return}
 if(!b.classList.contains('go')||!nqCs)return;const it=ITEMS[nqCs];if(!b.dataset.ok){b.dataset.ok=1;b.textContent=hasEls(it.def)?'Chạm lần nữa để lấy':'Bạn thiếu linh căn này, vẫn lấy?';return}if(!invTake('ruong-chon',1))return;invPut(it.id,1);nqC.hidden=true;nqCs='';charPanel.refresh();saveNow();nqHien([[it.id,1]],'Hắc Long Bảo Rương')});
{const _=usePill;usePill=function(id,...a){if(id==='ruong-chon'){charPanel.close();nqCs='';nqChon();nqC.hidden=false;SFX.play('voidOpen');return false}return _(id,...a)}}
