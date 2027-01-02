// Bảng quản trị (thử nghiệm): chỉnh tu vi/cảnh giới, vô hạn thể lực, huỷ hồi chiêu, vô hạn Linh Khí, +9999 Linh Thạch
const ADM={sp:0,cd:0,mp:0,stone:0};
const admBtn=document.createElement('button');admBtn.id='admBtn';admBtn.setAttribute('aria-label','Quản trị');admBtn.textContent='🛠️';document.body.appendChild(admBtn);
const adm=document.createElement('div');adm.id='adm';adm.hidden=true;
adm.innerHTML=`<div class="admbox"><div class="admbar"><span>🛠️ Quản Trị</span><button class="admx" id="admX" aria-label="Đóng">✕</button></div>
<div class="admbody">
 <div class="admsec">🧘 Tu vi · Cảnh giới</div>
 <div class="admlv"><button data-a="lv-">−</button><b id="admLv"></b><button data-a="lv+">+</button></div>
 <div class="admexp"><i id="admExpFill"></i><span id="admExp"></span></div>
 <div class="admrow"><button id="admSave">💾 Lưu ngay</button></div>
 <div class="admrow"><button data-a="e100">+100</button><button data-a="e1k">+1.000</button><button data-a="e10k">+10.000</button><button data-a="efull">Đầy tầng</button></div>
 <div class="admnote" id="admNote"></div>
 <div class="admsec">🌱 Linh căn</div>
 <div class="admels" id="admEls"></div>
 <div class="admrow"><span class="admtier" id="admTier"></span><button data-a="root">Áp dụng linh căn</button></div>
 <div class="admrow"><button id="admPc">🎲 Roll lại % cảm ứng</button><button id="admPc100">💯 Mọi % = 100</button><button id="admLaw">🌀 Quy Tắc Vô</button></div>
 <div class="admrow"><button id="admKm">🧘 Thông hết kinh mạch</button><button id="admKm0">↺ Xoá kinh mạch</button></div>
 <div class="admrow"><button data-yt="xa">🐍 Gọi Bích Lân Xà</button><button data-yt="vuon">🦍 Gọi Cử Phụ</button></div>
 <div class="admrow"><button data-yt="qua">🐦‍⬛ Gọi bầy Hỏa Nha</button><button data-yt="cao">🦊 Gọi Huyễn Hồ</button></div>
 <div class="admrow"><button data-yt="nhen">🕷️ Gọi Quỷ Diện Chu</button><button data-yt="coc">🐸 Gọi Hàn Thiềm</button></div>
 <div class="admrow"><button data-yt="dieu">🦅 Gọi Cổ Điêu</button><button data-yt="bao">🐆 Gọi Lôi Giác Báo</button></div>
 <div class="admrow"><button id="admCh">⭐ 500 đá, 10 phù, đồ thử</button></div>
 <div class="admrow"><button id="admBao">🗺️ 3 Tàng Bảo Đồ + xẻng</button><button id="admBao2">🎯 Tới chỗ kho báu</button></div>
 <div class="admrow"><button id="admTc1">🌿 Yêu thú tìm thuốc</button><button id="admTc2">🥚 Kén sắp nở</button><button id="admTc3">💥 Gọi Trúc Cơ</button><button id="admTc4">🌋 Tung tuyệt kỹ</button><button id="admPt">🩸 Phản tổ</button><button id="admHg">📜 Huyền Giai</button></div><div class="admrow"><button id="admLt1">🚩 Tới lãnh thổ</button><button id="admLt2">⏫ Lên tiểu cảnh giới</button><button id="admLt3">⚔️ Hai Trúc Cơ đấu nhau</button><button id="admLt4">🏴 Cướp lãnh thổ</button></div>
 <div class="admrow"><button id="admDam">🌊 Tới Hắc Thủy Đàm</button><button id="admMac">🐉 Tới Mặc Lân Mãng</button></div>
 <div class="admsec">📜 Cốt truyện (nên dùng nhân vật thử)</div>
 <div class="admrow"><button data-c4="60">Chương bốn · Linh Căn</button><button data-c4="70">Chương năm · Luyện Thể</button></div>
 <div class="admsec">🏙️ Thiên Cơ Thành</div>
 <div class="admrow"><button id="admTct">🏙️ Vào thành ngay</button></div>
 <div class="admrow"><button id="admDg">🔨 Sảnh đấu giá</button><button id="admDg2">⏱️ Mở phiên thử sau 1 phút</button></div>
 <div class="admrow"><button id="admLuat">📋 Chép luật máy chủ</button><button id="admNk">🔓 Gỡ dấu bản sao</button></div><div class="admrow"><button id="admGy">📬 Đọc góp ý, báo lỗi</button></div>
 <div class="admrow"><button id="admPhuc">🧧 Phù Các</button><button id="admTcac">🚩 Trận Các</button></div>
 <div class="admsec">🛠️ Tuỳ chỉnh</div>
 <label class="admsw"><input type="checkbox" data-k="sp"><i></i>Vô hạn thể lực</label>
 <label class="admsw"><input type="checkbox" data-k="cd"><i></i>Huỷ hồi chiêu</label>
 <label class="admsw"><input type="checkbox" data-k="mp"><i></i>Vô hạn Linh Khí</label>
 <label class="admsw"><input type="checkbox" data-k="stone"><i></i>+9999 Linh Thạch</label>
 <div class="admrow"><button id="admHerb">🌿 +5 dược liệu</button><button id="admSeed">🌱 +5 hạt giống</button></div>
 <div class="admrow"><button id="admDp">📜 Đủ đan phương Hoàn Mỹ</button></div>
 <div class="admrow"><button id="admPq">💊 +2 đan mỗi phẩm</button><button id="admPq2">💊 Đan Nhị Phẩm</button><button id="admTuoi">🌿 Dược liệu già</button><button id="admBo">🛡️ Đồ Trúc Cơ</button><button id="admVan">🔮 Đạo Văn + Pháp Khí</button><button id="admHoa">🔥 Gọi Chân Hỏa</button><button id="admDp2">📜 Phương + vị Nhị Phẩm</button><button id="admTox">☠️ Xoá đan độc</button></div>
 <div class="admrow"><button id="admGear">⚔️ Đủ 3 bộ trang bị (mọi phẩm)</button></div>
 <div class="admrow"><button id="admForge">⚒️ Lò Rèn + Khí Đồ + nguyên liệu</button></div>
 <div class="admrow"><button id="admPhu">🧧 Phù Án + giấy, chu sa, bút, Phù Đồ</button><button id="admPhu2">🧧 +3 mỗi loại phù</button></div><div class="admrow"><button id="admPhu3">🧧 Phù Nhị → Cửu Phẩm</button></div><div class="admrow"><button id="admTran">🚩 Trận Pháp Sư + 9 trận Nhất, Nhị</button><button id="admTran2">🚩 Trận kỳ Tam → Cửu</button></div>
 <div class="admsec">✨ Thử hiệu ứng · Hư Vô</div>
 <div class="admrow"><button id="admVCine">🌀 Cảnh giác ngộ Vô</button><button id="admVAura">✨ Hào quang: <b id="admVAuraS">tắt</b></button></div>
 <div class="admrow"><button id="admVRift">⚡ Hư Vô Trảm</button><button id="admVDev">🌑 Thôn Phệ</button></div>
 <div class="admsec">⚗️ Luyện Đan Sư</div>
 <div class="admgrid" id="admLds"><button data-s="0">Chưa</button>${[1,2,3,4,5,6,7,8,9].map(s=>'<button data-s="'+s+'">'+['','Nhất','Nhị','Tam','Tứ','Ngũ','Lục','Thất','Bát','Cửu'][s]+'</button>').join('')}</div>
</div></div>`;
document.body.appendChild(adm);
function admSetLv(L){
 if(!P.root){toast('Chưa khai mở linh căn, hãy khai mở trước');return}
 L=Math.max(1,Math.min(16,L));if(L===P.lv)return;if(L>12&&P.lv<=12)P.dc=2;
 P.lv=L;P.exp=0;P.peak=0;ltKho().g=L;ltKho().hut={};refreshStats();P.hp=ST.hp;P.mp=ST.mp;SFX.play('ascend');
 floats.push({x:P.x,y:P.y-155,t:1.6,s:lvN(L),c:'#ffe08a'});
}
function admRender(){
 if(adm.hidden)return;
 setTxt(document.getElementById('admLv'),realmName());
 const need=expNeed(),f=P.root?Math.min(1,P.exp/need):0;
 document.getElementById('admExpFill').style.width=f*100+'%';
 setTxt(document.getElementById('admExp'),P.root?'Tu vi '+Math.floor(P.exp)+' / '+need:'Chưa khai mở linh căn');
 setTxt(document.getElementById('admNote'),P.root?'Linh căn: '+ROOTS[P.root.tier].n+' · '+P.root.el.map(k=>ELI[k].n+' '+rootPc(k)+'%').join(', ')+(P.law?' · Quy Tắc Vô':''):'Chỉnh cảnh giới cần khai mở linh căn trước.');
 for(const c of adm.querySelectorAll('input[data-k]'))c.checked=!!ADM[c.dataset.k];
 requestAnimationFrame(admRender);
}
adm.addEventListener('click',e=>{
 const a=e.target.closest('button[data-a]');if(!a)return;const k=a.dataset.a;if(k==='root')return;
 if(k==='lv-')admSetLv(P.lv-1);else if(k==='lv+')admSetLv(P.lv+1);
 else{if(!P.root){toast('Chưa khai mở linh căn');return}
  if(k==='efull')gainExp(Math.max(1,expNeed()-P.exp));else gainExp(k==='e100'?100:k==='e1k'?1000:10000)}
});
adm.addEventListener('change',e=>{
 const c=e.target;if(!c.dataset||!c.dataset.k)return;const k=c.dataset.k;ADM[k]=c.checked?1:0;
 if(k==='stone'){if(c.checked){invAdd(STONE_ID,9999);toast('+9999 Linh Thạch')}else{const n=Math.min(9999,invN(STONE_ID));if(n)invTake(STONE_ID,n);toast('Đã thu hồi '+n+' Linh Thạch')}charPanel.refresh()}
 else toast((c.checked?'Bật: ':'Tắt: ')+c.parentElement.textContent.trim());
});
admBtn.addEventListener('click',()=>{if(!started)return;adm.hidden=false;admRender()});
document.getElementById('admX').addEventListener('click',()=>{adm.hidden=true});
adm.addEventListener('pointerdown',e=>{if(e.target===adm)adm.hidden=true});
// áp dụng mỗi khung (gọi cuối update)
function updateAdmin(){
 setHid(admBtn,!started);
 if(ADM.sp){P.sp=spMax();P.tired=0}
 if(ADM.mp&&ST.mp>0)P.mp=ST.mp;
 if(ADM.cd){skCd=0;ES.thoCd=0;ES.amCd=0;for(const k in ES2.cd)ES2.cd[k]=0;for(const k in PCD)PCD[k]=0;if(typeof KCD!=='undefined')for(const k in KCD)KCD[k]=0}
}

