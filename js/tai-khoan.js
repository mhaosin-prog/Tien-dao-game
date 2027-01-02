// LƯU TRÊN TÀI KHOẢN GOOGLE. Bản trên máy vẫn là bản chơi trực tiếp; bản trên tài khoản (luu/{uid}/{ô}) là bản gốc khi đổi máy.
// Mỗi lần đẩy lên, số r phải đúng bằng số cũ + 1 (luật máy chủ kiểm), nên hai máy không thể cùng ghi, và bản cũ không đè được bản mới.
// Bản trên máy nhớ cl={u:chủ tài khoản, r:số đang giữ, p:số giây đã chơi lúc đẩy gần nhất}. luu: r số · at giờ máy chủ · c mã nhân vật · sid máy ghi · ten · lv · t giờ lưu · p giây chơi · x=1 đã xoá.
// Khoá trên máy: tt-cu-{ô} bản bị thay (lấy lại bằng mã) · tt-tk-{uid}-{ô} nhân vật của tài khoản khác từng dùng máy này · tt-xoa ô chờ xoá trên máy chủ.
const CL={u:'',r:0,p:0,S:{},xong:0,chay:null,ban:0,dem:0,len:0,lv:0,nghi:0,cho:0,off:null,hen:0};
const clCo=()=>!!(MANG.uid&&MANG.g&&MANG.T),clHan=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no({code:'cham'}),ms))]);
const clDoc=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(_){return null}},clVietK=(k,v)=>{try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}};
const clGhi=(i,d)=>{if(d===null)clVietK(SK_(i)+'b',null);return clVietK(SK_(i),d)},clCu=(i,d)=>{if(d&&d.p)clVietK('tt-cu-'+i,d)};
const clLuat=e=>/PERMISSION_DENIED|permission_denied/i.test(String(e&&(e.code||e.message)));
// ===== đẩy lên, tải về một ô =====
async function clLen(i,d){const u=MANG.uid,r=(d.cl&&d.cl.u===u&&d.cl.r||0)+1,c=await saveCode(d);
 await clHan(MANG.T.dat('luu/'+u+'/'+i,{r,at:MANG.T.gio(),c,sid:d.sid||'-',ten:d.p.name||'',lv:d.p.lv|0,t:d.at||0,p:Math.round(d.play||0)}),15000);
 CL.S[i]={r};const a=d.p.av||'',h=a?svSum(a):'';if(h!==(clDoc('tt-anh-'+u+'-'+i)||'')&&a.length<150000){(a?MANG.T.dat('anh/'+u+'/'+i,a):MANG.T.xoa('anh/'+u+'/'+i)).then(()=>clVietK('tt-anh-'+u+'-'+i,h)).catch(()=>{})}return r}
