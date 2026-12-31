// CÔNG PHÁP HUYỀN GIAI. Bấm một lần: vận chiêu, chiêu treo sẵn trên trời; bấm lần nữa hoặc 💥 thì tung, ↩ thì thu hồi.
// Treo càng lâu càng mạnh: đủ HG_TU giây được +30%. Hệ của chiêu là hệ đang Nhập Thể lúc tung; đang Dung Linh thì hai hệ cùng ra, ×1,2; không Nhập Thể thì khí trắng, còn 500/700.
// Tổng một lần tung (Nhập Môn, trúng đủ): 700% Tấn Công khi Nhập Thể, 500% khí trắng, 840% khi Dung Linh. Sách rơi từ yêu thú đã phản tổ, lĩnh ngộ tốn 3 Tổ Huyết.
const HG_TU=3,HG_TREO={'bang-son':5,'truong-ha':10,'xa-nhat':10,'bach-quyen':5,'doan-khong':5,'ba-vuong':5},HG_TRANG=5/7,HG_DL=1.2,HG_HUYET=3,HG_LV=14,HG_TAM=560;
const HG_M={'bang-son':'bs','truong-ha':'th','xa-nhat':'xn','bach-quyen':'bq','doan-khong':'dk','ba-vuong':'bv','bat-hoang':'bh','that-tinh':'tt','long-du':'ld','hoi-trieu':'vn','truy-anh':'ta','bat-cuc':'bc'},HG_R={'bang-son':240,'truong-ha':210,'xa-nhat':200,'bach-quyen':170,'doan-khong':170,'ba-vuong':170},HG2={'bach-quyen':1,'doan-khong':1,'ba-vuong':1};
const HGI={},hgI=(k,el)=>{const n='hg-'+HG_M[k]+'-'+(el||'trang');return HGI[n]||(HGI[n]=tuSan(loadImg('fx/'+n+'.webp')))};
const HG_C={kim:'#ffd24a',moc:'#7fe07a',thuy:'#4aa8ff',hoa:'#ff7a2a',tho:'#e8a04a',bang:'#9fe8ff',loi:'#b46eff',quang:'#ffeca0',am:'#8a4aff',trang:'#e8f0ff'};
const HT={'bat-hoang':4,'that-tinh':7,'long-du':4,'hoi-trieu':6,'truy-anh':6,'bat-cuc':3};   // Trung Phẩm: số thức, xem huyen-giai3.js
const hgHat=el=>!el?'quang':el==='loi'?'dien':NV[el]&&NV[el].h||'quang';
let HGS=null,HGA=0,HGX=false;P.hgL=0;   // HGS: chiêu đang treo {k,i,t,tu,x,y,h,ph}; P.hgL: đang ở trên không, khóa đi lại và ra đòn
const hgE=()=>{if(HGS&&HGS.E0)return HGS.E0;const n=NH&&NH.t>=NT_LE?NH:null;return [n?n.k:'',n&&n.k2||'']},hgMp=()=>Math.round(nhMp()*3),hgGiu=()=>Math.round(nhMp()*.8);
{const HB=loadImg('items/book-huyen.webp');const D=[
 {k:'bang-son',n:'Băng Sơn Liệt Địa',w:['Băng','Sơn','Liệt','Địa'],wt:'quyen',ic:89,cd:36,rg:HG_TAM,ink:'#e8dcff',eff:'Nhảy lên không, dồn lực vào cánh tay, kéo cần để chọn chỗ. Tung: nắm đấm khổng lồ giáng xuống ×360%, đất sụp ba tầng, tám khe nứt phun trào ×160%, dư chấn ×80%, đất cháy 5 giây ×100%',desc:'Quyền chưa ra, khí thế đã đè cong cây cỏ. Quyền vừa hạ, núi đã cúi đầu.'},
 {k:'truong-ha',n:'Kiếm Khí Trường Hà',w:['Kiếm','Khí','Trường','Hà'],wt:'kiem',ic:90,cd:38,rg:HG_TAM,ink:'#dce8ff',eff:'Nghìn kiếm khí nối thành sông trên đầu, vẫn đi lại và đánh thường được. Tung: sông kiếm đổ xuống cuốn trôi ×360%, mưa kiếm ×220%, kiếm trận cắm đất 6 giây ×120%',desc:'Kiếm khí ba vạn dặm, gom lại thành một dòng sông treo ngược giữa trời.'},
 {k:'xa-nhat',n:'Xạ Nhật Thần Thương',w:['Xạ','Nhật','Thần','Thương'],wt:'thuong',ic:91,cd:40,rg:HG_TAM,ink:'#ffe8c8',eff:'Ném thương xuyên mặt trời, vầng dương treo trên đầu, vẫn đi lại và đánh thường được. Tung: thần thương giáng xuống ×420% và làm choáng, sóng xung kích ×120%, thương cắm đất 8 giây ×160%',desc:'Xưa có người giương cung bắn rụng chín mặt trời. Nay chỉ cần một thương.'},
 {k:'bach-quyen',n:'Bách Quyền Quy Nhất',w:['Bách','Quyền','Quy','Nhất'],wt:'quyen',ic:92,cd:36,rg:620,ink:'#ffe0c8',eff:'Đứng tấn dồn lực vào hai nắm tay, kéo cần để xoay hướng, chịu đòn chỉ mất một nửa. Tung: mười hai lượt mưa quyền ×264%, trăm quyền nhập làm một xuyên thẳng ×340% và làm choáng, chấn nổ ×96%',desc:'Trăm quyền là hư, một quyền là thật. Khi trăm quyền về một, hư thật đều vỡ.'},
 {k:'doan-khong',n:'Nhất Kiếm Đoạn Không',w:['Nhất','Kiếm','Đoạn','Không'],wt:'kiem',ic:93,cd:38,rg:760,ink:'#d8e4ff',eff:'Tay đặt lên chuôi, trời đất lặng đi, kéo cần để xoay hướng, chịu đòn chỉ mất một nửa. Tung: một vệt kiếm dài 860, kẻ trên đường kiếm khựng lại; nửa nhịp sau không gian tách đôi ×520% và làm choáng, rồi vỡ vụn ×180%',desc:'Kiếm đã về vỏ, trời mới biết mình vừa bị chém.'},
 {k:'ba-vuong',n:'Bá Vương Xung Trận',w:['Bá','Vương','Xung','Trận'],wt:'thuong',ic:95,cd:40,rg:620,ink:'#ffd8b0',eff:'Ghì thương lấy đà, kéo cần để xoay hướng, chịu đòn chỉ mất một nửa. Tung: hóa chiến mã lao thẳng tới 620, không bị đánh trúng, húc và cuốn theo mọi kẻ trên đường ×360%, mặt đất nứt phun theo sau ×160%, nhát đâm cuối ×180%',desc:'Một người, một thương, một ngựa. Thiên quân vạn mã đều phải tránh đường.'}];
 for(const d of D){d.hg=1;d.grade='Huyền Giai Hạ Phẩm';d.minLv=HG_LV;d.price=60000;d.T=.5;Object.defineProperty(d,'mp',{get:hgMp,enumerable:true});const it=kpItem(d);
  it.type='Công Pháp Huyền Giai · '+WT_N[d.wt];it.icon='assets/items/book-huyen.webp';it.sell=6000;it.sub=[['Vũ khí',WT_N[d.wt]],['Cảnh giới cần','Trúc Cơ Trung Kỳ'],['Lĩnh ngộ tốn','🩸 '+HG_HUYET+' Tổ Huyết'],['Hồi chiêu',d.cd+' giây · thu hồi chỉ 6 giây'],['Uy lực','700% khi Nhập Thể · 500% khí trắng · 840% khi Dung Linh'],['Treo chiêu','đủ '+HG_TU+' giây: +30%, tối đa '+HG_TREO[d.k]+' giây'],['Uy áp',HG2[d.k]?'khí thế ép quanh thân 3 đợt, áp chế kẻ dưới cảnh giới':'đất lún 3 đợt, áp chế yêu thú dưới cảnh giới']];
  it.desc=d.desc+' Chiêu đổi theo hệ đang Nhập Thể. Bấm một lần để vận chiêu, bấm lần nữa để tung, hoặc thu hồi lấy lại 70% Linh Khí.';
  KPX[d.k]={ev:[],fn(){},sp:()=>null,rg:HG_TAM};KP_EV[d.k]=[];KP_AIM[d.k]=['pos',HG_TAM,HG_R[d.k]]}
 const _m=makeKBook;makeKBook=function(d){if(!d.hg||!HB.naturalWidth)return _m(d);const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(HB,0,0,256,256);g.save();g.translate(152,82);g.rotate(-.26);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1c0f30';g.font='bold 19px "Noto Serif","Times New Roman",serif';d.w.forEach((w,i)=>g.fillText(w,0,(i-1.5)*21));g.restore();drawSubBadge(g,d.grade);return c};
 if(HB.complete&&HB.naturalWidth)subBadgeReady(kpBooks);else HB.addEventListener('load',()=>subBadgeReady(kpBooks),{once:true})}
{const _l=learnKP;learnKP=function(id){const d=ITEMS[id]&&ITEMS[id].def;if(!d||!d.hg)return _l(id);if(id in P.kp.learned)return _l(id);const can=cpFree()?0:d.huyet||HG_HUYET;
 if(P.lv<d.minLv){toast(d.n+' cần Trúc Cơ '+(d.hg===2?'Hậu':'Trung')+' Kỳ mới lĩnh ngộ được');return false}if(invN('to-huyet')<can){toast('Lĩnh ngộ '+d.n+' cần '+can+' Tổ Huyết, đang có '+invN('to-huyet'));return false}
 const lv=d.minLv;d.minLv=0;let ok;try{ok=_l(id)}finally{d.minLv=lv}if(ok){invTake('to-huyet',can);banner.s='Huyền Giai · '+d.n;banner.t=3.2;shake(6,.5)}return ok}}
// sách: yêu thú phản tổ chết mới rơi (Hậu Kỳ 20%, Đỉnh Phong 35%; chưa có bộ nào thì gấp đôi)
const HG_ROI=[.2,.35],HT_ROI=.15;   // rơi trùng được, để dành cho giao dịch
function hgRoi(b){if(typeof htRoi==='function')htRoi(b);const A=KPS.filter(i=>i.def.hg===1&&(!i.def.an||hasEls(i.def))),N=A,co=A.some(i=>i.id in P.kp.learned||invN(i.id));if(!N.length)return;if(Math.random()>HG_ROI[(b.tg||0)>=3?1:0]*(co?1:2))return;const W=N.filter(i=>i.def.wt===wType()),it=W.length&&Math.random()<.6?W[(Math.random()*W.length)|0]:N[(Math.random()*N.length)|0];DROPS.push({id:it.id,n:1,x:b.x,y:b.y+6,vx:RA(-60,60),vy:30,z:0,vz:420,t:0});floats.push({x:b.x,y:b.y-180,t:2.6,s:'Huyền Giai xuất thế: '+it.name+'!',c:'#d8b0ff',big:1})}
// ===== vận chiêu, thu hồi, tung =====
const hgNut=document.createElement('div');hgNut.id='hgNut';hgNut.hidden=true;hgNut.innerHTML='<button id="hgThu">↩ Thu hồi</button><button id="hgTung">💥 Tung chiêu</button>';document.body.appendChild(hgNut);
hgNut.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const q=e.target.id;if(q==='hgThu')hgThu();else if(q==='hgTung')hgTung()});
function hgTen(s,nho,c){TKN.innerHTML='<small>'+nho+'</small><b>'+s+'</b>';TKN.style.setProperty('--c',c);TKN.classList.remove('on');void TKN.offsetWidth;TKN.classList.add('on','hg');clearTimeout(tkNt);tkNt=setTimeout(()=>TKN.classList.remove('on'),1900)}
const hgHe=E=>E[1]?EL_N[E[0]]+' × '+EL_N[E[1]]+' · Dung Linh':E[0]?EL_N[E[0]]:'Khí trắng';
function hgVan(i,d,id){
 if(paused||P.lock||P.hvS||P.hvb||P.nhG>0||P.ko>0||P.hurt>0||P.ks||P.dash>0||FD.to)return;if(duKhoa()||acKhoa(3))return;if(!FIGHT()){toast('Nơi yên ổn, không cần vận Huyền Giai');return}
 if(d.wt!==wType()){toast(d.n+' cần '+WT_N[d.wt]+(d.wt==='quyen'?' · tháo vũ khí ra':' · trang bị '+WT_N[d.wt]));return}if(P.fly||P.flh>0){toast('Đang ngự kiếm, hạ xuống mới vận được Huyền Giai');return}
 if((KCD[d.k]||0)>0){toast(d.n+' đang hồi, chờ '+Math.ceil(KCD[d.k])+' giây');return}const m=d.mp;if(P.mp<m){toast('Linh Khí không đủ (cần '+m.toLocaleString('vi')+')');return}
 P.mp-=m;setMed(0);P.atk=0;P.cq=0;P.rec=0;const E=hgE();for(const e of ['',...E])hgI(d.k,e);const b=hgGan(P.x,P.y);
 HGS={k:d.k,d,i,id,m,t:0,tu:0,h:0,ph:'treo',x:b?b.x:P.x+Math.cos(DIRANG[P.dir])*220,y:b?b.y:P.y+Math.sin(DIRANG[P.dir])*170,ox:P.x,oy:P.y,b,ps:.55};if(d.k==='bang-son'){HGS.x=P.x;HGS.y=P.y;P.hgL=1;dust(P.x,P.y,14,0,0,170,2);kpWave(P.x,P.y-4,190,HG_C[E[0]||'trang'],{lw:14});}
 hgTen(d.n,'Huyền Giai · '+hgHe(E),HG_C[E[0]||'trang']);SFX.play('voidOpen');shake(5,.6);if(HG2[d.k])hg2Van(HGS);if(coDich())duGui('hv',d.k,E[0],E[1],soR(HGS.x),soR(HGS.y),EQUIP[2]||'');if(d.k!=='bang-son'&&!HG2[d.k])for(let j=0;j<8;j++)tcCrk(P.x+Math.cos(j*.785)*150,P.y+Math.sin(j*.785)*95,60);hgNut.hidden=false}
