// CHỌN NHÂN VẬT: ba khung, mỗi khung một nhân vật, khung trống là dấu + để tạo mới. Bảng tạo hình dùng chung với Ngoại hình trong game (nhMo, ngoai-hinh.js).
const cnP=document.createElement('div');cnP.id='cnP';cnP.hidden=true;document.body.appendChild(cnP);
const CNV={mo:0,xoa:0,t0:0,raf:0,av:null,hen:0,tao:0};
// đã nhớ đăng nhập mà chưa đọc xong tài khoản: chưa cho tạo, kẻo trùng khung với nhân vật đang nằm trên tài khoản
const cnCho=()=>!!(mangNho()||MANG.uid)&&!(MANG.uid&&!MANG.g)&&!CL.xong&&performance.now()-CNV.t0<12e3;
function cnMo(){CNV.mo=CNV.xoa=0;CNV.t0=performance.now();cnP.hidden=false;cnVe();clearTimeout(CNV.hen);CNV.hen=setTimeout(cnVe,12100);if(clCo()&&!CL.xong)clDong().catch(e=>console.warn(e));if(!CNV.raf)CNV.raf=requestAnimationFrame(cnHinh)}
function cnDong(){cnP.hidden=true}
function cnKhung(i,cho){const d=saveRead(i),x=d&&CNV.xoa===i?'Chạm lần nữa để xóa':'Xóa nhân vật',cu=clDoc('tt-cu-'+i),bc=cu?'<button data-cu="'+i+'">Bản cũ</button>':'';
 if(!d)return '<div class="cn trong">'+(cho?'<div class="cnt"><b class="cho">Đang đọc nhân vật trên tài khoản…</b></div>':'<button class="cnt" data-new="'+i+'"><i>+</i><b>Tạo nhân vật</b></button><div class="cnd"><button data-imp="'+i+'">Dán mã sao lưu</button>'+bc+'</div>')+'</div>';
 if(!saveClean(d))return '<div class="cn"><div class="cnt"><b>Không đọc được</b><small>'+(d.v>SV?'Bản lưu của phiên bản mới hơn':'Dữ liệu bị hỏng')+'</small></div><div class="cnd"><button class="do" data-del="'+i+'">'+x+'</button></div></div>';
 const R=d.p.root&&ROOTS[d.p.root.tier],ten='<h3>'+svEsc(d.p.name)+'</h3><small>'+realmName(d.p.lv||0)+'</small>'+(R?'<small><em style="color:'+R.c+'">'+R.n+'</em></small>':'');
 if(CNV.mo===i)return '<div class="cn mo">'+ten+'<p>'+(SC_NAME[d.sc]||'Gia Viên')+' · '+Math.floor(d.p.age||16)+' tuổi<br>Đã chơi '+svPlay(d.play||0)+'<br>Lưu '+svAgo(d.at)+'</p><button data-exp="'+i+'">Mã sao lưu</button>'+bc+'<button class="do" data-del="'+i+'">'+x+'</button><button data-mo="0">Đóng</button></div>';
 return '<div class="cn'+(d.gone?' mat':'')+'">'+ten+'<button class="cnm" data-mo="'+i+'" aria-label="Thêm">⋯</button><canvas width="280" height="300" data-k="'+nhKhoa(d.p.nh)+'"></canvas>'+(d.gone?'<button class="cnv" disabled>Đã tọa hóa</button>':'<button class="cnv" data-load="'+i+'">Vào chơi</button>')+'</div>'}
function cnVe(){if(cnP.hidden)return;const cho=cnCho(),g=clCo();
 cnP.innerHTML='<div class="cnb"><button data-ve="1" aria-label="Quay lại">‹</button><h2>Chọn nhân vật</h2><button data-tk="1">'+(MANG.uid?svEsc(MANG.ten.length>14?MANG.ten.slice(0,13)+'…':MANG.ten):mangNho()?'Đang nối…':'Đăng nhập')+'</button></div><div class="cnr">'+[1,2,3].map(i=>cnKhung(i,cho)).join('')+'</div><div class="cng">'+(g?'Nhân vật lưu trên tài khoản và trên máy này. Xóa ở đây là xóa cả hai nơi.':cho?'Đang nối tài khoản…':'Chưa nối tài khoản Google: nhân vật chỉ lưu trên máy này.')+'</div>'}
function cnHinh(){CNV.raf=0;if(cnP.hidden)return;const f=Math.floor(performance.now()/290)%4;
 if(typeof TMH==='undefined'||!TMH.on)for(const c of cnP.querySelectorAll('canvas')){if(c._f===f)continue;const k=nhKhungK(c.dataset.k,'p8-idle4',0,f)||nhKhungK(c.dataset.k,'p8-idle4',0,0),g=c.getContext('2d');if(!k&&c._f!==undefined)continue;g.clearRect(0,0,280,300);g.imageSmoothingEnabled=false;nhBe(g);if(k){g.drawImage(k,0,6);c._f=f}}
 CNV.raf=requestAnimationFrame(cnHinh)}
