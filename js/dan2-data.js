// Đan Nhị Phẩm: 18 viên thường (3 vị Nhị Phẩm + 2 vị Nhất Phẩm) và 5 trân phẩm (thêm vị Tam Phẩm). Tác dụng ở dan2.js.
// Luật của game: đan không bao giờ cộng Tỷ Lệ CM và Sát Thương CM, hai chỉ số đó chỉ đến từ trang bị và tâm pháp.
const PILL_DEF2=[
 ['ngung-dich','Ngưng Dịch Đan',0,'Tu luyện',['Tu vi','+2.500'],0,0,'Linh dịch cô đặc thành đan. Uống vào nhận ngay 2.500 tu vi. Chỉ tu sĩ Trúc Cơ mới chịu nổi.'],
 ['tu-nguyen','Tụ Nguyên Đan',0,'Tu luyện',['Tu vi khi tu luyện','×2,5'],300,0,'Hút linh khí trời đất cuộn về như xoáy sao. Trong 300 giây, tu vi nhận được khi tu luyện ×2,5. Thay cho Tụ Khí Đan, không cộng dồn. Cần Trúc Cơ.'],
 ['khai-khieu','Khai Khiếu Đan',0,'Pháp khiếu',['Lần xung kích kế tiếp','1 tu vi phá 1,3'],600,0,'Lần xung kích pháp khiếu kế tiếp trong 10 phút, mỗi điểm tu vi phá được 1,3 điểm giới bích. Cần Trúc Cơ.'],
 ['co-khieu','Cố Khiếu Đan',0,'Pháp khiếu',['Giới bích nứt','không tự lành'],300,0,'Trong 300 giây, xung kích chưa vỡ thì vết nứt giữ nguyên, giới bích không tự lành 30%. Cần Trúc Cơ.'],
 ['cam-khieu','Cảm Khiếu Đan',0,'Pháp khiếu',['Lần dò kế tiếp','Cứng trở lên'],600,0,'Lần phát tán linh khí kế tiếp trong 10 phút chắc chắn dò ra giới bích từ Cứng trở lên. Cần Trúc Cơ.'],
 ['dai-hoan','Đại Hoàn Đan',0,'Hồi phục',['Hồi Sinh Lực','50%'],0,45,'Huyết sâm và tuyết liên hợp lại, hồi ngay 50% Sinh Lực tối đa.'],
 ['quy-nguyen','Quy Nguyên Đan',0,'Hồi phục',['Tự hồi Linh Khí','nhanh gấp 4'],120,0,'Nước chảy về nguồn: trong 120 giây, Linh Khí tự hồi nhanh gấp 4, kể cả lúc đang đánh.'],
 ['huyen-giap','Huyền Giáp Đan',0,'Hồi phục',['Khiên linh khí','đầy lại ngay'],0,60,'Mai rùa huyền thiết hộ thân, khiên linh khí đầy lại ngay lập tức. Cần Trúc Cơ.'],
 ['thanh-doc','Thanh Độc Đan',0,'Tịnh hóa',['Đan độc','−80'],0,30,'Lấy độc trị độc, giảm ngay 80 điểm đan độc. Bản thân không sinh đan độc.'],
 ['pha-chuong','Phá Chướng Đan',0,'Hồi phục',['Suy yếu','−15 phút'],0,0,'Rút ngắn 15 phút suy yếu sau khi đột phá thất bại.'],
 ['bao-linh','Bạo Linh Đan',0,'Chiến đấu',['Tấn Công','+30%'],120,0,'Dung nham chảy trong huyết mạch, Tấn Công tăng 30% trong 120 giây. Không cộng dồn với Cuồng Lực Đan.'],
 ['huyen-vu','Huyền Vũ Đan',0,'Chiến đấu',['Phòng Thủ','+45%'],120,0,'Quy xà trấn thể, Phòng Thủ tăng 45% trong 120 giây. Không cộng dồn với Thiết Bì Đan.'],
 ['loi-anh','Lôi Ảnh Đan',0,'Chiến đấu',['Tốc Độ','+45'],120,0,'Thân nhanh như chớp, Tốc Độ +45 trong 120 giây. Không cộng dồn với Khinh Thân Đan.'],
 ['van-phap','Vận Pháp Đan',0,'Chiến đấu',['Hồi chiêu công pháp','nhanh +45%'],120,0,'Pháp luân xoay chuyển, công pháp hồi chiêu nhanh hơn 45% trong 120 giây. Không cộng dồn với Thông Mạch Đan.'],
 ['ngu-phong','Ngự Phong Đan',0,'Chiến đấu',['Ngự kiếm','không tốn Linh Khí'],120,0,'Mượn sức gió nâng kiếm, trong 120 giây ngự kiếm phi hành không tốn Linh Khí. Cần Trúc Cơ.'],
 ['duong-hon','Dưỡng Hồn Đan',0,'Linh hồn',['Linh Hồn','+30'],600,0,'Hồn phách no đủ, Linh Hồn +30 trong 10 phút: luyện đan, luyện khí, vẽ phù đều vững tay hơn.'],
 ['thien-nhan','Thiên Nhãn Đan',0,'Linh hồn',['Tầm Linh Hồn Cảm Ứng','gấp đôi'],600,0,'Mở thiên nhãn, trong 10 phút tầm Linh Hồn Cảm Ứng xa gấp đôi. Cần Trúc Cơ.'],
 ['pha-canh','Phá Cảnh Đan',0,'Trân phẩm',['Tu vi','+10% thanh tu vi'],0,0,'Một thoáng ngộ đạo dưới gốc bồ đề: nhận ngay tu vi bằng 10% thanh của kỳ hiện tại. Cần Trúc Cơ.'],
 ['that-khieu','Thất Khiếu Đan',0,'Trân phẩm',['Mở thẳng','1 pháp khiếu'],0,0,'Dược lực tự tìm một giới bích từ Cứng trở xuống rồi phá thẳng, không tốn tu vi. Ưu tiên giới bích đã dò ra. Cần Trúc Cơ.'],
 ['dien-tho','Diên Thọ Đan',0,'Trân phẩm',['Thọ nguyên','+10 năm'],0,0,'Băng phong tuế nguyệt, thọ nguyên tăng thêm 10 năm. Cả đời chỉ hấp thu được 5 viên.'],
 ['co-co','Cố Cơ Đan',0,'Trân phẩm',['Đạo Cơ','lên 1 bậc'],0,0,'Đúc lại Đạo Cơ: Phàm lên Linh, Linh lên Địa. Không thể chạm tới Thiên Đạo Cơ. Cần Trúc Cơ.'],
 ['niet-ban','Niết Bàn Đan',0,'Trân phẩm',['Gục ngã','sống lại 50% Sinh Lực'],1800,0,'Trong 30 phút, nếu gục ngã trước yêu thú thì lập tức sống lại với 50% Sinh Lực, một lần. Không có tác dụng khi giao đấu với người.'],
 ['linh-dich','Linh Dịch Đan',0,'Trân phẩm',['Linh Khí tối đa','+1% vĩnh viễn'],0,0,'Linh nhũ thấm vào đan điền, Linh Khí tối đa tăng vĩnh viễn 1%. Cả đời chỉ hấp thu được 10 viên.'],
];
// vị thuốc: số = Nhất Phẩm (n1-xx), chữ = n2-xx / n3-xx
const DP_RECIPE2={
 'ngung-dich':['n2-14','n2-33','n2-38',45,46],'tu-nguyen':['n2-16','n2-13','n2-03',50,43],
 'khai-khieu':['n2-18','n2-11','n2-36',32,33],'co-khieu':['n2-27','n2-37','n2-15',49,42],'cam-khieu':['n2-23','n2-30','n2-22',36,31],
 'dai-hoan':['n2-01','n2-40','n2-25',48,37],'quy-nguyen':['n2-14','n2-02','n2-34',45,38],'huyen-giap':['n2-32','n2-31','n2-37',42,41],'thanh-doc':['n2-29','n2-26','n2-08',44,35],'pha-chuong':['n2-04','n2-24','n2-39',35,40],
 'bao-linh':['n2-35','n2-06','n2-19',47,39],'huyen-vu':['n2-15','n2-32','n2-07',49,41],'loi-anh':['n2-17','n2-20','n2-09',31,33],'van-phap':['n2-18','n2-16','n2-34',43,46],'ngu-phong':['n2-10','n2-09','n2-05',34,50],
 'duong-hon':['n2-12','n2-24','n2-22',40,38],'thien-nhan':['n2-30','n2-13','n2-21',36,34],
 'pha-canh':['n3-09','n2-04','n2-23','n2-33',1],'that-khieu':['n3-10','n2-19','n2-36','n2-08',44],'dien-tho':['n3-07','n2-03','n2-39','n2-02',48],
 'co-co':['n3-01','n3-02','n2-31','n2-07','n2-38'],'niet-ban':['n3-03','n2-10','n2-01','n2-28',15],'linh-dich':['n3-12','n2-26','n2-05','n2-27',37],
};
const DP_ALT={'pha-canh':['n3-09','n3-06'],'that-khieu':['n3-10','n3-05'],'dien-tho':['n3-07','n3-04'],'niet-ban':['n3-03','n3-11'],'linh-dich':['n3-12','n3-08']};   // vị Tam Phẩm thay thế được
