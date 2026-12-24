// Luyện Phù Sư: Phù Án (bàn vẽ phù) mua ở Lão Thủ Thư, đặt ở Gia Viên. Luyện Khí Tầng 4 trở lên.
// Luyện phù 3 bước: ① Cắt giấy (kéo dao theo 4 đường chấm, 20 điểm) · ② Vẽ phù (vẽ chữ Hán thật theo đúng thứ tự nét, 50 điểm)
// · ③ Truyền linh khí (rót đúng lượng Linh Khí thật của người chơi, 30 điểm: thiếu thì phù không linh, quá tay thì phù bốc cháy).
// Phù Đồ ghép từ Tàn Phù Đồ (mỗi mảnh 25%) như Khí Đồ: hệ số ×0,3 → ×1, phẩm trần Hạ → Cực. Cực Phẩm cần "Vẽ thuộc lòng".
// Tỉ lệ thành = Điểm × hệ số Phù Đồ × Linh Hồn (như Lò Rèn) + 3% mỗi sao Luyện Phù Sư (+3% Kim Long Bút); kẹp 5–95%.
// Mỗi lá: 1 Giấy Phù + 1 Chu Sa + 1 lần bút; Linh Khí rót vào bị tiêu hao thật (Hoàng/Hoàn Mỹ Linh Căn nhiều Linh Khí nên lợi thế).
// Phẩm của phù là tu vi của người vẽ: tu sĩ tu vi nào vẽ ra phù tu vi đó. Nhất Phẩm = Luyện Khí … Cửu Phẩm = Độ Kiếp, mỗi phẩm chia Sơ / Trung / Hậu Kỳ / Đỉnh Phong.
// Uy lực nằm sẵn trong lá phù (tu vi người vẽ × chất lượng Hạ → Cực), không dính tới chỉ số người dùng. Người dùng chỉ tốn chút Linh Khí châm ngòi, nên kẻ yếu vẫn thúc được phù của kẻ mạnh.
// Giấy phải chịu nổi lực lượng của người vẽ: Phổ Thông tới Trúc Cơ Sơ Kỳ, Cao Cấp tới Kim Đan Sơ Kỳ, Thượng Hạng tới Nguyên Anh Sơ Kỳ, Cực Phẩm tới hết Hóa Thần.
const PF_P=['','Nhất','Nhị','Tam','Tứ','Ngũ','Lục','Thất','Bát','Cửu'],PF_RN=['','Luyện Khí','Trúc Cơ','Kim Đan','Nguyên Anh','Hóa Thần','Luyện Hư','Hợp Thể','Đại Thừa','Độ Kiếp'];
const PF_UP=10,PF_A=[[80,160,320,680],[4000,5400,7200,9600]],PF_H=[[600,1200,2400,5200],[30000,40000,54000,72000]];   // công và máu của người vẽ theo Sơ / Trung / Hậu Kỳ / Đỉnh Phong; hàng đầu Luyện Khí, hàng sau Trúc Cơ, mỗi đại cảnh giới kế gấp PF_UP lần (từ Kim Đan là số tạm)
const pfSc=(T,p,s)=>p<2?T[0][s]:T[1][s]*PF_UP**(p-2),pfRn=(p,s)=>PF_RN[p]+' '+PHASES[s];
const trNum=v=>String(Math.round(v*10)/10).replace('.',','),trFm=n=>n>=1e9?trNum(n/1e9)+' tỷ':n>=1e6?trNum(n/1e6)+' triệu':String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
const phMaker=(L=P.lv)=>{L=Math.max(1,L||1);return L<=12?{p:1,s:phaseIdx(L)}:{p:Math.min(9,2+((L-13)>>2)),s:(L-13)&3}};   // tu vi của người vẽ
// giấy: p, s = lực lượng cao nhất chịu được; m = rót dư bao nhiêu lần vùng xanh thì cháy
const PH_PAPER=[{id:'phu-giay',n:'Phổ Thông',p:2,s:0,m:2.6},{id:'phu-giay-2',n:'Cao Cấp',p:3,s:0,m:3.2},{id:'phu-giay-3',n:'Thượng Hạng',p:4,s:0,m:3.9},{id:'phu-giay-4',n:'Cực Phẩm',p:5,s:3,m:4.8}];
const phFits=(g,k)=>k.p<g.p||k.p===g.p&&k.s<=g.s,phCap=g=>g.s===3?'hết '+PF_RN[g.p]+' Kỳ':pfRn(g.p,g.s),phPp=p=>Math.min(4,p);   // phPp: phù phẩm p vẽ trên loại giấy nào
// kh: Linh Khí kích hoạt lúc dùng · ch: giây niệm chú khi Linh Hồn 26 (chỉ phù quăng vào yêu thú)
const PHU_DEF=[
 {k:'dinh',n:'Định Thân Phù',c:'定',req:26,mp:120,shop:1,kh:20,ch:1.8,eff:'Quăng trúng thì lá phù dán lên trán, yêu thú đứng cứng. Quăng theo hướng thì dính con đầu tiên chạm phải',note:'Yêu thú tu vi cao hơn lá phù sẽ giãy ra sớm, hơn hẳn một đại cảnh giới thì chỉ khựng lại một nhịp'},
 {k:'hoa',n:'Hỏa Phù',c:'火',req:26,mp:100,shop:1,kh:24,ch:2.2,eff:'Quăng tới đâu nổ thành biển lửa tới đó, gây sát thương vùng và thiêu đốt'},
 {k:'tt',n:'Tốc Hành Phù',c:'疾',req:28,mp:120,shop:1,kh:16,eff:'Tự bay lên trán rồi tan thành gió, tăng Tốc Độ'},
 {k:'don',n:'Truyền Tống Phù',c:'送',req:30,mp:200,shop:1,kh:24,eff:'Hóa thành kim quang, lập tức trở về Gia Viên'},
 {k:'loi',n:'Lôi Phù',c:'雷',req:32,mp:260,shop:0,kh:36,ch:2.8,eff:'Triệu lôi đình giáng xuống tối đa 3 yêu thú gần chỗ quăng, gây sát thương và tê liệt'},
 {k:'ao',n:'Ảo Ảnh Phù',c:'幻',req:30,mp:220,shop:1,kh:24,eff:'Bản thân tàng hình, để lại ảo ảnh đứng đấm đá đánh lừa yêu thú',note:'Yêu thú hơn lá phù một đại cảnh giới sẽ nhanh chóng nhìn thấu'},
 {k:'dt',n:'Độn Thổ Phù',c:'遁',req:34,mp:280,shop:0,kh:26,eff:'Chui xuống đất chạy cực nhanh, đòn thường không trúng; chỉ bị ngắt khi choáng hoặc tự dừng'},
 {k:'ho',n:'Kim Cang Phù',c:'護',req:34,mp:300,shop:0,kh:32,eff:'Khiên vàng bao quanh thân, chịu đòn thay cho tới khi vỡ hoặc hết giờ'},
 {k:'khi',n:'Hộ Khí Phù',c:'令',req:30,mp:220,shop:1,kh:0,gift:[1,1,2,3],eff:'Dán lên trang bị khi cường hóa từ 7 sao: thất bại không bị trừ sao'}];   // gift: không có phẩm, vẽ càng đẹp càng được nhiều lá
const PHD={};for(const d of PHU_DEF)PHD[d.k]=d;
// ===== uy lực từng lá: k loại, q chất lượng 0..3, p phẩm 1..9, s kỳ 0..3 =====
const PF_M={hoa:[1.2,1.5,1.8,2.3],loi:[1.5,1.8,2.2,3]},PF_K=[.4,.55,.75,1],phPow=(k,q,p,s)=>{const u=p-1;switch(k){
 case 'hoa':case 'loi':{const A=pfSc(PF_A,p,s);return {A,m:PF_M[k][q],v:Math.round(A*PF_M[k][q])}}
 case 'dinh':return {T:[3,3.8,4.6,6][q]};
 case 'tt':return {v:[25,30,38,50][q]+s*2+u*10,T:15+u*3};
 case 'dt':return {v:[70,80,95,120][q]+s*3+u*10,T:10+u*2};
 case 'ao':return {T:[5,6,7,9][q]+s*.5+u*2};
 case 'ho':return {v:Math.round(pfSc(PF_H,p,s)*PF_K[q]),T:20+u*4}}return {}};
