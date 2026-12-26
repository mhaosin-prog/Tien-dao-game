// ===== Trang bị: Lang Bì cho cả Luyện Khí; Trúc Cơ có ba bộ ngang cấp Hắc Thiết (thủ) · Huyết Nha (công) · Thanh Loan (tốc độ, công pháp). Mỗi bộ áo / quần / giày / găng + kiếm / thương =====
// Ô trang bị: 0 Áo · 1 Quần · 2 Vũ khí · 3 Găng · 4 Giày · 5 Trang sức (sắp có).
// Phẩm: Hạ ×0,7 · Trung ×1 · Thượng ×1,4 · Cực ×2. Cấp bộ (số thẳng / số %): Lang Bì ×1,8 / ×1,32 · đồ Trúc Cơ ×35 / ×2,1. Nguyên liệu, nơi rơi đồ Trúc Cơ: bo-tc.js.
// Hiệu ứng bộ tính theo số món giáp (áo/quần/giày/găng) cùng bộ đang mặc, không kể phẩm; vũ khí không tính.
const GQ_N=['Hạ Phẩm','Trung Phẩm','Thượng Phẩm','Cực Phẩm'],GQ_M=[.7,1,1.4,2],GQ_P=[.5,1,2.5,6];
const GSETS=[   // tm: hệ số chỉ số thẳng · pt: hệ số chỉ số % · tc: đồ Trúc Cơ · bd: dòng phụ luôn có 1 trong các loại này
 {k:'lang',n:'Lang Bì',tm:1.8,pt:1.32,pm:1.6,mat:'da sói, vảy rắn, lông vượn',b2:'Tốc Độ +10, Phóng tốn ít hơn 15% Thể Lực',b4:'Sau khi Phóng, đòn kế tiếp +30% sát thương và Tỷ Lệ CM +15%',
  pn:{ao:'Lang Bì Giáp',quan:'Lang Bì Khố',giay:'Lang Bì Hài',gang:'Lang Bì Thủ Sáo',kiem:'Lang Nha Kiếm',thuong:'Lang Nha Thương'}},
 {k:'hac',n:'Hắc Thiết',tc:1,tm:35,pt:2.1,pm:20,bd:['hp','hpP','def','defP'],mat:'Huyền Thiết và giáp phiến yêu thú Trúc Cơ',b2:'Sinh Lực +10%, Phòng Thủ +10%',b4:'Khiên linh khí vỡ: giảm 30% sát thương nhận trong 5 giây (mỗi 45 giây)',
  pn:{ao:'Hắc Thiết Giáp',quan:'Hắc Thiết Khố',giay:'Hắc Thiết Ngoa',gang:'Hắc Thiết Thủ Sáo',kiem:'Hắc Thiết Kiếm',thuong:'Hắc Thiết Thương'}},
 {k:'huyet',n:'Huyết Nha',tc:1,tm:35,pt:2.1,pm:20,bd:['cr','cd'],mat:'Huyền Thiết và nanh vuốt yêu thú Trúc Cơ',b2:'Tỷ Lệ CM +6%, Sát Thương CM +15%',b4:'Mỗi đòn chí mạng: Tấn Công +3%, tối đa 5 tầng, kéo dài 6 giây',
  pn:{ao:'Huyết Nha Chiến Giáp',quan:'Huyết Nha Khố',giay:'Huyết Nha Ngoa',gang:'Huyết Nha Quyền Sáo',kiem:'Huyết Nha Kiếm',thuong:'Huyết Nha Thương'}},
 {k:'loan',n:'Thanh Loan',tc:1,tm:35,pt:2.1,pm:20,bd:['mp','mpP','spd'],mat:'Huyền Thiết, linh ti và linh vũ yêu thú Trúc Cơ',b2:'Tốc Độ +15, Linh Khí +10%',b4:'Dùng công pháp xong, công pháp kế tiếp trong 5 giây mạnh hơn 20%, tốn ít hơn 15% Linh Khí',
  pn:{ao:'Thanh Loan Vũ Y',quan:'Thanh Loan Khố',giay:'Thanh Loan Hài',gang:'Thanh Loan Hộ Thủ',kiem:'Thanh Loan Kiếm',thuong:'Thanh Loan Thương'}},
];
// ===== chỉ số trang bị =====
// Chỉ số chính: loại cố định theo món (roll 1 trong các loại cho phép), giá trị cố định theo bộ + phẩm.
// Chỉ số phụ: roll ngẫu nhiên khi mua / rèn, không trùng chỉ số chính, không trùng nhau, không có cả dạng phẳng lẫn % của cùng một chỉ số. Hạ 2 · Trung 3 · Thượng 4 · Cực 5 dòng, giá trị 70–130%.
// Mỗi món nhận về là một món riêng (id gốc + '#số'), không chồng lên nhau.
const GMAIN={ao:['def','defP'],quan:['hp','hpP'],giay:['spd','atkP'],gang:['atkP','cr','cd'],kiem:['cr','cd'],thuong:['cr','cd']};
const GMV={def:9,defP:5,hp:240,hpP:8,spd:6,atkP:2.4,cr:3.3,cd:7};   // chính (Trung Phẩm, bộ cấp 1)
const GSV={hp:100,hpP:4,mp:40,mpP:4,atk:5,atkP:1.2,cr:1.4,cd:3,res:3,spd:3,def:3.5,defP:2};   // phụ
const GMV0={def:12,defP:8,hp:120,atkP:6,cr:6,cd:14},GSV0={hp:50,atkP:3,cr:2.5,cd:6,def:5,defP:3};   // giá trị trước cân bằng v10, để đổi đồ cũ
const GPCT={hpP:1,mpP:1,atkP:1,defP:1,cr:1,cd:1,res:1,spd:1};   // tăng theo bộ kiểu % (×0,6+0,4×cấp bộ) thay vì nhân thẳng
const GSUBN=[2,3,4,5],GWATK={kiem:10,thuong:9};
const GSLOT={ao:0,quan:1,kiem:2,thuong:2,gang:3,giay:4},GTYPE={ao:'Áo',quan:'Quần',giay:'Giày',gang:'Găng',kiem:'Vũ khí · Kiếm',thuong:'Vũ khí · Thương'};
const GLBL={hp:'HP',hpP:'HP',mp:'Mana',mpP:'Mana',atk:'Tấn Công',atkP:'Tấn Công',cr:'Tỷ Lệ Chí Mạng',cd:'Sát Thương Chí Mạng',res:'Kháng Hiệu Ứng',spd:'Tốc Độ',def:'Phòng Thủ',defP:'Phòng Thủ'};
const gIsP=k=>k.endsWith('P')||k==='cr'||k==='cd'||k==='res';
const gfmt=(k,v)=>'+'+(gIsP(k)?String(Math.round(v*10)/10).replace('.',',')+'%':v);
const glbl=k=>GLBL[k];   // phân biệt phẳng và % bằng dấu % ở giá trị
const gVal=(k,base,S,q)=>{const m=(GPCT[k]?S.pt:S.tm)*GQ_M[q];return gIsP(k)?Math.round(base*m*10)/10:Math.max(1,Math.round(base*m))};
const GEARS=[],GINST=[];
for(const S of GSETS)for(const p in S.pn)for(let q=0;q<4;q++){const id='tb-'+S.k+'-'+p+'-'+q,wpn=p==='kiem'||p==='thuong',price=Math.round(120*S.pm*GQ_P[q]/5)*5;
 const opts=GMAIN[p].map(k=>glbl(k)+' '+gfmt(k,gVal(k,GMV[k],S,q))).join(' / '),watk=wpn?Math.max(1,Math.round(GWATK[p]*S.tm*GQ_M[q])):0;
 const setL=(S.tc?[['Yêu cầu','Trúc Cơ Kỳ']]:[]).concat(wpn?[['Bộ',S.n+' (vũ khí không tính số món)']]:[['Bộ '+S.n+' (2 món)',S.b2],['Bộ '+S.n+' (4 món)',S.b4]]);
 const it={id,name:S.pn[p]+' · '+GQ_N[q],cat:'trang',type:GTYPE[p],grade:GQ_N[q],icon:'assets/gear/'+S.k+'-'+p+'.png',slot:GSLOT[p],gear:{set:S.k,p,q,st:{},opts,watk,setL},
  price,sell:Math.round(price*.3),main:['Chỉ số chính (1 trong)',opts],sec2:'✦ Chỉ số phụ',
  sub:(wpn?[['Công binh khí','+'+watk]]:[]).concat([['Chỉ số phụ',GSUBN[q]+' dòng ngẫu nhiên khi nhận']],setL),
  desc:(wpn?'Binh khí':'Giáp trụ')+' thuộc bộ '+S.n+', rèn từ '+S.mat+'. Chỉ số chính là 1 trong: '+opts+'. Mỗi món nhận về có '+GSUBN[q]+' chỉ số phụ ngẫu nhiên, không trùng chỉ số chính.'};
 if(wpn){const base=ITEMS[p==='kiem'?'thanh-van-kiem':'thanh-van-thuong'].weapon;it.weapon=Object.assign({},base,{atk:watk,cr:0})}
 ITEMS[id]=it;GEARS.push(it)}
