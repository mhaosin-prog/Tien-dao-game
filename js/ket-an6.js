// KẾT ẤN TRUNG PHẨM, đợt 3: Kim và Thổ, vẽ bằng khuôn A và B của ket-an4.js. Luật và số giống hệ Lôi (ket-an3.js).
Object.assign(AN3_TEN,{
 kim:{c:'Cự Kiếm Khai Thiên',k:'Kim Chung Phục Ma',h:'Kim Sư Hộ Pháp',ccc:'Vạn Kiếm Quy Tông',kkk:'Long Chung Chấn Thế',hhh:'Kim Sư Vương Giáng Thế'},
 tho:{c:'Vẫn Tinh Trụy Địa',k:'Sơn Nhạc Trấn Lao',h:'Thạch Tê Hộ Pháp',ccc:'Cửu Tinh Liên Trụy',kkk:'Sơn Thần Nộ Hống',hhh:'Tê Vương Giáng Thế'}});
anThem3({k:'thien-kiem-an',n:'Thiên Kiếm Phục Ma Ấn',w:['Thiên','Kiếm','Phục','Ma'],el:'kim',ic:112,ink:'#ffeebc',eff:an5Eff('cự kiếm chém đôi mặt đất','chuông vàng úp xuống cả vùng','kim sư'),desc:'Kiếm chưa rơi, đất đã tự nứt ra nhường đường.'},{chu:[7,4,3,0],R:170,rg:620});
anThem3({k:'ban-son-an',n:'Bàn Sơn Trấn Địa Ấn',w:['Bàn','Sơn','Trấn','Địa'],el:'tho',ic:113,ink:'#ffe8c8',eff:an5Eff('thiên thạch rơi xuống','núi đá khép lại nhốt cả vùng','thạch tê'),desc:'Dời núi không khó. Khó là bảo ngọn núi đứng yên lên đầu kẻ khác.'},{chu:[7,4,3,0],R:170,rg:620});
subBadgeReady(kpBooks);
Object.assign(AN4_ANH,{'thien-kiem-an':['an-kim-kiem','an-kim-chung','an-kim-su'],'ban-son-an':['an-tho-thach','an-tho-nui','an-tho-te']});
AN3_HE.kim=an4B('kim-kiem','kim-chung','kim-su',{mui:.97,hoa:.8,hz:.84,up:1,lac:.075});
AN3_HE.tho=an4A('tho-thach','tho-nui','tho-te',{day:.83,no:.92,vg:.825,nz:.82});