const phVal=(k,q,p,s,sh)=>{const w=phPow(k,q,p,s),T=sh?'':' · '+w.T+' giây';return k==='dinh'?'Định '+trNum(w.T)+' giây':k==='hoa'?trFm(w.v)+' sát thương':k==='loi'?trFm(w.v)+' sát thương · 3 mục tiêu':k==='tt'||k==='dt'?'+'+w.v+' Tốc Độ'+T:k==='ao'?trNum(w.T)+' giây':k==='ho'?'Khiên '+trFm(w.v)+T:k==='khi'?'Được '+PHD.khi.gift[q]+' lá':'Về Gia Viên'};
// Linh Khí rót vào phù, rút dần trong lúc thi phù: lá càng mạnh tốn càng nhiều, nhưng không bao giờ quá 1/5 Linh Khí tối đa của người dùng
const phCost=(k,p=1,s=0)=>Math.max(1,Math.min(Math.round(PHD[k].kh*[1,1.4,2,3][s]*(1+.5*(p-1))),Math.floor((ST.mp||0)/5)));
// thời gian niệm chú: Linh Hồn càng mạnh niệm càng nhanh
const phChant=k=>Math.max(1.2,Math.min(4,PHD[k].ch*Math.pow(26/Math.max(4,ST.soul||5),.4)));
const PH_BUT=[null,{n:'Trúc Bút',uses:10,tol:1,rate:0,price:60},{n:'Ngọc Bút',uses:25,tol:1.15,rate:0,price:400},{n:'Kim Long Bút',uses:60,tol:1.3,rate:3,price:2400}];
const PH_IMG={an:loadImg('phu/phu-an.png'),sheet:loadImg('phu/paper-sheet.webp'),strip:loadImg('phu/paper-strip.webp'),brush:loadImg('phu/tool-brush.png'),knife:loadImg('phu/tool-knife.png'),ink:loadImg('phu/tool-ink.png'),fx:loadImg('phu/fx.webp')};
// ảnh giấy theo loại 1..4, loại 2 trở lên chỉ tải khi dùng tới; đang tải thì trả null
const PH_ST={1:PH_IMG.strip},PH_SH={1:PH_IMG.sheet},PH_FALL=loadImg('phu/i-phu.png');
const phLazy=(T,f,i)=>{let I=T[i];if(!I){I=T[i]=loadImg('phu/'+f+'-'+i+'.webp');I.addEventListener('load',()=>{if(typeof charPanel!=='undefined')charPanel.refresh()})}return I.complete&&I.naturalWidth?I:null};
const phStrip=i=>phLazy(PH_ST,'paper-strip',i),phSheet=i=>phLazy(PH_SH,'paper-sheet',i)||PH_IMG.sheet;
const PH_INK=[0,['#c0141a','150,40,30','200,40,30','176,16,20'],['#c0141a','150,40,30','200,40,30','176,16,20'],['#ffd65a','255,214,120','255,236,170','255,220,110'],['#ffe07a','255,220,130','255,240,180','255,226,120']];   // mực theo màu giấy: [mực chính, mẫu chữ, nét đang viết, nét tay]: giấy tím, giấy đỏ dùng kim mặc
INV_CATS.splice(2,0,['phu','Phù Lục']);
// ===== vật phẩm =====
ITEMS['phu-an']={id:'phu-an',name:'Phù Án',cat:'trang',type:'Phù Án',grp:'Phù Án',grade:'Nhất Phẩm',icon:'assets/phu/i-phuan.png',sprite:'assets/phu/phu-an.png',phuan:1,price:500,sell:150,
 main:['Luyện','Phù Lục'],sub:[['Đặt ở','Gia Viên'],['Yêu cầu','Luyện Khí Tầng 4']],sec2:'✦ Thông tin',use:1,useTxt:'📦 Lấy Ra',
 desc:'Án thư gỗ thấp của phù sư: xấp giấy vàng chặn ngọc, nghiên chu sa, giá bút lông, lư hương và chuông đồng. Ở Gia Viên bấm "Lấy Ra" để đặt, lại gần bấm 🧧 Luyện Phù.'};
[[6,2,'Thương Nhân','Giấy vàng thủ công dày dặn, thớ giấy còn vương sợi tre.'],[45,13,'Thương Nhân','Giấy ngọc trúc trắng ngà ép chung sợi bạc, sờ vào mát lạnh.'],[300,90,'Thương Nhân, Rương Bích Ngọc','Giấy tử tinh nhuộm nhựa linh mộc trăm năm, vụn vàng lấm tấm như sao đêm.'],[0,360,'Rương Hắc Long','Lụa xích kim dệt chìm vân mây, để trong tối tự tỏa hào quang.']].forEach(([price,sell,src,desc],i)=>{const g=PH_PAPER[i];
 ITEMS[g.id]={id:g.id,name:'Giấy Phù '+g.n,cat:'phu',type:'Phù Lục · Nguyên liệu',grade:g.n,icon:'assets/phu/i-giay'+(i?'-'+(i+1):'')+'.png',price,sell,gy:i+1,main:['Chịu được tới',i===3?'Hóa Thần Kỳ':phCap(g)],sub:[['Dùng cho','Luyện Khí Sơ Kỳ → '+(i===3?'Hóa Thần Kỳ':phCap(g))],['Mỗi lá phù','1 tờ'],['Rót quá tay',i?'Khó cháy hơn':'Dễ cháy'],['Nguồn',src]],sec2:'✦ Thông tin',desc:desc+' Tu vi người vẽ vượt mức trên thì giấy không chịu nổi.'}});
ITEMS['phu-chusa']={id:'phu-chusa',name:'Chu Sa',cat:'phu',type:'Phù Lục · Nguyên liệu',grade:'Nhất Phẩm',icon:'assets/phu/i-chusa.png',price:10,sell:3,main:['Dùng để','Mài mực vẽ phù'],sub:[['Mỗi lá phù','1 phần']],sec2:'✦ Thông tin',desc:'Bột chu sa đỏ thắm đựng trong hũ sứ, mài cùng nước suối thành mực vẽ phù văn.'};
for(let t=1;t<=3;t++){const b=PH_BUT[t];ITEMS['phu-but-'+t]={id:'phu-but-'+t,name:b.n,cat:'phu',type:'Phù Lục · Bút lông',grade:['','Nhất','Nhị','Tam'][t]+' Phẩm',icon:'assets/phu/i-but'+t+'.png',price:b.price,sell:Math.round(b.price*.3),
 main:['Độ bền',b.uses+' lá phù'],sub:[['Dung sai nét',b.tol>1?'+'+Math.round((b.tol-1)*100)+'%':'Thường']].concat(b.rate?[['Tỉ lệ thành','+'+b.rate+'%']]:[]),sec2:'✦ Thông tin',
 desc:['','Bút trúc đầu lông sói, rẻ mà dễ hỏng.','Cán ngọc bích ôn nhuận, nét bút mượt, phù văn ít lệch.','Cán vàng khắc rồng, lông bút ngậm linh khí, nét nào cũng tự tìm về đúng chỗ.'][t]+' Khi vẽ phù tự lấy bút tốt nhất trong nhẫn.'}}
// Phù Đồ: P.pdk[k] = số mảnh đã ghép (0..4)
P.pdk={};const pdN=k=>P.pdk[k]||0;
for(const d of PHU_DEF){ITEMS['pdt-'+d.k]={id:'pdt-'+d.k,name:'Tàn Phù Đồ · '+d.n,cat:'phuong',type:'Phù Đồ · Tàn Đồ (25%)',grade:d.shop?'Nhất Phẩm':'Nhị Phẩm',icon:'assets/phu/i-tando.png',pdt:d.k,
 price:d.shop?50:0,sell:d.shop?15:90,main:['Ghép vào','Phù Đồ '+d.n],sub:[['Mỗi mảnh','+25% Phù Đồ'],['Linh Hồn cần',d.req],['Linh Khí rót',d.mp],['Nguồn',d.shop?'Lão Thủ Thư':'Yêu thú Trúc Cơ, Mặc Lân Mãng']],sec2:'✦ Thông tin',
 desc:'Mảnh phù đồ cổ chép cách vẽ '+d.n+' (chữ '+d.c+'). Ghép đủ 4 mảnh thành Phù Đồ Hoàn Mỹ: 50% tới Trung Phẩm, 75% tới Thượng Phẩm, Hoàn Mỹ mới có thể ra Cực Phẩm.',use:1,useTxt:'📜 Ghép Tàn Phù Đồ'}}
function pdLearn(id){const k=ITEMS[id].pdt,n=pdN(k),d=PHD[k];if(n>=4){toast('Phù Đồ '+d.n+' đã Hoàn Mỹ');return false}
 P.pdk[k]=n+1;SFX.play(n+1>=4?'perfect':'absorb');toast('📜 Phù Đồ '+d.n+': '+KD_LV[n+1][0]+' '+KD_LV[n+1][1]+'%'+(n+1>=4?' ✦':''));return true}
