// ===== Phẩm chất đan dược: Hạ Phẩm → Trung Phẩm → Thượng Phẩm → Hoàn Mỹ =====
// Trung Phẩm là loại bán ở cửa hàng (id gốc dan-xxx). Hạ / Thượng / Hoàn Mỹ: dan-xxx-h / -t / -m.
// Hiệu quả ×0,8 · ×1 · ×1,3 · ×1,5 (thời gian hiệu lực, lượng hồi, tu vi).
// Đan độc (tạp chất) mỗi viên +12 · +6 · +3 · 0. Hoàn Mỹ không có tạp chất, lần đầu dùng mỗi loại Hoàn Mỹ: +1,5% vĩnh viễn một chỉ số ngẫu nhiên.
// Đan độc ≥ 20: tu luyện chậm dần (100 điểm còn ×0,5); đan dược kém hiệu quả (100 điểm còn ×0,5); đủ 100 thì không uống thêm đan có tạp chất.
// Đan độc tự tan 1,5 điểm mỗi phút chơi; bế quan (tu luyện công pháp) mỗi năm tan 30 điểm; Tịnh Hóa Đan −40.
// Luyện đan: tinh hoa (+2% mỗi sao Luyện Đan Sư) < 50 Hạ · 50–79 Trung · 80–94 Thượng · ≥ 95 + đan phương Hoàn Mỹ + trúng nhiệt → Hoàn Mỹ.
const PQ_N=['Hạ Phẩm','Trung Phẩm','Thượng Phẩm','Hoàn Mỹ'],PQ_SUF=['-h','','-t','-m'],PQ_EFF=[.8,1,1.3,1.5],PQ_TOX=[12,6,3,0],PQ_SELL=[.5,1,2,5];
const PQ_COL=['#a89c80','#e6f2ef','#c890ff','#ffd84a'];
const pqId=(id,q)=>id+PQ_SUF[q];
P.tox=0;P.perm={hp:0,mp:0,atk:0,def:0,spd:0,res:0,soul:0};P.pmUsed={};
const toxCult=()=>{const t=P.tox||0;return t<20?1:Math.max(.5,1-(t-20)/160)};
const toxEff=()=>Math.max(.5,1-(P.tox||0)/200);
const pillTox=(it)=>it.k==='tinh-hoa'||it.k==='thanh-doc'?0:PQ_TOX[it.pq==null?1:it.pq]*(it.q2?2:1);   // Nhị Phẩm dược lực mạnh, đan độc gấp đôi
for(const base of PILLS){base.pq=1;base.sub=base.sub.concat([['Phẩm chất','Trung Phẩm'],['Đan độc','+'+pillTox(base)]]);
 for(const q of [0,2,3]){const v=Object.assign({},base,{id:pqId(base.id,q),pq:q,base:base.id,name:base.name+' · '+PQ_N[q],
   price:Math.round(base.price*PQ_SELL[q]),sell:Math.round(base.sell*PQ_SELL[q]),
   sub:base.sub.filter(r=>r[0]!=='Phẩm chất'&&r[0]!=='Đan độc'&&r[0]!=='Giá').concat([['Phẩm chất',PQ_N[q]],['Hiệu quả','×'+String(PQ_EFF[q]).replace('.',',')],['Đan độc',q===3?'Không':'+'+pillTox({k:base.k,pq:q,q2:base.q2})]]),
   desc:base.desc+(q===0?' Đan Hạ Phẩm nhiều tạp chất, hiệu quả kém hơn.':q===2?' Đan Thượng Phẩm hiếm có, ít tạp chất, hiệu quả mạnh hơn.':' Đan Hoàn Mỹ cực hiếm, không chút tạp chất. Lần đầu dùng Hoàn Mỹ của loại đan này: tăng vĩnh viễn 1,5% một chỉ số ngẫu nhiên.')});
  ITEMS[v.id]=v}}
