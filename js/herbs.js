// Dược liệu: Nhất Phẩm 30 loại, Nhị Phẩm 16 loại (ảnh assets/herbs/n1-xx, n2-xx). Nguyên liệu luyện đan (Đan Lão – sắp có).
// [tên, dược tính, mô tả ngắn]
const HERB_N1=[
 ['Ngưng Khí Thảo','Ôn hoà · Tụ khí','Cỏ mọc nơi linh khí dày, lá vương chút ánh sáng. Vị thuốc nền của hầu hết đan dược nhập môn.'],
 ['Thanh Linh Diệp','Mộc · Thanh nhiệt','Lá xanh mỏng, gân sáng, giúp thanh tâm, làm dịu linh khí hỗn loạn.'],
 ['Hồi Xuân Thảo','Mộc · Hồi phục','Cây nhỏ nở nụ hồng, dùng chữa thương, hồi phục sinh lực.'],
 ['Bạch Truật Căn','Thổ · Bổ khí','Rễ trắng nhiều sợi, bồi bổ nguyên khí, kiện tì vị.'],
 ['Hoàng Tinh','Thổ · Bổ khí','Củ vàng sần sùi, ăn sống cũng no, người tu tiên dùng để bồi bổ thân thể.'],
 ['Xích Diệp Thảo','Hỏa · Hoạt huyết','Lá đỏ nhọn, tính nóng, giúp máu huyết lưu thông.'],
 ['Tử Tô Diệp','Mộc · Giải độc','Lá tía thơm nồng, giải độc, trừ hàn khí.'],
 ['Ngân Hoa','Kim · Thanh tâm','Hoa nhỏ màu bạc, hương thanh, giúp tâm thần an định khi tu luyện.'],
 ['Kim Ngân Hoa','Kim · Giải độc','Hoa vàng trắng mọc thành chùm, thanh nhiệt giải độc.'],
 ['Cam Thảo','Thổ · Điều hoà','Rễ ngọt, điều hoà dược tính, thường thêm vào để các vị thuốc không xung khắc.'],
 ['Đương Quy','Mộc · Bổ huyết','Rễ nâu nhiều nhánh, bổ huyết, dưỡng kinh mạch.'],
 ['Bạc Hà','Mộc · Tỉnh thần','Lá mát lạnh, giúp đầu óc tỉnh táo.'],
 ['Ngải Diệp','Hỏa · Ôn kinh','Bó lá ngải xám xanh, tính ấm, xua hàn khí khỏi kinh mạch.'],
 ['Hắc Chi','Ám · An thần','Nấm nhỏ màu nâu sẫm mọc nơi ẩm tối, an thần dưỡng tâm.'],
 ['Hồng Chi','Hỏa · Bồi nguyên','Linh chi non màu đỏ, bồi bổ nguyên khí, kéo dài thọ nguyên.'],
 ['Phục Linh','Thổ · Lợi thủy','Khối nấm trắng mọc dưới gốc tùng, kiện tì, an thần.'],
 ['Thạch Hộc','Thủy · Dưỡng âm','Thân lan có đốt, mọc bám vách đá, dưỡng âm sinh tân.'],
 ['Bách Hợp','Kim · Nhuận phế','Củ hoa bách hợp trắng, nhuận phế, an thần.'],
 ['Liên Tử','Thủy · Dưỡng tâm','Hạt sen, dưỡng tâm, giúp ngủ yên và tĩnh tâm khi nhập định.'],
 ['Tử Lan Hoa','Mộc · Dưỡng thần','Hoa lan tím, hương thơm dịu, dưỡng thần thức.'],
 ['Băng Tâm Thảo','Băng · Thanh lương','Cỏ phủ sương giá, tính lạnh, áp chế hỏa độc.'],
 ['Hỏa Vân Thảo','Hỏa · Ôn dương','Lá cam hình ngọn lửa, tính nóng, bổ dương khí.'],
 ['Thanh Đằng','Mộc · Thư cân','Dây leo xanh cuộn tròn, giúp gân cốt mềm dẻo.'],
 ['Địa Long Căn','Thổ · Thông lạc','Rễ xoắn như giun đất, thông kinh lạc.'],
 ['Thổ Linh Quả','Thổ · Bổ khí','Quả hạch nâu chắc, chứa chút thổ linh khí.'],
 ['Chu Quả','Hỏa · Bổ huyết','Chùm quả đỏ mọng, bổ huyết, ăn vào ấm người.'],
 ['Thanh Mộc Quả','Mộc · Sinh cơ','Quả xanh tròn, chứa mộc linh khí, giúp vết thương mau lành.'],
 ['Ngọc Lộ Thảo','Thủy · Thanh nhuận','Cỏ đọng giọt sương lớn, sương ấy là tinh hoa thủy khí.'],
 ['Sương Diệp','Băng · Thanh nhiệt','Lá xám viền sương trắng, tính mát.'],
 ['Dạ Minh Thảo','Ám · Minh mục','Cỏ sẫm, đêm xuống đầu lá phát sáng xanh, sáng mắt.'],
];
const HERB_N2=[
 ['Huyết Sâm','Hỏa · Đại bổ khí huyết','Nhân sâm đỏ hình người, đại bổ khí huyết, quý hiếm.'],
 ['Bạch Ngọc Sâm','Thủy · Dưỡng âm','Sâm trắng như ngọc, mát lành, dưỡng âm bổ phế.'],
 ['Tử Kim Chi','Kim · Bồi nguyên','Linh chi tím viền vàng, bồi bổ nguyên khí, thọ nguyên tăng thêm.'],
 ['Thất Diệp Liên','Mộc · Tịnh tâm','Sen bảy lá, hương thanh tịnh, giúp đột phá bình cảnh.'],
 ['Hàn Băng Hoa','Băng · Hàn','Hoa kết tinh như băng, chỉ nở nơi giá lạnh. Nguyên liệu đan dược hệ Băng.'],
 ['Xích Viêm Hoa','Hỏa · Liệt','Hoa đỏ cam như ngọn lửa, cầm lâu nóng tay. Nguyên liệu đan dược hệ Hỏa.'],
 ['Kim Tuyến Thảo','Kim · Rèn cốt','Cỏ có sợi vàng óng, giúp tôi luyện xương cốt.'],
 ['Ngọc Tủy Chi','Mộc · Tẩy tủy','Nấm trong như ngọc bích, tẩy tủy phạt mao.'],
 ['Long Tu Thảo','Thủy · Cường thân','Cỏ dài cong như râu rồng, tương truyền mọc nơi giao long từng ngủ.'],
 ['Phượng Vĩ Diệp','Hỏa · Niết bàn','Lá rực rỡ như lông đuôi phượng, sinh cơ dồi dào.'],
 ['Lôi Kích Mộc','Lôi · Bạo','Cành cây bị thiên lôi đánh trúng, còn lưu lôi lực. Nguyên liệu đan dược hệ Lôi.'],
 ['U Hồn Hoa','Ám · Dưỡng hồn','Hoa tím sẫm toả khói mờ, dưỡng thần hồn. Nguyên liệu đan dược hệ Ám.'],
 ['Thiên Tinh Quả','Kim · Khai trí','Quả lấp lánh như sao trời, giúp ngộ tính tăng tiến.'],
 ['Bích Thủy Liên','Thủy · Tụ linh','Sen xanh biếc đọng nước, tụ thủy linh khí. Nguyên liệu đan dược hệ Thủy.'],
 ['Thổ Tinh Căn','Thổ · Kiên cố','Rễ vàng nâu phát quang, chứa thổ tinh, giúp thân thể vững chắc.'],
 ['Tử Vân Đằng','Mộc · Linh động','Dây leo tím lá hình mây, giúp linh khí vận chuyển linh hoạt.'],
];
const HERBS=[];
// giá trị gốc V: Nhất Phẩm 10–22, Nhị Phẩm 60–120. Dược Lão bán dược liệu giá V, thu mua 50% V;
// hạt giống bán ~35% V, thu mua 40% giá hạt → mua hạt về trồng lời (2–3 cây/ô), hái ngoài hoang dã lời nhất (không tốn vốn).
// giá dược liệu (linh thạch): Nhất Phẩm 2–7, Nhị Phẩm 25–45. Dược Lão bán đúng giá, thu mua 60%.
const HERB_V1=[2,3,4,4,4,3,3,4,4,2,4,2,3,5,7,5,4,4,4,4,5,5,4,4,4,4,4,4,4,6],
 HERB_V2=[40,30,45,32,28,28,25,35,30,32,38,35,45,30,28,28];