// mỗi lá phù là một vật phẩm riêng theo loại, chất lượng, phẩm, kỳ; chữ và biểu tượng chỉ dựng khi cần xem
const phuId=(k,q,p=1,s=0)=>'phu-'+k+'-'+q+'-'+p+(s+1);
const PHI={cat:'phu',type:'Phù Lục · Dùng một lần',use:1,useTxt:'🧧 Dùng Phù',sec2:'✦ Thông tin',
 get name(){const {k,q,p}=this.phu;return PHD[k].n+' '+PF_P[p]+' Phẩm · '+GQ_N[q].replace(' Phẩm','')},
 get grade(){return PF_P[this.phu.p]+' Phẩm'},
 get main(){return ['Lực lượng ngang',pfRn(this.phu.p,this.phu.s)]},
 get sub(){const {k,q,p,s}=this.phu,d=PHD[k];return [['Chất lượng',GQ_N[q]],['Hiệu quả',phVal(k,q,p,s,1)],['Thi phù',phCost(k,p,s)+' Linh Khí']].concat([['Niệm phù',d.ch?trNum(phChant(k))+' giây, rồi cầm trong tay':'Không cần']],/^(tt|dt|ho)$/.test(k)?[['Kéo dài',phPow(k,q,p,s).T+' giây']]:[])},
 get desc(){return PHD[this.phu.k].eff+'. Uy lực theo tu vi người vẽ, không theo người dùng.'},
 get sell(){const {k,q,p,s}=this.phu;return Math.round(([20,45,110,300][q]+PHD[k].mp/4)*[.7,.85,1,1.3][s]*[0,1,4,12,40,120,400,1200,4000,12000][p])},
 get price(){return Math.round(this.sell*.9)*10},
 get icon(){const {k,q,p,s}=this.phu,c=phIcon(k,q,p,s);if(!c)return 'assets/phu/i-phu.png';if(!c._u)try{c._u=c.toDataURL('image/png')}catch(_){c._u='assets/phu/i-phu.png'}return c._u},
 get _img(){const {k,q,p,s}=this.phu;return phIcon(k,q,p,s)||PH_FALL},set _img(v){}};
for(const d of PHU_DEF)if(!d.gift)for(let p=1;p<=9;p++)for(let s=0;s<4;s++)for(let q=0;q<4;q++){const id=phuId(d.k,q,p,s);ITEMS[id]=Object.assign(Object.create(PHI),{id,phu:{k:d.k,q,p,s}})}
// bản lưu trước v9.85: phù chưa có phẩm, coi như chính tay người chơi vẽ ở tu vi hiện tại
const phMig=(id,L)=>{const m=typeof id==='string'&&/^phu-(dinh|hoa|tt|don|loi|ao|dt|ho)-([0-3])$/.exec(id);return m?phuId(m[1],+m[2],1,phaseIdx(L||1)):id};
ITEMS['td-phu']={id:'td-phu',name:'Từ Điển Phù Đồ',cat:'phuong',type:'Bảo vật · Từ điển',grade:'Nhất Phẩm',icon:'assets/recipe/tudien-phu.png',main:['Phù Đồ đã biết','—'],sub:[],sec2:'✦ Thông tin',desc:'Cuốn từ điển bìa da khắc Bát Quái, kẹp đầy lá phù vàng, ghi chép phù đồ của mọi loại phù lục. Phù Đồ đã ghép hiện rõ cách vẽ và công dụng từng phẩm; chưa có mảnh nào chỉ là một bóng đen.',use:1,useTxt:'📖 Mở Từ Điển',tdphu:1,nosell:1};
const PH_SURL={};function phStripUrl(k){if(PH_SURL[k])return PH_SURL[k];const c=document.createElement('canvas');c.width=120;c.height=Math.round(120/PH_AR);drawTalisman(c.getContext('2d'),k,0,0,120,null);try{return PH_SURL[k]=c.toDataURL('image/png')}catch(_){return ''}}
const PHU_BUY=[ITEMS['phu-an'],ITEMS['lps-book'],ITEMS['phu-but-1'],ITEMS['phu-but-2'],ITEMS['phu-but-3']].concat(PHU_DEF.filter(d=>d.shop).map(d=>ITEMS['pdt-'+d.k]),ITEMS[phuId('ho',0,2,0)]);   // lá Kim Cang Nhị Phẩm: tiền bối Trúc Cơ để lại, bán cho hậu bối giữ mạng
const PHU_MATS=[ITEMS['phu-giay'],ITEMS['phu-giay-2'],ITEMS['phu-giay-3'],ITEMS['phu-chusa']];
// boss rơi Tàn Phù Đồ Lôi / Kim Cang / Độn Thổ 50%
{const _sd=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){_sd(x,y,L,boss,wolf);if(boss&&B&&B.boss&&Math.random()<.5){const a=Math.random()*6.28;DROPS.push({id:'pdt-'+['loi','ho','dt'][(Math.random()*3)|0],n:1,x,y:y+4,vx:Math.cos(a)*80,vy:Math.sin(a)*40,z:0,vz:300,t:0})}}}
// ===== chữ Hán: vẽ từ dữ liệu nét =====
const HZP={};const hzPaths=c=>HZP[c]||(HZP[c]=HZ[c].s.map(s=>new Path2D(s)));
function hzFill(g,c,x,y,S,col,from=0,to=99){   // vẽ chữ c trong ô vuông (x,y) cạnh S
 const P2=hzPaths(c);g.save();g.translate(x,y);g.scale(S/1024,S/1024);g.translate(0,900);g.scale(1,-1);g.fillStyle=col;
 for(let i=from;i<Math.min(to,P2.length);i++)g.fill(P2[i]);g.restore()}
const hzMed=(c,i)=>HZ[c].m[i].map(([x,y])=>[x/1024,(900-y)/1024]);   // đường giữa nét, toạ độ ô 0..1 (y xuống)
// bố cục lá phù (theo chiều rộng w của lá): 敕令 trên, chữ chính giữa, 急急如律令 dưới
const PH_AR=355/900,PH_TOP=['敕','令'],PH_BOT=['急','急','如','律','令'];
function phLayout(w){const h=w/PH_AR;return {h,top:PH_TOP.map((c,i)=>({c,x:w*.32,y:h*.035+i*w*.37,s:w*.36})),main:{x:w*.07,y:h*.315,s:w*.86},bot:PH_BOT.map((c,i)=>({c,x:w*.42,y:h*.675+i*w*.148,s:w*.16}))}}
function inkDraw(g,strokes,x,y,S,col){   // nét mực người vẽ (toạ độ 0..1 trong ô chữ chính)
 g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=col;
 for(const st of strokes){const p=st.p;if(p.length<2){if(p.length){g.fillStyle=col;g.beginPath();g.arc(x+p[0][0]*S,y+p[0][1]*S,p[0][2]*S*.5,0,7);g.fill()}continue}
  for(let i=1;i<p.length;i++){g.lineWidth=Math.max(1,(p[i][2]+p[i-1][2])*.5*S);g.beginPath();g.moveTo(x+p[i-1][0]*S,y+p[i-1][1]*S);g.lineTo(x+p[i][0]*S,y+p[i][1]*S);g.stroke()}}
 g.restore()}
// vẽ một lá phù hoàn chỉnh; ink = nét người vẽ, null = vẽ chữ chuẩn
function drawTalisman(g,k,x,y,w,ink,o={}){const L=phLayout(w),d=PHD[k],pp=o.pp||1,red=o.red||PH_INK[pp][0],st=phStrip(pp)||PH_IMG.strip;
 if(st.complete&&st.naturalWidth)g.drawImage(st,x,y,w,L.h);else{g.fillStyle='#e8c060';g.fillRect(x,y,w,L.h)}
 g.save();g.strokeStyle=red;g.globalAlpha=.85;g.lineWidth=Math.max(1,w*.018);g.strokeRect(x+w*.06,y+w*.06,w*.88,L.h-w*.12);g.lineWidth=Math.max(.6,w*.008);g.strokeRect(x+w*.1,y+w*.1,w*.8,L.h-w*.2);g.restore();
 for(const t of L.top)hzFill(g,t.c,x+t.x,y+t.y,t.s,red);
 if(ink===null)hzFill(g,d.c,x+L.main.x,y+L.main.y,L.main.s,red);else if(ink)inkDraw(g,ink,x+L.main.x,y+L.main.y,L.main.s,red);
 for(const t of L.bot)hzFill(g,t.c,x+t.x,y+t.y,t.s,red);
 if(o.seal!==false){const s=w*.2,sx=x+w*.18,sy=y+L.h*.86;g.save();g.fillStyle=red;g.globalAlpha=.9;g.fillRect(sx,sy,s,s);g.fillStyle=pp===3?'#5a3488':pp===4?'#9a1a20':'#f4d68a';g.fillRect(sx+s*.18,sy+s*.18,s*.64,s*.64);g.fillStyle=red;g.fillRect(sx+s*.3,sy+s*.3,s*.4,s*.4);g.restore()}
 return L.h}
// biểu tượng phù và lá phù dán trên quái (vẽ khi giấy đã tải)
const PH_STK={};
for(const k of ['tt','ho','ao','dt'])ITEMS['dan-phu-'+k]={id:'dan-phu-'+k,name:PHD[k].n,_img:loadImg('phu/i-phu.png'),nosel:1};
const PH_IC={};
function phIcon(k,q=0,p=1,s=-1){const key=k+q+p+s;if(PH_IC[key])return PH_IC[key];const pp=phPp(p);if(!phStrip(pp))return null;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),w=46,h=w/PH_AR;
 if(q>0){g.save();g.shadowColor=PQ_COL[q];g.shadowBlur=14+q*4;g.fillStyle=PQ_COL[q];g.globalAlpha=.55;g.fillRect(64-w/2,64-h/2,w,h);g.restore()}
 g.save();g.translate(64,64);g.rotate(-.12);drawTalisman(g,k,-w/2,-h/2,w,null,{pp});g.restore();
 for(let i=0;i<=s;i++){g.fillStyle='rgba(20,12,6,.9)';g.beginPath();g.arc(16,112-i*19,8.5,0,7);g.fill();g.fillStyle='#ffd070';g.beginPath();g.arc(16,112-i*19,5.5,0,7);g.fill()}   // số chấm = Sơ / Trung / Hậu Kỳ / Đỉnh Phong
 if(p>1){g.fillStyle='rgba(20,12,6,.88)';g.beginPath();g.arc(106,106,19,0,7);g.fill();g.strokeStyle='#ffd070';g.lineWidth=3;g.stroke();g.fillStyle='#ffe8b0';g.font='bold 26px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(p,106,107)}
 return PH_IC[key]=c}