const hgGan=(x,y)=>{if(TGT.lock&&TGT.b&&TGT.b.st!=='dead'&&Math.hypot(TGT.b.x-P.x,TGT.b.y-P.y)<HG_TAM*1.1)return TGT.b;let r=null,m=HG_TAM;for(const b of BOARS){if(b.st==='dead'||b.hid)continue;const d=Math.hypot(b.x-x,b.y-y);if(d<m){m=d;r=b}}return r};
function hgDat(){if(walkOK(P.x,P.y,0))return;for(let k=0;k<120;k++){const a=k*2.4,r=k*8,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r*.8;if(walkOK(x,y,0)){P.x=x;P.y=y;return}}P.x=HGS?HGS.ox:P.x;P.y=HGS?HGS.oy:P.y}
function hgXoa(){if(!HGS)return;hgDat();HGS=null;P.hgL=0;P.hgG=0;if(!SG)hgNut.hidden=true}
// đối thủ ở gần đang treo hoặc tung chiêu: camera mình cũng lùi ra để thấy trọn
function hgXaN(){if(SG)return false;for(const D of soDich()){const G=D.G;if(!G||!G.M)continue;const q=G.s[SO_I.HGS],a=G.s[SO_I.KPR],g=gP(G);if((q||a.some(e=>e.k==='hg'&&e.t-(e.no||0)<1.7))&&Math.hypot(g.x-P.x,g.y-P.y)<900)return true}return false}
// camera lùi xa từ lúc vận chiêu tới hết cú nổ
function hgXa(){return !SG&&(HGS||KPR.some(e=>e.k==='hg'&&e.t-(e.no||0)<1.7))}
function hgThu(vi){const S=HGS;if(!S||S.ph!=='treo')return;if(!SG&&coDich())duGui('hu');P.mp=Math.min(ST.mp,P.mp+Math.round(S.m*.7));KCD[S.k]=ADM&&ADM.cd?0:6;const c=HG_C[hgE()[0]||'trang'];kpWave(P.x,P.y-60,170,c,{lw:9});kpBurst(hgHat(hgE()[0]),P.x,P.y-S.h-70,26,260,{r:70});floats.push({x:P.x,y:P.y-170,t:1.4,s:vi||'Thu hồi, trả lại 70% Linh Khí',c:'#cfe8ff'});SFX.play('absorb');
 if(S.k==='bang-son'){S.ph='ha';S.th=0;if(!SG)hgNut.hidden=true}else hgXoa()}
