// Trận Pháp Sư. Trận Bàn (Lão Thủ Thư bán) đặt ở Gia Viên, Luyện Khí Tầng 4 trở lên mới khắc được.
// Phù là dùng ngay, trận là chuẩn bị trước: tự đi cắm từng cây trận kỳ, cắm đủ thì các cây nối thành trận. Hình càng cân đối trận càng mạnh.
// Cắm xong trận nằm im, bấm Kích Hoạt mới chạy: mỗi cây kỳ hút Linh Khí của người bày (phẩm càng cao hút càng nhiều), thêm một khoản Linh Thạch mỗi lần bật và mỗi 5 giây.
// Trận nào cũng có độ bền, bị đánh hết thì vỡ. Trận kỳ có phẩm Nhất → Cửu (uy lực, độ bền) và chất lượng Hạ → Cực. Tụ Linh Trận ở Gia Viên đặt được lâu dài, cũng tốn Linh Thạch khi bật.
// Khắc trận 2 bước: ① Xoay ba vòng cho linh văn thẳng hàng (60 điểm, các vòng kéo theo nhau) · ② Dẫn linh khí chạy qua từng nút (40 điểm, bấm đúng nhịp).
const TR_EK=.64,TRF=[
 {k:'tu',n:'Tụ Linh Trận',v:3,c:'#7fffe0',req:26,mp:150,shop:1,price:50,mat:{'quang-dong':4,'linh-khoang':2,'tran-thach':2},eff:'Gom linh khí quanh vùng. Ngồi thiền bên trong thì tu luyện nhanh hơn, hấp thụ Linh Thạch cũng được nhiều hơn. Đặt được lâu dài ở Gia Viên',val:['','','','']},
 {k:'khon',n:'Khốn Trận',v:4,c:'#ffd070',req:30,mp:220,shop:1,price:80,mat:{'quang-sat':6,'linh-khoang':3,'tran-thach':3,'yeu-dan-1':1},eff:'Xích linh quang vây kín bốn phía, yêu thú vào được mà không ra được. Yêu thú càng mạnh, càng đông thì trận vỡ càng nhanh',val:['','','','']},
 {k:'sat',n:'Ngũ Hành Sát Trận',v:5,c:'#ff8a6a',req:36,mp:320,shop:0,price:0,mat:{'quang-dong':6,'linh-khoang':5,'tran-thach':4,'yeu-dan-1':3},eff:'Kiếm khí từ dưới đất đâm lên mỗi 1,1 giây, lần lượt mang Kim, Mộc, Thủy, Hỏa, Thổ',val:['','','','']}];
