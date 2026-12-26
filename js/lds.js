// ===== Sách Luyện Đan Sư: điều kiện tấn thăng Nhất Tinh → Cửu Tinh =====
// Đan Lão bán. Mỗi sao một trang; đủ mọi điều kiện → nút Tấn Thăng phát sáng; tấn thăng: hào quang + lật sang trang sao kế tiếp.
// Nhất Tinh: (chính) Linh Hồn 50, luyện thành 1 viên đan Nhất Phẩm · (phụ) mở khóa 8 dược liệu Nhất Phẩm, 1 đan phương Nhất Phẩm Hoàn Mỹ.
// Nhị Tinh (người làm game chốt): (chính) đầy kinh nghiệm, 1 viên Nhị Phẩm · (phụ) hơn 10 viên Nhất Phẩm, trong đó 1 viên Thượng Phẩm, 1 đan phương Nhị Phẩm Hoàn Mỹ, biết 10 dược liệu Nhị Phẩm.
// Từ Nhị Tinh: thêm kinh nghiệm Luyện Đan Sư đầy thanh; Đan Nhị Phẩm không cần sao: chỉ cần Linh Hồn 110 và Hắc Thiết Lò (dan2.js).
ITEMS['lds-book']={id:'lds-book',name:'Luyện Đan Sư',cat:'phuong',type:'Bảo vật · Sách tấn thăng',grade:'Nhất Phẩm',icon:'assets/recipe/lds-book.png',price:150,sell:0,
 main:['Tấn thăng','Luyện Đan Sư'],sub:[['Bán tại','Đan Lão']],sec2:'✦ Thông tin',desc:'Điển tịch của Đan Minh, ghi điều kiện khảo hạch từng bậc Luyện Đan Sư. Đủ điều kiện thì tấn thăng ngay trong sách.',use:1,useTxt:'📖 Mở Sách',ldsb:1,nosell:1};
DL_BOOKS.push(ITEMS['lds-book']);
const n1Seen=()=>HERB_ALL.filter(h=>h.includes('-n1-')&&P.seenH[h]).length;
// đếm viên đan theo phẩm (dan1, dan1t, dan2). Bản lưu cũ chưa có số này: Nhất Phẩm lấy theo số lò đã thành (brewOk), mỗi lò ít nhất một viên
P.dan1=null;P.dan1t=null;P.dan2=0;
const danN1=()=>P.dan1==null?P.brewOk||0:P.dan1,danN1T=()=>P.dan1t==null?((P.brewBest||0)>=2?1:0):P.dan1t;
function danDem(p,q,k){P.dan1=danN1();P.dan1t=danN1T();if(p.q2)P.dan2=(P.dan2||0)+k;else{P.dan1+=k;if(q>=2)P.dan1t=1}}   // gọi trước khi brewOk, brewBest đổi
const n2Seen=()=>HERB_ALL.filter(h=>h.includes('-n2-')&&P.seenH[h]).length,hm2Count=()=>PILLS.filter(p=>p.q2&&p.recipe&&dpN(p.k)>=5).length;
const hmCount=()=>PILLS.filter(p=>p.recipe&&dpN(p.k)>=5).length;
const QN=['Hạ Phẩm','Trung Phẩm','Thượng Phẩm','Hoàn Mỹ'];
// điều kiện: [nhãn, giá trị hiện tại, cần, chính?]
function ldsReq(t){const s=P.prof.dan,ok=(v,n)=>({v,n});const ex=t>=2?[['Kinh nghiệm Luyện Đan Sư đầy thanh',s.star===t-1?s.exp:0,PROF_EXP[t-1],1]]:[];
 switch(t){
  case 1:return [['Linh Hồn đạt 50',ST.soul,50,1],['Luyện thành 1 viên đan dược Nhất Phẩm',P.brewOk||0,1,1],['Mở khóa 8 loại dược liệu Nhất Phẩm',n1Seen(),8,0],['Sở hữu 1 đan phương Nhất Phẩm Hoàn Mỹ',hmCount(),1,0]];
  case 2:return ex.concat([['Luyện thành 1 viên đan Nhị Phẩm',P.dan2||0,1,1],['Luyện thành hơn 10 viên đan Nhất Phẩm',danN1(),11,0],['Trong đó ít nhất 1 viên Thượng Phẩm trở lên',danN1T(),1,0],['Sở hữu 1 đan phương Nhị Phẩm Hoàn Mỹ',hm2Count(),1,0],['Hiểu biết 10 loại dược liệu Nhị Phẩm',n2Seen(),10,0]]);
  case 3:return ex.concat([['Linh Hồn đạt 58',ST.soul,58,1],['Luyện thành 30 lò đan',P.brewOk||0,30,1],['Mở khóa 25 loại dược liệu Nhất Phẩm',n1Seen(),25,0],['Sở hữu 8 đan phương Hoàn Mỹ',hmCount(),8,0],['Luyện thành 5 lò đan Thượng Phẩm trở lên',(P.brewBest||0)>=3?5:P.brewTh||0,5,0]]);
  default:return ex.concat([['Luyện thành đan dược '+['','','','','Nhị','Nhị','Tam','Tứ','Ngũ','Lục'][t]+' Phẩm (sắp mở)',0,1,1],['Linh Hồn cảnh giới cao hơn (sắp mở)',0,1,1]]);
 }}
