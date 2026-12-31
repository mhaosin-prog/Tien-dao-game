// Đan phương: mỗi viên đan Nhất Phẩm cần đúng 5 vị dược liệu (không kể thứ tự).
// Đan Lão bán Tàn Phương: mỗi tờ chép 2 vị ngẫu nhiên, luôn có ít nhất 1 vị người chơi chưa biết.
// Mở tờ → ghi vào Từ Điển Đan Phương; tờ có vị mới → kết hợp, nâng bậc: 2 vị Tàn 25% · 3 vị Bán 50% · 4 vị Đại 75% · 5 vị Hoàn Mỹ 100%.
// Bậc cũng là tỉ lệ thành đan. Luyện thành công khi chưa hoàn mỹ (tự đoán đúng các vị "???") → ngộ đạo, đan phương thành Hoàn Mỹ.
// Giá: đan = tổng giá 5 vị × 2,4 (Thương Nhân bán), thu mua tổng × 1,5. Tàn Phương = 60% giá đan.
const DP_RECIPE={   // số thứ tự dược liệu Nhất Phẩm (n1-xx)
 'tu-khi':[1,19,16,10,28],'ngung-khi':[1,4,5,25,10],'linh-tuyen':[28,17,19,1,8],'tay-tuy':[15,20,18,16,30],
 'sinh-co':[3,27,11,10,2],'hoi-khi':[1,12,2,28,18],'bo-huyet':[11,26,6,3,10],'song-nguyen':[3,1,11,19,25],'hoi-xuan':[3,15,27,26,17],
 'cuong-luc':[6,22,26,13,24],'thiet-bi':[4,25,24,5,16],'khinh-than':[12,23,2,29,8],'bao-huyet':[22,6,9,13,26],'kim-cang':[25,24,9,4,15],
 'nguyen-linh':[5,23,12,17,19],'thong-mach':[24,23,13,11,7],'luyen-cot':[23,24,5,4,22],'an-tuc':[14,30,7,21,29],'trang-khi':[1,17,28,18,5],'tinh-hoa':[2,9,16,21,27],
};
Object.assign(DP_RECIPE,DP_RECIPE2);
const hid=i=>typeof i==='string'?'duoc-'+i:'duoc-n1-'+String(i).padStart(2,'0');
// vị thay thế: hAlt(đan, vị chính) → vị thay được, hTen → tên hiện ra, hCo → số đang có
const hAlt=(p,h)=>p&&p.alt&&p.alt[0]===h?p.alt[1]:null,hTen=(p,h)=>ITEMS[h].name+(hAlt(p,h)?' / '+ITEMS[hAlt(p,h)].name:''),hCo=(p,h)=>hDem(h)+(hAlt(p,h)?hDem(hAlt(p,h)):0);
const DP_LV={2:['Tàn Phương',25,'p25'],3:['Bán Phương',50,'p50'],4:['Đại Phương',75,'p50'],5:['Hoàn Mỹ',100,'p100']};
const paperImg={p25:loadImg('recipe/p25.png'),p50:loadImg('recipe/p50.png'),p100:loadImg('recipe/p100.png')};
P.dpk={};   // Từ Điển Đan Phương: pill.k → mảng chỉ số (0–4) các vị đã biết
const dpKnown=k=>P.dpk[k]||[],dpN=k=>dpKnown(k).length,dpRate=k=>dpN(k)>=2?DP_LV[Math.min(5,dpN(k))][1]:0;
for(const it of PILLS){const r=DP_RECIPE[it.k];if(!r)continue;const sumV=r.reduce((a,i)=>a+ITEMS[hid(i)].V,0);
 it.price=Math.round(sumV*2.4);it.sell=Math.round(sumV*1.5);/* bán 2,4 lần giá 5 vị, thu mua 1,5 lần: tự mua dược liệu luyện vẫn lời nếu luyện thành ≥ 2/3 */it.recipe=r.map(hid);if(DP_ALT[it.k])it.alt=DP_ALT[it.k].map(hid);
 it.sub=it.sub.map(([k,v])=>k==='Giá bán'?['Giá',' 💎 '+it.price]:[k,v])}
