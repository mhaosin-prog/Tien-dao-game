// Trận Pháp Sư. Trận Bàn (Lão Thủ Thư bán) đặt ở Gia Viên, Luyện Khí Tầng 4 trở lên mới khắc được.
// Phù là dùng ngay, trận là chuẩn bị trước: tự đi cắm từng cây trận kỳ, cắm đủ thì các cây nối thành trận. Hình càng cân đối trận càng mạnh.
// Trận kỳ thu về được nhưng mòn dần. Trận ăn Linh Thạch để duy trì. Riêng Tụ Linh Trận ở Gia Viên là vĩnh viễn, không tốn Linh Thạch.
// Khắc trận 2 bước: ① Xoay ba vòng cho linh văn thẳng hàng (60 điểm, các vòng kéo theo nhau) · ② Dẫn linh khí chạy qua từng nút (40 điểm, bấm đúng nhịp).
const TR_EK=.64,TRF=[
 {k:'tu',n:'Tụ Linh Trận',v:3,c:'#7fffe0',req:26,mp:150,shop:1,price:50,mat:{'quang-dong':4,'linh-khoang':2,'tran-thach':2},eff:'Gom linh khí quanh vùng. Ngồi thiền bên trong thì tu luyện nhanh hơn. Đặt ở Gia Viên thì tồn tại vĩnh viễn',val:['Linh khí ×1,5','Linh khí ×1,8','Linh khí ×2,2','Linh khí ×2,8']},
 {k:'khon',n:'Khốn Trận',v:4,c:'#ffd070',req:30,mp:220,shop:1,price:80,mat:{'quang-sat':6,'linh-khoang':3,'tran-thach':3,'yeu-dan-1':1},eff:'Xích linh quang vây kín bốn phía, yêu thú vào được mà không ra được. Yêu thú càng mạnh, càng đông thì trận vỡ càng nhanh',val:['Giữ khoảng 9 giây','Giữ khoảng 12 giây','Giữ khoảng 16 giây','Giữ khoảng 22 giây']},
 {k:'sat',n:'Ngũ Hành Sát Trận',v:5,c:'#ff8a6a',req:36,mp:320,shop:0,price:0,mat:{'quang-dong':6,'linh-khoang':5,'tran-thach':4,'yeu-dan-1':3},eff:'Kiếm khí từ dưới đất đâm lên mỗi 1,1 giây, mang thuộc tính linh căn của bạn',val:['×0,8 · 3 mục tiêu · 16 giây','×1 · 4 mục tiêu · 20 giây','×1,3 · 5 mục tiêu · 26 giây','×1,7 · 7 mục tiêu · 34 giây']}];
const TRD={};for(const d of TRF)TRD[d.k]=d;
const TR_DUR=[12,18,26,40],TR_FU={tu:[2,3,4,6],khon:[6,9,14,20],sat:[8,12,18,26]},TR_TU=[1.5,1.8,2.2,2.8],TR_KH=[9,12,16,22],TR_ST=[[.8,3,16],[1,4,20],[1.3,5,26],[1.7,7,34]],TR_FH=[2,3,4,6],DAO_N=20;
const TRI={ky:loadImg('tran/ky.webp'),hinh:loadImg('tran/hinh.webp'),fx:loadImg('tran/fx.webp'),cam:loadImg('tran/cam-ky.webp'),v:[1,2,3,4].map(i=>loadImg('tran/v'+i+'.webp'))};
P.trdk={};P.trw={};P.trh=null;P.trDao=0;P.trKinds={};const trN=k=>P.trdk[k]||0,trStar=()=>P.prof.tran?P.prof.tran.star:0,trMax=()=>trStar()<4?1:2;
GIAI_COL_K.tran=['#e6ffe0','#d8ecff','#ffe08a'];
// ===== vật phẩm =====
const TRC=(id,o)=>ITEMS[id]=Object.assign({id,sec2:'✦ Thông tin'},o);
TRC('tran-ban',{name:'Trận Bàn',cat:'trang',type:'Trận Bàn',grp:'Trận Bàn',grade:'Nhất Phẩm',icon:'assets/tran/i-tranban.png',sprite:'assets/tran/tran-ban.png',tranb:1,price:500,sell:150,main:['Khắc','Trận Kỳ'],sub:[['Đặt ở','Gia Viên'],['Yêu cầu','Luyện Khí Tầng 4']],use:1,useTxt:'📦 Lấy Ra',desc:'Bàn đồng tròn khắc Bát Quái ba tầng, giữa khảm tinh thạch, bốn góc cắm trận kỳ. Ở Gia Viên bấm "Lấy Ra" để đặt, lại gần bấm 🚩 Khắc Trận.'});
TRC('tran-thach',{name:'Trận Thạch',cat:'phu',type:'Trận Pháp · Nguyên liệu',grade:'Nhất Phẩm',icon:'assets/tran/i-thach.png',price:14,sell:4,main:['Dùng để','Khắc trận kỳ'],sub:[['Nguồn','Lão Thủ Thư']],desc:'Linh thạch mài thành đĩa tròn, khắc sẵn vòng dẫn khí. Khảm vào chân trận kỳ để giữ linh lực.'});
TRC('khac-dao',{name:'Khắc Trận Đao',cat:'phu',type:'Trận Pháp · Dụng cụ',grade:'Nhất Phẩm',icon:'assets/tran/i-dao.png',price:120,sell:36,main:['Độ bền',DAO_N+' lần khắc'],sub:[['Dùng ở','Trận Bàn']],desc:'Dao đồng cán ngọc, lưỡi khắc vân mây, đi tới đâu linh văn hằn tới đó. Khi khắc trận tự lấy trong nhẫn ra dùng.'});
TRC('lts-book',{name:'Trận Pháp Sư',cat:'phuong',type:'Bảo vật · Sách tấn thăng',grade:'Nhất Phẩm',icon:'assets/recipe/lts-book.png',price:150,sell:0,main:['Tấn thăng','Trận Pháp Sư'],sub:[['Bán tại','Lão Thủ Thư']],desc:'Điển tịch của Trận Minh, bìa da xanh khảm la bàn đồng, ghi điều kiện khảo hạch từng bậc Trận Pháp Sư. Mỗi sao cộng 3% tỉ lệ khắc trận và 5% uy lực trận.',use:1,useTxt:'📖 Mở Sách',ltsb:1,nosell:1});
TRC('td-tran',{name:'Từ Điển Trận Đồ',cat:'phuong',type:'Bảo vật · Từ điển',grade:'Nhất Phẩm',icon:'assets/recipe/tudien-tran.png',main:['Trận Đồ đã biết','—'],sub:[],desc:'Cuốn sách cũ buộc dây đỏ, ghi chép trận đồ của mọi loại trận pháp. Trận Đồ đã ghép hiện rõ cách bày và công dụng từng phẩm; chưa có mảnh nào chỉ là một bóng đen.',use:1,useTxt:'📖 Mở Từ Điển',tdtran:1,nosell:1});
for(const d of TRF){TRC('tdt-'+d.k,{name:'Tàn Trận Đồ · '+d.n,cat:'phuong',type:'Trận Đồ · Tàn Đồ (25%)',grade:d.shop?'Nhất Phẩm':'Nhị Phẩm',icon:'assets/tran/i-tando.png',trdo:d.k,price:d.price,sell:d.shop?Math.round(d.price*.3):90,main:['Ghép vào','Trận Đồ '+d.n],sub:[['Mỗi mảnh','+25% Trận Đồ'],['Linh Hồn cần',d.req],['Linh Khí dẫn',d.mp],['Nguồn',d.shop?'Lão Thủ Thư':'Yêu thú Trúc Cơ, Mặc Lân Mãng']],desc:'Mảnh trận đồ giấy xanh chép cách bày '+d.n+' ('+d.v+' cây trận kỳ). Ghép đủ 4 mảnh thành Trận Đồ Hoàn Mỹ mới có thể khắc ra Cực Phẩm.',use:1,useTxt:'📜 Ghép Tàn Trận Đồ'});
 for(let q=0;q<4;q++)TRC('tk-'+d.k+'-'+q,{name:d.n+' · '+GQ_N[q],cat:'phu',type:'Trận Kỳ · Bộ '+d.v+' cây',grade:GQ_N[q],icon:'assets/tran/i-ky.png',trk:{k:d.k,q},price:0,sell:[90,200,480,1300][q]+d.mp,main:['Hiệu quả',d.val[q]],sub:[['Số cây',d.v+' trận kỳ'],['Độ bền',TR_DUR[q]+' lần bày'],['Duy trì',TR_FU[d.k][q]+' Linh Thạch mỗi 5 giây']],use:1,useTxt:'🚩 Bày Trận',desc:d.eff+'. Bày xong thu về dùng lại được. Gắn vào ô nhanh để bày giữa trận.'})}