function hgTung(man){const S=HGS;if(!S||S.ph!=='treo')return;if(S.t<.35){S.hen=1;return}
 if(HG2[S.k])hg2Chot(S,man);else if(man&&man.dist){S.x=(S.k==='bang-son'?S.x:P.x)+Math.cos(man.a)*man.dist*(S.k==='bang-son'?.6:1);S.y=(S.k==='bang-son'?S.y:P.y)+Math.sin(man.a)*man.dist*(S.k==='bang-son'?.6:1)}
 const E=hgE(),m=(E[0]?1:HG_TRANG)*(E[1]?HG_DL:1)*(1+.3*S.tu);S.E=E;const goc=S.a0!==undefined?S.a0:Math.atan2(S.y-P.y,S.x-P.x);if(SG)SG.nh=S.k;else{KCD[S.k]=ADM&&ADM.cd?0:S.d.cd*(kpStage(S.id)===4?.85:1);kpAddExp(S.id,4*ngoF());hgNut.hidden=true;if(coDich())duGui('ht',soR(S.x),soR(S.y),soR3(S.tu),soR3(goc),E[0],E[1])}if(!SG)hgTen(S.d.n,hgHe(E)+(S.tu>=1?' · tụ đủ thế':''),HG_C[E[0]||'trang']);SFX.play('perfect');shake(6,.3);
 const e={k:'hg',hk:S.k,t:0,x:S.x,y:S.y,E,m,tu:S.tu,n:{},a:goc,hits:new Map(),step:HG_STEP[S.k],draw:HG_VE[S.k],g:HG_DAT[S.k]};if(S.k==='bang-son'){S.ph='giang';S.th=0;S.h0=S.h;S.e=e}else if(HG2[S.k])hg2Tung(S,e);else HGS=null;
 KPR.push(e);e.km=kpDmgMul(S.k);e.kbs=1;HGP.k=S.k;HGP.t=.5}
let HGP={k:'',t:0};   // dáng đứng lúc vừa tung
// một vùng nổ: sát thương + dấu ấn của hệ
function hgNo(e,x,y,R,mul,o={}){let n=0;each(b=>{if(o.chi?b!==o.chi:o.lan?!hg2Trong(e,b,o.lan,R):Math.hypot(b.x-x,(b.y-y)*1.32)>R+boarR(b)*.6)return;if(o.mot){const c=e.hits.get(b)||0;if(c>=o.mot)return;e.hits.set(b,c+1)}n++;const E=o.el!==undefined?[o.el]:e.E;kHit(b,mul*e.m,{kb:o.kb||8,stun:(o.stun||0)+(o.to&&E.includes('loi')?.5:0)+(o.to&&E.includes('tho')?.3:0),heavy:o.to,pier:E.includes('kim')?.25:0,after:(b,dm)=>{for(const q of E){if(q==='hoa')b.burn={t:4,dps:Math.max(1,dm*.04),tk:0};else if(q==='bang'&&o.to&&!b.boss){b.frz=.8;b.frz0=.8;b.stun=Math.max(b.stun||0,.8)}else if(q==='quang'&&o.to)blind(b,1.5);else if(q==='am')P.hp=Math.min(ST.hp,P.hp+dm*.03);else if(q==='thuy'&&b.x!==undefined&&!b.boss)b.kb=Math.max(b.kb||0,.3)}}})});if(o.to&&e.E.includes('moc')&&n)P.hp=Math.min(ST.hp,P.hp+ST.hp*.04);return n}
const hgLan=(e,k,T,f)=>{if(!e.n[k]&&e.t>=T){e.n[k]=1;f()}},hgMau=(e,i=0)=>HG_C[e.E[i&&e.E[1]?1:0]||'trang'];
const HG_STEP={
 'bang-son'(e,dt){if(!e.no)return !!HGS||e.t<1;const u=e.t-e.no;const lan=(k,T,f)=>{if(!e.n[k]&&u>=T){e.n[k]=1;f()}};
  lan('a',0,()=>{hgNo(e,e.x,e.y,240,3.6,{to:1,kb:46,stun:.6});hgChan(e,300,16)});
  for(let r=0;r<3;r++)lan('r'+r,.12+r*.13,()=>{shake(6,.2);SFX.play('crack');hgNo(e,e.x,e.y,190+r*105,.8,{mot:2,kb:6});for(let i=0;i<8;i++){const a=i*.785+.2+(r%2)*.12,x=e.x+Math.cos(a)*(150+r*105),y=e.y+Math.sin(a)*(150+r*105)*.68;e.phun=e.phun||[];e.phun.push([x,y,u,(i+r)%2]);tcCrk(x,y,80,a);kpBurst(hgHat(e.E[(i+r)%2&&e.E[1]?1:0]),x,y-20,5,260,{r:30})}});
  lan('d',.95,()=>{hgNo(e,e.x,e.y,330,.8,{kb:16});kpWave(e.x,e.y,560,hgMau(e,1),{lw:15,L:.6});shake(8,.4)});
  for(let i=0;i<5;i++)lan('t'+i,1.4+i,()=>hgNo(e,e.x,e.y,235,.2,{kb:1}));return u<6.8},
 'truong-ha'(e,dt){const L=760,u=Math.min(1,e.t/.9),c=Math.cos(e.a),s=Math.sin(e.a);
  for(let i=0;i<8;i++)hgLan(e,'l'+i,.44+i*.125,()=>{each(b=>{const dx=b.x-e.x,dy=b.y-e.y,al=dx*c+dy*s,sd=Math.abs(dx*s-dy*c);if(al>-L/2-30&&al<Math.min(L/2,-L/2+L*u+40)&&sd<100+boarR(b)*.6){kHit(b,.45*e.m,{kb:2,pier:e.E.includes('kim')?.25:0,after:(b,dm)=>{if(e.E.includes('hoa'))b.burn={t:3,dps:Math.max(1,dm*.1),tk:0};if(e.E.includes('am'))P.hp=Math.min(ST.hp,P.hp+dm*.03)}});if(!b.boss&&b.st!=='dead'&&b.st!=='tk'){const ox=b.x,oy=b.y;b.x+=c*22;b.y+=s*22;resolve(b,ox,oy,1)}}});shake(4,.16);if(i%2)SFX.play('swing',1.2);const q=-L/2+L*Math.min(1,u);tcCrk(e.x+c*q,e.y+s*q,90,e.a);kpBurst(hgHat(e.E[0]),e.x+c*q,e.y+s*q-26,14,420,{r:70})});
  hgLan(e,'m',.72,()=>{hgNo(e,e.x,e.y,210,2.2,{to:1,kb:26,stun:.4});hgChan(e,250,13)});
  for(let i=0;i<6;i++)hgLan(e,'t'+i,1.7+i,()=>hgNo(e,e.x,e.y,215,.2,{kb:1}));return e.t<7.6},
 'xa-nhat'(e,dt){hgLan(e,'a',.34,()=>{hgNo(e,e.x,e.y,200,4.2,{to:1,kb:30,stun:1.2});hgChan(e,300,17)});
  hgLan(e,'b',.95,()=>{hgNo(e,e.x,e.y,330,1.2,{kb:40});kpWave(e.x,e.y,600,hgMau(e,1),{lw:17,L:.6});shake(9,.4);SFX.play('crack')});
  for(let i=0;i<8;i++)hgLan(e,'t'+i,1.5+i,()=>{hgNo(e,e.x,e.y,245,.2,{kb:1});kpWave(e.x,e.y-6,245,hgMau(e,i%2),{lw:7,L:.5})});return e.t<9.6}};
