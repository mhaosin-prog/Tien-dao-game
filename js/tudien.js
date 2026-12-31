// ===== Từ Điển: Dược Liệu và Đan Phương (một cuốn sách mở hai trang) =====
// Từ Điển Dược Liệu: đủ mọi vị, vị chưa từng có trong nhẫn chỉ hiện bóng đen và tên. Có vào nhẫn lần đầu → mở khóa, có thông báo.
// Từ Điển Đan Phương: đan chưa từng thấy đen hoàn toàn (???), đang dang dở sáng mờ, Hoàn Mỹ sáng rực. Ghi được / lên bậc → thông báo.
const HERB_ALL=HERBS.map(h=>h.id);
P.seenH={};
ITEMS['td-duoc']={id:'td-duoc',name:'Từ Điển Dược Liệu',cat:'phuong',type:'Bảo vật · Từ điển',grade:'Nhất Phẩm',icon:'assets/recipe/tudien-duoc.png',
 main:['Dược liệu đã biết','—'],sub:[],sec2:'✦ Thông tin',desc:'Cuốn từ điển ghi chép mọi dược liệu trong thiên hạ. Dược liệu từng qua tay (có trong Nhẫn Trữ Vật) sẽ hiện rõ hình dạng và công dụng; chưa từng gặp chỉ là một bóng đen.',use:1,useTxt:'📖 Mở Từ Điển',tdduoc:1,nosell:1};
// thông báo gộp: nhiều vị cùng lúc (ví dụ nút quản trị) chỉ báo một lần
let tdQ=[],tdT=0;
function tdNote(s){tdQ.push(s);clearTimeout(tdT);tdT=setTimeout(()=>{const q=tdQ;tdQ=[];toast(q.length===1?q[0]:q[0].split(':')[0]+': mở khóa '+q.length+' mục mới');SFX.play('perfect')},60)}
{const _ia=invAdd;invAdd=function(id,n){const r=_ia(id,n);if(r&&ITEMS[id]&&ITEMS[id].cat==='lieu'&&!P.seenH[hGoc(id)]){P.seenH[hGoc(id)]=1;if(started&&invN('td-duoc'))tdNote('📗 Từ Điển Dược Liệu: mở khóa '+ITEMS[hGoc(id)].name)}return r}}
// bách khoa của nghề được tặng khi có lò, án, bàn của nghề đó (sách tấn thăng thì phải mua)
const BK_TANG=[[/^dan-lo-\d/,['dp-ky','td-duoc']],[/^lo-ren/,['td-khi']],[/^phu-an/,['td-phu']],[/^tran-ban/,['td-tran']]];
function bkTang(id){const r=[];for(const [re,L] of BK_TANG)if(re.test(id))for(const t of L)if(ITEMS[t]&&!invN(t)){invPut(t,1);r.push(ITEMS[t].name)}return r}
{const _ia=invAdd;invAdd=function(id,n){const r=_ia(id,n);if(r&&started&&id){const L=bkTang(id);if(L.length)setTimeout(()=>toast('Tặng kèm: '+L.join(', ')),900);if(/^dp-(?!ky)/.test(id)&&!invN('dp-ky'))invPut('dp-ky',1)}return r}}
dpGiveKy=function(){for(const o of [...INV,...FURN])bkTang(o.id);if(P.dpk&&Object.keys(P.dpk).length&&!invN('dp-ky'))invPut('dp-ky',1)}
// theo dõi Từ Điển Đan Phương: ghi chép mới / lên bậc
let dpSeen={};
setInterval(()=>{if(!started)return;for(const p of PILLS){if(!p.recipe)continue;const n=dpN(p.k),o=dpSeen[p.k]||0;if(n!==o){dpSeen[p.k]=n;
 if(n>o)tdNote('📕 Từ Điển Đan Phương: '+(o?p.name+' lên '+DP_LV[n][0]+' '+DP_LV[n][1]+'%':'ghi chép '+p.name+' ('+DP_LV[n][0]+' '+DP_LV[n][1]+'%)'))}}},700);
