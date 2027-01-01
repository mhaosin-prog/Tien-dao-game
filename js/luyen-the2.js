// LUYỆN THỂ Ở GIA VIÊN: bài tập (thác nước, cọc đá, tảng đá, bệ đứng tấn, vòng đá chân), thùng ngâm thuốc, mệt mỏi và chấn thương nhẹ.
// Ba bài đứng yên (thác, cọc, bệ) tự rèn chậm; bấm nút hoặc nút Đánh đúng lúc vòng sáng khít thì được thêm điểm. Vác đá, đeo đá: đi lại, chạy trong sân.
// Mệt lưu ở P.lt.moi {bộ phận:0..100}, chấn thương P.lt.thuong {bộ phận:giây còn lại}, thuốc đang ngấm P.lt.tam {k,t}.
const LT_IMG={thac:loadImg('props/lt-thac.webp'),do:loadImg('props/lt-do.webp'),tap:loadImg('sprites/lt-tap.webp')};
const LT_MOI_G=.55,LT_NGHI=.28,LT_THUONG=300,LT_NHIP=1,LT_LECH=.2;   // mệt mỗi giây tập · hồi mỗi giây nghỉ · chấn thương 5 phút · nhịp 1 giây, lệch cho phép
const LT_VT=[   // S: cỡ ô ảnh · bk: bán kính cản đường · ng: chỗ đứng tập · g: khoảng cách hiện nút
 {k:'nguc',x:1360,y:338,S:300,bk:[118,16],ng:[0,3],t:'💦 Đứng Thác',g:150},
 {k:'dau',x:1045,y:486,c:0,S:150,bk:[30,10],ng:[-50,1],t:'🗿 Húc Cọc Đá',g:110},
 {k:'bung',x:1325,y:548,c:3,S:150,bk:[0,0],ng:[0,-13],t:'🌀 Đứng Tấn',g:95,nen:1},
 {k:'lung',x:1150,y:640,c:1,S:104,bk:[34,11],t:'🪨 Vác Đá',g:100},
 {k:'chan',x:1300,y:690,c:2,S:96,bk:[0,0],t:'⛓️ Đeo Đá Chân',g:90,nen:1},
 {k:'tang',x:1462,y:560,c:4,S:180,bk:[70,20],ng:[0,1],t:'🛁 Ngâm Thuốc',g:135}],ltChoTap=k=>LT_VT.find(v=>v.k===k);
// ===== thuốc ngâm, cao dán =====
const LT_TH={
 'lt-goi-xanh':{n:'Thảo Mộc Dục Dược',m:2,T:300,c:5,h:[['n1-01',2],['n1-03',2],['n1-13',1]],pr:80,g:'Nhất Phẩm',d:'Lá thơm nấu nước, da thịt mềm ra, đòn luyện ngấm sâu hơn.'},
 'lt-goi-do':{n:'Xích Huyết Dục Dược',m:3,T:300,c:6,h:[['n1-06',2],['n1-15',1],['n1-22',2]],pr:220,g:'Nhất Phẩm',d:'Thuốc đỏ như máu, nóng tới xương. Ngâm xong gân cốt kêu răng rắc.'},
 'lt-goi-vang':{n:'Kim Cốt Dục Dược',m:4,T:480,c:7,h:[['n2-01',1],['n2-03',1],['n1-05',3]],pr:1200,g:'Nhị Phẩm',d:'Huyết sâm và tử kim chi nấu cạn một đêm, nước vàng óng như cao.'}},LT_DO=[];
