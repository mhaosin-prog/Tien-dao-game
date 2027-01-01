// CHƯƠNG BA "Căn Cơ Vững Như Núi": sư phụ chặn lại → xem căn cơ → mộc nhân → vác đá → mua thuốc ngâm → ngâm → rèn nốt → lên Tầng 2 → Thương Nhân, mua đan → bán đồ.
// P.nd: 40 ngồi tu tiếp · 41 xem bảng căn cơ · 42 mộc nhân · 43 vác đá nửa chừng · 44 gặp Dược Lão · 45 mua thuốc ngâm · 46 ngâm · 47 rèn nốt · 48 lên tầng · 49 gặp Thương Nhân · 50 mua Sinh Cơ Đan · 51 gặp Thợ Rèn · 52 bán đồ · 53 nhắn cuối · 100 xong chương ba.
// P.nd===99 là xong chương hai: nhân vật theo cốt truyện (P.ctr) thì tự sang 40. Nhân vật đã qua Tầng 3 thì bỏ qua chương này.
const CBA={cho:0,m0:null,yl:null,nhac:0},CB_BA=['tay','lung','chan'],CB_LD='dan-sinh-co';
const cbThieu=()=>CB_BA.filter(k=>ccThieu(k)>0),cbPt=k=>{const t=Math.max(.01,P.lv-ccHut(k));return Math.floor(Math.min(1,ltM(k)/t)*100)};
const cbGoiT=()=>INV.map(o=>o.id).find(k=>/^lt-goi-/.test(k)),cbYeu=()=>INV.filter(o=>ITEMS[o.id]&&ITEMS[o.id].cat==='yeu'&&ITEMS[o.id].sell).reduce((a,o)=>a+o.n,0);
const cbTien=n=>{if(stoneN()>=n)return false;lthThuong(100,'Sư phụ lén nhét cho');return true};   // tiêu hết tiền rồi thì sư phụ nhét cho một ít, khỏi kẹt
// ===== bảng căn cơ =====
const cbP=ndEl('cbP');cbP.addEventListener('pointerdown',e=>e.stopPropagation());
function cbBang(xong){const T=CB_BA.map(k=>[LTB[k],cbPt(k)]),n=T.filter(a=>a[1]<100).length;
 cbP.innerHTML='<div class="ccb"><h2>Căn cơ '+lvN(P.lv)+'</h2><p>'+(n?'Còn <b>'+n+' chỗ</b> chưa rèn đầy. Lên tầng lúc này thì phần thiếu mất luôn.':'Ba chỗ đều đã đầy. Căn cơ vững vàng.')+'</p><div class="ccl">'+T.map(([b,p])=>'<div class="'+(p<100?'th':'du')+'"><span>'+b.n+'<small>'+b.cs+'</small></span><u><i style="width:'+p+'%"></i></u><em>'+(p<100?p+'%':'đầy')+'</em></div>').join('')+'</div><div class="ccn"><button class="pri">Đã hiểu</button></div></div>';
 cbP.hidden=false;P.lock=1;SFX.play('step');const t=performance.now();cbP.querySelector('button').onclick=()=>{if(performance.now()-t<350)return;cbP.hidden=true;P.lock=0;eatClick();if(xong)xong()}}
// ===== cửa hàng: chỉ tới đúng món =====
function cbMua(tab,tim,nut){if($('shop').hidden)return null;const t=document.querySelector(tab?'#shTabs [data-t="'+tab+'"]':'#shTabs .ban');if(t&&!t.classList.contains('on'))return ndNut(t,tab?'Mục '+tab:'Mục Bán ra');
 const L=[...document.querySelectorAll('#shGrid .shthe')],e=L.find(x=>tim(x.querySelector('b').textContent));if(!e)return null;if(!e.classList.contains('on')){const g=$('shGrid').getBoundingClientRect(),r=e.getBoundingClientRect();if(r.bottom>g.bottom||r.top<g.top)e.scrollIntoView({block:'nearest'});return ndNut(e,'Chọn món này')}return ndNut('#shBuy',nut)}