let gSeq=0;
function gearMake(tid){const T=ITEMS[tid],g=T.gear,S=GSETS.find(x=>x.k===g.set),q=g.q,mk=GMAIN[g.p][(Math.random()*GMAIN[g.p].length)|0],st={},subs=[];
 st[mk]=gVal(mk,GMV[mk],S,q);
 const fam=k=>k.replace(/P$/,''),pool=Object.keys(GSV).filter(k=>fam(k)!==fam(mk));   // một loại chỉ số chỉ có dạng phẳng hoặc % (HP / HP%, Mana / Mana%…), kể cả với chỉ số chính
 for(let i=0;i<GSUBN[q]&&pool.length;i++){const bd=i||!S.bd?[]:pool.filter(k=>S.bd.includes(k)),k=pool.splice(bd.length?pool.indexOf(bd[(Math.random()*bd.length)|0]):(Math.random()*pool.length)|0,1)[0];for(let j=pool.length-1;j>=0;j--)if(fam(pool[j])===fam(k))pool.splice(j,1);const r=.7+Math.random()*.6,v=gIsP(k)?Math.max(.5,Math.round(GSV[k]*r*S.pt*GQ_M[q]*10)/10):Math.max(1,Math.round(GSV[k]*r*(GPCT[k]?S.pt:S.tm)*GQ_M[q]));subs.push(k);st[k]=v}
 return gearBuild(tid,tid+'#'+(++gSeq)+Math.random().toString(36).slice(2,5),mk,st,subs)}
