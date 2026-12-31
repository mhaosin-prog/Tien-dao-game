// Tâm pháp Hoàng Giai: Hạ Phẩm (Luyện Khí tầng 1) · Trung Phẩm (Trung Kỳ, cần linh căn tương ứng) · Thượng Phẩm (Hậu Kỳ, mạnh nhưng có cái giá).
// Mua ở Lão Thủ Thư, lĩnh ngộ trong Nhẫn Trữ Vật, chủ tu ở tab Công Pháp. Kinh nghiệm cần: Trung Phẩm ×1,5, Thượng Phẩm ×2,5.
// Độ thuần thục: Nhập Môn → Tiểu Thành → Đại Thành → Viên Mãn (hiệu lực ¼ → ½ → ¾ → đầy đủ, Viên Mãn mở đặc hiệu).
const TP_ST=[0,1200,3000,6000],TP_SN=['Nhập Môn','Tiểu Thành','Đại Thành','Viên Mãn'],TP_F=[.25,.5,.75,1];
// LUẬT TUYỆT ĐỐI (29/12): tốc độ tu luyện chỉ do linh căn quyết định; ngoài ra chỉ nồng độ linh khí, trận pháp, đan dược và thiên tài địa bảo nâng linh căn. Không công pháp, tâm pháp nào được tăng.
// Tâm pháp là bị động: tăng Linh Khí, sát thương, Sinh Lực, chỉ số cơ bản. KHÔNG tăng Tỷ Lệ CM và Sát Thương CM (chỉ trang bị mới tăng).
const TP_DEF=[
 {k:'liet-huyet',n:'Liệt Huyết Quyết',w:['Liệt','Huyết','Quyết'],ink:'#7a1410',em:'⚔️',grp:'Công',
  main:['Tấn Công','+15%'],vm:'Sinh Lực dưới 50%: Tấn Công thêm +10%',src:'đánh trúng yêu thú',
  desc:'Tâm pháp luyện khí huyết, thúc đẩy huyết khí sôi trào để tăng sát thương.'},
 {k:'thiet-cot',n:'Thiết Cốt Công',w:['Thiết','Cốt','Công'],ink:'#4a2c12',em:'🛡️',grp:'Thủ',
  main:['Sinh Lực / Phòng Thủ','+15% / +15%'],vm:'Đòn nặng (trên 10% Sinh Lực) giảm thêm 20% sát thương',src:'chịu đòn',
  desc:'Tôi luyện gân cốt như sắt thép, thân thể vững vàng, khó bị đánh gục.'},
 {k:'phong-hanh',n:'Phong Hành Thuật',w:['Phong','Hành','Thuật'],ink:'#14502a',em:'💨',grp:'Tốc',
  main:['Tốc Độ / Thể Lực hồi','+15 / +30%'],vm:'Phóng xong, đòn kế tiếp +25% sát thương',src:'chạy và Phóng',
  desc:'Thân pháp như gió, di chuyển nhẹ nhàng, Phóng tốn ít thể lực hơn 20%.'},
 {k:'tu-linh',n:'Tụ Linh Quyết',w:['Tụ','Linh','Quyết'],ink:'#123a6e',em:'💠',grp:'Linh lực',
  main:['Linh Khí tối đa / Hồi Linh Khí','+40% / +40%'],vm:'Thuộc tính và chiêu ngoại phóng tốn ít hơn 15% Linh Khí',src:'hấp thụ linh thạch',
  desc:'Pháp môn tụ linh khí thiên địa vào đan điền, đan điền rộng hơn, Linh Khí hồi nhanh hơn 40%.'},
 {k:'thanh-tam',n:'Thanh Tâm Quyết',w:['Thanh','Tâm','Quyết'],ink:'#1a5a5a',em:'🪷',grp:'Đan đạo',srcs:['brew'],
  main:['Ngộ Tính / Tinh hoa luyện đan','+1 bậc / +3%'],vm:'Đan độc tan nhanh gấp đôi',src:'luyện đan',
  desc:'Tĩnh tâm định thần, tâm như nước lặng: lĩnh ngộ công pháp nhanh hơn, khống chế lò đan tinh tế hơn.'},
 {k:'kim-cuong',n:'Kim Cương Bất Hoại Thể',w:['Kim','Cương','Thể'],ink:'#6a5a10',em:'🛡️',grp:'Thủ',tier:1,el:'kim',srcs:['hurt'],
  main:['Phòng Thủ / Kháng Hiệu Ứng','+25% / +10%'],vm:'Mỗi 10 giây một lớp khiên Kim Cương chặn trọn 1 đòn',src:'chịu đòn',
  desc:'Kim khí luyện thân, da thịt như kim cương bất hoại.'},
 {k:'thanh-moc',n:'Thanh Mộc Trường Sinh Quyết',w:['Thanh','Mộc','Trường','Sinh'],ink:'#1a5a1a',em:'🌿',grp:'Dưỡng sinh',tier:1,el:'moc',srcs:['regen'],
  main:['Sinh Lực / Hồi máu ngoài chiến đấu','+25% / 1%/giây'],vm:'Thọ nguyên +10 năm',src:'hồi phục Sinh Lực',
  desc:'Mộc khí sinh sôi không dứt, nuôi dưỡng sinh cơ, kéo dài tuổi thọ.'},
 {k:'huyen-thuy',n:'Huyền Thủy Quyết',w:['Huyền','Thủy','Quyết'],ink:'#123a6e',em:'💧',grp:'Linh lực',tier:1,el:'thuy',srcs:['stone'],
  main:['Linh Khí tối đa / Hồi Linh Khí','+50% / +40%'],vm:'Bị đánh: 20% cơ hội làm chậm kẻ địch 50% trong 2 giây',src:'hấp thụ linh thạch',
  desc:'Thủy khí miên man, linh lực dồi dào như sông dài không cạn.'},
 {k:'liet-diem',n:'Liệt Diễm Quyết',w:['Liệt','Diễm','Quyết'],ink:'#8a1a08',em:'🔥',grp:'Công',tier:1,el:'hoa',srcs:['hit'],
  main:['Tấn Công','+20%'],vm:'Đòn bạo kích gây thiêu đốt 3 giây',src:'đánh trúng yêu thú',
  desc:'Hỏa khí thiêu đốt kinh mạch, ra tay như liệt diễm bùng cháy.'},
 {k:'hau-tho-q',n:'Hậu Thổ Quyết',w:['Hậu','Thổ','Quyết'],ink:'#5a3a10',em:'⛰️',grp:'Thủ',tier:1,el:'tho',srcs:['hurt'],
  main:['Sinh Lực / Phòng Thủ','+20% / +15%'],vm:'Đứng yên 2 giây: giảm 30% sát thương phải nhận',src:'chịu đòn',
  desc:'Thổ khí trầm ổn, đứng vững như núi, vạn đòn khó lay.'},
 {k:'cuu-chuyen',n:'Cửu Chuyển Luyện Thể Quyết',w:['Cửu','Chuyển','Luyện','Thể'],ink:'#5a1a1a',em:'💪',grp:'Thể tu',tier:2,srcs:['hurt'],
  main:['Sinh Lực / Phòng Thủ / Linh Khí','+40% / +25% / −30%'],vm:'Gục ngã thì hồi sinh tại chỗ với 30% Sinh Lực (mỗi 5 phút một lần)',src:'chịu đòn',
  desc:'Thể tu cổ pháp, chín lần tôi luyện nhục thân. Đổi lại linh lực suy giảm.'},
 {k:'thai-at',n:'Thái Ất Kiếm Tâm',w:['Thái','Ất','Kiếm','Tâm'],ink:'#1a3a5a',em:'🗡️',grp:'Kiếm',tier:2,srcs:['hit'],
  main:['Khi cầm kiếm: Tấn Công','+30%'],vm:'Đòn đánh thường thứ 5 liên tiếp phóng kiếm khí ×200%',src:'đánh trúng yêu thú',
  desc:'Kiếm tâm thông minh, nhân kiếm hợp nhất. Chỉ phát huy khi cầm kiếm.'},
 {k:'phe-huyet',n:'Phệ Huyết Ma Công',w:['Phệ','Huyết','Ma','Công'],ink:'#5a0a1a',em:'🩸',grp:'Ma đạo',tier:2,srcs:['kill','hit'],
  main:['Tấn Công / Hút máu / Phòng Thủ','+20% / 4% sát thương / −10%'],vm:'Hạ yêu thú hồi 5% Sinh Lực',src:'hạ yêu thú',
  desc:'Ma công hút huyết khí kẻ địch nuôi mình. Ma khí ăn mòn da thịt, Phòng Thủ giảm 10%.'},
 {k:'thai-hu',n:'Thái Hư Thần Hồn Quyết',w:['Thái','Hư','Thần','Hồn'],ink:'#3a1a6a',em:'👁️',grp:'Thần hồn',tier:2,srcs:['brew','train'],
  main:['Linh Hồn / Kháng Hiệu Ứng / Ngộ Tính','+25% / +20% / +1 bậc'],vm:'Vòng tinh luyện khi luyện đan chậm hẳn (×1,5)',src:'luyện đan, bế quan',
  desc:'Tôi luyện thần hồn trong thái hư, hồn lực ngưng thực, ngộ tính tăng tiến.'},
 {k:'am-duong',n:'Âm Dương Song Tu Quyết',w:['Âm','Dương','Song','Tu'],ink:'#2a2a2a',em:'☯️',grp:'Cân bằng',tier:2,srcs:['stone'],
  main:['Tấn Công / Sinh Lực / Phòng Thủ / Linh Khí','+15% / +15% / +15% / +25%'],vm:'Mỗi lần đột phá lên kỳ mới: thọ nguyên +5 năm',src:'hấp thụ linh thạch',
  desc:'Âm dương điều hòa, công thủ tương sinh, mọi mặt đều được bồi đắp, không có chỗ yếu.'},
];
const TP_TIER=['Hạ Phẩm','Trung Phẩm','Thượng Phẩm'],TP_PRICE=[200,900,3000],TP_MINLV=[1,4,7],TP_XF=[1,1.5,2.5];
const TP_SRC={'liet-huyet':['hit'],'thiet-cot':['hurt'],'phong-hanh':['run','dash'],'tu-linh':['stone']};
const EL_NAME={kim:'Kim',moc:'Mộc',thuy:'Thủy',hoa:'Hỏa',tho:'Thổ',loi:'Lôi',bang:'Băng',quang:'Quang',am:'Ám'};
const bookImg=loadImg('items/book-hoang.webp'),TPS=[];
P.tp={learned:{},main:null,sub:null};   // sub: phụ tu, chỉ nhận Hoàng Giai, từ Trúc Cơ (tam-phap2.js)
for(const d of TP_DEF){d.tier=d.tier||0;d.srcs=d.srcs||TP_SRC[d.k];const pr=TP_PRICE[d.tier];
 const req=(d.tier?'Luyện Khí '+(d.tier===1?'Trung':'Hậu')+' Kỳ':'Đã khai mở linh căn')+(d.el?' · linh căn '+EL_NAME[d.el]:'');
 const it={id:'tp-'+d.k,k:d.k,def:d,name:d.n,price:pr,cat:'cong',type:'Tâm Pháp · '+d.grp,grp:'Tâm Pháp · '+d.grp,grade:'Hoàng Giai '+TP_TIER[d.tier],
  icon:'assets/items/book-hoang.webp',main:d.main,sub:[['Viên Mãn',d.vm],['Yêu cầu',req],['Thuần thục nhờ','Tu luyện, '+d.src],['Giá','💎 '+pr]],sec2:'✦ Thông tin',
  desc:d.desc+' Lên Trúc Cơ chỉ còn một nửa hiệu lực, có thể dùng làm phụ tu.',use:1,learn:1,useTxt:'📖 Lĩnh Ngộ'};
 ITEMS[it.id]=it;TPS.push(it);
}
// ghép bìa: bìa Hoàng Giai + tên viết dọc trên nhãn giấy + biểu tượng trong ô tròn
// huy hiệu tiểu cấp bậc (Hạ 1 ngọc · Trung 2 ngọc · Thượng 3 ngọc) ở góc trên bên phải bìa sách
const SUB_BADGE={'Hạ Phẩm':loadImg('ui/sub-ha.png'),'Trung Phẩm':loadImg('ui/sub-trung.png'),'Thượng Phẩm':loadImg('ui/sub-thuong.png')};
function drawSubBadge(g,grade){const k=Object.keys(SUB_BADGE).find(x=>(grade||'').includes(x));const im=k&&SUB_BADGE[k];if(!im||!im.complete||!im.naturalWidth)return;
 g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=6;g.drawImage(im,186,8,62,62);g.restore()}