for(const id in LT_TH){const d=LT_TH[id];d.id=id;ITEMS[id]={id,name:d.n,price:d.pr,sell:Math.round(d.pr*.3),cat:'lieu',type:'Thuốc Ngâm · Luyện Thể',grp:'Luyện Thể',grade:d.g,icon:'assets/items/'+id+'.webp',main:['Luyện Thể','nhanh ×'+d.m+' trong '+d.T/60+' phút'],sub:[['Khi ngâm','Rèn Nội tạng, tan 50 mệt mỏi ở mọi bộ phận'],['Nấu từ',d.h.map(([h,n])=>ITEMS['duoc-'+h].name+' ×'+n).join(', ')],['Dùng ở','Thùng thuốc trong Gia Viên']],sec2:'✦ Thông tin',desc:d.d+' Không cộng dồn với Luyện Cốt Đan, chỉ tính loại cao hơn. Hết giờ là hết tác dụng.',use:1,ltd:1,useTxt:'🛁 Mang Ra Thùng'};LT_DO.push(ITEMS[id])}
ITEMS['lt-cao']={id:'lt-cao',name:'Hắc Ngọc Cao',price:120,sell:36,cat:'lieu',type:'Cao Dán · Luyện Thể',grp:'Luyện Thể',grade:'Nhất Phẩm',icon:'assets/items/lt-cao.webp',main:['Chấn thương','khỏi ngay'],sub:[['Tác dụng','Khỏi mọi chấn thương, tan hết mệt mỏi'],['Nguồn','Dược Lão']],sec2:'✦ Thông tin',desc:'Cao đen dán lên chỗ sưng, nóng một lúc rồi mát lạnh.',use:1,ltd:1,useTxt:'🩹 Dán Cao'};LT_DO.push(ITEMS['lt-cao']);
const ltO=(n)=>{const o=ltKho();if(!o[n]||typeof o[n]!=='object')o[n]={};return o[n]},ltMoi=k=>Math.max(0,Math.min(100,+ltO('moi')[k]||0)),ltThuong=k=>Math.max(0,Math.min(LT_THUONG,+ltO('thuong')[k]||0));
const ltTam=()=>{const t=ltKho().tam;return t&&t.t>0&&LT_TH[t.k]?LT_TH[t.k].m:1};
function ltDung(id){if(id!=='lt-cao'){toast(scene==='home'?'Tới thùng thuốc trong sân rồi bấm Ngâm Thuốc':'Thùng thuốc đặt ở Gia Viên');return false}
 const T=LT_BP.filter(b=>ltThuong(b.k)>0||ltMoi(b.k)>1);if(!T.length){toast('Thân thể khỏe mạnh, chưa cần dán cao');return false}ltKho().moi={};ltKho().thuong={};SFX.play('absorb');spark(P.x,P.y-60,'#9fe8c8',14,80,.9,40);toast('Dán cao xong, gân cốt nhẹ hẳn');return true}
// ===== đang tập =====
let LTT=null;   // {k,v:vật, d: giây từ nhịp trước, n: chuỗi đúng nhịp, h: giây từ cú húc, x0,y0: chỗ đứng cũ, mat: hướng mặt}
const ltDung_=k=>k==='nguc'||k==='dau'||k==='bung';   // bài đứng yên
let ltGan=null,ltFR=0;
const ltBtn=document.createElement('button'),ltNg=document.createElement('button');ltBtn.id='ltBtn';ltNg.id='ltNg';for(const b of [ltBtn,ltNg]){b.hidden=true;b.innerHTML='<b></b>';document.getElementById('ctxB').appendChild(b)}
const ltMe=(k,n)=>{const o=ltO('moi'),a=ltMoi(k);o[k]=Math.min(100,a+n);if(a<75&&o[k]>=75)floats.push({x:P.x,y:P.y-190,t:2,s:LTB[k].n+' sắp quá sức, nên nghỉ',c:'#ffb35a'});if(o[k]>=100){o[k]=60;ltO('thuong')[k]=LT_THUONG;SFX.play('hurt');shake(5,.3);toast(LTB[k].n+' bị thương vì rèn quá sức: nghỉ 5 phút, hoặc dán Hắc Ngọc Cao');floats.push({x:P.x,y:P.y-170,t:1.8,s:'Quá sức!',c:'#ff7a6a',big:1});ltThoi()}};
function ltBatDau(v){const k=v.k;if(P.lv<1||!P.root){toast('Đạt Luyện Khí Tầng 1 mới rèn được thân thể');return}if(ltThuong(k)>0){toast(LTB[k].n+' đang bị thương, còn '+gTg(ltThuong(k)));return}
 if(P.fly||P.flh>0){toast('Đang ngự kiếm, hạ xuống đã');return}if(k==='tang'){ltBMo();return}
 if(ltM(k)>=ltTran(k)-1e-9){toast(ltM(k)>=P.lv-1e-9?LTB[k].n+' đã tới trần của '+realmName():'Cần '+LT_CP[LTB[k].cp].n+' để rèn tiếp');return}
 setMed(0);P.atk=P.dash=0;P.ks=null;LTT={k,v,d:0,n:0,h:9,t:0,x0:P.x,y0:P.y,mat:1,cong:0};if(ltDung_(k)){P.x=v.x+v.ng[0];P.y=v.y+v.ng[1];P.dir=k==='dau'?'right':'down'}else{SFX.play('fall');dust(P.x,P.y,8,0,0,70,1.2)}
 if(!P.ltHD)P.ltHD={};if(!P.ltHD[k]){P.ltHD[k]=1;toast(ltDung_(k)?'Bấm nút khi hai vòng sáng khít nhau để rèn nhanh hơn. Kéo cần để nghỉ':k==='lung'?'Đi quanh sân để rèn Lưng':'Chạy quanh sân để rèn Chân')}}