function hgChan(e,R,s){const el=e.E[0];PTS.nhay=Math.max(PTS.nhay,.8);PTS.b=PTS.b||null;hitStop(.12);shake(s,.8);SFX.play('voidBurst');SFX.play('hitH');for(let i=0,n=tuNhe()?2:4;i<n;i++)kpWave(e.x,e.y-4,R*.8+i*R*.45,i%2?'#ffffff':hgMau(e,i&2),{lw:11-i*2,L:.4+i*.1});kpBurst(hgHat(el),e.x,e.y-30,70,820,{r:150});kpBurst('da',e.x,e.y-20,26,640,{r:120});if(e.E[1])kpBurst(hgHat(e.E[1]),e.x,e.y-30,46,700,{r:140});kpFlash(e.x,e.y-40,R*1.1,hgMau(e),.22);for(let i=0,n=tuNhe()?5:9;i<n;i++)tcCrk(e.x+Math.cos(i*.52*12/n)*RA(120,R),e.y+Math.sin(i*.52*12/n)*RA(80,R*.66),95,i*.52*12/n);dust(e.x,e.y,22,0,0,240,2);if(typeof tcBreak==='function')tcBreak(e.x,e.y,R*.7)}
function hgTick(dt){
 if(SG){hgBong(dt);return}
 {const g=HGS||tuDinh();HGA+=((g?htCo()?.5:.9:0)-HGA)*Math.min(1,dt*(g?4:2.6))}if(HGA<.01)HGA=0;if(HGP.t>0)HGP.t-=dt;const S=HGS;const xa=hgXa()||hgXaN();if(xa)tkG=Math.min(tkG,(hgXa()?htCo()?.72:hg2Co()?.6:.55:.62)+(tuNhe()?.08:0));else if(HGX&&!BOARS.some(b=>b.st==='tk'))tkG=1;HGX=!!xa;if(!S)return;
 if(P.ko>0||!FIGHT()||FD.to||P.lock||P.hvS||P.hvb||wType()!==S.d.wt){hgXoa();return}
 S.t+=dt;const E=hgE();if(S.ps>0)S.ps-=dt;
 if(S.k==='bang-son'){P.hgL=1;P.dash=0;P.atk=0;P.moving=false;
  if(S.ph==='treo'){S.h=175*nvE(S.t/.5)+Math.sin(S.t*2.6)*6*Math.min(1,S.t);if(S.tu>.3&&Math.random()<dt*7*S.tu)shake(1+2*S.tu,.12);P.safe=Math.max(P.safe||0,.2);
   let vx=joy.x+held.right-held.left,vy=joy.y+held.down-held.up;const n=Math.hypot(vx,vy);if(n>.12){S.tay=1;const q=Math.min(1,n)/n;vx*=q*430;vy*=q*430}else{vx=vy=0;const b=!S.tay&&S.t<.7&&hgGan(P.x,P.y);if(b){const dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy);if(d>10){const v=Math.min(330,d*5);vx=dx/d*v;vy=dy/d*v}}}
   let x=P.x+vx*dt,y=P.y+vy*dt;const dx=x-S.ox,dy=y-S.oy,D=Math.hypot(dx,dy);if(D>HG_TAM){x=S.ox+dx/D*HG_TAM;y=S.oy+dy/D*HG_TAM}P.x=S.x=Math.max(60,Math.min(W-60,x));P.y=S.y=Math.max(90,Math.min(H-60,y));if(vx||vy)P.dir=dir8(vx,vy)}
  else{S.th+=dt;P.safe=Math.max(P.safe||0,.25);const u=Math.min(1,S.th/(S.ph==='giang'?.44:.4));S.h=(S.h0||175)*(1-u**2.4)+(S.ph==='giang'?46*Math.sin(Math.min(1,u*2)*3.14):0);
   if(S.ph==='giang'){P.x+=(S.x-P.x)*u;P.y+=(S.y-P.y)*u}if(u>=1){const e=S.e;S.h=0;if(e){e.x=P.x;e.y=P.y;e.no=Math.max(.001,e.t)}else dust(P.x,P.y,8,0,0,90,1.2);hgXoa();P.safe=Math.max(P.safe||0,.45)}return}}
 else if(HG2[S.k]){if(hg2Tick(S,dt))return}
 else{const b=S.b=S.b&&S.b.st!=='dead'&&!S.b.hid&&BOARS.includes(S.b)&&Math.hypot(S.b.x-P.x,S.b.y-P.y)<HG_TAM*1.15?(TGT.lock&&TGT.b&&TGT.b.st!=='dead'?TGT.b:S.b):hgGan(P.x,P.y);const X=b?b.x:P.x+Math.cos(DIRANG[P.dir])*240,Y=b?b.y:P.y+Math.sin(DIRANG[P.dir])*190,q=Math.min(1,dt*7);S.x+=(X-S.x)*q;S.y+=(Y-S.y)*q}
 const tu=S.tu;S.tu=Math.min(1,S.t/HG_TU);if(tu<1&&S.tu>=1){floats.push({x:P.x,y:P.y-S.h-190,t:1.5,s:'Tụ đủ thế! +30%',c:'#ffe08a',big:1});kpWave(P.x,P.y-S.h-60,230,HG_C[E[0]||'trang'],{lw:12});SFX.play('perfect');shake(4,.3)}
 if(S.k!=='bang-son'&&!HG2[S.k]&&!ACP.length&&Math.random()<dt*9)tcCrk(P.x+RA(-280,280),P.y+RA(-190,190),RA(45,80));if(Math.random()<dt*26){const a=RA(0,TAU),r=RA(120,300);spark(P.x+Math.cos(a)*r,P.y+Math.sin(a)*r*.6,HG_C[E[0]||'trang'],1,30,.8,-90)}if(S.tu>=1&&Math.random()<dt*5)shake(2,.12);
 P.mp-=hgGiu()*dt;if(P.mp<=0){P.mp=0;hgThu('Cạn Linh Khí, chiêu tan!');return}if(S.hen&&S.t>=.35){hgTung();return}
 if(S.t>=HG_TREO[S.k]){if(hgGan(P.x,P.y))hgTung();else hgThu('Hết sức giữ chiêu, đã thu hồi')}}
{const _=kpCast;kpCast=function(i,man){const id=P.kp.eq[i],d=id&&ITEMS[id]&&ITEMS[id].def;if(HGS){if(d&&d.k===HGS.k){hgTung(man);return}if(P.hgL||P.hgG||d&&d.hg)return}if(d&&d.hg){if(started&&!SG)hgVan(i,d,id);return}return _(i,man)}}
// ===== bóng của đối thủ: nghe tin rồi diễn lại =====
function hgNhan(e){const k=e[0],N=(i,a=-1e5,b=1e5)=>soSo(e[i],a,b,0),H=v=>EL_KEYS.includes(v)&&v!=='vo'?v:'';
 if(k==='hv'){const d=KPD[e[1]],id='kp-'+e[1];if(!d||!d.hg||!(id in P.kp.learned))return;if(d.wt!==wType()){const v=e[6]||null;if(v&&!(ITEMS[v]&&/^[a-z0-9-]{2,40}$/.test(v)))return;EQUIP[2]=v;syncWeapon();if(d.wt!==wType())return}   // vừa đổi vũ khí, hồ sơ chưa kịp cập nhật
 const E0=[H(e[2]),H(e[3])];for(const q of ['',...E0])hgI(d.k,q);P.ks=null;P.atk=P.rec=P.dash=0;KPR=KPR.filter(e=>e.k!=='hg'||e.t>.1);HGS={k:d.k,d,i:0,id,m:0,t:0,tu:0,h:0,ph:'treo',x:N(4),y:N(5),nx:N(4),ny:N(5),ox:P.x,oy:P.y,ps:.55,E0};if(d.k==='bang-son')P.hgL=1;if(HG2[d.k])hg2Van(HGS);SFX.play('voidOpen');shake(4,.4);return}
 const S=HGS;if(!S||S.ph!=='treo')return;if(k==='hu'){hgThu();return}if(k==='hx'){S.nx=N(1);S.ny=N(2);S.E0=[H(e[3]),H(e[4])];for(const q of S.E0)hgI(S.k,q);return}
 if(k==='ht'){S.x=S.nx=N(1);S.y=S.ny=N(2);S.tu=N(3,0,1);S.a0=N(4,-7,7);S.E0=[H(e[5]),H(e[6])];S.t=Math.max(S.t,.4);hgTung()}}
