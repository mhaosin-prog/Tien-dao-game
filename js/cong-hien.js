// ĐIỂM CỐNG HIẾN: góp 10 linh thạch vào quỹ tông được 1 điểm (tính cả phần đã góp trước đây), người đặt sách nhận điểm khi có người đổi. Dùng để đổi công pháp và dược liệu.
// Máy chủ: dcc/{tông}/{uid} tổng điểm được cộng ngoài phần góp quỹ · dcx/{tông}/{uid} tổng điểm đã tiêu (chỉ chính chủ ghi, luật chặn tiêu quá số đang có). Đang có = góp/10 + cộng - tiêu.
// Mỗi lần tiêu ghi trước vào nhân vật: P.chd={t tông,x tổng tiêu sẽ thành,luc,sach|id,n}; mạng đứt thì sau đối chiếu dcx trên máy chủ để biết đã tiêu hay chưa.
const CDG={c:{},x:0,luat:0,ban:0,san:0},CDG_TY=10;
P.chd=0;SAVE_P.push('chd');{const _=saveApply;saveApply=function(d){P.chd=0;_(d);if(P.chd&&(typeof P.chd!=='object'||!P.chd.t))P.chd=0}}
const chdKiem=u=>Math.floor((TMC.q[u]>0?TMC.q[u]:0)/CDG_TY)+(CDG.c[u]>0?CDG.c[u]:0),chdCo=()=>Math.max(0,chdKiem(MANG.uid)-CDG.x),chdSo=n=>'🏵️ '+dhTien(n);
{const _=tmcNghe;tmcNghe=function(id,S){_(id,S);Object.assign(CDG,{c:{},x:0,luat:0,san:0});const ve=()=>{tmgVe();tkcVe();dvVe()},hong=e=>{if(clLuat(e))CDG.luat=1;ve()};
 S(MANG.T.gtri('dcc/'+id,v=>{if(TMG.id!==id)return;CDG.c=v&&typeof v==='object'?v:{};ve()},hong));
 S(MANG.T.gtri('dcx/'+id+'/'+MANG.uid,v=>{if(TMG.id!==id)return;CDG.x=v>0?v:0;CDG.san=1;ve()},hong))}}
// tiêu g điểm cho món m ({sach:mã} hoặc {id,n}); them: các ghi khác đi cùng một lượt
async function chdTieu(g,m,them){if(!tmgCo()||CDG.luat)return 'Máy chủ chưa có luật điểm cống hiến';if(!CDG.san)return 'Đang đọc điểm, thử lại sau giây lát';if(P.chd||CDG.ban)return 'Lần đổi trước chưa xong, chờ một chút';if(!(g>0)||chdCo()<g)return 'Không đủ điểm cống hiến';
 const t=TMG.id,x=CDG.x+g;CDG.ban=1;P.chd=Object.assign({t,x,luc:Date.now()},m);saveNow();try{if(!await dhLuu()){P.chd=0;saveNow();return 'Chưa lưu được lên tài khoản nên chưa đổi'}
  try{await tmgGop(Object.assign({['dcx/'+t+'/'+MANG.uid]:x},them))}catch(e){if(clLuat(e)){P.chd=0;saveNow();return 'Món này vừa hết hoặc vừa đổi giá, điểm vẫn còn nguyên'}return 'Mạng chậm, lát nữa sẽ tự đối chiếu'}
  if(TMG.id===t)CDG.x=Math.max(CDG.x,x);chdNhan();return ''}finally{CDG.ban=0}}
function chdNhan(){const q=P.chd;if(!q)return;P.chd=0;if(q.sach)tkcKho().sach[q.sach]=1;else if(q.goi){const x=dhMoGoi(q.goi,'lay'+q.x);if(x){invPut(x.id,x.n);q.id=x.id}}else if(ITEMS[q.id])invPut(q.id,q.n);saveNow();charPanel.refresh();SFX.play('grand');toast('Đổi được '+(q.sach?ITEMS[q.sach].name:(ITEMS[q.id]||{name:'món đồ'}).name+(q.n>1?' ×'+q.n:'')));dhLuu()}
async function chdDo(){const q=P.chd;if(!q||CDG.ban||!started||SG||!clCo()||CL.u!==MANG.uid||Date.now()-q.luc<15e3)return;CDG.ban=1;try{const v=await clHan(MANG.T.lay('dcx/'+q.t+'/'+MANG.uid),9000);if(P.chd!==q)return;if(v>=q.x)chdNhan();else{P.chd=0;saveNow();toast('Lần đổi trước chưa thành, điểm vẫn còn nguyên')}}catch(e){if(clLuat(e)){P.chd=0;saveNow()}}finally{CDG.ban=0}}
let chdCd=12;{const _=updateMinimap;updateMinimap=function(dt){_(dt);if((chdCd-=dt||.016)<=0){chdCd=12;if(P.chd)chdDo()}}}
