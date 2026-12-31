// LUYỆN THỂ: bảy bộ phận, năm lớp rèn (Bì → Nhục → Cân → Cốt → Tủy). Rèn bằng việc làm lúc chơi, không đụng tới tốc độ tu luyện và chí mạng.
// Mỗi bộ phận có một mức 0..16, trần là tầng tu vi đang có. Lớp: Bì 1–3 · Nhục 4–6 · Cân 7–12 · Cốt 13–14 · Tủy 15–16.
// Tay, Lưng, Chân thay cho phần luyện Tấn Công, Phòng Thủ, Tốc Độ cũ: tới mức 12 cộng đúng bằng trước (340 · 170 · 50).
// Lưu ở P.lt={v,m:{tay:mức…},hoc:{công pháp:1}}. Không có công pháp: rèn nửa tốc độ, chỉ tới hết Bì. Công pháp toàn thân: việc gì cũng rèn cả bảy chỗ, tới hết Cân. Công pháp riêng: đủ tốc độ, tới Tủy.
const LT_MAX=16,LT_MOC=[3,6,12,14,16],LT_LOP=['Luyện Bì','Luyện Nhục','Luyện Cân','Luyện Cốt','Tẩy Tủy'],LT_C=['#d9935a','#ef6f58','#66d6a4','#dbe7f4','#ffd45a'],LT_THAN=['Đồng Bì','Cương Nhục','Long Cân','Thiết Cốt','Kim Thân'],LT_THAN_PC=.02;
const LT_CAN=m=>m<=12?TR_CAP[m]*20:[2000,3000,4000,5000][m-13];   // điểm rèn để từ mức m-1 lên mức m
// c(m): chỉ số cộng dồn khi tròn mức m
const ltCong_=T=>{const o=[0];for(let i=1;i<=LT_MAX;i++)o[i]=o[i-1]+T(i);return o};
const LT_BP=[
 {k:'dau',n:'Đầu',ic:'🗿',cs:'Kháng Hiệu Ứng',u:'%',c:ltCong_(m=>m<13?.5:1.5),ren:'Chịu đòn nặng (mất từ 8% Sinh Lực), hạ yêu thú',cp:'thiet-dau',tuy:'Mỗi 30 giây miễn trọn một lần bị khựng hoặc choáng'},
 {k:'tay',n:'Tay',ic:'✊',cs:'Tấn Công',c:ltCong_(m=>m<13?TR_CAP[m]:150),ren:'Đánh trúng yêu thú hoặc mộc nhân',cp:'thiet-sa',tuy:'Tay không đánh khiên yêu khí mạnh gấp rưỡi'},
 {k:'nguc',n:'Ngực',ic:'🛡️',cs:'Sinh Lực',c:ltCong_(m=>m<13?TR_CAP[m]:1200),ren:'Mất Sinh Lực khi giao chiến',cp:'hon-nguyen',tuy:'Sinh Lực dưới 25% thì tự hồi 20% trong 5 giây, mỗi 2 phút một lần'},
 {k:'lung',n:'Lưng',ic:'🐢',cs:'Phòng Thủ',c:ltCong_(m=>m<13?TR_CAP[m]/2:75),ren:'Chịu đòn',cp:'thiet-boi',tuy:'Không bị đẩy lùi'},
 {k:'bung',n:'Bụng',ic:'🌀',cs:'Thể Lực',cs2:'Linh Khí tối đa',c:ltCong_(m=>m<13?5:0),c2:ltCong_(m=>m<13?0:2),ren:'Phóng, vận công pháp',cp:'thiet-nguu',tuy:'Độc và bỏng chỉ còn một nửa'},
 {k:'tang',n:'Nội tạng',ic:'🪷',cs:'Tự hồi Sinh Lực',u:'%/giây',c:ltCong_(m=>m<13?.025:.05),ren:'Ngồi thiền điều tức, uống đan',cp:'ngu-tang',tuy:'Đan độc nhận vào giảm 30%'},
 {k:'chan',n:'Chân',ic:'🦵',cs:'Tốc Độ',c:ltCong_(m=>m<13?TR_SPD[m]:3),ren:'Chạy',cp:'than-hanh',tuy:'Phóng được hai lần liền'}];
