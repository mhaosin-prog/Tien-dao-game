// NÚT DƯỚI BẢN ĐỒ NHỎ: Nhiệm Vụ và Nhẫn để sẵn bên ngoài vì hay dùng; nút bốn ô vuông (kgB) mở bảng lớn (kgM) có Nhân Vật, Linh Căn, Luyện Thể, Đạo Hữu, Tông Môn, Cài Đặt.
// Muốn thêm mục mới: thêm một nút vào kgH, lưới tự xếp.
const kgR=document.createElement('div'),kgB=document.createElement('button'),kgM=document.createElement('div'),kgH=document.createElement('div');kgR.id='kgR';kgB.id='kgB';kgM.id='kgM';kgH.id='kgH';kgM.hidden=true;
kgB.setAttribute('aria-label','Mở bảng nút');kgB.innerHTML='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7.6" height="7.6" rx="2"/><rect x="13.400" y="3" width="7.6" height="7.6" rx="2"/><rect x="3" y="13.400" width="7.6" height="7.6" rx="2"/><rect x="13.400" y="13.400" width="7.6" height="7.6" rx="2"/></svg>';
kgR.appendChild(document.getElementById('nhanBtn'));kgR.appendChild(kgB);document.body.appendChild(kgR);
kgM.innerHTML='<div><button class="x" aria-label="Đóng">✕</button></div>';kgM.firstChild.appendChild(kgH);document.body.appendChild(kgM);
for(const k of ['charBtn','lcBtn','theBtn'])kgH.appendChild(document.getElementById(k));
const kgCai=document.createElement('button');kgCai.id='kgCai';kgCai.textContent='Cài đặt';kgH.appendChild(kgCai);
const kgMo=()=>!kgM.hidden;
function kgDat(on){if(on&&(!started||P.lock))return;if(kgM.hidden===!on)return;kgM.hidden=!on;if(on)for(const h in held)held[h]=0}
tapBtn(kgB,()=>{if(!kgMo()){kgDat(1);SFX.play('step')}});tapBtn(kgCai,()=>openGfx());
// bấm một mục thì mở mục đó và cất bảng; bấm ra ngoài hoặc ✕ thì cất bảng
kgM.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('#kgH button')){SFX.play('step');kgDat(0)}else if(e.target===kgM||e.target.closest('.x')){e.preventDefault();kgDat(0);eatClick()}});
addEventListener('keydown',e=>{if(e.key==='Escape')kgDat(0)});
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(!kgM.hidden&&(P.lock||FD.to||SG))kgDat(0)}}
// ===== nhắc lúc máu yếu (người mới, tới Tầng 3) =====
let kgYeu=0;{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(kgYeu>0)kgYeu-=dt;if(SG||DU||kgYeu>0||!P.ctr||P.nd<28||P.lv>3||P.ko>0||P.lock||!FIGHT()||P.hp>ST.hp*.35)return;const i=P.qs.findIndex(id=>id&&/^dan-(sinh-co|hoi-xuan)/.test(id)&&invN(id));if(i<0||HOT.length)return;kgYeu=45;toast('Máu yếu rồi! Đừng ham chiến, lùi lại rồi bấm ô '+(i+1)+' để cắn đan')}}
// ===== đan độc vượt 20: tu luyện bắt đầu chậm =====
let kgDoc=null;{const _=toxTick;toxTick=function(dt){_(dt);const t=P.tox||0;if(kgDoc!==null&&kgDoc<20&&t>=20&&t<50&&!SG)toast('Đan độc đã quá 20: tu luyện bắt đầu chậm lại. Nghỉ cắn đan một lúc cho độc tan');kgDoc=t}}
