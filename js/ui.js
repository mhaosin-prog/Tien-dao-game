// Giao diện: toàn màn hình, thông báo, menu chính & đặt tên
// ===== nút toàn màn hình =====
const fsBtn=document.getElementById('fs'),toastEl=document.getElementById('toast'),de=document.documentElement;
const isFS=()=>document.fullscreenElement||document.webkitFullscreenElement;
let toastT=0,toastEnd=0;const toastOn=()=>performance.now()<toastEnd&&toastEl.style.opacity!=='0';
function toast(s){toastEl.textContent=s;toastEl.style.opacity=1;toastEnd=performance.now()+3500;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.style.opacity=0,3500)}
async function toggleFS(){
 try{
  if(isFS()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
  else{const rq=de.requestFullscreen||de.webkitRequestFullscreen;
   if(!rq){toast('Trình duyệt này không hỗ trợ toàn màn hình. Hãy thêm trang vào Màn hình chính để chơi toàn màn hình.');return}
   await rq.call(de);try{await screen.orientation.lock('landscape')}catch(e){}}
 }catch(e){toast('Không bật được toàn màn hình tại đây. Hãy mở file trong tab riêng của trình duyệt.')}
}
fsBtn.addEventListener('click',toggleFS);
// ===== bật/tắt âm thanh (nhớ lựa chọn) =====
SFX.on=true;   // đã bỏ nút âm thanh: luôn bật
const fsSync=()=>fsBtn.classList.toggle('on',!!isFS());
document.addEventListener('fullscreenchange',fsSync);document.addEventListener('webkitfullscreenchange',fsSync);
// ===== menu chính & đặt tên =====
(function(){
 const menu=$('menu'),mainv=$('mainv'),namev=$('namev'),inp=$('pname'),err=$('nerr');
 let pnh='';const avav=$('avav');const view=window.uiView=v=>{$('tkv').hidden=v!=='tk';mainv.hidden=v!=='main';namev.hidden=v!=='name';avav.hidden=v!=='ava'};
 const newName=window.uiNewName=()=>{pnh='';view('name');inp.value='';err.textContent='';inp.focus()};
 const SOON={settings:'Cài đặt',quit:'Thoát'};
 document.querySelectorAll('#mainv [data-act]').forEach(b=>b.addEventListener('click',()=>{
  const a=b.dataset.act;
  if(document.readyState==='loading'){if(!b._doi){b._doi=1;addEventListener('DOMContentLoaded',()=>{b._doi=0;b.click()},{once:true})}return}   // bấm khi mã còn đang tải: chờ tải xong rồi mới mở
  if(a==='new'){if(!saveNewSlot())return;newName()}
  else if(a==='cont')saveOpen('load');
  else if(a==='settings')openGfx();
  else if(a==='login')mangMo();
  else toast(SOON[a]+': tính năng này sẽ có trong bản sau.');
 }));
 $('nback').addEventListener('click',()=>{inp.blur();view('main')});
 let pend=null;
 window.onGameReady=()=>{if(pend){const n=pend;pend=null;$('ngo').textContent='Vào game';$('ngo').disabled=false;startGame(n)}};
 // ===== ảnh đại diện: mặc định hoặc ảnh trong máy (cắt vuông giữa ảnh, thu về 256 px) =====
 let pname='',avMine=null,avUse='def';
 const avPick=w=>{avUse=w;$('avDef').classList.toggle('on',w==='def');$('avMine').classList.toggle('on',w==='mine')};
 $('avDef').addEventListener('click',()=>avPick('def'));
 $('avMine').addEventListener('click',()=>{if(avMine&&avUse!=='mine'){avPick('mine');return}$('avFile').click()});
 $('avFile').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
  const url=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{const s=Math.min(im.naturalWidth,im.naturalHeight),c=document.createElement('canvas');c.width=c.height=256;
   c.getContext('2d').drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,256,256);URL.revokeObjectURL(url);
   avMine=c.toDataURL('image/jpeg',.88);const mi=$('avMineImg');mi.src=avMine;mi.hidden=false;$('avMine').querySelector('.avplus').hidden=true;avPick('mine')};
  im.onerror=()=>{URL.revokeObjectURL(url);toast('Không mở được ảnh này, thử ảnh khác')};im.src=url});
 $('aback').addEventListener('click',()=>{view('name');taoHinh()});
 $('ngo').addEventListener('click',()=>{const n=pname;if(!GAME_READY){pend=n;const b=$('ngo');b.textContent='Đang tải…';b.disabled=true;return}startGame(n)});
 function startGame(name){
  P.name=name;P.nh=pnh;P.nhf=1;P.nhs={};nhSan(pnh,1);P.av=avUse==='mine'&&avMine?avMine:null;setAvatar(P.av);
  started=1;paused=0;if(typeof dpGiveKy==='function')dpGiveKy();t0=0;inp.blur();
  beginMortal();   // phàm nhân: ngồi thiền trên đá âm dương, chờ khai mở linh căn
  document.body.classList.add('playing');
  menu.classList.add('out');setTimeout(()=>{menu.style.display='none'},400);
  saveStart();taiVao(()=>toast('Chào mừng đạo hữu '+name+'!'));
 }
 function taoHinh(){nhMo({k:pnh,t:pname,ok(k){pnh=k;NHH.toi=k;nhSan(k);const i=$('avDef').querySelector('img');i.dataset.nh=k;i.src=nhAv(k)||withVer('assets/ui/avatar-default.png');view('ava')},ve(){view('name')}})}
 function submit(){
  const n=inp.value.normalize('NFC').replace(/\s+/g,' ').trim();
  if(n.length<2){err.textContent='Tên cần có ít nhất 2 ký tự.';inp.focus();return}
  if(!/^[\p{L}\p{M}\p{N} ]+$/u.test(n)){err.textContent='Tên chỉ gồm chữ, số và khoảng trắng.';inp.focus();return}
  pname=n;inp.blur();taoHinh();   // bước tiếp: tạo hình, rồi chọn ảnh đại diện
 }
 $('nnext').addEventListener('click',submit);
 inp.addEventListener('input',()=>{err.textContent=''});
 // giữ phím gõ trong ô nhập, không để điều khiển game (W/A/S/D, E, C...) chặn mất
 inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();submit()}else if(e.key==='Escape'){inp.blur();view('main')}});
 inp.addEventListener('keyup',e=>e.stopPropagation());
})();
