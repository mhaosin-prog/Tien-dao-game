// Trang bị Trúc Cơ: nguyên liệu, nơi rơi, đổi đồ cũ, hình hiệu ứng khi đủ 4 món.
// Chỉ số và hiệu ứng bộ: gear.js · công thức: FG_TC, FG_TCN (forge.js) · quặng: ORE_DEF (mine.js) · khiên vỡ: khien.js · công pháp nối tiếp: congphap.js
P.gBo=1;P.pqN=P.pqT=P.hqT=P.hqCd=P.loT=0;P.loK='';
const TC_NL={   // loài: [id, tên, giá bán, bộ, mô tả]
 da:['ban-thach-phien','Bàn Thạch Giáp Phiến',55,'hac','Phiến giáp bong ra từ lưng Thạch Giáp Thú Vương, kẽ đá còn đỏ lửa. Dày nặng, đao kiếm chém không vỡ.'],
 vuon:['ban-son-cot','Bàn Sơn Cốt',50,'hac','Xương tay Bàn Sơn Viên, đai vàng tự kết theo vân xương. Dùng làm khung giáp trụ, gõ vào vang như chuông.'],
 coc:['bang-thiem-bi','Huyền Băng Thiềm Bì',50,'hac','Da Huyền Băng Thiềm phủ sương không tan, lót trong giáp thì lửa không thấu.'],
 soi:['nguyet-lang-bi','Thương Nguyệt Lang Bì',50,'huyet','Da Thương Nguyệt Lang có vệt trăng khuyết, đêm xuống tự sáng. Nhẹ, dai, không cản đường kiếm.'],
 heo:['cu-nha','Huyết Nha Cự Nha',60,'huyet','Nanh lớn của Huyết Nha Lợn Vương, chóp đỏ như vừa nhúng máu. Gắn lên binh khí thì vết thương khó khép.'],
 bao:['tu-dien-giac','Tử Điện Giác',60,'huyet','Sừng Tử Điện Lôi Báo, lõi tím giam một tia sét chưa tan.'],
 nhen:['quy-mau-ti','Quỷ Mẫu Linh Ti',50,'loan','Tơ của Quỷ Mẫu Chu, trắng ánh tím. Dệt thành áo thì nhẹ như không mặc.'],
 dieu:['kim-duc-vu','Kim Dực Linh Vũ',60,'loan','Ba chiếc lông cánh Kim Dực Điêu, mép sắc như dao, cầm trong tay tự muốn bay lên.'],
 cao:['duoi-huyen-ho','Huyễn Hồ Vĩ Mao',55,'loan','Chòm lông đuôi Lục Vĩ Huyễn Hồ, hồ hỏa tím còn lượn quanh. Dẫn linh khí trơn tru.'],
 xa:['bich-xa-dam','Bích Xà Linh Đảm',70,'','Mật của Song Đầu Bích Xà. Tôi lưỡi binh khí Trúc Cơ, dùng thay được cho Xích Viêm Hỏa Tâm.'],
 qua:['xich-viem-tam','Xích Viêm Hỏa Tâm',70,'','Tim lửa của Xích Viêm Nha Vương, rời xác vẫn cháy. Tôi lưỡi binh khí Trúc Cơ, dùng thay được cho Bích Xà Linh Đảm.']};
for(const sp in TC_NL){const [id,name,sell,bo,desc]=TC_NL[sp],S=GSETS.find(x=>x.k===bo);
 ITEMS[id]={id,k:id,name,sell,cat:'yeu',type:'Yêu liệu · Yêu thú Trúc Cơ',grade:'Nhị Giai',icon:'assets/items/'+id+'.png',main:['Rèn',S?'Bộ '+S.n:'Kiếm, thương Trúc Cơ'],sub:[['Nguồn',TCN[sp]],['Rơi','2 đến 3 cái mỗi con'],['Giá bán','💎 '+sell]],sec2:'✦ Thông tin',desc,_img:loadImg('items/'+id+'.png')}}