const clLaMa=async(i,S)=>{const d=await saveDecode(S.c);d.sid=S.sid;const a=await clHan(MANG.T.lay('anh/'+MANG.uid+'/'+i),9000).catch(()=>null);if(typeof a==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a))d.p.av=a;d.cl={u:MANG.uid,r:S.r,p:Math.round(d.play||0)};return d};
async function clTai(i,S){const d=await clLaMa(i,S);clGhi(i,null);if(!clGhi(i,d))throw {code:'day'};return d}
// ===== đối chiếu ba ô lúc ở menu =====
function clDong(){if(!CL.chay)CL.chay=clDong_().finally(()=>{CL.chay=null});return CL.chay}
async function clDong_(){if(!clCo()||started)return;const u=MANG.uid,S=await clHan(MANG.T.lay('luu/'+u),12000)||{};if(started||MANG.uid!==u)return;CL.S={};for(const i of [1,2,3])if(S[i])CL.S[i]={r:S[i].r,x:S[i].x};
 for(const [i,v] of Object.entries(clDoc('tt-xoa')||{}))if(v===u&&S[i]&&!S[i].x&&!saveRead(+i)){await clBia(+i,S[i].r);S[i]={r:S[i].r+1,x:1}}clVietK('tt-xoa',null);
 const doi=[];
 for(const i of [1,2,3]){if(started)return;const s=S[i],co=s&&!s.x;let L=saveRead(i);
  if(L&&L.cl&&L.cl.u!==u){clVietK('tt-tk-'+L.cl.u+'-'+i,L);clGhi(i,null);L=null}
  if(!L&&(L=clDoc('tt-tk-'+u+'-'+i))){clGhi(i,L);clVietK('tt-tk-'+u+'-'+i,null)}
  if(L&&!saveClean(L))continue;
  if(!L){if(co)await clTai(i,s);continue}
  const c=L.cl,cung=c&&s&&(c.r===s.r||L.sid&&L.sid===s.sid);
  if(!co){if(c&&s&&!cung&&c.r<s.r){clCu(i,L);clGhi(i,null);continue}   // đã xoá ở máy khác
   L.cl={u,r:s?s.r:0};const r=await clLen(i,L);L.cl={u,r,p:Math.round(L.play||0)};clGhi(i,L);continue}
  if(cung){L.cl={u,r:s.r,p:c.p};if((L.at||0)>(s.t||0)+1500){const r=await clLen(i,L);L.cl={u,r,p:Math.round(L.play||0)}}clGhi(i,L);continue}
  if(c&&(L.play||0)-(c.p||0)<90){await clTai(i,s);continue}   // máy này không có gì mới đáng kể
  if(!c){const f=[1,2,3].find(j=>j!==i&&!saveRead(j)&&!(S[j]&&!S[j].x));if(f){L.cl={u,r:S[f]?S[f].r:0};const r=await clLen(f,L);L.cl={u,r,p:Math.round(L.play||0)};clGhi(f,L);S[f]={r,t:L.at,sid:L.sid,c:1};CL.S[f]={r};await clTai(i,s);continue}}
  doi.push([i,L,s])}
 for(const [i,L,s] of doi){if(started)return;const D=await clLaMa(i,s),m=await clHoi(i,L,D);if(m){L.cl={u,r:s.r};const r=await clLen(i,L);clCu(i,D);L.cl={u,r,p:Math.round(L.play||0)};clGhi(i,L)}else{clCu(i,L);clGhi(i,null);clGhi(i,D)}}
 CL.xong=performance.now();saveMenu();if(!svP.hidden&&$('svB').querySelector('.svrow'))saveRender()}
// hai bản khác nhau, mỗi bản đều có tiến độ riêng: người chơi chọn
const clP=document.createElement('div');clP.id='clP';clP.hidden=true;document.body.appendChild(clP);clP.addEventListener('pointerdown',e=>e.stopPropagation());
function clHoi(i,L,D){return new Promise(ok=>{const o=(d,t,k)=>'<button data-k="'+k+'"><b>'+t+'</b>'+svEsc(d.p.name)+' · '+realmName(d.p.lv||0)+'<small>Lưu '+svAgo(d.at)+' · chơi '+svPlay(d.play||0)+'</small></button>';
 clP.innerHTML='<div><h2>Ô '+i+' có hai bản khác nhau</h2><p>Nhân vật này được chơi ở cả hai nơi. Chọn bản muốn giữ. Bản kia được cất lại trên máy, lấy ra bằng nút Bản cũ trong bảng chọn nhân vật.</p><div class="hai">'+o(L,'Bản trên máy này',1)+o(D,'Bản trên tài khoản',0)+'</div></div>';clP.hidden=false;const t=performance.now();clP.onclick=e=>{const b=e.target.closest('button');if(!b||performance.now()-t<400)return;clP.hidden=true;eatClick();ok(+b.dataset.k)}})}