const LTB={};for(const b of LT_BP)LTB[b.k]=b;
// ===== công pháp luyện thể =====
const LT_CP={
 'thiet-dau':{n:'Thiết Đầu Công',w:['Thiết','Đầu','Công'],bp:'dau',d:'Ngày húc cọc đá, đêm dưỡng thần. Đầu cứng thì tâm cũng định.'},
 'thiet-sa':{n:'Thiết Sa Thủ',w:['Thiết','Sa','Thủ'],bp:'tay',d:'Vùi tay trong cát sắt nung đỏ, ba năm da như đồng, mười năm xương như thép.'},
 'hon-nguyen':{n:'Hỗn Nguyên Hung Giáp',w:['Hỗn','Nguyên','Giáp'],bp:'nguc',d:'Một hơi hít trọn trời đất vào lồng ngực, khí tụ lại thành giáp.'},
 'thiet-boi':{n:'Thiết Bối Công',w:['Thiết','Bối','Công'],bp:'lung',d:'Lưng vác núi mà đi, lâu dần núi cũng không đè nổi.'},
 'thiet-nguu':{n:'Thiết Ngưu Phúc Công',w:['Thiết','Ngưu','Phúc'],bp:'bung',d:'Khí trầm đan điền, bụng cứng như trâu sắt, trăm độc khó vào.'},
 'ngu-tang':{n:'Ngũ Tạng Dưỡng Nguyên',w:['Ngũ','Tạng','Nguyên'],bp:'tang',d:'Hơi thở dài như sông, rửa sạch tâm can tỳ phế thận.'},
 'than-hanh':{n:'Thần Hành Thối',w:['Thần','Hành','Thối'],bp:'chan',d:'Buộc đá vào chân mà chạy ngàn dặm. Ngày cởi đá ra, gió cũng không kịp theo.'},
 'bach-luyen':{n:'Bách Luyện Đoán Thể Quyết',w:['Bách','Luyện','Đoán','Thể'],tt:.25,lv:1,d:'Coi cả thân mình là một thỏi sắt thô, động một chỗ là rèn trăm chỗ.'},
 'luu-ly':{n:'Kim Cang Lưu Ly Thân',w:['Kim','Cang','Lưu','Ly'],tt:.5,lv:7,gr:'Hoàng Giai Thượng Phẩm',d:'Thân trong như lưu ly, cứng như kim cang, khí đi tới đâu gân cốt sáng tới đó.'}},LT_SACH=[];
for(const k in LT_CP){const d=LT_CP[k],b=d.bp&&LTB[d.bp],id='lt-'+k;d.k=k;d.ink='#3a1c08';d.em=b?b.ic:'💪';d.grade=d.gr||(b?'Hoàng Giai Trung Phẩm':'Hoàng Giai Hạ Phẩm');
 const it={id,k,def:d,ltb:1,name:d.n,price:b?400:d.gr?3000:300,cat:'cong',type:'Công Pháp Luyện Thể · '+(b?b.n:'Toàn thân'),grade:d.grade,icon:'assets/items/book-hoang.webp',main:b?['Rèn '+b.n,b.cs]:['Rèn toàn thân','mọi việc rèn cả 7 chỗ, tốc độ '+d.tt*100+'%'],
  sub:[['Yêu cầu','Luyện Khí tầng '+(d.lv||1)],['Rèn tới',b?'Tẩy Tủy':'hết Luyện Cân'],['Cách rèn',b?b.ren:'Làm việc gì cũng được rèn'],['Giá','💎 '+(b?400:d.gr?3000:300)]].concat(b?[['Tẩy Tủy',b.tuy]]:[]),sec2:'✦ Thông tin',desc:d.d+' Bị động, học xong là có hiệu lực, không chiếm ô nào.',use:1,learn:1,useTxt:'📖 Lĩnh Ngộ'};
 ITEMS[id]=it;LT_SACH.push(it)}