// ===== giao diện sách =====
const book=document.createElement('div');book.id='book';book.hidden=true;
book.innerHTML='<div class="bkbox"><div class="bktabs"><button data-m="duoc">📗 Dược Liệu</button><button data-m="dan">📕 Đan Phương</button><button data-m="khi">📘 Khí Đồ</button><button data-m="phu">📙 Phù Đồ</button><button data-m="tran">🚩 Trận Đồ</button></div><button class="bkx" id="bkX">✕</button>'+
 '<div class="bkpage l"><div class="bkt" id="bkT"></div><div class="bkgrid" id="bkG"></div></div><div class="bkpage r" id="bkR"></div></div>';
document.body.appendChild(book);
const $b=id=>document.getElementById(id);let BK={m:'duoc',sel:null,fresh:null};
function bookOpen(m,sel,fresh){BK={m,sel:sel||null,fresh:fresh||null};book.hidden=false;bookRender()}
function bookRender(){const m=BK.m;book.querySelectorAll('.bktabs button').forEach(b=>{b.classList.toggle('on',b.dataset.m===m);b.hidden=b.dataset.m!==m});   // mở cuốn nào chỉ xem cuốn đó
 if(m==='duoc'){const n=HERB_ALL.filter(h=>P.seenH[h]).length;$b('bkT').innerHTML='Từ Điển Dược Liệu <small>'+n+'/'+HERB_ALL.length+'</small>';
  $b('bkG').innerHTML=HERB_ALL.map((h,i)=>(!i||ITEMS[h].grade!==ITEMS[HERB_ALL[i-1]].grade?'<div class="bksec">'+ITEMS[h].grade+' <small>'+HERB_ALL.filter(x=>ITEMS[x].grade===ITEMS[h].grade&&P.seenH[x]).length+'/'+HERB_ALL.filter(x=>ITEMS[x].grade===ITEMS[h].grade).length+'</small></div>':'')+'<button class="bkc'+(P.seenH[h]?'':' dark')+(BK.sel===h?' sel':'')+'" data-id="'+h+'"><img src="'+withVer(ITEMS[h].icon)+'" alt=""><b>'+ITEMS[h].name+'</b></button>').join('')}
 else if(m==='khi'){const all=FG_SETS.flatMap(s=>FG_P.map(p=>[s,p])),seen=all.filter(([s,p])=>kdN(s,p)).length;$b('bkT').innerHTML='Từ Điển Khí Đồ <small>'+seen+'/'+all.length+' · Hoàn Mỹ '+kdHM()+'</small>';
  $b('bkG').innerHTML=all.map(([s,p],i)=>{const n=kdN(s,p),S=GSETS.find(x=>x.k===s),k=s+'-'+p;return (i%6===0?'<div class="bksec">Bộ '+S.n+'</div>':'')+'<button class="bkc '+(n>=4?'full':n?'part':'dark')+(BK.sel===k?' sel':'')+'" data-id="'+k+'"><img src="'+withVer('assets/gear/'+s+'-'+p+'.png')+'" alt=""><b>'+(n?S.pn[p]:'???')+'</b>'+(n?'<small>'+KD_LV[n][1]+'%</small>':'')+'</button>'}).join('')}
 else if(m==='phu'){const seen=PHU_DEF.filter(d=>pdN(d.k)).length,hm=PHU_DEF.filter(d=>pdN(d.k)>=4).length;$b('bkT').innerHTML='Từ Điển Phù Đồ <small>'+seen+'/'+PHU_DEF.length+' · Hoàn Mỹ '+hm+'</small>';
  $b('bkG').innerHTML='<div class="bksec">Phẩm của phù là tu vi người vẽ</div>'+PHU_DEF.map(d=>{const n=pdN(d.k);return '<button class="bkc '+(n>=4?'full':n?'part':'dark')+(BK.sel===d.k?' sel':'')+'" data-id="'+d.k+'"><img src="'+phIcoU(d.k)+'" alt=""><b>'+(n?d.n:'???')+'</b>'+(n?'<small>'+KD_LV[n][1]+'%</small>':'')+'</button>'}).join('')}
 else if(m==='tran'){$b('bkT').innerHTML='Từ Điển Trận Đồ <small>'+TRF.filter(d=>trN(d.k)).length+'/'+TRF.length+' · Hoàn Mỹ '+TRF.filter(d=>trN(d.k)>=4).length+'</small>';$b('bkG').innerHTML=tranGrid()}
 else{const ks=PILLS.filter(p=>p.recipe),seen=ks.filter(p=>dpN(p.k)).length,full=ks.filter(p=>dpN(p.k)>=5).length;$b('bkT').innerHTML='Từ Điển Đan Phương <small>'+seen+'/'+ks.length+' · Hoàn Mỹ '+full+'</small>';
  $b('bkG').innerHTML=ks.map((p,i)=>{const n=dpN(p.k);return (!i||ks[i-1].grade!==p.grade?'<div class="bksec">'+p.grade+'</div>':'')+'<button class="bkc '+(n>=5?'full':n?'part':'dark')+(BK.sel===p.k?' sel':'')+'" data-id="'+p.k+'"><img src="'+withVer(p.icon)+'" alt=""><b>'+(n?p.name:'???')+'</b>'+(n?'<small>'+DP_LV[n][1]+'%</small>':'')+'</button>'}).join('')}
 $b('bkG').querySelectorAll('.bkc').forEach(b=>b.onclick=()=>{BK.sel=b.dataset.id;BK.fresh=null;bookRender()});
 $b('bkR').innerHTML=m==='duoc'?herbPage(BK.sel):m==='khi'?khiPage(BK.sel):m==='phu'?phuPage(BK.sel):m==='tran'?tranPage(BK.sel):danPage(BK.sel)}
