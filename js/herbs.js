// Dược liệu: Nhất Phẩm 50 loại, Nhị Phẩm 40 loại, Tam Phẩm 12 loại (ảnh assets/herbs/n1-xx, n2-xx, n3-xx). Nguyên liệu luyện đan (Đan Lão – sắp có).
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
 ['Điện Quang Thảo','Lôi · Tỉnh thần','Cỏ lá gấp khúc như tia chớp, chạm vào tê đầu ngón tay.'],
 ['Điện Vân Quả','Lôi · Kích phát','Quả tím vân vàng như sấm chạy, ăn vào người nóng ran, máu chảy nhanh.'],
 ['Lôi Duẩn','Lôi · Cường cân','Măng tím nhú lên sau trận mưa giông, giúp gân cốt săn chắc.'],
 ['Hướng Dương Hoa','Quang · Ôn dương','Hoa luôn quay về mặt trời, tích dương khí trong nhụy.'],
 ['Bồ Công Anh','Quang · Thanh tán','Bông trắng theo gió, hoa vàng tan ứ, giải nhiệt.'],
 ['Kim Cúc','Quang · Minh mục','Cúc vàng nhiều cánh, sáng mắt, thanh đầu óc.'],
 ['Tuyết Nhĩ','Băng · Nhuận phế','Nấm tai trắng xốp như tuyết, mát phổi, dưỡng nhan.'],
 ['Hàn Mai','Băng · Tĩnh tâm','Cành mai nở giữa tuyết, hương lạnh giúp tâm lặng như nước.'],
 ['Ô Đầu','Ám · Đại độc','Hoa xanh đen hình mũ, độc mạnh. Lấy độc trị độc phải thật khéo tay.'],
 ['Mạn Đà La','Ám · Mê hồn','Hoa loa kèn tím, ngửi lâu sinh ảo giác. Luyện đan an thần cần rất ít.'],
 ['Hắc Đậu','Ám · Bổ thận','Đậu đen bóng trong vỏ xanh, bổ thận, giải độc nhẹ.'],
 ['Thiết Bì Thảo','Kim · Hộ thể','Cỏ lá xám cứng như sắt, giúp da thịt dày chắc.'],
 ['Ngân Hạnh Diệp','Kim · Thông mạch','Lá vàng hình quạt, giúp khí huyết thông suốt.'],
 ['Đồng Tiền Thảo','Kim · Bài độc','Cỏ bò lá tròn như đồng tiền, đẩy độc ra ngoài.'],
 ['Hà Diệp','Thủy · Thanh thử','Lá sen đọng nước, giải nóng, nhẹ người.'],
 ['Lam Tảo','Thủy · Nhu kiên','Tảo xanh lam trong đầm sâu, làm mềm khối kết trong kinh mạch.'],
 ['Hỏa Tiêu','Hỏa · Phát tán','Ớt đỏ cay xé, đẩy hàn khí ra khỏi người.'],
 ['Hà Thủ Ô','Thổ · Dưỡng huyết','Củ đỏ nâu sần sùi, dưỡng huyết, giữ tóc đen.'],
 ['Sơn Dược','Thổ · Kiện tì','Củ dài ruột trắng, bồi bổ tì vị, tính hiền.'],
 ['Trúc Diệp Thanh','Mộc · Thanh tâm','Lá trúc non, thanh tâm, trừ phiền.'],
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
 ['Tử Điện Hoa','Lôi · Tụ lôi','Hoa gai tím, tia điện chạy giữa các cánh. Dẫn lôi khí vào thân.'],
 ['Lôi Văn Diệp','Lôi · Thông mạch','Lá lam lớn, gân lá vàng như sét, giúp linh khí chạy nhanh.'],
 ['Lôi Linh Tử','Lôi · Bạo','Hạt vàng nổ lách tách trong vỏ, thêm vào đan thì dược lực bộc phát.'],
 ['Oanh Lôi Chi','Lôi · Bồi nguyên','Linh chi hình san hô tím lam, mọc trên gốc cây từng bị sét đánh.'],
 ['Nhật Diệu Hoa','Quang · Thuần dương','Hoa hình mặt trời, ban đêm vẫn ấm. Xua tan âm tà.'],
 ['Nguyệt Kiến Thảo','Quang · Tịnh hồn','Cỏ bạc nở một đoá trăng khuyết, chỉ hé dưới ánh trăng.'],
 ['Quang Minh Quả','Quang · Khai tâm','Quả lồng đèn vàng trong suốt, lõi phát sáng, soi rõ tâm cảnh.'],
 ['Bạch Linh Lan','Quang · An hồn','Chuông hoa trắng ngân khẽ khi có gió, vỗ về hồn phách.'],
 ['Thiên Sơn Tuyết Liên','Băng · Hồi sinh','Sen trắng trên đỉnh tuyết, trăm năm một đoá, cứu người sắp chết.'],
 ['Băng Phách Quả','Băng · Trấn hoả','Quả trong như pha lê, lạnh thấu xương, trấn áp hoả độc.'],
 ['Huyền Sương Đằng','Băng · Phong mạch','Dây leo treo đầy băng nhũ, giữ cho dược lực không tan.'],
 ['Bỉ Ngạn Hoa','Ám · Dẫn hồn','Hoa đỏ nở bên bờ sinh tử, hoa và lá không bao giờ gặp nhau.'],
 ['Quỷ Diện Cô','Ám · Kịch độc','Mũ nấm có hình mặt quỷ. Độc tính mạnh, dược tính cũng mạnh.'],
 ['Dạ Nhãn Quả','Ám · Khai nhãn','Quả đen có một con mắt tím, ăn vào nhìn thấu bóng tối.'],
 ['Kim Cương Đằng','Kim · Hộ thể','Dây vàng gai nhọn, cứng hơn sắt, giúp da thịt đao chém khó vào.'],
 ['Huyền Thiết Mộc','Kim · Trọng cốt','Gỗ đen nặng như sắt, vân bạc, tôi xương cốt thêm nặng thêm chắc.'],
 ['Thủy Nguyệt Quả','Thủy · Dưỡng linh','Quả hình giọt nước, bên trong sóng nước chuyển động không ngừng.'],
 ['San Hô Thảo','Thủy · Nhu mạch','Cỏ hình san hô mọc dưới đầm sâu, làm kinh mạch mềm dẻo.'],
 ['Dung Nham Quả','Hỏa · Bạo liệt','Vỏ đen nứt, dung nham chảy bên trong. Dược lực hung mãnh.'],
 ['Hỏa Tủy Căn','Hỏa · Luyện tủy','Rễ già ruột cháy âm ỉ trăm năm không tắt, luyện tủy hoán huyết.'],
 ['Thạch Nhũ Cô','Thổ · Kiên thể','Nấm đá mọc tinh thạch hổ phách, giúp thân thể vững như núi.'],
 ['Huyền Hoàng Hồ Lô','Thổ · Nạp khí','Bầu vàng tự có vân xoáy, chứa được linh khí đất trời.'],
 ['Vạn Niên Thanh','Mộc · Diên thọ','Lá xanh quanh năm, quả đỏ, kéo dài sinh cơ.'],
 ['Thanh Đế Nha','Mộc · Sinh cơ','Mầm non xanh ngọc phát sáng, sức sống tràn trề, thịt da mau liền.'],
];
// Tam Phẩm: không trồng được, không ai bán. Cả thiên hạ mỗi lúc chỉ có một gốc (linhhon.js).
const HERB_N3=[
 ['Cửu Diệp Kim Liên','Kim · Tố thể','Sen vàng chín cánh cứng như kim loại, tái tạo thân thể.'],
 ['Hoàng Long Căn','Thổ · Long mạch','Rễ tự mọc thành hình rồng, hút khí địa mạch ngàn năm.'],
 ['Phượng Huyết Quả','Hỏa · Niết bàn','Quả đỏ bọc trong lông lửa, truyền rằng nơi phượng hoàng nhỏ máu.'],
 ['Cửu U Minh Liên','Ám · Thôn phệ','Sen đen, giữa nhụy cháy ngọn lửa tím lạnh, nuốt mọi ánh sáng.'],
 ['Thiên Lôi Trúc','Lôi · Độ kiếp','Trúc vàng tím sống qua nhiều lần thiên lôi, sét vẫn quấn quanh thân.'],
 ['Đại Nhật Kim Quỳ','Quang · Chí dương','Hoa mang một mặt trời nhỏ, tà ma không dám lại gần.'],
 ['Băng Tinh Lan','Băng · Tuyệt hàn','Lan kết hoàn toàn bằng huyền băng, trong suốt không tì vết.'],
 ['Long Châu Thảo','Thủy · Ngưng châu','Cỏ hình rồng xanh ôm một viên linh châu.'],
 ['Bồ Đề Chi','Mộc · Ngộ đạo','Cành bồ đề quả ngọc, ngồi dưới gốc dễ sáng tỏ đạo lý.'],
 ['Thất Khiếu Linh Lung Quả','Mộc · Khai khiếu','Quả ngọc có bảy lỗ sáng, cộng hưởng với pháp khiếu trong người.'],
 ['Hoàn Hồn Thảo','Ám · Dưỡng hồn','Cỏ mờ như khói, giữ cho hồn phách không tan.'],
 ['Linh Nhũ Chi','Thủy · Hoá dịch','Linh chi trắng nhỏ xuống từng giọt linh nhũ đặc, giúp linh dịch thêm dày.'],
];
const HERBS=[];
// giá trị gốc V: Nhất Phẩm 10–22, Nhị Phẩm 60–120. Dược Lão bán dược liệu giá V, thu mua 50% V;
// hạt giống bán ~35% V, thu mua 40% giá hạt → mua hạt về trồng lời (2–3 cây/ô), hái ngoài hoang dã lời nhất (không tốn vốn).
// giá dược liệu (linh thạch): Nhất Phẩm 2–7, Nhị Phẩm 25–45. Dược Lão bán đúng giá, thu mua 60%.
const HERB_V1=[2,3,4,4,4,3,3,4,4,2,4,2,3,5,7,5,4,4,4,4,5,5,4,4,4,4,4,4,4,6, 5,5,6,3,3,4,6,6,4,5,3,4,4,3,3,3,3,5,4,3],
 HERB_V2=[40,30,45,32,28,28,25,35,30,32,38,35,45,30,28,28, 34,30,32,38,36,34,40,30,45,38,32,40,34,36,32,34,40,32,36,36,34,42,36,42],
 HERB_V3=[190,200,220,220,210,210,200,220,190,260,240,240];