subBadgeReady(()=>{for(const it of LT_SACH){const c=makeBook(it.def);it._img=c;try{it.icon=c.toDataURL('image/png')}catch(_){}}if(typeof charPanel!=='undefined')charPanel.refresh()});
// ===== kho, mức, chỉ số =====
// bản lưu cũ: đổi phần đã luyện (P.tr) sang mức tương ứng, chỉ số giữ nguyên
function ltDoiCu(b,v){const c=LTB[b].c;let m=0;while(m<12&&v>=c[m+1]-1e-6)m++;return m>=12?12:m+Math.max(0,v-c[m])/(c[m+1]-c[m])}
function ltKho(){let o=P.lt;if(!o||typeof o!=='object'||!o.m||!o.hoc){const T=P.tr||{},s=k=>Array.isArray(T[k])?sumA(T[k]):0;o=P.lt={v:1,m:{tay:ltDoiCu('tay',s('atk')),lung:ltDoiCu('lung',s('def')),chan:ltDoiCu('chan',s('spd'))},hoc:{}}}return o}
const ltM=k=>Math.max(0,Math.min(LT_MAX,+ltKho().m[k]||0)),ltHoc=k=>!!ltKho().hoc[k],ltNoi=(c,m)=>{const i=Math.floor(m);return i>=LT_MAX?c[LT_MAX]:c[i]+(c[i+1]-c[i])*(m-i)};
const ltGia=(k,m,hai)=>{const b=LTB[k],v=ltNoi(hai?b.c2:b.c,m);return b.u==='%/giây'?Math.round(v*1000)/1000:b.u==='%'||hai?Math.round(v*10)/10:Math.round(v)};
const ltCs=(k,hai)=>P.lv<1?0:ltGia(k,ltM(k),hai);
const ltLop=m=>{let i=0;while(i<5&&m>=LT_MOC[i]-1e-9)i++;return i};   // số lớp đã luyện xong 0..5
const ltTuy=k=>P.lv>12&&ltM(k)>=LT_MAX,ltThan=()=>P.lv<1?0:Math.min(...LT_BP.map(b=>ltLop(ltM(b.k))));
const ltTT=()=>ltHoc('luu-ly')?.5:ltHoc('bach-luyen')?.25:0;
const ltTran=k=>Math.min(Math.max(0,P.lv),ltHoc(LTB[k].cp)?LT_MAX:ltTT()?12:3);   // rèn được tới mức nào
const ltToc=k=>ltHoc(LTB[k].cp)?1:.5;
function ltMod(s){if(P.lv<1)return;s.hp+=ltCs('nguc');s.res=(s.res||0)+ltCs('dau');s.pc.mp+=ltCs('bung',1)/100;const n=ltThan()*LT_THAN_PC;s.pc.hp+=n;s.pc.def+=n}
// ===== rèn =====
const LT_NHAC={};
function ltThem(k,d){const o=ltKho(),m0=ltM(k),T=ltTran(k);if(m0>=T-1e-9){if(m0<P.lv&&m0<LT_MAX&&!LT_NHAC[k]&&d>0){LT_NHAC[k]=1;toast(LTB[k].n+' đã tới giới hạn, cần '+LT_CP[LTB[k].cp].n+' để rèn tiếp')}return}
 let m=m0,q=d;for(let i=0;i<20&&q>0&&m<T-1e-9;i++){const c=Math.floor(m+1e-9)+1,can=LT_CAN(c),thieu=(c-m)*can;if(q>=thieu){q-=thieu;m=c}else{m+=q/can;q=0}}
 if(Math.abs(m-Math.round(m))<1e-7)m=Math.round(m);o.m[k]=Math.min(T,m);const a=Math.floor(m0+1e-9),b=Math.floor(m+1e-9);if(b>a)ltLen(k,a,b)}