const DPS=[];
for(const p of PILLS){if(!p.recipe)continue;const id='dp-'+p.k;
 const it={id,name:p.name+' · Tàn Phương',cat:'phuong',type:'Đan phương · Tàn phương',grp:'Đan Phương',grade:p.grade,
  icon:'assets/recipe/p25.png',pill:p.id,dpOf:p.k,price:Math.round(p.price*.6/5)*5,
  main:['Chép được','2/5 vị'],sub:[['Thuộc về',p.name],['Vị mới','Ít nhất 1 vị']],sec2:'✦ Thông tin',
  desc:'Một mảnh đan phương '+p.name+' bị cháy dở, chép được 2 trong 5 vị dược liệu. Bấm "Mở Xem" để ghi vào Từ Điển Đan Phương; gom đủ các mảnh sẽ kết hợp thành Hoàn Mỹ Đan Phương.',use:1,useTxt:'📜 Mở Xem',dpv:1};
 if(p.q2){it.icon='assets/recipe/co-phuong.webp';it.sub.push(['Nguồn',p.k==='co-co'?'Mặc Lân Mãng, Rương Hắc Long (cực hiếm)':'Yêu thú Trúc Cơ, Mặc Lân Mãng, kho báu'])}
 if(p.k==='co-co'){it.tron=1;it.name='Cố Cơ Đan · Cổ Phương';it.type='Đan phương · Cổ phương';it.main=['Chép được','đủ 5 vị'];it.sub=[it.sub[0],it.sub[2]];it.desc='Cổ phương còn nguyên vẹn của Cố Cơ Đan, thứ đan đúc lại Đạo Cơ. Trong thiên hạ hiếm người từng thấy.'}
 it.sell=Math.round(it.price*.3);ITEMS[id]=it;DPS.push(it)}
const DL_DPS=DPS.filter(d=>d.grade==='Nhất Phẩm');   // Đan Lão bán Tàn Phương
// Từ Điển Đan Phương: vật phẩm cố định trong nhẫn, mở xem toàn bộ đan phương
ITEMS['dp-ky']={id:'dp-ky',name:'Từ Điển Đan Phương',cat:'phuong',type:'Bảo vật · Từ điển',grade:'Nhất Phẩm',icon:'assets/recipe/ky.png',
 main:['Đan phương đã ghi','—'],sub:[],sec2:'✦ Thông tin',desc:'Cuốn sổ ghi lại mọi đan phương đã thấy. Đan phương đầy đủ sáng rực, đan phương còn dang dở sáng mờ, đan phương chưa từng thấy là một màu đen.',use:1,useTxt:'📖 Mở Ký',dpky:1,nosell:1};
// bìa tàn phương: giấy cháy + hình viên đan + chữ phẩm
function makePaper(img,pill,lv){
 const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');g.drawImage(img,0,0,160,160);
 const L={p25:[78,82,50,-.08],p50:[80,78,54,0],p100:[80,80,58,0]}[lv];
 g.save();g.translate(L[0],L[1]);g.rotate(L[3]);if(pill._img.complete)g.drawImage(pill._img,-L[2]/2,-L[2]/2,L[2],L[2]);g.restore();
 g.font='bold 12px "Noto Serif","Times New Roman",serif';g.textAlign='center';g.fillStyle='#5a3a12';g.fillText(pill.grade,L[0],L[1]-L[2]/2-4);
 return c.toDataURL('image/png')}
