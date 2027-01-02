// Màn hình Đại Hội Đấu Giá: phòng chờ (giờ mở, gửi đồ, đồ của tôi) và sảnh đấu giá. Luật ở dai-hoi.js.
const dhP=document.createElement('div');dhP.id='dhP';dhP.hidden=true;document.body.appendChild(dhP);
const DHU={t:0,k:'',loi:'',tab:'hoi',chon:'',n:1,g:0,iv:0,kq:'',ban:0,mat:[]};
const dhTien=n=>Math.round(n).toLocaleString('vi'),dhQ=s=>dhP.querySelector(s),dhTen=q=>{const it=ITEMS[q.o.id];return it.name+(q.o.n>1?' ×'+q.o.n:'')},dhCho=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),p=v=>String(v).padStart(2,'0');return d?d+' ngày '+h+' giờ':h?h+':'+p(m)+':'+p(s%60):m+':'+p(s%60)};
const dhLuc=mo=>new Date(mo).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',weekday:'long',day:'2-digit',month:'2-digit'});
function dhVao(){if(!started||!dhP.hidden)return;if(P.med)setMed(0);for(const h in held)held[h]=0;P.lock=1;toastEl.style.opacity=0;dhP.style.backgroundImage='url("'+withVer('assets/ui/dau-gia.webp')+'")';dhP.hidden=false;document.body.classList.add('dhmo');DHU.k='';DHU.loi='';const T=dhTTn();DHU.tab='hoi';dhKhung();if(!DHU.iv)DHU.iv=setInterval(dhDongHo,200);dhMat(1);dhThu()}
function dhRa(){if(dhP.hidden)return;dhP.hidden=true;document.body.classList.remove('dhmo');dhP.innerHTML='';$('dhSo').hidden=true;P.lock=0;clearInterval(DHU.iv);DHU.iv=0;dhMat(0);eatClick();saveNow()}
// ai đang ngồi trong sảnh
function dhMat(vao){if(!MANG.T||!MANG.uid)return;if(DHU.ph){for(const f of DHU.off||[])f();DHU.off=[];mangXoa('dgm/'+DHU.ph+'/'+MANG.uid);DHU.ph='';DHO.mat={}}if(!vao||!DHO.p||!dhCo())return;const p=DHU.ph=DHO.p,r='dgm/'+p;MANG.T.roi(r+'/'+MANG.uid);MANG.T.dat(r+'/'+MANG.uid,P.name).catch(()=>{});DHU.off=['child_added','child_removed'].map(ev=>MANG.T.nghe(r,ev,(k,v)=>{if(ev==='child_added')DHO.mat[k]=v;else delete DHO.mat[k]},()=>{}))}
const dhSanh=()=>{const T=dhTTn();return !!T&&T.st!=='het'&&dhGio()>=DHO.mo-6e4};
// ===== khung =====
function dhKhung(){const s=dhSanh()&&DHU.tab==='hoi';DHU.s=s;DHU.k='';dhP.classList.toggle('phong',!s);
 const tab='<div class="dhTab">'+[['hoi','Đại Hội'],['gui','Gửi đồ'],['cua','Đồ của tôi']].map(a=>'<button data-tab="'+a[0]+'"'+(DHU.tab===a[0]?' class="on"':'')+'>'+a[1]+'</button>').join('')+'</div>';
 dhP.innerHTML='<div class="dhT">'+(s?'<b>Đại Hội Đấu Giá</b>':tab)+'<span class="g"></span><span class="d"></span><button class="x" aria-label="Rời đi">✕</button></div>'+(s?'<div class="dhC" style="background-image:url(&quot;'+withVer('assets/ui/cd-chuong-quy.webp')+'&quot;)"></div><div class="dhQ"></div><div class="dhM"></div><div class="dhG"></div><div class="dhL"></div><div class="dhB"><i></i></div><div class="dhN"></div>':'<div class="dhV"></div>');
 dhDau();if(s)dhDongHo();else dhVe()}
