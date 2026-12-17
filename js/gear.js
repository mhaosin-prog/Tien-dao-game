// ===== Trang bị: 3 bộ có tên (Lang Bì · Hắc Thiết · Huyết Nha), mỗi bộ áo / quần / giày / găng + kiếm / thương =====
// Ô trang bị: 0 Áo · 1 Quần · 2 Vũ khí · 3 Găng · 4 Giày · 5 Trang sức (sắp có).
// Phẩm: Hạ ×0,7 · Trung ×1 · Thượng ×1,4 · Cực ×2. Cấp bộ: Lang Bì ×1 · Hắc Thiết ×1,8 · Huyết Nha ×3.
// Hiệu ứng bộ tính theo số món giáp (áo/quần/giày/găng) cùng bộ đang mặc, không kể phẩm; vũ khí không tính.
const GQ_N=['Hạ Phẩm','Trung Phẩm','Thượng Phẩm','Cực Phẩm'],GQ_M=[.7,1,1.4,2],GQ_P=[.5,1,2.5,6];
const GSETS=[
 {k:'lang',n:'Lang Bì',tm:1,pm:1,mat:'da sói',b2:'Tốc Độ +10, Phóng tốn ít hơn 15% Thể Lực',b4:'Sau khi Phóng, đòn kế tiếp +30% sát thương và Tỷ Lệ CM +15%',
  pn:{ao:'Lang Bì Giáp',quan:'Lang Bì Khố',giay:'Lang Bì Hài',gang:'Lang Bì Thủ Sáo',kiem:'Lang Nha Kiếm',thuong:'Lang Nha Thương'}},
 {k:'hac',n:'Hắc Thiết',tm:1.8,pm:3,mat:'quặng sắt, da lợn rừng',b2:'Phòng Thủ +20%, Kháng Hiệu Ứng +5%',b4:'Sinh Lực dưới 30%: hiện khiên bằng 15% Sinh Lực tối đa (mỗi 60 giây)',
  pn:{ao:'Hắc Thiết Giáp',quan:'Hắc Thiết Khố',giay:'Hắc Thiết Ngoa',gang:'Hắc Thiết Thủ Sáo',kiem:'Hắc Thiết Kiếm',thuong:'Hắc Thiết Thương'}},
 {k:'huyet',n:'Huyết Nha',tm:3,pm:8,mat:'nguyên liệu boss Huyết Nha Lĩnh',b2:'Tấn Công +15%, hút máu 3% sát thương',b4:'Hạ yêu thú: Cuồng Huyết 5 giây, Tấn Công +25%, Tốc Độ +15',
  pn:{ao:'Huyết Nha Chiến Giáp',quan:'Huyết Nha Khố',giay:'Huyết Nha Ngoa',gang:'Huyết Nha Quyền Sáo',kiem:'Huyết Nha Kiếm',thuong:'Huyết Nha Thương'}},
];
// chỉ số gốc (Trung Phẩm, bộ cấp 1)
const GBASE={ao:{hp:120,def:12},quan:{def:10,res:3},giay:{spd:6,dash:5},gang:{atk:8,cd:10},kiem:{atk:10,cr:5},thuong:{atk:9}};
const GSLOT={ao:0,quan:1,kiem:2,thuong:2,gang:3,giay:4},GTYPE={ao:'Áo',quan:'Quần',giay:'Giày',gang:'Găng',kiem:'Vũ khí · Kiếm',thuong:'Vũ khí · Thương'};
const GLBL={hp:'Sinh Lực',def:'Phòng Thủ',res:'Kháng Hiệu Ứng',spd:'Tốc Độ',dash:'Thể Lực Phóng',atk:'Tấn Công',cd:'Sát Thương CM',cr:'Tỷ Lệ CM'};
const gfmt=(k,v)=>k==='res'||k==='cd'||k==='cr'?'+'+v+'%':k==='dash'?'−'+v+'%':'+'+v;
const GEARS=[];
for(const S of GSETS)for(const p in S.pn)for(let q=0;q<4;q++){const id='tb-'+S.k+'-'+p+'-'+q,b=GBASE[p],st={};
 for(const k in b)st[k]=Math.max(1,Math.round(b[k]*S.tm*GQ_M[q]*(k==='dash'||k==='res'||k==='cr'?.6+.4/S.tm:1)));
 const ks=Object.keys(st),wpn=p==='kiem'||p==='thuong',price=Math.round(120*S.pm*GQ_P[q]/5)*5;
 const it={id,name:S.pn[p]+' · '+GQ_N[q],cat:'trang',type:GTYPE[p],grade:GQ_N[q],icon:'assets/gear/'+S.k+'-'+p+'.png',slot:GSLOT[p],gear:{set:S.k,p,q,st},
  price,sell:Math.round(price*.3),main:[GLBL[ks[0]],gfmt(ks[0],st[ks[0]])],
  sub:ks.slice(1).map(k=>[GLBL[k],gfmt(k,st[k])]).concat(wpn?[['Bộ',S.n+' (vũ khí không tính số món)']]:[['Bộ '+S.n+' (2 món)',S.b2],['Bộ '+S.n+' (4 món)',S.b4]]),
  desc:(wpn?'Binh khí':'Giáp trụ')+' thuộc bộ '+S.n+', rèn từ '+S.mat+'. '+ks.map(k=>GLBL[k]+' '+gfmt(k,st[k])).join(', ')+'.'+(wpn?'':' Bộ '+S.n+': 2 món, '+S.b2+'; 4 món, '+S.b4+'.')};
 if(wpn){const base=ITEMS[p==='kiem'?'thanh-van-kiem':'thanh-van-thuong'].weapon;it.weapon=Object.assign({},base,{atk:st.atk,cr:st.cr||0})}
 ITEMS[id]=it;GEARS.push(it)}