// ===== chọn linh căn tự do: 1 thuộc tính Thiên, 2 Địa, 3–4 Huyền, 5–8 Hoàng, 9 Hoàn Mỹ =====
const ADM_SEL=new Set();
const tierOf=n=>n===1?'thien':n===2?'dia':n<=4?'huyen':n<=8?'hoang':n===9?'hoanmy':null;
function admEls(){
 const box=document.getElementById('admEls');
 if(!box.children.length){for(const e of ELEMS){const b=document.createElement('button');b.className='admel';b.dataset.el=e.k;b.style.setProperty('--c',e.c);
  b.innerHTML='<img src="'+withVer('assets/elements/'+e.k+'.png')+'" alt="">'+e.n;
  b.addEventListener('click',()=>{ADM_SEL.has(e.k)?ADM_SEL.delete(e.k):ADM_SEL.add(e.k);admElsSync()});box.appendChild(b)}}
 ADM_SEL.clear();if(P.root)for(const k of P.root.el)ADM_SEL.add(k);admElsSync();
}
function admElsSync(){
 for(const b of document.querySelectorAll('#admEls .admel'))b.classList.toggle('on',ADM_SEL.has(b.dataset.el));
 const n=ADM_SEL.size,t=tierOf(n),el=document.getElementById('admTier');
 el.textContent=n?(t?ROOTS[t].n+' · '+n+' thuộc tính · ×'+fmtN(n===9?5:5/n):'Chọn thuộc tính'):'Chọn thuộc tính';el.style.color=t?ROOTS[t].c:'#ff9a8a';
}
function admApplyRoot(){
 const n=ADM_SEL.size,t=tierOf(n);if(!t){toast('Hãy chọn ít nhất 1 thuộc tính');return}
 if(!P.root&&RT.st!=='ready'&&RT.st!=='card'){toast('Đang khai mở linh căn, chờ xong rồi chỉnh');return}
 const r=rootFill({tier:t,el:ELEMS.map(e=>e.k).filter(k=>ADM_SEL.has(k)),pc:Object.assign({},P.root&&P.root.pc)});   // thuộc tính đã có giữ nguyên %
 if(!P.root){P.root=r;RT.res=r;closeCard()}   // phàm nhân: bỏ qua nghi thức, nhận linh căn ngay
 else{P.root=r;for(const k in EL)if(k!=='vo'&&!r.el.includes(k))delete EL[k];refreshStats();elSig=''}
 SFX.play('ascend');toast('Linh căn: '+ROOTS[t].n+' · '+r.el.map(k=>ELI[k].n).join(', '));
 for(const k of r.el)spark(P.x,P.y-60,ELI[k].c,8,90,.9,40);
}
adm.addEventListener('click',e=>{if(e.target.closest('button[data-a=root]'))admApplyRoot()});
admBtn.addEventListener('click',()=>{if(started)admEls()});