function dhDau(){const e=dhQ('.dhT .d');if(e)setTxt(e,'💎 '+dhTien(stoneN()))}
function dhVe(){if(dhP.hidden||DHU.s)return;dhDau();DHU.tab==='hoi'?dhVeHoi():DHU.tab==='gui'?dhVeGui():dhVeCua()}
const dhVeLai=()=>{if(!dhP.hidden&&!DHU.s&&DHU.tab!=='gui')dhVe()};
// phòng chờ
function dhVeHoi(){const V=dhQ('.dhV'),k=dhKe(),S=DHO.S,T=dhTTn();
 if(!dhCo()){V.innerHTML='<div class="dhGio"><p><b>Cần đăng nhập Google</b></p><p>'+(MANG.uid&&MANG.g?'Nhân vật này chưa lưu được lên tài khoản nên chưa dự được.':'Đồ và linh thạch qua tay nhiều người nên nhân vật phải được lưu trên tài khoản. Vào Cài Đặt → Về menu → Đăng nhập.')+'</p></div>';return}
 if(S&&T.st==='het'){V.innerHTML='<div class="dhGio"><p>Phiên vừa rồi đã xong.</p><div class="ht">'+Object.keys(S.l).map(x=>{const q=S.l[x],r=DHO.gia[x];return '<div><img src="'+withVer(ITEMS[q.o.id].icon)+'" alt="">'+dhTen(q)+'<br><small>'+(r&&!r.x?svEsc(r.ten)+' · 💎 '+dhTien(r.g):'Không ai mua')+'</small></div>'}).join('')+'</div></div>';return}
 const o=dhKho(),tin=o.tin&&o.tin.p===k.p?o.tin.l:[];
 V.innerHTML='<div class="dhGio"><p>'+(k.thu?'Phiên thử':k.p==='w'+DH_KHAI?'Khai trương '+dhLuc(k.mo):'Phiên tới: '+dhLuc(k.mo))+'</p><b class="dem"></b><p>Mười món, món quý nhất bán cuối. Chỉ người chơi tranh với nhau, trả bao nhiêu tuỳ bạn. Đang dẫn giá thì linh thạch được giữ lại, bị vượt là trả ngay.</p>'+
  '<div class="ht">'+tin.map(q=>{const it=ITEMS[q[0]];return it?'<div><img src="'+withVer(it.icon)+'" alt="">'+it.name+(q[1]>1?' ×'+q[1]:'')+'</div>':''}).join('')+'<div class="an">'+(tin.length?'Còn lại chưa rõ':'Chưa ai biết có gì')+'</div></div><p><small>Muốn biết trước thì hỏi Lão Hồ ở Tuý Tiên Lâu.'+(DHO.luat?' ⚠️ Máy chủ chưa có luật đấu giá.':'')+'</small></p></div>';dhDem()}