PHU_BUY.push(ITEMS['tran-ban'],ITEMS['lts-book'],ITEMS['khac-dao'],ITEMS['tran-thach'],ITEMS['tdt-tu'],ITEMS['tdt-khon']);
function trLearn(id){const k=ITEMS[id].trdo,n=trN(k),d=TRD[k];if(n>=4){toast('Trận Đồ '+d.n+' đã Hoàn Mỹ');return false}P.trdk[k]=n+1;SFX.play(n+1>=4?'perfect':'absorb');toast('📜 Trận Đồ '+d.n+': '+KD_LV[n+1][0]+' '+KD_LV[n+1][1]+'%'+(n+1>=4?' ✦':''));return true}
{const _g=dpGiveKy;dpGiveKy=function(){_g();if(!invN('td-tran'))invAdd('td-tran',1)}}
// yêu thú Trúc Cơ và Mặc Lân Mãng rơi Tàn Trận Đồ
{const _s=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B,ok=b&&(b.tc||b.yt==='mac')&&b.st!=='ken';_s(x,y,L,boss,wolf);if(ok&&Math.random()<.45+.12*(b.tg||0)){const a=Math.random()*6.28;DROPS.push({id:'tdt-'+(Math.random()<.65?'sat':'khon'),n:1,x,y:y+4,vx:Math.cos(a)*80,vy:Math.sin(a)*40,z:0,vz:300,t:0})}}}
// ===== nhuộm màu hình trận, hiệu ứng =====
const TRT={};
function trHinh(i,c){const key='h'+i+c;if(TRT[key])return TRT[key];if(!TRI.hinh.naturalWidth)return null;const o=mkC(512,512),g=o.getContext('2d');g.drawImage(TRI.hinh,(i%2)*512,(i>>1)*512,512,512,0,0,512,512);g.globalCompositeOperation='source-atop';g.globalAlpha=.72;g.fillStyle=c;g.fillRect(0,0,512,512);return TRT[key]=o}
function trFxI(c){if(TRT[c])return TRT[c];if(!TRI.fx.naturalWidth)return null;const o=mkC(768,768),g=o.getContext('2d');g.drawImage(TRI.fx,0,0,768,768,0,0,768,768);g.globalCompositeOperation='source-atop';g.fillStyle=c;g.fillRect(0,0,768,768);g.globalCompositeOperation='source-over';g.globalAlpha=.85;g.drawImage(TRI.fx,0,768,768,768,0,0,768,768);return TRT[c]=o}
function trFx(row,f,c,x,y,S,a=1){const im=trFxI(c);if(!im||a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.drawImage(im,f*192,row*192,192,192,x-S/2,y-S*.93,S,S);ctx.restore()}
function trIcons(){for(const d of TRF)for(let q=0;q<4;q++){const c=mkC(128,128),g=c.getContext('2d'),h=trHinh(TRF.indexOf(d),d.c);if(q){g.save();g.shadowColor=PQ_COL[q];g.shadowBlur=16;g.fillStyle=PQ_COL[q];g.globalAlpha=.35;g.beginPath();g.arc(64,72,44,0,7);g.fill();g.restore()}if(h)g.drawImage(h,8,24,112,100);g.drawImage(TRI.ky,0,0,170,200,24,2,102,120);const it=ITEMS['tk-'+d.k+'-'+q];try{it.icon=c.toDataURL('image/png')}catch(_){}it._img=c}
 if(typeof charPanel!=='undefined')charPanel.refresh()}
{let n=0;const ok=()=>{if(++n===2)trIcons()};for(const i of [TRI.ky,TRI.hinh])if(i.complete&&i.naturalWidth)ok();else i.addEventListener('load',ok)}
// ===== bày trận =====
const FORMS=[],TRX=[],TRB=[];let TRP=null;   // trận đang chạy · hiệu ứng · cờ đang bay về · đang cắm dở
const trFlat=(f,x,y)=>Math.hypot(x-f.cx,(y-f.cy)/TR_EK),trIn=(f,x,y,k=1)=>trFlat(f,x,y)<f.R*k;
const trUsed=id=>FORMS.filter(f=>f.id===id).length+(TRP&&TRP.id===id?1:0);
const trNo=s=>{toast(s);return false};
function trDeploy(id){const it=ITEMS[id];if(!it||!it.trk)return false;const {k,q}=it.trk,d=TRD[k],home=scene==='home';
 if(TRP)return trNo('Đang cắm dở một trận, cắm cho xong hoặc bấm Hủy');if(!started||P.lock||P.ko>0||FD.to)return trNo('Chưa bày trận được');
 if(scene==='town')return trNo('Trong trấn cấm bày trận');if(home&&k!=='tu')return trNo('Ở Gia Viên chỉ bày được Tụ Linh Trận');
 if(home&&FORMS.some(f=>f.home))return trNo('Gia Viên đã có một Tụ Linh Trận rồi');if(invN(id)<=trUsed(id))return trNo('Bộ trận kỳ này đang được bày ở nơi khác');
 if(!home&&FORMS.filter(f=>!f.home).length>=trMax())return trNo('Chỉ giữ được '+trMax()+' trận cùng lúc, hãy thu trận cũ trước');
 if(!home&&invN(STONE_ID)<TR_FU[k][q])return trNo('Không đủ Linh Thạch để duy trì trận');
 if(typeof charPanel!=='undefined')setTimeout(()=>charPanel.close(),0);setMed(0);TRP={id,k,q,n:d.v,pts:[],s:scene};
 if(trStar()>=7){const R=190,cx=P.x,cy=P.y;let ok=1;const L=[];for(let i=0;i<d.v;i++){const a=-Math.PI/2+i/d.v*6.283,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R*TR_EK;if(!walkOK(x,y))ok=0;L.push({x,y,t:-i*.06})}if(ok){TRP.pts=L;SFX.play('grand');trStart();return true}}   // Cao Giai: phất tay một cái, cả bộ kỳ tự cắm
 floats.push({x:P.x,y:P.y-165,t:2.4,s:'Đi tới từng chỗ rồi bấm Cắm Kỳ, cần '+d.v+' cây',c:'#bff5e8'});return true}
const trSpot=()=>[P.x+(P.dir==='left'?-34:34),P.y+3];
// n cây hợp thành đa giác đều: từ hai cây đầu suy ra chỗ các cây còn lại (chọn phía người chơi đang đứng)
function trHints(){const p=TRP;if(!p||p.pts.length<2)return [];const n=p.n,A=[p.pts[0].x,p.pts[0].y/TR_EK],C=[p.pts[1].x,p.pts[1].y/TR_EK],s=Math.hypot(C[0]-A[0],C[1]-A[1]),mx=(A[0]+C[0])/2,my=(A[1]+C[1])/2,h=s/2/Math.tan(Math.PI/n),nx=-(C[1]-A[1])/s,ny=(C[0]-A[0])/s,ref=p.pts[2]?[p.pts[2].x,p.pts[2].y/TR_EK]:[P.x,P.y/TR_EK],sd=(ref[0]-mx)*nx+(ref[1]-my)*ny>0?1:-1,cx=mx+nx*h*sd,cy=my+ny*h*sd,a0=Math.atan2(C[1]-cy,C[0]-cx),r=Math.hypot(C[0]-cx,C[1]-cy);
 let da=Math.atan2(C[1]-cy,C[0]-cx)-Math.atan2(A[1]-cy,A[0]-cx);da=Math.atan2(Math.sin(da),Math.cos(da));const st=da>0?1:-1,O=[];for(let i=1;i<=n-2;i++){const a=a0+st*i*6.2832/n,x=cx+Math.cos(a)*r,y=(cy+Math.sin(a)*r)*TR_EK;if(!p.pts.some(q=>Math.hypot(q.x-x,(q.y-y)/TR_EK)<45))O.push([x,y])}return O}
const trR2=(n,a,b)=>Math.hypot(a.x-b[0],(a.y-b[1])/TR_EK)/(2*Math.sin(Math.PI/n)),TR_R=[95,310];
function trPlant(){const p=TRP;if(!p||P.trA)return;if(P.ks||P.atk>0||P.dash>0||P.ko>0||P.hurt>0||P.phc)return;let [x,y]=trSpot();
 if(!walkOK(x,y)){toast('Chỗ này không cắm được');return}for(const [hx,hy] of trHints())if(Math.hypot(hx-x,(hy-y)/TR_EK)<34){x=hx;y=hy;break}
 if(p.pts.some(q=>Math.hypot(q.x-x,(q.y-y)/TR_EK)<60)){toast('Gần cây trước quá');return}
 if(p.pts.length===1){const R=trR2(p.n,p.pts[0],[x,y]);if(R<TR_R[0]||R>TR_R[1]){toast(R<TR_R[0]?'Hai cây gần quá, trận sẽ quá nhỏ':'Hai cây xa quá, linh khí không nối tới');return}}
 else if(p.pts.length>1&&Math.min(...p.pts.map(q=>Math.hypot(q.x-x,(q.y-y)/TR_EK)))>640){toast('Xa quá, linh khí không nối tới');return}
 setMed(0);P.trA={t:0,x,y}}
function trPlantTick(dt){const a=P.trA;if(!a)return;if(P.hurt>0||P.ko>0||!TRP||P.dash>0){P.trA=null;return}P.rec=Math.max(P.rec||0,.06);const o=a.t;a.t+=dt;
 if(o<.68&&a.t>=.68){TRP.pts.push({x:a.x,y:a.y,t:0});dust(a.x,a.y,6,0,0,70,1);kpWave(a.x,a.y,60,TRD[TRP.k].c,{lw:5});SFX.play('fall');shake(1.5,.1)}
 if(a.t>=.85){P.trA=null;if(TRP.pts.length>=TRP.n)trStart()}}
function trSym(pts){const n=pts.length,F=pts.map(p=>[p.x,p.y/TR_EK]),cx=F.reduce((s,p)=>s+p[0],0)/n,cy=F.reduce((s,p)=>s+p[1],0)/n,r=F.map(p=>Math.hypot(p[0]-cx,p[1]-cy)),R=r.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(r.reduce((s,v)=>s+(v-R)**2,0)/n)/R,A=F.map(p=>Math.atan2(p[1]-cy,p[0]-cx)).sort((a,b)=>a-b),g=6.2832/n;let da=0;for(let i=0;i<n;i++)da+=Math.abs((i<n-1?A[i+1]-A[i]:A[0]+6.2832-A[i])-g);
 return {cx,cy:cy*TR_EK,R,rot:Math.atan2(F[0][1]-cy,F[0][0]-cx)+Math.PI/2,sym:Math.max(.3,Math.min(1,1.03-sd*1.6-da/n/g*1.1))}}
function trBuild(id,pts,home){const {k,q}=ITEMS[id].trk,G=trSym(pts),f=Object.assign({k,q,id,s:scene,home:home?1:0,t:0,on:0,fu:0,tk:.6,W:[],hm:TR_KH[q],hp:TR_KH[q],c:TRD[k].c},G,{fl:pts.map(p=>({x:p.x,y:p.y,t:p.t||0,hp:TR_FH[q],mh:TR_FH[q],dead:0}))});FORMS.push(f);return f}
const trGrade=s=>s>=.93?['Trận hình hoàn mỹ!','#9fffb0']:s>=.76?['Trận hình vững','#ffe2a0']:s>=.55?['Trận hình hơi lệch','#ffc07a']:['Trận hình méo mó','#ff8a7a'];
function trStart(){const p=TRP;TRP=null;const f=trBuild(p.id,p.pts,p.s==='home'),d=TRD[f.k],g=trGrade(f.sym);if(f.R<TR_R[0]*.8){FORMS.pop();toast('Các cây dồn một chỗ, không thành trận');trFly(p.pts);return}
 if(f.home)P.trh={id:f.id,pts:p.pts.map(q=>[Math.round(q.x),Math.round(q.y)])};else trWear(f.id,1);
 banner.s=d.n+' đã thành';banner.t=2.6;floats.push({x:f.cx,y:f.cy-60,t:1.8,s:g[0]+' · '+Math.round(f.sym*100)+'%',c:g[1],big:1});SFX.play('voidOpen');shake(4,.4);kpWave(f.cx,f.cy,f.R*1.2,f.c,{lw:16,L:.7});for(const q of f.fl)kpBurst('sao',q.x,q.y-60,6,200,{r:20});
 P.prof.tran.on=1;if(!f.home)profExp('tran',2);if(typeof charPanel!=='undefined')charPanel.refresh()}
function trWear(id,n){const q=ITEMS[id].trk.q;P.trw[id]=(P.trw[id]||0)+n;if(P.trw[id]>=TR_DUR[q])P.trw[id]=TR_DUR[q]}
function trWorn(id){const q=ITEMS[id].trk.q;if((P.trw[id]||0)>=TR_DUR[q]&&invN(id)){invTake(id,1);delete P.trw[id];toast('Bộ trận kỳ '+ITEMS[id].name+' đã mòn hết, vỡ thành bụi');SFX.play('shatter');if(typeof charPanel!=='undefined')charPanel.refresh()}}
function trFly(L){L.forEach((p,i)=>TRB.push({x:p.x,y:p.y,t:-i*.07,D:.5}));SFX.play('swing')}
function trEnd(f,why){const i=FORMS.indexOf(f);if(i<0)return;FORMS.splice(i,1);if(f.home)P.trh=null;const here=f.s===scene;
 if(here){if(why==='vo'){TRX.push({k:'vo',x:f.cx,y:f.cy,S:Math.min(620,f.R*2.1),t:0,D:.9,c:f.c});for(const q of f.fl)TRX.push({k:'gay',x:q.x,y:q.y,t:q.dead?.6:-Math.random()*.15,D:1.6});SFX.play('shatter');shake(6,.35);floats.push({x:f.cx,y:f.cy-70,t:1.6,s:TRD[f.k].n+' bị phá!',c:'#ff9a8a',big:1})}
  else{trFly(f.fl.filter(q=>!q.dead));if(why==='het')floats.push({x:f.cx,y:f.cy-60,t:1.6,s:'Trận đã cạn linh lực',c:'#ffd27a',big:1});else if(why==='da')toast('Hết Linh Thạch, '+TRD[f.k].n+' tự tắt')}}
 if(!f.home){if(why==='vo')trWear(f.id,3);trWorn(f.id)}}
{const _w=switchScene;switchScene=function(to){if(TRP){TRP=null;P.trA=null}const L=FORMS.filter(f=>!f.home);for(const f of L){FORMS.splice(FORMS.indexOf(f),1);trWorn(f.id)}if(L.length)setTimeout(()=>toast('Trận kỳ tự bay về Nhẫn Trữ Vật'),600);TRX.length=TRB.length=0;_w(to)}}
// ===== tác dụng =====
const trAl=f=>f.fl.filter(q=>!q.dead).length/f.fl.length;
function trQi(){let m=1;for(const f of FORMS)if(f.k==='tu'&&f.s===scene&&f.on>.5&&trIn(f,P.x,P.y))m=Math.max(m,1+(TR_TU[f.q]*(1+.05*trStar())-1)*f.sym*trAl(f));return m}
function trHit(x,y,R,pw){for(const f of FORMS){if(f.home||f.s!==scene)continue;for(const q of f.fl)if(!q.dead&&inOv(q.x,q.y,x,y,R+12,.64)){q.hp-=pw;q.sh=.3;if(q.hp<=0){q.dead=1;f.sym*=.75;TRX.push({k:'gay',x:q.x,y:q.y,t:0,D:1.6});SFX.play('shatter');floats.push({x:q.x,y:q.y-110,t:1.3,s:'Trận kỳ bị gãy!',c:'#ff9a8a'})}}
  if(f.fl.filter(q=>q.dead).length>1){trEnd(f,'vo');return}}}
{const _z=zFire;zFire=function(e){_z(e);if(FORMS.length&&e.k==='c'&&e.m>.1)trHit(e.x,e.y,e.R,1)}}
{const _l=yLand;yLand=function(p){_l(p);if(FORMS.length&&p.dmg)trHit(p.x,p.y,50,p.b&&p.b.tc?1:.34)}}
{const _u=updateBoar;updateBoar=function(dt){if(!FORMS.length){_u(dt);return}const b=B;let F=null;if(b.st!=='dead'&&!b.fake&&b.st!=='ken')for(const f of FORMS)if(f.k==='khon'&&f.s===scene&&f.on>.35&&(trIn(f,b.x,b.y,.985)||b.trIn===f)){F=f;break}
 _u(dt);if(!F||b.st==='dead'||!FORMS.includes(F)){b.trIn=null;return}b.trIn=F;F.pr=(F.pr||0)+(b.tc?1.5*Math.sqrt(TG_HP[b.tg||0]):b.lv>=P.lv?.8:.45);if(b.st==='tk')return;   // đang tung tuyệt kỹ thì xong chiêu mới bị kéo lại
 const d=trFlat(F,b.x,b.y),L=F.R*.95;if(d>L){const a=Math.atan2((b.y-F.cy)/TR_EK,b.x-F.cx),hard=/^(rush|bdash|qdive|cpounce|pounce)$/.test(b.st);b.x=F.cx+Math.cos(a)*L;b.y=F.cy+Math.sin(a)*L*TR_EK;if(b.kb>0)b.kb=0;if(!(F.wt>t0)){F.wt=t0+.22;F.W.push({a,t:0});if(ltNear(b,700))SFX.play('hit')}if(hard){b.st='chase';b.cd=Math.max(b.cd||0,.8);b.jz=0;if(!b.tc)b.stun=.7;F.hp-=.4}if(b.di&&b.di.k!=='danh')b.di.bk=0}}}
function trTick(dt){for(let i=TRX.length-1;i>=0;i--)if((TRX[i].t+=dt)>=TRX[i].D)TRX.splice(i,1);for(let i=TRB.length-1;i>=0;i--)if((TRB[i].t+=dt)>=TRB[i].D)TRB.splice(i,1);
 if(TRP)for(const p of TRP.pts)p.t+=dt;trPlantTick(dt);
 if(scene==='home'&&P.trh&&!FORMS.some(f=>f.home)&&started&&!FD.to){const h=P.trh;if(ITEMS[h.id]&&ITEMS[h.id].trk&&ITEMS[h.id].trk.k==='tu'&&invN(h.id)&&Array.isArray(h.pts)&&h.pts.length===3)trBuild(h.id,h.pts.map(([x,y])=>({x:+x||0,y:+y||0,t:9})),1);else P.trh=null}
 for(let i=FORMS.length-1;i>=0;i--){const f=FORMS[i];if(!f)continue;if(f.s!==scene)continue;f.t+=dt;f.on=Math.min(1,f.on+dt*1.6);for(const q of f.fl){q.t+=dt;if(q.sh>0)q.sh-=dt}for(let j=f.W.length-1;j>=0;j--)if((f.W[j].t+=dt)>.4)f.W.splice(j,1);
  if(!invN(f.id)){trEnd(f,'thu');continue}if(f.home)continue;
  if((f.fu-=dt)<=0){f.fu=5;if(!invTake(STONE_ID,TR_FU[f.k][f.q])){trEnd(f,'da');continue}}
  if(f.k==='khon'){f.hp-=(f.pr||0)*dt/(f.sym*trAl(f)*(1+.05*trStar()));f.pr=0;if(f.hp<=0){trEnd(f,'vo');continue}if(f.t>60){trEnd(f,'het');continue}}
  else if(f.k==='sat'){const S=TR_ST[f.q];if(f.t>S[2]){trEnd(f,'het');continue}if((f.tk-=dt)<=0){f.tk=1.1;const E_=P.root&&P.root.el.length?P.root.el:['kim'],L=BOARS.filter(b=>b.st!=='dead'&&!b.inv&&!b.hid&&trIn(f,b.x,b.y)).sort((a,b)=>(b.tc?1:0)-(a.tc?1:0)).slice(0,S[1]);f.ei=((f.ei||0)+1)%E_.length;const e=E_[f.ei],c=ELI[e]?ELI[e].c:f.c;f.sc_=c;
    for(const b of L){TRX.push({k:'sat',x:b.x,y:b.y+4,t:0,D:.55,c,S:b.tc?230:170});phHit(b,S[0]*(.45+.55*f.sym)*trAl(f)*(1+.05*trStar())*(typeof ytKhac==='function'?ytKhac(e,b):1),{elk:e})}
    if(!L.length)for(let j=0;j<2;j++){const a=Math.random()*6.28,r=f.R*Math.random()*.8;TRX.push({k:'sat',x:f.cx+Math.cos(a)*r,y:f.cy+Math.sin(a)*r*TR_EK,t:0,D:.55,c,S:120})}else if(ltNear(L[0],900)){SFX.play('hitH');shake(2,.12)}}}}
 for(const e of TCX)if(e.k==='nut'&&e.go&&!e.nd&&!e.tr){e.tr=1;if(FORMS.length)trHit(e.x,e.y,e.R*.9,1)}
 trBtns()}
{const _m=updateMinimap;updateMinimap=function(dt){_m(dt);if(started)trTick(dt)}}
// ===== nút bấm =====
const ctxB_=document.getElementById('ctxB'),trB=(id,t)=>{const b=document.createElement('button');b.id=id;b.hidden=true;b.innerHTML='<b>'+t+'</b>';ctxB_.appendChild(b);return b};
const tranBtn=trB('tranBtn','🚩 Khắc Trận'),trpBtn=trB('trpBtn','🚩 Cắm Kỳ'),trxBtn=trB('trxBtn','✖ Hủy'),trtBtn=trB('trtBtn','🚩 Thu Trận');let trNear=null;
function trBtns(){setHid(trpBtn,!TRP);setHid(trxBtn,!TRP);if(TRP){setTxt(trpBtn.firstChild,'🚩 Cắm Kỳ '+Math.min(TRP.n,TRP.pts.length+1)+'/'+TRP.n);setCls(trpBtn,'dis',!!P.trA)}
 trNear=TRP||P.ko>0?null:FORMS.find(f=>f.s===scene&&trIn(f,P.x,P.y,1.25))||null;setHid(trtBtn,!trNear)}
const trPD=(b,f)=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});
trPD(trpBtn,trPlant);trPD(trxBtn,()=>{if(!TRP)return;if(TRP.pts.length)trFly(TRP.pts);TRP=null;P.trA=null;toast('Đã thu trận kỳ về')});
trPD(trtBtn,()=>{const f=trNear;if(!f)return;trEnd(f,'thu');toast('Đã thu '+TRD[f.k].n+(f.home?'':' · còn '+Math.max(0,TR_DUR[f.q]-(P.trw[f.id]||0))+' lần bày'));eatClick()});
trPD(tranBtn,()=>{if(furnNear&&ITEMS[furnNear.id].tranb){openTran();eatClick()}});
{const _p=usePill;usePill=function(id){if(ITEMS[id]&&ITEMS[id].trk){trDeploy(id);return false}return _p(id)}}
{const _k=kpSprite;kpSprite=function(){if(P.trA&&!P.ks&&TRI.cam.naturalWidth){const t=P.trA.t;return [TRI.cam,331,302,t<.16?0:t<.4?1:t<.68?2:3]}return _k()}}
// ===== vẽ ngoài map =====
const KYW=170,KYH=200;
function trKy(x,y,row,f,H=112,a=1,sh=0){if(!TRI.ky.naturalWidth)return;const k=H/KYH;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,y,13,5,0,0,7);ctx.fill();ctx.drawImage(TRI.ky,f*KYW,row*KYH,KYW,KYH,x-48*k+(sh>0?Math.sin(sh*70)*3:0),y-(KYH-8)*k,KYW*k,H);ctx.restore()}
function trFlagD(q,on){if(q.dead)return;if(q.t<.3)trKy(q.x,q.y,2,2);else trKy(q.x,q.y,on?1:0,Math.floor(q.t*(on?8:5)+q.x)%4,112,1,q.sh||0)}
const trGr=(f,i,c,k,a,rot)=>{const im=trHinh(i,c);if(!im)return;ctx.save();ctx.translate(f.cx,f.cy);ctx.scale(1,TR_EK);ctx.rotate(rot);ctx.globalAlpha=a;const S=f.R*k*2;ctx.drawImage(im,-S/2,-S/2,S,S);ctx.restore()};
{const _g=drawKPGround;drawKPGround=function(){
 for(const f of FORMS){if(f.s!==scene||!inV(f.cx,f.cy,f.R+80))continue;const o=1-(1-f.on)**3,i=TRF.indexOf(TRD[f.k]),c=f.k==='sat'&&f.sc_||f.c,pu=.86+.14*Math.sin(f.t*3);ctx.save();ctx.fillStyle='rgba(8,18,26,'+.3*o+')';ctx.beginPath();ctx.ellipse(f.cx,f.cy,f.R*1.24*o,f.R*1.24*TR_EK*o,0,0,7);ctx.fill();ctx.restore();
  trGr(f,3,c,1.62*o,.34*o,f.t*.22);trGr(f,i,c,[1.5,1.62,1.42][i]*o,.92*o*pu,f.rot);
  ctx.save();ctx.lineJoin='round';const A=f.fl.filter(q=>!q.dead).map(q=>[q,Math.atan2((q.y-f.cy)/TR_EK,q.x-f.cx)]).sort((a,b)=>a[1]-b[1]);if(A.length>1){for(const [w,al] of [[9,.22],[3,.85]]){ctx.strokeStyle=c;ctx.globalAlpha=al*o*pu;ctx.lineWidth=w;ctx.beginPath();A.forEach(([q],j)=>ctx[j?'lineTo':'moveTo'](q.x,q.y-3));ctx.closePath();ctx.stroke()}}ctx.restore()}
 if(TRP){const p=TRP,c=TRD[p.k].c,[sx,sy]=trSpot(),H=trHints();ctx.save();ctx.lineWidth=3;
  if(p.pts.length===1){const a=p.pts[0],R=trR2(p.n,a,[sx,sy]),ok=R>=TR_R[0]&&R<=TR_R[1];ctx.strokeStyle=ok?'rgba(150,255,190,.85)':'rgba(255,110,90,.85)';ctx.setLineDash([9,7]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(sx,sy);ctx.stroke()}
  ctx.setLineDash([7,6]);ctx.lineDashOffset=-t0*22;for(const [x,y] of H){const g=Math.hypot(x-sx,(y-sy)/TR_EK)<34,ok=walkOK(x,y);ctx.strokeStyle=!ok?'rgba(255,110,90,.9)':g?'rgba(160,255,180,1)':c;ctx.beginPath();ctx.ellipse(x,y,g?34:28,(g?34:28)*TR_EK,0,0,7);ctx.stroke();ctx.globalAlpha=.16;ctx.fillStyle=ctx.strokeStyle;ctx.fill();ctx.globalAlpha=1}
  ctx.setLineDash([]);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(sx,sy,12,7,0,0,7);ctx.stroke();ctx.restore()}
 _g()}}
function trItems(){const o=[];
 if(TRP)for(const q of TRP.pts)o.push({y:q.y,f:()=>trFlagD(q,0)});
 for(const f of FORMS){if(f.s!==scene||!inV(f.cx,f.cy,f.R+140))continue;for(const q of f.fl)o.push({y:q.y,f:()=>trFlagD(q,1)});
  if(f.k==='tu'){for(let i=0;i<3;i++){const a=f.rot+Math.PI/2+i*2.094,x=f.cx+Math.cos(a)*f.R*.5,y=f.cy+Math.sin(a)*f.R*.5*TR_EK,u=(f.t*.55+i*.33)%1;o.push({y,f:()=>trFx(0,Math.min(3,Math.floor(u*4)),f.c,x,y,120,Math.sin(u*3.14)*.75*f.on)})}if(P.med&&trIn(f,P.x,P.y))for(const s of [-1,1]){const u=(f.t*.8+(s>0?.5:0))%1;o.push({y:P.y-6+s*8,f:()=>trFx(0,Math.min(3,Math.floor(u*4)),f.c,P.x+s*34,P.y+4,150,Math.sin(u*3.14)*.9)})}}
  if(f.k==='khon'){const n=Math.min(34,Math.ceil(f.R*5.3/50)),lo=f.hp/f.hm;for(let i=0;i<n;i++){const a=i/n*6.283,x=f.cx+Math.cos(a)*f.R,y=f.cy+Math.sin(a)*f.R*TR_EK,w=f.W.find(w=>Math.abs(Math.atan2(Math.sin(w.a-a),Math.cos(w.a-a)))<.28);if(!inV(x,y,90))continue;o.push({y,f:()=>trFx(1,f.on<.6?0:w?2:1,f.c,x,y,132,f.on*(w?.95:lo<.3?.25+.25*Math.sin(f.t*18+i):.42))})}}}
 for(const e of TRX){if(e.t<0)continue;const k=e.t/e.D;if(e.k==='sat')o.push({y:e.y+3,f:()=>trFx(2,k<.18?0:k<.45?1:k<.72?2:3,e.c,e.x,e.y,e.S,k>.8?(1-k)*5:1)});else if(e.k==='vo')o.push({y:e.y+40,f:()=>trFx(3,Math.min(3,Math.floor(k*4)),e.c,e.x,e.y+e.S*.12,e.S,k>.8?(1-k)*5:1)});else if(e.k==='gay')o.push({y:e.y,f:()=>trKy(e.x,e.y,3,Math.min(3,Math.floor(e.t/.18)),112,e.t>1.1?Math.max(0,1-(e.t-1.1)/.5):1)})}
 return o}
{const _v=visObjs;visObjs=function(){const o=_v();return FORMS.length||TRP||TRX.length?o.concat(trItems()):o}}
{const _f=furnItems;furnItems=function(){const o=_f();return FORMS.length||TRP||TRX.length?o.concat(trItems()):o}}
{const _d=drawKP;drawKP=function(){_d();for(const b of TRB){if(b.t<0){trKy(b.x,b.y,0,0);continue}const k=(b.t/b.D)**1.6,x=b.x+(P.x-b.x)*k,y=b.y+(P.y-60-b.y)*k-Math.sin(k*3.14)*50;ctx.save();ctx.translate(x,y);ctx.rotate(k*9);ctx.translate(-x,-y);trKy(x,y+40*(1-k),0,0,112*(1-k*.7),1-k*.4);ctx.restore()}
 for(const f of FORMS){if(f.s!==scene||f.home||f.k==='tu')continue;const L=f.k==='khon'?f.hp/f.hm:1-f.t/TR_ST[f.q][2],x=f.cx,y=f.cy-f.R*TR_EK-26;if(!inV(x,y,60))continue;ctx.save();ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-46,y,92,8);ctx.fillStyle=L<.3?'#ff7a5a':f.c;ctx.fillRect(x-45,y+1,90*Math.max(0,L),6);ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.strokeText(TRD[f.k].n,x,y-5);ctx.fillStyle='#fff0c8';ctx.fillText(TRD[f.k].n,x,y-5);ctx.restore()}}}