function hgBong(dt){if(HGP.t>0)HGP.t-=dt;const S=HGS;if(!S)return;S.t+=dt;if(S.ps>0)S.ps-=dt;if(P.ko>0||S.t>HG_TREO[S.k]+3){hgXoa();return}
 if(HG2[S.k]){hg2Bong(S,dt);return}
 if(S.ph==='treo'){S.tu=Math.min(1,S.t/HG_TU);if(S.k==='bang-son'){P.hgL=1;P.moving=false;S.h=175*nvE(S.t/.5)+Math.sin(S.t*2.6)*6;S.x=P.x;S.y=P.y}else{const q=Math.min(1,dt*7);S.x+=(S.nx-S.x)*q;S.y+=(S.ny-S.y)*q}}
 else{S.th+=dt;const u=Math.min(1,S.th/(S.ph==='giang'?.44:.4));S.h=(S.h0||175)*(1-u**2.4)+(S.ph==='giang'?46*Math.sin(Math.min(1,u*2)*3.14):0);if(u>=1){const e=S.e,x=S.x,y=S.y;if(e){e.x=x;e.y=y;e.no=Math.max(.001,e.t)}hgXoa()}}}
let hgGui=0;function hgBao(dt){const S=HGS;if(!S||S.ph!=='treo'||!coDich()||(hgGui-=dt)>0)return;hgGui=.25;const E=hgE(),k=[soR(S.x/8),soR(S.y/8),E].join();if(k!==S.gui){S.gui=k;duGui('hx',soR(S.x),soR(S.y),E[0],E[1])}}
{const _=updateKP;updateKP=function(dt){hgTick(dt);if(!SG)hgBao(dt);return _(dt)}}
{const _=switchScene;switchScene=function(to){if(HGS)hgXoa();HGA=0;return _(to)}}
{const _=cast2;cast2=function(...a){if(!SG&&(P.hgL||P.hgG))return;return _(...a)}}
{const _=updateKPBtns;updateKPBtns=function(){_();KB.forEach((b,i)=>{const id=P.kp.eq[i],d=id&&ITEMS[id].def;setCls(b,'treo',!!(HGS&&d&&d.k===HGS.k&&HGS.ph==='treo'))})}}
{const _=tkName;tkName=function(...a){TKN.classList.remove('hg');_(...a)}}
// camera ngước lên trời và ẩn khung mục tiêu khi chiêu đang treo hoặc đang giáng
let HGV=0;{const _=camUpdate;camUpdate=function(dt){HGV+=((hgXa()?hg2Co()||htCo()?.25:1:0)-HGV)*Math.min(1,dt*3);if(HGV<.01){HGV=0;return _(dt)}const y=P.y,o=62*HGV;P.y-=o;try{return _(dt)}finally{P.y=y}}}
{const _=drawTargetHUD;drawTargetHUD=function(){if(hgXa()&&!htCo())return;return _.apply(this,arguments)}}
{const _=pkZ;pkZ=function(){return _()+(HGS?HGS.h:0)}}
// ===== vẽ =====
const HG_N=448;
function hgO(k,el,c,x,y,S,a,o={}){const im=hgI(k,el);if(a<=0||!im.complete||!im.naturalWidth||tuNgoai(x,y,S*Math.max(1,o.sx||1,o.sy||1)))return;const im_=tuNho(im),N_=im_===im?HG_N:HG_N/2;ctx.save();ctx.globalAlpha=Math.min(1,a)*(el?1:.8);ctx.translate(x,y);if(o.r)ctx.rotate(o.r);ctx.scale((o.fx?-1:1)*(o.sx||1),(o.fy?-1:1)*(o.sy||1));const ay=o.ay===undefined?.5:o.ay;ctx.drawImage(im_,c*N_+1,1,N_-2,N_-2,-S/2,-S*ay,S,S);if(o.sang&&el&&el!=='am'&&!tuNhe()){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a)*o.sang;ctx.drawImage(im_,c*N_+1,1,N_-2,N_-2,-S/2,-S*ay,S,S)}ctx.restore()}
const hgHai=(E,f)=>{f(E[0],1,0);if(E[1]&&tuNhe()<2)f(E[1],.62,1)};
{const _=sprite;sprite=function(x,y,f,bob,sx,sy){if((!HGS&&!(HGP.t>0))||P.bongTat||P.ko>0)return _(x,y,f,bob,sx,sy);const S=HGS,ks=P.ks,k=S?S.k:HGP.k,t=S?S.t:0;let q=null;
 if(HG2[k])q=hg2Dang(S,k);else if(HT[k])q=HGP.q;else if(k==='bang-son')q=S?{k:'hau-tho',t:S.ph==='giang'?.5:S.ph==='ha'?.8:.25,T:.95}:{k:'hau-tho',t:.55+(.5-HGP.t)*.7,T:.95};else if(!ks&&P.atk<=0&&P.dash<=0&&(S?S.ps>0:HGP.t>0)){const u=S?(.55-S.ps)/.55:(.5-HGP.t)/.5;q=k==='truong-ha'?{k:'thien-loi',t:u*1.35,T:1.4}:{k:'phi-thuong',t:u*.7,T:.75}}
 if(S&&!S.lai&&(HG2[k]||k==='bang-son'&&S.ph!=='giang'))S.va=[x,y,f,bob,sx,sy];const mat=k==='bang-son'&&S&&S.ph!=='giang',d0=P.dir;if(mat)P.dir='down';
 if(q){P.ks=Object.assign({a:DIRANG[P.dir],ev:0,hit:new Set()},q)}const h=S?S.h:0;try{if(h>2){ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y,44,15,0,0,7);ctx.fill();ctx.restore()}return _(x,y-h,f,bob,sx,sy)}finally{P.ks=ks;P.dir=d0}}}