function dhDem(){const e=dhQ('.dem');if(e){const k=dhKe();setTxt(e,dhCho(k.mo-dhGio()))}}
// gửi đồ
const dhGuiDuoc=()=>INV.filter(o=>!EQUIP.includes(o.id)&&dhTri(ITEMS[o.id])*o.n>=DH_MIN);
function dhVeGui(){const V=dhQ('.dhV');if(!dhCo()){dhVeHoi();return}const L=dhGuiDuoc(),O=L.find(o=>o.id===DHU.chon);if(!O)DHU.chon='';const cu=V.querySelector('.dhLu'),y=cu?cu.scrollTop:0;
 let c='<h3>Chọn món muốn gửi</h3><p>Chỉ hiện món trị giá từ '+DH_MIN+' linh thạch. Gửi được '+DH_GUI_MAX+' món một lúc, đang gửi '+Object.keys(dhKho().gui).length+'.</p><p>Bán được thì nhận 80%. Không ai mua thì đồ về lại nhẫn, không mất gì.</p>';
 if(O){const it=ITEMS[O.id],v1=dhTri(it),min=Math.max(1,Math.ceil(DH_MIN/v1));DHU.n=Math.max(min,Math.min(O.n,DHU.n||O.n));const v=v1*DHU.n,R=dhGiaKhoi(v);if(!(DHU.g>=R.min&&DHU.g<=R.max))DHU.g=Math.max(R.min,Math.min(R.max,R.goi));
  c='<h3>'+it.name+'</h3><p>'+it.grade+(it.main?' · '+it.main[0]+' '+it.main[1]:'')+'</p>'+(O.n>1?'<div class="h"><span>Số lượng</span><button data-b="n-">−</button><b data-b="nn">'+DHU.n+' / '+O.n+'</b><button data-b="n+">+</button><button data-b="nm">Hết</button></div>':'')+
  '<p>Ước giá '+dhTien(v)+'. Giá khởi điểm từ '+dhTien(R.min)+' tới '+dhTien(R.max)+'.</p><div class="h"><button data-b="g">✎ Khởi điểm 💎 '+dhTien(DHU.g)+'</button></div><div class="h"><button class="g" data-b="gui"'+(DHU.ban?' disabled':'')+'>'+(DHU.ban?'Đang gửi…':'Gửi cho Chưởng Quỹ')+'</button></div>'}
 V.innerHTML='<div class="dhGr"><div class="dhLu">'+(L.length?L.map(o=>'<button data-o="'+o.id+'"'+(o.id===DHU.chon?' class="on"':'')+'><img src="'+withVer(ITEMS[o.id].icon)+'" alt="'+ITEMS[o.id].name+'">'+(o.n>1?'<em>'+o.n+'</em>':'')+'</button>').join(''):'<p>Trong nhẫn chưa có món nào gửi được.</p>')+'</div><div class="dhCt">'+c+'</div></div>';V.querySelector('.dhLu').scrollTop=y}
function dhVeCua(){const V=dhQ('.dhV');if(!dhCo()){dhVeHoi();return}const o=dhKho(),A=Object.entries(o.gui),B=Object.values(o.giu);
 V.innerHTML='<div class="dhDo">'+A.map(([ma,q])=>{const it=ITEMS[q.m.id];return '<div><img src="'+withVer(it.icon)+'" alt=""><span><b>'+it.name+(q.m.n>1?' ×'+q.m.n:'')+'</b><small>Khởi điểm 💎 '+dhTien(q.g)+' · '+(q.ph?'đã lên danh sách':q.ok?'chờ phiên tới':'đang gửi')+'</small></span>'+(q.ph?'':'<button data-rut="'+ma+'">Rút về</button>')+'</div>'}).join('')+B.map(h=>'<div><span><b>Đang giữ 💎 '+dhTien(h.g)+'</b><small>Bạn đang dẫn giá một món</small></span></div>').join('')+(A.length||B.length?'':'<p style="text-align:center">Chưa gửi món nào.</p>')+'</div>'}
