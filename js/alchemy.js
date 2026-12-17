// Bảng Luyện Đan: mở khi đứng cạnh Đan Lò đã đặt ở Gia Viên.
// 5 ô dược liệu nằm trên 5 đỉnh trận ngũ hành; lò ở giữa là nút luyện (sáng lên khi đủ 5 vị).
// Hai ô hai bên: Chân Hỏa (trái), Đá Tỷ Lệ (phải) – hiện đang khoá.
const ALC_N=5,ALC_POS=[[.4996,.323],[.598,.452],[.561,.659],[.438,.659],[.401,.452]];   // vị trí đỉnh ngũ giác trên ảnh nền (tỉ lệ)
const alc=document.createElement('div');alc.id='alc';alc.hidden=true;
alc.innerHTML='<div class="alcbox"><div class="alct" id="alcT">⚗️ Luyện Đan</div><button class="ix" id="alcX">✕</button>'+
 ALC_POS.map((p,i)=>'<button class="alcs" data-i="'+i+'" style="left:'+(p[0]*100)+'%;top:'+(p[1]*100)+'%"></button>').join('')+
 '<button class="alclo" id="alcLo" style="left:49.96%;top:49.5%"><img id="alcLoImg" alt=""></button>'+
 '<button class="alcx fire" id="alcFire" style="left:21%;top:52%"><small>Chân Hỏa</small></button>'+
 '<button class="alcx stone" id="alcStone" style="left:79%;top:52%"><small>Đá Tỷ Lệ</small></button>'+
 '<div class="alcmsg" id="alcMsg"></div></div>';
document.body.appendChild(alc);
const herbPick=document.createElement('div');herbPick.id='herbPick';herbPick.hidden=true;
herbPick.innerHTML='<div class="spbox"><div class="ibar"><span class="ibt">🌿 Chọn dược liệu</span><button class="ix" id="hpX">✕</button></div><div class="spgrid" id="hpGrid"></div></div>';
document.body.appendChild(herbPick);
const ALC={f:null,slots:Array(ALC_N).fill(null)};
const used=id=>ALC.slots.filter(s=>s===id).length;
function openAlchemy(f){ALC.f=f;ALC.slots=Array(ALC_N).fill(null);const it=ITEMS[f.id];
 document.getElementById('alcT').textContent='⚗️ Luyện Đan · '+it.name;const img=document.getElementById('alcLoImg');img.src=withVer(it.icon);
 alc.hidden=false;renderAlc()}
function renderAlc(){
 alc.querySelectorAll('.alcs').forEach((b,i)=>{const id=ALC.slots[i];b.classList.toggle('full',!!id);
  b.innerHTML=id?'<img src="'+withVer(ITEMS[id].icon)+'" alt="">':'';b.title=id?ITEMS[id].name:''});
 const n=ALC.slots.filter(Boolean).length,ready=n===ALC_N;
 document.getElementById('alcLo').classList.toggle('ready',ready);
 document.getElementById('alcMsg').textContent=ALC.busy?'Đang luyện đan… '+Math.ceil(ALC.busy)+'s':ready?'Đủ '+ALC_N+' vị · bấm lò để luyện (sai đan phương sẽ mất dược liệu)':'Bỏ dược liệu vào ô trống ('+n+'/'+ALC_N+')';
 document.getElementById('alcLo').classList.toggle('busy',!!ALC.busy);
}
alc.querySelectorAll('.alcs').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;if(ALC.busy)return;
 if(ALC.slots[i]){ALC.slots[i]=null;renderAlc();SFX.play('step');return}   // bấm ô đã có: lấy dược liệu ra
 const own=INV.filter(e=>ITEMS[e.id]&&ITEMS[e.id].cat==='lieu'&&e.n-used(e.id)>0).map(e=>ITEMS[e.id]),G=document.getElementById('hpGrid');
 G.innerHTML=own.length?own.map(it=>'<button class="spit" data-id="'+it.id+'"><img src="'+withVer(it.icon)+'" alt=""><i>'+(invN(it.id)-used(it.id))+'</i><b>'+it.name+'</b><small>'+it.grade+'</small></button>').join('')
  :'<div class="tpempty">Không còn dược liệu nào trong Nhẫn Trữ Vật.<br>Hái ở Hoang Dã, trồng ở ruộng Gia Viên hoặc mua ở Dược Lão.</div>';
 herbPick.dataset.i=i;herbPick.hidden=false}));