cnP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
 if(D.ve)cnDong();else if(D.tk){cnDong();mangMo()}
 else if(D.load)saveLoad(+D.load);
 else if(D.new)cnTao(+D.new);
 else if(D.imp){saveShowImport(+D.imp);svP.hidden=false;eatClick()}
 else if(D.exp)saveShowCode(saveRead(+D.exp));else if(D.cu)saveShowCode(clDoc('tt-cu-'+D.cu));
 else if(D.mo!==undefined){CNV.mo=+D.mo;CNV.xoa=0;cnVe()}
 else if(D.del){const i=+D.del;if(CNV.xoa!==i){CNV.xoa=i;cnVe();return}CNV.xoa=CNV.mo=0;const d=saveRead(i);clXoa(i,d);try{localStorage.removeItem(SK_(i));localStorage.removeItem(SK_(i)+'b')}catch(_){}cnVe();saveMenu();toast('Đã xóa '+(d&&d.p&&d.p.name||'nhân vật'))}});
// vào được game thì cất bảng; cả lúc đọc bản lưu từ nút Tiếp tục
{const _=saveLoad;saveLoad=function(i){_(i);const h=setInterval(()=>{if(started){clearInterval(h);cnDong()}else if(!CL.cho)clearInterval(h)},80);if(started)cnDong()}}
// ===== tạo nhân vật =====
function cnTao(i){CNV.tao=i;CNV.av=null;nhMo({k:'',ten:1,nut:'Bắt đầu',ve(){},ve2:cnAv,ok(k){
  const o=$('pname'),n=o.value.normalize('NFC').replace(/\s+/g,' ').trim(),loi=n.length<2?'Tên cần có ít nhất 2 ký tự':!/^[\p{L}\p{M}\p{N} ]+$/u.test(n)?'Tên chỉ gồm chữ, số và khoảng trắng':bbeTuc(n)||(bbeTrungMay(n,0)?'Nhân vật khác của bạn đang dùng tên này':'');
  if(loi){$('nerr').textContent=loi;o.focus();return false}
  if(saveRead(i)){toast('Khung này vừa có nhân vật, chọn khung khác');cnVe();return}
  if(!clCo()){cnBat(i,n,k);return}
  if(CNV.dang)return false;CNV.dang=1;const b=$('nhOk');b.textContent='Đang xem tên…';   // tên phải còn trống trên máy chủ
  bbeGiu(i,n,{lv:0,tuoi:16,nh:k}).then(r=>{CNV.dang=0;b.textContent='Bắt đầu';if(nhP.hidden||saveRead(i)){if(r==='ok'&&!saveRead(i)){delete BBE.t[i];MANG.T.xoa('ten/'+bbeKhoa(n)).catch(()=>{});MANG.T.xoa('hs/'+MANG.uid+'/t/'+i).catch(()=>{})}return}
   if(r==='trung'){$('nerr').textContent='Tên này đã có người dùng';return}nhDong();cnBat(i,n,k)});return false}});
 const o=$('pname');o.value='';$('nerr').textContent='';cnAvNut();
 if(!o._n){o._n=1;o.addEventListener('input',()=>{$('nerr').textContent=''});
  o.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();o.blur()}});o.addEventListener('keyup',e=>e.stopPropagation());   // giữ phím gõ trong ô, không để điều khiển game chặn mất
  $('nhAnhB').addEventListener('click',()=>{if(CNV.av){CNV.av=null;cnAvNut()}else $('avFile').click()})}}
function cnBat(i,name,k){SAVE.slot=i;P.name=name;P.nh=k;P.nhf=1;P.nhs={};NHH.toi=k;nhSan(k,1);P.av=CNV.av?CNV.av.toDataURL('image/jpeg',.88):null;setAvatar(P.av);
 started=1;paused=0;dpGiveKy();t0=0;beginMortal();   // phàm nhân: ngồi thiền trên đá âm dương, chờ khai mở linh căn
 document.body.classList.add('playing');cnDong();const m=$('menu');m.classList.add('out');setTimeout(()=>{m.style.display='none'},400);
 saveStart();taiVao(()=>toast('Chào mừng đạo hữu '+name+'!'))}
// ảnh đại diện: mặc định cắt từ chính nhân vật đang tạo; bấm để dùng ảnh trong máy (thu về 256), bấm lần nữa thì bỏ
function cnAv(){const c=$('nhAnhB').firstChild,g=c.getContext('2d');if(CNV.av){if(c._k!==CNV.av){c._k=CNV.av;g.drawImage(CNV.av,0,0,88,88)}return}
 const k=nhGhep(NHB.a);if(c._k===k)return;const h=nhKhungK(k,'p8-idle4',0,0);if(!h)return;c._k=k;const r=g.createRadialGradient(44,38,8,44,44,44);r.addColorStop(0,'#4a8c80');r.addColorStop(1,'#1f4c49');g.fillStyle=r;g.fillRect(0,0,88,88);g.imageSmoothingEnabled=false;g.drawImage(h,84,10,112,112,0,0,88,88)}
const cnAvNut=()=>{const b=$('nhAnhB');b.lastChild.textContent=CNV.av?'✕':'+';b.firstChild._k=''};
$('avFile').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;const url=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{const s=Math.min(im.naturalWidth,im.naturalHeight),c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,256,256);URL.revokeObjectURL(url);CNV.av=c;cnAvNut()};
 im.onerror=()=>{URL.revokeObjectURL(url);toast('Không mở được ảnh này, thử ảnh khác')};im.src=url});
MANG.khi.push(()=>setTimeout(cnVe,0));