// ===== sảnh: vẽ lại khi có gì đổi, đồng hồ chạy riêng =====
function dhNoiLoi(s){if(DHU.loi===s)return;DHU.loi=s;const e=dhQ('.dhQ');e.textContent=s;e.classList.remove('m');void e.offsetWidth;e.classList.add('m')}
function dhDongHo(){if(dhP.hidden)return;if(DHU.tab==='hoi'&&!!DHU.s!==dhSanh()){dhKhung();return}if(DHO.p&&DHU.ph!==DHO.p)dhMat(1);if(!DHU.s){if(DHU.tab==='hoi'){dhDem();const x=(DHO.p||'')+(DHO.S?1:0);if(x!==DHU.hx){DHU.hx=x;dhVe()}}return}
 const S=DHO.S,T=dhTTn(),now=dhGio(),q=S.l[T.k],r=DHO.gia[T.k],n=Object.keys(S.l).length,G=dhQ('.dhG'),con=T.het-now;
 setTxt(dhQ('.dhT .g'),'Món '+Math.min(n,T.i+1)+' / '+n+' · '+Math.max(1,Object.keys(DHO.mat).length)+' đạo hữu trong sảnh');dhDau();
 const k=T.k+T.st+(r?r.g+r.u:'')+(DHO.cho[T.k]?1:0);
 if(k!==DHU.k){const mon=T.st==='cho'?'':T.k,moi=DHU.mon!==mon||DHU.k==='';DHU.k=k;dhVeSanh(T,q,r,moi);DHU.mon=mon}
 const s=Math.max(0,con)/(r&&!r.x?DH_CD:DH_T0);if(T.st==='mo'){const e=G.querySelector('s');if(e)e.style.width=(Math.min(1,s)*100).toFixed(1)+'%';G.classList.toggle('gap',con<6e3);setTxt(G.querySelector('small i')||G,Math.ceil(con/1000)+'');
  if(r)dhNoiLoi(con<5e3?dhTien(r.g)+' lần thứ hai… Nghĩ cho kỹ nhé chư vị!':con<11e3?dhTien(r.g)+' lần thứ nhất… Còn vị nào không?':r.u===MANG.uid?'Vị đạo hữu này trả '+dhTien(r.g)+'! Ai hơn không?':svTho(r.ten)+' trả '+dhTien(r.g)+'! Ai hơn không?');else dhNoiLoi(con<10e3?'Chưa vị nào ra giá sao? Món này bỏ qua thì tiếc lắm.':T.i===n-1?'Và đây, món quý nhất của đêm nay: '+dhTen(q)+'!':'Món thứ '+(T.i+1)+', '+dhTen(q)+'. Mời chư vị ra giá!')}
 else if(T.st==='cho')setTxt(G.querySelector('small i')||G,Math.max(0,Math.ceil((T.mo-now)/1000))+'')}