// Sách Luyện Khí Sư (Thợ Rèn bán): cùng giao diện, nền riêng
ITEMS['lks-book']={id:'lks-book',name:'Luyện Khí Sư',cat:'phuong',type:'Bảo vật · Sách tấn thăng',grade:'Nhất Phẩm',icon:'assets/recipe/lks-book.png',price:150,sell:0,
 main:['Tấn thăng','Luyện Khí Sư'],sub:[['Bán tại','Thợ Rèn']],sec2:'✦ Thông tin',desc:'Điển tịch của Khí Minh, ghi điều kiện khảo hạch từng bậc Luyện Khí Sư. Đủ điều kiện thì tấn thăng ngay trong sách. Mỗi sao cộng 3% tỉ lệ rèn.',use:1,useTxt:'📖 Mở Sách',lksb:1,nosell:1};
const fullSet=()=>FG_SETS.some(s=>FG_P.every(p=>INV.some(e=>ITEMS[e.id]&&ITEMS[e.id].gear&&ITEMS[e.id].gear.set===s&&ITEMS[e.id].gear.p===p)||EQUIP.some(id=>id&&ITEMS[id]&&ITEMS[id].gear&&ITEMS[id].gear.set===s&&ITEMS[id].gear.p===p)));
function lksReq(t){const s=P.prof.khi,ex=t>=2?[['Kinh nghiệm Luyện Khí Sư đầy thanh',s.star===t-1?s.exp:0,PROF_EXP[t-1],1]]:[],fb=P.forgeBest==null?-1:P.forgeBest,hm=typeof kdHM==='function'?kdHM():0;
 switch(t){
  case 1:return [['Linh Hồn đạt 26',ST.soul,26,1],['Rèn được một trang bị Trung Phẩm',fb>=1?1:0,1,1],['Sở hữu 1 Khí Đồ Hoàn Mỹ',hm,1,0]];
  case 2:return ex.concat([['Linh Hồn đạt 34',ST.soul,34,1],['Rèn thành 10 lần',P.forgeOk||0,10,1],['Rèn được một trang bị Thượng Phẩm',fb>=2?1:0,1,1],['Sở hữu 3 Khí Đồ Hoàn Mỹ',hm,3,0],['Sở hữu đủ 6 món một bộ',fullSet()?1:0,1,0]]);
  case 3:return ex.concat([['Linh Hồn đạt 54',ST.soul,54,1],['Rèn thành 30 lần',P.forgeOk||0,30,1],['Rèn được một trang bị Cực Phẩm',fb>=3?1:0,1,1],['Sở hữu 8 Khí Đồ Hoàn Mỹ',hm,8,0],['Một mẻ rèn đủ 5/5 nhịp Hoàn Hảo',P.forgePerf5?1:0,1,0]]);
  default:return ex.concat([['Trang bị cấp cao hơn (sắp mở)',0,1,1],['Linh Hồn cảnh giới cao hơn (sắp mở)',0,1,1]]);
 }}