const subBadgeReady=cb=>{const ims=Object.values(SUB_BADGE).concat([bookImg]);let n=0;const go=()=>{if(++n>=ims.length)cb()};ims.forEach(i=>i.complete&&i.naturalWidth?go():i.addEventListener('load',go,{once:true}))};
function makeBook(d){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(bookImg,0,0,256,256);
 g.save();g.translate(152,82);g.rotate(-.26);g.textAlign='center';g.textBaseline='middle';g.fillStyle=d.ink;
 g.font='bold 22px "Noto Serif","Times New Roman",serif';const nw=d.w.length,step=nw>3?22:26;g.font='bold '+(nw>3?19:22)+'px "Noto Serif","Times New Roman",serif';d.w.forEach((w,i)=>g.fillText(w,0,(i-(nw-1)/2)*step));g.restore();
 g.save();g.translate(208,155);g.font='22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(d.em,0,1);g.restore();
 drawSubBadge(g,'Hoàng Giai '+TP_TIER[d.tier||0]);
 return c;
}
subBadgeReady(()=>{for(const it of TPS){const c=makeBook(it.def);it._img=c;try{it.icon=c.toDataURL('image/png')}catch(_){}}if(typeof charPanel!=='undefined')charPanel.refresh()});
// ===== thuần thục =====
const tpNeed=(id,s)=>Math.round(TP_ST[s]*(ITEMS[id].def.xf||TP_XF[(ITEMS[id].def.tier)||0]));
const tpStage=id=>{const p=P.tp.learned[id]||0;let s=0;while(s<3&&p>=tpNeed(id,s+1))s++;return s};
const tpMain=k=>P.tp.main==='tp-'+k||P.lv>12&&P.tp.sub==='tp-'+k;
const tpH=()=>P.lv>12?.5:1;   // cả đặc hiệu Viên Mãn
const tpF=k=>tpMain(k)&&P.lv>=1?TP_F[tpStage('tp-'+k)]*tpH():0;   // sang Trúc Cơ chỉ còn một nửa tác dụng
const tpVM=k=>tpMain(k)&&tpStage('tp-'+k)===3;
function tpGain(n){tpGain1(P.tp.main,n);if(P.lv>12&&P.tp.sub)tpGain1(P.tp.sub,n)}
function tpGain1(id,n){if(!id||P.lv<1)return;const s0=tpStage(id);P.tp.learned[id]=Math.min(tpNeed(id,3),(P.tp.learned[id]||0)+n);const s1=tpStage(id);
 if(s1>s0){refreshStats();SFX.play('ascend');floats.push({x:P.x,y:P.y-170,t:1.8,s:ITEMS[id].name+' · '+TP_SN[s1],c:'#ffe08a'});if(s1===3){banner.s=ITEMS[id].name+' · Viên Mãn';banner.t=3}}
}
const tpOn=(k,src,n)=>{for(const id of [P.tp.main,P.lv>12?P.tp.sub:null])if(id&&ITEMS[id].def.srcs.includes(src))tpGain1(id,n)};   // nguồn thuần thục riêng của từng tâm pháp
function learnTP(id){
 if(!P.root){toast('Khai mở linh căn rồi mới lĩnh ngộ được tâm pháp');return false}if(P.lv<1&&(ITEMS[id].def.tier||ITEMS[id].def.hg)){toast('Phàm Nhân chỉ học được tâm pháp Hoàng Giai Hạ Phẩm');return false}
 if(id in P.tp.learned){toast('Đã lĩnh ngộ '+ITEMS[id].name);return false}
 {const d=ITEMS[id].def;if(d.hg){if(P.lv<d.minLv){toast(d.n+' cần Trúc Cơ '+(d.minLv>13?'Trung':'Sơ')+' Kỳ');return false}}else if(d.tier&&P.lv<TP_MINLV[d.tier]){toast(d.n+' cần '+(d.tier===1?'Luyện Khí Trung Kỳ (tầng 4)':'Luyện Khí Hậu Kỳ (tầng 7)'));return false}
  if(d.el&&!rootHas(d.el)){toast(d.n+' cần linh căn '+EL_NAME[d.el]);return false}}
 P.tp.learned[id]=0;if(ITEMS[id].def.hg){const m=P.tp.main;if(!m||!ITEMS[m].def.hg){if(m&&!P.tp.sub)P.tp.sub=m;P.tp.main=id;refreshStats()}}if(!P.tp.main){P.tp.main=id;refreshStats()}
 SFX.play('ascend');spark(P.x,P.y-60,'#ffe08a',14,90,.9,40);toast('Lĩnh ngộ '+ITEMS[id].name+(P.tp.main===id?' · đã chủ tu':' · vào tab Công Pháp để chủ tu'));
 return true;
}
function setMainTP(id){P.tp.main=id;if(id&&P.tp.sub===id)P.tp.sub=null;refreshStats();if(id)toast('Chủ tu '+ITEMS[id].name)}
function updateTP(dt){if(P.med&&P.tp.main)tpGain(dt);   // ngồi tu luyện: 1 điểm mỗi giây
 if(P.kcCd>0)P.kcCd-=dt;if(P.ccRev>0)P.ccRev-=dt;P.stillT=(!P.moving&&!(P.dash>0)&&!(P.atk>0))?(P.stillT||0)+dt:0;
 const fm=tpF('thanh-moc');if(fm&&started&&P.ko<=0&&P.hp<ST.hp&&t0-(P.lastHurt||-99)>5){P.hp=Math.min(ST.hp,P.hp+ST.hp*.01*fm*dt);tpOn(null,'regen',dt*2)}
 if(typeof phaseOf==='function'&&P.lv>=1){const ph=phaseOf(P.lv);if(P._ph&&ph!==P._ph&&tpVM('am-duong')){P.lifeExtra=(P.lifeExtra||0)+5;toast('Âm Dương Song Tu: đột phá '+ph+', thọ nguyên +5 năm')}P._ph=ph}}   // ngồi tu luyện: 1 điểm mỗi giây