// nắm đấm nằm sau lưng người, vẽ theo thứ tự chiều sâu
{const _=visObjs;visObjs=function(){const o=_();if(SG)return o;const them=ve=>{const S=HGS;if(S&&S.k==='bang-son'){if(S.ph==='giang')o.push({y:P.y+1,f:()=>ve(()=>hgDam(S))});else o.push({y:P.y-1,f:()=>ve(()=>hgKhiThe(S))},{y:P.y+1,f:()=>ve(()=>hgTay(S))})}else if(S&&HG2[S.k])o.push({y:P.y-1,f:()=>ve(()=>hg2Sau(S))},{y:P.y+1,f:()=>ve(()=>hg2Truoc(S))})};them(f=>f());for(const D of soVeDS())if(D.G&&D.G.M)voi(D.G,()=>them(f=>voi(D.G,f)));return o}}
// nắm đấm khổng lồ chỉ hiện khi đã tung: bung ra từ tay rồi giáng xuống
function hgDam(S){if(S.ph!=='giang')return;const E=S.E||hgE(),k=nvE(S.th/.2),Z=(560+120*S.tu)*(.1+.9*k),y=P.y-Math.max(0,S.h-150*nvE(S.th/.28))+10;glow(hexRgb(HG_C[E[0]||'trang']),P.x,y-Z*.4,Z*.62,Z*.7,.45);hgHai(E,(el,q,i)=>hgO(S.k,el,0,P.x,y,Z*(i?1.07:1),q*Math.min(1,S.th*14),{ay:.91,fx:i,sang:.3}))}
// ===== tụ lực vào cánh tay đang giơ =====
const HG_TAY=()=>[-33,109,-14,72];   // lúc tụ lực luôn quay mặt ra: [nắm tay x, cao, vai x, cao]
function hgKhiThe(S){const u=S.tu,A=(S.ph==='ha'?Math.max(0,1-S.th*3):1)*Math.min(1,S.t*2.5),E=hgE(),c=HG_C[E[0]||'trang'],c2=E[1]?HG_C[E[1]]:c,X=P.x,Y=P.y-S.h,G=gfxFx();if(A<=0)return;
 glow(hexRgb(c),X,Y-62,95+70*u,130+90*u,(E[0]?.3+.3*u:.18+.14*u)*A);ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(let i=0,n=[12,18,26][G];i<n;i++){const v=(t0*(1.1+.9*u)+i*.618)%1,o=((i*37)%100/50-1),x=X+o*(46+26*u)*(1-.35*v),y=Y+6-v*(170+110*u),l=(26+50*u)*Math.sin(v*3.14);ctx.strokeStyle='rgba('+hexRgb(i%3?(i%2?c:c2):'#ffffff')+','+(.28+.4*u)*A*Math.sin(v*3.14)+')';ctx.lineWidth=2+u*2.4;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.sin(t0*7+i)*7,y-l*.5,x+o*4,y-l);ctx.stroke()}
 for(let i=0;i<3;i++){const v=(t0*.85+i/3)%1,r=60+v*(200+150*u);ctx.strokeStyle='rgba('+hexRgb(c)+','+(.5+.3*u)*(1-v)*A+')';ctx.lineWidth=(5+5*u)*(1-v)+1;ctx.beginPath();ctx.ellipse(X,P.y,r,r*AC_E,0,t0*2+i,t0*2+i+4.6);ctx.stroke()}ctx.restore();
 if(S.k==='bang-son'){const [a,b]=HG_TAY(),fx=X+a,fy=Y-b;glow(hexRgb(c),fx,fy,60+(E[0]?75:35)*u,60+(E[0]?75:35)*u,(E[0]?.6+.3*u:.45+.2*u)*A);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const z=t0*.5+i*.449,l=(55+85*u)*(1+.25*Math.sin(t0*9+i*2.7));ctx.fillStyle='rgba('+hexRgb(i%3===0?'#ffffff':i%2?c:c2)+','+(.16+.26*u)*A+')';ctx.beginPath();ctx.moveTo(fx+Math.cos(z-.09)*14,fy+Math.sin(z-.09)*14);ctx.lineTo(fx+Math.cos(z)*l,fy+Math.sin(z)*l);ctx.lineTo(fx+Math.cos(z+.09)*14,fy+Math.sin(z+.09)*14);ctx.fill()}ctx.restore();if(E[0])hgHai(E,(el,z,i)=>hgCau(el,fx,fy,(86+80*u)*(i?.8:1),.85*A*z,i))}
 // đá vụn bị khí thế nhấc khỏi mặt đất (đất chưa nứt)
 for(let i=0;i<[7,11,16][G];i++){const a=i*2.399,r=90+(i*53)%170,v=(t0*(.35+.25*u)+i*.381)%1,x=X+Math.cos(a)*r,y=P.y+Math.sin(a)*r*AC_E-v*(60+150*u),z=(3+(i*7)%6)*(1+.4*u);ctx.save();ctx.globalAlpha=A*Math.sin(v*3.14);ctx.translate(x,y);ctx.rotate(t0*1.5+i);ctx.fillStyle='#4a3826';ctx.beginPath();ctx.moveTo(-z,-z*.5);ctx.lineTo(-z*.2,-z);ctx.lineTo(z,-z*.4);ctx.lineTo(z*.7,z*.8);ctx.lineTo(-z*.6,z*.7);ctx.closePath();ctx.fill();ctx.fillStyle='#8a7050';ctx.beginPath();ctx.moveTo(-z,-z*.5);ctx.lineTo(-z*.2,-z);ctx.lineTo(z,-z*.4);ctx.lineTo(0,0);ctx.closePath();ctx.fill();ctx.restore()}}