{const need=()=>{if(P.root)return true;toast('Chưa khai mở linh căn');return false},done=s=>{refreshStats();toast(s)};
 document.getElementById('admPc').addEventListener('click',()=>{if(!need())return;P.root.pc={};rootFill(P.root);done('Cảm ứng: '+P.root.el.map(k=>ELI[k].n+' '+rootPc(k)+'%').join(', '))});
 document.getElementById('admPc100').addEventListener('click',()=>{if(!need())return;for(const k of P.root.el)P.root.pc[k]=100;done('Mọi thuộc tính 100%')});
 document.getElementById('admKm').addEventListener('click',()=>{if(!need())return;for(const m of KM)P.km[m.k]=3;done('Đã thông đủ 8 mạch')});
 document.getElementById('admCh').addEventListener('click',()=>{invAdd('ch-thach',500);invAdd('ho-khi-phu',10);invAdd('bo-sua',5);invAdd('tb-'+(P.lv>12?'huyet':'lang')+'-kiem-3',1);for(const id of wornGear())dbWear(EQUIP.indexOf(id),60);done('Nhận 500 Cường Hóa Thạch, 10 Hộ Khí Phù, 5 Bộ Đồ Sửa, một thanh kiếm Cực Phẩm; đồ đang mặc mòn 60 điểm')});
 document.getElementById('admBao').addEventListener('click',()=>{invAdd('bao-xeng',1);for(let i=1;i<=4;i++)invAdd('bd-manh-'+i,2);for(let t=0;t<3;t++)if(P.bao.length<BAO_MAX)baoMake(t);done('Nhận Xẻng Tầm Bảo, 8 mảnh, '+P.bao.length+' bản đồ')});
 document.getElementById('admBao2').addEventListener('click',()=>{const b=P.bao[0];if(!b){toast('Chưa có bản đồ');return}const go=()=>{P.x=b.x-150;P.y=b.y+20};if(scene===b.sc)go();else{goScene(b.sc);setTimeout(go,900)}done('Tới gần kho báu')});
 document.getElementById('admTc1').addEventListener('click',()=>done(tcTest('san')));document.getElementById('admTc2').addEventListener('click',()=>done(tcTest('no')));document.getElementById('admTc4').addEventListener('click',()=>done(tkTest()));document.getElementById('admPt').addEventListener('click',()=>done(ptTest()));document.getElementById('admHg').addEventListener('click',()=>done(hgTest()));for(const [i,k] of [['admLt1','toi'],['admLt2','len'],['admLt3','dau'],['admLt4','cuop']])document.getElementById(i).addEventListener('click',()=>done(ltTest(k)));let tcq=0;document.getElementById('admTc3').addEventListener('click',()=>done(tcCall(scene==='mine'?'da':['bao','cao','vuon','coc','dieu','xa','nhen','qua','heo','soi'][tcq++%10])));
 document.getElementById('admDam').addEventListener('click',()=>{damG=1;goScene('dam');done('Đang tới Hắc Thủy Đàm')});document.getElementById('admMac').addEventListener('click',()=>done(macCall()));
 document.querySelectorAll('[data-yt]').forEach(e=>e.addEventListener('click',()=>{const r=ytCall(e.dataset.yt);r?done(r):toast('Ra Hoang Dã hoặc Hắc Thủy Đàm rồi gọi')}));
 document.querySelectorAll('[data-c4]').forEach(e=>e.addEventListener('click',()=>{const n=+e.dataset.c4,L=n===60?3:4;if(!need())return;if(P.lv>6||P.lv<1){toast('Chỉ dùng cho nhân vật Luyện Khí Tầng 1 tới 6. Tạo nhân vật mới ở ô lưu khác rồi bấm lại');return}P.lv=L;P.exp=150;P.ctr=1;P.nd=n;if(n===60)P.km={};refreshStats();charPanel.close();saveNow();done('Bắt đầu '+(n===60?'chương bốn':'chương năm'))}));
 document.getElementById('admKm0').addEventListener('click',()=>{P.km={};done('Đã xoá kinh mạch')});
 document.getElementById('admLaw').addEventListener('click',()=>{if(!need())return;P.law=P.law?null:'vo';if(!P.law)delete EL.vo;done(P.law?'Đã giác ngộ Quy Tắc Vô':'Đã bỏ Quy Tắc Vô')})}