// biểu tượng theo phẩm: Hạ hơi xỉn · Trung nguyên bản · Thượng hào quang tím · Cực hào quang vàng
{const imgs={};for(const it of GEARS){it._src=it.icon;if(!imgs[it._src])imgs[it._src]=loadImg(it._src.replace('assets/',''))}
 const all=Object.values(imgs).concat([PQ_AURA[2],PQ_AURA[3]]);let n=0;
 const go=()=>{if(++n<all.length)return;for(const it of GEARS){const q=it.gear.q,im=imgs[it._src];if(q===1)continue;
   const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');
   if(q===0){g.filter='saturate(.55) brightness(.85)';g.drawImage(im,0,0,192,192);g.filter='none'}else{g.drawImage(PQ_AURA[q],0,0,192,192);g.drawImage(im,14,14,164,164)}
   try{it.icon=c.toDataURL('image/png')}catch(_){}}charPanel.refresh()};
 all.forEach(i=>i.complete&&i.naturalWidth?go():i.addEventListener('load',go,{once:true}))}
// ===== cộng chỉ số + hiệu ứng bộ =====
const gearOn=()=>EQUIP.map(id=>id&&ITEMS[id]&&ITEMS[id].gear).filter(Boolean);
const gearSet=k=>gearOn().filter(g=>g.set===k&&g.p!=='kiem'&&g.p!=='thuong').length;
const gearDashMul=()=>{let m=1;for(const g of gearOn())if(g.st.dash)m*=1-g.st.dash/100;if(gearSet('lang')>=2)m*=.85;return m};
{const _bm=buffMod;buffMod=function(s){_bm(s);
 for(const g of gearOn()){if(g.p==='kiem'||g.p==='thuong')continue;const t=g.st;if(t.hp)s.hp+=t.hp;if(t.def)s.def+=t.def;if(t.spd)s.spd+=t.spd;if(t.cd)s.cd+=t.cd;if(t.atk){s.atk+=t.atk;s.atkT+=t.atk}if(t.res)s.res=(s.res||0)+t.res}
 if(gearSet('lang')>=2)s.spd+=10;
 if(gearSet('hac')>=2){s.def=Math.round(s.def*1.2);s.res=(s.res||0)+5}
 if(gearSet('huyet')>=2){s.atk=Math.round(s.atk*1.15);s.atkT=Math.round(s.atkT*1.15)}
 if(P.chT>0){s.atk=Math.round(s.atk*1.25);s.atkT=Math.round(s.atkT*1.25);s.spd+=15}}}
// Huyết Nha: hút máu 3% (2 món), hạ yêu thú → Cuồng Huyết (4 món)
{const _hb=hitBoar;hitBoar=function(dmg,o={}){const b=B,h0=b&&b.hp;_hb(dmg,o);if(!b||o.dot)return;const dealt=Math.max(0,h0-b.hp);if(!dealt)return;
 if(gearSet('huyet')>=2&&P.ko<=0)P.hp=Math.min(ST.hp,P.hp+dealt*.03);
 if(h0>0&&b.st==='dead'&&gearSet('huyet')>=4){const was=P.chT>0;P.chT=5;if(!was){refreshStats();floats.push({x:P.x,y:P.y-170,t:1,s:'Cuồng Huyết!',c:'#ff5a5a'})}}}}
// Hắc Thiết 4 món: khiên khi Sinh Lực dưới 30%
{const _hp=hurtPlayer;hurtPlayer=function(dmg,sx,sy){const h0=P.hp;_hp(dmg,sx,sy);const lost=h0-P.hp;if(lost<=0)return;
 if(P.gShield>0){const a=Math.min(P.gShield,lost);P.gShield-=a;P.hp+=a}
 if(gearSet('hac')>=4&&P.hp>0&&P.hp<ST.hp*.3&&!(P.gShCd>0)){P.gShCd=60;P.gShield=Math.round(ST.hp*.15);floats.push({x:P.x,y:P.y-170,t:1,s:'Hắc Thiết hộ thể!',c:'#c8d0e0'})}}}
function updateGear(dt){if(P.gShCd>0)P.gShCd-=dt;if(P.chT>0){P.chT-=dt;if(P.chT<=0)refreshStats()}}
// Thợ Rèn bán đồ Hạ Phẩm bộ Lang Bì và Hắc Thiết
const SMITH_BUY=GEARS.filter(it=>it.gear.q===0&&it.gear.set!=='huyet');
// nhãn ô trang bị
{const L=['Áo','Quần','Vũ khí','Găng','Giày','Trang sức'];document.querySelectorAll('#cpChar .slot').forEach(d=>d.dataset.lbl=L[+d.dataset.slot])}