for(const s in FG_TC)for(const p of FG_P){const o=ITEMS['kdt-'+s+'-'+p].sub;o.find(x=>x[0]==='Nguyên liệu')[1]=matTxt(FG_MAT[s][p]);o.find(x=>x[0]==='Nguồn')[1]=FG_TC[s].slice(0,3).map(id=>ITEMS[id].sub[0][1]).join(', ')}
ITEMS['mac-lan'].main=['Rèn','Bộ Hắc Thiết'];
// Tàn Đồ rơi theo bộ của con yêu thú, ưu tiên món chưa đủ 4 mảnh (tính cả mảnh đang giữ) nên không phí
const tcBo=b=>(TC_NL[tcSp(b)]||[])[3]||'';
function kdtTC(bo){const L=[];for(const s of bo?[bo]:Object.keys(FG_TC))for(const p of FG_P)L.push(s+'-'+p);const M=L.filter(k=>(P.kdk[k]||0)+invN('kdt-'+k)<4),A=M.length?M:L;return 'kdt-'+A[(Math.random()*A.length)|0]}
{const _=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B,o=b&&b.tc&&b.st!=='ken'&&TC_NL[tcSp(b)];_(x,y,L,boss,wolf);if(!o)return;const a=Math.random()*6.283;DROPS.push({id:o[0],n:2+(Math.random()<.5?1:0),x,y:y+6,vx:Math.cos(a)*90,vy:Math.sin(a)*45+14,z:0,vz:330,t:0})}}
// ===== đồ rèn trước v13.6: Trúc Cơ thì nâng Hắc Thiết, Huyết Nha lên chỉ số mới; Luyện Khí thì đổi sang Lang Bì cùng món, cùng phẩm, giữ sao và độ may mắn từng dòng =====
function boDoi(g,lv){const m=/^tb-(lang|hac|huyet)-(\w+)-(\d)$/.exec(g.t);if(!m)return;const cu={lang:[1,1],hac:[1.8,1.32],huyet:[3,1.8]}[m[1]],k=m[1]!=='lang'&&lv<13?'lang':m[1],S=GSETS.find(x=>x.k===k);g.t='tb-'+k+'-'+m[2]+'-'+m[3];
 for(const s in g.st){const v=g.st[s]*(GPCT[s]?S.pt/cu[1]:S.tm/cu[0]);g.st[s]=gIsP(s)?Math.round(v*10)/10:Math.max(1,Math.round(v))}}
// ===== hình hiệu ứng: hàng 0 khiên Hắc Thiết · 1 huyết khí Huyết Nha · 2 gió Thanh Loan; cột 0 hiện, 1 lớn, 2 đủ, 3 tan =====
const boIm=loadImg('fx/bo-do.webp'),BOV=[0,0,0];
function boVe(r,x,y,S,t,con,a){if(!boIm.complete||!boIm.naturalWidth||a<=0)return;const c=con<.35?3:t<.15?0:t<.3?1:2;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*(con<.35?con/.35:1)*(c===2?.85+.15*Math.sin(t0*9):1);ctx.drawImage(boIm,c*256,r*256,256,256,x-S/2,y-S/2,S,S);ctx.restore()}
{const _=drawKP;drawKP=function(){_();if(SG||P.ko>0)return;const y=P.y-(P.flh>0?pkZ():0);
 if(P.hqT>0)boVe(0,P.x,y-58,196,5-P.hqT,P.hqT,.8);if(P.pqN>0)boVe(1,P.x,y-62,190,BOV[1],P.pqT,.22+.13*P.pqN);if(P.loT>0&&P.loT<=5&&!P.ks)boVe(2,P.x,y-6,190,BOV[2],P.loT,.75)}}
{const _=updateGear;updateGear=function(dt){_(dt);BOV[1]=P.pqN>0?BOV[1]+dt:0;BOV[2]=P.loT>0&&P.loT<=5?BOV[2]+dt:0}}
// ===== quản trị =====
let boI=-1;function boAdm(){if(P.lv<13)return 'Cần Trúc Cơ Kỳ mới mặc được';const k=['hac','huyet','loan'][++boI%3];for(const p of ['ao','quan','giay','gang','kiem'])invAdd('tb-'+k+'-'+p+'-2',1);charPanel.refresh();return 'Nhận 5 món '+GSETS.find(s=>s.k===k).n+' Thượng Phẩm, bấm nữa để lấy bộ khác'}