function ltLen(k,a,b){const B=LTB[k],hai=b>12&&B.c2,v=Math.round((ltGia(k,b,hai)-ltGia(k,a,hai))*1000)/1000,th0=ltLen.th,l0=ltLop(a),l1=ltLop(b);refreshStats();const so=v?' · '+(hai?B.cs2:B.cs)+' +'+String(v).replace('.',',')+(hai?'%':B.u||''):'';
 floats.push({x:P.x,y:P.y-165,t:1.6,s:B.n+' mức '+b+so,c:LT_C[Math.min(4,l1>l0?l1-1:l1)],big:l1>l0?1:0});SFX.play(l1>l0?'ascend':'absorb');
 if(l1>l0){const c=LT_C[l1-1];spark(P.x,P.y-60,c,16,100,.9,40);kpWave(P.x,P.y-4,150,c,{lw:9});toast(B.n+' đã xong lớp '+LT_LOP[l1-1]+(l1===5?': '+B.tuy.toLowerCase():''));
  const n=ltThan();if(n>=l1&&n>0){banner.s='Thân thành '+LT_THAN[n-1];banner.t=3.4;SFX.play('grand');kpFlash(P.x,P.y-60,260,c,.4,1);refreshStats();saveNow()}}
 if(!ltP.hidden)ltVe()}
// việc làm k được n điểm; công pháp toàn thân chia một phần cho sáu chỗ còn lại (trừ lúc ngồi thiền)
function ltRen(k,n,rieng){if(SG||DU||P.lv<1||!P.root||!(n>0))return;n*=trMul();ltThem(k,n*ltToc(k));const f=ltTT();if(f&&!rieng)for(const b of LT_BP)if(b.k!==k&&ltM(b.k)<Math.min(12,P.lv))ltThem(b.k,n*f)}
function learnLT(id){const k=id.slice(3),d=LT_CP[k];if(!d)return false;if(P.lv<(d.lv||1)){toast(d.n+' cần Luyện Khí Tầng '+(d.lv||1));return false}if(ltHoc(k)){toast('Đã lĩnh ngộ '+d.n);return false}ltKho().hoc[k]=1;for(const q in LT_NHAC)delete LT_NHAC[q];SFX.play('ascend');spark(P.x,P.y-60,'#ffe08a',14,90,.9,40);toast('Lĩnh ngộ '+d.n+(d.bp?' · '+LTB[d.bp].n+' rèn đủ tốc độ, lên được tới Tẩy Tủy':' · làm việc gì cũng rèn toàn thân'));return true}
// nguồn rèn
{const _=hurtPlayer;hurtPlayer=function(d,x,y){const a=P.hp+(P.kh||0)+(P.gShield||0),on=!SG&&!DU;_(d,x,y);const m=a-P.hp-(P.kh||0)-(P.gShield||0);if(on&&m>0){const f=m/(ST.hp+(P.lv>12&&typeof khMax==='function'?khMax():0));ltRen('nguc',Math.min(100,f*300));if(f>=.08)ltRen('dau',30);const n=ltThan();if(n&&P.ko<=0)ltAo(n)}if(ltTuy('lung'))P.kx=P.ky=0}}
{const _=boarDie;boarDie=function(k){const b=B;_(k);if(b&&!b.fake&&!SG)ltRen('dau',b.boss?120:15)}}
{const _=dash;dash=function(a){if(P.lv>12){if(!(P.dcd>0))P.ltD2=0;else if(!P.ltD2&&P.dash<=0&&ltTuy('chan')){P.dcd=0;P.ltD2=1}}const o=P.dash,d=P.dcd;_(a);if(P.dash>0&&!(o>0)&&!SG)ltRen('bung',8)}}
{const _=kpCast;kpCast=function(i,m){const a=P.mp;_(i,m);if(!SG&&P.mp<a-.5)ltRen('bung',6)}}
{const _=usePill;usePill=function(id){const r=_(id);if(r&&!SG)ltRen('tang',80,1);return r}}
{const _=plDot;plDot=function(k,t,d){return _(k,t,ltTuy('bung')?d*.5:d)}}
{const _=yTru;yTru=function(b,d,thu){if(!thu&&!SG&&b.kh>0&&wType()==='quyen'&&ltTuy('tay')){b.kh=Math.max(.01,b.kh-d*.5)}return _(b,d,thu)}}
function ltCho(){if(!ltTuy('dau')||SG||P.ltDau>t0)return false;P.ltDau=t0+30;floats.push({x:P.x,y:P.y-176,t:1.1,s:'Đầu sắt, không khựng!',c:'#ffd45a'});return true}
let ltHoi=0,ltAoT=-9;
{const _=updateStats;updateStats=function(dt){_(dt);if(SG||P.lv<1)return;if(P.med)ltRen('tang',1.5*dt,1);if(P.ko>0)return;
  if(P.hp>0&&P.hp<ST.hp&&!DU&&t0-(P.lastHurt||-99)>5)P.hp=Math.min(ST.hp,P.hp+ST.hp*ltCs('tang')/100*dt);
  if(ltTuy('nguc')&&P.hp>0&&P.hp<ST.hp*.25&&!(P.ltNg>t0)){P.ltNg=t0+120;ltHoi=5;floats.push({x:P.x,y:P.y-170,t:1.4,s:'Hộ tâm!',c:'#ffd45a',big:1});kpWave(P.x,P.y-40,130,'#ffd45a',{lw:9})}
  if(ltHoi>0){ltHoi-=dt;if(P.hp>0)P.hp=Math.min(ST.hp,P.hp+ST.hp*.04*dt)}}}
