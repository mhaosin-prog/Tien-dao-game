// Danh hiệu nghề: Luyện Đan Sư, Luyện Khí Sư, Luyện Phù Sư, Trận Pháp Sư.
// Luyện Đan Sư: thanh kinh nghiệm luôn mở; lên sao bằng sách Luyện Đan Sư (Đan Lão bán) khi đủ điều kiện (lds.js). Nhất Tinh → Cửu Tinh:
// Nhất–Tam Tinh Sơ Giai (khung xanh ngọc), Tứ–Lục Tinh Trung Giai (khung tím), Thất–Cửu Tinh Cao Giai (khung đỏ vàng).
// Luyện Đan Sư nhận kinh nghiệm khi luyện đan: thành đan +12 (tinh hoa ≥ 90% thêm +6), thất bại +4, nổ lò +1.
const PROF=[{k:'dan',n:'Luyện Đan Sư',book:'nm-dan'},{k:'khi',n:'Luyện Khí Sư',book:'nm-khi'},{k:'phu',n:'Luyện Phù Sư',book:'nm-phu'},{k:'tran',n:'Trận Pháp Sư',book:'nm-tran'}];
const SAO_MO=2;   // sao cao nhất đang mở của cả bốn nghề. Từ sao kế tiếp: khóa, không hiện điều kiện (các mốc cũ trong ldsReq, lksReq, lpsReq, ltsReq chưa phải bản chốt)
const PROF_EXP=[100,250,500,900,1500,2400,3600,5200,7500];   // kinh nghiệm cần để lên sao kế tiếp
const STAR_N=['','Nhất','Nhị','Tam','Tứ','Ngũ','Lục','Thất','Bát','Cửu'],GIAI=['Sơ Giai','Trung Giai','Cao Giai'];
const GIAI_COL=['#d6ffd6','#e6dcff','#ffe7a0'],GIAI_COL_K={khi:['#eef2f6','#bfe0ff','#ffd27a'],phu:['#ff5040','#b8ffe0','#ffd86a']};   // Luyện Phù Sư: đỏ chu sa · ngọc bích · kim hoàng   // Luyện Khí Sư: bạc · lam thép · vàng cam
const giaiCol=(k,s)=>(GIAI_COL_K[k]||GIAI_COL)[giaiOf(s)];
const badgeSrc=(k,s)=>'assets/title/'+(k!=='dan'?k+'-':'')+'badge'+s+'.png';
const giaiOf=s=>Math.min(2,Math.floor((s-1)/3));
P.prof={};for(const p of PROF)P.prof[p.k]={on:p.k==='dan'?1:0,exp:0,star:0};P.title=null;
const TITLE_IMG_K={};for(const k of ['khi','phu','tran'])TITLE_IMG_K[k]={plaque:[1,2,3].map(i=>loadImg('title/'+k+'-plaque'+i+'.png')),badge:[1,2,3,4,5,6,7,8,9].map(i=>loadImg('title/'+k+'-badge'+i+'.png'))};
const TITLE_IMG={plaque:[1,2,3].map(i=>loadImg('title/plaque'+i+'.png')),badge:[1,2,3,4,5,6,7,8,9].map(i=>loadImg('title/badge'+i+'.png'))};
const profName=(k,s)=>{const p=PROF.find(x=>x.k===k);return p.n+(s?' · '+STAR_N[s]+' Tinh':'')};
// sách nhập môn
for(const p of PROF){const sold=p.k==='dan';
 ITEMS[p.book]={id:p.book,name:p.n.replace(' Sư','')+' Nhập Môn',cat:'cong',type:'Sách nhập môn',grp:'Sách',grade:'Nhập Môn',icon:'assets/title/book.png',
  price:sold?120:0,sell:sold?40:0,main:['Mở khóa','Nghề '+p.n],sub:[['Kinh nghiệm',p.k==='dan'?'Nhận khi luyện đan':'Sắp có']],sec2:'✦ Thông tin',
  desc:'Sách nhập môn '+p.n.toLowerCase()+'. Lĩnh ngộ để bước vào con đường '+p.n+', mở thanh kinh nghiệm trong mục Danh Hiệu.',use:1,useTxt:'📖 Lĩnh Ngộ',profBook:p.k}}
const DL_BOOKS=[];   // Đan Lão bán sách Luyện Đan Sư (lds.js thêm vào)
function learnProf(id){const k=ITEMS[id].profBook,s=P.prof[k];
 if(s.on){toast('Đã lĩnh ngộ '+ITEMS[id].name+' rồi');return false}
 s.on=1;SFX.play('ascend');toast('Lĩnh ngộ '+ITEMS[id].name+': bước vào con đường '+profName(k,0));renderTitles();return true}
// kinh nghiệm dồn tới đầy thanh rồi dừng; lên sao phải tấn thăng trong sách Luyện Đan Sư
function profExp(k,n){const s=P.prof[k];if(!s||!s.on||s.star>=9)return;const need=PROF_EXP[s.star],was=s.exp;s.exp=Math.min(need,s.exp+n);
 if(was<need&&s.exp>=need&&s.star<SAO_MO&&(k!=='dan'||s.star>=1))toast('Kinh nghiệm '+profName(k,s.star)+' đã đầy · mở sách '+PROF.find(x=>x.k===k).n+' để tấn thăng');
 renderTitles()}