// ===== hệ số chỉ số (gọi từ các hệ thống khác) =====
function tpMod(s){   // % cộng vào s.pc (không nhân chồng)
 const F=tpF,q=s.pc;s.resTp=0;
 q.atk+=.15*F('liet-huyet')+.2*F('liet-diem')+.2*F('phe-huyet')+.15*F('am-duong');
 q.hp+=.15*F('thiet-cot')+.25*F('thanh-moc')+.2*F('hau-tho-q')+.4*F('cuu-chuyen')+.15*F('am-duong');
 q.def+=.15*F('thiet-cot')+.25*F('kim-cuong')+.15*F('hau-tho-q')+.25*F('cuu-chuyen')+.15*F('am-duong')-(F('phe-huyet')?.1:0);
 q.mp+=.4*F('tu-linh')+.5*F('huyen-thuy')+.25*F('am-duong')-(F('cuu-chuyen')?.3:0);
 q.soul+=.25*F('thai-hu');s.spd+=Math.round(15*F('phong-hanh'));s.resTp+=Math.round(10*F('kim-cuong')+20*F('thai-hu'));
 if(F('thai-at')&&typeof wType==='function'&&wType()==='kiem')q.atk+=.3*F('thai-at');
 if(typeof tp2Mod==='function')tp2Mod(s);s.res=Math.min(75,(s.res||0)+s.resTp);
}
const tpDmgMul=()=>{let m=1;if(tpVM('liet-huyet')&&P.hp<ST.hp*.5)m*=1+.1*tpH();if(P.pdNext){m*=1+.25*tpH();P.pdNext=0}if(P.lbNext){m*=1.3;P.lbNext=0;P._lbCr=15}return typeof cyMul==='function'?m*cyMul():m};   // Lang Bì 4 món: đòn sau khi Phóng
const tpTakeMul=d=>{let m=tpVM('thiet-cot')&&d>ST.hp*.1?1-.2*tpH():1;
 if(tpVM('kim-cuong')&&!(P.kcCd>0)){P.kcCd=10/tpH();floats.push({x:P.x,y:P.y-160,t:.9,s:'Kim Cương hộ thể!',c:'#ffe08a'});return 0}
 if(tpVM('hau-tho-q')&&(P.stillT||0)>=2)m*=1-.3*tpH();return typeof cyTake==='function'?m*cyTake():m};