// thân hiệu: trúng đòn thì da thịt loé màu của lớp đã thành
function ltAo(n){if(t0-ltAoT<.35)return;ltAoT=t0;kpWave(P.x,P.y-46,74,LT_C[n-1],{lw:6,L:.28});kpBurst('quang',P.x,P.y-50,3+n,190,{r:26})}
// ===== bảng =====
const ltP=document.createElement('div');ltP.id='ltP';ltP.hidden=true;ltP.innerHTML='<div class="lcbox" role="dialog" aria-label="Luyện Thể"><div class="lcbar"><span class="lct r">💪 Luyện Thể <small id="ltT"></small></span><button class="lcx" id="ltX" aria-label="Đóng">✕</button></div><div class="lcbody"><div class="lthinh" id="ltH"></div><div class="ltgiua" id="ltI"></div><div class="ltben" id="ltL"></div></div></div>';document.body.appendChild(ltP);
let ltSel='tay';
// hình người: nửa phải, tự soi gương qua trục x=100
const LT_HINH={
 dau:[['M100 8C111 8 118 16 118 28C118 41 110 53 100 53C90 53 82 41 82 28C82 16 89 8 100 8Z',0],['M92 51L108 51L111 64C104 68 96 68 89 64Z',0]],
 lung:[['M112 60C122 65 134 68 145 74C138 72 124 74 112 70Z',1],['M137 98C141 110 138 128 127 143C129 128 131 112 131 103Z',1]],
 nguc:[['M102 72C114 70 130 73 138 81C140 93 134 104 122 107C113 108 105 105 102 100Z',1]],
 tay:[['M141 76C153 78 160 88 159 101C158 112 154 118 149 120C144 112 141 98 141 88Z',1],['M150 122C156 120 160 113 161 108C166 122 168 138 167 150C162 153 156 152 153 149C152 138 150 130 150 122Z',1],['M154 153C160 155 164 155 168 153C171 160 170 170 164 173C158 174 153 170 152 163Z',1]],
 bung:[['M102 106C110 111 120 110 127 107C128 122 126 136 122 150C116 157 109 161 102 162Z',1]],
 tang:[['M100 100C106 107 108 113 107 119C105 126 95 126 93 119C92 113 94 107 100 100Z',0]],
 chan:[['M102 166C110 163 118 158 124 151C131 165 133 184 129 206C126 219 121 226 116 227C109 224 104 206 102 186Z',1],['M115 231C121 230 126 226 129 220C133 234 131 252 124 268C121 271 117 271 114 268C111 254 111 242 115 231Z',1],['M113 272C118 274 122 274 125 272C128 279 136 284 137 289C132 292 117 292 112 290Z',1]]};
