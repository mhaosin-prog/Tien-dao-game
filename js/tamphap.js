// Tâm pháp Hoàng Giai Hạ Phẩm (không thuộc tính): mua ở Lão Thủ Thư, lĩnh ngộ trong Nhẫn Trữ Vật, chủ tu ở tab Công Pháp.
// Độ thuần thục: Nhập Môn → Tiểu Thành → Đại Thành → Viên Mãn (hiệu lực ¼ → ½ → ¾ → đầy đủ, Viên Mãn mở đặc hiệu).
const TP_ST=[0,1200,3000,6000],TP_SN=['Nhập Môn','Tiểu Thành','Đại Thành','Viên Mãn'],TP_F=[.25,.5,.75,1];
const TP_DEF=[
 {k:'liet-huyet',n:'Liệt Huyết Quyết',w:['Liệt','Huyết','Quyết'],ink:'#7a1410',em:'⚔️',grp:'Công',
  main:['Tấn Công / Tỷ Lệ CM','+30% / +5%'],vm:'Sinh Lực dưới 50%: Tấn Công thêm +10%',src:'đánh trúng yêu thú',
  desc:'Tâm pháp luyện khí huyết, thúc đẩy huyết khí sôi trào để tăng sát thương.'},
 {k:'thiet-cot',n:'Thiết Cốt Công',w:['Thiết','Cốt','Công'],ink:'#4a2c12',em:'🛡️',grp:'Thủ',
  main:['Sinh Lực / Phòng Thủ','+30% / +35%'],vm:'Đòn nặng (trên 10% Sinh Lực) giảm thêm 20% sát thương',src:'chịu đòn',
  desc:'Tôi luyện gân cốt như sắt thép, thân thể vững vàng, khó bị đánh gục.'},
 {k:'phong-hanh',n:'Phong Hành Thuật',w:['Phong','Hành','Thuật'],ink:'#14502a',em:'💨',grp:'Tốc',
  main:['Tốc Độ / Thể Lực hồi','+15 / +30%'],vm:'Phóng xong, đòn kế tiếp +25% sát thương',src:'chạy và Phóng',
  desc:'Thân pháp như gió, di chuyển nhẹ nhàng, Phóng tốn ít thể lực hơn 20%.'},
 {k:'tu-linh',n:'Tụ Linh Quyết',w:['Tụ','Linh','Quyết'],ink:'#123a6e',em:'💠',grp:'Tu luyện',
  main:['Tu luyện / Linh Khí tối đa','+25% / +30%'],vm:'Thuộc tính và chiêu ngoại phóng tốn ít hơn 15% Linh Khí',src:'hấp thụ linh thạch',
  desc:'Pháp môn tụ linh khí thiên địa vào đan điền, tu luyện nhanh hơn, Linh Khí hồi nhanh hơn 40%.'},
];
const bookImg=loadImg('items/book-hoang.webp'),TPS=[];
P.tp={learned:{},main:null};
for(const d of TP_DEF){
 const it={id:'tp-'+d.k,k:d.k,def:d,name:d.n,price:200,cat:'cong',type:'Tâm Pháp · '+d.grp,grp:'Tâm Pháp · '+d.grp,grade:'Hoàng Giai Hạ Phẩm',
  icon:'assets/items/book-hoang.webp',main:d.main,sub:[['Viên Mãn',d.vm],['Thuần thục nhờ','Tu luyện, '+d.src],['Giá','💎 200']],sec2:'✦ Thông tin',
  desc:d.desc+' Chỉ phát huy ở Luyện Khí Kỳ.',use:1,learn:1,useTxt:'📖 Lĩnh Ngộ'};
 ITEMS[it.id]=it;TPS.push(it);
}
// ghép bìa: bìa Hoàng Giai + tên viết dọc trên nhãn giấy + biểu tượng trong ô tròn
function makeBook(d){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(bookImg,0,0,256,256);
 g.save();g.translate(152,82);g.rotate(-.26);g.textAlign='center';g.textBaseline='middle';g.fillStyle=d.ink;
 g.font='bold 22px "Noto Serif","Times New Roman",serif';d.w.forEach((w,i)=>g.fillText(w,0,(i-1)*26));g.restore();
 g.save();g.translate(208,155);g.font='22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(d.em,0,1);g.restore();
 return c;
}
bookImg.addEventListener('load',()=>{for(const it of TPS){const c=makeBook(it.def);it._img=c;try{it.icon=c.toDataURL('image/png')}catch(_){}}if(typeof charPanel!=='undefined')charPanel.refresh()});
// ===== thuần thục =====
const tpStage=id=>{const p=P.tp.learned[id]||0;let s=0;while(s<3&&p>=TP_ST[s+1])s++;return s};
const tpMain=k=>P.tp.main==='tp-'+k;
const tpF=k=>tpMain(k)&&P.lv>=1&&P.lv<=12?TP_F[tpStage(P.tp.main)]:0;   // chỉ có hiệu lực ở Luyện Khí Kỳ
const tpVM=k=>tpMain(k)&&tpStage(P.tp.main)===3;
function tpGain(n){
 const id=P.tp.main;if(!id||P.lv<1)return;const s0=tpStage(id);P.tp.learned[id]=Math.min(TP_ST[3],(P.tp.learned[id]||0)+n);const s1=tpStage(id);
 if(s1>s0){refreshStats();SFX.play('ascend');floats.push({x:P.x,y:P.y-170,t:1.8,s:ITEMS[id].name+' · '+TP_SN[s1],c:'#ffe08a'});if(s1===3){banner.s=ITEMS[id].name+' · Viên Mãn';banner.t=3}}
}
const tpOn=(k,src,n)=>{if(tpMain(k))tpGain(n)};   // nguồn thuần thục riêng của từng tâm pháp
function learnTP(id){
 if(!P.root||P.lv<1){toast('Cần đạt Luyện Khí Tầng 1 mới lĩnh ngộ được tâm pháp');return false}
 if(id in P.tp.learned){toast('Đã lĩnh ngộ '+ITEMS[id].name);return false}
 P.tp.learned[id]=0;if(!P.tp.main){P.tp.main=id;refreshStats()}
 SFX.play('ascend');spark(P.x,P.y-60,'#ffe08a',14,90,.9,40);toast('Lĩnh ngộ '+ITEMS[id].name+(P.tp.main===id?' · đã chủ tu':' · vào tab Công Pháp để chủ tu'));
 return true;
}
function setMainTP(id){P.tp.main=id;refreshStats();if(id)toast('Chủ tu '+ITEMS[id].name)}
function updateTP(dt){if(P.med&&P.tp.main)tpGain(dt)}   // ngồi tu luyện: 1 điểm mỗi giây
// ===== hệ số chỉ số (gọi từ các hệ thống khác) =====
function tpMod(s){
 const a=tpF('liet-huyet'),b=tpF('thiet-cot'),c=tpF('phong-hanh'),d=tpF('tu-linh');
 if(a){s.atk=Math.round(s.atk*(1+.3*a));s.atkT=Math.round(s.atkT*(1+.3*a));s.crT+=5*a}
 if(b){s.hp=Math.round(s.hp*(1+.3*b));s.def=Math.round(s.def*(1+.35*b))}
 if(c)s.spd+=Math.round(15*c);
 if(d&&s.mp>0)s.mp=Math.round(s.mp*(1+.3*d));
}
const tpDmgMul=()=>{let m=1;if(tpVM('liet-huyet')&&P.hp<ST.hp*.5)m*=1.1;if(P.pdNext){m*=1.25;P.pdNext=0}return m};
const tpTakeMul=d=>tpVM('thiet-cot')&&d>ST.hp*.1?.8:1;
const tpSpMul=()=>1+.3*tpF('phong-hanh'),tpDashMul=()=>1-.2*tpF('phong-hanh');
const tpMpMul=()=>1+.4*tpF('tu-linh'),tpCultMul=()=>1+.25*tpF('tu-linh'),tpElCost=()=>tpVM('tu-linh')?.85:1;
// ===== chọn tâm pháp chủ tu (trong tab Công Pháp) =====
const tpPick=document.createElement('div');tpPick.id='tpPick';tpPick.hidden=true;
tpPick.innerHTML='<div class="tpbox"><div class="ibar"><span class="ibt">📖 Tâm Pháp Đã Lĩnh Ngộ</span><button class="ix" id="tpX">✕</button></div><div class="tplist" id="tpList"></div></div>';
document.getElementById('cp').appendChild(tpPick);
function openTPPick(){
 const L=document.getElementById('tpList'),ids=Object.keys(P.tp.learned);
 if(!ids.length)L.innerHTML='<div class="tpempty">Chưa lĩnh ngộ tâm pháp nào.<br>Mua sách tâm pháp ở <b>Lão Thủ Thư</b> (chân lầu Vạn Pháp Lâu, Thanh Vân Trấn), rồi bấm Lĩnh Ngộ trong Nhẫn Trữ Vật.</div>';
 else L.innerHTML=ids.map(id=>{const it=ITEMS[id],p=P.tp.learned[id],s=tpStage(id),on=P.tp.main===id,nx=s<3?TP_ST[s+1]:TP_ST[3],pv=s<3?(p-TP_ST[s])/(nx-TP_ST[s]):1;
  return '<div class="tpr'+(on?' on':'')+'"><img src="'+it.icon+'" alt=""><div class="tpi"><b>'+it.name+'</b><small>'+it.def.main[0]+' '+it.def.main[1]+'</small>'+
   '<div class="tpb"><i style="width:'+(pv*100).toFixed(1)+'%"></i><span>'+TP_SN[s]+(s<3?' · '+Math.floor(p)+'/'+nx:'')+'</span></div><small class="vm'+(s===3?' ok':'')+'">Viên Mãn: '+it.def.vm+'</small></div>'+
   '<button data-id="'+id+'">'+(on?'Gỡ xuống':'Chủ Tu')+'</button></div>'}).join('');
 tpPick.hidden=false;
}
tpPick.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b)return;const id=b.dataset.id;setMainTP(P.tp.main===id?null:id);openTPPick();renderCong()});
document.getElementById('tpX').addEventListener('click',()=>{tpPick.hidden=true});
tpPick.addEventListener('pointerdown',e=>{if(e.target===tpPick)tpPick.hidden=true});