function khiPage(k){if(!k)return '<div class="bkhint">Chọn một Khí Đồ bên trái để xem.</div>';const [s,p]=k.split('-'),n=kdN(s,p),S=GSETS.find(x=>x.k===s),T=ITEMS[gid(s,p,1)],drop=s!=='lang';
 if(!n)return '<div class="bkhd"><img class="dark" src="'+withVer('assets/gear/'+s+'-'+p+'.png')+'" alt=""><div><b>???</b><small>Bộ '+S.n+'</small></div></div><div class="bkp">Chưa có mảnh Tàn Đồ nào của món này.</div><div class="bkp"><i>Gợi ý:</i> '+(drop?'Tàn Đồ '+S.n+' rơi từ yêu thú Trúc Cơ: '+FG_TC[s].slice(0,3).map(id=>ITEMS[id].sub[0][1]).join(', ')+'.':'Thương Nhân bán Tàn Đồ.')+'</div>';
 const m=fgMat(s,p);
 return '<div class="bkhd"><img src="'+withVer('assets/gear/'+s+'-'+p+'.png')+'" alt=""><div><b>'+S.pn[p]+'</b><small>'+KD_LV[n][0]+' '+KD_LV[n][1]+'% · hệ số tỉ lệ ×'+String(KD_F[n]).replace('.',',')+'</small><small>Phẩm cao nhất: <em>'+GQ_N[KD_CAP[n]]+'</em> · Linh Hồn cần '+FG_REQ[s]+'</small></div></div>'+
  '<img class="kdimg" src="'+withVer('assets/forge/kdf-'+s+'-'+n+'.png')+'" alt="">'+
  '<div class="bkp"><i>Chỉ số chính (1 trong):</i> '+T.gear.opts+'</div>'+
  '<ol class="bkl">'+Object.keys(m).map(id=>'<li><img src="'+withVer(ITEMS[id].icon)+'" alt=""><span>'+m[id]+' '+ITEMS[id].name+'</span><i>Có '+invN(id)+'</i></li>').join('')+'</ol>'+
  (n<4?'<div class="bkp">Còn '+(4-n)+' mảnh Tàn Đồ nữa để thành Hoàn Mỹ. '+(drop?'Săn Mặc Lân Mãng, yêu thú Trúc Cơ để nhặt thêm.':'Mua ở Thương Nhân.')+'</div>':'<div class="bkp ok">✦ Khí Đồ Hoàn Mỹ · có thể rèn ra Cực Phẩm</div>')}