const tpSpMul=()=>1+.3*tpF('phong-hanh'),tpDashMul=()=>1-.2*tpF('phong-hanh');
const tpMpMul=()=>1+.4*tpF('tu-linh')+.4*tpF('huyen-thuy')+(typeof tp2F==='function'?.4*tp2F('huyen-nguyen')+.6*tp2F('thuong-hai'):0),tpCultMul=()=>1,tpElCost=()=>(tpVM('tu-linh')?1-.15*tpH():1)*rootSave();
const tpStoneMul=()=>1;   // thời gian mỗi viên linh thạch
const tpNgoBonus=()=>(tpF('thanh-tam')?1:0)+(tpF('thai-hu')?1:0);
const tpEssBonus=()=>Math.round(3*tpF('thanh-tam'));
const tpLifeBonus=()=>(tpVM('thanh-moc')?10*tpH():0)+(typeof tp2VM==='function'&&tp2VM('van-moc')?30:0)+(P.lifeExtra||0);
// ===== chọn tâm pháp chủ tu (trong tab Công Pháp) =====
const tpPick=document.createElement('div');tpPick.id='tpPick';tpPick.hidden=true;
tpPick.innerHTML='<div class="tpbox"><div class="ibar"><span class="ibt">📖 Tâm Pháp Đã Lĩnh Ngộ</span><button class="ix" id="tpX">✕</button></div><div class="tplist" id="tpList"></div></div>';
document.getElementById('cp').appendChild(tpPick);
function openTPPick(){
 const L=document.getElementById('tpList'),ids=Object.keys(P.tp.learned).sort((a,b)=>(ITEMS[b].def.hg||0)-(ITEMS[a].def.hg||0)),HT=P.lv>12;
 if(!ids.length)L.innerHTML='<div class="tpempty">Chưa lĩnh ngộ tâm pháp nào.<br>Mua sách tâm pháp ở <b>Lão Thủ Thư</b> (chân lầu Vạn Pháp Lâu, Thanh Vân Trấn), rồi bấm Lĩnh Ngộ trong Nhẫn Trữ Vật.</div>';
 else L.innerHTML=ids.map(id=>{const it=ITEMS[id],p=P.tp.learned[id],s=tpStage(id),on=P.tp.main===id,phu=HT&&P.tp.sub===id,D=it.def,nx=s<3?tpNeed(id,s+1):tpNeed(id,3),pv=s<3?(p-tpNeed(id,s))/(nx-tpNeed(id,s)):1;
  return '<div class="tpr'+(on||phu?' on':'')+'"><img src="'+it.icon+'" alt=""><div class="tpi"><b>'+it.name+(on?' · Chủ tu':phu?' · Phụ tu':'')+'</b><small>'+(D.hg?it.grade+' · ':'')+it.def.main[0]+' '+it.def.main[1]+'</small>'+(D.cy?'<small class="cy">✦ '+D.cy[0]+': '+D.cy[1]+'</small>':'')+
   '<div class="tpb"><i style="width:'+(pv*100).toFixed(1)+'%"></i><span>'+TP_SN[s]+(s<3?' · '+Math.floor(p)+'/'+nx:'')+'</span></div><small class="vm'+(s===3?' ok':'')+'">Viên Mãn: '+it.def.vm+'</small></div>'+
   '<div class="tpnut"><button data-id="'+id+'">'+(on?'Gỡ xuống':'Chủ Tu')+'</button>'+(s<3?'<button data-bq="'+id+'">Bế Quan</button>':'')+(HT&&!D.hg&&!on?'<button data-phu="'+id+'">'+(phu?'Bỏ phụ tu':'Phụ Tu')+'</button>':'')+'</div></div>'}).join('');
 tpPick.hidden=false;
}
tpPick.addEventListener('click',e=>{const bq=e.target.closest('button[data-bq]');if(bq){tpBeQuan(bq.dataset.bq);return}const f=e.target.closest('button[data-phu]');if(f){const id=f.dataset.phu;P.tp.sub=P.tp.sub===id?null:id;refreshStats();toast(P.tp.sub?'Phụ tu '+ITEMS[id].name+' (nửa hiệu lực)':'Đã bỏ phụ tu');openTPPick();renderCong();return}const b=e.target.closest('button[data-id]');if(!b)return;const id=b.dataset.id;setMainTP(P.tp.main===id?null:id);openTPPick();renderCong()});
document.getElementById('tpX').addEventListener('click',()=>{tpPick.hidden=true});
tpPick.addEventListener('pointerdown',e=>{if(e.target===tpPick)tpPick.hidden=true});