const DP_ART={};   // pill.k → {p25,p50,p100} data URL
function dpIcons(){for(const p of PILLS){if(!p.recipe||p.q2)continue;try{DP_ART[p.k]={};for(const lv in paperImg)DP_ART[p.k][lv]=makePaper(paperImg[lv],p,lv);ITEMS['dp-'+p.k].icon=DP_ART[p.k].p25}catch(_){}}charPanel.refresh()}
{let n=0;const all=[...Object.values(paperImg),...PILLS.map(p=>p._img)],go=()=>{if(++n>=all.length)dpIcons()};all.forEach(i=>i.complete&&i.naturalWidth?go():i.addEventListener('load',go,{once:true}))}
const dpArt=(k,n)=>{const lv=DP_LV[Math.max(2,Math.min(5,n))][2];if(!DP_ART[k]&&ITEMS['dan-'+k].q2)DP_ART[k]={};const A=DP_ART[k],p=ITEMS['dan-'+k];if(A&&!A[lv]&&p.q2&&p._img.complete&&paperImg[lv].complete)try{A[lv]=makePaper(paperImg[lv],p,lv)}catch(_){}   // Nhị Phẩm: vẽ khi cần tới
 return A&&A[lv]||withVer('assets/recipe/'+lv+'.png')};
// ===== bảng =====
const dpView=document.createElement('div');dpView.id='dpView';dpView.hidden=true;
dpView.innerHTML='<div class="dpbox"><div class="ibar"><button class="ix dpbk" id="dpBk" hidden>‹</button><span class="ibt" id="dpT">📖 Từ Điển Đan Phương</span><button class="ix" id="dpX">✕</button></div><div class="dpbody" id="dpB"></div></div>';
document.body.appendChild(dpView);
const $d=id=>document.getElementById(id);let dpBack=null;
function dpShow(title,html,back){$d('dpT').textContent=title;$d('dpB').innerHTML=html;dpBack=back||null;$d('dpBk').hidden=!back;dpView.hidden=false;$d('dpB').scrollTop=0}
$d('dpX').addEventListener('click',()=>{dpView.hidden=true});
$d('dpBk').addEventListener('click',()=>dpBack&&dpBack());
dpView.addEventListener('pointerdown',e=>{if(e.target===dpView)dpView.hidden=true});
const herbRow=(h,show,fresh,p)=>show?'<li'+(fresh?' class="new"':'')+'><img src="'+withVer(ITEMS[h].icon)+'" alt=""><span>'+hTen(p,h)+'</span><i>'+(hCo(p,h)?'Có '+hCo(p,h):'Chưa có')+'</i>'+(fresh?'<em>Mới</em>':'')+'</li>':'<li class="unk"><span>???</span></li>';
// sổ: lưới 20 đan
function openKy(){const ks=PILLS.filter(p=>p.recipe);const full=ks.filter(p=>dpN(p.k)>=5).length,seen=ks.filter(p=>dpN(p.k)).length;
 dpShow('📖 Từ Điển Đan Phương · Nhất Phẩm','<div class="kysum">Đã thấy '+seen+'/'+ks.length+' · Hoàn Mỹ '+full+'</div><div class="kygrid">'+ks.map(p=>{const n=dpN(p.k);
  return '<button class="kyc '+(n>=5?'full':n?'part':'dark')+'" data-k="'+p.k+'"><img src="'+withVer(p.icon)+'" alt=""><b>'+(n?p.name:'???')+'</b><small>'+(n?DP_LV[n][0]+' '+DP_LV[n][1]+'%':'Chưa từng thấy')+'</small></button>'}).join('')+'</div>');
 $d('dpB').querySelectorAll('.kyc').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.k;if(!dpN(k)){toast('Chưa từng thấy đan phương này. Mua Tàn Phương ở Thương Nhân.');return}viewRecipe(k,null,openKy)}))}