// ===== xoá nhân vật: để lại bia, máy khác biết mà xoá theo =====
const clBia=(i,r)=>clHan(MANG.T.dat('luu/'+MANG.uid+'/'+i,{r:r+1,at:MANG.T.gio(),x:1}),12000).then(()=>{CL.S[i]={r:r+1,x:1};MANG.T.xoa('anh/'+MANG.uid+'/'+i).catch(()=>{});MANG.T.xoa('bia/'+MANG.uid+'/'+i).catch(()=>{});clVietK('tt-anh-'+MANG.uid+'-'+i,null)});
function clXoa(i,d){clVietK('tt-cu-'+i,null);const u=d&&d.cl&&d.cl.u;if(!u)return;const cho=()=>{const o=clDoc('tt-xoa')||{};o[i]=u;clVietK('tt-xoa',o)};if(clCo()&&MANG.uid===u&&CL.S[i])clBia(i,CL.S[i].r).catch(cho);else cho()}
// ===== lúc đang chơi: 60 giây một lần, lên tầng thì sớm hơn, rời trang thì đẩy ngay =====
{const _=saveData;saveData=function(...a){const d=_(...a);if(d&&CL.u)d.cl={u:CL.u,r:CL.r,p:CL.p};return d}}
async function clDay(){if(!clCo()||!started||CL.ban||CL.nghi||SAVE.off||!SAVE.slot||MANG.noi===false||CL.u&&CL.u!==MANG.uid)return;CL.ban=1;CL.dem=0;const u=MANG.uid;let i=SAVE.slot;
 try{if(!CL.u||CL.ngo){const s=await clHan(MANG.T.lay('luu/'+u+'/'+i),12000);
   if(CL.u){CL.ngo=0;if(s&&s.r!==CL.r){if(s.x||s.sid===SAVE.sid)CL.r=s.r;else{clNgat();return}}}
   else if(s&&!s.x){const A=await clHan(MANG.T.lay('luu/'+u),12000)||{},f=[1,2,3].find(j=>!saveRead(j)&&!(A[j]&&!A[j].x));if(!f){CL.nghi=1;toast('Tài khoản đã đủ 3 nhân vật, nhân vật này chỉ lưu trên máy');return}clGhi(i,null);i=SAVE.slot=f;CL.r=A[f]?A[f].r:0;CL.u=u}
   else{CL.u=u;CL.r=s?s.r:0}}
  const d=ageDead?saveRead(i):saveData();if(!d)return;d.cl={u,r:CL.r};const r=await clLen(i,d);CL.r=r;CL.p=Math.round(d.play||0);CL.len=Date.now();CL.lv=d.p.lv;if(ageDead){d.cl={u,r,p:CL.p};clGhi(i,d);CL.nghi=1}else saveNow();if(CL.ph!==i)clPhien(i)}
 catch(e){if(clLuat(e)){const s=await clHan(MANG.T.lay('luu/'+u+'/'+i),12000).catch(()=>0);if(s&&s.x&&s.r>CL.r){CL.r=s.r;CL.dem=50}else if(s&&s.r>CL.r&&s.sid!==SAVE.sid)clNgat();else if(s&&s.sid===SAVE.sid&&s.r!==CL.r)CL.r=s.r;else{CL.nghi=1;mangHong(e)}}else CL.ngo=1;console.warn('Chưa lưu được lên tài khoản:',e&&(e.code||e.message)||e)}
 finally{CL.ban=0}}