document.getElementById('admHerb').addEventListener('click',()=>{for(const it of HERBS)invAdd(it.id,5);toast('+5 mỗi loại dược liệu');charPanel.refresh()});
document.getElementById('admDp').addEventListener('click',()=>{for(const it of DL_DPS)P.dpk[it.dpOf]=[0,1,2,3,4];toast('Từ Điển Đan Phương: đủ mọi Hoàn Mỹ Đan Phương');charPanel.refresh()});
document.getElementById('admSeed').addEventListener('click',()=>{for(const it of SEEDS)invAdd(it.id,5);toast('+5 mỗi loại hạt giống');charPanel.refresh()});

// thử danh hiệu: đặt thẳng Luyện Đan Sư Nhất → Cửu Tinh (Chưa = bỏ nghề)
document.getElementById('admLds').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;const s=+b.dataset.s,d=P.prof.dan;
 d.on=1;d.star=s;d.exp=0;if(s){P.title='dan'}else if(P.title==='dan')P.title=null;titleCache={};renderTitles();
 document.querySelectorAll('#admLds button').forEach(x=>x.classList.toggle('on',x===b));
 toast(s?'Luyện Đan Sư · '+STAR_N[s]+' Tinh ('+GIAI[giaiOf(s)]+')':'Đã bỏ nghề Luyện Đan Sư')});

