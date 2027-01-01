// GIÁ CÔNG PHÁP. Hoàng Giai (cả sách Luyện Thể) bán lấy Linh Thạch. Huyền Giai, kết ấn, bị động: còn miễn phí để thử, lĩnh ngộ không tốn Tổ Huyết (CP_FREE=0 thì thu lại).
const CP_FREE=1;function cpFree(){return CP_FREE}
if(CP_FREE)for(const it of KPS.filter(i=>i.def.hg).concat(Object.keys(BDCP).map(k=>ITEMS['bd-'+k]))){it.price=0;it.sell=0;it.sub=it.sub.map(([a,b])=>a==='Giá'?[a,'Miễn phí']:a==='Lĩnh ngộ tốn'?[a,'Miễn phí']:a==='Nguồn'?[a,'Yêu thú Trúc Cơ']:[a,b])}
// Mốc thu nhập đo bằng máy chơi, tính cả đồ bán được: Tầng 1–3 khoảng 800 mỗi giờ, Tầng 4–9 khoảng 2.000–2.800, Trúc Cơ trên 20.000.
const CPG={'Hoàng Giai Hạ Phẩm':200,'Hoàng Giai Trung Phẩm':900,'Hoàng Giai Thượng Phẩm':3600},CPG_CB=['co-so-kiem','thiet-thuong','thiet-quyen'];
{const dat=(it,g)=>{it.price=g;it.sell=Math.round(g*.15);it.sub=it.sub.map(r=>r[0]==='Giá'?['Giá','💎 '+g.toLocaleString('vi')]:r)};
 for(const it of KPS)if(!it.def.hg)dat(it,CPG_CB.includes(it.def.k)?80:CPG[it.grade]);
 for(const it of LT_SACH)dat(it,it.def.bp?500:it.def.gr?3600:300)}
// phù, trận kỳ Nhất Phẩm dùng được ngay: giá đủ cao hơn giá thu mua để không mua đi bán lại được
for(const d of PHU_DEF)for(const q of [0,1]){const it=ITEMS[phuId(d.k,q,1,0)];if(it&&it.sell)Object.defineProperty(it,'price',{get(){return Math.round(this.sell*.3)*10},enumerable:true,configurable:true})}
for(const d of TRF)for(const q of [0,1]){const it=ITEMS[trId(d.k,q,1)];if(it&&it.sell)it.price=Math.round(it.sell*.18)*10}
// phôi pháp khí: của hiếm
for(const k in PK_LOAI){const it=ITEMS['pk-'+k];it.price=1800;it.sell=360}
// đồ nghề Phù, Trận: bán ở Thiên Cơ Thành
for(const id of ['phu-an','lps-book','phu-but-1','phu-but-2','phu-but-3','phu-giay','phu-giay-2','phu-giay-3','phu-chusa','tran-ban','lts-book','khac-dao','tran-thach',...PHU_DEF.map(d=>'pdt-'+d.k),...TRF.map(d=>'tdt-'+d.k)]){const it=ITEMS[id];if(it&&it.sub)it.sub=it.sub.map(r=>/Thương Nhân|Lão Thủ Thư/.test(r[1])?[r[0],(/^(phu|lps|pdt)/.test(id)?'Phù Các':'Trận Các')+' ở Thiên Cơ Thành']:r)}