// máy khác mở cùng nhân vật: máy này dừng lại, khỏi ghi đè lên nhau
function clPhien(i){if(CL.off)CL.off();CL.ph=i;const p='phien/'+MANG.uid;MANG.T.dat(p+'/'+i,SAVE.sid).then(()=>{if(MANG.uid)CL.off=MANG.T.nghe(p,'child_changed',(k,v)=>{if(+k===CL.ph&&v&&v!==SAVE.sid&&started)clNgat()},()=>{})}).catch(()=>{})}
function clNgat(){if(SAVE.off===2)return;SAVE.off=2;paused=1;P.lock=1;clP.innerHTML='<div><h2>Nhân vật đang được chơi ở máy khác</h2><p>Máy này đã dừng lưu để hai bên không ghi đè lên nhau. Tải lại trang để lấy bản mới nhất.</p><button class="mot">Tải lại</button></div>';clP.hidden=false;clP.onclick=e=>{if(e.target.closest('button'))location.reload()}}
setInterval(()=>{if(!started||!clCo())return;CL.dem++;if(CL.dem>=60||CL.dem>=6&&(!CL.len||P.lv!==CL.lv||ageDead))clDay()},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clDay()});
{const _=saveNow;saveNow=function(m){const r=_(m);if(m&&r)clDay();return r}}
// ===== vào game: đối chiếu xong mới mở nhân vật =====
{const _=saveLoad,vao=i=>{const d=saveRead(i),c=d&&d.cl;CL.u=c?c.u:'';CL.r=c?c.r|0:0;CL.p=c?c.p|0:0;CL.len=0;CL.dem=0;CL.nghi=0;_(i);if(typeof ttpVaoLai==='function')ttpVaoLai(d);if(started)clDay()};
 saveLoad=function(i){if(started||!mangNho()&&!MANG.uid){vao(i);return}if(CL.cho)return;CL.cho=1;const ten=(saveRead(i)||{p:{}}).p.name;toast('Đang đối chiếu với tài khoản…');
  (async()=>{for(let n=0;n<30&&!MANG.uid&&mangNho();n++)await new Promise(r=>setTimeout(r,200));if(MANG.uid&&!MANG.g)return;if(!clCo())throw {code:'cham'};await clDong()})().catch(e=>{console.warn(e);toast('Chưa nối được tài khoản, đang chơi bằng bản trên máy. '+(clLuat(e)?MANG_LOI.luat:''))})
  .then(()=>{CL.cho=0;if(started)return;const d=saveRead(i);if(d&&d.p.name===ten)vao(i);else{toast('Ô '+i+' vừa được cập nhật từ tài khoản, chọn lại nhân vật');saveOpen('load')}})}}
{const _=saveStart;saveStart=function(){const i=SAVE.slot||saveFree()||1;CL.len=CL.dem=CL.nghi=CL.p=0;CL.u=clCo()&&CL.xong?MANG.uid:'';CL.r=CL.u&&CL.S[i]?CL.S[i].r:0;_();clDay()}}
const clKhi=vao=>{CL.S={};CL.xong=0;if(CL.off){CL.off();CL.off=null}CL.ph=0;if(!vao)return;if(!MANG.g)return;if(started){clDay();return}clDong().catch(e=>{console.warn(e);toast(clLuat(e)?MANG_LOI.luat:'Chưa đọc được nhân vật trên tài khoản: '+mangLoi(e))})};
MANG.khi.push(clKhi);if(MANG.uid)clKhi(1);   // mạng có thể nối xong trước khi tệp này nạp
// ===== chữ báo =====
const clChu=()=>clCo()?CL.nghi?'☁️ Nhân vật này đang chỉ lưu trên máy':started?CL.len?'☁️ Đã lưu lên tài khoản '+svAgo(CL.len):'☁️ Đang chờ lưu lên tài khoản':'☁️ Nhân vật được lưu trên tài khoản '+svEsc(MANG.ten):'Chưa đăng nhập Google: nhân vật chỉ lưu trên máy này';
{const _=saveGfx;saveGfx=function(){_();if(started&&SAVE.slot)$('gfSave').insertAdjacentHTML('beforeend','<div class="gfnote">'+clChu()+'</div>')}}
{const _=saveRender;saveRender=function(){_();const B=$('svB'),n=B.querySelector('.gfnote');if(n&&clCo())n.textContent='Nhân vật lưu trên máy và trên tài khoản '+MANG.ten+'. Xóa ở đây là xóa cả hai nơi.';
 [...B.querySelectorAll('.svc')].forEach((e,j)=>{if(!clDoc('tt-cu-'+(j+1)))return;const b=document.createElement('button');b.className='al';b.textContent='↩ Bản cũ';b.onclick=ev=>{ev.stopPropagation();saveShowCode(clDoc('tt-cu-'+(j+1)))};e.appendChild(b)})}}
mangNut();