const svTho=s=>String(s||'?').slice(0,16);
function dhVeSanh(T,q,r,moi){const S=DHO.S,M=dhQ('.dhM'),G=dhQ('.dhG'),N=dhQ('.dhN'),L=dhQ('.dhL'),it=ITEMS[q.o.id],toi=!!r&&r.u===MANG.uid,i=DH_K.indexOf(T.k);
 if(T.st==='cho'){const tr=i?DH_K[i-1]:'',a=tr&&S.l[tr],b=tr&&DHO.gia[tr];M.className='dhM';   // nghỉ giữa hai món: kết quả món trước
  if(a){M.innerHTML='<i><img src="'+withVer(ITEMS[a.o.id].icon)+'" alt=""></i><b>'+dhTen(a)+'</b>';G.className='dhG'+(b&&b.u===MANG.uid?' toi':'');G.innerHTML='<b>'+(b&&!b.x?'💎 '+dhTien(b.g):'Không ai mua')+'</b><small>'+(b&&!b.x?(b.u===MANG.uid?'Món này là của bạn':svEsc(b.ten)+' đã mua'):'Cất lại')+' · món kế sau <i></i> giây</small>';dhNoiLoi(b&&!b.x?'Chốt! Chúc mừng '+(b.u===MANG.uid?'đạo hữu':svTho(b.ten))+'!':'Không ai ra giá, món này cất lại vậy.')}
  else{M.innerHTML='<b>Mời chư vị an tọa</b><small>Đại Hội sắp bắt đầu</small>';G.className='dhG';G.innerHTML='<small>Mở màn sau <i></i> giây</small>';dhNoiLoi('Kính chào chư vị! Đêm nay có mười món, món nào cũng có lai lịch.')}
  N.innerHTML='<div class="c">Trả giá xong là linh thạch được giữ lại. Bị người khác vượt thì trả ngay.</div>';L.innerHTML='';return}
 if(moi){M.className='dhM len'+(i===Object.keys(S.l).length-1?' quy':'');M.innerHTML='<i><img src="'+withVer(it.icon)+'" alt=""></i><b>'+dhTen(q)+'</b><small>'+it.grade+(q.ten?' · '+svEsc(q.ten)+' gửi bán':'')+'</small><button data-b="xem">Xem kỹ</button>';SFX.play('absorb')}
 G.className='dhG'+(toi?' toi':'');G.innerHTML='<b>💎 '+dhTien(r?r.g:q.g)+'</b><small>'+(T.st==='go'?'Gõ búa…':(r?toi?'Bạn đang dẫn giá':svEsc(r.ten)+' đang dẫn giá':'Giá khởi điểm')+' · còn <i></i> giây')+'</small><u><s></s></u>';
 const A=(DHO.nk[T.k]||[]).slice(-6).reverse();L.innerHTML=A.length?'<h4>Lượt trả giá</h4>'+A.map(a=>'<p'+(a[2]?' class="t"':'')+'><span>'+(a[2]?'Bạn':svEsc(a[0]))+'</span><em>'+dhTien(a[1])+'</em></p>').join(''):'';
 if(T.st==='go'||T.st==='treo'){N.innerHTML='<div class="c">'+(T.st==='go'?'Chờ gõ búa':'Món này không ai mua')+'</div>';return}
 if(q.u===MANG.uid){N.innerHTML='<div class="c">Đây là món bạn gửi bán. Ngồi xem người ta tranh nhau thôi.</div>';return}if(toi){N.innerHTML='<div class="c">Bạn đang dẫn giá. Đã giữ 💎 '+dhTien(r.g)+', bị vượt thì trả lại ngay.</div>';return}
 const a=dhThap(S,T.k,r),t=stoneN(),x=g=>Math.ceil(g/10)*10,nut=(g,s)=>'<button data-g="'+g+'"'+(t<g||DHO.cho[T.k]?' disabled':'')+'><b>💎 '+dhTien(g)+'</b>'+s+'</button>';N.innerHTML=nut(a,'Thấp nhất')+nut(x(a*1.2),'Thêm 20%')+nut(x(a*1.5),'Thêm 50%')+'<button class="n" data-b="so"'+(t<a||DHO.cho[T.k]?' disabled':'')+'><b>✎ Nhập giá</b>Tuỳ bạn</button>'}
// máy chủ báo giá mới
function dhDoi(k){const r=DHO.gia[k];if(!r||r.x)return;const A=DHO.nk[k]=DHO.nk[k]||[],c=A[A.length-1];if(c&&c[1]>=r.g)return;A.push([svTho(r.ten),r.g,r.u===MANG.uid]);if(dhP.hidden)return;const T=dhTTn();if(!T||T.k!==k||!DHU.s)return;SFX.play(r.u===MANG.uid?'perfect':'step');const c2=lthTam(dhQ('.dhM'));if(c2)lthVong(c2[0],c2[1],r.u===MANG.uid?80:54)}
function dhThang(k,m,g){const it=ITEMS[m.id];toast('Bạn mua được '+it.name+(m.n>1?' ×'+m.n:'')+' với 💎 '+dhTien(g));SFX.play('grand');if(!dhP.hidden&&DHU.s){dhBua();const c=lthTam(dhQ('.dhM'))||[400,140];lthMon(it,m.n,c,[innerWidth*.5,innerHeight+30])}}
function dhBua(){const b=dhQ('.dhB');if(!b)return;b.className='dhB';void b.offsetWidth;b.className='dhB go';SFX.play('crack',.6)}
// ===== bàn phím số trong game (khỏi bật bàn phím điện thoại che màn hình) =====
const dhSo=document.createElement('div');dhSo.id='dhSo';dhSo.hidden=true;document.body.appendChild(dhSo);dhSo.addEventListener('pointerdown',e=>e.stopPropagation());
function dhNhap(nhac,dau,xong){let s='';const ve=()=>{dhSo.querySelector('output').textContent=s?dhTien(+s):dau?dhTien(dau):'0';dhSo.querySelector('output').style.opacity=s?1:.5};
 dhSo.innerHTML='<div><p>'+nhac+'</p><output></output><div class="p">'+['7','8','9','⌫','4','5','6','C','1','2','3','✕','0','00','000','OK'].map(k=>'<button data-p="'+k+'"'+(k==='OK'?' class="g"':'')+'>'+(k==='OK'?'Xong':k)+'</button>').join('')+'</div></div>';dhSo.hidden=false;ve();
 dhSo.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.p;if(k==='✕'){dhSo.hidden=true;return}if(k==='OK'){const v=+s||dau||0;if(xong(v)!==false)dhSo.hidden=true;return}if(k==='⌫')s=s.slice(0,-1);else if(k==='C')s='';else if((s+k).length<=10)s=String(+(s+k));if(s==='0')s='';ve()}}