const cbTap=(k,t)=>{const v=ltChoTap(k);return {t,d:[v.x+(v.ng?v.ng[0]:0),v.y+(v.ng?v.ng[1]:0)+34],r:60,n:ltGan&&ltGan.k===k&&!LTT?ndNut('#ltBtn',k==='tang'?'Ngâm thuốc':k==='lung'?'Vác đá lên':'Đeo đá vào'):null}};
// rèn một chỗ: chữ, chỗ cần tới, nút cần bấm
function cbRen(k){const p=' · '+cbPt(k)+'%';if(scene!=='home')return {t:'Về Gia Viên rèn thân thể',d:tdToi('home')};
 if(k==='tay')return {t:'Đánh mộc nhân rèn Tấn Công'+p,d:[DUM.x,DUM.y+46],r:34,n:LTT?ndNut('#ltNg','Đặt xuống'):Math.hypot(P.x-DUM.x,P.y-DUM.y)<95&&!(P.atk>0)&&CBA.dt>1.2?ndNut('#atk','Giữ để đánh'):null};
 if(LTT&&LTT.k===k)return {t:(k==='lung'?'Vác đá đi quanh sân, rèn Phòng Thủ':'Đeo đá chạy quanh sân, rèn Tốc Độ')+p,n:k==='chan'&&P.moving&&!P.run&&!runT?ndNut('#run','Chạy'):null};
 if(LTT)return {t:'Đặt đồ tập xuống đã',n:ndNut('#ltNg','Đặt xuống')};return cbTap(k,(k==='lung'?'Tới tảng đá, vác lên':'Tới vòng đá, đeo vào chân')+p)}
function cbBuoc(cp,nhan){const n=P.nd,dong=s=>ndNut('#cpClose',s||'Đóng bảng');
 if(cp&&!(n===47&&CBA.cao))return n===40||n===41?{t:''}:{t:'',n:dong()};
 if(n===40)return scene==='home'?{t:'Ngồi xuống, tiếp tục tu luyện',n:P.med?null:ndNut('#med','Tu Luyện')}:{t:'Về Gia Viên tiếp tục tu luyện',d:tdToi('home')};
 if(n===42)return cbRen('tay');if(n===43)return cbRen('lung');
 if(n===44)return nvTim('duoclao','Dược Lão');
 if(n===45){if(!$('shop').hidden)return {t:'Mua thuốc ngâm',n:cbMua('Thuốc ngâm',s=>s==='Thảo Mộc Dục Dược','Mua')};return nvTim('duoclao','Dược Lão, mua Thảo Mộc Dục Dược')}
 if(n===46){if(scene!=='home')return {t:'Mang thuốc về Gia Viên ngâm mình',d:tdToi('home')};if(!ltB.hidden){const e=[...document.querySelectorAll('#ltBl [data-g]')].find(b=>invN(b.dataset.g));return {t:'',n:ndNut(e,'Ngâm thuốc này')}}
  if(LTT&&LTT.k==='tang')return {t:'Ngồi yên cho thuốc ngấm · '+Math.max(0,Math.ceil(15-(LTT.g||0)))+' giây'};if(LTT)return {t:'Đặt đồ tập xuống đã',n:ndNut('#ltNg','Đặt xuống')};return cbTap('tang','Tới thùng thuốc, ngâm mình')}
 if(n===47){const L=cbThieu(),k=L.find(k=>!(ltThuong(k)>0));if(!L.length)return {t:''};if(!k){CBA.cao=1;return {t:'Bị thương rồi. Mở nhẫn, dán Hắc Ngọc Cao',n:ndNhan(['lt-cao'],'Chọn Hắc Ngọc Cao','Dán cao')}}CBA.cao=0;if(cp)return {t:'',n:dong()};return cbRen(LTT&&L.includes(LTT.k)?LTT.k:k)}
 if(n===48){const f=P.exp>=expNeed();return f?{t:'Tu vi đã đầy, bấm Đột Phá',n:ndNut('#ccBtn','Đột Phá')}:{t:'Tu luyện tới Luyện Khí Tầng 2 · '+Math.floor(P.exp/expNeed()*100)+'%',n:P.med||FIGHT()?null:ndNut('#med','Tu Luyện')}}
 if(n===49)return nvTim('merchant','Thương Nhân');
 if(n===50){if(!$('shop').hidden)return {t:'',n:cbMua('Đan dược',s=>s===ITEMS[CB_LD].name,'Mua')};return nvTim('merchant','Thương Nhân, mua một viên Sinh Cơ Đan')}
 if(n===51)return nvTim('smith','Thợ Rèn');
 if(n===52){if(!$('shop').hidden)return {t:'',n:cbMua('',()=>1,'Bán')};return nvTim('smith','Thợ Rèn, bán da và nanh thừa')}
 if(n===53&&!$('shop').hidden)return {t:'',n:ndNut('#shX','Bán xong thì đóng lại')};
 return {t:''}}