document.getElementById('admTuoi').addEventListener('click',()=>{const k=ALC.sel&&ITEMS['dan-'+ALC.sel].recipe||ITEMS['dan-dai-hoan'].recipe;for(const h of k)invPut(tdId(h,TD_TRAN[ITEMS[h].grade]),3);toast('+3 vị già nhất cho '+(ALC.sel?ITEMS['dan-'+ALC.sel].name:'Đại Hoàn Đan'));charPanel.refresh()});
document.getElementById('admVan').addEventListener('click',()=>toast(vThu()));document.getElementById('admBo').addEventListener('click',()=>toast(boAdm()));
document.getElementById('admHoa').addEventListener('click',()=>toast(chAdm()));
document.getElementById('admPq').addEventListener('click',()=>{for(const p of PILLS)if(!p.q2)for(const q of [0,1,2,3])invAdd(pqId(p.id,q),2);toast('+2 viên mỗi phẩm (Hạ / Trung / Thượng / Hoàn Mỹ) cho mọi đan');charPanel.refresh()});
document.getElementById('admTox').addEventListener('click',()=>{P.tox=0;P.pmUsed={};toast('Đã xoá đan độc, Hoàn Mỹ dùng lại được hiệu quả lần đầu')});

document.getElementById('admSave').addEventListener('click',()=>saveNow(1));
document.getElementById('admForge').addEventListener('click',()=>{if(typeof FG_SETS==='undefined')return;invAdd('lo-ren',1);invAdd('lks-book',1);for(const s of FG_SETS)for(const p of FG_P)invAdd('kdt-'+s+'-'+p,4);for(const id of new Set(FG_SETS.flatMap(s=>FG_P.flatMap(p=>Object.keys(FG_MAT[s][p])))))invAdd(id,30);toast('Nhận Lò Rèn, sách Luyện Khí Sư, mỗi món 4 Tàn Đồ, mỗi nguyên liệu ×20');charPanel.refresh()});
document.getElementById('admGear').addEventListener('click',()=>{for(const it of GEARS)invAdd(it.id,1);toast('Nhận đủ 3 bộ trang bị, mỗi món 4 phẩm');charPanel.refresh()});