const phIcoU=k=>{const c=phIcon(k);return c?c._u||(c._u=c.toDataURL('image/png')):withVer('assets/phu/i-phu.png')};   // biểu tượng chung của một loại phù
function phMakeIcons(){for(const d of PHU_DEF){const s=document.createElement('canvas');s.width=60;s.height=Math.round(60/PH_AR);drawTalisman(s.getContext('2d'),d.k,0,0,60,null,{seal:false});PH_STK[d.k]=s}
 for(const k of ['tt','ho','ao','dt']){const im=new Image();im.onload=()=>{ITEMS['dan-phu-'+k]._img=im};im.src=phIcoU(k)}   // biểu tượng hiệu lực trên thanh trạng thái
 if(typeof charPanel!=='undefined')charPanel.refresh()}
{let n=0;const ok=()=>{if(++n===1)phMakeIcons()};if(PH_IMG.strip.complete)ok();else PH_IMG.strip.addEventListener('load',ok)}
// ===== dùng phù =====
let PH_CD={t:0,m:1.2};   // động tác, đường bay và hiệu ứng từng loại phù: phu-fx.js
let PH_TT=0;
{const _m=buffMod;buffMod=function(s){_m(s);if(BUFF['phu-tt'])s.spd+=PH_TT}}
function phuUpdate(dt){if(PH_CD.t>0)PH_CD.t-=dt;
 for(const b of BOARS)if(b.phuStk>0){b.phuStk-=dt;if(b.st==='dead'||b.stun<=0&&!(b.pin>0))b.phuStk=0}
 qsTick(dt)}
{const _u=updatePills;updatePills=function(dt){_u(dt);phuUpdate(dt)}}
{const _f=boarFxFront;boarFxFront=function(){_f();if(B.phuStk>0&&B.st!=='dead'){const im=PH_STK[B.phuK];if(!im)return;const sc=B.sc||1,w=17*sc,h=w/PH_AR,x=B.x+(B.dir==='left'?-14:14)*sc,y=B.y-BSH*sc*.78,fl=Math.sin(t0*9)*.08;
 ctx.save();ctx.translate(x,y);ctx.rotate(fl);ctx.globalAlpha=Math.min(1,B.phuStk*2);ctx.drawImage(im,-w/2,0,w,h);ctx.restore()}}}
{const _p=usePill;usePill=function(id){const f=ITEMS[id]&&ITEMS[id].phu;return f?usePhu(id)&&!PH_THROW[f.k]:_p(id)}}   // phù quăng: quăng ra rồi mới trừ (phuFire), ở đây chưa trừ
// ===== ô dùng nhanh (2 ô): đan dược hoặc phù =====
P.qs=[null,null];
const qsOK=id=>{const it=ITEMS[id];return !!(it&&(it.phu||it.trk||(it.cat==='dan'&&it.use&&!it.learn)))};
// lá trong ô nhanh đã hết: tự thay bằng lá cùng loại, cùng phẩm còn trong nhẫn (lá yếu trước). Khác phẩm thì không, kẻo lỡ tay dùng mất lá giữ mạng
const phAlt=id=>{const {k,p}=ITEMS[id].phu,L=INV.filter(o=>{const f=ITEMS[o.id].phu;return f&&f.k===k&&f.p===p&&!P.qs.includes(o.id)}).map(o=>[o.id,ITEMS[o.id].phu]).sort((a,b)=>a[1].s-b[1].s||a[1].q-b[1].q)[0];return L&&L[0]};
const qsBox=document.createElement('div');qsBox.id='qsBar';
qsBox.innerHTML=[0,1].map(i=>'<button class="qsb" data-i="'+i+'"><img alt=""><b></b><i class="qscd"></i><u>'+(i+1)+'</u></button>').join('');document.body.appendChild(qsBox);
qsBox.querySelectorAll('.qsb').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const i=+b.dataset.i;const id=P.qs[i];
 if(!id){toast('Ô nhanh trống · mở Nhẫn Trữ Vật, chọn đan dược, phù hoặc trận kỳ rồi bấm "Ô '+(i+1)+'"');return}
 if(!invN(id)){toast('Đã hết '+ITEMS[id].name);return}
 if(ITEMS[id].phu&&PH_THROW[ITEMS[id].phu.k]){phPress(id,i,b,e);return}   // phù quăng: niệm, cầm, ngắm (phu-cam.js)
 if(usePill(id)){invTake(id,1);if(typeof charPanel!=='undefined')charPanel.refresh();b.classList.add('pop');setTimeout(()=>b.classList.remove('pop'),160)}}));
let qsT=0;
function qsTick(dt){qsT-=dt;if(qsT>0)return;qsT=.2;
 for(const i of [0,1]){const id=P.qs[i];if(id&&ITEMS[id]&&ITEMS[id].phu&&!invN(id)&&!(P.phc&&P.phc.id===id)){const a=phAlt(id);if(a)P.qs[i]=a}}
 // thanh thuộc tính + 2 ô nhanh nằm gọn giữa cần điều khiển và nút Chạy: đủ chỗ thì dịch sang trái, thiếu chỗ thì xếp ô nhanh lên trên
 const el=document.getElementById('elBar'),w=el&&!el.hidden?el.offsetWidth:0,rn=runBtn.getBoundingClientRect(),hi=rn.width?rn.left-6:innerWidth,lo=joyEl.getBoundingClientRect().right+6;let c=innerWidth*.42,up=0;
 if(w&&c+w/2+112>hi){if(w+112<=hi-lo)c=hi-112-w/2;else up=1}
 if(el)el.style.left=Math.round(c)+'px';qsBox.style.left=!w?'calc(50% - 46px)':Math.round(up?Math.min(c+w/2,hi)-96:c+w/2+16)+'px';qsBox.style.bottom=up?Math.round(innerHeight-el.getBoundingClientRect().top+9)+'px':'';
 qsBox.querySelectorAll('.qsb').forEach(b=>{const id=P.qs[+b.dataset.i],n=id?invN(id):0,img=b.querySelector('img'),it=id&&ITEMS[id];
  const src=it?(it.icon.startsWith('data:')?it.icon:withVer(it.icon)):'';if(img.dataset.s!==src){img.dataset.s=src;if(src)img.src=src;img.hidden=!src}
  setTxt(b.querySelector('b'),id?String(n):'+');setCls(b,'empty',!id);setCls(b,'none',!!id&&!n);
  const cd=it&&it.k&&typeof PCD!=='undefined'&&PCD[it.k]>0?PCD[it.k]/(it.cd||1):it&&it.phu&&PH_CD.t>0?PH_CD.t/PH_CD.m:0;b.querySelector('.qscd').style.height=Math.round(Math.min(1,cd)*100)+'%'})}
// nút gắn ô nhanh trong bảng chi tiết vật phẩm
function qsInfo(id){let box=document.getElementById('iQs');const act=document.getElementById('iAct');if(!act)return;
 if(!box){box=document.createElement('div');box.id='iQs';box.innerHTML='<button data-i="0">⚡ Ô 1</button><button data-i="1">⚡ Ô 2</button>';act.parentElement.insertBefore(box,act);
  box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i,cur=box.dataset.id;if(!cur)return;
   if(P.qs[i]===cur){P.qs[i]=null;toast('Đã gỡ khỏi ô nhanh '+(i+1))}else{if(P.qs[1-i]===cur)P.qs[1-i]=null;P.qs[i]=cur;toast('Đã gắn '+ITEMS[cur].name+' vào ô nhanh '+(i+1))}qsT=0;qsMark(box)}))}
 box.dataset.id=id;box.hidden=!qsOK(id);qsMark(box)}
function qsMark(box){box.querySelectorAll('button').forEach(b=>b.classList.toggle('on',P.qs[+b.dataset.i]===box.dataset.id))}
// ===== Luyện Phù Sư =====
function phuExp(n){const s=P.prof.phu;s.on=1;profExp('phu',n)}
const phStar=()=>P.prof.phu?P.prof.phu.star:0;
const phNgo=()=>1+.5*ngoI()/8;
const phBut=()=>{const b=P.phuBut;if(b&&b.n>0)return b.t;for(let t=3;t>=1;t--)if(invN('phu-but-'+t))return t;return 0};
function phRate(score,k,n,bt){const req=PHD[k].req,L=ST.soul;let r=score*KD_F[n];if(L<req)r*=(L/req)**2;else r+=Math.min(15,L-req);r+=phStar()*3+(PH_BUT[bt]?PH_BUT[bt].rate:0);return Math.max(5,Math.min(95,Math.round(r)))}
// ===== giao diện =====
const phBtn=document.getElementById('phuBtn');
const phEl=document.createElement('div');phEl.id='phuW';phEl.hidden=true;
phEl.innerHTML='<div class="fgbox"><div class="fgt" id="phT">🧧 Phù Án</div><button class="ix" id="phX">✕</button>'+
 '<canvas id="phCv"></canvas><div class="fgsel" id="phSel"></div><div class="fginfo" id="phInfo"></div>'+
 '<div class="fghud" id="phHud" hidden></div><button class="fgact" id="phAct" hidden></button><button class="fgact seal" id="phSeal" hidden>🔏 Phong Ấn</button><div class="fgres" id="phRes" hidden></div></div>';