function dhGoiGia(g){const T=dhTTn();if(!T||T.st!=='mo'){toast('Món này đã hết giờ');return}const r=DHO.gia[T.k],moc=r?r.g:DHO.S.l[T.k].g,k=T.k,lam=()=>dhTra(k,g).then(e=>{if(e)toast(e);DHU.k=''});
 if(g>=moc*3){dhSo.innerHTML='<div><p>Bạn muốn trả <b>💎 '+dhTien(g)+'</b>, gấp '+String(Math.round(g/moc*10)/10).replace('.',',')+' lần giá hiện tại. Chắc chứ?</p><div class="p" style="grid-template-columns:1fr 1fr"><button data-p="k">Thôi</button><button class="g" data-p="c">Trả giá này</button></div></div>';dhSo.hidden=false;dhSo.onclick=e=>{const b=e.target.closest('button');if(!b)return;dhSo.hidden=true;if(b.dataset.p==='c')lam()};return}
 lam();DHU.k=''}
// ===== bấm =====
dhP.addEventListener('pointerdown',e=>e.stopPropagation());
dhP.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;SFX.play('step');if(b.className==='x'){if(DHU.tab!=='hoi'&&dhSanh()){DHU.tab='hoi';dhKhung()}else dhRa();return}
 if(D.tab){DHU.tab=D.tab;dhKhung();return}if(D.g){dhGoiGia(+D.g);return}if(D.o){DHU.chon=D.o;DHU.n=INV.find(o=>o.id===D.o).n;DHU.g=0;dhVe();return}
 if(D.rut){b.disabled=true;const s=await dhRut(D.rut);if(s)toast(s);dhVe();return}
 if(D.b==='xem'){const T=dhTTn(),q=T&&DHO.S.l[T.k];if(q){const it=ITEMS[q.o.id];dhSo.innerHTML='<div><p style="text-align:left"><b style="font-size:16px;color:#ffe2a0">'+it.name+'</b><br>'+it.grade+' · '+(it.type||'')+(it.main?'<br>'+it.main[0]+': '+it.main[1]:'')+(it.sub||[]).slice(0,7).map(s=>'<br>'+s[0]+': '+s[1]).join('')+'</p><button class="g" style="width:100%">Đóng</button></div>';dhSo.hidden=false;dhSo.onclick=()=>{dhSo.hidden=true}}return}
 if(D.b==='so'){const T=dhTTn(),a=dhThap(DHO.S,T.k,DHO.gia[T.k]);dhNhap('Nhập giá bạn muốn trả, từ '+dhTien(a)+'. Bạn có 💎 '+dhTien(stoneN()),a,v=>{const t=dhTTn();if(!t||t.k!==T.k){toast('Món này đã qua');return}if(stoneN()<v){toast('Không đủ linh thạch');return false}const th=dhThap(DHO.S,T.k,DHO.gia[T.k]);if(v<th){toast('Phải từ '+dhTien(th)+' trở lên');return false}setTimeout(()=>dhGoiGia(v),0)});return}
 const O=INV.find(o=>o.id===DHU.chon);if(!O)return;if(D.b==='n-')DHU.n--;else if(D.b==='n+')DHU.n++;else if(D.b==='nm')DHU.n=O.n;
 else if(D.b==='g'){const R=dhGiaKhoi(dhTri(ITEMS[O.id])*DHU.n);dhNhap('Giá khởi điểm, từ '+dhTien(R.min)+' tới '+dhTien(R.max),DHU.g,v=>{if(v<R.min||v>R.max){toast('Từ '+dhTien(R.min)+' tới '+dhTien(R.max));return false}DHU.g=v;dhVe()});return}
 else if(D.b==='gui'){if(DHU.ban)return;DHU.ban=1;dhVe();const s=await dhGui(DHU.chon,DHU.n,DHU.g);DHU.ban=0;if(s)toast(s);else{toast('Chưởng Quỹ đã nhận đồ');SFX.play('perfect');DHU.chon=''}if(!dhP.hidden&&DHU.tab==='gui')dhVe();return}
 dhVe()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dhP.hidden){if(!dhSo.hidden)dhSo.hidden=true;else dhRa()}});
