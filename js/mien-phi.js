// CÔNG PHÁP MIỄN PHÍ (tạm thời): mọi sách công pháp, kể cả Huyền Giai, kết ấn, bị động, nhận không ở Lão Thủ Thư; lĩnh ngộ không tốn Tổ Huyết.
// Vẫn cần đúng cảnh giới và linh căn. Đang miễn phí thì sách không bán lại được. Muốn thu phí lại: đổi CP_FREE thành 0, giá cũ tự trở về.
const CP_FREE=1;function cpFree(){return CP_FREE}
if(CP_FREE)for(const it of KPS.concat(LT_SACH,Object.keys(BDCP).map(k=>ITEMS['bd-'+k]))){it.price=0;it.sell=0;it.sub=it.sub.map(([a,b])=>a==='Giá'?[a,'Miễn phí']:a==='Lĩnh ngộ tốn'?[a,'Miễn phí']:a==='Nguồn'?[a,'Lão Thủ Thư (miễn phí), yêu thú Trúc Cơ']:[a,b])}