// Sách Luyện Phù Sư (Lão Thủ Thư bán)
ITEMS['lps-book']={id:'lps-book',name:'Luyện Phù Sư',cat:'phuong',type:'Bảo vật · Sách tấn thăng',grade:'Nhất Phẩm',icon:'assets/recipe/lps-book.png',price:150,sell:0,
 main:['Tấn thăng','Luyện Phù Sư'],sub:[['Bán tại','Lão Thủ Thư']],sec2:'✦ Thông tin',desc:'Điển tịch của Phù Minh, bìa sơn son dán một lá phù trấn thư, ghi điều kiện khảo hạch từng bậc Luyện Phù Sư. Đủ điều kiện thì tấn thăng ngay trong sách. Mỗi sao cộng 3% tỉ lệ luyện phù.',use:1,useTxt:'📖 Mở Sách',lpsb:1,nosell:1};
const phuBrush=()=>!!(P.phuBut&&P.phuBut.n>0)||[1,2,3].some(t=>invN('phu-but-'+t)>0);
function lpsReq(t){const s=P.prof.phu,ex=t>=2?[['Kinh nghiệm Luyện Phù Sư đầy thanh',s.star===t-1?s.exp:0,PROF_EXP[t-1],1]]:[],best=P.phuBest==null?-1:P.phuBest,ok=P.phuOk||0,
 hm=typeof PHU_DEF!=='undefined'?PHU_DEF.filter(d=>pdN(d.k)>=4).length:0,kinds=Object.keys(P.phuKinds||{}).length;
 switch(t){
  case 1:return [['Linh Hồn đạt 26',ST.soul,26,1],['Luyện thành 1 lá phù Nhất Phẩm',ok,1,1],['Sở hữu Giấy Phù',PH_PAPER.some(g=>invN(g.id)>0)?1:0,1,0],['Sở hữu bút phù',phuBrush()?1:0,1,0]];
  case 2:return ex.concat([['Linh Hồn đạt 34',ST.soul,34,1],['Luyện thành 10 lá phù',ok,10,1],['Luyện được phù Thượng Phẩm',best>=2?1:0,1,1],['Sở hữu 3 Phù Đồ Hoàn Mỹ',hm,3,0],['Luyện thành 4 loại phù khác nhau',kinds,4,0]]);
  case 3:return ex.concat([['Linh Hồn đạt 54',ST.soul,54,1],['Luyện thành 30 lá phù',ok,30,1],['Luyện được phù Cực Phẩm',best>=3?1:0,1,1],['Sở hữu 6 Phù Đồ Hoàn Mỹ',hm,6,0],['Một lá phù mọi nét đều "Tuyệt bút"',P.phuPerf?1:0,1,0]]);
  default:return ex.concat([['Luyện được phù '+PF_P[Math.min(9,Math.ceil(t/3))]+' Phẩm, tức tu vi '+PF_RN[Math.min(9,Math.ceil(t/3))]+' (sắp mở)',(P.phuPb||0)>=Math.min(9,Math.ceil(t/3))?1:0,1,1],['Linh Hồn cảnh giới cao hơn (sắp mở)',0,1,1]]);
 }}