const DL_HERBS=['n1-01','n1-03','n1-04','n1-05','n1-08','n1-10','n1-11','n1-12','n1-13','n1-16','n1-19','n1-26','n1-36','n1-45','n1-48','n1-50'];   // Dược Lão bán 16 vị thông dụng
function addHerbs(list,g,pre){list.forEach(([name,tinh,desc],i)=>{const id='duoc-'+pre+'-'+String(i+1).padStart(2,'0'),V=({n1:HERB_V1,n2:HERB_V2,n3:HERB_V3})[pre][i];
 const it={id,name,cat:'lieu',type:'Dược liệu',grp:'Dược Liệu',grade:g,icon:'assets/herbs/'+pre+'-'+String(i+1).padStart(2,'0')+'.png',
  main:['Dược tính',tinh],sub:[['Phẩm cấp',g],['Giá thu mua','💎 '+Math.max(1,Math.round(V*.6))],['Công dụng','Luyện đan']],sec2:'✦ Thông tin',desc,V,price:V,sell:Math.max(1,Math.round(V*.6)),dl:1};
 ITEMS[id]=it;HERBS.push(it)})}
addHerbs(HERB_N1,'Nhất Phẩm','n1');addHerbs(HERB_N2,'Nhị Phẩm','n2');addHerbs(HERB_N3,'Tam Phẩm','n3');
// Hạt giống: 78 loại trồng được (nấm, Lôi Kích Mộc, Thiên Tinh Quả không có hạt). Ảnh assets/seeds/s-01..78.
const SEED_OF=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,17,18,19,20,21,22,23,24,25,26,27,28,29,30].map(i=>'n1-'+String(i).padStart(2,'0')),
 ...[1,2,4,5,6,7,9,10,12,14,15,16].map(i=>'n2-'+String(i).padStart(2,'0')),
 // thêm về sau: nối vào cuối để số ảnh hạt cũ không đổi (nấm và gỗ không có hạt)
 ...[31,32,33,34,35,36,38,39,40,41,42,43,44,45,46,47,48,49,50].map(i=>'n1-'+i),...[17,18,19,21,22,23,24,25,26,27,28,30,31,33,34,35,36,38,39,40].map(i=>'n2-'+i)];