// ===== móc vào hệ thống chiến đấu =====
// đòn trúng yêu thú: hút máu (Phệ Huyết), bạo kích thiêu đốt (Liệt Diễm VM), kiếm khí đòn thứ 5 (Thái Ất VM), hạ yêu thú hồi máu (Phệ Huyết VM)
{const _hb=hitBoar;hitBoar=function(dmg,o={}){const b=B,h0=b&&yM(b);_hb(dmg,o);if(!b||o.dot)return;const dealt=Math.max(0,h0-yM(b));if(!dealt)return;
 const fp=o.phu?0:tpF('phe-huyet');if(fp&&P.ko<=0)P.hp=Math.min(ST.hp,P.hp+dealt*.04*fp);if(BUFF['bao-huyet']&&!o.phu&&P.ko<=0)P.hp=Math.min(ST.hp,P.hp+dealt*.05);
 if(tpVM('liet-diem')&&o.crit&&b.st!=='dead')b.burn={t:3,dps:Math.max(1,dealt*.1*tpH()),tk:0};
 if(tpVM('thai-at')&&!o.raw&&!o.el&&!o._ta&&typeof wType==='function'&&wType()==='kiem'&&b.st!=='dead'){P.taCnt=(P.taCnt||0)+1;
  if(P.taCnt>=5){P.taCnt=0;const r=rollDmg(2*tpH());floats.push({x:b.x,y:b.y-120,t:.8,s:'Kiếm khí!',c:'#bfe8ff'});spark(b.x,b.y-60,'#bfe8ff',14,110,.6,40);hitBoar(r.d,{kb:50,heavy:1,crit:r.crit,_ta:1})}}
 if(h0>0&&b.st==='dead'){tpOn(null,'kill',25);if(tpVM('phe-huyet')&&P.ko<=0)P.hp=Math.min(ST.hp,P.hp+ST.hp*.05*tpH())}}}
// bị đánh: ghi thời điểm (hồi máu ngoài chiến đấu), Huyền Thủy VM làm chậm kẻ địch, Cửu Chuyển VM hồi sinh
{const _hp=hurtPlayer;hurtPlayer=function(dmg,sx,sy){const h0=P.hp,att=B;_hp(dmg,sx,sy);if(P.hp>=h0)return;P.lastHurt=t0;
 if(tpVM('huyen-thuy')&&att&&att.st!=='dead'&&Math.random()<.2*tpH()){att.slow=2;att.slowK=.5;floats.push({x:att.x,y:att.y-90,t:.7,s:'Chậm!',c:'#8fd0ff'})}
 if(P.ko>0&&tpVM('cuu-chuyen')&&!(P.ccRev>0)){P.ccRev=300;P.ko=0;P.hp=Math.round(ST.hp*.3*tpH());banner.s='Cửu Chuyển · Hồi Sinh';banner.t=2.5;SFX.play('grand');spark(P.x,P.y-60,'#ff9a6a',20,120,1,40)}}}