herbPick.addEventListener('click',e=>{const b=e.target.closest('.spit');if(!b)return;ALC.slots[+herbPick.dataset.i]=b.dataset.id;herbPick.hidden=true;SFX.play('absorb');renderAlc();toast('Bỏ vào lò: '+ITEMS[b.dataset.id].name)});
document.getElementById('hpX').addEventListener('click',()=>{herbPick.hidden=true});
herbPick.addEventListener('pointerdown',e=>{if(e.target===herbPick)herbPick.hidden=true});
document.getElementById('alcX').addEventListener('click',()=>{alc.hidden=true});
alc.addEventListener('pointerdown',e=>{if(e.target===alc)alc.hidden=true});
['alcFire','alcStone'].forEach(id=>document.getElementById(id).addEventListener('click',e=>{const b=e.currentTarget;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
 toast((id==='alcFire'?'Chân Hỏa':'Đá Tỷ Lệ')+' chưa mở');SFX.play('step')}));
// luyện: trừ 5 vị ngay, lửa cháy 3 giây rồi ra kết quả. Đúng tổ hợp + có đan phương → tỉ lệ thành = độ hoàn chỉnh tốt nhất đang có.
const ALC_T=3;
document.getElementById('alcLo').addEventListener('click',()=>{if(ALC.busy)return;const n=ALC.slots.filter(Boolean).length;
 if(n<ALC_N){toast('Cần đủ '+ALC_N+' vị dược liệu');return}
 const need={};for(const s of ALC.slots)need[s]=(need[s]||0)+1;for(const id in need)if(invN(id)<need[id]){toast('Không đủ '+ITEMS[id].name+' trong nhẫn');return}
 for(const id in need)invTake(id,need[id]);ALC.brew=[...ALC.slots];ALC.busy=ALC_T;SFX.play('ascend');renderAlc();charPanel.refresh()});
function updateAlchemy(dt){
 if(!ALC.busy)return;ALC.busy=Math.max(0,ALC.busy-dt);if(!alc.hidden)renderAlc();
 if(ALC.busy>0)return;
 const p=dpMatch(ALC.brew),q=p?dpBest(p.id):0,lo=ITEMS[ALC.f.id].lo||1;ALC.slots=Array(ALC_N).fill(null);
 let msg,ok=false;
 if(!p)msg='Dược tính xung khắc, tổ hợp này không thành đan. Dược liệu hoá tro.';
 else if(!q)msg='Chưa có đan phương '+p.name+' trong Đan Phương Ký, dược lực tán loạn. Luyện thất bại.';
 else if(Math.random()*100<q){ok=true;const k=1+(lo>=2&&Math.random()<.3?1:0);invAdd(p.id,k);msg='Thành đan! Nhận '+k+' '+p.name+'.';if(dpEnlighten(p))msg+=' ✦ Ngộ đạo: '+p.name+' thành Hoàn Mỹ Đan Phương!'}
 else msg='Hỏa hầu chưa tới, '+p.name+' luyện thất bại (tỉ lệ '+q+'%).';
 toast(msg);SFX.play(ok?'perfect':'hitH');if(ALC.f)spark(ALC.f.x,ALC.f.y-60,ok?'#ffe08a':'#888',ok?16:8,90,.8,40);
 const m=document.getElementById('alcMsg');if(!alc.hidden){renderAlc();m.textContent=msg}charPanel.refresh()}