document.body.appendChild(phEl);
const pq=id=>document.getElementById(id),phCv=pq('phCv'),phG=phCv.getContext('2d');
const PH={k:'dinh',ph:'sel',mem:0,pp:1};let phRaf=0,phLast=0;
function openPhu(){if(P.lv<4){toast('Luyện Khí Tầng 4 trở lên mới đủ linh lực điều khiển phù văn');return}
 P.prof.phu.on=1;phEl.hidden=false;phSelect();phLast=performance.now();if(!phRaf)phRaf=requestAnimationFrame(phLoop)}
function phClose(){if(PH.ph!=='sel'&&PH.ph!=='done'&&PH.paid)toast('Bỏ dở lá phù, giấy và chu sa đã hỏng');phEl.hidden=true;cancelAnimationFrame(phRaf);phRaf=0;PH.ph='sel';PH.paid=0}
pq('phX').addEventListener('click',phClose);
phBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(furnNear&&ITEMS[furnNear.id].phuan){openPhu();eatClick()}});
function phSelect(){PH.ph='sel';PH.paid=0;['phHud','phAct','phSeal','phRes'].forEach(i=>pq(i).hidden=true);pq('phSel').hidden=false;pq('phInfo').hidden=false;phAutoGy();renderPhSel()}
// giấy đang chọn đã hết hoặc không chịu nổi tu vi người vẽ: đổi sang loại rẻ nhất dùng được
function phAutoGy(){const mk=phMaker(),ok=i=>phFits(PH_PAPER[i-1],mk),I=[1,2,3,4];if(!(ok(PH.pp)&&invN(PH_PAPER[PH.pp-1].id)))PH.pp=I.find(i=>ok(i)&&invN(PH_PAPER[i-1].id))||I.find(ok)||PH.pp}
function renderPhSel(){const k=PH.k,d=PHD[k],n=pdN(k),req=d.req,L=ST.soul,bt=phBut(),mk=phMaker(),gy=PH_PAPER[PH.pp-1],fit=phFits(gy,mk),MT=[gy.id,'phu-chusa'],hasM=MT.every(id=>invN(id)>0);
 pq('phSel').innerHTML='<div class="fgnm">Chọn phù</div><div class="fggrid">'+PHU_DEF.map(x=>'<button class="fgpc'+(x.k===k?' on':'')+'" data-k="'+x.k+'"><img src="'+phIcoU(x.k)+'" alt=""><small>'+x.n.replace(' Phù','')+'</small><i class="kdb kd'+pdN(x.k)+'">'+KD_LV[pdN(x.k)][1]+'%</i></button>').join('')+'</div>'+
  '<div class="fgnm">Giấy phù</div><div class="phgy">'+PH_PAPER.map((g,i)=>'<button class="'+(i+1===PH.pp?'on':'')+(phFits(g,mk)?'':' lock')+(invN(g.id)?'':' none')+'" data-g="'+(i+1)+'"><img src="'+withVer(ITEMS[g.id].icon)+'" alt=""><small>'+g.n+'</small><b>'+invN(g.id)+'</b></button>').join('')+'</div>'+
  '<div class="fgsub'+(fit?'':' bad')+'">Giấy <b>'+gy.n+'</b> chịu được lực lượng từ Luyện Khí Sơ Kỳ tới <b>'+phCap(gy)+'</b>.'+(fit?'':' Tu vi của bạn đã vượt quá, giấy sẽ tan.')+'</div>'+
  '<label class="phmem"><input type="checkbox" id="phMem"'+(PH.mem?' checked':'')+'><span>🧠 Vẽ thuộc lòng · mẫu tắt sau 2 giây (cần để ra Cực Phẩm)</span></label>';
 const bInfo=P.phuBut&&P.phuBut.n>0?'còn '+P.phuBut.n+' lần':bt?'mới · '+PH_BUT[bt].uses+' lần':'Chưa có';
 pq('phInfo').innerHTML='<div class="fgnm">'+d.n+' <span class="phc">'+d.c+'</span></div><div class="fgst">'+d.eff+'.'+(d.note?' '+d.note+'.':'')+'</div>'+(d.gift?'':'<div class="fgsub">Tu vi của bạn vẽ ra phù <b>'+PF_P[mk.p]+' Phẩm</b>, lực lượng ngang <b>'+pfRn(mk.p,mk.s)+'</b>.</div>')+
  '<div class="fgst">'+[0,1,2,3].map(q=>'<em style="font-style:normal;font-weight:800;color:'+PQ_COL[q]+'">'+GQ_N[q].replace(' Phẩm','')+'</em> '+phVal(k,q,mk.p,mk.s)).join('<br>')+'</div>'+
  (d.gift?'':'<div class="fgsub">⚡ Lúc dùng: tốn '+phCost(k,mk.p,mk.s)+' Linh Khí'+(d.ch?' · niệm '+trNum(phChant(k))+' giây rồi cầm trong tay':'')+'</div>')+
  '<div class="fgmat">'+MT.map(id=>{const h=invN(id);return '<div class="'+(h>=1?'ok':'no')+'"><img src="'+withVer(ITEMS[id].icon)+'" alt=""><span>'+ITEMS[id].name+'</span><b>'+h+'/1</b></div>'}).join('')+
  '<div class="'+(bt?'ok':'no')+'"><img src="'+withVer('assets/phu/i-but'+(bt||1)+'.png')+'" alt=""><span>'+(bt?PH_BUT[bt].n:'Bút lông')+'</span><b>'+bInfo+'</b></div></div>'+
  '<div class="fgrow '+(n>=4?'ok':n?'':'no')+'"><span>📜 Phù Đồ</span><b>'+KD_LV[n][0]+(n?' '+KD_LV[n][1]+'%':'')+' · ×'+String(KD_F[n]).replace('.',',')+' · tới '+GQ_N[KD_CAP[n]].replace(' Phẩm','')+'</b></div>'+
  '<div class="fgrow '+(L>=req?'ok':'no')+'"><span>🧠 Linh Hồn</span><b>'+L+' / '+req+(L>=req?' · +'+Math.min(15,L-req)+'%':' · ×'+((L/req)**2).toFixed(2).replace('.',','))+'</b></div>'+
  '<div class="fgrow '+(P.mp>=d.mp*1.1?'ok':'no')+'"><span>💧 Linh Khí rót</span><b>~'+d.mp+' · đang có '+Math.floor(P.mp)+'</b></div>'+
  (phStar()?'<div class="fgrow ok"><span>🧧 Luyện Phù Sư</span><b>'+STAR_N[phStar()]+' Tinh · +'+phStar()*3+'%</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành tối đa (điểm 100)</span><b>'+phRate(100,k,n,bt)+'%</b></div>'+
  '<button class="fggo'+(hasM&&bt&&fit?'':' dis')+'" id="phGo">🧧 Bắt Đầu Luyện Phù</button>';
 pq('phSel').querySelectorAll('.fgpc').forEach(b=>b.onclick=()=>{PH.k=b.dataset.k;renderPhSel();SFX.play('step')});
 pq('phSel').querySelectorAll('.phgy button').forEach(b=>b.onclick=()=>{PH.pp=+b.dataset.g;renderPhSel();SFX.play('step')});
 pq('phMem').onchange=e=>{PH.mem=e.target.checked?1:0};
 pq('phGo').onclick=()=>{if(!fit){toast('Giấy '+gy.n+' không chịu nổi lực lượng '+pfRn(mk.p,mk.s)+', hãy đổi giấy tốt hơn');return}
  if(!hasM){toast('Thiếu '+MT.filter(id=>!invN(id)).map(id=>ITEMS[id].name).join(', ')+(PH.pp<4||!invN('phu-chusa')?' · Thương Nhân có bán':' · chỉ có trong Rương Hắc Long'));return}
  if(!bt){toast('Chưa có bút lông · Lão Thủ Thư có bán');return}
  if(!(P.phuBut&&P.phuBut.n>0)){invTake('phu-but-'+bt,1);P.phuBut={t:bt,n:PH_BUT[bt].uses};toast('Lấy '+PH_BUT[bt].n+' ra dùng')}
  P.phuBut.n--;const bt2=P.phuBut.t;if(P.phuBut.n<=0)toast(PH_BUT[bt2].n+' đã mòn, lá này là lần cuối');
  invTake(gy.id,1);invTake('phu-chusa',1);charPanel.refresh();
  Object.assign(PH,{paid:1,n,bt:bt2,mk,gy:PH.pp,mem:PH.mem,sc:[0,0,0],ink:[],acc:[]});startCut()}}
// ===== kích thước & toạ độ =====
let PW=0,PHh=0;
function phSize(){const b=phCv.parentElement,w=b.clientWidth,h=b.clientHeight,d=Math.min(2,devicePixelRatio||1);if(phCv.width!==Math.round(w*d)||phCv.height!==Math.round(h*d)){phCv.width=Math.round(w*d);phCv.height=Math.round(h*d)}PW=w;PHh=h;return [w,h,d]}
const phPt=e=>{const r=phCv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
// ===== ① Cắt giấy =====
function cutGeo(){const W=PW,H=PHh,sh=H*.84,sw=sh*732/900,sx=W*.5-sw/2+(PH.wind||0),sy=H*.1,rh=sh*.72,rw=rh*PH_AR,rx=W*.5-rw/2+(PH.wind||0),ry=sy+sh*.14;
 const c=[[rx,ry],[rx+rw,ry],[rx+rw,ry+rh],[rx,ry+rh]];return {sx,sy,sw,sh,rx,ry,rw,rh,side:i=>[c[i],c[(i+1)%4]]}}
function startCut(){pq('phSel').hidden=true;pq('phInfo').hidden=true;pq('phHud').hidden=false;Object.assign(PH,{ph:'cut',view:'cut',fxs:null,side:0,prog:0,dev:[],devAll:[],down:0,el:0,wind:0,fall:[]});PH.ink=[]}
function cutDown(p){const g=cutGeo(),[a,b]=g.side(PH.side),L=Math.hypot(b[0]-a[0],b[1]-a[1]),px=a[0]+(b[0]-a[0])*PH.prog,py=a[1]+(b[1]-a[1])*PH.prog;
 if(Math.hypot(p[0]-px,p[1]-py)>Math.max(26,PHh*.08)){phFloat('Đặt dao vào điểm sáng rồi kéo theo đường chấm','#ffe2a0');return}PH.down=1;PH.kx=p[0];PH.ky=p[1]}
function cutMove(p){if(!PH.down)return;PH.kx=p[0];PH.ky=p[1];const g=cutGeo(),[a,b]=g.side(PH.side),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);
 const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(L*L),dev=Math.abs((p[0]-a[0])*dy-(p[1]-a[1])*dx)/L;
 if(t>PH.prog&&t<PH.prog+.25){PH.prog=Math.min(1,t);PH.dev.push(dev);if(Math.random()<.3)SFX.play('step')}
 if(PH.prog>=.97){PH.down=0;const m=PH.dev.length?PH.dev.reduce((s,v)=>s+v,0)/PH.dev.length:99,tol=PHh*.028/phNgo(),s=Math.max(0,Math.min(5,5*(1-Math.max(0,m-PHh*.004)/tol)));
  PH.sc[0]+=s;PH.devAll.push(m);phFloat(s>=4.5?'Đường cắt thẳng tắp +'+s.toFixed(1).replace('.',','):s>=2.5?'Hơi lệch +'+s.toFixed(1).replace('.',','):'Cắt méo mó +'+s.toFixed(1).replace('.',','),s>=4.5?'#9fffb0':s>=2.5?'#ffe2a0':'#ff8a7a');
  SFX.play('shatter');PH.fall.push({side:PH.side,t:0});PH.side++;PH.prog=0;PH.dev=[];
  if(PH.side>=4){PH.sc[0]=Math.round(PH.sc[0]);PH.ph='wait';setTimeout(startDraw,900)}}}
// ===== ② Vẽ phù =====
function drawGeo(){const W=PW,H=PHh,sh=H*.86,sw=sh*PH_AR,S=Math.min(H*.78,W*.42);return {stx:W*.2-sw/2,sty:H*.08,sw,bx:W*.6-S/2,by:H*.16,S}}
function startDraw(){if(phEl.hidden)return;Object.assign(PH,{ph:'draw',view:'draw',si:0,cur:null,el:0,lastUp:0,gaps:0,acc:[]});PH.ink=[];
 phFloat(PH.mem?'Nhớ kỹ phù văn · mẫu sẽ tắt sau 2 giây':'Vẽ theo thứ tự nét · số nhỏ là nét trước','#ffe2a0')}
function drawDown(p){if(PH.ph!=='draw')return;const g=drawGeo(),u=(p[0]-g.bx)/g.S,v=(p[1]-g.by)/g.S;if(u<-.05||u>1.05||v<-.05||v>1.05)return;
 if(PH.lastUp&&PH.el-PH.lastUp>1.6)PH.gaps++;PH.cur={p:[[u,v,.05]],t:PH.el,lt:PH.el}}
function drawMove(p){const c=PH.cur;if(!c)return;const g=drawGeo(),u=(p[0]-g.bx)/g.S,v=(p[1]-g.by)/g.S,q=c.p[c.p.length-1],d=Math.hypot(u-q[0],v-q[1]);if(d<.006)return;
 const sp=d/Math.max(.008,PH.el-c.lt),w=Math.max(.022,Math.min(.075,.075-sp*.012));c.lt=PH.el;c.p.push([u,v,q[2]*.6+w*.4])}
const resample=(pts,N)=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const T=L[L.length-1]||1e-6,out=[];let j=0;
 for(let i=0;i<N;i++){const s=T*i/(N-1);while(j<L.length-2&&L[j+1]<s)j++;const k=(s-L[j])/((L[j+1]-L[j])||1e-6);const a=pts[j],b=pts[Math.min(j+1,pts.length-1)];out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}return [out,T]};
