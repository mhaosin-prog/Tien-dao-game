// Kiểm tra phiên bản mới: so số trong nhãn #ver với version.json trên máy chủ (không dùng bộ nhớ đệm)
(function(){
 const cur=(document.getElementById('ver').textContent||'').replace(/^v/,'').trim();
 const upd=document.getElementById('upd');let shown='';
 async function check(){
  try{
   const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
   const v=String((await r.json()).v||'').trim();
   if(v&&v!==cur&&v!==shown){shown=v;upd.textContent='Có phiên bản mới v'+v+' · Chạm để cập nhật';upd.classList.add('show')}
  }catch(e){}
 }
 upd.addEventListener('click',()=>{const u=new URL(location.href);u.searchParams.set('v',shown||Date.now());location.replace(u.toString())});
 check();setInterval(check,60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
})();