const LPS_PERK={1:'Được công nhận là Luyện Phù Sư, đeo danh hiệu và huy hiệu Nhất Tinh. Mỗi sao cộng 3% tỉ lệ luyện phù.',2:'Nhị Tinh: tỉ lệ luyện phù +6%. Lão Thủ Thư sẽ nể trọng đạo hữu hơn.',3:'Tam Tinh: tỉ lệ luyện phù +9%, đỉnh cao Sơ Giai.',4:'Trung Giai: tỉ lệ luyện phù +12%.'};
const LKS_PERK={1:'Được công nhận là Luyện Khí Sư, đeo danh hiệu và huy hiệu Nhất Tinh. Mỗi sao cộng 3% tỉ lệ rèn.',2:'Nhị Tinh: tỉ lệ rèn +6%. Thợ Rèn trong trấn sẽ nể trọng đạo hữu hơn.',3:'Tam Tinh: tỉ lệ rèn +9%, đỉnh cao Sơ Giai.',4:'Trung Giai: rèn được trang bị cấp cao hơn (sắp mở).'};
const PROFB={dan:{n:'Luyện Đan Sư',req:t=>ldsReq(t),perk:t=>LDS_PERK[t]||'Cơ hội ra đan Thượng Phẩm +'+2*t+'%, Hoàn Mỹ +'+t+'%.'},khi:{n:'Luyện Khí Sư',req:t=>lksReq(t),perk:t=>LKS_PERK[t]||'Tỉ lệ rèn +'+3*t+'%.'},phu:{n:'Luyện Phù Sư',req:t=>lpsReq(t),perk:t=>LPS_PERK[t]||'Tỉ lệ luyện phù +'+3*t+'%.'}};
const ldsDone=t=>t<=SAO_MO&&PROFB[LD.k].req(t).every(r=>r[1]>=r[2]);
const LDS_PERK={1:'Được công nhận là Luyện Đan Sư, đeo danh hiệu và huy hiệu Nhất Tinh. Mỗi sao cộng 2% cơ hội ra đan Thượng Phẩm và 1% cơ hội ra đan Hoàn Mỹ.',
 2:'Nhị Tinh: cơ hội Thượng Phẩm +4%, Hoàn Mỹ +2%. Đan Lão và các luyện đan sư sẽ coi trọng đạo hữu hơn.',3:'Tam Tinh: cơ hội Thượng Phẩm +6%, Hoàn Mỹ +3%, đỉnh cao Sơ Giai, chuẩn bị bước vào Trung Giai.',
 4:'Trung Giai: cơ hội Thượng Phẩm +8%, Hoàn Mỹ +4%. Đan Nhị Phẩm thì không cần sao, chỉ cần Linh Hồn 110 và Hắc Thiết Lò.'};
// ===== giao diện =====
const lds=document.createElement('div');lds.id='lds';lds.hidden=true;
lds.innerHTML='<div class="ldbox"><button class="bkx" id="ldX">✕</button><button class="ldnav prev" id="ldPrev">◀</button><button class="ldnav next" id="ldNext">▶</button>'+
 '<div class="ldpage l" id="ldL"></div><div class="ldpage r" id="ldR"></div><div class="ldfx" id="ldFx"></div></div>';