function phuPage(k){if(!k)return '<div class="bkhint">Chọn một Phù Đồ bên trái để xem.</div>';const d=PHD[k],n=pdN(k),ic=phIcoU(k),mk=phMaker();
 if(!n)return '<div class="bkhd"><img class="dark" src="'+ic+'" alt=""><div><b>???</b><small>Phù Lục</small></div></div><div class="bkp">Chưa có mảnh Tàn Phù Đồ nào của lá phù này.</div><div class="bkp"><i>Gợi ý:</i> '+(d.shop?'Thương Nhân bán Tàn Phù Đồ.':'Tàn Phù Đồ này rơi từ yêu thú Trúc Cơ và Mặc Lân Mãng.')+'</div>';
 const cap=KD_CAP[n];
 return '<div class="bkhd"><img src="'+ic+'" alt=""><div><b>'+d.n+' <span class="phc">'+d.c+'</span></b><small>'+KD_LV[n][0]+' '+KD_LV[n][1]+'% · hệ số tỉ lệ ×'+String(KD_F[n]).replace('.',',')+'</small><small>Phẩm cao nhất: <em>'+GQ_N[cap]+'</em> · Linh Hồn cần '+d.req+' · Linh Khí rót ~'+d.mp+'</small></div></div>'+
  '<img class="kdimg phstrip" src="'+phStripUrl(k)+'" alt="">'+
  '<div class="bkp"><i>Công dụng:</i> '+d.eff+'.'+(d.note?' '+d.note+'.':'')+'</div>'+
  '<ol class="bkl">'+[0,1,2,3].map(q=>'<li'+(q>cap?' class="lock"':'')+'><span style="color:'+['#7a6a4a','#3a6a5a','#7a3ab0','#b07a10'][q]+'">'+GQ_N[q]+'</span><i>'+phVal(k,q,mk.p,mk.s)+(q>cap?' · 🔒':'')+'</i></li>').join('')+'</ol>'+
  (d.gift?'':'<div class="bkp">Số trên là phù do chính bạn vẽ lúc này: '+PF_P[mk.p]+' Phẩm, ngang '+pfRn(mk.p,mk.s)+'. Tu sĩ tu vi nào vẽ ra phù tu vi đó: '+[1,2,3,4,5,6,7,8,9].map(p=>PF_P[p]+' '+PF_RN[p]).join(' · ')+'.</div><div class="bkp"><i>Khi dùng:</i> tốn '+phCost(k,mk.p,mk.s)+' Linh Khí, rút dần trong lúc thi phù'+(d.ch?', niệm phù '+trNum(phChant(k))+' giây với Linh Hồn '+ST.soul+' (Linh Hồn càng cao niệm càng nhanh). Đang niệm bị đánh trúng thì phải niệm lại. Niệm xong phù nằm sẵn trong tay: chạm ô phù để quăng vào mục tiêu, giữ rồi kéo để chọn hướng, bấm ✕ để thu lại. Phù nào cũng quăng xa như nhau':', có hiệu lực ngay')+'.</div>')+
  '<div class="bkp"><i>Nguyên liệu mỗi lá:</i> 1 Giấy Phù · 1 Chu Sa · 1 lần bút lông.</div><div class="bkp"><i>Giấy phải chịu nổi tu vi người vẽ:</i> '+PH_PAPER.map(g=>g.n+' tới '+phCap(g)).join(' · ')+'.</div>'+
  (n<4?'<div class="bkp">Còn '+(4-n)+' mảnh Tàn Phù Đồ nữa để thành Hoàn Mỹ. '+(d.shop?'Mua ở Thương Nhân.':'Săn Mặc Lân Mãng, yêu thú Trúc Cơ để nhặt thêm.')+'</div>':'<div class="bkp ok">✦ Phù Đồ Hoàn Mỹ · vẽ thuộc lòng có thể ra Cực Phẩm</div>')}