// ===== chuyện với người trong trấn =====
function cbGoi(k){const n=P.nd;return k==='duoclao'&&n===44?cbDuoc:k==='merchant'&&n===49?cbThuong:k==='smith'&&n===51?cbRenB:null}
const cbMoHang=()=>{updateShopBtn();shMo()};
function cbDuoc(){ndNoi([['ta','Dược Lão tiền bối, sư phụ bảo vãn bối tới mua thuốc ngâm mình.'],['duoc','Trường Hạc bắt ngươi vác đá à? Khà khà, năm xưa lão ấy vác được nửa vòng sân thì ngất, lão phải khiêng về đấy.'],['su','… Chuyện cũ nhắc làm gì!'],['duoc','Loại rẻ nhất là <b>Thảo Mộc Dục Dược</b>. Pha vào nước nóng, ngâm một lát là tan mệt, sau đó rèn thân thể <b>nhanh gấp đôi trong 5 phút</b>.'],['duoc','Thân quen thì lão bớt cho chút đỉnh. Chứ cho không thì sư phụ ngươi lại mắng lão làm hư đệ tử.']],()=>{cbTien(chGia('duoclao',ITEMS['lt-goi-xanh']));if(cbGoiT()){nvSang(46);return}nvSang(45);cbMoHang()})}
function cbThuong(){ndNoi([['thuong','Khách quan! Mời vào, mời vào! Tiểu đệ mới dọn hàng tới trấn sáng nay, ngài là khách mở hàng đấy!'],['thuong','Đan dược của ta không dám nói là tốt nhất, nhưng chưa ai uống xong mà quay lại chê.'],['loi','Người chết thì quay lại chê kiểu gì? Con cứ xem cho kỹ.'],['loi','Đan chia bốn phẩm: <b>Hạ, Trung, Thượng, Hoàn Mỹ</b>. Phẩm càng cao thì thuốc càng mạnh, mà <b>đan độc lại càng ít</b>. Ham rẻ mua Hạ Phẩm về nuốt, độc tích đầy người.'],['ta','Vậy vãn bối lấy một viên Sinh Cơ Đan để phòng thân.'],['thuong','Có ngay! Hàng của ta mỗi ngày đổi bốn lượt, hết thì chờ đợt sau nhé khách quan.']],()=>{cbTien(chGia('merchant',ITEMS[CB_LD]));nvSang(50);cbMoHang()})}
function cbRenB(){if(!cbYeu()){ndNoi([['ta','Tiền bối có thu mua da với nanh yêu thú không ạ?'],['ren','Thu chứ! Mà trong nhẫn ngươi có miếng nào đâu? Đi săn đi, có thì mang tới, ta mua hết.']],()=>nvSang(53));return}
 ndNoi([['ta','Tiền bối có thu mua da với nanh yêu thú không ạ?'],['ren','Thu! Da, nanh, trang bị cũ, ta lấy hết. Đổ cả ra đây.'],['loi','Giữ lại một ít. Sau này rèn đồ, cường hóa đều cần tới da với nanh. Bán món nào thấy dư thôi.']],()=>{CBA.yl=cbYeu();nvSang(52);cbMoHang()})}