function ltHinh(){const lop=k=>ltLop(ltM(k));let g='<defs>'+LT_BP.map(b=>{const l=lop(b.k),c=l?LT_C[l-1]:'#6f8f8a',o=l?.5+.08*l:.16;return '<linearGradient id="ltg-'+b.k+'" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="'+(l?.75:.2)+'"/><stop offset=".35" stop-color="'+c+'" stop-opacity="'+(o+.2)+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="'+o*.7+'"/></linearGradient>'}).join('')+'<radialGradient id="lth"><stop offset="0" stop-color="'+(ltThan()?LT_C[ltThan()-1]:'#5fc4ac')+'" stop-opacity=".42"/><stop offset="1" stop-color="#1c4a45" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="140" rx="100" ry="150" fill="url(#lth)"/><circle class="kmr" cx="100" cy="112" r="92"/><circle class="kmr ltq" cx="100" cy="112" r="84" stroke-dasharray="2 9"/><ellipse cx="100" cy="290" rx="62" ry="8" fill="rgba(0,0,0,.5)"/>';
 for(const k of ['lung','dau','nguc','bung','tay','chan','tang']){const m=ltM(k),l=lop(k),c=l?LT_C[l-1]:'#7fa39c';g+='<g class="ltb'+(k===ltSel?' on':'')+' l'+l+'" data-k="'+k+'" style="--c:'+c+'">'+LT_HINH[k].map(([d,s])=>'<path d="'+d+'" fill="url(#ltg-'+k+')"/>'+(s?'<path d="'+d+'" fill="url(#ltg-'+k+')" transform="translate(200 0) scale(-1 1)"/>':'')).join('')+'</g>'}
 return '<svg viewBox="0 0 200 300" aria-label="Thân người">'+g+'</svg>'}
const ltSo=v=>String(v).replace('.',',');
function ltVe(){const b=LTB[ltSel],m=ltM(b.k),l=ltLop(m),T=ltTran(b.k),n=ltThan(),cp=LT_CP[b.cp],co=ltHoc(b.cp),hai=b.c2&&(m>=12),u=hai?'%':b.u||'',ten=hai?b.cs2:b.cs,tr=Math.floor(m+1e-9),fr=m-tr,ke=LT_MOC[Math.min(4,l)],y0=ltP.querySelector('#ltI').scrollTop;
 $('ltT').textContent=n?'Thân thành '+LT_THAN[n-1]+' · Sinh Lực, Phòng Thủ +'+n*2+'%':'Cả bảy chỗ xong '+LT_LOP[0]+' thì thành '+LT_THAN[0];$('ltH').innerHTML=ltHinh();
 const vach=LT_LOP.map((t,i)=>{const a=i?LT_MOC[i-1]:0,f=Math.max(0,Math.min(1,(m-a)/(LT_MOC[i]-a)));return '<div class="'+(i<l?'x':i===l?'d':'')+'" style="--c:'+LT_C[i]+'"><u><i style="width:'+f*100+'%"></i></u><small>'+t+'</small></div>'}).join('');
 const chan=m>=LT_MAX?'Đã viên mãn':m>=P.lv-1e-9?'Đã tới trần của '+realmName()+', lên tu vi để rèn tiếp':m>=T-1e-9?'Đã tới giới hạn, cần '+cp.n:'Mức '+(tr+1)+': '+Math.floor(fr*LT_CAN(tr+1))+' / '+LT_CAN(tr+1)+' điểm rèn';
 const G=(x)=>b.c2?(x<=12?b.cs+' +'+ltGia(b.k,x):b.cs2+' +'+ltSo(ltGia(b.k,x,1))+'%'):b.cs+' +'+ltSo(ltGia(b.k,x))+(b.u||'');
 $('ltI').innerHTML='<div class="lttop"><b style="color:'+(l?LT_C[l-1]:'#cfe0dc')+'">'+b.ic+' '+b.n+'</b><span>Mức '+tr+' / 16</span></div><div class="ltlop">'+vach+'</div><p class="ltm">'+chan+'</p>'+
  '<p class="ltc">'+(m>0?'<em>Đang có: '+G(b.c2&&m>12?m:Math.min(m,16))+'</em>':'<span>Chưa rèn</span>')+(m<LT_MAX?'<span> → xong '+LT_LOP[l]+': '+G(ke)+'</span>':'')+'</p>'+
  '<p><b>Cách rèn:</b> '+b.ren+'</p><p class="ltk'+(ltTuy(b.k)?' on':'')+'"><b>Tẩy Tủy:</b> '+b.tuy+'</p>'+
  '<div class="ltcp'+(co?' on':'')+'"><img src="'+ITEMS['lt-'+b.cp].icon+'" alt=""><span><b>'+cp.n+'</b><small>'+(co?'Đã lĩnh ngộ · rèn đủ tốc độ, tới Tẩy Tủy':'Chưa có · '+(ltTT()?'đang rèn nửa tốc độ, tới hết Luyện Cân':'đang rèn nửa tốc độ, tới hết Luyện Bì')+'. Sách ở Lão Thủ Thư')+'</small></span></div>'+
  '<div class="ltcp'+(ltTT()?' on':'')+'"><img src="'+ITEMS['lt-'+(ltHoc('luu-ly')?'luu-ly':'bach-luyen')].icon+'" alt=""><span><b>'+(ltTT()?LT_CP[ltHoc('luu-ly')?'luu-ly':'bach-luyen'].n:'Toàn thân')+'</b><small>'+(ltTT()?'Việc gì cũng rèn cả bảy chỗ, tốc độ '+ltTT()*100+'%, tới hết Luyện Cân':'Chưa có công pháp toàn thân. Sách ở Lão Thủ Thư')+'</small></span></div>';ltP.querySelector('#ltI').scrollTop=y0;
 $('ltL').innerHTML=LT_BP.map(x=>{const l=ltLop(ltM(x.k));return '<button data-k="'+x.k+'" class="'+(x.k===ltSel?'on':'')+'" style="--c:'+(l?LT_C[l-1]:'#54706b')+'"><span>'+x.n+'</span><u>'+[0,1,2,3,4].map(i=>'<i'+(l>i?' style="background:'+LT_C[i]+'"':'')+'></i>').join('')+'</u></button>'}).join('')}
function ltMo(){if(!started||!ltP.hidden)return;if(DU){toast('Đang so tài, không mở được');return}if(P.lv<1){toast('Đạt Luyện Khí Tầng 1 mới rèn được thân thể');return}charPanel.close();lcClose();toastEl.style.opacity=0;ltP.hidden=false;ltVe()}
$('ltX').addEventListener('click',()=>{ltP.hidden=true});ltP.addEventListener('pointerdown',e=>{if(e.target===ltP)ltP.hidden=true});ltP.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k){ltSel=k.dataset.k;$('ltI').scrollTop=0;SFX.play('step');ltVe()}});
let ltVT=0;{const _=updateMinimap;updateMinimap=function(...a){_(...a);if(!ltP.hidden&&performance.now()-ltVT>700){ltVT=performance.now();ltVe()}}}
refreshStats();