// dựng món trang bị từ chỉ số đã có (dùng chung cho món mới và món đọc từ bản lưu)
function gearBuild(tid,id,mk,st,subs){const T=ITEMS[tid],g=T.gear,wpn=!!T.weapon;
 const it=Object.assign({},T,{id,inst:1,tpl:tid,gear:Object.assign({},g,{st,mk,subs}),main:[glbl(mk),gfmt(mk,st[mk])],
  sub:(wpn?[['Công binh khí','+'+g.watk]]:[]).concat(subs.map(k=>[glbl(k),gfmt(k,st[k])]),g.setL),
  desc:T.desc.split('. Chỉ số chính')[0]+'. Chính: '+glbl(mk)+' '+gfmt(mk,st[mk])+'. Phụ: '+subs.map(k=>glbl(k)+' '+gfmt(k,st[k])).join(', ')+'.'});
 if(wpn)it.weapon=Object.assign({},T.weapon);
 ITEMS[id]=it;GINST.push(it);return id}
// nhận trang bị gốc (mua, rèn, quà) → tạo món riêng có chỉ số phụ ngẫu nhiên
{const _ia=invAdd;invAdd=function(id,n=1){const T=ITEMS[id];if(!T||!T.gear||T.inst)return _ia(id,n);let ok=true;for(let i=0;i<n;i++){if(INV.length>=INV_CAP+INV_X){ok=false;break}_ia(gearMake(id),1)}return ok}}
// biểu tượng theo phẩm: Hạ hơi xỉn · Trung nguyên bản · Thượng hào quang tím · Cực hào quang vàng
{const imgs={};for(const it of GEARS){it._src=it.icon;if(!imgs[it._src])imgs[it._src]=loadImg(it._src.replace('assets/',''))}
 const all=Object.values(imgs).concat([PQ_AURA[2],PQ_AURA[3]]);let n=0;
 const go=()=>{if(++n<all.length)return;for(const it of GEARS){const q=it.gear.q,im=imgs[it._src];if(q===1)continue;
   const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');
   if(q===0){g.filter='saturate(.55) brightness(.85)';g.drawImage(im,0,0,192,192);g.filter='none'}else{g.drawImage(PQ_AURA[q],0,0,192,192);g.drawImage(im,14,14,164,164)}
   try{it.icon=c.toDataURL('image/png')}catch(_){}}for(const it of GINST)it.icon=ITEMS[it.tpl].icon;charPanel.refresh()};
 all.forEach(i=>i.complete&&i.naturalWidth?go():i.addEventListener('load',go,{once:true}))}