// ===== mỗi khung hình =====
function cbTick(dt,yen){const n=P.nd,ranh=yen&&cpKin()&&!FD.to&&P.ko<=0&&!chetDang&&!ndMoKhac()&&cbP.hidden&&ltB.hidden&&ccP.hidden&&NVC.cho<=0;if(NVC.cho>0)NVC.cho-=dt;
 CBA.dt=P.atk>0?0:(CBA.dt||0)+dt;
 if(n===40&&scene==='home'&&ranh&&(P.med||P.exp>=expNeed())){CBA.tg=(CBA.tg||0)+dt;if(CBA.tg>1.2||P.exp>=expNeed()){setMed(0);ND.theo=0;nvLe();const L=P.lv;nvSang(41);ndNoi([['su','Khoan! Con định cứ thế mà lên tầng à?'],['ta','Dạ… tu vi đầy thì lên tầng, có gì sai đâu sư phụ?'],['su','Nhà xây trên cát, cao mấy cũng đổ! Mỗi tầng, thân thể con chỉ chứa được một phần sức mạnh. Chưa rèn đầy mà đã lên tầng thì phần thiếu <b>mất luôn</b>, về sau không bù lại được.'],['su',L>1?'Con tư chất cao, lên nhanh quá nên phần mất thì đã mất rồi. Nhưng của <b>tầng này</b> vẫn còn kịp. Xem đi.':'Nhìn xem thân thể con đang thiếu những gì.']],()=>cbBang(()=>{nvSang(ccThieu('tay')>0?42:43);ndNoi([['loi',ccThieu('tay')>0?'Trong sân có đủ đồ cho con tập. Bắt đầu từ <b>mộc nhân</b>: đánh nó để tăng <b>Tấn Công</b>. Nó không đánh trả đâu, yên tâm.':'Tấn Công của con đầy rồi, khỏi đánh mộc nhân. Sang <b>tảng đá</b> đi: vác lên lưng mà đi quanh sân, tăng <b>Phòng Thủ</b>.']])}))}}
 else if(n===40)CBA.tg=0;
 else if(n===41&&ranh)cbBang(()=>nvSang(ccThieu('tay')>0?42:43));   // thoát giữa chừng rồi vào lại
 else if(n===42&&ccThieu('tay')<=0&&ranh){nvSang(43);ndNoi([['loi','Được rồi, mộc nhân mà biết nói chắc nó đang chửi con đấy.'],['loi','Tới <b>tảng đá</b>: vác lên lưng rồi đi quanh sân, tăng <b>Phòng Thủ</b>. Đi thôi, đừng chạy.']])}
 else if(n===43){if(CBA.m0===null)CBA.m0=ltM('lung');const tr=Math.max(.01,P.lv-ccHut('lung')),du=ccThieu('lung')<=0;if((du||ltM('lung')>=CBA.m0+(tr-CBA.m0)*.5)&&ranh){if(LTT)ltThoi();CBA.m0=null;nvSang(44);nvLe();ndNoi([['su','Mệt rồi chứ gì? Nhìn mặt con kìa.'],['ta','Đệ tử… vẫn… còn sức…'],['su','Đừng cố! Tập quá sức là <b>bị thương</b>, chỗ đó phải nghỉ 5 phút mới tập lại được.'],['su','Người khôn thì biết dùng <b>thuốc ngâm</b>. Lên trấn tìm Dược Lão mua một gói, bảo là ta sai con tới.']])}}
 else if(n===45&&cbGoiT())nvSang(46);
 else if(n===46){if(ltTam()>1){if(!LTT&&ranh){nvSang(47);const L=cbThieu();ndNoi(L.length?[['loi','Thuốc ngấm rồi đấy. Trong 5 phút tới rèn gì cũng nhanh gấp đôi, đừng phí.'],['loi',L.includes('chan')?'Còn <b>vòng đá</b> kia: đeo vào chân rồi bấm <b>Chạy</b> quanh sân, tăng <b>Tốc Độ</b>. Chỗ nào chưa đầy thì rèn nốt.':'Chỗ nào chưa đầy thì rèn nốt đi.']]:[['loi','Thân thể con đã đầy cả rồi. Nhớ cách này, để dành cho những tầng sau.']])}}else if(!cbGoiT()&&!LTT&&scene==='town')nvSang(45);else if(!cbGoiT()&&!LTT&&ltB.hidden&&ranh){nvSang(45)}}
 else if(n===47){if(CB_BA.some(k=>ltThuong(k)>0)&&!cbThieu().some(k=>!(ltThuong(k)>0))&&cbThieu().length&&!invN('lt-cao')&&!CBA.nhac){CBA.nhac=1;invPut('lt-cao',1);toast('Sư phụ cho một miếng Hắc Ngọc Cao')}
  if(!cbThieu().length&&ranh){if(LTT)ltThoi();const L=P.lv;nvLe();lthThuong(L>1?180:80,'Căn cơ đã vững',P);nvSang(L>1?49:48);ndNoi([['su','Tấn Công, Phòng Thủ, Tốc Độ đều đầy. Đứng thế này mới gọi là <b>vững</b>.'],['su',L>1?'Lên tầng nào cũng làm y như vậy: rèn cho đầy rồi hãy đi tiếp.':'Giờ thì ngồi xuống tu luyện. Đầy tu vi là lên <b>Tầng 2</b>, không mất một chút nào.'],['su','Sau này nếu vội, con vẫn có thể đột phá khi chưa đầy. Mất gì được gì, tự con chọn, vi sư không cấm.']],L>1?cbNguoiLa:()=>saveNow())}}
 else if(n===48&&P.lv>1&&ranh){setMed(0);nvSang(49);lthThuong(100,'Lên Luyện Khí Tầng 2',P);ndNoi([['su','Tầng 2 rồi! Linh khí trong người con dày thêm một lớp, mà gân cốt vẫn theo kịp. Khá.'],['su','Lên tầng thì mức rèn cũng cao thêm. Lúc rảnh cứ ra sân tập tiếp.']],cbNguoiLa)}
 else if(n===52){const y=cbYeu();if(CBA.yl===null)CBA.yl=y;if(y<CBA.yl||!y){CBA.yl=null;nvSang(53)}else CBA.yl=y}
 else if(n===53&&ranh)ndNoi([['loi','Vậy là con biết đủ cả: tập ở nhà, ngâm thuốc ở Dược Lão, mua đan ở Thương Nhân, bán đồ cho Thợ Rèn.'],['loi','Săn yêu thú có tiền, có tiền thì mua thuốc, có thuốc thì căn cơ vững. Cứ thế mà đi lên.'],['loi','Từ nay trong khung <b>></b> có thêm nút <b>Nhiệm Vụ</b>: việc mỗi ngày, mỗi tuần, và vài việc quá sức cho kẻ gan dạ. Làm xong nhớ vào nhận thưởng.'],['loi','Vi sư đi uống trà đây. Có chuyện lớn hẵng gọi.']],()=>{P.nd=100;saveNow();SFX.play('grand');lthThuong(150,'Hoàn thành Căn Cơ Vững Như Núi',P)})}
