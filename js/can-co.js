// CĂN CƠ: mỗi tầng tu vi mở thêm một mức rèn cho bảy bộ phận. Đột phá khi chưa rèn tới trần thì phần thiếu mất vĩnh viễn (trần của bộ phận đó thấp đi đúng bấy nhiêu).
// P.lt.hut={bộ phận: số mức đã hụt} · P.lt.g: tầng lúc luật này bắt đầu, phần thiếu của những tầng đó trở xuống vẫn rèn bù được (nhân vật có trước v19.2).
// Vì vậy tu vi đầy mà còn thiếu thì không tự lên tầng: hiện nút Đột Phá, người chơi tự quyết.
const ccHut=k=>{const h=P.lt&&P.lt.hut;return h?Math.max(0,+h[k]||0):0},ccSo=v=>String(Math.round(v*100)/100).replace('.',',');
const CC_AN=['dau','nguc','bung','tang'];   // bốn chỗ tới Trung Kỳ mới được chỉ, nên Tầng 1–3 chưa tính thiếu
const ccThieu=k=>{const L=P.lv,h=ccHut(k),v=Math.max(0,Math.min(L-h-ltM(k),L-Math.max(ltKho().g|0,CC_AN.includes(k)?3:0)-h));return v<.005?0:v};
let ccMo=0,ccBao=0;
const ccGiu=()=>!SG&&!ccMo&&(P.lv<1?ndGiuKhi():LT_BP.some(b=>ccThieu(b.k)>0));
function ccChot(){if(SG||P.lv<1)return;const o=ltKho();if(!o.hut)o.hut={};for(const b of LT_BP){const t=ccThieu(b.k);if(t)o.hut[b.k]=Math.round((ccHut(b.k)+t)*1e4)/1e4}}
const ccDay=()=>P.lv<1?'Chưa có tâm pháp, chưa thể dẫn khí nhập thể':'Tu vi đã đầy, đột phá trước đã';
const ccB=document.createElement('button');ccB.id='ccBtn';ccB.hidden=true;ccB.innerHTML='<b>⚡ Đột Phá</b>';document.getElementById('ctxB').appendChild(ccB);
const ccP=document.createElement('div');ccP.id='ccP';ccP.hidden=true;document.body.appendChild(ccP);
const ccCho=()=>started&&P.root&&P.lv>=1&&P.lv<lvMax()&&P.exp>=expNeed()&&!DU&&!DKP.st&&scene!=='mong'&&P.ko<=0;
function ccVe(){const T=LT_BP.filter(b=>P.lv>3||!CC_AN.includes(b.k)).map(b=>[b,ccThieu(b.k)]),n=T.filter(a=>a[1]).length;
 ccP.innerHTML='<div class="ccb"><button class="dkpx" aria-label="Đóng">✕</button><h2>Đột phá '+lvN(P.lv+1)+'</h2><p>'+(n?'Còn <b>'+n+' bộ phận</b> chưa rèn tới trần. Đột phá bây giờ thì phần thiếu mất luôn, sau này không rèn bù được.':(P.lv>3?'Bảy':'Ba')+' bộ phận đều đã rèn tới trần. Căn cơ vững vàng.')+'</p><div class="ccl">'+
 T.map(([b,t])=>{const tr=P.lv-ccHut(b.k),m=ltM(b.k),kt=t&&m>=ltTran(b.k)-1e-9;return '<div class="'+(t?'th':'du')+'"><span>'+b.n+'<small>'+b.cs+'</small></span><u><i style="width:'+Math.min(100,m/Math.max(.01,tr)*100).toFixed(1)+'%"></i></u><em>'+(t?'mất '+ccSo(t)+' mức':'đủ')+(kt?'<small>cần sách để rèn tiếp</small>':'')+'</em></div>'}).join('')+
 '</div><div class="ccn"><button data-cc="ren">'+(n?'Rèn tiếp':'Để sau')+'</button><button data-cc="len" class="pri">Đột phá</button></div></div>'}
function ccLam(){if(!ccCho())return;ccP.hidden=true;ccMo=1;try{gainExp(0)}finally{ccMo=0}ccBao=0;saveNow();charPanel.refresh()}
ccP.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target===ccP)ccP.hidden=true});
let ccHoi=0;ccP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cc!=='len'){ccP.hidden=true;return}
 if(LT_BP.some(x=>ccThieu(x.k))&&!ccHoi){ccHoi=1;b.textContent='Chạm lần nữa, chấp nhận mất';return}ccHoi=0;ccLam()});
tapBtn(ccB,()=>{ccHoi=0;toastEl.style.opacity=0;ccVe();ccP.hidden=false});
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(SG)return;const c=ccCho();setHid(ccB,!c||!ccP.hidden);if(!c){if(!ccP.hidden)ccP.hidden=true;if(P.exp<expNeed())ccBao=0}
 else if(!ccBao&&!P.lock){ccBao=1;toast('Tu vi đã đầy. Rèn đủ thân thể rồi hãy bấm Đột Phá, thiếu bao nhiêu mất bấy nhiêu')}}}