// biểu tượng theo phẩm: Hạ hơi xỉn màu · Thượng hào quang tím · Hoàn Mỹ hào quang vàng tỏa sáng
const PQ_AURA={2:loadImg('items/pq-thuong.png'),3:loadImg('items/pq-hoanmy.png')};
function pqIcon(img,q){const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');
 if(q===0){g.filter='saturate(.45) brightness(.82) contrast(.9)';g.drawImage(img,16,16,160,160);g.filter='none'}
 else{g.drawImage(PQ_AURA[q],0,0,192,192);g.drawImage(img,18,18,156,156)}
 return c.toDataURL('image/png')}
{const imgs=PILLS.map(p=>p._img).concat(Object.values(PQ_AURA));let n=0;const go=()=>{if(++n<imgs.length)return;for(const p of PILLS)for(const q of [0,2,3])try{const v=ITEMS[pqId(p.id,q)];if(p.q2){const cu=v.icon;let u=null;Object.defineProperty(v,'icon',{configurable:true,enumerable:true,get(){if(!u)try{u=pqIcon(p._img,q)}catch(_){u=cu}return u}})}else v.icon=pqIcon(p._img,q)}catch(_){}charPanel.refresh()};
 imgs.forEach(i=>i.complete&&i.naturalWidth?go():i.addEventListener('load',go,{once:true}))}
// uống đan: hệ số = phẩm chất × đan độc; cộng đan độc; Hoàn Mỹ lần đầu: +1,5% vĩnh viễn
const PERM_K=[['hp','Sinh Lực'],['mp','Linh Khí'],['atk','Tấn Công'],['def','Phòng Thủ'],['spd','Tốc Độ'],['res','Kháng Hiệu Ứng'],['soul','Linh Hồn']];
{const _up=usePill;usePill=function(id){const it=ITEMS[id],q=it.pq==null?1:it.pq,tx=pillTox(it);
 if(tx>0&&(P.tox||0)>=100){toast('Đan độc tích tụ quá nặng (100), không thể hấp thu thêm. Dùng Tịnh Hóa Đan hoặc chờ đan độc tan bớt');return false}
 PM=PQ_EFF[q]*(q===3||it.k==='tinh-hoa'||it.k==='thanh-doc'?1:toxEff());const ok=_up(it.base||id);PM=1;if(!ok)return false;
 if(tx){P.tox=Math.min(100,(P.tox||0)+tx);if(P.tox>=50&&P.tox-tx<50)toast('Đan độc đã tới 50: tu luyện chậm lại, đan dược kém hiệu quả')}
 if(q===3&&!P.pmUsed[it.k]){P.pmUsed[it.k]=1;const s=PERM_K[Math.floor(Math.random()*PERM_K.length)];P.perm[s[0]]+=.015;refreshStats();
  banner.s='Hoàn Mỹ · '+s[1]+' +1,5% vĩnh viễn';banner.t=3;SFX.play('grand');spark(P.x,P.y-70,'#ffd84a',22,120,1,40);toast(it.name+': '+s[1]+' tăng vĩnh viễn 1,5%')}
 return true}}
// chỉ số vĩnh viễn + Kháng Hiệu Ứng (giảm thời gian choáng, khựng, làm chậm, đóng băng… lên người chơi, tối đa 75%)
{const _bm=buffMod;buffMod=function(s){_bm(s);const m=P.perm||{};
 for(const k in s.pc)s.pc[k]+=m[k]||0;if(m.spd)s.spd=Math.round(s.spd*(1+m.spd));
 s.res=Math.min(75,(P.lv>0?2+P.lv:0)+Math.round((m.res||0)*100))}}
const ccMul=()=>1-Math.min(75,ST.res||0)/100;
function toxTick(dt){if(!started||paused||!(P.tox>0))return;P.tox=Math.max(0,P.tox-dt*1.5/60*(typeof tpVM==='function'&&tpVM('thanh-tam')?2:1))}
// phẩm chất khi luyện thành
function pqOfBrew(ess,heat,dpLv){const e=ess+2*((P.prof&&P.prof.dan&&P.prof.dan.star)||0);
 if(e>=95&&heat===1&&dpLv>=5)return 3;if(e>=80)return 2;if(e>=50)return 1;return 0}
