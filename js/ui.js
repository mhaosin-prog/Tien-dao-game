// Giao diện: toàn màn hình, thông báo, menu chính & đặt tên
// ===== nút toàn màn hình =====
const toastEl=document.getElementById('toast'),de=document.documentElement;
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
// không còn nút ngoài màn hình: bấm vào chơi là tự toàn màn hình và xoay ngang; muốn bật tắt lại thì vào Cài Đặt
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#newBtn,#contBtn,#cnP [data-load],#nhP.tao #nhOk');if(!b||isFS()||!matchMedia('(pointer:coarse)').matches)return;const q=de.requestFullscreen||de.webkitRequestFullscreen;if(q)try{Promise.resolve(q.call(de)).then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(_){}},true);
// ===== bật/tắt âm thanh (nhớ lựa chọn) =====
SFX.on=true;   // đã bỏ nút âm thanh: luôn bật
// ===== menu chính =====  (chọn và tạo nhân vật: nhan-vat.js)
(function(){
 const view=window.uiView=v=>{$('tkv').hidden=v!=='tk';$('mainv').hidden=v!=='main'};
 const SOON={settings:'Cài đặt',quit:'Thoát'};
 document.querySelectorAll('#mainv [data-act]').forEach(b=>b.addEventListener('click',()=>{
  const a=b.dataset.act;
  if(document.readyState==='loading'){if(!b._doi){b._doi=1;addEventListener('DOMContentLoaded',()=>{b._doi=0;b.click()},{once:true})}return}   // bấm khi mã còn đang tải: chờ tải xong rồi mới mở
  if(a==='new')cnMo();
  else if(a==='cont'){const i=+b.dataset.o;if(i)saveLoad(i);else cnMo()}
  else if(a==='settings')openGfx();
  else if(a==='login')mangMo();
  else toast(SOON[a]+': tính năng này sẽ có trong bản sau.');
 }));
})();