// ===== khắc trận: giao diện =====
const trEl=document.createElement('div');trEl.id='tranW';trEl.hidden=true;
trEl.innerHTML='<div class="fgbox"><div class="fgt">🚩 Trận Bàn</div><button class="ix" id="trX">✕</button><canvas id="trCv"></canvas><div class="fgsel" id="trSel"></div><div class="fginfo" id="trInfo"></div><div class="fghud" id="trHud" hidden></div><button class="fgact" id="trAct" hidden></button><div class="fgres" id="trRes" hidden></div></div>';
document.body.appendChild(trEl);
const tq=id=>document.getElementById(id),trCv=tq('trCv'),trG=trCv.getContext('2d'),TRW={k:'tu',ph:'sel'};let trRaf=0,trLast=0,TRCW=0,TRCH=0;
const trMat=d=>Object.keys(d.mat).every(id=>invN(id)>=d.mat[id]);
function trRate(score,k,n){const req=TRD[k].req,L=ST.soul;let r=score*KD_F[n];if(L<req)r*=(L/req)**2;else r+=Math.min(15,L-req);return Math.max(5,Math.min(95,Math.round(r+trStar()*3)))}
function openTran(){if(P.lv<4){toast('Luyện Khí Tầng 4 trở lên mới đủ thần thức khắc trận văn');return}P.prof.tran.on=1;trEl.hidden=false;trSelect();trLast=performance.now();if(!trRaf)trRaf=requestAnimationFrame(trLoop)}
function trClose(){if(TRW.paid)toast('Bỏ dở trận văn, nguyên liệu đã hỏng');trEl.hidden=true;cancelAnimationFrame(trRaf);trRaf=0;TRW.ph='sel';TRW.paid=0}
tq('trX').addEventListener('click',trClose);
function trSelect(){TRW.ph='sel';TRW.paid=0;for(const i of ['trHud','trAct','trRes'])tq(i).hidden=true;tq('trSel').hidden=tq('trInfo').hidden=false;trRender()}
function trRender(){const k=TRW.k,d=TRD[k],n=trN(k),L=ST.soul,dao=P.trDao>0||invN('khac-dao')>0,ok=trMat(d);
 tq('trSel').innerHTML='<div class="fgnm">Chọn trận</div><div class="fggrid">'+TRF.map(x=>'<button class="fgpc'+(x.k===k?' on':'')+'" data-k="'+x.k+'"><img src="'+withVer('assets/tran/i-do-'+x.k+'.png')+'" alt=""><small>'+x.n.replace(' Trận','').replace('Ngũ Hành ','')+'</small><i class="kdb kd'+trN(x.k)+'">'+KD_LV[trN(x.k)][1]+'%</i></button>').join('')+'</div>'+
  '<div class="fgsub">🚩 Mỗi lần khắc được một bộ '+d.v+' cây. Bày xong thu về dùng lại, mòn dần theo số lần bày.</div><div class="fgsub">🏡 Tụ Linh Trận bày ở Gia Viên thì tồn tại vĩnh viễn, không tốn Linh Thạch.</div>';
 tq('trInfo').innerHTML='<div class="fgnm">'+d.n+' · '+d.v+' cây</div><div class="fgst">'+d.eff+'.</div><div class="fgst">'+d.val.join(' / ')+'</div><div class="fgmat">'+Object.keys(d.mat).map(id=>{const h=invN(id);return '<div class="'+(h>=d.mat[id]?'ok':'no')+'"><img src="'+withVer(ITEMS[id].icon)+'" alt=""><span>'+ITEMS[id].name+'</span><b>'+h+'/'+d.mat[id]+'</b></div>'}).join('')+
  '<div class="'+(dao?'ok':'no')+'"><img src="'+withVer('assets/tran/i-dao.png')+'" alt=""><span>Khắc Trận Đao</span><b>'+(P.trDao>0?'còn '+P.trDao+' lần':dao?'mới':'Chưa có')+'</b></div></div>'+
  '<div class="fgrow '+(n>=4?'ok':n?'':'no')+'"><span>📜 Trận Đồ</span><b>'+KD_LV[n][0]+(n?' '+KD_LV[n][1]+'%':'')+' · ×'+String(KD_F[n]).replace('.',',')+' · tối đa '+GQ_N[KD_CAP[n]]+'</b></div>'+
  '<div class="fgrow '+(L>=d.req?'ok':'no')+'"><span>🧠 Linh Hồn</span><b>'+L+' / '+d.req+(L>=d.req?' · +'+Math.min(15,L-d.req)+'%':' · ×'+((L/d.req)**2).toFixed(2).replace('.',','))+'</b></div>'+
  '<div class="fgrow '+(P.mp>=d.mp?'ok':'no')+'"><span>💧 Linh Khí dẫn</span><b>'+d.mp+' · đang có '+Math.floor(P.mp)+'</b></div>'+(trStar()?'<div class="fgrow ok"><span>🚩 Trận Pháp Sư</span><b>'+STAR_N[trStar()]+' Tinh · +'+trStar()*3+'%</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành tối đa (điểm 100)</span><b>'+trRate(100,k,n)+'%</b></div><button class="fggo'+(ok&&dao&&P.mp>=d.mp?'':' dis')+'" id="trGo">🚩 Bắt Đầu Khắc Trận</button>';
 tq('trSel').querySelectorAll('.fgpc').forEach(b=>b.onclick=()=>{TRW.k=b.dataset.k;trRender();SFX.play('step')});
 tq('trGo').onclick=()=>{if(!trMat(d)){toast('Thiếu '+Object.keys(d.mat).filter(id=>invN(id)<d.mat[id]).map(id=>ITEMS[id].name).join(', '));return}if(!dao){toast('Chưa có Khắc Trận Đao · Lão Thủ Thư có bán');return}if(P.mp<d.mp){toast('Không đủ Linh Khí, hãy tĩnh tọa hồi lại');return}
  if(!(P.trDao>0)){invTake('khac-dao',1);P.trDao=DAO_N}P.trDao--;if(!P.trDao)toast('Khắc Trận Đao đã cùn, lần này là lần cuối');for(const id in d.mat)invTake(id,d.mat[id]);if(typeof charPanel!=='undefined')charPanel.refresh();
  const g=6.2832/d.v;Object.assign(TRW,{paid:1,ph:'xoay',n,A:[0,1,2].map(()=>(.3+Math.random()*.4)*g*(Math.random()<.5?-1:1)),T:k==='sat'?30:24,el:0,sc:[0,0],dr:null,lab:null,fxT:0});tq('trSel').hidden=tq('trInfo').hidden=true;tq('trHud').hidden=false;const a=tq('trAct');a.hidden=false;a.textContent='🔒 Khóa Trận Văn'}}
// vòng ngoài kéo theo vòng trong: chỉnh từ ngoài vào trong là dễ nhất
const TR_CP={tu:[[1,.5,0],[0,1,0],[0,0,1]],khon:[[1,.5,0],[0,1,-.5],[0,0,1]],sat:[[1,.5,-.3],[0,1,-.5],[.2,0,1]]},TR_RR=[[1,.62],[.62,.4],[.4,.2]];
const trGeo=()=>({x:TRCW*.5,y:TRCH*.56,R:TRCH*.355}),trErr=i=>{const g=6.2832/TRD[TRW.k].v;let a=((TRW.A[i]%g)+g)%g;return Math.min(a,g-a)},trTol=()=>.05*phNgo();
const trPt=e=>{const r=trCv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
trCv.addEventListener('pointerdown',e=>{e.preventDefault();const p=trPt(e),G=trGeo(),r=Math.hypot(p[0]-G.x,p[1]-G.y)/G.R;if(TRW.ph==='dan'){trTap();return}if(TRW.ph!=='xoay')return;const i=r>.62?r<1.25?0:-1:r>.4?1:r>.1?2:-1;if(i<0)return;TRW.dr={i,a:Math.atan2(p[1]-G.y,p[0]-G.x)};try{trCv.setPointerCapture(e.pointerId)}catch(_){}});
trCv.addEventListener('pointermove',e=>{const D=TRW.dr;if(!D||TRW.ph!=='xoay')return;const p=trPt(e),G=trGeo(),a=Math.atan2(p[1]-G.y,p[0]-G.x),q=Math.atan2(Math.sin(a-D.a),Math.cos(a-D.a));D.a=a;const M=TR_CP[TRW.k][D.i],was=[0,1,2].map(i=>trErr(i)<trTol());for(let j=0;j<3;j++)TRW.A[j]+=q*M[j];[0,1,2].forEach(i=>{if(!was[i]&&trErr(i)<trTol())SFX.play('step')})});
for(const v of ['pointerup','pointercancel'])trCv.addEventListener(v,()=>{TRW.dr=null});
tq('trAct').addEventListener('pointerdown',e=>{e.preventDefault();if(TRW.ph==='xoay')trLock();else if(TRW.ph==='dan')trTap()});
function trLock(){if(TRW.ph!=='xoay')return;const g=6.2832/TRD[TRW.k].v,tol=trTol(),S=[0,1,2].map(i=>{const e=trErr(i);return e<=tol?20:Math.max(0,20*(1-(e-tol)/(g*.22)))});TRW.sc[0]=Math.round(S.reduce((a,b)=>a+b,0));TRW.ph='wait';TRW.dr=null;SFX.play('hitH');trLab(TRW.sc[0]>=57?'Linh văn khớp hoàn hảo!':TRW.sc[0]>=42?'Linh văn gần khớp':'Linh văn lệch nhiều',TRW.sc[0]>=57?'#9fffb0':TRW.sc[0]>=42?'#ffe2a0':'#ff8a7a',1.4);tq('trAct').hidden=true;
 setTimeout(()=>{if(trEl.hidden||TRW.ph!=='wait')return;const d=TRD[TRW.k];P.mp=Math.max(0,P.mp-d.mp);Object.assign(TRW,{ph:'dan',lap:0,a:-Math.PI/2-1.1,nx:0,hit:[],N:d.v*3,el:0});const b=tq('trAct');b.hidden=false;b.textContent='⚡ Dẫn Khí';SFX.play('voidOpen')},1100)}
const trLab=(s,c,D=.8)=>{TRW.lab={s,c,t:0,D}};
const trNode=i=>-Math.PI/2+i*6.2832/TRD[TRW.k].v;   // i chạy liên tục qua ba vòng
function trTap(){if(TRW.ph!=='dan'||TRW.nx>=TRW.N)return;const e=Math.abs(TRW.a-trNode(TRW.nx)),w=phNgo();if(TRW.a<trNode(TRW.nx)-.62)return;
 const v=e<.14*w?1:e<.32*w?.65:0;TRW.hit.push(v);trLab(v===1?'Hoàn hảo!':v?'Tốt':'Hụt',v===1?'#9fffb0':v?'#ffe2a0':'#ff8a7a',.5);SFX.play(v===1?'absorb':v?'step':'hit');TRW.nx++;TRW.fxT=.25}
function trLoop(now){const dt=Math.min(.05,(now-trLast)/1000);trLast=now;trRaf=requestAnimationFrame(trLoop);if(trEl.hidden)return;const b=trCv.parentElement,w=b.clientWidth,h=b.clientHeight,q=Math.min(2,devicePixelRatio||1);if(trCv.width!==Math.round(w*q)||trCv.height!==Math.round(h*q)){trCv.width=Math.round(w*q);trCv.height=Math.round(h*q)}TRCW=w;TRCH=h;
 const g=trG;g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,w,h);if(TRW.ph==='sel')return;TRW.el+=dt;if(TRW.fxT>0)TRW.fxT-=dt;const d=TRD[TRW.k],G=trGeo(),R=G.R,n=d.v;
 if(TRW.ph==='xoay'&&(TRW.T-=dt)<=0){TRW.T=0;trLock()}
 if(TRW.ph==='dan'){TRW.a+=dt*[2.1,2.7,3.3][Math.min(2,TRW.lap)]*(TRW.k==='sat'?1.08:1);TRW.lap=Math.min(2,Math.floor((TRW.nx)/n));if(TRW.nx<TRW.N&&TRW.a>trNode(TRW.nx)+.34*phNgo()){TRW.hit.push(0);TRW.nx++;trLab('Hụt','#ff8a7a',.5);SFX.play('hit')}
  if(TRW.nx>=TRW.N){TRW.ph='wait2';TRW.sc[1]=Math.round(40*TRW.hit.reduce((a,b)=>a+b,0)/TRW.N);tq('trAct').hidden=true;SFX.play('ascend');setTimeout(()=>{if(!trEl.hidden&&TRW.ph==='wait2')trSum()},900)}}
 // đường đích: n tia từ tâm ra vành
 const lit=TRW.ph!=='xoay';g.save();g.translate(G.x,G.y);const gl=g.createRadialGradient(0,0,R*.2,0,0,R*1.3);gl.addColorStop(0,'rgba(80,230,220,.22)');gl.addColorStop(1,'rgba(80,230,220,0)');g.fillStyle=gl;g.fillRect(-R*1.4,-R*1.4,R*2.8,R*2.8);
 const cs=[1,.64,.43,.23];for(let i=0;i<4;i++){const im=TRI.v[i];if(!im.naturalWidth)continue;const S=R*2*cs[i];g.save();if(i<3)g.rotate(TRW.A[i]);else g.rotate(Math.sin(TRW.el*.6)*.1);g.drawImage(im,-S/2,-S/2,S,S);if(i<3&&TRW.dr&&TRW.dr.i===i){g.strokeStyle='rgba(255,240,170,.8)';g.lineWidth=2.5;g.beginPath();g.arc(0,0,S/2-1,0,7);g.stroke()}g.restore()}
 g.setLineDash([5,6]);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;for(let i=0;i<n;i++){const a=trNode(i);g.beginPath();g.moveTo(Math.cos(a)*R*.22,Math.sin(a)*R*.22);g.lineTo(Math.cos(a)*R*1.08,Math.sin(a)*R*1.08);g.stroke()}g.setLineDash([]);
 for(let i=0;i<n;i++){const a=trNode(i);g.fillStyle='rgba(255,240,170,.95)';g.beginPath();g.moveTo(Math.cos(a)*R*1.03,Math.sin(a)*R*1.03);g.lineTo(Math.cos(a-.05)*R*1.12,Math.sin(a-.05)*R*1.12);g.lineTo(Math.cos(a+.05)*R*1.12,Math.sin(a+.05)*R*1.12);g.fill()}
 // ngọc linh văn trên từng vòng
 const mr=[.81,.51,.31];for(let i=0;i<3;i++){const ok=trErr(i)<trTol(),c=ok?'#9fffb0':'#ffb060';for(let j=0;j<n;j++){const a=trNode(j)+TRW.A[i],x=Math.cos(a)*R*mr[i],y=Math.sin(a)*R*mr[i],s=R*[.05,.042,.034][i];g.strokeStyle=c;g.lineWidth=R*.02;g.globalAlpha=.85;g.beginPath();g.moveTo(Math.cos(a)*R*(mr[i]-.09),Math.sin(a)*R*(mr[i]-.09));g.lineTo(Math.cos(a)*R*(mr[i]+.09),Math.sin(a)*R*(mr[i]+.09));g.stroke();g.globalAlpha=1;g.fillStyle='#1a1410';g.beginPath();g.arc(x,y,s*1.35,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,y,s,0,7);g.fill();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(x-s*.3,y-s*.3,s*.35,0,7);g.fill()}}
 if(TRW.ph==='dan'||TRW.ph==='wait2'){const lp=Math.min(2,TRW.lap),r=R*mr[lp];g.strokeStyle='rgba(120,255,235,.5)';g.lineWidth=R*.03;g.beginPath();g.arc(0,0,r,0,7);g.stroke();
  if(TRW.ph==='dan'){const nd=trNode(TRW.nx),x=Math.cos(nd)*r,y=Math.sin(nd)*r;g.strokeStyle='#fff3b0';g.lineWidth=3;g.beginPath();g.arc(x,y,R*.085+R*.12*Math.max(0,Math.min(1,(nd-TRW.a)/1.2)),0,7);g.stroke();
   for(let j=0;j<9;j++){const a=TRW.a-j*.07;g.globalAlpha=1-j/9;g.fillStyle=j?'#7ffff0':'#ffffff';g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,R*(.05-.004*j),0,7);g.fill()}g.globalAlpha=1}
  if(TRW.ph==='wait2'||TRW.fxT>0){const im=trHinh(TRF.indexOf(d),d.c);if(im){g.globalAlpha=TRW.ph==='wait2'?.9:TRW.fxT*2;g.drawImage(im,-R*1.05,-R*1.05,R*2.1,R*2.1);g.globalAlpha=1}}}
 g.restore();
 if(TRW.lab){const L=TRW.lab;L.t+=dt;if(L.t<L.D){g.globalAlpha=Math.min(1,(L.D-L.t)*3);g.font='900 '+Math.round(w*.028)+'px system-ui';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.85)';const y=G.y-R*.02-L.t*18;g.strokeText(L.s,G.x,y);g.fillStyle=L.c;g.fillText(L.s,G.x,y);g.globalAlpha=1}}
 const H=TRW.ph==='xoay'?'<b>① Xoay trận văn</b> · kéo từng vòng cho ngọc thẳng hàng với mũi tên · còn <b'+(TRW.T<6?' class="bad"':'')+'>'+Math.ceil(TRW.T)+'s</b>':TRW.ph==='dan'?'<b>② Dẫn linh khí</b> · bấm khi đốm sáng chạm nút · <b>'+Math.min(TRW.N,TRW.nx+1)+' / '+TRW.N+'</b>':'<b>'+(TRW.ph==='wait'?'Khóa trận văn…':'Trận văn sáng lên…')+'</b>';if(TRW._h!==H){TRW._h=H;tq('trHud').innerHTML=H}}
function trSum(){const k=TRW.k,d=TRD[k],sc=TRW.sc[0]+TRW.sc[1],L=ST.soul,qs=sc>=94&&L>=d.req?3:sc>=82?2:sc>=55?1:0,M=Math.min(qs,KD_CAP[TRW.n]),dist=qDist(M),rate=trRate(sc,k,TRW.n),R=tq('trRes');TRW.ph='sum';if(sc>=97)P.trPerf=1;tq('trHud').hidden=true;R.hidden=false;
 R.innerHTML='<div class="fgrt">Tổng kết trận văn</div><div class="fgrow"><span>① Xoay trận văn</span><b>'+TRW.sc[0]+' / 60</b></div><div class="fgrow"><span>② Dẫn linh khí</span><b>'+TRW.sc[1]+' / 40</b></div><div class="fgrow"><span>Điểm khắc trận</span><b>'+sc+' · tới <i style="color:'+PQ_COL[qs]+'">'+GQ_N[qs]+'</i></b></div>'+
  '<div class="fgrow"><span>Trận Đồ '+KD_LV[TRW.n][1]+'% · Linh Hồn '+L+'/'+d.req+'</span><b>×'+String(KD_F[TRW.n]).replace('.',',')+'</b></div><div class="fgrow"><span>Khả năng phẩm khi thành</span><b>'+dist.map((v,i)=>v>0?'<i style="color:'+PQ_COL[i]+'">'+GQ_N[i].replace(' Phẩm','')+' '+pctS(v)+'</i>':'').filter(Boolean).join(' · ')+'</b></div>'+(M<qs?'<div class="fgrow no"><span>Trận Đồ '+KD_LV[TRW.n][1]+'% chỉ cho tới</span><b>'+GQ_N[M]+'</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành</span><b>'+rate+'%</b></div><button class="fggo" id="trDo">🔔 Kết Trận</button>';
 tq('trDo').onclick=()=>{tq('trDo').disabled=true;SFX.play('ascend');setTimeout(()=>trFinish(Math.random()*100<rate,rate,dist),700)}}
function trFinish(ok,rate,dist){const k=TRW.k,d=TRD[k],R=tq('trRes');TRW.paid=0;TRW.ph='done';let h;if(ok){let r=Math.random(),a=0,q=0;for(let i=0;i<4;i++){a+=dist[i];if(r<a){q=i;break}}const id='tk-'+k+'-'+q;invAdd(id,1);profExp('tran',12+[0,3,8,18][q]);P.trOk=(P.trOk||0)+1;P.trKinds[k]=1;P.trBest=Math.max(P.trBest==null?-1:P.trBest,q);SFX.play('perfect');h='<div class="fgwin"><img src="'+(ITEMS[id].icon.startsWith('data:')?ITEMS[id].icon:withVer(ITEMS[id].icon))+'" alt=""><div><b style="color:'+PQ_COL[q]+'">✦ Trận kỳ thành ✦</b><span>'+ITEMS[id].name+' · '+d.v+' cây</span><small class="fgsub">'+d.val[q]+'</small></div></div>'}
 else{profExp('tran',4);SFX.play('shatter');h='<div class="fgwin bad"><div><b>Trận văn nứt vỡ, khắc trận thất bại</b><span>Tỉ lệ '+rate+'%</span></div></div>'}
 charPanel.refresh();R.innerHTML='<div class="fgrt">'+(ok?'Thành công':'Thất bại')+'</div>'+h+'<div class="fgbtns"><button class="fggo" id="trAg">🚩 Khắc tiếp</button><button class="fggo ghost" id="trEn">Đóng</button></div>';tq('trAg').onclick=trSelect;tq('trEn').onclick=trClose}
// ===== sách tấn thăng, từ điển =====
function ltsReq(t){const s=P.prof.tran,ex=t>=2?[['Kinh nghiệm Trận Pháp Sư đầy thanh',s.star===t-1?s.exp:0,PROF_EXP[t-1],1]]:[],best=P.trBest==null?-1:P.trBest,ok=P.trOk||0,hm=TRF.filter(d=>trN(d.k)>=4).length,kinds=Object.keys(P.trKinds||{}).length;
 switch(t){case 1:return [['Linh Hồn đạt 26',ST.soul,26,1],['Khắc thành 1 bộ trận kỳ',ok,1,1],['Sở hữu Khắc Trận Đao',P.trDao>0||invN('khac-dao')?1:0,1,0],['Sở hữu 1 Trận Đồ từ Bán Đồ (50%)',TRF.some(d=>trN(d.k)>=2)?1:0,1,0]];
  case 2:return ex.concat([['Linh Hồn đạt 34',ST.soul,34,1],['Khắc thành 8 bộ trận kỳ',ok,8,1],['Khắc được trận kỳ Thượng Phẩm',best>=2?1:0,1,1],['Sở hữu 1 Trận Đồ Hoàn Mỹ',hm,1,0],['Đặt Tụ Linh Trận ở Gia Viên',P.trh?1:0,1,0]]);
  case 3:return ex.concat([['Linh Hồn đạt 54',ST.soul,54,1],['Khắc thành 25 bộ trận kỳ',ok,25,1],['Khắc được trận kỳ Cực Phẩm',best>=3?1:0,1,1],['Sở hữu 3 Trận Đồ Hoàn Mỹ',hm,3,0],['Khắc thành cả 3 loại trận',kinds,3,0],['Một lần khắc đạt từ 97 điểm',P.trPerf?1:0,1,0]]);
  default:return ex.concat([['Trận pháp Nhị Phẩm (sắp mở)',0,1,1],['Linh Hồn cảnh giới cao hơn (sắp mở)',0,1,1]])}}
const LTS_PERK={1:'Được công nhận là Trận Pháp Sư, đeo danh hiệu và huy hiệu Nhất Tinh. Mỗi sao cộng 3% tỉ lệ khắc trận và 5% uy lực trận.',2:'Nhị Tinh: tỉ lệ khắc trận +6%, uy lực trận +10%.',3:'Tam Tinh: tỉ lệ khắc trận +9%, uy lực trận +15%, đỉnh cao Sơ Giai.',4:'Trung Giai: giữ được 2 trận cùng lúc, mở trận pháp Nhị Phẩm (sắp mở).',7:'Cao Giai: phất tay một cái, cả bộ trận kỳ tự bay ra cắm thành trận.'};
PROFB.tran={n:'Trận Pháp Sư',req:t=>ltsReq(t),perk:t=>LTS_PERK[t]||'Tỉ lệ khắc trận +'+3*t+'%, uy lực trận +'+5*t+'%.'};
const tranGrid=()=>'<div class="bksec">Nhất Phẩm · Hoàng Giai</div>'+TRF.map(d=>{const n=trN(d.k);return '<button class="bkc '+(n>=4?'full':n?'part':'dark')+(BK.sel===d.k?' sel':'')+'" data-id="'+d.k+'"><img src="'+withVer('assets/tran/i-do-'+d.k+'.png')+'" alt=""><b>'+(n?d.n:'???')+'</b>'+(n?'<small>'+KD_LV[n][1]+'%</small>':'')+'</button>'}).join('');
function tranPage(k){if(!k)return '<div class="bkhint">Chọn một Trận Đồ bên trái để xem.</div>';const d=TRD[k],n=trN(k),ic=withVer('assets/tran/i-do-'+k+'.png'),src=d.shop?'Lão Thủ Thư bán Tàn Trận Đồ.':'Tàn Trận Đồ này rơi từ yêu thú Trúc Cơ và Mặc Lân Mãng.';
 if(!n)return '<div class="bkhd"><img class="dark" src="'+ic+'" alt=""><div><b>???</b><small>Trận pháp Nhất Phẩm</small></div></div><div class="bkp">Chưa có mảnh Tàn Trận Đồ nào của trận này.</div><div class="bkp"><i>Gợi ý:</i> '+src+'</div>';const cap=KD_CAP[n];
 return '<div class="bkhd"><img src="'+ic+'" alt=""><div><b>'+d.n+'</b><small>'+KD_LV[n][0]+' '+KD_LV[n][1]+'% · '+d.v+' cây trận kỳ</small><small>Phẩm cao nhất: <em>'+GQ_N[cap]+'</em> · Linh Hồn cần '+d.req+' · Linh Khí '+d.mp+'</small></div></div><div class="bkp"><i>Công dụng:</i> '+d.eff+'.</div><ol class="bkl">'+[0,1,2,3].map(q=>'<li'+(q>cap?' class="lock"':'')+'><span style="color:'+['#7a6a4a','#3a6a5a','#7a3ab0','#b07a10'][q]+'">'+GQ_N[q]+'</span><i>'+d.val[q]+(q>cap?' · 🔒':'')+'</i></li>').join('')+'</ol><div class="bkp">Nguyên liệu: '+Object.keys(d.mat).map(id=>d.mat[id]+' '+ITEMS[id].name).join(' · ')+'.</div>'+(n<4?'<div class="bkp">Còn '+(4-n)+' mảnh nữa để thành Hoàn Mỹ. '+src+'</div>':'<div class="bkp ok">✦ Trận Đồ Hoàn Mỹ · có thể khắc ra Cực Phẩm</div>')}
function trAdm(q){for(const id of ['tran-ban','lts-book','td-tran'])if(!invN(id))invAdd(id,1);invAdd('khac-dao',2);invAdd('tran-thach',30);for(const id of ['quang-dong','quang-sat','linh-khoang','yeu-dan-1'])invAdd(id,30);for(const d of TRF){invAdd('tdt-'+d.k,4);invAdd('tk-'+d.k+'-'+(q===undefined?2:q),1)}charPanel.refresh();return 'Đã thêm Trận Bàn, nguyên liệu, Tàn Trận Đồ và 3 bộ trận kỳ Thượng Phẩm'}
