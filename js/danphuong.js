// Đan phương: mỗi viên đan Nhất Phẩm cần đúng 5 vị dược liệu (không kể thứ tự).
// Tờ đan phương có 3 độ hoàn chỉnh: Tàn Phương 25% (lộ 2/5 vị), Bán Phương 50% (lộ 3/5 vị), Hoàn Mỹ 100% (đủ 5 vị).
// Độ hoàn chỉnh cũng là tỉ lệ thành đan khi luyện. Phải có tờ đan phương trong nhẫn mới luyện được đan đó.
// Giá: đan = tổng giá 5 vị × 1,6 (Thương Nhân bán), thu mua 40%. Tàn Phương = 60% giá đan, Bán Phương = 2 lần giá đan.
const DP_RECIPE={   // số thứ tự dược liệu Nhất Phẩm (n1-xx)
 'tu-khi':[1,19,16,10,28],'ngung-khi':[1,4,5,25,10],'linh-tuyen':[28,17,19,1,8],'tay-tuy':[15,20,18,16,30],'tay-linh':[14,15,20,30,21],
 'sinh-co':[3,27,11,10,2],'hoi-khi':[1,12,2,28,18],'bo-huyet':[11,26,6,3,10],'song-nguyen':[3,1,11,19,25],'hoi-xuan':[3,15,27,26,17],
 'cuong-luc':[6,22,26,13,24],'thiet-bi':[4,25,24,5,16],'khinh-than':[12,23,2,29,8],'bao-huyet':[22,6,9,13,26],'kim-cang':[25,24,9,4,15],
 'nguyen-linh':[5,23,12,17,19],'thong-mach':[24,23,13,11,7],'luyen-cot':[23,24,5,4,22],'an-tuc':[14,30,7,21,29],'trang-khi':[1,17,28,18,5],
};
const hid=i=>'duoc-n1-'+String(i).padStart(2,'0');
const DP_Q=[25,50,100],DP_QN={25:'Tàn Phương',50:'Bán Phương',100:'Hoàn Mỹ Đan Phương'},DP_SHOW={25:2,50:3,100:5};
const DP_SEAL=['#9a9a9a','#4caf50','#3f8fe0','#a65ce0','#e0b23a','#ef8a2a','#e04a3a','#ff6fb0','#ffffff'];   // màu ấn theo phẩm (Nhất → Cửu)
const paperImg={25:loadImg('recipe/p25.png'),50:loadImg('recipe/p50.png'),100:loadImg('recipe/p100.png')};
const DPS=[];
// giá đan dược tính theo dược liệu
for(const it of PILLS){const r=DP_RECIPE[it.k];if(!r)continue;const sumV=r.reduce((a,i)=>a+ITEMS[hid(i)].V,0);
 it.price=Math.round(sumV*1.6/5)*5;it.sell=Math.round(it.price*.4);it.recipe=r.map(hid);
 it.sub=it.sub.map(([k,v])=>k==='Giá bán'?['Giá',' 💎 '+it.price]:[k,v])}
// vị nào được lộ trên tờ chưa hoàn chỉnh: cố định theo tên đan (ai mua cũng thấy giống nhau)
function dpShown(k,q){const n=DP_SHOW[q];if(n>=5)return [0,1,2,3,4];let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;
 const idx=[0,1,2,3,4].sort((a,b)=>((h>>(a*3))&7)-((h>>(b*3))&7)||a-b);return idx.slice(0,n).sort()}
for(const p of PILLS){if(!p.recipe)continue;for(const q of DP_Q){const id='dp-'+p.k+'-'+q;
 const it={id,name:p.name+' · '+DP_QN[q].replace(' Đan Phương',''),cat:'phuong',type:'Đan phương',grp:'Đan Phương',grade:'Nhất Phẩm',
  icon:'assets/recipe/p'+q+'.png',pill:p.id,q,price:q===25?Math.round(p.price*.6/5)*5:q===50?p.price*2:p.price*6,
  main:['Tỉ lệ thành đan',q+'%'],sub:[['Luyện ra',p.name],['Độ hoàn chỉnh',DP_QN[q]+' ('+q+'%)'],['Lộ dược liệu',DP_SHOW[q]+'/5 vị']],sec2:'✦ Thông tin',
  desc:'Đan phương '+p.name+' ('+DP_QN[q]+'). Bấm "Mở Xem" để xem các vị dược liệu. Có tờ này trong nhẫn thì luyện được '+p.name+' ở Đan Lò, tỉ lệ thành đan '+q+'%.',use:1,useTxt:'📜 Mở Xem',dpv:1};
 it.sell=Math.round(it.price*.3);ITEMS[id]=it;DPS.push(it)}}