// ===== danh hiệu trên đầu =====
let titleCache={};
function titleCanvas(k,s){const key=k+s;if(titleCache[key])return titleCache[key];
 const TI=TITLE_IMG_K[k]||TITLE_IMG,pl=TI.plaque[giaiOf(s)],bd=TI.badge[s-1];if(!pl.complete||!bd.complete||!pl.naturalWidth)return null;
 const W=440,PH=Math.round(W*pl.naturalHeight/pl.naturalWidth),B=104,c=document.createElement('canvas');c.width=W+B*.62;c.height=Math.max(PH,B);
 const g=c.getContext('2d'),py=(c.height-PH)/2,px=B*.62;g.drawImage(pl,px,py,W,PH);
 let fs=30;const fnt=()=>g.font='bold '+fs+'px "Noto Serif","Times New Roman",serif';fnt();while(fs>16&&g.measureText(profName(k,s)).width>W*.6){fs--;fnt()}g.textAlign='center';g.textBaseline='middle';
 const txt=profName(k,s),cx=px+W*.55,cy=py+PH/2+1;g.lineWidth=6;g.strokeStyle='rgba(20,8,0,.9)';g.strokeText(txt,cx,cy);g.fillStyle=giaiCol(k,s);g.fillText(txt,cx,cy);
 g.drawImage(bd,0,(c.height-B)/2,B,B);
 return titleCache[key]=c}
function drawTitle(){if(!P.title||!started)return;const s=P.prof[P.title];if(!s||!s.star)return;const c=titleCanvas(P.title,s.star);if(!c)return;
 const w=c.width*.66,h=c.height*.66,y=P.y-146-h/2;ctx.save();if(stealthOn())ctx.globalAlpha=.3;
 if(s.star>=7){ctx.shadowColor='rgba(255,210,110,.8)';ctx.shadowBlur=10+4*Math.sin(t0*3)}
 ctx.drawImage(c,P.x-w/2,y-h/2,w,h);ctx.restore()}
// ===== mục Danh Hiệu trong bảng nhân vật =====
function renderTitles(){const box=document.getElementById('cpTitle');if(!box||box.hidden)return;
 box.innerHTML='<div class="dhlist">'+PROF.map(p=>{const s=P.prof[p.k],need=s.star<9?PROF_EXP[s.star]:0;
  return '<div class="dhrow'+(s.on?'':' off')+'"><div class="dhb">'+(s.star?'<img src="'+withVer(badgeSrc(p.k,s.star))+'" alt="">':'<span>Chưa</span>')+'</div>'+
   '<div class="dhm"><div class="dhn"><b>'+p.n+'</b>'+(s.star?'<em style="color:'+giaiCol(p.k,s.star)+'">'+STAR_N[s.star]+' Tinh · '+GIAI[giaiOf(s.star)]+'</em>':'<small>(Chưa)</small>')+'</div>'+
   (s.on?(s.star<9?'<div class="dhbar"><i style="width:'+(100*s.exp/need).toFixed(1)+'%"></i><span>'+s.exp+' / '+need+'</span></div>':'<div class="dhbar max"><i style="width:100%"></i><span>Viên mãn</span></div>')
    :'<div class="dhlock">🔒 '+(p.k==='tran'?'Mua Trận Bàn ở Lão Thủ Thư để bắt đầu':'Nghề '+p.n+' chưa mở')+'</div>')+(s.on&&s.star>=SAO_MO&&s.star<9?'<div class="dhlock">🔒 '+STAR_N[s.star+1]+' Tinh chưa mở, sẽ cập nhật sau</div>':p.k==='dan'&&s.star<9?'<div class="dhlock">📖 Tấn thăng bằng sách Luyện Đan Sư (Đan Lão bán)</div>':p.k==='khi'&&s.on&&s.star<9?'<div class="dhlock">📖 Tấn thăng bằng sách Luyện Khí Sư (Thợ Rèn bán) · mỗi sao +3% tỉ lệ rèn</div>':p.k!=='dan'&&s.on&&s.star<9?'<div class="dhlock">📖 Tấn thăng bằng sách '+p.n+' (Lão Thủ Thư bán) · mỗi sao +3% tỉ lệ '+(p.k==='phu'?'luyện phù':'khắc trận')+'</div>':'')+'</div>'+
   (s.star?'<button class="dhwear'+(P.title===p.k?' on':'')+'" data-k="'+p.k+'">'+(P.title===p.k?'Đang đeo':'Đeo')+'</button>':'')+'</div>'}).join('')+'</div>';
 box.querySelectorAll('.dhwear').forEach(b=>b.onclick=()=>{P.title=P.title===b.dataset.k?null:b.dataset.k;renderTitles();toast(P.title?'Đeo danh hiệu '+profName(P.title,P.prof[P.title].star):'Đã gỡ danh hiệu')})}
