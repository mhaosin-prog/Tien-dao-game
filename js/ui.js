// Giao diện: toàn màn hình, thông báo, menu chính & đặt tên
// ===== nút toàn màn hình =====
const fsBtn=document.getElementById('fs'),toastEl=document.getElementById('toast'),de=document.documentElement;
const isFS=()=>document.fullscreenElement||document.webkitFullscreenElement;
let toastT=0;function toast(s){toastEl.textContent=s;toastEl.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.style.opacity=0,3500)}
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
const sndBtn=document.getElementById('snd'),sndSync=()=>sndBtn.classList.toggle('mute',!SFX.on);sndSync();
sndBtn.addEventListener('click',()=>{SFX.on=!SFX.on;sndSync();toast(SFX.on?'Đã bật âm thanh':'Đã tắt âm thanh')});
const fsSync=()=>fsBtn.classList.toggle('on',!!isFS());
document.addEventListener('fullscreenchange',fsSync);document.addEventListener('webkitfullscreenchange',fsSync);
// ===== menu chính & đặt tên =====
(function(){
 const menu=$('menu'),mainv=$('mainv'),namev=$('namev'),inp=$('pname'),err=$('nerr');
 const view=v=>{mainv.hidden=v!=='main';namev.hidden=v!=='name'};
 const SOON={login:'Đăng nhập',settings:'Cài đặt',quit:'Thoát'};
 document.querySelectorAll('#mainv [data-act]').forEach(b=>b.addEventListener('click',()=>{
  const a=b.dataset.act;
  if(a==='new'){view('name');inp.value='';err.textContent='';inp.focus()}
  else toast(SOON[a]+': tính năng này sẽ có trong bản sau.');
 }));
 $('nback').addEventListener('click',()=>{inp.blur();view('main')});
 let pend=null;
 window.onGameReady=()=>{if(pend){const n=pend;pend=null;$('ngo').textContent='Vào game';$('ngo').disabled=false;startGame(n)}};
 function startGame(name){
  P.name=name;
  started=1;paused=0;t0=0;inp.blur();
  beginMortal();   // phàm nhân: ngồi thiền trên đá âm dương, chờ khai mở linh căn
  document.body.classList.add('playing');
  menu.classList.add('out');setTimeout(()=>{menu.style.display='none'},400);
  toast('Chào mừng đạo hữu '+name+'!');
 }
 function submit(){
  const n=inp.value.normalize('NFC').replace(/\s+/g,' ').trim();
  if(n.length<2){err.textContent='Tên cần có ít nhất 2 ký tự.';inp.focus();return}
  if(!/^[\p{L}\p{M}\p{N} ]+$/u.test(n)){err.textContent='Tên chỉ gồm chữ, số và khoảng trắng.';inp.focus();return}
  if(!GAME_READY){pend=n;const b=$('ngo');b.textContent='Đang tải…';b.disabled=true;inp.blur();return}   // chờ tải xong rồi tự vào game
  startGame(n);
 }
 $('ngo').addEventListener('click',submit);
 inp.addEventListener('input',()=>{err.textContent=''});
 // giữ phím gõ trong ô nhập, không để điều khiển game (W/A/S/D, E, C...) chặn mất
 inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();submit()}else if(e.key==='Escape'){inp.blur();view('main')}});
 inp.addEventListener('keyup',e=>e.stopPropagation());
})();