// bìa tờ đan phương: giấy theo độ hoàn chỉnh + hình viên đan + chữ phẩm + ấn màu theo phẩm
function makePaper(it){
 const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),P0=paperImg[it.q],pill=ITEMS[it.pill];
 g.drawImage(P0,0,0,160,160);
 const L={25:[78,82,50,62,112,-.08],50:[80,78,54,40,122,0],100:[80,80,58,62,118,0]}[it.q];   // tâm viên đan x,y, cỡ; vị trí ấn x,y; góc nghiêng
 g.save();g.translate(L[0],L[1]);g.rotate(L[5]);if(pill._img&&pill._img.complete)g.drawImage(pill._img,-L[2]/2,-L[2]/2,L[2],L[2]);g.restore();
 g.font='bold 12px "Noto Serif","Times New Roman",serif';g.textAlign='center';g.fillStyle='#5a3a12';g.fillText(it.grade,L[0],L[1]-L[2]/2-4);
 return c}
function dpIcons(){for(const it of DPS){try{it.icon=makePaper(it).toDataURL('image/png')}catch(_){}}charPanel.refresh()}
{let n=0;const all=[...Object.values(paperImg),...PILLS.map(p=>p._img)],go=()=>{if(++n>=all.length)dpIcons()};all.forEach(i=>i.complete&&i.naturalWidth?go():i.addEventListener('load',go,{once:true}))}
// ===== xem tờ đan phương =====
const dpView=document.createElement('div');dpView.id='dpView';dpView.hidden=true;
dpView.innerHTML='<div class="dpbox"><div class="ibar"><span class="ibt" id="dpT">📜 Đan Phương</span><button class="ix" id="dpX">✕</button></div><div class="dpbody" id="dpB"></div></div>';
document.body.appendChild(dpView);
function viewRecipe(id){const it=ITEMS[id],p=ITEMS[it.pill],sh=dpShown(p.k,it.q);
 document.getElementById('dpT').textContent='📜 '+p.name+' · '+DP_QN[it.q]+' ('+it.q+'%)';
 document.getElementById('dpB').innerHTML='<div class="dptop"><img src="'+withVer(p.icon)+'" alt=""><div><b>'+p.name+'</b><small>'+p.main[0]+': '+p.main[1]+'</small><small>Tỉ lệ thành đan: <em>'+it.q+'%</em></small></div></div>'+
  '<div class="dpt">Cần 5 vị dược liệu:</div><ol class="dplist">'+p.recipe.map((h,i)=>sh.includes(i)?'<li><img src="'+withVer(ITEMS[h].icon)+'" alt=""><span>'+ITEMS[h].name+'</span><i>'+(invN(h)?'Có '+invN(h):'Chưa có')+'</i></li>':'<li class="unk"><span>???</span></li>').join('')+'</ol>'+
  (it.q<100?'<div class="dpnote">Tờ chưa hoàn chỉnh: các vị "???" phải tự dò ra. Tìm được Bán Phương hoặc Hoàn Mỹ thì biết thêm và luyện chắc tay hơn.</div>':'');
 dpView.hidden=false}
document.getElementById('dpX').addEventListener('click',()=>{dpView.hidden=true});
dpView.addEventListener('pointerdown',e=>{if(e.target===dpView)dpView.hidden=true});
// tờ tốt nhất đang có cho một loại đan (0 nếu không có)
const dpBest=pid=>{let b=0;for(const q of DP_Q)if(invN('dp-'+ITEMS[pid].k+'-'+q))b=q;return b};
// 5 vị trong lò khớp đan phương nào (không kể thứ tự)
function dpMatch(slots){if(slots.some(s=>!s))return null;const key=[...slots].sort().join('|');
 for(const p of PILLS)if(p.recipe&&[...p.recipe].sort().join('|')===key)return p;return null}
const DL_DPS=DPS.filter(it=>it.q<100);   // Đan Lão bán Tàn Phương và Bán Phương