function drawUp(){const c=PH.cur;if(!c)return;PH.cur=null;const ch=PHD[PH.k].c,M=HZ[ch].m.length;
 const [up,Lu]=resample(c.p,24);if(Lu<.02&&c.p.length<3&&M>PH.si&&resample(hzMed(ch,PH.si),2)[1]>.08)return;   // chạm nhầm
 const [mp]=resample(hzMed(ch,PH.si),24),dist=(A,B2)=>A.reduce((s,a,i)=>s+Math.hypot(a[0]-B2[i][0],a[1]-B2[i][1]),0)/A.length;
 const d=dist(up,mp),dr=dist(up,mp.slice().reverse()),tol=.15*phNgo()*PH_BUT[PH.bt].tol;
 let acc=Math.max(0,Math.min(1,1-(d-.035)/tol));if(dr+.02<d)acc*=.4;   // viết ngược chiều nét
 PH.acc.push(acc);PH.ink.push(c);PH.lastUp=PH.el;PH.si++;SFX.play(acc>.75?'absorb':'step');
 PH.lab={s:acc>=.85?'Tuyệt bút!':acc>=.6?'Nét đẹp':acc>=.3?'Hơi lệch':'Sai nét',c:acc>=.85?'#9fffb0':acc>=.6?'#ffe2a0':acc>=.3?'#ffc07a':'#ff8a7a',t:0};
 if(PH.si>=M){const avg=PH.acc.reduce((s,v)=>s+v,0)/M,bonus=PH.gaps===0&&avg>=.6?5:0;PH.sc[1]=Math.round(45*avg)+bonus;PH.ph='wait';
  phFloat('Phù văn '+Math.round(avg*100)+'%'+(bonus?' · khí liền mạch +5':'')+' · +'+PH.sc[1],avg>=.8?'#9fffb0':avg>=.55?'#ffe2a0':'#ff8a7a');setTimeout(startPour,1100)}}
// ===== ③ Truyền linh khí =====
function startPour(){if(phEl.hidden)return;const d=PHD[PH.k],hw=Math.max(.04,.085-(d.req-26)*.003);Object.assign(PH,{ph:'pour',view:'pour',fill:0,hold:0,ht:0,hw,zc:1,el:0,used:0,burn:-1});
 const a=pq('phAct');a.hidden=false;a.textContent='🌀 Giữ để rót Linh Khí';a.classList.remove('dis');pq('phSeal').hidden=false}
function pourTick(dt){const d=PHD[PH.k];PH.zc=1+(d.req>=30?Math.sin(PH.el*1.3)*.04:0);
 if(PH.hold){PH.ht+=dt;const r=(.22+Math.min(.5,PH.ht*.32))*dt,need=r*d.mp;if(P.mp<need){PH.hold=0;phFloat('Linh Khí đã cạn!','#ff8a7a')}else{P.mp-=need;PH.used+=need;PH.fill+=r}}else PH.ht=0;
 if(PH.fill>PH.zc+PH.hw*PH_PAPER[PH.gy-1].m){PH.ph='burn';PH.fxs={row:1,t:0};PH.hold=0;pq('phAct').hidden=true;pq('phSeal').hidden=true;SFX.play('hitH');shake(3,.3);phFloat('Linh khí quá mạnh, phù bốc cháy!','#ff8a7a');setTimeout(()=>phFinish(false,'Rót quá tay, lá phù cháy thành tro'),1500);return}
 const z=Math.abs(PH.fill-PH.zc);pq('phHud').innerHTML='<b>③ Truyền linh khí</b> · rót vào vùng xanh rồi bấm Phong Ấn · đã rót <b>'+Math.round(PH.used)+'</b> Linh Khí · còn '+Math.floor(P.mp)+(z<=PH.hw?' · <span style="color:#9fffb0">vừa đủ</span>':PH.fill>PH.zc?' · <span class="bad">quá nhiều!</span>':'')}