document.body.appendChild(lds);
const $l=id=>document.getElementById(id);let LD={pg:1,busy:0,k:'dan'};
function openLDS(k='dan'){LD.k=k;P.prof[k].on=1;LD.pg=Math.min(9,P.prof[k].star+1);{const bx=lds.querySelector('.ldbox');bx.classList.toggle('khi',k==='khi');bx.classList.toggle('phu',k==='phu');bx.classList.toggle('tran',k==='tran')}lds.hidden=false;ldsRender()}
function ldsRender(){const K=LD.k,B_=PROFB[K],t=LD.pg,s=P.prof[K].star,done=t<=s,cur=t===s+1,khoa=t>SAO_MO,req=khoa?[]:B_.req(t),all=!khoa&&req.every(r=>r[1]>=r[2]),g=giaiOf(t);
 const row=r=>{const ok=done||r[1]>=r[2];return '<li class="'+(ok?'ok':'no')+'"><b>'+(ok?'✓':'✗')+'</b><span>'+r[0]+'</span><i>'+(done?'':Math.min(r[1],r[2])+'/'+r[2])+'</i></li>'};
 $l('ldL').innerHTML='<div class="ldt">Tấn Thăng '+B_.n+'</div><div class="ldst" style="color:'+(K==='khi'?['#4a5662','#2a5aa8','#a8501a']:K==='phu'?['#b0201a','#1f7a5a','#7a3a10']:K==='tran'?['#2f6a4a','#1f4a9a','#8a5a10']:['#2f7a3a','#5a3aa0','#a0401a'])[g]+'">'+STAR_N[t]+' Tinh · '+GIAI[g]+'</div>'+
  (khoa?'<div class="ldkhoa"><b>🔒</b><span>'+(done?'Đã đạt cảnh giới này':'Chưa mở')+'</span><small>'+(done?'':'Điều kiện tấn thăng sẽ được công bố sau.')+'</small></div>':'<div class="lds">Điều Kiện Chính</div><ol>'+req.filter(r=>r[3]).map(row).join('')+'</ol><div class="lds">Điều Kiện Phụ</div><ol>'+req.filter(r=>!r[3]).map(row).join('')+'</ol>')+
  (done?'<div class="ldstamp">✦ Đã Đạt ✦</div>':khoa?'':'<button class="ldgo'+(cur&&all?' ready':'')+'" id="ldGo"'+(cur&&all?'':' disabled')+'>'+(cur?(all?'✦ Tấn Thăng '+B_.n+' ✦':'Chưa đủ điều kiện'):'Cần đạt '+STAR_N[t-1]+' Tinh trước')+'</button>');
 $l('ldR').innerHTML='<div class="ldbadge"><img src="'+withVer(badgeSrc(K,t))+'" alt=""'+(done||cur?'':' class="dim"')+'></div><div class="ldnm">'+B_.n+' · '+STAR_N[t]+' Tinh</div>'+
  '<div class="ldp">'+B_.perk(t)+'</div><div class="ldp cur">Hiện tại: '+(s?profName(K,s):'chưa là '+B_.n)+'</div><div class="ldpg">Trang '+t+' / 9</div>';
 $l('ldPrev').disabled=t<=1;$l('ldNext').disabled=t>=9;
 const go=$l('ldGo');if(go)go.onclick=ldsPromote}
// lật trang: một tấm giấy xoay quanh gáy sách (CSS 3D), giữa chừng mới đổi nội dung
function ldsFlip(dir,after){if(LD.busy)return;LD.busy=1;const box=lds.querySelector('.ldbox'),f=document.createElement('div');f.className='ldflip '+(dir>0?'fwd':'back');
 f.innerHTML='<i class="a"></i><i class="b"></i>';box.appendChild(f);SFX.play('step');
 setTimeout(()=>{after();},330);setTimeout(()=>{f.remove();LD.busy=0},700)}
function ldsPromote(){const t=LD.pg,K=LD.k,s=P.prof[K];if(LD.busy||t!==s.star+1||!ldsDone(t))return;
 LD.busy=1;s.star=t;s.exp=0;if(!P.title)P.title=K;titleCache={};renderTitles();
 const fx=$l('ldFx');fx.classList.remove('on');void fx.offsetWidth;fx.classList.add('on');SFX.play('grand');
 floats.push({x:P.x,y:P.y-190,t:2.2,s:'✦ '+profName(K,t)+' ✦',c:giaiCol(K,t),big:1});banner.s='Tấn thăng '+profName(K,t);banner.t=3;
 ldsRender();setTimeout(()=>{LD.busy=0;if(t<9)ldsFlip(1,()=>{LD.pg=t+1;ldsRender()})},1000)}
$l('ldPrev').onclick=()=>{if(LD.pg>1)ldsFlip(-1,()=>{LD.pg--;ldsRender()})};
$l('ldNext').onclick=()=>{if(LD.pg<9)ldsFlip(1,()=>{LD.pg++;ldsRender()})};
$l('ldX').onclick=()=>{lds.hidden=true};
lds.addEventListener('pointerdown',e=>{if(e.target===lds)lds.hidden=true});
