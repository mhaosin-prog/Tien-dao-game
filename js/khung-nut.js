// KHUNG NÚT: Nhân Vật, Linh Căn, Nhẫn, Luyện Thể, Đạo Hữu gom vào một hàng ngang dưới bản đồ nhỏ. Bấm > để mở, bấm < để gọn lại. Nhớ trạng thái ở máy (tt-khung).
const kgR=document.createElement('div'),kgB=document.createElement('button');kgR.id='kgR';kgB.id='kgB';
kgR.innerHTML='<div id="kgH"></div>';kgR.appendChild(kgB);document.body.appendChild(kgR);
for(const k of ['charBtn','lcBtn','nhanBtn','theBtn'])kgR.firstChild.appendChild(document.getElementById(k));
const kgMo=()=>kgR.classList.contains('mo');
function kgDat(on){kgR.classList.toggle('mo',!!on);kgB.textContent=on?'<':'>';kgB.setAttribute('aria-label',on?'Thu gọn các nút':'Mở các nút nhân vật');try{localStorage.setItem('tt-khung',on?'1':'')}catch(_){}}
{let c='';try{c=localStorage.getItem('tt-khung')||''}catch(_){}kgDat(c==='1')}
kgB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();kgDat(!kgMo());eatClick();SFX.play('step')});
// ===== nhắc lúc máu yếu (người mới, tới Tầng 3) =====
let kgYeu=0;{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(kgYeu>0)kgYeu-=dt;if(SG||DU||kgYeu>0||!P.ctr||P.nd<28||P.lv>3||P.ko>0||P.lock||!FIGHT()||P.hp>ST.hp*.35)return;const i=P.qs.findIndex(id=>id&&/^dan-(sinh-co|hoi-xuan)/.test(id)&&invN(id));if(i<0||HOT.length)return;kgYeu=45;toast('Máu yếu rồi! Đừng ham chiến, lùi lại rồi bấm ô '+(i+1)+' để cắn đan')}}
// ===== đan độc vượt 20: tu luyện bắt đầu chậm =====
let kgDoc=null;{const _=toxTick;toxTick=function(dt){_(dt);const t=P.tox||0;if(kgDoc!==null&&kgDoc<20&&t>=20&&t<50&&!SG)toast('Đan độc đã quá 20: tu luyện bắt đầu chậm lại. Nghỉ cắn đan một lúc cho độc tan');kgDoc=t}}