// ===== cộng chỉ số + hiệu ứng bộ =====
const gearOn=()=>EQUIP.map((id,i)=>i!==6&&id&&ITEMS[id]&&ITEMS[id].gear).filter(Boolean);
const gearSet=k=>gearOn().filter(g=>g.set===k&&g.p!=='kiem'&&g.p!=='thuong').length;
const gearDashMul=()=>gearSet('lang')>=2?.85:1;
{const _bm=buffMod;buffMod=function(s){_bm(s);
 const T={};for(const g of gearOn())for(const k in g.st)T[k]=(T[k]||0)+(typeof gEff==='function'?gEff(g,k):g.st[k]);   // cộng phẳng trước, % sau
 for(const k in T)if(!gIsP(k))T[k]=Math.round(T[k]);if(T.hp)s.hp+=T.hp;if(T.mp)s.mp+=T.mp;if(T.def)s.def+=T.def;if(T.spd)s.spd+=T.spd;if(T.atk){s.atk+=T.atk;s.atkT+=T.atk}
 if(T.cr)s.crT+=T.cr;if(T.cd)s.cd+=T.cd;if(T.res)s.res=(s.res||0)+T.res;
 if(T.hpP)s.pc.hp+=T.hpP/100;if(T.mpP)s.pc.mp+=T.mpP/100;if(T.defP)s.pc.def+=T.defP/100;
 if(T.atkP)s.pc.atk+=T.atkP/100;
 s.crT=Math.round(s.crT*10)/10;s.cd=Math.round(s.cd*10)/10;if(s.res)s.res=Math.round(s.res*10)/10;
 if(gearSet('lang')>=2)s.spd+=10;
 if(gearSet('hac')>=2){s.pc.hp+=.1;s.pc.def+=.1}
 if(gearSet('huyet')>=2){s.crT=Math.round((s.crT+6)*10)/10;s.cd=Math.round((s.cd+15)*10)/10}
 if(gearSet('loan')>=2){s.spd+=15;s.pc.mp+=.1}
 if(P.pqN>0)s.pc.atk+=.03*P.pqN}}
// Huyết Nha 4 món: chí mạng chồng tầng Tấn Công
{const _hb=hitBoar;hitBoar=function(dmg,o={}){_hb(dmg,o);if(SG||!o.crit||o.dot||gearSet('huyet')<4)return;const n=P.pqN||0;P.pqT=6;if(n<5){P.pqN=n+1;refreshStats();if(n===4)floats.push({x:P.x,y:P.y-170,t:1,s:'Phá Quân!',c:'#ff6a5a'})}}}
function updateGear(dt){if(P.hqCd>0)P.hqCd-=dt;if(P.hqT>0)P.hqT-=dt;if(P.loT>0)P.loT-=dt;if(P.pqT>0&&((P.pqT-=dt)<=0||gearSet('huyet')<4)){P.pqT=0;P.pqN=0;refreshStats()}}
function boVo(){if(gearSet('hac')<4||P.hqCd>0||P.ko>0)return;P.hqCd=45;P.hqT=5;floats.push({x:P.x,y:P.y-190,t:1.2,s:'Hắc Thiết hộ thể!',c:'#c8d8f0'});SFX.play('perfect')}   // gọi khi khiên linh khí vỡ (khien.js)
// Thợ Rèn bán đồ Hạ Phẩm bộ Lang Bì
const SMITH_BUY=GEARS.filter(it=>it.gear.q===0&&it.gear.set==='lang');
// nhãn ô trang bị
{const L=['Áo','Quần','Vũ khí','Găng','Giày','Pháp khí','Phi hành','Bảo mệnh'];document.querySelectorAll('#cpChar .slot').forEach(d=>d.dataset.lbl=L[+d.dataset.slot])}