// linh lực quấn quanh nắm tay: vòng nguyên tố xoay (lôi vẽ tia chớp vì ảnh lôi có nền đen)
// tụ lực: linh lực khắp người dồn hết vào tay, vỏ nguyên tố quanh thân mờ dần
function hgDon(){const S=HGS;return S&&(S.k==='bang-son'||HG2[S.k])&&S.ph==='treo'?1-.85*Math.min(1,S.t/.6):1}
function hgCau(el,x,y,s,a,i){if(el==='loi'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineJoin='round';const g=t0*18|0;for(let n=0;n<6;n++){const z=n*1.047+(hashJ(g*7+n*31+i*5)-.5)*1.4;ctx.beginPath();ctx.moveTo(x,y);for(let k=1;k<=5;k++){const r=s*.62*k/5,o=(hashJ(g*13+n*17+k*41+i)-.5)*s*.2;ctx.lineTo(x+Math.cos(z)*r-Math.sin(z)*o,y+Math.sin(z)*r+Math.cos(z)*o)}ctx.strokeStyle='rgba(168,110,255,'+a*.55+')';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,'+a+')';ctx.lineWidth=1.6;ctx.stroke()}ctx.restore();return}
 if(el==='bang')return nvO(el,1,0,x,y,s*1.1,a,t0*1.3);nvO(el,(t0*9|0)%(el==='tho'||el==='moc'||el==='hoa'?3:4),2,x,y,s*1.35,a,t0*(i?-3.2:2.6))}
const hashJ=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
function hgTay(S){const u=S.tu,A=(S.ph==='ha'?Math.max(0,1-S.th*3):1)*Math.min(1,S.t*2.5),E=hgE(),c=HG_C[E[0]||'trang'],c2=E[1]?HG_C[E[1]]:'#ffffff',[a,b,p,q]=HG_TAY(),X=P.x+a,Y=P.y-S.h-b,VX=P.x+p,VY=P.y-S.h-q,G=gfxFx(),n1=Math.sin(t0*13);if(A<=0)return;
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 // linh khí bốn phía xoáy vào nắm tay
 for(let i=0,n=[16,26,38][G];i<n;i++){const v=(t0*(.9+.8*u)+i*.618)%1,z=Math.min(1,v+.13),f=w=>{const r=(210+80*u)*Math.pow(1-w,1.25),g=(i*i*1.7+i*.9)+w*3.2;return [X+Math.cos(g)*r,Y+Math.sin(g)*r*.82]},m=f(v),k=f(z);ctx.strokeStyle='rgba('+hexRgb(i%4===0?'#ffffff':i%2?c:c2)+','+(.35+.45*u)*A*Math.min(1,v*4)+')';ctx.lineWidth=1.6+2.6*v*(1+u);ctx.beginPath();ctx.moveTo(m[0],m[1]);ctx.lineTo(k[0],k[1]);ctx.stroke()}
 // dòng lực chạy dọc cánh tay, từ vai lên nắm tay
 const dx=X-VX,dy=Y-VY,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;for(let k=0;k<3;k++){ctx.strokeStyle='rgba('+hexRgb(k===2?'#ffffff':k?c2:c)+','+(.55+.4*u)*A+')';ctx.lineWidth=(k===2?1.6:4)*(1+.6*u);ctx.beginPath();for(let i=0;i<=10;i++){const v=i/10,w=Math.sin(v*9-t0*16+k*2.1)*(5+4*u)*(1-v*.5);ctx[i?'lineTo':'moveTo'](VX+dx*v+nx*w,VY+dy*v+ny*w)}ctx.stroke()}ctx.restore();
 for(let i=0;i<3;i++)glow(hexRgb(c),VX+dx*i/2,VY+dy*i/2,13+7*u,13+7*u,(.35+.25*u)*A);
 // quả cầu lực trên nắm tay
 const R=11+11*u+1.5*n1;glow(hexRgb(c),X,Y,R*1.9,R*1.9,(.5+.2*u)*A);if(E[0])hgHai(E,(el,z,i)=>hgCau(el,X,Y,(50+34*u)*(i?.8:1),A*z,i));
 ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,Y,1,X,Y,R);g.addColorStop(0,'rgba(255,255,255,'+(.7+.3*u)*A+')');g.addColorStop(.4,'rgba('+hexRgb(c)+','+.65*A+')');g.addColorStop(1,'rgba('+hexRgb(c)+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,R,0,7);ctx.fill();
 ctx.restore();
 // vẽ lại cánh tay và nắm đấm đè lên quầng sáng để thấy rõ tay đang giơ
 if(S.va&&!S.lai){S.lai=1;ctx.save();ctx.beginPath();ctx.rect(X-13,Y-14,25,50);ctx.clip();try{sprite(...S.va)}finally{ctx.restore();S.lai=0}}
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';glow(hexRgb(c),X,Y,16+5*n1,16+5*n1,(.22+.2*u)*A);
 for(let i=0;i<8;i++){const z=t0*.7+i*.785,l=R*(1.6+1.1*u+.35*Math.sin(t0*11+i*2));ctx.strokeStyle='rgba('+hexRgb(i%2?c:c2)+','+(.25+.45*u)*A+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X+Math.cos(z)*R*1.1,Y+Math.sin(z)*R*1.1);ctx.lineTo(X+Math.cos(z)*l,Y+Math.sin(z)*l);ctx.stroke()}
 if(u>.33)for(let i=0;i<(u>.8?3:u>.6?2:1);i++){const z=R*(1.7+.55*i);ctx.save();ctx.translate(X,Y);ctx.rotate(.5-i*.55);ctx.strokeStyle='rgba('+hexRgb(i%2?c2:c)+','+(.5+.4*u)*A+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,z*1.25,z*.42,0,t0*(5+i),t0*(5+i)+4.7);ctx.stroke();ctx.restore()}ctx.restore()}
{const _=drawKPGround;drawKPGround=function(){
 if(HGA>0&&!SG){const w=VIEW.x1-VIEW.x0;tuNen(NVS.k&&NVS.toi>.05?(NVS.mau||NV[NVS.k].t).slice(0,3).join():'3,1,10',[[0,.22],[.2,.22],[1,1]],P.x,P.y-60,w*.56,HGA*.8)}
 _();if(SG)return;hgVong();for(const D of soVeDS())if(D.G&&D.G.M&&D.G.s[SO_I.HGS])voi(D.G,hgVong)}}
function hgVong(){const S=HGS;if(!S||S.ph!=='treo')return;if(HG2[S.k]){hg2Vong(S);return}const E=hgE(),c=HG_C[E[0]||'trang'],c2=E[1]?HG_C[E[1]]:'#ffffff',R=HG_R[S.k],u=Math.min(1,S.t*3);ctx.save();ctx.translate(S.x,S.y+acSau(S.x,S.y));ctx.scale(1,.72);
 ctx.fillStyle='rgba('+hexRgb(c)+','+(.12+.07*Math.sin(t0*7))+')';ctx.beginPath();ctx.arc(0,0,R*u,0,7);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=4;ctx.globalAlpha=.9;ctx.setLineDash([26,16]);ctx.lineDashOffset=-t0*60;ctx.beginPath();ctx.arc(0,0,R*u,0,7);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=9;ctx.strokeStyle=S.tu>=1?'#ffe9a0':c2;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(0,0,R*u+14,-Math.PI/2,-Math.PI/2+S.tu*TAU);ctx.stroke();ctx.lineWidth=2;ctx.globalAlpha=.6;for(let i=0;i<3;i++){const a=t0*.8+i*2.094;ctx.beginPath();ctx.moveTo(Math.cos(a)*R*.86*u,Math.sin(a)*R*.86*u);ctx.lineTo(Math.cos(a+2.094)*R*.86*u,Math.sin(a+2.094)*R*.86*u);ctx.stroke()}ctx.restore()}
