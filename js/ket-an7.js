// KẾT ẤN TRUNG PHẨM, đợt 4: Quang và Ám, vẽ bằng khuôn B của ket-an4.js. Luật và số giống hệ Lôi (ket-an3.js).
Object.assign(AN3_TEN,{
 quang:{c:'Thánh Kiếm Tài Quyết',k:'Quang Minh Thiên Lao',h:'Bạch Hạc Hộ Pháp',ccc:'Thiên Dực Thần Phạt',kkk:'Đại Nhật Tịnh Thế',hhh:'Tiên Hạc Giáng Thế'},
 am:{c:'Ma Trảo Liệt Không',k:'Vạn Hồn Uyên',h:'Hắc Báo Hộ Pháp',ccc:'Ma Thần Trích Tinh',kkk:'Quỷ Vương Xuất Thế',hhh:'Dạ Báo Vương Giáng Thế'}});
anThem3({k:'thanh-quang-an',n:'Thánh Quang Tịnh Thế Ấn',w:['Thánh','Quang','Tịnh','Thế'],el:'quang',ic:114,ink:'#fff8dc',eff:an5Eff('thánh kiếm giáng xuống','lồng ánh sáng nhốt cả vùng','bạch hạc'),desc:'Ánh sáng không phán xét ai. Nó chỉ cho thấy ai đang đứng trong bóng tối.'},{chu:[7,4,3,0],R:170,rg:620});
anThem3({k:'thon-thien-an',n:'Ma La Thôn Thiên Ấn',w:['Ma','La','Thôn','Thiên'],el:'am',ic:115,ink:'#ecd8ff',eff:an5Eff('ma trảo xé không gian chụp xuống','vực oan hồn nuốt cả vùng','hắc báo'),desc:'Nhìn vào vực quá lâu, vực sẽ đưa tay ra bắt.'},{chu:[7,4,3,0],R:170,rg:620});
subBadgeReady(kpBooks);
Object.assign(AN4_ANH,{'thanh-quang-an':['an-quang-kiem','an-quang-long','an-quang-hac'],'thon-thien-an':['an-am-trao','an-am-vuc','an-am-bao']});
AN3_HE.quang=an4B('quang-kiem','quang-long','quang-hac',{mui:.97,hoa:.8,hz:.84,up:1,lac:.05,thu:{bay:92,z:1.06}});
AN3_HE.am=an4B('am-trao','am-vuc','am-bao',{mui:.96,hoa:.8,hz:.74,lo:.91,ln:.9});