const gTg=s=>{s=Math.ceil(s);return s>=60?Math.floor(s/60)+' phút '+(s%60?s%60+' giây':''):s+' giây'};
function ltThoi(){const T=LTT;if(!T)return;LTT=null;if(ltDung_(T.k)||T.k==='tang'){P.x=T.x0;P.y=T.y0;if(!walkOK(P.x,P.y,0))for(let i=0;i<60;i++){const a=i*2.4,r=20+i*4,x=T.v.x+Math.cos(a)*r,y=T.v.y+40+Math.sin(a)*r*.6;if(walkOK(x,y,0)){P.x=x;P.y=y;break}}}
 if(T.cong>=1)floats.push({x:P.x,y:P.y-150,t:1.6,s:LTB[T.k].n+': +'+Math.round(T.cong)+' điểm rèn',c:'#bff0d0'});saveNow()}
const ltDiem=n=>{const T=LTT;ltRen(T.k,n,1);if(LTT)LTT.cong+=n*trMul()*ltToc(T.k)};
function ltNhan(){const T=LTT;if(!T||!ltDung_(T.k)||T.t<.3)return;const ok=Math.abs(T.d-LT_NHIP)<=LT_LECH;if(ok){T.n++;const n=4+Math.min(6,T.n);floats.push({x:P.x+34,y:P.y-128,t:.8,s:'Đúng nhịp +'+n,c:'#ffe08a',big:T.n%5===0?1:0});SFX.play(T.k==='dau'?'hitH':'perfect');ltDiem(n)}else{T.n=0;floats.push({x:P.x+34,y:P.y-128,t:.7,s:'Lệch nhịp',c:'#b8c4d0'});ltMe(T.k,3)}if(LTT)ltHuc(ok?1:.5)}
function ltHuc(f){const T=LTT;T.d=0;T.h=0;const v=T.v;if(T.k==='dau'){shake(3*f,.14);dust(v.x-12,v.y-2,Math.round(7*f),-60,0,60,1);if(f===1)kpBurst('da',v.x-18,v.y-92,5,240,{r:8});v.rung=.3*f}else if(T.k==='nguc'){for(let i=0;i<8*f;i++)spark(P.x+(Math.random()-.5)*50,P.y-100,'#cfefff',1,120,.5,-60);if(f===1)kpWave(P.x,P.y-2,90,'#bfe6ff',{lw:5,L:.4})}else if(f===1){kpWave(P.x,P.y+4,85,'#ffe0a0',{lw:5,L:.4});dust(P.x,P.y+6,6,0,0,90,1)}}
function ltChay(dt){const o=ltKho();
 for(const b of LT_BP){const k=b.k;if(ltThuong(k)>0){o.thuong[k]-=dt;if(o.thuong[k]<=0){delete o.thuong[k];toast(b.n+' đã lành, rèn tiếp được rồi')}}if(!(LTT&&LTT.k===k)&&ltMoi(k)>0)o.moi[k]=Math.max(0,ltMoi(k)-LT_NGHI*dt)}
 if(o.tam&&!(o.tam.t>0&&LT_TH[o.tam.k]))o.tam=null;if(o.tam&&(o.tam.t-=dt)<=0){o.tam=null;toast('Dược lực đã ngấm hết')}
 for(const v of LT_VT)if(v.rung>0)v.rung-=dt;
 const T=LTT;if(!T)return;T.t+=dt;if(scene!=='home'||P.ko>0||P.hurt>0||P.lock||FD.to||P.fly||P.med||P.ks||P.dash>0){ltThoi();return}
 const vx=joy.x+held.right-held.left,vy=joy.y+held.down-held.up,keo=Math.hypot(vx,vy)>.35;
 if(ltDung_(T.k)||T.k==='tang'){if(keo&&T.t>.35){ltThoi();return}const v=T.v;P.x=v.x+v.ng[0];P.y=v.y+v.ng[1];P.moving=P.run=false;P.atk=P.rec=0;P.dir=T.k==='dau'?'right':'down'}
 if(T.k==='tang'){ltDiem(8*dt);T.g=(T.g||0)+dt;if(T.g>=15){const id=T.th;ltKho().tam={k:id,t:LT_TH[id].T};for(const b of LT_BP)if(ltMoi(b.k))o.moi[b.k]=Math.max(0,ltMoi(b.k)-50);SFX.play('grand');banner.s=LT_TH[id].n;banner.t=2.6;toast('Dược lực đã ngấm: Luyện Thể nhanh ×'+LT_TH[id].m+' trong '+LT_TH[id].T/60+' phút');ltThoi()}return}
 if(ltM(T.k)>=ltTran(T.k)-1e-9){ltThoi();return}
 if(ltDung_(T.k)){T.d+=dt;T.h+=dt;ltDiem(2*dt);if(!LTT)return;ltMe(T.k,LT_MOI_G*dt);if(LTT&&T.d>LT_NHIP+LT_LECH+.1){T.n=0;ltHuc(.35)}return}
 if(P.atk>0)P.atk=0;if(Math.abs(vx)>.1)T.mat=vx<0?-1:1;
 if(T.k==='lung'){P.run=false;if(P.moving){ltDiem(5*dt);if(LTT)ltMe('lung',LT_MOI_G*dt);T.b=(T.b||0)+dt;if(T.b>.42){T.b=0;dust(P.x,P.y-2,3,0,0,30,1);SFX.play('step')}}}
 else if(P.moving&&P.run){ltDiem(6*dt);if(LTT)ltMe('chan',LT_MOI_G*dt)}}
{const _=updateDummy;updateDummy=function(dt){_(dt);if(!SG&&started&&P.lv>0)ltChay(dt);
  const on=started&&scene==='home'&&!P.lock&&!FD.to&&!P.ks&&P.ko<=0&&!FPLACE;ltGan=null;if(on&&!LTT)for(const v of LT_VT){const d=Math.hypot(P.x-v.x,(P.y-v.y-(v.k==='nguc'?20:0))*1.25);if(d<v.g&&(!ltGan||d<ltGan.d_)){v.d_=d;ltGan=v}}
  if(P.lv<4&&ltGan&&(!/^(lung|chan|tang)$/.test(ltGan.k)||P.ctr&&P.nd<41))ltGan=null;   // trước Trung Kỳ: chỉ tảng đá, vòng đá, thùng thuốc, và phải tới chương ba
 setHid(ltBtn,!(ltGan||LTT&&ltDung_(LTT.k)));setHid(ltNg,!LTT);const t=LTT?'👊 Đúng Nhịp':ltGan?ltGan.t:'';if(ltBtn._t!==t){ltBtn._t=t;ltBtn.firstChild.textContent=t}const u=LTT?LTT.k==='lung'?'🪨 Đặt Đá Xuống':LTT.k==='chan'?'⛓️ Tháo Đá':LTT.k==='tang'?'✖ Đứng Dậy':'✖ Nghỉ':'';if(ltNg._t!==u){ltNg._t=u;ltNg.firstChild.textContent=u}
  setCls(ltBtn,'nhip',!!LTT&&ltDung_(LTT.k)&&Math.abs(LTT.d-LT_NHIP)<=LT_LECH);if(scene==='home'&&FURN.length)ltDon()}}
