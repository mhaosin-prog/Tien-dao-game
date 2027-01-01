// CHỈ CHƠI MÀN NGANG: máy cảm ứng dựng dọc thì che kín, dừng game (trừ lúc đang đấu với người khác), bấm nút để vào toàn màn hình và tự xoay ngang.
let docKhoa=0;{const q=matchMedia('(orientation:portrait) and (pointer:coarse)'),S=document.getElementById('docS');
 const xet=()=>{const d=q.matches,a=document.activeElement;if(d===document.body.classList.contains('dockhoa'))return;document.body.classList.toggle('dockhoa',d);docKhoa=d&&!DU?1:0;if(d){ctlReset();if(a&&a.blur)a.blur();if(started)saveNow()}S.textContent=''};
 q.addEventListener?q.addEventListener('change',xet):q.addListener(xet);addEventListener('resize',xet);xet();
 document.getElementById('docB').addEventListener('click',async()=>{const e=document.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;try{if(!document.fullscreenElement&&f)await f.call(e);await screen.orientation.lock('landscape')}catch(_){S.textContent='Máy này không cho tự xoay. Bạn tắt khoá xoay màn hình rồi xoay ngang điện thoại nhé.'}});
 for(const k of ['pointerdown','click'])document.getElementById('doc').addEventListener(k,e=>e.stopPropagation())}