// ===== nút nhắc khi phiên sắp mở hoặc đang diễn ra =====
const dhB=document.createElement('button');dhB.id='dhBtn';dhB.hidden=true;dhB.innerHTML='<b></b>';document.getElementById('ctxB').appendChild(dhB);
tapBtn(dhB,()=>{if(!dhP.hidden)return;if(thnO()){const n=thnNguoi('chuongquy');if(n.near<230){dhVao();return}tdDi(n.x,n.y,{r:105,xong(){if(n.near<230)dhVao()}});return}const q=tdToi('thanh');if(q)tdDi(q[0],q[1],{qua:1});toast('Tới Thiên Cơ Thành, gặp Chưởng Quỹ ở Thiên Bảo Các')});
{const _=updateMinimap;updateMinimap=function(dt){_(dt);const k=dhCo()&&started&&!SG&&P.lv>=THN_TANG&&!DU&&!P.lock&&!FIGHT()?dhSap():null,T=k&&dhTTn();setHid(dhB,!k||!!T&&T.st==='het');if(!dhB.hidden){const c=k.mo-dhGio();setTxt(dhB.firstChild,'🔨 Đại Hội'+(c>0?' · '+dhCho(c):' đang mở'))}}}
{const _=ggMua;ggMua=function(){if(GG.k==='chuongquy'){ggDong();dhVao()}else if(GG.k==='laoho'){ggDong();dhTin()}else _()}}
// ===== Quản Trị =====
{const o=(id,f)=>document.getElementById(id).addEventListener('click',()=>{adm.hidden=true;f()});o('admDg',dhVao);o('admNk',()=>{if(!SAVE.nk)return toast('Nhân vật này không phải bản sao');SAVE.nk=0;saveNow(1);toast('Đã gỡ, nhân vật này giao dịch được như thường')});o('admTct',()=>{thnNap();goScene('thanh')});o('admPhuc',()=>shBan('phusu'));o('admTcac',()=>shBan('transu'));o('admLuat',async()=>{try{const t=await (await fetch('assets/luat-may-chu.json?t='+Date.now())).text();JSON.parse(t);await navigator.clipboard.writeText(t);toast('Đã chép luật ('+t.length+' ký tự). Vào Firebase → Realtime Database → Rules, xoá hết rồi dán, bấm Publish')}catch(e){toast('Chưa chép được: '+String(e&&e.message||e).slice(0,60))}});o('admDg2',async()=>{const s=await dhMoThu();toast(s||'Phiên thử mở sau 1 phút. Ai đang chơi cũng vào được')})}