const SEEDS=[];
SEED_OF.forEach((hk,i)=>{const h=ITEMS['duoc-'+hk],id='hat-'+hk,g=h.grade,pr=Math.max(1,Math.round(h.V*(g==='Nhất Phẩm'?.5:.4)))   // hạt giống: Nhất 50% giá dược liệu, Nhị 40% → trồng rồi bán vẫn lời
  ,sl=Math.max(1,Math.round(pr*.4));
 const it={id,name:'Hạt '+h.name,cat:'giong',type:'Hạt giống',grp:'Hạt Giống',grade:g,icon:'assets/seeds/s-'+String(i+1).padStart(2,'0')+'.png',herb:h.id,
  main:['Thu hoạch',h.name],sub:[['Phẩm cấp',g],['Trồng ở','Ruộng Gia Viên (đất đã sới)'],['Thời gian chín',g==='Nhị Phẩm'?'15 phút (tưới: 7,5 phút)':'6 phút (tưới: 3 phút)']],sec2:'✦ Thông tin',price:pr,sell:sl,dl:1,
  desc:'Hạt giống '+h.name+'. Gieo xuống ô đất đã sới ở ruộng Gia Viên. Cây tự lớn, tưới nước thì lớn nhanh gấp đôi. Thu hoạch được '+(g==='Nhị Phẩm'?'1–2':'2–3')+' cây, có khi được lại hạt.'};
 ITEMS[id]=it;SEEDS.push(it)});
const DL_SEEDS=SEEDS.filter(it=>it.grade==='Nhất Phẩm');   // Dược Lão bán toàn bộ hạt Nhất Phẩm