function hgSong(k,E,X,Y,n,S,a,A,pha){   // dòng sông kiếm: ghép nhiều đoạn, đoạn chẵn lật dọc cho liền dòng, mũi kiếm luôn xuôi dòng
 const B=S*.72;ctx.save();ctx.translate(X,Y);ctx.rotate(a);if(Math.cos(a)<0)ctx.scale(1,-1);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*B+pha%(B*2)-B,al=A*Math.min(1,Math.max(0,1.15-Math.abs(x)/(n*B*.5)));hgHai(E,(el,q,j)=>hgO(k,el,1,x,(i%2?S*.06:-S*.06)+(j?S*.12*Math.sin(t0*3+i):0),S,al*q,{fy:i%2,sang:.22+.12*Math.sin(t0*8+i)}))}ctx.restore()}
{const _=drawKP;drawKP=function(){const S=HGS;if(S&&S.ph==='treo'&&S.k!=='bang-son'&&!HG2[S.k]){const E=hgE(),c=HG_C[E[0]||'trang'],u=nvE(S.t/.8);
  if(S.k==='truong-ha'){const Y=Math.max(P.y-330,VIEW.y0+150)+Math.sin(t0*1.4)*10;glow(hexRgb(c),P.x,Y,520,150,.32*u);sdTreo(S,E,P.x,Y);
   const n=3+Math.floor(S.tu*4);for(let i=0;i<n;i++){const o=i-(n-1)/2,x=P.x+o*62,y=P.y-190+Math.abs(o)*13+Math.sin(t0*3+i*1.9)*15,a=Math.atan2(S.y-60-y,S.x-x)+Math.sin(t0*2.3+i*2.4)*.12;hgO(S.k,E[i%2&&E[1]?1:0],0,x,y,128,u,{r:a,fy:Math.cos(a)<0,sang:.25})}}
  else{const Z=(300+130*S.tu)*u,Y=Math.max(P.y-370,VIEW.y0+Z*.5+6)+Math.sin(t0*1.7)*8;glow(hexRgb(c),P.x,Y,Z*1.15,Z*1.1,(.45+.2*S.tu)*u);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const a=t0*.35+i*.628;ctx.fillStyle='rgba('+hexRgb(i%2&&E[1]?HG_C[E[1]]:c)+','+(.07+.08*S.tu)*u+')';ctx.beginPath();ctx.moveTo(P.x,Y);ctx.lineTo(P.x+Math.cos(a-.07)*Z*1.9,Y+Math.sin(a-.07)*Z*1.9);ctx.lineTo(P.x+Math.cos(a+.07)*Z*1.9,Y+Math.sin(a+.07)*Z*1.9);ctx.fill()}ctx.restore();
   if(S.t<.7){const v=S.t/.7;hgO(S.k,E[0],0,P.x,P.y-60-(P.y-60-Y)*v,190,1,{fy:1,sang:.3})}hgHai(E,(el,q,i)=>hgO(S.k,el,1,P.x,Y,Z*(i?1.1:1),u*q*(i?.7:1),{fx:i,sang:.2+.16*Math.sin(t0*6)}))}}
 _()}}
const hgTan=(t,a,b)=>t<a?1:Math.max(0,1-(t-a)/(b-a));
const HG_DAT={
 'bang-son'(e){if(!e.no)return;const u=e.t-e.no;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),640*nvE(u/.25),q*hgTan(u,5.4,6.7),{ay:.64,fx:i,sang:.16+.12*Math.sin(t0*5)}))},
 'truong-ha'(e){if(e.t<.7)return;const u=e.t-.7;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),560*nvE(u/.25),q*hgTan(u,5.8,6.8),{ay:.64,fx:i,sang:.16+.12*Math.sin(t0*5)}))},
 'xa-nhat'(e){if(e.t<.34)return;const u=e.t-.34;glow(hexRgb(hgMau(e)),e.x,e.y,320,200,.4*hgTan(u,8,9.2))}};
const HG_VE={
 'bang-son'(e){if(!e.no)return;const u=e.t-e.no;let dem=0;for(const [x,y,T,j] of e.phun||[]){const v=u-T;if(v>.75||tuNhe()&&dem++%2)continue;const el=e.E[j&&e.E[1]?1:0];hgO(e.hk,el,2,x,y+acSau(x,y)*.8,300,hgTan(v,.4,.75),{ay:.88,troi:nvE(v/.18),sang:.3})}
  if(u<1){hgHai(e.E,(el,q,i)=>hgO(e.hk,el,1,e.x,e.y+24,760*(.62+.38*nvE(u/.2)),q*hgTan(u,.5,1),{ay:.88,fx:i,sang:.35*hgTan(u,.05,.4)}))}},
 'truong-ha'(e){const t=e.t,L=760,c=Math.cos(e.a),s=Math.sin(e.a);
  if(t<1.75){const u=Math.min(1,t/.9),A=hgTan(t,1.35,1.75),S=400,B=S*.66,n=4;ctx.save();for(let i=-2;i<n;i++){const p=-L/2+(i+.5)*B,hd=-L/2-500+(L+500)*u;if(p>hd+B*.5)continue;const xa=Math.max(0,-L/2-p+60)/320,h=xa*230,al=A*Math.min(1,(hd-p)/B+.9)*(i<0?.8:1);hgHai(e.E,(el,q,j)=>hgO(e.hk,el,1,e.x+c*p,e.y+s*p-46-h,S*(j?1.06:1),al*q,{r:e.a+(i<0?.5*(c<0?-1:1):0),fy:(i&1)!==(c<0?1:0)?1:0,sang:.35}))}ctx.restore();
   for(let i=0;i<14;i++){const v=((t*2.3+i*.137)%1),p=-L/2+L*v,o=((i*47)%150)-75;if(p>-L/2+L*u)continue;hgO(e.hk,e.E[i%2&&e.E[1]?1:0],0,e.x+c*p-s*o,e.y+s*p+c*o-44,150,A*Math.sin(v*3.1416),{r:e.a,fy:c<0,sang:.3})}}
  if(t>.4&&t<.76)for(let i=0;i<9;i++){const v=Math.min(1,Math.max(0,(t-.4-(i%3)*.04)/.26));hgO(e.hk,e.E[i%2&&e.E[1]?1:0],0,e.x+(i-4)*42+60*(1-v),e.y-20-(i%2)*30-620*(1-v),190,1,{r:1.62,sang:.35})}
  if(t>=.72&&t<1.75){const u=t-.72;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,2,e.x,e.y+22,760*(.62+.38*nvE(u/.2)),q*hgTan(u,.5,1),{ay:.88,fx:i,sang:.35*hgTan(u,.05,.4)}))}},
 'xa-nhat'(e){const t=e.t;if(t<.36){const v=(t/.34)**2;glow(hexRgb(hgMau(e)),e.x,e.y-760*(1-v)-150,150,320,.7);hgHai(e.E,(el,q,i)=>hgO(e.hk,el,0,e.x+(i?10:0),e.y+10-900*(1-v),470,q,{ay:.92,sang:.4}));return}
  const u=t-.34;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x+(i?14:0),e.y,(520+(i?20:0))*nvE((u+.05)/.2),q*hgTan(u,8,9.2),{ay:.72,fx:i,sang:.14+.14*Math.sin(t0*5)}));
  if(u<1.1){const A=hgTan(u,.55,1.1),w=.8+.35*nvE(u/.15)-.5*Math.max(0,u-.6);hgHai(e.E,(el,q,i)=>{const im=hgI(e.hk,el);if(im.complete&&im.naturalWidth){ctx.save();ctx.globalAlpha=A*q*.95;const S=720*w;ctx.drawImage(im,2*HG_N+HG_N*.2,2,HG_N*.6,HG_N*.16,e.x-S*.3,e.y+20-S*.88-1400,S*.6,1400+S*.02);ctx.restore()}hgO(e.hk,el,2,e.x,e.y+20,720*w,A*q,{ay:.88,fx:i,sang:.4*hgTan(u,.05,.5)})})}}};
function hgTest(){for(const k in BDCP)if(!bdCo(k)&&!invN('bd-'+k))invPut('bd-'+k,1);for(const i of TP2)if(!(i.id in P.tp.learned)&&!invN(i.id))invPut(i.id,1);for(const i of KPS)if(i.def.hg&&!(i.id in P.kp.learned)&&!invN(i.id))invPut(i.id,1);if(invN('to-huyet')<60)invPut('to-huyet',60-invN('to-huyet'));return 'Đã nhận đủ sách Huyền Giai và 60 Tổ Huyết'}
kpButtons();
// nạp sẵn ảnh của bộ đang trang bị theo linh căn, tránh khựng lần tung đầu
{const _=kpButtons;kpButtons=function(){_();for(const id of P.kp.eq){const d=id&&ITEMS[id]&&ITEMS[id].def;if(d&&d.an)anTai(d.k);else if(d&&d.hg)for(const e of ['',...(P.root&&P.root.el||[])])if(HG_C[e]||!e)hgI(d.k,e)}}}