const TRD={};for(const d of TRF)TRD[d.k]=d;
const TR_DUR=[12,18,26,40],DAO_N=20,TR_P=PF_P;   // tên phẩm, tên cảnh giới dùng chung với phù (phu.js)
// ===== phẩm = cảnh giới của trận. Uy lực và độ bền chỉ do trận kỳ (phẩm + chất lượng) quyết định, không dính tới chỉ số người bày.
// Nhất Phẩm: Hạ / Trung / Thượng / Cực ngang Luyện Khí tầng 3 / 6 / 9 / 12. Từ Nhị Phẩm: ngang Sơ / Trung / Hậu Kỳ / Đỉnh Phong của Trúc Cơ, Kim Đan… Cảnh giới sau mạnh gấp TR_UP lần cảnh giới trước (từ Kim Đan là số tạm, chỉnh khi mở cảnh giới).
const TR_RN=PF_RN,TR_UP=6;
const TR_A=[[100,200,400,850],[3000,4200,5800,8000]],TR_B=[[720,1500,3000,6500],[16000,21000,27000,35000]],TR_Q=[[1.5,1.8,2.2,2.8],[3.2,3.7,4.3,5]];   // sát thương mỗi kiếm, độ bền, linh khí
const trSc=(T,q,p,u)=>p<2?T[0][q]:T[1][q]*u**(p-2),trLvN=(q,p)=>p<2?'Luyện Khí Tầng '+[3,6,9,12][q]:TR_RN[p]+' '+PHASES[q],trAtk=(q,p)=>Math.round(trSc(TR_A,q,p,TR_UP)),trQiM=(q,p)=>trSc(TR_Q,q,p,1.5);
const TR_MP=[0,20,500,2000,8000,32000,125000,500000,2e6,8e6],TR_ST5=[0,1,3,7,15,32,70,150,320,700],TR_MT=[0,1,1.5,2,3,4,5,6,8,10],TR_PD=[0,1,4,12,40,120,400,1200,4000,12000];
const TR_NT=[3,4,5,7],TR_HP={tu:.35,khon:1,sat:.5},TR_ONC={tu:5,khon:10,sat:12},TR_S5={tu:1,khon:4,sat:5};
const trHpM=(k,q,p)=>Math.round(TR_HP[k]*trSc(TR_B,q,p,TR_UP));
const trVal=(k,q,p)=>k==='tu'?'Linh khí ×'+trNum(trQiM(q,p)):k==='sat'?trFm(trAtk(q,p))+' sát thương · '+TR_NT[q]+' mục tiêu':'Độ bền '+trFm(trHpM(k,q,p));
const trCost=(k,p)=>({mp:TR_MP[p]*TRD[k].v,on:Math.round(TR_ONC[k]*TR_ST5[p]),s5:Math.max(1,Math.round(TR_S5[k]*TR_ST5[p]))}),trPMax=()=>Math.max(1,Math.min(9,Math.ceil((P.lv||1)/12)));   // khắc được phẩm ngang cảnh giới của mình
const trMats=(k,p)=>{const o={};for(const id in TRD[k].mat)o[id]=Math.ceil(TRD[k].mat[id]*TR_MT[p]);if(p===2)o['huyet-tinh']=1;if(p>=3){o['huyet-tinh']=p-1;o['yeu-dan-2']=p-2}return o},trReq=(k,p)=>TRD[k].req+[0,0,8,24,40,60,80,100,130,160][p],trMpC=(k,p)=>Math.round(TRD[k].mp*[0,1,1.5,2.2,3,4,5,6,7,8][p]);
const TRI={ky:loadImg('tran/ky.webp'),kp:{},ki:loadImg('tran/ky-i.webp'),hinh:loadImg('tran/hinh.webp'),fx:loadImg('tran/fx.webp'),cam:loadImg('tran/cam-ky.webp'),v:[1,2,3,4].map(i=>loadImg('tran/v'+i+'.webp'))};
P.trdk={};P.trw={};P.trh=null;P.trDao=0;P.trKinds={};const trN=k=>P.trdk[k]||0,trStar=()=>P.prof.tran?P.prof.tran.star:0,trMax=()=>trStar()<4?1:2;
GIAI_COL_K.tran=['#e6ffe0','#d8ecff','#ffe08a'];
// ===== vật phẩm =====
const trId=(k,q,p)=>'tk-'+k+'-'+q+(p>1?'-'+p:'');
const TRC=(id,o)=>ITEMS[id]=Object.assign({id,sec2:'✦ Thông tin'},o);
TRC('tran-ban',{name:'Trận Bàn',cat:'trang',type:'Trận Bàn',grp:'Trận Bàn',grade:'Nhất Phẩm',icon:'assets/tran/i-tranban.png',sprite:'assets/tran/tran-ban.png',tranb:1,price:500,sell:150,main:['Khắc','Trận Kỳ'],sub:[['Đặt ở','Gia Viên'],['Yêu cầu','Luyện Khí Tầng 4']],use:1,useTxt:'📦 Lấy Ra',desc:'Bàn đồng tròn khắc Bát Quái ba tầng, giữa khảm tinh thạch, bốn góc cắm trận kỳ. Ở Gia Viên bấm "Lấy Ra" để đặt, lại gần bấm 🚩 Khắc Trận.'});
TRC('tran-thach',{name:'Trận Thạch',cat:'phu',type:'Trận Pháp · Nguyên liệu',grade:'Nhất Phẩm',icon:'assets/tran/i-thach.png',price:14,sell:4,main:['Dùng để','Khắc trận kỳ'],sub:[['Nguồn','Lão Thủ Thư']],desc:'Linh thạch mài thành đĩa tròn, khắc sẵn vòng dẫn khí. Khảm vào chân trận kỳ để giữ linh lực.'});
TRC('khac-dao',{name:'Khắc Trận Đao',cat:'phu',type:'Trận Pháp · Dụng cụ',grade:'Nhất Phẩm',icon:'assets/tran/i-dao.png',price:120,sell:36,main:['Độ bền',DAO_N+' lần khắc'],sub:[['Dùng ở','Trận Bàn']],desc:'Dao đồng cán ngọc, lưỡi khắc vân mây, đi tới đâu linh văn hằn tới đó. Khi khắc trận tự lấy trong nhẫn ra dùng.'});
TRC('lts-book',{name:'Trận Pháp Sư',cat:'phuong',type:'Bảo vật · Sách tấn thăng',grade:'Nhất Phẩm',icon:'assets/recipe/lts-book.png',price:150,sell:0,main:['Tấn thăng','Trận Pháp Sư'],sub:[['Bán tại','Lão Thủ Thư']],desc:'Điển tịch của Trận Minh, bìa da xanh khảm la bàn đồng, ghi điều kiện khảo hạch từng bậc Trận Pháp Sư. Mỗi sao cộng 3% tỉ lệ khắc trận.',use:1,useTxt:'📖 Mở Sách',ltsb:1,nosell:1});
TRC('td-tran',{name:'Từ Điển Trận Đồ',cat:'phuong',type:'Bảo vật · Từ điển',grade:'Nhất Phẩm',icon:'assets/recipe/tudien-tran.png',main:['Trận Đồ đã biết','—'],sub:[],desc:'Cuốn sách cũ buộc dây đỏ, ghi chép trận đồ của mọi loại trận pháp. Trận Đồ đã ghép hiện rõ cách bày và công dụng từng phẩm; chưa có mảnh nào chỉ là một bóng đen.',use:1,useTxt:'📖 Mở Từ Điển',tdtran:1,nosell:1});
for(const d of TRF){TRC('tdt-'+d.k,{name:'Tàn Trận Đồ · '+d.n,cat:'phuong',type:'Trận Đồ · Tàn Đồ (25%)',grade:d.shop?'Nhất Phẩm':'Nhị Phẩm',icon:'assets/tran/i-tando.png',trdo:d.k,price:d.price,sell:d.shop?Math.round(d.price*.3):90,main:['Ghép vào','Trận Đồ '+d.n],sub:[['Mỗi mảnh','+25% Trận Đồ'],['Linh Hồn cần',d.req],['Linh Khí dẫn',d.mp],['Nguồn',d.shop?'Lão Thủ Thư':'Yêu thú Trúc Cơ, Mặc Lân Mãng']],desc:'Mảnh trận đồ giấy xanh chép cách bày '+d.n+' ('+d.v+' cây trận kỳ). Ghép đủ 4 mảnh thành Trận Đồ Hoàn Mỹ mới có thể khắc ra Cực Phẩm.',use:1,useTxt:'📜 Ghép Tàn Trận Đồ'});
 for(let p=1;p<=9;p++)for(let q=0;q<4;q++){const c={mp:TR_MP[p]*d.v,on:Math.round(TR_ONC[d.k]*TR_ST5[p]),s5:Math.max(1,Math.round(TR_S5[d.k]*TR_ST5[p]))};TRC(trId(d.k,q,p),{name:d.n+' '+TR_P[p]+' Phẩm · '+GQ_N[q].replace(' Phẩm',''),cat:'phu',type:'Trận Kỳ · Bộ '+d.v+' cây',grade:TR_P[p]+' Phẩm',icon:'assets/tran/i-ky.png',trk:{k:d.k,q,p},price:0,sell:Math.round(([90,200,480,1300][q]+d.mp)*TR_PD[p]),main:['Uy lực ngang',trLvN(q,p)],sub:[['Chất lượng',GQ_N[q]],...(d.k==='khon'?[]:[['Hiệu quả',trVal(d.k,q,p)]]),['Độ bền pháp trận',trFm(trHpM(d.k,q,p))],['Kích hoạt',trFm(c.mp)+' Linh Khí · '+trFm(c.on)+' Linh Thạch'],['Duy trì',trFm(c.s5)+' Linh Thạch mỗi 5 giây'],['Trận kỳ dùng được',TR_DUR[q]+' lần']],use:1,useTxt:'🚩 Bày Trận',desc:d.eff+'. Bày xong thu về dùng lại được. Gắn vào ô nhanh để bày giữa trận.'})}}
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
function trIcons(){const one=p=>{for(const d of TRF)for(let q=0;q<4;q++){const c=mkC(128,128),g=c.getContext('2d'),h=trHinh(TRF.indexOf(d),d.c),it=ITEMS[trId(d.k,q,p)];if(q){g.save();g.shadowColor=PQ_COL[q];g.shadowBlur=16;g.fillStyle=PQ_COL[q];g.globalAlpha=.35;g.beginPath();g.arc(64,72,44,0,7);g.fill();g.restore()}if(h)g.drawImage(h,8,24,112,100);g.drawImage(TRI.ki,(p-1)*102,0,102,100,20,2,122,120);
  if(p>1){g.fillStyle='rgba(20,12,6,.85)';g.beginPath();g.arc(106,106,19,0,7);g.fill();g.strokeStyle='#ffd070';g.lineWidth=3;g.stroke();g.fillStyle='#ffe8b0';g.font='bold 26px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(p,106,107)}
  try{it.icon=c.toDataURL('image/png')}catch(_){}it._img=c}if(p<9)setTimeout(one,60,p+1)};one(1);
 if(typeof charPanel!=='undefined')charPanel.refresh()}
{let n=0;const ok=()=>{if(++n===2)trIcons()};for(const i of [TRI.ki,TRI.hinh])if(i.complete&&i.naturalWidth)ok();else i.addEventListener('load',ok)}
// ===== bày trận =====
const FORMS=[],TRX=[],TRB=[];let TRP=null;   // trận đang chạy · hiệu ứng · cờ đang bay về · đang cắm dở
const trFlat=(f,x,y)=>Math.hypot(x-f.cx,(y-f.cy)/TR_EK),trIn=(f,x,y,k=1)=>trFlat(f,x,y)<f.R*k;
const trUsed=id=>FORMS.filter(f=>f.id===id).length+(TRP&&TRP.id===id?1:0);
const trNo=s=>{toast(s);return false};
function trDeploy(id){const it=ITEMS[id];if(!it||!it.trk)return false;const {k,q,p:pp}=it.trk,d=TRD[k],home=scene==='home';trKi(pp);
 if(TRP)return trNo('Đang cắm dở một trận, cắm cho xong hoặc bấm Hủy');if(!started||P.lock||P.ko>0||FD.to)return trNo('Chưa bày trận được');
 if(scene==='town')return trNo('Trong trấn cấm bày trận');if(home&&k!=='tu')return trNo('Ở Gia Viên chỉ bày được Tụ Linh Trận');
 if(home&&FORMS.some(f=>f.home))return trNo('Gia Viên đã có một Tụ Linh Trận rồi');if(invN(id)<=trUsed(id))return trNo('Bộ trận kỳ này đang được bày ở nơi khác');
 if(!home&&FORMS.filter(f=>!f.home).length>=trMax())return trNo('Chỉ giữ được '+trMax()+' trận cùng lúc, hãy thu trận cũ trước');
 if(typeof charPanel!=='undefined')setTimeout(()=>charPanel.close(),0);setMed(0);TRP={id,k,q,p:pp,n:d.v,pts:[],s:scene};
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
function trBuild(id,pts,home){const {k,q,p}=ITEMS[id].trk,G=trSym(pts),M=Math.round(trHpM(k,q,p)*(.4+.6*G.sym));const f=Object.assign({k,q,p,id,s:scene,home:home?1:0,act:0,used:0,t:0,on:0,fu:5,tk:.6,W:[],hs:new Map(),hm:M,hp:M,c:TRD[k].c},G,{fl:pts.map(p=>({x:p.x,y:p.y,t:p.t||0}))});FORMS.push(f);return f}
const trGrade=s=>s>=.93?['Trận hình hoàn mỹ!','#9fffb0']:s>=.76?['Trận hình vững','#ffe2a0']:s>=.55?['Trận hình hơi lệch','#ffc07a']:['Trận hình méo mó','#ff8a7a'];
function trStart(){const p=TRP;TRP=null;const f=trBuild(p.id,p.pts,p.s==='home'),d=TRD[f.k],g=trGrade(f.sym);if(f.R<TR_R[0]*.8){FORMS.pop();toast('Các cây dồn một chỗ, không thành trận');trFly(p.pts,p.p);return}
 if(f.home)P.trh={id:f.id,on:0,pts:p.pts.map(q=>[Math.round(q.x),Math.round(q.y)])};
 banner.s=d.n+' · chờ kích hoạt';banner.t=2.6;floats.push({x:f.cx,y:f.cy-60,t:1.8,s:g[0]+' · '+Math.round(f.sym*100)+'%',c:g[1],big:1});SFX.play('absorb');kpWave(f.cx,f.cy,f.R*1.1,f.c,{lw:6,L:.5});P.prof.tran.on=1;if(typeof charPanel!=='undefined')charPanel.refresh()}
// bật / tắt trận: bật thì từng cây kỳ hút Linh Khí, cộng một khoản Linh Thạch
function trToggle(f){if(f.act){f.act=0;if(f.home&&P.trh)P.trh.on=0;SFX.play('absorb');floats.push({x:f.cx,y:f.cy-50,t:1.3,s:'Đã tắt trận',c:'#cfe8e0'});return}
 const c=trCost(f.k,f.p),mp=TR_MP[f.p];if(P.mp<c.mp){toast('Cần '+trFm(c.mp)+' Linh Khí để kích hoạt ('+f.fl.length+' cây × '+trFm(mp)+')');return}if(invN(STONE_ID)<c.on+c.s5){toast('Cần ít nhất '+(c.on+c.s5)+' Linh Thạch để kích hoạt');return}
 P.mp-=c.mp;invTake(STONE_ID,c.on);if(!f.used){f.used=1;if(!f.home){trWear(f.id,1);profExp('tran',2)}}f.act=1;f.fu=5;f.tk=.7;if(f.home&&P.trh)P.trh.on=1;
 f.fl.forEach((q,i)=>{TRX.push({k:'hut',x:q.x,y:q.y-70,x0:P.x,y0:P.y-60,t:-i*.09,D:.5,c:f.c});floats.push({x:q.x,y:q.y-118,t:1.2,s:'-'+trFm(mp)+' Linh Khí',c:'#9fd8ff'})});
 banner.s=TRD[f.k].n+' khởi động!';banner.t=2.2;SFX.play('voidOpen');shake(4,.4);kpWave(f.cx,f.cy,f.R*1.2,f.c,{lw:16,L:.7});if(typeof charPanel!=='undefined')charPanel.refresh()}
// pháp trận trúng đòn: mỗi yêu thú tính một lần trong 0,4 giây
function trDmg(f,b,d){if(f.home||f.hp<=0)return;const k=f.hs.get(b);if(k>t0)return;f.hs.set(b,t0+.4);d=Math.max(1,Math.round(d));f.hp-=d;f.sh=.3;if(ltNear({x:f.cx,y:f.cy},900)||Math.hypot(f.cx-P.x,f.cy-P.y)<900)floats.push({x:f.cx+(Math.random()-.5)*60,y:f.cy-f.R*TR_EK-34,t:.7,s:'-'+trFm(d),c:'#ffb090'})}
function trWear(id,n){const q=ITEMS[id].trk.q;P.trw[id]=(P.trw[id]||0)+n;if(P.trw[id]>=TR_DUR[q])P.trw[id]=TR_DUR[q]}
function trWorn(id){const q=ITEMS[id].trk.q;if((P.trw[id]||0)>=TR_DUR[q]&&invN(id)){invTake(id,1);delete P.trw[id];toast('Bộ trận kỳ '+ITEMS[id].name+' đã mòn hết, vỡ thành bụi');SFX.play('shatter');if(typeof charPanel!=='undefined')charPanel.refresh()}}
function trFly(L,pp){L.forEach((p,i)=>TRB.push({x:p.x,y:p.y,t:-i*.07,D:.5,p:pp}));SFX.play('swing')}
function trEnd(f,why){const i=FORMS.indexOf(f);if(i<0)return;FORMS.splice(i,1);if(f.home)P.trh=null;const here=f.s===scene;
 if(here){if(why==='vo'){TRX.push({k:'vo',x:f.cx,y:f.cy,S:Math.min(620,f.R*2.1),t:0,D:.9,c:f.c});for(const q of f.fl)TRX.push({k:'gay',x:q.x,y:q.y,t:-Math.random()*.15,D:1.6,p:f.p});SFX.play('shatter');shake(6,.35);floats.push({x:f.cx,y:f.cy-70,t:1.6,s:TRD[f.k].n+' bị phá!',c:'#ff9a8a',big:1})}
  else{trFly(f.fl,f.p);if(why==='het')floats.push({x:f.cx,y:f.cy-60,t:1.6,s:'Trận đã cạn linh lực',c:'#ffd27a',big:1});}}
 if(!f.home){if(why==='vo')trWear(f.id,3);trWorn(f.id)}}
{const _w=switchScene;switchScene=function(to){if(TRP){TRP=null;P.trA=null}const L=FORMS.filter(f=>!f.home);for(const f of L){FORMS.splice(FORMS.indexOf(f),1);trWorn(f.id)}if(L.length)setTimeout(()=>toast('Trận kỳ tự bay về Nhẫn Trữ Vật'),600);TRX.length=TRB.length=0;_w(to)}}
// ===== tác dụng =====
// kiếm khí của trận: sát thương riêng của trận kỳ, không qua Tấn Công, chí mạng hay bùa lợi của người bày
function trStrike(f,b,e){const A=trAtk(f.q,f.p),pb=B,d=A*(.45+.55*f.sym)*defMul(A,b.def||0)*(typeof ytKhac==='function'?ytKhac(e,b):1)*(.92+Math.random()*.16);B=b;hitBoar(Math.max(1,Math.round(d)),{dot:1});B=pb;if(b.st!=='dead'){b.fl=.12;if(b.st==='idle'||b.st==='move'){b.st='chase';b.hid=0}}}
function trQi(){let m=1;for(const f of FORMS)if(f.k==='tu'&&f.act&&f.s===scene&&f.on>.5&&trIn(f,P.x,P.y))m=Math.max(m,1+(trQiM(f.q,f.p)-1)*f.sym);return m}
// chiêu diện rộng quét trúng pháp trận (đang bật thì cả vùng trận đỡ, chưa bật thì chỉ khi trúng cây kỳ)
function trHit(b,x,y,R,d){if(!b||!d)return;for(const f of FORMS){if(f.home||f.s!==scene)continue;if(f.act?trFlat(f,x,y)<f.R+R*.7:f.fl.some(q=>inOv(q.x,q.y,x,y,R+12,.64)))trDmg(f,b,d*.4)}}
{const _z=zFire;zFire=function(e){_z(e);if(FORMS.length&&e.k==='c'&&e.m>.1)trHit(e.b,e.x,e.y,e.R,e.b.atk*e.m)}}
{const _l=yLand;yLand=function(p){_l(p);if(FORMS.length&&p.dmg)trHit(p.b,p.x,p.y,50,p.dmg)}}
{const _u=updateBoar;updateBoar=function(dt){if(!FORMS.length){_u(dt);return}const b=B;let F=null;if(b.st!=='dead'&&!b.fake&&b.st!=='ken')for(const f of FORMS)if(f.k==='khon'&&f.act&&f.s===scene&&f.on>.35&&(trIn(f,b.x,b.y,.985)||b.trIn===f)){F=f;break}
 _u(dt);if(!F||b.st==='dead'||!FORMS.includes(F)){b.trIn=null;return}b.trIn=F;if(b.st==='tk')return;   // đang tung tuyệt kỹ thì xong chiêu mới bị kéo lại
 const d=trFlat(F,b.x,b.y),L=F.R*.95;if(d>L){const a=Math.atan2((b.y-F.cy)/TR_EK,b.x-F.cx),hard=/^(rush|bdash|qdive|cpounce|pounce)$/.test(b.st);b.x=F.cx+Math.cos(a)*L;b.y=F.cy+Math.sin(a)*L*TR_EK;if(b.kb>0)b.kb=0;if(!(F.wt>t0)){F.wt=t0+.22;F.W.push({a,t:0});if(ltNear(b,700))SFX.play('hit')}if(hard){b.st='chase';b.cd=Math.max(b.cd||0,.8);b.jz=0;if(!b.tc)b.stun=.7;trDmg(F,b,b.atk*.6)}if(b.di&&b.di.k!=='danh')b.di.bk=0}}}
function trTick(dt){for(let i=TRX.length-1;i>=0;i--)if((TRX[i].t+=dt)>=TRX[i].D)TRX.splice(i,1);for(let i=TRB.length-1;i>=0;i--)if((TRB[i].t+=dt)>=TRB[i].D)TRB.splice(i,1);
 if(TRP)for(const p of TRP.pts)p.t+=dt;trPlantTick(dt);
 if(scene==='home'&&P.trh&&!FORMS.some(f=>f.home)&&started&&!FD.to){const h=P.trh;if(ITEMS[h.id]&&ITEMS[h.id].trk&&ITEMS[h.id].trk.k==='tu'&&invN(h.id)&&Array.isArray(h.pts)&&h.pts.length===3){const f=trBuild(h.id,h.pts.map(([x,y])=>({x:+x||0,y:+y||0,t:9})),1);f.act=f.used=h.on?1:0}else P.trh=null}
 for(let i=FORMS.length-1;i>=0;i--){const f=FORMS[i];if(!f)continue;if(f.s!==scene)continue;f.t+=dt;f.on=f.act?Math.min(1,f.on+dt*1.6):Math.max(0,f.on-dt*2.2);for(const q of f.fl)q.t+=dt;for(let j=f.W.length-1;j>=0;j--)if((f.W[j].t+=dt)>.4)f.W.splice(j,1);
  if(!invN(f.id)){trEnd(f,'thu');continue}if(f.sh>0)f.sh-=dt;if(f.home&&P.trh)P.trh.on=f.act;
  if(!f.home&&f.hp<=0){trEnd(f,'vo');continue}   // chưa bật mà cây kỳ bị đánh gãy cũng vỡ
  if(!f.act){if(f.hp<f.hm)f.hp=Math.min(f.hm,f.hp+f.hm*.02*dt);continue}   // tắt thì linh văn tự liền lại từ từ
  if((f.fu-=dt)<=0){f.fu=5;if(!invTake(STONE_ID,trCost(f.k,f.p).s5)){f.act=0;if(f.home&&P.trh)P.trh.on=0;toast('Hết Linh Thạch, '+TRD[f.k].n+' tự tắt');continue}}
  if(!f.home){let pr=0;for(const b of BOARS)if(b.st!=='dead'&&!b.fake&&b.st!=='ken'&&!b.inv&&trIn(f,b.x,b.y))pr+=b.atk*(f.k==='khon'?.25:.12);f.hp-=pr*dt;if(f.hp<=0){trEnd(f,'vo');continue}}   // yêu thú bị nhốt giãy giụa, cào phá
  if(f.k==='khon'){}
  else if(f.k==='sat'){if((f.tk-=dt)<=0){f.tk=1.1;const E_=['kim','moc','thuy','hoa','tho'],L=BOARS.filter(b=>b.st!=='dead'&&!b.inv&&!b.hid&&trIn(f,b.x,b.y)).sort((a,b)=>(b.tc?1:0)-(a.tc?1:0)).slice(0,TR_NT[f.q]);f.ei=((f.ei||0)+1)%E_.length;const e=E_[f.ei],c=ELI[e]?ELI[e].c:f.c;f.sc_=c;
    for(const b of L){TRX.push({k:'sat',x:b.x,y:b.y+4,t:0,D:.55,c,S:b.tc?230:170});trStrike(f,b,e)}
    if(!L.length)for(let j=0;j<2;j++){const a=Math.random()*6.28,r=f.R*Math.random()*.8;TRX.push({k:'sat',x:f.cx+Math.cos(a)*r,y:f.cy+Math.sin(a)*r*TR_EK,t:0,D:.55,c,S:120})}else if(ltNear(L[0],900)){SFX.play('hitH');shake(2,.12)}}}}
 for(const e of TCX)if(e.k==='nut'&&e.go&&!e.nd&&!e.tr){e.tr=1;if(FORMS.length)trHit(e.b,e.x,e.y,e.R*.9,e.b.atk*(e.m||.4))}
 trBtns()}
{const _m=updateMinimap;updateMinimap=function(dt){_m(dt);if(started)trTick(dt)}}
// ===== nút bấm =====
const ctxB_=document.getElementById('ctxB'),trB=(id,t)=>{const b=document.createElement('button');b.id=id;b.hidden=true;b.innerHTML='<b>'+t+'</b>';ctxB_.appendChild(b);return b};
const tranBtn=trB('tranBtn','🚩 Khắc Trận'),trpBtn=trB('trpBtn','🚩 Cắm Kỳ'),trxBtn=trB('trxBtn','✖ Hủy'),trkBtn=trB('trkBtn','⚡ Kích Hoạt'),trtBtn=trB('trtBtn','🚩 Thu Trận');let trNear=null;
function trBtns(){setHid(trpBtn,!TRP);setHid(trxBtn,!TRP);if(TRP){setTxt(trpBtn.firstChild,'🚩 Cắm Kỳ '+Math.min(TRP.n,TRP.pts.length+1)+'/'+TRP.n);setCls(trpBtn,'dis',!!P.trA)}
 trNear=TRP||P.ko>0?null:FORMS.find(f=>f.s===scene&&trIn(f,P.x,P.y,1.25))||null;setHid(trtBtn,!trNear);setHid(trkBtn,!trNear);if(trNear){const c=trCost(trNear.k,trNear.p),h=trNear.act?'<b>⏸ Tắt Trận</b><small>'+trFm(c.s5)+' 💎 mỗi 5 giây</small>':'<b>⚡ Kích Hoạt</b><small>'+trFm(c.mp)+' 💧 · '+trFm(c.on)+' 💎</small>';if(trkBtn._h2!==h){trkBtn._h2=h;trkBtn.innerHTML=h}setCls(trkBtn,'dis',!trNear.act&&(P.mp<c.mp||invN(STONE_ID)<c.on+c.s5))}}
const trPD=(b,f)=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});
trPD(trpBtn,trPlant);trPD(trxBtn,()=>{if(!TRP)return;if(TRP.pts.length)trFly(TRP.pts,TRP.p);TRP=null;P.trA=null;toast('Đã thu trận kỳ về')});
trPD(trkBtn,()=>{if(trNear)trToggle(trNear)});
trPD(trtBtn,()=>{const f=trNear;if(!f)return;trEnd(f,'thu');toast('Đã thu '+TRD[f.k].n+(f.home?'':' · trận kỳ còn dùng được '+Math.max(0,TR_DUR[f.q]-(P.trw[f.id]||0))+' lần'));eatClick()});
trPD(tranBtn,()=>{if(furnNear&&ITEMS[furnNear.id].tranb){openTran();eatClick()}});
{const _p=usePill;usePill=function(id){if(ITEMS[id]&&ITEMS[id].trk){trDeploy(id);return false}return _p(id)}}
// lá cờ trên tay người cắm: nhuộm theo màu trận kỳ của phẩm (chỉ khi đã có tấm riêng)
const TR_FC={2:[52,92,165],3:[178,40,48],4:[118,62,170],5:[58,50,54],6:[64,58,130],7:[52,150,96],8:[214,184,120],9:[66,42,92]},TR_FR=[[225,65,90,70],[542,40,76,85],[895,80,90,60],[225,370,90,70],[385,330,75,100],[895,385,90,60],[220,670,90,65],[390,635,75,90],[895,685,90,60]],TR_CC={};
function trCam(p){const C=TR_FC[p];if(!C)return TRI.cam;if(TR_CC[p])return TR_CC[p];const I=TRI.cam,c=mkC(I.naturalWidth,I.naturalHeight),g=c.getContext('2d');g.drawImage(I,0,0);try{for(const r of TR_FR){const d=g.getImageData(...r),a=d.data;for(let i=0;i<a.length;i+=4)if(a[i+3]>40&&a[i+1]>a[i]+12&&a[i+1]>=a[i+2]-4){const k=a[i+1]/112;a[i]=C[0]*k;a[i+1]=C[1]*k;a[i+2]=C[2]*k}g.putImageData(d,r[0],r[1])}}catch(_){}return TR_CC[p]=c}
{const _k=kpSprite;kpSprite=function(){if(P.trA&&!P.ks&&TRI.cam.naturalWidth){const t=P.trA.t;return [trCam(TRP?TRP.p:1),331,302,t<.16?0:t<.4?1:t<.68?2:3]}return _k()}}
// ===== vẽ ngoài map =====
const KYW=204,KYH=200;
const trKi=p=>{if(p<2)return TRI.ky;const I=TRI.kp[p]||(TRI.kp[p]=loadImg('tran/ky'+p+'.webp'));return I.complete&&I.naturalWidth?I:TRI.ky};   // tấm ảnh theo phẩm, chỉ tải khi dùng tới; đang tải thì tạm dùng tấm Nhất Phẩm
function trKy(x,y,row,f,H=112,a=1,sh=0,p=1){const I=trKi(p);if(!I.naturalWidth)return;const k=H/KYH;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,y,13,5,0,0,7);ctx.fill();ctx.drawImage(I,f*KYW,row*KYH,KYW,KYH,x-48*k+(sh>0?Math.sin(sh*70)*3:0),y-(KYH-8)*k,KYW*k,H);ctx.restore()}
function trFlagD(q,on,sh,p){if(q.t<.3)trKy(q.x,q.y,2,2,112,1,0,p);else trKy(q.x,q.y,on?1:0,Math.floor(q.t*(on?8:5)+q.x)%4,112,1,sh||0,p)}
const trGr=(f,i,c,k,a,rot)=>{const im=trHinh(i,c);if(!im)return;ctx.save();ctx.translate(f.cx,f.cy);ctx.scale(1,TR_EK);ctx.rotate(rot);ctx.globalAlpha=a;const S=f.R*k*2;ctx.drawImage(im,-S/2,-S/2,S,S);ctx.restore()};
{const _g=drawKPGround;drawKPGround=function(){
 for(const f of FORMS){if(f.s!==scene||!inV(f.cx,f.cy,f.R+80))continue;const o=1-(1-f.on)**3,o2=.16+.84*o,i=TRF.indexOf(TRD[f.k]),c=f.k==='sat'&&f.sc_||f.c,pu=.86+.14*Math.sin(f.t*3);ctx.save();ctx.fillStyle='rgba(8,18,26,'+(.12+.18*o)+')';ctx.beginPath();ctx.ellipse(f.cx,f.cy,f.R*1.24,f.R*1.24*TR_EK,0,0,7);ctx.fill();ctx.restore();
  if(o>.02)trGr(f,3,c,1.62*o,.34*o,f.t*.22);trGr(f,i,c,[1.5,1.62,1.42][i],(f.act?.92*o2*pu:.2+.72*o),f.rot);
  ctx.save();ctx.lineJoin='round';const A=f.fl.map(q=>[q,Math.atan2((q.y-f.cy)/TR_EK,q.x-f.cx)]).sort((a,b)=>a[1]-b[1]);if(A.length>1){for(const [w,al] of [[9,.22],[3,.85]]){ctx.strokeStyle=c;ctx.globalAlpha=al*o2*pu;ctx.lineWidth=w;ctx.beginPath();A.forEach(([q],j)=>ctx[j?'lineTo':'moveTo'](q.x,q.y-3));ctx.closePath();ctx.stroke()}}ctx.restore()}
 if(TRP){const p=TRP,c=TRD[p.k].c,[sx,sy]=trSpot(),H=trHints();ctx.save();ctx.lineWidth=3;
  if(p.pts.length===1){const a=p.pts[0],R=trR2(p.n,a,[sx,sy]),ok=R>=TR_R[0]&&R<=TR_R[1];ctx.strokeStyle=ok?'rgba(150,255,190,.85)':'rgba(255,110,90,.85)';ctx.setLineDash([9,7]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(sx,sy);ctx.stroke()}
  ctx.setLineDash([7,6]);ctx.lineDashOffset=-t0*22;for(const [x,y] of H){const g=Math.hypot(x-sx,(y-sy)/TR_EK)<34,ok=walkOK(x,y);ctx.strokeStyle=!ok?'rgba(255,110,90,.9)':g?'rgba(160,255,180,1)':c;ctx.beginPath();ctx.ellipse(x,y,g?34:28,(g?34:28)*TR_EK,0,0,7);ctx.stroke();ctx.globalAlpha=.16;ctx.fillStyle=ctx.strokeStyle;ctx.fill();ctx.globalAlpha=1}
  ctx.setLineDash([]);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(sx,sy,12,7,0,0,7);ctx.stroke();ctx.restore()}
 _g()}}
// Khốn Trận: lồng xích linh quang cao hơn đầu người. Từng dây xích mọc từ đất lên quanh vòng trận, mặt sau rõ, mặt trước mờ để còn nhìn thấy bên trong, trên đỉnh có vòng xích khép miệng lồng.
const KH_S=1.34,KH_H=158*KH_S,KH_CW=36;   // tỉ lệ vẽ, chiều cao ngoài map, bề ngang ảnh một dây (kể cả quầng sáng)
const khTint=(g,w,h,c)=>{g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'};
function trXich(c){const key='w'+c;if(TRT[key])return TRT[key];const I=TRI.fx;if(!I.naturalWidth)return null;const w=KH_CW,h=164,lay=q=>{const o=mkC(w,h),g=o.getContext('2d');g.drawImage(I,192+87,768+192+22,16,160,w/2-8,2,16,160);khTint(g,w,h,q);return o},o=mkC(w,h),g=o.getContext('2d'),D=lay('#4a2608'),M=lay(c),L=lay('#fffbe6');
 g.save();g.shadowColor=c;g.shadowBlur=8;g.globalAlpha=.8;g.drawImage(M,0,0);g.drawImage(M,0,0);g.restore();g.globalAlpha=.7;for(const [x,y] of [[-1.3,0],[1.3,0],[0,-1.3],[0,1.5],[-1,1],[1,1]])g.drawImage(D,x,y);g.globalAlpha=1;g.drawImage(M,0,0);g.globalAlpha=.75;g.drawImage(L,0,0,w*.5,h,0,0,w*.5,h);g.globalAlpha=1;
 g.globalCompositeOperation='destination-in';const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(0,0,0,.6)');l.addColorStop(.4,'rgba(0,0,0,.92)');l.addColorStop(1,'#000');g.fillStyle=l;g.fillRect(0,0,w,h);return TRT[key]=o}
function trVong(c){const key='v'+c;if(TRT[key])return TRT[key];const h=trHinh(1,c);if(!h)return null;const o=mkC(512,512),g=o.getContext('2d');g.drawImage(h,0,0);g.globalCompositeOperation='destination-out';g.beginPath();g.arc(256,256,190,0,7);g.fill();return TRT[key]=o}   // chỉ giữ vòng xích ngoài
function trLong(f,o){const n=Math.max(18,Math.min(54,Math.round(f.R*6.283/35))),lo=f.hp/f.hm,up=1-(1-Math.min(1,f.on))**2.4,H=KH_H*up,rgb=f.c==='#ffd070'?'255,208,112':'255,255,255',ry=f.R*TR_EK,fk=lo<.3?.6+.4*Math.sin(f.t*18):1;
 const man=(s,a)=>{ctx.save();const g=ctx.createLinearGradient(0,f.cy-H,0,f.cy+s*ry);g.addColorStop(0,'rgba('+rgb+',0)');g.addColorStop(1,'rgba('+rgb+','+a+')');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.cx,f.cy,f.R,ry,0,s<0?Math.PI:0,s<0?6.2832:Math.PI);ctx.ellipse(f.cx,f.cy-H,f.R,ry,0,s<0?6.2832:Math.PI,s<0?Math.PI:0,true);ctx.closePath();ctx.fill();ctx.restore()};   // màn sáng mỏng giữa các dây xích
 o.push({y:f.cy-ry-1,f:()=>man(-1,.34*f.on*fk)},{y:f.cy+ry+1,f:()=>man(1,.12*f.on*fk)});
 for(let i=0;i<n;i++){const a=(i+.5)/n*6.283,sn=Math.sin(a),x=f.cx+Math.cos(a)*f.R,y=f.cy+sn*ry,w=f.W.find(w=>Math.abs(Math.atan2(Math.sin(w.a-a),Math.cos(w.a-a)))<.24);if(!inV(x,y,60)&&!inV(x,y-H,60))continue;
  o.push({y,f:()=>{const im=trXich(f.c);if(!im)return;const h=164*up,al=f.on*fk*(w?1:.95-.58*(sn+1)/2),sh=w?Math.sin(f.t*60+i)*2.4:0;ctx.save();ctx.globalAlpha*=Math.min(1,al);ctx.drawImage(im,0,164-h,KH_CW,h,x-KH_CW*KH_S/2+sh,y-h*KH_S+4,KH_CW*KH_S,h*KH_S);
   ctx.fillStyle='rgba('+rgb+',.55)';ctx.beginPath();ctx.ellipse(x,y,11,4.5,0,0,7);ctx.fill();ctx.restore();if(w&&i%2)trFx(1,2,f.c,x,y,170,Math.max(0,1-w.t*2.4))}})}
 if(up>.4)o.push({y:f.cy+ry+2,f:()=>{const im=trVong(f.c);if(!im)return;ctx.save();ctx.translate(f.cx,f.cy-H);ctx.scale(1,TR_EK);ctx.rotate(-f.t*.25);ctx.globalAlpha=(up-.4)/.6*f.on*fk*(.72+.1*Math.sin(f.t*2.4));const S=f.R*2.3;ctx.drawImage(im,-S/2,-S/2,S,S);ctx.restore()}})}
function trItems(){const o=[];
 if(TRP)for(const q of TRP.pts)o.push({y:q.y,f:()=>trFlagD(q,0,0,TRP.p)});
 for(const f of FORMS){if(f.s!==scene||!inV(f.cx,f.cy,f.R+140))continue;for(const q of f.fl)o.push({y:q.y,f:()=>trFlagD(q,f.act,f.sh||(f.act&&f.hp<f.hm*.3?.1:0),f.p)});
  if(f.k==='tu'&&f.on>.05){for(let i=0;i<3;i++){const a=f.rot+Math.PI/2+i*2.094,x=f.cx+Math.cos(a)*f.R*.5,y=f.cy+Math.sin(a)*f.R*.5*TR_EK,u=(f.t*.55+i*.33)%1;o.push({y,f:()=>trFx(0,Math.min(3,Math.floor(u*4)),f.c,x,y,120,Math.sin(u*3.14)*.75*f.on)})}if(f.act&&P.med&&trIn(f,P.x,P.y))for(const s of [-1,1]){const u=(f.t*.8+(s>0?.5:0))%1;o.push({y:P.y-6+s*8,f:()=>trFx(0,Math.min(3,Math.floor(u*4)),f.c,P.x+s*34,P.y+4,150,Math.sin(u*3.14)*.9)})}}
  if(f.k==='khon'&&f.on>.05)trLong(f,o)}
 for(const e of TRX){if(e.t<0)continue;const k=e.t/e.D;if(e.k==='sat')o.push({y:e.y+3,f:()=>trFx(2,k<.18?0:k<.45?1:k<.72?2:3,e.c,e.x,e.y,e.S,k>.8?(1-k)*5:1)});else if(e.k==='vo')o.push({y:e.y+40,f:()=>trFx(3,Math.min(3,Math.floor(k*4)),e.c,e.x,e.y+e.S*.12,e.S,k>.8?(1-k)*5:1)});else if(e.k==='gay')o.push({y:e.y,f:()=>trKy(e.x,e.y,3,Math.min(3,Math.floor(e.t/.18)),112,e.t>1.1?Math.max(0,1-(e.t-1.1)/.5):1,0,e.p)})}
 return o}
{const _v=visObjs;visObjs=function(){const o=_v();return FORMS.length||TRP||TRX.length?o.concat(trItems()):o}}
{const _f=furnItems;furnItems=function(){const o=_f();return FORMS.length||TRP||TRX.length?o.concat(trItems()):o}}
{const _d=drawKP;drawKP=function(){_d();for(const b of TRB){if(b.t<0){trKy(b.x,b.y,0,0,112,1,0,b.p);continue}const k=(b.t/b.D)**1.6,x=b.x+(P.x-b.x)*k,y=b.y+(P.y-60-b.y)*k-Math.sin(k*3.14)*50;ctx.save();ctx.translate(x,y);ctx.rotate(k*9);ctx.translate(-x,-y);trKy(x,y+40*(1-k),0,0,112*(1-k*.7),1-k*.4,0,b.p);ctx.restore()}
 for(const e of TRX)if(e.k==='hut'&&e.t>0){const k=e.t/e.D;ctx.save();ctx.globalCompositeOperation='lighter';for(let j=0;j<7;j++){const u=Math.max(0,k-j*.05),x=e.x0+(e.x-e.x0)*u,y=e.y0+(e.y-e.y0)*u-Math.sin(u*3.14)*34;ctx.globalAlpha=(1-j/7)*.9;ctx.fillStyle=j?'#7fc8ff':'#ffffff';ctx.beginPath();ctx.arc(x,y,6-j*.7,0,7);ctx.fill()}ctx.restore()}
 // độ bền pháp trận
 for(const f of FORMS){if(f.s!==scene||!f.act&&f.hp>=f.hm)continue;const L=Math.max(0,f.hp/f.hm),x=f.cx,y=f.cy-f.R*TR_EK-30;if(!inV(x,y,60))continue;const W=f.R>140?128:108;ctx.save();ctx.globalAlpha=f.act?1:.7;ctx.fillStyle='rgba(8,14,18,.78)';ctx.fillRect(x-W/2-1,y-1,W+2,13);ctx.fillStyle=L<.3?'#ff6a4a':L<.6?'#ffc05a':f.c;ctx.fillRect(x-W/2,y,W*L,11);if(f.sh>0){ctx.fillStyle='rgba(255,255,255,'+f.sh*1.6+')';ctx.fillRect(x-W/2,y,W*L,11)}
  ctx.font='bold 10px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.85)';const s=trFm(Math.max(0,Math.ceil(f.hp)))+' / '+trFm(f.hm);ctx.strokeText(s,x,y+9);ctx.fillStyle='#fff';ctx.fillText(s,x,y+9);ctx.font='bold 13px system-ui';ctx.lineWidth=3.5;const n=TRD[f.k].n+' · '+TR_P[f.p]+' Phẩm';ctx.strokeText(n,x,y-6);ctx.fillStyle='#fff0c8';ctx.fillText(n,x,y-6);ctx.restore()}}}
// ===== khắc trận: giao diện =====
const trEl=document.createElement('div');trEl.id='tranW';trEl.hidden=true;
trEl.innerHTML='<div class="fgbox"><div class="fgt">🚩 Trận Bàn</div><button class="ix" id="trX">✕</button><canvas id="trCv"></canvas><div class="fgsel" id="trSel"></div><div class="fginfo" id="trInfo"></div><div class="fghud" id="trHud" hidden></div><button class="fgact" id="trAct" hidden></button><div class="fgres" id="trRes" hidden></div></div>';
document.body.appendChild(trEl);
const tq=id=>document.getElementById(id),trCv=tq('trCv'),trG=trCv.getContext('2d'),TRW={k:'tu',p:1,ph:'sel'};let trRaf=0,trLast=0,TRCW=0,TRCH=0;
const trMat=m=>Object.keys(m).every(id=>invN(id)>=m[id]);
function trRate(score,k,n,p=1){const req=trReq(k,p),L=ST.soul;let r=score*KD_F[n];if(L<req)r*=(L/req)**2;else r+=Math.min(15,L-req);return Math.max(5,Math.min(95,Math.round(r+trStar()*3-(p-1)*4)))}
function openTran(){if(P.lv<4){toast('Luyện Khí Tầng 4 trở lên mới đủ thần thức khắc trận văn');return}P.prof.tran.on=1;trEl.hidden=false;trSelect();trLast=performance.now();if(!trRaf)trRaf=requestAnimationFrame(trLoop)}
function trClose(){if(TRW.paid)toast('Bỏ dở trận văn, nguyên liệu đã hỏng');trEl.hidden=true;cancelAnimationFrame(trRaf);trRaf=0;TRW.ph='sel';TRW.paid=0}
tq('trX').addEventListener('click',trClose);
function trSelect(){TRW.ph='sel';TRW.paid=0;for(const i of ['trHud','trAct','trRes'])tq(i).hidden=true;tq('trSel').hidden=tq('trInfo').hidden=false;trRender()}
function trRender(){const k=TRW.k,d=TRD[k],n=trN(k),L=ST.soul,dao=P.trDao>0||invN('khac-dao')>0,p=TRW.p,lk=p>trPMax(),M_=trMats(k,p),mpc=trMpC(k,p),rq=trReq(k,p),ok=trMat(M_),cs=trCost(k,p);
 tq('trSel').innerHTML='<div class="fgnm">Chọn trận</div><div class="fggrid">'+TRF.map(x=>'<button class="fgpc'+(x.k===k?' on':'')+'" data-k="'+x.k+'"><img src="'+withVer('assets/tran/i-do-'+x.k+'.png')+'" alt=""><small>'+x.n.replace(' Trận','').replace('Ngũ Hành ','')+'</small><i class="kdb kd'+trN(x.k)+'">'+KD_LV[trN(x.k)][1]+'%</i></button>').join('')+'</div>'+
  '<div class="fgnm">Phẩm trận kỳ</div><div class="trps">'+[1,2,3,4,5,6,7,8,9].map(x=>'<button data-p="'+x+'" class="'+(x===p?'on':'')+(x>trPMax()?' lock':'')+'">'+(x>trPMax()?'🔒':'')+TR_P[x]+'</button>').join('')+'</div><div class="fgsub"><b>'+TR_P[p]+' Phẩm</b> ngang cảnh giới <b>'+TR_RN[p]+'</b>. Uy lực chỉ do trận kỳ, không tính chỉ số của bạn. Tu vi tới cảnh giới nào khắc được phẩm đó.</div><div class="fgsub">⚡ Kích hoạt: '+trFm(cs.mp)+' Linh Khí, '+trFm(cs.on)+' Linh Thạch · duy trì '+trFm(cs.s5)+' Linh Thạch mỗi 5 giây</div>';
 tq('trInfo').innerHTML='<div class="fgnm">'+d.n+' '+TR_P[p]+' Phẩm · '+d.v+' cây</div><div class="fgst">'+d.eff+'.</div><div class="fgst">'+[0,1,2,3].map(q=>'<i style="font-style:normal;color:'+PQ_COL[q]+'">'+GQ_N[q].replace(' Phẩm','')+'</i> '+trLvN(q,p)+'<br><small style="opacity:.8">'+trVal(k,q,p)+'</small>').join('<br>')+'</div>'+(lk?'<div class="fgrow no"><span>🔒 Cần cảnh giới</span><b>'+TR_RN[p]+'</b></div>':'')+'<div class="fgmat">'+Object.keys(M_).map(id=>{const h=invN(id);return '<div class="'+(h>=M_[id]?'ok':'no')+'"><img src="'+withVer(ITEMS[id].icon)+'" alt=""><span>'+ITEMS[id].name+'</span><b>'+h+'/'+M_[id]+'</b></div>'}).join('')+
  '<div class="'+(dao?'ok':'no')+'"><img src="'+withVer('assets/tran/i-dao.png')+'" alt=""><span>Khắc Trận Đao</span><b>'+(P.trDao>0?'còn '+P.trDao+' lần':dao?'mới':'Chưa có')+'</b></div></div>'+
  '<div class="fgrow '+(n>=4?'ok':n?'':'no')+'"><span>📜 Trận Đồ</span><b>'+KD_LV[n][0]+(n?' '+KD_LV[n][1]+'%':'')+' · ×'+String(KD_F[n]).replace('.',',')+' · tối đa '+GQ_N[KD_CAP[n]]+'</b></div>'+
  '<div class="fgrow '+(L>=rq?'ok':'no')+'"><span>🧠 Linh Hồn</span><b>'+L+' / '+rq+(L>=rq?' · +'+Math.min(15,L-rq)+'%':' · ×'+((L/rq)**2).toFixed(2).replace('.',','))+'</b></div>'+
  '<div class="fgrow '+(P.mp>=mpc?'ok':'no')+'"><span>💧 Linh Khí dẫn</span><b>'+mpc+' · đang có '+Math.floor(P.mp)+'</b></div>'+(trStar()?'<div class="fgrow ok"><span>🚩 Trận Pháp Sư</span><b>'+STAR_N[trStar()]+' Tinh · +'+trStar()*3+'%</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành tối đa (điểm 100)</span><b>'+trRate(100,k,n,p)+'%</b></div><button class="fggo'+(!lk&&ok&&dao&&P.mp>=mpc?'':' dis')+'" id="trGo">🚩 Bắt Đầu Khắc Trận</button>';
 tq('trSel').querySelectorAll('.fgpc').forEach(b=>b.onclick=()=>{TRW.k=b.dataset.k;trRender();SFX.play('step')});
 tq('trSel').querySelectorAll('.trps button').forEach(b=>b.onclick=()=>{const x=+b.dataset.p;TRW.p=x;trRender();SFX.play('step')});
 tq('trGo').onclick=()=>{if(lk){toast('Trận kỳ '+TR_P[p]+' Phẩm cần cảnh giới '+TR_RN[p]+' mới khắc được');return}if(!trMat(M_)){toast('Thiếu '+Object.keys(M_).filter(id=>invN(id)<M_[id]).map(id=>ITEMS[id].name).join(', '));return}if(!dao){toast('Chưa có Khắc Trận Đao · Lão Thủ Thư có bán');return}if(P.mp<mpc){toast('Không đủ Linh Khí, hãy tĩnh tọa hồi lại');return}
  if(!(P.trDao>0)){invTake('khac-dao',1);P.trDao=DAO_N}P.trDao--;if(!P.trDao)toast('Khắc Trận Đao đã cùn, lần này là lần cuối');for(const id in M_)invTake(id,M_[id]);if(typeof charPanel!=='undefined')charPanel.refresh();
  const g=6.2832/d.v;Object.assign(TRW,{paid:1,ph:'xoay',n,A:[0,1,2].map(()=>(.3+Math.random()*.4)*g*(Math.random()<.5?-1:1)),T:(k==='sat'?30:24)-(p-1),el:0,sc:[0,0],dr:null,lab:null,fxT:0});tq('trSel').hidden=tq('trInfo').hidden=true;tq('trHud').hidden=false;const a=tq('trAct');a.hidden=false;a.textContent='🔒 Khóa Trận Văn'}}
// vòng ngoài kéo theo vòng trong: chỉnh từ ngoài vào trong là dễ nhất
const TR_CP={tu:[[1,.5,0],[0,1,0],[0,0,1]],khon:[[1,.5,0],[0,1,-.5],[0,0,1]],sat:[[1,.5,-.3],[0,1,-.5],[.2,0,1]]},TR_RR=[[1,.62],[.62,.4],[.4,.2]];
const trGeo=()=>({x:TRCW*.5,y:TRCH*.56,R:TRCH*.355}),trErr=i=>{const g=6.2832/TRD[TRW.k].v;let a=((TRW.A[i]%g)+g)%g;return Math.min(a,g-a)},trTol=()=>.05*phNgo();
const trPt=e=>{const r=trCv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
trCv.addEventListener('pointerdown',e=>{e.preventDefault();const p=trPt(e),G=trGeo(),r=Math.hypot(p[0]-G.x,p[1]-G.y)/G.R;if(TRW.ph==='dan'){trTap();return}if(TRW.ph!=='xoay')return;const i=r>.62?r<1.25?0:-1:r>.4?1:r>.1?2:-1;if(i<0)return;TRW.dr={i,a:Math.atan2(p[1]-G.y,p[0]-G.x)};try{trCv.setPointerCapture(e.pointerId)}catch(_){}});
trCv.addEventListener('pointermove',e=>{const D=TRW.dr;if(!D||TRW.ph!=='xoay')return;const p=trPt(e),G=trGeo(),a=Math.atan2(p[1]-G.y,p[0]-G.x),q=Math.atan2(Math.sin(a-D.a),Math.cos(a-D.a));D.a=a;const M=TR_CP[TRW.k][D.i],was=[0,1,2].map(i=>trErr(i)<trTol());for(let j=0;j<3;j++)TRW.A[j]+=q*M[j];[0,1,2].forEach(i=>{if(!was[i]&&trErr(i)<trTol())SFX.play('step')})});
for(const v of ['pointerup','pointercancel'])trCv.addEventListener(v,()=>{TRW.dr=null});
tq('trAct').addEventListener('pointerdown',e=>{e.preventDefault();if(TRW.ph==='xoay')trLock();else if(TRW.ph==='dan')trTap()});
function trLock(){if(TRW.ph!=='xoay')return;const g=6.2832/TRD[TRW.k].v,tol=trTol(),S=[0,1,2].map(i=>{const e=trErr(i);return e<=tol?20:Math.max(0,20*(1-(e-tol)/(g*.22)))});TRW.sc[0]=Math.round(S.reduce((a,b)=>a+b,0));TRW.ph='wait';TRW.dr=null;SFX.play('hitH');trLab(TRW.sc[0]>=57?'Linh văn khớp hoàn hảo!':TRW.sc[0]>=42?'Linh văn gần khớp':'Linh văn lệch nhiều',TRW.sc[0]>=57?'#9fffb0':TRW.sc[0]>=42?'#ffe2a0':'#ff8a7a',1.4);tq('trAct').hidden=true;
 setTimeout(()=>{if(trEl.hidden||TRW.ph!=='wait')return;const d=TRD[TRW.k];P.mp=Math.max(0,P.mp-trMpC(TRW.k,TRW.p));Object.assign(TRW,{ph:'dan',lap:0,a:-Math.PI/2-1.1,nx:0,hit:[],N:d.v*3,el:0});const b=tq('trAct');b.hidden=false;b.textContent='⚡ Dẫn Khí';SFX.play('voidOpen')},1100)}
const trLab=(s,c,D=.8)=>{TRW.lab={s,c,t:0,D}};
const trNode=i=>-Math.PI/2+i*6.2832/TRD[TRW.k].v;   // i chạy liên tục qua ba vòng
function trTap(){if(TRW.ph!=='dan'||TRW.nx>=TRW.N)return;const e=Math.abs(TRW.a-trNode(TRW.nx)),w=phNgo();if(TRW.a<trNode(TRW.nx)-.62)return;
 const v=e<.14*w?1:e<.32*w?.65:0;TRW.hit.push(v);trLab(v===1?'Hoàn hảo!':v?'Tốt':'Hụt',v===1?'#9fffb0':v?'#ffe2a0':'#ff8a7a',.5);SFX.play(v===1?'absorb':v?'step':'hit');TRW.nx++;TRW.fxT=.25}
function trLoop(now){const dt=Math.min(.05,(now-trLast)/1000);trLast=now;trRaf=requestAnimationFrame(trLoop);if(trEl.hidden)return;const b=trCv.parentElement,w=b.clientWidth,h=b.clientHeight,q=Math.min(2,devicePixelRatio||1);if(trCv.width!==Math.round(w*q)||trCv.height!==Math.round(h*q)){trCv.width=Math.round(w*q);trCv.height=Math.round(h*q)}TRCW=w;TRCH=h;
 const g=trG;g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,w,h);if(TRW.ph==='sel')return;TRW.el+=dt;if(TRW.fxT>0)TRW.fxT-=dt;const d=TRD[TRW.k],G=trGeo(),R=G.R,n=d.v;
 if(TRW.ph==='xoay'&&(TRW.T-=dt)<=0){TRW.T=0;trLock()}
 if(TRW.ph==='dan'){TRW.a+=dt*[2.1,2.7,3.3][Math.min(2,TRW.lap)]*(TRW.k==='sat'?1.08:1)*(1+.05*(TRW.p-1));TRW.lap=Math.min(2,Math.floor((TRW.nx)/n));if(TRW.nx<TRW.N&&TRW.a>trNode(TRW.nx)+.34*phNgo()){TRW.hit.push(0);TRW.nx++;trLab('Hụt','#ff8a7a',.5);SFX.play('hit')}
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
function trSum(){const k=TRW.k,d=TRD[k],sc=TRW.sc[0]+TRW.sc[1],L=ST.soul,rq=trReq(k,TRW.p),qs=sc>=94&&L>=rq?3:sc>=82?2:sc>=55?1:0,M=Math.min(qs,KD_CAP[TRW.n]),dist=qDist(M),rate=trRate(sc,k,TRW.n,TRW.p),R=tq('trRes');TRW.ph='sum';if(sc>=97)P.trPerf=1;tq('trHud').hidden=true;R.hidden=false;
 R.innerHTML='<div class="fgrt">Tổng kết trận văn</div><div class="fgrow"><span>① Xoay trận văn</span><b>'+TRW.sc[0]+' / 60</b></div><div class="fgrow"><span>② Dẫn linh khí</span><b>'+TRW.sc[1]+' / 40</b></div><div class="fgrow"><span>Điểm khắc trận</span><b>'+sc+' · tới <i style="color:'+PQ_COL[qs]+'">'+GQ_N[qs]+'</i></b></div>'+
  '<div class="fgrow"><span>Trận Đồ '+KD_LV[TRW.n][1]+'% · Linh Hồn '+L+'/'+rq+'</span><b>×'+String(KD_F[TRW.n]).replace('.',',')+'</b></div><div class="fgrow"><span>Khả năng phẩm khi thành</span><b>'+dist.map((v,i)=>v>0?'<i style="color:'+PQ_COL[i]+'">'+GQ_N[i].replace(' Phẩm','')+' '+pctS(v)+'</i>':'').filter(Boolean).join(' · ')+'</b></div>'+(M<qs?'<div class="fgrow no"><span>Trận Đồ '+KD_LV[TRW.n][1]+'% chỉ cho tới</span><b>'+GQ_N[M]+'</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành</span><b>'+rate+'%</b></div><button class="fggo" id="trDo">🔔 Kết Trận</button>';
 tq('trDo').onclick=()=>{tq('trDo').disabled=true;TRW.paid=0;SFX.play('ascend');setTimeout(()=>trFinish(Math.random()*100<rate,rate,dist),700)}}
function trFinish(ok,rate,dist){const k=TRW.k,d=TRD[k],R=tq('trRes');TRW.paid=0;TRW.ph='done';let h;if(ok){let r=Math.random(),a=0,q=0;for(let i=0;i<4;i++){a+=dist[i];if(r<a){q=i;break}}const id=trId(k,q,TRW.p);invPut(id,1);profExp('tran',12*TRW.p+[0,3,8,18][q]);P.trPb=Math.max(P.trPb||0,TRW.p);P.trOk=(P.trOk||0)+1;P.trKinds[k]=1;P.trBest=Math.max(P.trBest==null?-1:P.trBest,q);SFX.play('perfect');h='<div class="fgwin"><img src="'+(ITEMS[id].icon.startsWith('data:')?ITEMS[id].icon:withVer(ITEMS[id].icon))+'" alt=""><div><b style="color:'+PQ_COL[q]+'">✦ Trận kỳ thành ✦</b><span>'+ITEMS[id].name+' · '+d.v+' cây</span><small class="fgsub">Ngang '+trLvN(q,TRW.p)+' · '+trVal(k,q,TRW.p)+'</small></div></div>'}
 else{profExp('tran',4);SFX.play('shatter');h='<div class="fgwin bad"><div><b>Trận văn nứt vỡ, khắc trận thất bại</b><span>Tỉ lệ '+rate+'%</span></div></div>'}
 charPanel.refresh();R.innerHTML='<div class="fgrt">'+(ok?'Thành công':'Thất bại')+'</div>'+h+'<div class="fgbtns"><button class="fggo" id="trAg">🚩 Khắc tiếp</button><button class="fggo ghost" id="trEn">Đóng</button></div>';tq('trAg').onclick=trSelect;tq('trEn').onclick=trClose}
// ===== sách tấn thăng, từ điển =====
function ltsReq(t){const s=P.prof.tran,ex=t>=2?[['Kinh nghiệm Trận Pháp Sư đầy thanh',s.star===t-1?s.exp:0,PROF_EXP[t-1],1]]:[],best=P.trBest==null?-1:P.trBest,ok=P.trOk||0,hm=TRF.filter(d=>trN(d.k)>=4).length,kinds=Object.keys(P.trKinds||{}).length;
 switch(t){case 1:return [['Linh Hồn đạt 26',ST.soul,26,1],['Khắc thành 1 bộ trận kỳ',ok,1,1],['Sở hữu Khắc Trận Đao',P.trDao>0||invN('khac-dao')?1:0,1,0],['Sở hữu 1 Trận Đồ từ Bán Đồ (50%)',TRF.some(d=>trN(d.k)>=2)?1:0,1,0]];
  case 2:return ex.concat([['Linh Hồn đạt 34',ST.soul,34,1],['Khắc thành 8 bộ trận kỳ',ok,8,1],['Khắc được trận kỳ Thượng Phẩm',best>=2?1:0,1,1],['Sở hữu 1 Trận Đồ Hoàn Mỹ',hm,1,0],['Đặt Tụ Linh Trận ở Gia Viên',P.trh?1:0,1,0]]);
  case 3:return ex.concat([['Linh Hồn đạt 54',ST.soul,54,1],['Khắc thành 25 bộ trận kỳ',ok,25,1],['Khắc được trận kỳ Cực Phẩm',best>=3?1:0,1,1],['Sở hữu 3 Trận Đồ Hoàn Mỹ',hm,3,0],['Khắc thành cả 3 loại trận',kinds,3,0],['Một lần khắc đạt từ 97 điểm',P.trPerf?1:0,1,0]]);
  default:return ex.concat([['Khắc được trận kỳ '+TR_P[Math.min(9,Math.ceil(t/3))]+' Phẩm (sắp mở)',(P.trPb||0)>=Math.min(9,Math.ceil(t/3))?1:0,1,1],['Linh Hồn cảnh giới cao hơn (sắp mở)',0,1,1]])}}
const LTS_PERK={1:'Được công nhận là Trận Pháp Sư, đeo danh hiệu và huy hiệu Nhất Tinh. Mỗi sao cộng 3% tỉ lệ khắc trận.',2:'Nhị Tinh: tỉ lệ khắc trận +6%.',3:'Tam Tinh: tỉ lệ khắc trận +9%, đỉnh cao Sơ Giai.',4:'Trung Giai: giữ được 2 trận cùng lúc. Tỉ lệ khắc trận +12%.',7:'Cao Giai: phất tay một cái, cả bộ trận kỳ tự bay ra cắm thành trận. Tỉ lệ khắc trận +21%.'};
PROFB.tran={n:'Trận Pháp Sư',req:t=>ltsReq(t),perk:t=>LTS_PERK[t]||'Tỉ lệ khắc trận +'+3*t+'%.'};
const tranGrid=()=>'<div class="bksec">Nhất Phẩm · Hoàng Giai</div>'+TRF.map(d=>{const n=trN(d.k);return '<button class="bkc '+(n>=4?'full':n?'part':'dark')+(BK.sel===d.k?' sel':'')+'" data-id="'+d.k+'"><img src="'+withVer('assets/tran/i-do-'+d.k+'.png')+'" alt=""><b>'+(n?d.n:'???')+'</b>'+(n?'<small>'+KD_LV[n][1]+'%</small>':'')+'</button>'}).join('');
function tranPage(k){if(!k)return '<div class="bkhint">Chọn một Trận Đồ bên trái để xem.</div>';const d=TRD[k],n=trN(k),ic=withVer('assets/tran/i-do-'+k+'.png'),src=d.shop?'Lão Thủ Thư bán Tàn Trận Đồ.':'Tàn Trận Đồ này rơi từ yêu thú Trúc Cơ và Mặc Lân Mãng.';
 if(!n)return '<div class="bkhd"><img class="dark" src="'+ic+'" alt=""><div><b>???</b><small>Trận pháp Nhất Phẩm</small></div></div><div class="bkp">Chưa có mảnh Tàn Trận Đồ nào của trận này.</div><div class="bkp"><i>Gợi ý:</i> '+src+'</div>';const cap=KD_CAP[n];
 return '<div class="bkhd"><img src="'+ic+'" alt=""><div><b>'+d.n+'</b><small>'+KD_LV[n][0]+' '+KD_LV[n][1]+'% · '+d.v+' cây trận kỳ</small><small>Phẩm cao nhất: <em>'+GQ_N[cap]+'</em> · Linh Hồn cần '+d.req+' · Linh Khí '+d.mp+'</small></div></div><div class="bkp"><i>Công dụng:</i> '+d.eff+'.</div><ol class="bkl">'+[0,1,2,3].map(q=>'<li'+(q>cap?' class="lock"':'')+'><span style="color:'+['#7a6a4a','#3a6a5a','#7a3ab0','#b07a10'][q]+'">'+GQ_N[q]+'</span><i>'+trLvN(q,1)+' · '+trVal(k,q,1)+(q>cap?' · 🔒':'')+'</i></li>').join('')+'</ol><div class="bkp">Số trên của trận kỳ Nhất Phẩm. Phẩm là cảnh giới của trận: '+[1,2,3,4,5,6,7,8,9].map(p=>TR_P[p]+' '+TR_RN[p]).join(' · ')+'.</div><div class="bkp">Nguyên liệu: '+Object.keys(d.mat).map(id=>d.mat[id]+' '+ITEMS[id].name).join(' · ')+'.</div>'+(n<4?'<div class="bkp">Còn '+(4-n)+' mảnh nữa để thành Hoàn Mỹ. '+src+'</div>':'<div class="bkp ok">✦ Trận Đồ Hoàn Mỹ · có thể khắc ra Cực Phẩm</div>')}
function trAdm(q){for(const id of ['tran-ban','lts-book','td-tran'])if(!invN(id))invAdd(id,1);invAdd('khac-dao',2);invAdd('tran-thach',30);for(const id of ['quang-dong','quang-sat','linh-khoang','yeu-dan-1'])invAdd(id,30);for(const d of TRF){invAdd('tdt-'+d.k,4);for(let p=1;p<=9;p++)invAdd(trId(d.k,q===undefined?2:q,p),1)}invAdd('huyet-tinh',10);invAdd('yeu-dan-2',5);charPanel.refresh();return 'Đã thêm Trận Bàn, nguyên liệu, Tàn Trận Đồ và trận kỳ Thượng Phẩm đủ Nhất → Cửu'}