function pourSeal(){if(PH.ph!=='pour')return;PH.hold=0;const z=Math.abs(PH.fill-PH.zc),hw=PH.hw,s=PH.fill<.6?0:z<=hw*.4?30:z<=hw?24:z<=hw*1.8?14:6;PH.sc[2]=s;PH.ph='wait';
 pq('phAct').hidden=true;pq('phSeal').hidden=true;SFX.play(s>=24?'perfect':'absorb');phFloat(s>=30?'Linh khí viên mãn +30':s>=24?'Linh khí vừa vặn +'+s:s>=14?'Linh khí lệch +'+s:PH.fill<.6?'Phù không linh +0':'Linh khí sai nhiều +'+s,s>=24?'#9fffb0':s>=14?'#ffe2a0':'#ff8a7a');setTimeout(phResult,1000)}
const phAct=pq('phAct');
phAct.addEventListener('pointerdown',e=>{e.preventDefault();if(PH.ph==='pour')PH.hold=1});
['pointerup','pointerleave','pointercancel'].forEach(ev=>phAct.addEventListener(ev,()=>{PH.hold=0}));
pq('phSeal').addEventListener('click',pourSeal);
phCv.addEventListener('pointerdown',e=>{e.preventDefault();const p=phPt(e);try{phCv.setPointerCapture(e.pointerId)}catch(_){}if(PH.ph==='cut')cutDown(p);else if(PH.ph==='draw')drawDown(p)});
phCv.addEventListener('pointermove',e=>{const p=phPt(e);if(PH.ph==='cut')cutMove(p);else if(PH.ph==='draw')drawMove(p)});
['pointerup','pointercancel'].forEach(ev=>phCv.addEventListener(ev,()=>{PH.down=0;if(PH.ph==='draw')drawUp()}));
// ===== kết quả =====
function phResult(){if(phEl.hidden)return;PH.ph='res';pq('phHud').hidden=true;
 const k=PH.k,d=PHD[k],score=PH.sc[0]+PH.sc[1]+PH.sc[2],L=ST.soul;PH.score=score;
 const qs=score>=95&&PH.mem&&PH.sc[2]>=24&&L>=d.req?3:score>=82&&PH.sc[1]>=38?2:score>=55?1:0,M=Math.min(qs,KD_CAP[PH.n]),dist=qDist(M);PH.dist=dist;PH.rate=phRate(score,k,PH.n,PH.bt);
 const R=pq('phRes');R.hidden=false;
 R.innerHTML='<div class="fgrt">Tổng kết lá phù</div>'+
  '<div class="fgrow"><span>① Cắt giấy</span><b>'+PH.sc[0]+' / 20</b></div><div class="fgrow"><span>② Vẽ phù'+(PH.mem?' · thuộc lòng':'')+'</span><b>'+PH.sc[1]+' / 50</b></div><div class="fgrow"><span>③ Truyền linh khí · '+Math.round(PH.used)+' Linh Khí</span><b>'+PH.sc[2]+' / 30</b></div>'+
  '<div class="fgrow"><span>Điểm luyện phù</span><b>'+score+' · tới <i style="color:'+PQ_COL[qs]+'">'+GQ_N[qs]+'</i></b></div>'+
  '<div class="fgrow"><span>Phù Đồ '+KD_LV[PH.n][1]+'% · Linh Hồn '+L+'/'+d.req+'</span><b>×'+String(KD_F[PH.n]).replace('.',',')+' · '+(L>=d.req?'+'+Math.min(15,L-d.req)+'%':'×'+((L/d.req)**2).toFixed(2).replace('.',','))+'</b></div>'+
  '<div class="fgrow"><span>Khả năng phẩm khi thành</span><b>'+dist.map((v,i)=>v>0?'<i style="color:'+PQ_COL[i]+'">'+GQ_N[i].replace(' Phẩm','')+' '+pctS(v)+'</i>':'').filter(Boolean).join(' · ')+'</b></div>'+
  (score>=95&&!PH.mem?'<div class="fgrow no"><span>Cực Phẩm cần</span><b>Vẽ thuộc lòng</b></div>':'')+(M<qs?'<div class="fgrow no"><span>Phù Đồ '+KD_LV[PH.n][1]+'% chỉ cho tới</span><b>'+GQ_N[M]+'</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành</span><b>'+PH.rate+'%</b></div><button class="fggo" id="phDo">🔔 Kết Phù</button>';
 pq('phDo').onclick=()=>{pq('phDo').disabled=true;PH.paid=0;SFX.play('ascend');setTimeout(()=>phFinish(Math.random()*100<PH.rate),700)}}
function phFinish(ok,why){const R=pq('phRes'),k=PH.k,d=PHD[k];PH.paid=0;let html;
 if(ok){let r=Math.random(),acc=0;PH.q=0;for(let i=0;i<4;i++){acc+=PH.dist[i];if(r<acc){PH.q=i;break}}
  const mk=PH.mk,id=d.gift?'ho-khi-phu':phuId(k,PH.q,mk.p,mk.s);if(!d.gift)P.phuPb=Math.max(P.phuPb||0,mk.p);invPut(id,d.gift?d.gift[PH.q]:1);phuExp(10+[0,2,6,15][PH.q]);P.phuOk=(P.phuOk||0)+1;(P.phuKinds||(P.phuKinds={}))[k]=1;if(PH.acc.length&&PH.acc.every(a=>a>=.85))P.phuPerf=1;P.phuBest=Math.max(P.phuBest==null?-1:P.phuBest,PH.q);SFX.play('perfect');PH.fxs={row:0,t:0};
  html='<div class="fgwin"><img src="'+(d.gift?withVer(ITEMS[id].icon):ITEMS[id].icon)+'" alt=""><div><b style="color:'+PQ_COL[PH.q]+'">✦ Phù thành ✦</b><span>'+ITEMS[id].name+(d.gift?' × '+d.gift[PH.q]:'')+'</span><small class="fgsub">'+(d.gift?'':'Ngang '+pfRn(mk.p,mk.s)+' · ')+phVal(k,PH.q,mk.p,mk.s)+'</small></div></div>'}
 else{phuExp(3);SFX.play('hitH');if(!PH.fxs)PH.fxs={row:1,t:0,late:1};html='<div class="fgwin bad"><div><b>Phù văn tan rã, luyện phù thất bại</b><span>'+(why||'Tỉ lệ '+PH.rate+'%')+'</span></div></div>'}
 PH.ph='done';R.hidden=false;charPanel.refresh();
 R.innerHTML='<div class="fgrt">'+(ok?'Thành công':'Thất bại')+'</div>'+html+'<div class="fgbtns"><button class="fggo" id="phAgain">🧧 Luyện tiếp</button><button class="fggo ghost" id="phEnd">Đóng</button></div>';
 pq('phAgain').onclick=()=>{PH.fxs=null;phSelect()};pq('phEnd').onclick=()=>{PH.fxs=null;phClose()}}
// ===== vẽ =====
const PHF=[];function phFloat(s,c){PHF.push({s,c,t:0})}
function phLoop(now){const dt=Math.min(.05,(now-phLast)/1000);phLast=now;phRaf=requestAnimationFrame(phLoop);if(phEl.hidden)return;
 const [W,H,dpr]=phSize(),g=phG;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);PH.el=(PH.el||0)+dt;const ph=PH.ph;
 if(ph!=='sel'){if(PH.view==='cut')drawCut(g,W,H,dt);else if(PH.view==='draw')drawDrawPh(g,W,H,dt);else drawPour(g,W,H,dt)}
 phFloats(g,W,H,dt)}