const DL_HERBS=['n1-01','n1-03','n1-04','n1-05','n1-08','n1-10','n1-11','n1-12','n1-13','n1-16','n1-19','n1-26'];   // Dược Lão bán 12 vị thông dụng
function addHerbs(list,g,pre){list.forEach(([name,tinh,desc],i)=>{const id='duoc-'+pre+'-'+String(i+1).padStart(2,'0'),V=(pre==='n1'?HERB_V1:HERB_V2)[i];
 const it={id,name,cat:'lieu',type:'Dược liệu',grp:'Dược Liệu',grade:g,icon:'assets/herbs/'+pre+'-'+String(i+1).padStart(2,'0')+'.png',
  main:['Dược tính',tinh],sub:[['Phẩm cấp',g],['Giá thu mua','💎 '+Math.max(1,Math.round(V*.6))],['Công dụng','Luyện đan']],sec2:'✦ Thông tin',desc,V,price:V,sell:Math.max(1,Math.round(V*.6)),dl:1};
 ITEMS[id]=it;HERBS.push(it)})}
addHerbs(HERB_N1,'Nhất Phẩm','n1');addHerbs(HERB_N2,'Nhị Phẩm','n2');
// Hạt giống: 39 loại trồng được (nấm, Lôi Kích Mộc, Thiên Tinh Quả không có hạt). Ảnh assets/seeds/s-01..39.
const SEED_OF=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,17,18,19,20,21,22,23,24,25,26,27,28,29,30].map(i=>'n1-'+String(i).padStart(2,'0')),
 ...[1,2,4,5,6,7,9,10,12,14,15,16].map(i=>'n2-'+String(i).padStart(2,'0'))];