// lò, án đã đặt trúng chỗ của bài tập: cất lại vào nhẫn
function ltDon(){for(let i=FURN.length-1;i>=0;i--){const f=FURN[i];if(LT_VT.some(v=>Math.hypot(f.x-v.x,(f.y-v.y)*1.6)<v.S*.42)){FURN.splice(i,1);invPut(f.id,1);toast(ITEMS[f.id].name+' đặt trúng sân tập, đã cất vào nhẫn')}}}
{const _=loSpotOK;loSpotOK=function(x,y){return _(x,y)&&!LT_VT.some(v=>Math.hypot(x-v.x,(y-v.y)*1.6)<v.S*.42+40)}}
{const _=walkHome;walkHome=function(x,y,b){if(!_(x,y,b))return false;for(const v of LT_VT){if(!v.bk[0]||v.k==='lung'&&LTT&&LTT.k==='lung')continue;const dx=(x-v.x)/v.bk[0],dy=(y-v.y)/v.bk[1];if(dx*dx+dy*dy<1)return !!(LTT&&LTT.v===v)}return true}}
ltBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(LTT)ltNhan();else if(ltGan)ltBatDau(ltGan)});ltNg.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ltThoi()});
{const _=attack;attack=function(...a){if(LTT&&!SG){if(ltDung_(LTT.k))ltNhan();return}return _(...a)}}{const _=dash;dash=function(...a){if(LTT&&!SG)ltThoi();return _(...a)}}{const _=kpCast;kpCast=function(...a){if(LTT&&!SG)ltThoi();return _(...a)}}
// vác đá đi chậm, đeo đá chạy chậm hơn một chút
function ltNang(){return LTT&&!SG?LTT.k==='lung'?.62:LTT.k==='chan'?.8:1:1}
// ===== vẽ =====
const LT_TL=.592;   // cỡ người trong ảnh tập so với cỡ người thường
function ltNguoi(r,f,x,y,fl,k=1,cat){const im=LT_IMG.tap;if(!im.complete||!im.naturalWidth)return false;const S=300*LT_TL*k;ctx.save();ctx.translate(x,y);if(fl)ctx.scale(-1,1);if(cat){ctx.drawImage(im,f*300,r*300,300,300*cat,-S/2,-S*cat,S,S*cat)}else ctx.drawImage(im,f*300,r*300,300,300,-S/2,-S*.892,S,S);ctx.restore();return true}
const ltDoVe=(c,x,y,S,ay,a=1)=>{const im=LT_IMG.do;if(!im.complete||!im.naturalWidth)return;ctx.save();ctx.globalAlpha=a;ctx.drawImage(im,(c&3)*256,(c>>2)*256,256,256,x-S/2,y-S*ay,S,S);ctx.restore()};
{const _=sprite;sprite=function(x,y,fl,bob,sx,sy){const T=LTT;if(!T||SG||P.bongTat||P.ko>0||P.hurt>0)return _(x,y,fl,bob,sx,sy);
  if(T.k==='nguc'||T.k==='bung'){const b=T.h<.3?Math.sin(T.h/.3*3.14)*3:0;ltNguoi(0,Math.floor(t0*2.4)%4,x,y+b);if(T.k==='nguc')ltNuoc(T.v);return}
  if(T.k==='dau'){const f=T.h<.2?2:T.h<.45?3:T.d>.55?1:0;ltNguoi(2,f,x+(f===2?16:f===1?-5:0),y);return}
  if(T.k==='lung'&&ltNguoi(1,P.moving?Math.floor(P.t*6)%4:1,x,y+(P.moving?0:Math.sin(t0*3)),T.mat<0))return;
  if(T.k==='tang'){const u=Math.sin(t0*1.8)*2;ltNguoi(3,Math.floor(t0*1.6)%4,x,y-104+u,0,.76,.765);for(let i=0;i<3;i++){const v=(t0*.45+i/3)%1;ctx.save();ctx.globalAlpha=(1-v)*.55;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-103,34+22*v,8+6*v,0,0,7);ctx.stroke();ctx.restore()}return}
  _(x,y,fl,bob,sx,sy);if(T.k==='chan'){const m=P.moving?Math.sin(P.t*12*1.57):0;for(const s of [-1,1]){const X=x+s*9+m*s*7,Y=y-9-Math.max(0,m*s)*7;ctx.fillStyle='#3a3a40';ctx.beginPath();ctx.ellipse(X,Y,8.5,5.5,0,0,7);ctx.fill();ctx.fillStyle='#8b8b90';ctx.beginPath();ctx.ellipse(X,Y-1.5,7,3.6,0,0,7);ctx.fill();ctx.fillStyle='#8a5a2c';ctx.fillRect(X-2,Y-3,4,7)}}}}