// thử hiệu ứng Hư Vô (xem được cả khi chưa giác ngộ Vô)
{const $a=id=>document.getElementById(id),close=()=>{adm.hidden=true},front=()=>({x:P.x+(V[P.dir][0]<0?-80:80),y:P.y+V[P.dir][1]*40,sc:1});
 const syncA=()=>{$a('admVAuraS').textContent=hasVoid()?'có Vô':VS.force?'bật':'tắt'};syncA();
 $a('admVCine').addEventListener('click',()=>{close();setTimeout(voidCine,250)});
 $a('admVAura').addEventListener('click',()=>{if(hasVoid()){toast('Đã giác ngộ Vô, hào quang luôn bật');return}VS.force=!VS.force;syncA()});
 $a('admVRift').addEventListener('click',()=>{close();let n=0;const t=front(),go=()=>{voidRift(t);if(++n<3)setTimeout(go,550)};setTimeout(go,250)});
 $a('admVDev').addEventListener('click',()=>{close();setTimeout(()=>voidDevour(front(),1),250)});
 admBtn.addEventListener('click',syncA)}

{const $a=id=>document.getElementById(id);
 $a('admTran').addEventListener('click',()=>toast(trAdm()));$a('admTran2').addEventListener('click',()=>toast(trAdm2()));
 $a('admPhu').addEventListener('click',()=>{if(typeof PHU_DEF==='undefined')return;invAdd('phu-an',1);for(const g of PH_PAPER)invAdd(g.id,20);invAdd('phu-chusa',40);for(let t=1;t<=3;t++)invAdd('phu-but-'+t,1);for(const d of PHU_DEF)invAdd('pdt-'+d.k,4);charPanel.refresh();toast('Đã thêm Phù Án, 20 tờ mỗi loại giấy, 40 chu sa, 3 bút, 4 Tàn Phù Đồ mỗi loại')});
 $a('admPhu2').addEventListener('click',()=>{if(typeof PHU_DEF==='undefined')return;const m=phMaker();for(const d of PHU_DEF)if(!d.gift)invAdd(phuId(d.k,2,m.p,m.s),3);charPanel.refresh();toast('Đã thêm 3 lá Thượng Phẩm mỗi loại phù, đúng tu vi hiện tại')});
 $a('admPhu3').addEventListener('click',()=>{for(const k of ['hoa','loi','dinh','ho'])for(let p=2;p<=9;p++)invPut(phuId(k,2,p,0),2);charPanel.refresh();toast('Đã thêm Hỏa, Lôi, Định Thân, Kim Cang từ Nhị tới Cửu Phẩm, mỗi loại 2 lá')})}
// Bản beta: nút Quản Trị ẩn với mọi người. Chạm nhãn phiên bản 7 lần rồi nhập mã thì hiện trên máy này; chạm 7 lần nữa thì ẩn và tắt hết tuỳ chỉnh.
{const QT_K='tt-qt',QT_H='62f6e10651be48ff67afeb3e1e01833da7e285eb2a3c1dda9476a7d056b5b548',nho=v=>{try{if(v===undefined)return localStorage.getItem(QT_K);v?localStorage.setItem(QT_K,v):localStorage.removeItem(QT_K)}catch(_){return null}},hien=v=>{admBtn.style.display=v?'':'none';if(!v){adm.hidden=true;for(const k in ADM)ADM[k]=0;for(const i of adm.querySelectorAll('input[data-k]'))i.checked=false}};
 hien(nho()===QT_H);let n=0,t=0;const V=document.getElementById('ver');V.style.pointerEvents='auto';
 V.addEventListener('click',async()=>{const w=performance.now();n=w-t<900?n+1:1;t=w;if(n<7)return;n=0;if(nho()===QT_H){nho('');hien(0);toast('Đã ẩn Quản Trị');return}
  const m=prompt('Nhập mã');if(!m)return;let h='';try{h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m.trim().toLowerCase())))].map(b=>b.toString(16).padStart(2,'0')).join('')}catch(_){}if(h===QT_H){nho(QT_H);hien(1);toast('Đã mở Quản Trị trên máy này')}else toast('Mã không đúng')})}