function herbPage(h){if(!h)return '<div class="bkhint">Chọn một dược liệu bên trái để xem.</div>';const it=ITEMS[h],seen=P.seenH[h],n2=h.includes('-n2-');
 const src=[];if(!h.includes('-n3-'))src.push(n2?'Dược Lão hiếm khi bán':'Dược Lão bán theo đợt');if(SEED_OF.includes(h.slice(5)))src.push('Trồng được ở Gia Viên');src.push(h.includes('-n3-')?'Cực hiếm, mọc ở vùng sâu Hoang Dã hoặc Hắc Thủy Đàm. Trúc Cơ mới cảm ứng được':n2?'Mọc hiếm ở Huyết Nha Lĩnh, vùng sâu Hoang Dã, Hắc Thủy Đàm':'Mọc ngoài Hoang Dã');
 if(!seen)return '<div class="bkhd"><img class="dark" src="'+withVer(it.icon)+'" alt=""><div><b>'+it.name+'</b><small>'+it.grade+'</small></div></div><div class="bkp">Chưa từng có trong Nhẫn Trữ Vật, hình dạng và công dụng còn là bí ẩn.</div><div class="bkp"><i>Gợi ý:</i> '+src.join(' · ')+'.</div>';
 const use=PILLS.filter(p=>p.recipe&&dpKnown(p.k).some(i=>p.recipe[i]===h||hAlt(p,p.recipe[i])===h));
 return '<div class="bkhd"><img src="'+withVer(it.icon)+'" alt=""><div><b>'+it.name+'</b><small>'+it.grade+' · Dược tính: '+it.main[1]+'</small><small>Giá: 💎 '+it.price+' · Thu mua 💎 '+it.sell+' · Đang có: '+hDem(h)+'</small></div></div>'+
  '<div class="bkp">'+it.desc+'</div><div class="bkp"><i>Nguồn:</i> '+src.join(' · ')+'.</div>'+
  '<div class="bkp"><i>Tuổi cao nhất:</i> '+TD_N[TD_TRAN[it.grade]]+(TD_BT(it).slice(1).some(k=>invN(k))?' · đang có '+TD_BT(it).slice(1).filter(k=>invN(k)).map(k=>invN(k)+' '+TD_N[tdTuoi(k)].toLowerCase()).join(', '):'')+'.</div>'+
  '<div class="bkp"><i>Dùng trong:</i> '+(use.length?use.map(p=>'<a data-k="'+p.k+'">'+p.name+'</a>').join(', '):'chưa biết đan phương nào dùng vị này')+'</div>'}
function danPage(k){if(!k)return '<div class="bkhint">Chọn một đan phương bên trái để xem.</div>';const p=ITEMS['dan-'+k],kn=dpKnown(k),n=kn.length;
 if(!n)return '<div class="bkhd"><img class="dark" src="'+withVer(p.icon)+'" alt=""><div><b>???</b><small>'+p.grade+'</small></div></div><div class="bkp">Chưa từng thấy đan phương này. '+(k==='co-co'?'Cổ phương cực hiếm, chỉ Mặc Lân Mãng và Rương Hắc Long mới có':p.q2?'Tàn Phương rơi từ yêu thú Trúc Cơ, Mặc Lân Mãng và kho báu':'Mua Tàn Phương ở Thương Nhân')+'. Cũng có thể tự mò mẫm luyện thành để ngộ ra.</div>';
 const L=DP_LV[n],fr=BK.fresh||[];
 return '<div class="bkhd"><img src="'+withVer(p.icon)+'" alt=""><div><b>'+p.name+'</b><small>'+L[0]+' · tỉ lệ đan phương '+L[1]+'%</small><small>'+p.main[0]+': '+p.main[1]+'</small><small>Hỏa hầu: <em>'+heatName(heatBand(p)[0])+'</em></small></div></div>'+
  '<ol class="bkl">'+p.recipe.map((h,i)=>kn.includes(i)?'<li'+(fr.includes(i)?' class="new"':'')+'><img src="'+withVer(ITEMS[h].icon)+'" alt=""><span>'+hTen(p,h)+'</span><i>'+(hCo(p,h)?'Có '+hCo(p,h):'Chưa có')+'</i></li>':'<li class="unk"><span>???</span></li>').join('')+'</ol>'+
  (n<5?'<div class="bkp">Còn '+(5-n)+' vị "???". '+(p.q2?'Săn':'Mua')+' thêm Tàn Phương để kết hợp, hoặc đoán đúng và luyện thành để ngộ ra Hoàn Mỹ.</div>':'<div class="bkp ok">✦ Hoàn Mỹ Đan Phương</div>')+(p.q2?'<div class="bkp"><i>Cần:</i> Hắc Thiết Lò, Linh Hồn '+D2_HON+'.</div>':'')}
book.addEventListener('click',e=>{const t=e.target.closest('.bktabs button');if(t){BK={m:t.dataset.m,sel:null,fresh:null};bookRender();return}
 const a=e.target.closest('a[data-k]');if(a){BK={m:'dan',sel:a.dataset.k,fresh:null};bookRender()}});
$b('bkX').addEventListener('click',()=>{book.hidden=true});
book.addEventListener('pointerdown',e=>{if(e.target===book)book.hidden=true});
// Từ Điển Đan Phương cũ (bảng nhỏ) chuyển sang mở sách
openKy=()=>bookOpen('dan');
viewRecipe=(k,fresh)=>{dpView.hidden=true;bookOpen('dan',k,fresh)};
{const _of=openFragment;openFragment=function(id){book.hidden=true;return _of(id)}}