const ltKhungThac=()=>Math.floor(t0*7)%4;
// màn nước đổ trùm qua người
function ltNuoc(v){const im=LT_IMG.thac;if(!im.complete)return;const S=v.S,f=ltKhungThac();ctx.save();ctx.globalAlpha=.3;ctx.drawImage(im,f*360+126,150,112,150,v.x+S*(126/360-.5),v.y-S*.93+S*150/360,S*112/360,S*150/360);ctx.globalAlpha=.8;ctx.drawImage(im,f*360+90,280,190,72,v.x+S*(90/360-.5),v.y-S*.93+S*280/360,S*190/360,S*72/360);
 ctx.globalAlpha=.8;ctx.strokeStyle='#e8f7ff';ctx.lineWidth=2;for(let i=0;i<7;i++){const u=(t0*2.2+i*.37)%1,s=i%2?1:-1,X=P.x+s*(12+u*34+i*2),Y=P.y-108+u*u*70-u*18;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+s*4,Y+6);ctx.stroke()}ctx.restore()}
function ltVat(v){const bong=(rx,ry,dy=0)=>{ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(v.x,v.y+dy,rx,ry,0,0,7);ctx.fill()};
 if(v.k==='nguc'){const im=LT_IMG.thac;if(im.complete&&im.naturalWidth){const S=v.S,f=ltKhungThac();ctx.drawImage(im,f*360,0,360,360,v.x-S/2,v.y-S*.93,S,S);const a=.12+.05*Math.sin(t0*2);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#e8f7ff';for(let i=0;i<3;i++){const u=(t0*.3+i/3)%1;ctx.beginPath();ctx.ellipse(v.x+Math.sin(i*2+t0)*40,v.y-16-u*46,54-20*u,13+10*u,0,0,7);ctx.fill()}ctx.restore()}return}
 if(v.k==='dau'){bong(38,10,-2);ctx.save();ctx.translate(v.x,v.y);if(v.rung>0)ctx.rotate(Math.sin(v.rung*60)*v.rung*.09);const im=LT_IMG.do;if(im.complete&&im.naturalWidth)ctx.drawImage(im,0,0,256,256,-v.S/2,-v.S*.94,v.S,v.S);ctx.restore();return}
 if(v.k==='lung'){if(LTT&&LTT.k==='lung')return;bong(38,10,-3);ltDoVe(1,v.x,v.y,v.S,.85);return}
 if(v.k==='chan'){if(!(LTT&&LTT.k==='chan'))ltDoVe(2,v.x,v.y,v.S,.66);return}
 if(v.k==='bung'){ltDoVe(3,v.x,v.y,v.S,.74);return}
 bong(72,17,-4);const T=LTT&&LTT.k==='tang'?LTT:null,o=ltKho().tam;ltDoVe(T?LT_TH[T.th].c:4,v.x,v.y,v.S,.965)}
{const _=drawFarm;drawFarm=function(){_();if(scene==='home')for(const v of LT_VT)if(v.nen)ltVat(v)}}
{const _=furnItems;furnItems=function(){const o=_();if(scene==='home')for(const v of LT_VT)if(!v.nen)o.push({y:v.y,f:()=>ltVat(v)});if(LTT&&!SG)o.push({y:9e5,f:ltTren});return o}}
// vòng nhịp và thanh mệt trên đầu
function ltTren(){const T=LTT;if(!T||SG||P.ko>0)return;const m=ltMoi(T.k)/100,x=P.x,y=P.y-(T.k==='tang'?196:158);ctx.save();
 if(T.k==='tang'){const u=(T.g||0)/15;ctx.fillStyle='rgba(6,14,16,.75)';ctx.fillRect(x-36,y,72,8);ctx.fillStyle='#8ff0a8';ctx.fillRect(x-35,y+1,70*u,6);ctx.restore();return}
 ctx.fillStyle='rgba(6,14,16,.75)';ctx.fillRect(x-31,y,62,7);ctx.fillStyle=m<.5?'#8fd6a0':m<.75?'#ffd45a':'#ff6a4a';ctx.fillRect(x-30,y+1,60*m,5);
 if(ltDung_(T.k)&&T.t>.2){const d=T.d,ok=Math.abs(d-LT_NHIP)<=LT_LECH,R0=44,r=R0+Math.max(-10,(LT_NHIP-d)*95),Y=P.y-60;for(const [w,k] of [[9,'rgba(0,0,0,.5)'],[5,ok?'#ffb52e':'#8fb4d8']]){ctx.strokeStyle=k;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,Y,R0,0,7);ctx.stroke()}ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=7;ctx.beginPath();ctx.arc(x,Y,r,0,7);ctx.stroke();ctx.strokeStyle=ok?'#ffe27a':'#fff';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(x,Y,r,0,7);ctx.stroke()}ctx.restore()}
// ===== bảng thùng thuốc =====
const ltB=document.createElement('div');ltB.id='ltB';ltB.hidden=true;ltB.innerHTML='<div class="lcbox" role="dialog" aria-label="Ngâm thuốc"><div class="lcbar"><span class="lct r">🛁 Ngâm Thuốc <small id="ltBt"></small></span><button class="lcx" id="ltBx" aria-label="Đóng">✕</button></div><div class="ltbl" id="ltBl"></div></div>';document.body.appendChild(ltB);
function ltBMo(){if(DU)return;ltB.hidden=false;ltBVe()}
function ltBVe(){const o=ltKho().tam;$('ltBt').textContent=o&&o.t>0?'Đang ngấm '+LT_TH[o.k].n+' ×'+LT_TH[o.k].m+', còn '+gTg(o.t):'Ngâm 15 giây, thuốc ngấm rồi rèn đâu cũng nhanh';
 $('ltBl').innerHTML=Object.values(LT_TH).map(d=>{const n=invN(d.id),du=d.h.every(([h,k])=>invN('duoc-'+h)>=k);return '<div class="ltbr"><img src="'+withVer(ITEMS[d.id].icon)+'" alt=""><div><b>'+d.n+(n?' <em>có '+n+'</em>':'')+'</b><small class="v">Luyện Thể ×'+d.m+' trong '+d.T/60+' phút</small><small>'+d.h.map(([h,k])=>{const c=invN('duoc-'+h);return '<span class="'+(c>=k?'ok':'no')+'">'+ITEMS['duoc-'+h].name+' '+c+'/'+k+'</span>'}).join(' · ')+'</small></div><button data-n="'+d.id+'" class="'+(du?'':'dis')+'">Nấu</button><button data-g="'+d.id+'" class="g'+(n?'':' dis')+'">Ngâm</button></div>'}).join('')+'<p>Gói nấu sẵn có bán ở Dược Lão. Ngâm thuốc còn rèn Nội tạng và làm tan mệt mỏi.</p>'}
$('ltBx').addEventListener('click',()=>{ltB.hidden=true});ltB.addEventListener('pointerdown',e=>{if(e.target===ltB)ltB.hidden=true});
ltB.addEventListener('click',e=>{const n=e.target.closest('[data-n]'),g=e.target.closest('[data-g]');if(n){const d=LT_TH[n.dataset.n];if(!d.h.every(([h,k])=>invN('duoc-'+h)>=k)){toast('Chưa đủ dược liệu để nấu '+d.n);return}for(const [h,k] of d.h)invTake('duoc-'+h,k);invPut(d.id,1);SFX.play('absorb');toast('Đã nấu 1 '+d.n);ltBVe();charPanel.refresh();return}
 if(g){const id=g.dataset.g;if(!invN(id)){toast('Chưa có '+LT_TH[id].n+', nấu hoặc mua ở Dược Lão');return}const o=ltKho().tam;if(o&&o.t>0&&LT_TH[o.k].m>LT_TH[id].m){toast('Thuốc mạnh hơn đang ngấm, đừng pha loãng');return}if(LTT)ltThoi();invTake(id,1);charPanel.refresh();ltB.hidden=true;const v=ltChoTap('tang');setMed(0);P.atk=P.dash=0;P.ks=null;LTT={k:'tang',v,th:id,d:0,n:0,h:9,t:0,g:0,x0:P.x,y0:P.y,mat:1,cong:0};SFX.play('absorb');for(let i=0;i<10;i++)spark(v.x+(Math.random()-.5)*90,v.y-104,'#dff4ff',1,130,.6,60)}});
// dòng mệt mỏi, chấn thương, dược lực trong bảng Luyện Thể
function ltMoiVe(k){const t=ltThuong(k),m=ltMoi(k),o=ltKho().tam;return (t>0?'<p class="ltx">🩹 Bị thương, còn '+gTg(t)+'. Hắc Ngọc Cao ở Dược Lão chữa khỏi ngay</p>':m>1?'<p><b>Mệt mỏi:</b> '+Math.round(m)+'/100, tới 100 thì bị thương</p>':'')+(o&&o.t>0?'<p class="ltc"><em>🛁 '+LT_TH[o.k].n+' ×'+LT_TH[o.k].m+', còn '+gTg(o.t)+'</em></p>':'')}