const SEEDS=[];
SEED_OF.forEach((hk,i)=>{const h=ITEMS['duoc-'+hk],id='hat-'+hk,g=h.grade,pr=Math.max(1,Math.round(h.V*(g==='Nhất Phẩm'?.5:.4)))   // hạt giống: Nhất 50% giá dược liệu, Nhị 40% → trồng rồi bán vẫn lời
  ,sl=Math.max(1,Math.round(pr*.4));
 const it={id,name:'Hạt '+h.name,cat:'giong',type:'Hạt giống',grp:'Hạt Giống',grade:g,icon:'assets/seeds/s-'+String(i+1).padStart(2,'0')+'.png',herb:h.id,
  main:['Thu hoạch',h.name],sub:[['Phẩm cấp',g],['Trồng ở','Ruộng Gia Viên (đất đã sới)'],['Thời gian chín',g==='Nhị Phẩm'?'15 phút (tưới: 7,5 phút)':'6 phút (tưới: 3 phút)']],sec2:'✦ Thông tin',price:pr,sell:sl,dl:1,
  desc:'Hạt giống '+h.name+'. Gieo xuống ô đất đã sới ở ruộng Gia Viên. Cây tự lớn, tưới nước thì lớn nhanh gấp đôi. Thu hoạch được '+(g==='Nhị Phẩm'?'1–2':'2–3')+' cây, có khi được lại hạt.'};
 ITEMS[id]=it;SEEDS.push(it)});
const DL_SEEDS=SEEDS.filter(it=>it.grade==='Nhất Phẩm');   // Dược Lão bán toàn bộ hạt Nhất Phẩm