// chi tiết một đan phương (fresh: các vị vừa ghi thêm)
function viewRecipe(k,fresh,back){const p=ITEMS['dan-'+k],kn=dpKnown(k),n=kn.length,L=DP_LV[n];
 dpShow('📜 '+p.name+' · '+L[0]+' ('+L[1]+'%)','<div class="dptop"><img class="dppaper" src="'+dpArt(k,n)+'" alt=""><div><b>'+p.name+'</b><small>'+p.main[0]+': '+p.main[1]+'</small><small>Tỉ lệ thành đan: <em>'+L[1]+'%</em></small><small>Đã biết '+n+'/5 vị</small></div></div>'+
  '<div class="dpt">Hỏa hầu: <b class="dph">'+heatName(heatBand(p)[0])+'</b></div><div class="dpt">Cần 5 vị dược liệu:</div><ol class="dplist">'+p.recipe.map((h,i)=>herbRow(h,kn.includes(i),fresh&&fresh.includes(i),p)).join('')+'</ol>'+
  (n<5?'<div class="dpnote">Mua thêm Tàn Phương để kết hợp, hoặc tự dò các vị "???": luyện thành công một lần là ngộ ra Hoàn Mỹ Đan Phương.</div>':''),back)}
// mở một tờ tàn phương
function openFragment(id){const it=ITEMS[id],k=it.dpOf,kn=dpKnown(k),p=ITEMS[it.pill];
 if(kn.length>=5){toast(p.name+' đã là Hoàn Mỹ Đan Phương, tờ này có thể bán lại');return}
 const unk=[0,1,2,3,4].filter(i=>!kn.includes(i)),pick=a=>a.splice(Math.floor(Math.random()*a.length),1)[0];
 const a=pick(unk),rest=[0,1,2,3,4].filter(i=>i!==a),b=pick(rest),frag=[a,b].sort(),nw=frag.filter(i=>!kn.includes(i));
 invTake(id,1);charPanel.refresh();
 const fragHtml='<ol class="dplist">'+p.recipe.map((h,i)=>herbRow(h,frag.includes(i),false,p)).join('')+'</ol>';
 if(!kn.length){P.dpk[k]=frag;
  dpShow('📜 '+p.name+' · Tàn Phương','<div class="dpmsg">Ghi vào <b>Từ Điển Đan Phương</b>: '+p.name+' (Tàn Phương 25%)</div>'+fragHtml+'<button class="dpgo" id="dpGo">Xem đan phương</button>');
  $d('dpGo').onclick=()=>viewRecipe(k,frag,openKy);SFX.play('perfect');return}
 const before=kn.length,after=Math.min(5,before+nw.length);
 dpShow('📜 '+p.name+' · Tàn Phương','<div class="dpmsg">Phát hiện <b>'+nw.length+' vị mới</b>! Kết hợp với '+DP_LV[before][0]+' đang có?</div>'+fragHtml+
  '<div class="dpmerge" id="dpM"><img class="m1" src="'+dpArt(k,before)+'" alt=""><span>+</span><img class="m2" src="'+dpArt(k,2)+'" alt=""><span>→</span><img class="m3" src="'+dpArt(k,after)+'" alt=""><small>'+DP_LV[after][0]+' '+DP_LV[after][1]+'%</small></div><button class="dpgo" id="dpGo">✦ Kết Hợp</button>');
 $d('dpGo').onclick=()=>{const m=$d('dpM');m.classList.add('go');$d('dpGo').disabled=true;SFX.play('ascend');
  setTimeout(()=>{P.dpk[k]=[...kn,...nw].sort();SFX.play('perfect');toast(p.name+' → '+DP_LV[after][0]+' '+DP_LV[after][1]+'%');viewRecipe(k,nw,openKy)},1100)}}
// tỉ lệ thành đan theo bậc Từ Điển Đan Phương
const dpBest=pid=>dpRate(ITEMS[pid].k);
function dpMatch(slots){if(slots.some(s=>!s))return null;slots=slots.map(hGoc);
 for(const p of PILLS)if(p.recipe&&[...p.recipe].sort().join('|')===slots.map(s=>p.alt&&p.alt[1]===s?p.alt[0]:s).sort().join('|'))return p;return null}
// ngộ đạo: luyện thành khi chưa hoàn mỹ
function dpEnlighten(p){if(dpN(p.k)>=5)return false;P.dpk[p.k]=[0,1,2,3,4];return true}
// luôn có Từ Điển Đan Phương trong nhẫn
function dpGiveKy(){if(!invN('dp-ky'))invAdd('dp-ky',1)}