const cbNguoiLa=()=>ndNoi([['loi','À, trong trấn mới có một <b>Thương Nhân</b> dọn hàng tới. Hắn bán đan dược. Con ghé xem, mua một viên phòng thân.']],()=>saveNow());
// ===== nối vào mạch nhiệm vụ =====
const cbDang=()=>P.nd>=40&&P.nd<99;
{const _=nvBuoc;nvBuoc=function(...a){return cbDang()?cbBuoc(...a):_(...a)}}
{const _=nvTick;nvTick=function(...a){return cbDang()?cbTick(...a):_(...a)}}
{const _=nvGoi;nvGoi=function(k){return cbDang()?cbGoi(k):_(k)}}
{const _=chMua;chMua=function(v,it,n){_(v,it,n);if(P.nd===45&&/^lt-goi-/.test(it.id)){$('shop').hidden=true;nvSang(46)}else if(P.nd===50&&v==='merchant'&&/^dan-/.test(it.id)){$('shop').hidden=true;nvSang(51);ndNoi([['loi','Cất cho kỹ, lúc nguy mới dùng. Tiền vơi rồi phải không? Mang da với nanh thừa qua <b>Thợ Rèn</b> mà bán.']])}}}
// xong chương hai: nghỉ vài giây rồi sang chương ba
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(SG||!started||!P.ctr||P.nd!==99||!P.root)return;if(P.lv>3){P.nd=100;return}if(ND.noi||P.lock||!cpKin()||DU||(CBA.cho+=dt)<5)return;CBA.cho=0;CBA.m0=CBA.yl=null;CBA.nhac=CBA.cao=0;P.nd=40;saveNow();banner.s='Chương Ba · Căn Cơ Vững Như Núi';banner.t=3.2;SFX.play('grand')}}