function drawCut(g,W,H,dt){const d=PHD[PH.k];if(d.req>=30)PH.wind=Math.sin(PH.el*1.1)*H*.012;const G=cutGeo();
 {const im=phSheet(PH.gy);if(im.complete&&im.naturalWidth)g.drawImage(im,G.sx,G.sy,G.sw,G.sh)}
 g.save();g.lineWidth=2;for(let i=0;i<4;i++){const [a,b]=G.side(i);
  if(i<PH.side){g.strokeStyle='rgba(60,30,10,.85)';g.setLineDash([]);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();continue}
  g.strokeStyle=i===PH.side?'rgba(255,250,220,.95)':PH.gy>2?'rgba(255,232,180,.6)':'rgba(120,70,30,.6)';g.setLineDash([7,6]);g.lineDashOffset=-PH.el*20;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();
  if(i===PH.side&&PH.prog>0){g.setLineDash([]);g.strokeStyle='rgba(60,30,10,.9)';g.beginPath();g.moveTo(...a);g.lineTo(a[0]+(b[0]-a[0])*PH.prog,a[1]+(b[1]-a[1])*PH.prog);g.stroke()}}
 g.setLineDash([]);
 if(PH.side<4){const [a,b]=G.side(PH.side),px=a[0]+(b[0]-a[0])*PH.prog,py=a[1]+(b[1]-a[1])*PH.prog,pu=.5+.5*Math.sin(PH.el*6);
  g.fillStyle='rgba(255,240,160,'+(.35+.35*pu)+')';g.beginPath();g.arc(px,py,9+4*pu,0,7);g.fill();g.fillStyle='#fff6c0';g.beginPath();g.arc(px,py,4,0,7);g.fill();
  const ex=b[0],ey=b[1];g.fillStyle='rgba(159,255,176,.8)';g.beginPath();g.arc(ex,ey,4,0,7);g.fill()}
 g.restore();
 for(let i=PH.fall.length-1;i>=0;i--){const f=PH.fall[i];f.t+=dt;if(f.t>.8){PH.fall.splice(i,1);continue}const [a,b]=G.side(f.side),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,ox=f.side===1?1:f.side===3?-1:0,oy=f.side===0?-1:f.side===2?1:0;
  g.save();g.globalAlpha=1-f.t/.8;g.fillStyle='#d9b45a';g.translate(mx+ox*(20+f.t*60),my+oy*(20+f.t*60)+f.t*f.t*120);g.rotate(f.t*(ox||1)*1.5);g.fillRect(-20,-6,40,12);g.restore()}
 if(PH_IMG.knife.complete&&PH.side<4){const [a,b]=G.side(PH.side),x=PH.down?PH.kx:a[0]+(b[0]-a[0])*PH.prog,y=PH.down?PH.ky:a[1]+(b[1]-a[1])*PH.prog,s=H*.22;g.drawImage(PH_IMG.knife,x-s*.04,y-s*.92,s,s)}
 pq('phHud').innerHTML='<b>① Cắt giấy</b> · đặt dao vào điểm sáng, kéo theo đường chấm · đường <b>'+Math.min(4,PH.side+1)+' / 4</b> · '+PH.sc[0].toFixed(1).replace('.',',')+' điểm'+(d.req>=30?' · <span class="bad">gió thổi giấy</span>':'')}
function drawDrawPh(g,W,H,dt){const G=drawGeo(),ch=PHD[PH.k].c,M=HZ[ch].m.length,si=PH.si||0,IK=PH_INK[PH.gy],st=phStrip(PH.gy)||PH_IMG.strip;
 drawTalisman(g,PH.k,G.stx,G.sty,G.sw,PH.ink.concat(PH.cur?[PH.cur]:[]),{pp:PH.gy});
 g.save();if(st.complete&&st.naturalWidth){g.globalAlpha=1;g.drawImage(st,0,st.height*.33,st.width,st.width,G.bx,G.by,G.S,G.S)}
 g.strokeStyle='rgba('+IK[2]+',.45)';g.lineWidth=1.5;g.strokeRect(G.bx,G.by,G.S,G.S);g.setLineDash([4,6]);g.beginPath();g.moveTo(G.bx+G.S/2,G.by);g.lineTo(G.bx+G.S/2,G.by+G.S);g.moveTo(G.bx,G.by+G.S/2);g.lineTo(G.bx+G.S,G.by+G.S/2);g.stroke();g.setLineDash([]);
 const show=!PH.mem||PH.el<2,fade=PH.mem?Math.max(0,1-Math.max(0,PH.el-1.4)/.6):1;
 if(show&&fade>0){g.globalAlpha=fade;hzFill(g,ch,G.bx,G.by,G.S,'rgba('+IK[1]+(PH.gy>2?',.34)':',.18)'));
  if(PH.ph==='draw'&&si<M){hzFill(g,ch,G.bx,G.by,G.S,'rgba('+IK[2]+(PH.gy>2?',.5)':',.32)'),si,si+1);const m=hzMed(ch,si),s0=m[0];g.fillStyle='rgba(255,240,160,.9)';g.beginPath();g.arc(G.bx+s0[0]*G.S,G.by+s0[1]*G.S,5,0,7);g.fill()}
  g.font='bold '+Math.round(G.S*.045)+'px system-ui';g.textAlign='center';g.textBaseline='middle';
  for(let i=si;i<M;i++){const m=hzMed(ch,i)[0];g.fillStyle=i===si?'#fff6c0':'rgba(255,230,180,.75)';g.strokeStyle='rgba(60,20,10,.85)';g.lineWidth=3;g.strokeText(i+1,G.bx+m[0]*G.S-9,G.by+m[1]*G.S-9);g.fillText(i+1,G.bx+m[0]*G.S-9,G.by+m[1]*G.S-9)}g.textBaseline='alphabetic'}
 g.globalAlpha=1;inkDraw(g,PH.ink.concat(PH.cur?[PH.cur]:[]),G.bx,G.by,G.S,'rgba('+IK[3]+',.92)');g.restore();
 if(PH.cur&&PH_IMG.brush.complete){const q=PH.cur.p[PH.cur.p.length-1],s=H*.26;g.drawImage(PH_IMG.brush,G.bx+q[0]*G.S-s*.06,G.by+q[1]*G.S-s*.94,s,s)}
 if(PH.lab){PH.lab.t+=dt;if(PH.lab.t<.8){g.globalAlpha=1-PH.lab.t/.8;g.font='900 '+Math.round(W*.03)+'px system-ui';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.8)';const y=G.by-6-PH.lab.t*20;g.strokeText(PH.lab.s,G.bx+G.S/2,y);g.fillStyle=PH.lab.c;g.fillText(PH.lab.s,G.bx+G.S/2,y);g.globalAlpha=1}}
 pq('phHud').innerHTML='<b>② Vẽ phù · '+ch+'</b> · nét <b>'+Math.min(M,si+1)+' / '+M+'</b>'+(PH.acc.length?' · '+Math.round(PH.acc.reduce((s,v)=>s+v,0)/PH.acc.length*100)+'%':'')+(PH.mem?' · 🧠 thuộc lòng':'')}
function drawPour(g,W,H,dt){const sh=H*.78,sw=sh*PH_AR,x=W*.5-sw/2,y=H*.165;
 if(PH.ph==='pour')pourTick(dt);
 const fx=PH.fxs;if(fx)fx.t+=dt;const burning=fx&&fx.row===1;
 if(!burning||fx.t<.35){drawTalisman(g,PH.k,x,y,sw,PH.ink,{pp:PH.gy});
  const f=Math.min(1.3,PH.fill||0),L=phLayout(sw);if(f>0){g.save();const kk=Math.min(1,f),col=f>PH.zc+PH.hw?'rgb(255,110,50)':PH.gy>2?'rgb(255,'+Math.round(210+40*kk)+','+Math.round(80+150*kk)+')':'rgb('+Math.round(192+63*kk)+','+Math.round(20+180*kk)+','+Math.round(26+60*kk)+')';inkDraw(g,PH.ink,x+L.main.x,y+L.main.y,L.main.s,col);g.globalCompositeOperation='lighter';
   const gr=g.createRadialGradient(x+sw/2,y+sh*.48,0,x+sw/2,y+sh*.48,sw*1.1);gr.addColorStop(0,'rgba(255,210,110,'+(.35*f)+')');gr.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=gr;g.fillRect(x-sw,y,sw*3,sh);g.restore()}}
 if(fx&&PH_IMG.fx.complete){const fr=Math.min(5,Math.floor(fx.t/1.2*6)),s=sh*1.15;
  g.save();g.globalCompositeOperation='lighter';g.drawImage(PH_IMG.fx,fr*256,fx.row*256,256,256,W*.5-s/2,y+sh/2-s/2,s,s);g.restore()}
 if(PH.ph==='pour'){const bx=W*.66,by0=H*.14,bh=H*.62,bw=W*.022,top=1.5,z0=(PH.zc-PH.hw)/top,z1=(PH.zc+PH.hw)/top,bad=Math.min(1,(PH.zc+PH.hw*PH_PAPER[PH.gy-1].m)/top);
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(bx-4,by0-4,bw+8,bh+8);const lg=g.createLinearGradient(0,by0+bh,0,by0);lg.addColorStop(0,'#3a2a50');lg.addColorStop(.5,'#c08a30');lg.addColorStop(.7,'#ffe08a');lg.addColorStop(1,'#ff5030');
  g.fillStyle=lg;g.fillRect(bx,by0+bh*(1-Math.min(1,PH.fill/top)),bw,bh*Math.min(1,PH.fill/top));
  g.strokeStyle='#9fffb0';g.lineWidth=2;g.strokeRect(bx-5,by0+bh*(1-z1),bw+10,bh*(z1-z0));g.fillStyle='rgba(255,90,70,.35)';g.fillRect(bx,by0,bw,bh*(1-bad));
  const my=by0+bh*(1-Math.min(1,PH.fill/top));g.fillStyle='#fff';g.fillRect(bx-8,my-2,bw+16,4);}}
function phFloats(g,W,H,dt){for(let i=PHF.length-1;i>=0;i--){const f=PHF[i];f.t+=dt;if(f.t>1.6){PHF.splice(i,1);continue}
 g.globalAlpha=Math.min(1,(1.6-f.t)*2);g.font='900 '+Math.round(W*.026)+'px system-ui';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.8)';const y=H*.25-f.t*14;
 g.strokeText(f.s,W*.5,y);g.fillStyle=f.c;g.fillText(f.s,W*.5,y);g.globalAlpha=1}}