// Tới Trung Kỳ: mở nút Linh Căn, Luyện Thể và nhắc chuyện sách
const soKy=()=>P.lv<4;   // Linh Căn mở sớm hơn một tầng (KM_LV[0])
{const _=updateMinimap;updateMinimap=function(dt){_(dt);const s=soKy();setCls(document.body,'soky',s);setCls(document.body,'solc',P.lv<KM_LV[0]);if(s&&!ltP.hidden)ltP.hidden=true;if(P.lv<KM_LV[0]&&!lcP.hidden)lcClose()
 if(SG||P.lv!==4||!started||P.lock||P.nd<20||!P.root||P.ctr&&P.nd<102)return;const o=ltKho();if(o.nh4)return;
 if(ND.noi||NT.q||NT.g||!cpKin()||ndMoKhac()||DU||ntBusy())return;o.nh4=1;const co=ltTT()||LT_BP.every(b=>ltHoc(b.cp));ndNoi([['loi','Luyện Khí Trung Kỳ rồi, khá lắm. Thần thức đã đủ, từ nay nhìn bản đồ là thấy rõ toàn cảnh, sương mù tan hết.'],['loi','Nút <b>Linh Căn</b>: xem cảm ứng từng thuộc tính và đả thông kinh mạch. Nút <b>Luyện Thể</b>: rèn bốn chỗ còn lại là Đầu, Ngực, Bụng, Nội tạng.']].concat(co?[]:[['loi','Không có sách thì thân thể chỉ rèn được tới mức 3. Từ tầng này, thiếu sách mà cứ đột phá là <b>mất căn cơ</b>.'],['loi','Tới <b>Lão Thủ Thư</b> tìm sách Luyện Thể. Một cuốn Bách Luyện Đoán Thể Quyết đủ rèn cả bảy chỗ tới mức 12, còn sách riêng từng chỗ thì rèn nhanh gấp đôi.']]),()=>saveNow())}}
// tỉ lệ đột phá Trúc Cơ: nhắc phần căn cơ sẽ mất
{const _=dkpVe;dkpVe=function(){_();const n=LT_BP.filter(b=>ccThieu(b.k)).length,x=dkpV.querySelector('.xau');if(n&&x)x.insertAdjacentHTML('afterend','<p class="ccx">Còn '+n+' bộ phận chưa rèn tới trần. Thành Trúc Cơ thì phần thiếu mất luôn.</p>')}}
// ===== bế quan tâm pháp: đổi năm tháng lấy thuần thục, theo Ngộ Tính và Linh Hồn như công pháp =====
const TP_NAM=300,tpNamF=()=>Math.round(TP_NAM*ngoF()*soulF());
function tpBeQuan(id){if(P.lv<1){toast('Đạt Luyện Khí Tầng 1 mới bế quan được');return}
 const it=ITEMS[id],s=tpStage(id),e=P.tp.learned[id]||0,full=s>=3,per=tpNamF(),a=tpNeed(id,s),nx=tpNeed(id,Math.min(3,s+1)),pv=full?1:(e-a)/(nx-a);
 $('ktT').textContent='🧘 Bế Quan · '+it.name;
 $('ktB').innerHTML='<div class="kttop"><img src="'+it.icon+'" alt=""><div><b>'+TP_SN[s]+'</b><small>'+it.def.main[0]+' '+it.def.main[1]+' · đang phát huy '+TP_F[s]*100+'%</small><div class="ktbar"><i style="width:'+(pv*100).toFixed(1)+'%"></i><span>'+(full?'Viên Mãn':Math.floor(e)+' / '+nx)+'</span></div></div></div>'+
 '<div class="ktinfo">Ngộ Tính <b style="color:'+NGO_C[ngoI()]+'">'+NGO[ngoI()]+'</b> ×'+ccSo(ngoF())+' · Linh Hồn '+ST.soul+' ×'+ccSo(soulF())+' → <b>'+per+' thuần thục / năm</b></div><div class="ktinfo">Tuổi '+Math.floor(P.age)+' / '+lifeMax()+' · còn '+ccSo(Math.max(0,lifeLeft()))+' năm thọ nguyên</div>'+
 (full?'<div class="ktinfo ok">Tâm pháp đã Viên Mãn.</div>':'<div class="ktyears">'+[1,2,5,10].map(y=>'<button data-y="'+y+'"'+(lifeLeft()<=y?' class="risk"':'')+'><b>'+y+' năm</b><small>+'+per*y+'</small></button>').join('')+'</div>');
 $('ktB').querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{const y=+b.dataset.y;if(lifeLeft()<=y&&!b.dataset.ok){b.dataset.ok=1;toast('Bế quan '+y+' năm sẽ cạn thọ nguyên! Bấm lần nữa để xác nhận');return}
  tpGain1(id,per*y);addAge(y);SFX.play('absorb');toast('Bế quan '+y+' năm: '+it.name+' +'+per*y+' thuần thục');if(ageDead)return;refreshStats();tpBeQuan(id);if(!tpPick.hidden)openTPPick();renderCong();saveNow()});
 kpTrain.hidden=false}
