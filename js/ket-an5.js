// KẾT ẤN TRUNG PHẨM, đợt 2: Thủy và Mộc, vẽ bằng khuôn A và B của ket-an4.js. Luật và số giống hệ Lôi (ket-an3.js).
const an5Eff=(c,k,h)=>'Tự chọn ba ấn Công, Khống, Hộ. Ấn đầu Công: '+c+' ×700%. Ấn đầu Khống: '+k+' ×520%. Ấn đầu Hộ: gọi '+h+' đánh giúp ×500%. Hai ấn sau cộng thêm hiệu quả, ba ấn giống nhau ra tuyệt kỹ';
Object.assign(AN3_TEN,{
 thuy:{c:'Thương Long Kích Hải',k:'Thâm Uyên Toàn Qua',h:'Giao Long Hộ Pháp',ccc:'Cửu Long Phiên Hải',kkk:'Long Vương Nộ Uyên',hhh:'Thương Long Giáng Thế'},
 moc:{c:'Cổ Thụ Giáng Căn',k:'Kinh Cức Mộc Lao',h:'Thanh Lộc Hộ Pháp',ccc:'Kiến Mộc Thông Thiên',kkk:'Vạn Mộc Phong Thiên',hhh:'Lộc Vương Giáng Thế'}});
anThem3({k:'long-uyen-an',n:'Long Uyên Phiên Hải Ấn',w:['Long','Uyên','Phiên','Hải'],el:'thuy',ic:110,ink:'#d6ecff',eff:an5Eff('thương long lao đầu xuống','vòi rồng nước cuốn cả vùng','giao long'),desc:'Vực sâu không đáy, vì đáy của nó là một con rồng đang ngủ.'},{chu:[7,4,3,0],R:170,rg:620});
anThem3({k:'than-moc-an',n:'Thần Mộc Thông Thiên Ấn',w:['Thần','Mộc','Thông','Thiên'],el:'moc',ic:111,ink:'#dcffd0',eff:an5Eff('rễ thần mộc đâm xuống, cổ thụ trồi lên','kén gai nhốt cả vùng','thanh lộc'),desc:'Hạt giống gieo ở đời trước, đời này chỉ việc gọi tên.'},{chu:[7,4,3,0],R:170,rg:620});
subBadgeReady(kpBooks);
Object.assign(AN4_ANH,{'long-uyen-an':['an-thuy-long','an-thuy-xoay','an-thuy-giao'],'than-moc-an':['an-moc-can','an-moc-lao','an-moc-loc']});
AN3_HE.thuy=an4A('thuy-long','thuy-xoay','thuy-giao',{day:.92,no:.91,thu:{bay:78,z:1.06}});
AN3_HE.moc=an4B('moc-can','moc-lao','moc-loc',{mui:.94,hoa:.85,hz:.74,rut:1});
