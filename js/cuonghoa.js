// Cường hóa (sao) và độ bền trang bị.
// Độ bền: vũ khí mòn khi đánh trúng (20 đòn = 1 điểm), giáp mòn khi bị đánh (mỗi 3 lần, 2 món mất 1 điểm, lần lượt). Trên 30%: đủ chỉ số · 1–30%: còn 80% · 0: còn 40%, không bao giờ vỡ.
// Cường hóa: Hạ tối đa 4 sao, Trung 6, Thượng 8, Cực 10. Từ sao thứ 7, thất bại trừ 1 sao (không xuống dưới 6). Mỗi lần hụt cộng 5% tích vận.
// Mỗi sao: chỉ số chính dạng số và công binh khí +6%, chỉ số chính dạng % +3%. Mốc 3 · 6 · 9 sao: một dòng phụ +25% (mất sao dưới mốc thì tắt, lên lại thì bật đúng dòng cũ).
const CH_MAX=[4,6,8,10],CH_P=[1,1,1,.8,.7,.6,.45,.35,.25,.15],CH_C=[2,3,4,6,8,10,14,18,24,30],CH_T={lang:1,hac:2.5,huyet:2.5,loan:2.5},DB_MAX=[60,80,100,130],CH_V=10,CH_MOC=[3,6,9];
const gMax=g=>DB_MAX[g.q]+(g.v?vDem(g,'tho')*VAN_BEN:0),gDur=g=>g.d===undefined?gMax(g):g.d,gDF=g=>{const r=gDur(g)/gMax(g);return r<=0?.4:r<=.3?.8:1};
const dbCol=g=>{const r=gDur(g)/gMax(g);return r<=0?'#ff5a4a':r<=.3?'#ffcf5a':'#7fe0a0'};
function gStar(g,k){const e=g.e||0;if(k===g.mk)return 1+e*(gIsP(k)?.03:.06);let m=1;for(const x of CH_MOC)if(e>=x&&g.b&&g.b[x]===k)m+=.25;return m}
const gRnd=(k,v)=>gIsP(k)?Math.round(v*10)/10:Math.round(v);
const gEff=(g,k)=>g.mk?g.st[k]*gStar(g,k)*gDF(g):g.st[k];   // giá trị thật khi mặc
const gW=g=>Math.max(1,Math.round(g.watk*(1+.06*(g.e||0))*gDF(g)));
const gStars=(e,m)=>'★'.repeat(e)+'☆'.repeat(Math.max(0,m-e));
function gRefresh(id){   // ghi lại tên, dòng mô tả, công binh khí theo sao và độ bền
 const it=ITEMS[id];if(!it||!it.inst||!it.gear)return;const g=it.gear,T=ITEMS[it.tpl],e=g.e||0,f=k=>gfmt(k,gRnd(k,g.st[k]*gStar(g,k)));if(it._sell===undefined)it._sell=it.sell;
 it.name=T.name+(e?' +'+e:'');it.main=[glbl(g.mk)+(e?' ('+e+' sao)':''),f(g.mk)];
 it.sub=[['Cường hóa','★ '+e+' / '+CH_MAX[g.q]],['Độ bền',Math.ceil(gDur(g))+' / '+gMax(g)+(gDF(g)<1?' · chỉ số còn '+gDF(g)*100+'%':'')]].concat(it.weapon?[['Công binh khí','+'+Math.max(1,Math.round(g.watk*(1+.06*e)))]]:[],g.subs.map(k=>[glbl(k)+(gStar(g,k)>1?' ✦':''),f(k)]),g.setL);
 it.desc=T.desc.split('. Chỉ số chính')[0]+'. Độ bền mòn dần khi '+(it.weapon?'đánh trúng':'bị đánh')+', cạn thì chỉ số còn 40% nhưng không vỡ. Sửa và cường hóa ở Thợ Rèn hoặc Lò Rèn.';
 if(it.weapon)it.weapon.atk=gW(g)}
{const _b=gearBuild;gearBuild=function(...a){const id=_b(...a);gRefresh(id);return id}}
const gBadge=id=>{const it=ITEMS[id];if(!it||!it.inst||!it.gear)return '';const g=it.gear,r=gDur(g)/gMax(g);return (g.e?'<i class="gbe'+(g.e>=10?' m':g.e>=7?' h':'')+'">+'+g.e+'</i>':'')+(r<1?'<i class="gbd"><u style="width:'+Math.round(r*100)+'%;background:'+dbCol(g)+'"></u></i>':'')+vBadge(id)};
// ===== mòn dần =====
let dbW=0,dbA=0,dbSlot=0,dbLast=-1;
function dbWear(slot,n=1){const id=EQUIP[slot],it=id&&ITEMS[id];if(!it||!it.inst||!it.gear)return false;const g=it.gear,a=gDF(g),d0=gDur(g);if(d0<=0)return true;g.d=Math.max(0,d0-n);const b=gDF(g);gRefresh(id);if(a!==b){refreshStats();toast(b<.5?'🛠️ '+it.name+' đã hỏng, chỉ số còn 40%. Hãy đi sửa!':'🛠️ '+it.name+' sắp hỏng, chỉ số còn 80%');SFX.play('crack')}return true}
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B,h0=b&&yM(b);_h(d,o);if(!b||o.dot||o.phu||!(yM(b)<h0)||t0===dbLast)return;dbLast=t0;if(++dbW>=20){dbW=0;dbWear(2);dbWear(5)}}}   // một đòn trúng nhiều con chỉ tính một lần
{const _p=hurtPlayer;hurtPlayer=function(d,x,y){const h0=P.hp;_p(d,x,y);if(P.hp<h0&&++dbA>=3){dbA=0;const S=[0,1,3,4];for(let i=0,n=0;i<4&&n<2;i++){dbSlot=(dbSlot+1)%4;if(dbWear(S[dbSlot]))n++}}}}
// ===== vật phẩm =====
for(const [id,name,type,sell,price,desc,extra] of [
 ['ch-thach','Cường Hóa Thạch','Vật liệu cường hóa',5,0,'Viên đá đúc từ nguyên liệu yêu thú và khoáng thạch, dùng để thêm sao cho trang bị. Nung ở Thợ Rèn hoặc Lò Rèn, yêu thú Trúc Cơ và boss cũng rơi.',{}],
 ['ho-khi-phu','Hộ Khí Phù','Phù lục hộ khí',40,150,'Dán lên trang bị trước khi cường hóa từ 7 sao trở lên: thất bại sẽ không bị trừ sao. Dùng một lần, thành công hay thất bại đều tiêu hao.',{}],
 ['bo-sua','Bộ Đồ Sửa','Đồ nghề',15,60,'Búa nhỏ, kìm và ít quặng vụn. Dùng ở đâu cũng được: mọi món đang mặc hồi 40 độ bền.',{use:1,useTxt:'🛠️ Sửa Đồ Đang Mặc',fixkit:1}]])
 ITEMS[id]=Object.assign({id,k:id,name,type,cat:'yeu',grade:'Nhất Giai',icon:'assets/items/'+id+'.png',sell,price,main:id==='bo-sua'?['Hồi độ bền','+40 mỗi món']:id==='ho-khi-phu'?['Công dụng','Giữ sao']:['Dùng để','Cường hóa'],
  sub:id==='bo-sua'?[['Nơi mua','Thợ Rèn'],['Giá','💎 '+price]]:id==='ho-khi-phu'?[['Nguồn','Tự vẽ ở Phù Án, Lão Thủ Thư, boss'],['Giá','💎 '+price]]:[['Nguồn','Nung nguyên liệu, boss'],['Giá bán','💎 '+sell]],sec2:'✦ Thông tin',desc,_img:loadImg('items/'+id+'.png')},extra);
SMITH_BUY.unshift(ITEMS['bo-sua']);PHU_BUY.push(ITEMS['ho-khi-phu']);
const wornGear=()=>EQUIP.filter(id=>id&&ITEMS[id]&&ITEMS[id].inst&&ITEMS[id].gear),bagGear=()=>INV.map(i=>i.id).filter(id=>ITEMS[id].inst&&ITEMS[id].gear);
{const _u=usePill;usePill=function(id,...a){if(!(ITEMS[id]&&ITEMS[id].fixkit))return _u(id,...a);const L=wornGear().filter(i=>gDur(ITEMS[i].gear)<gMax(ITEMS[i].gear));if(!L.length){toast('Đồ đang mặc còn nguyên vẹn');return false}
 for(const i of L){const g=ITEMS[i].gear;g.d=Math.min(gMax(g),gDur(g)+40);gRefresh(i)}syncWeapon();SFX.play('hitH');toast('Đã sửa '+L.length+' món, mỗi món +40 độ bền');charPanel.refresh();return true}}
// boss rơi đá và phù
{const _s=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B;_s(x,y,L,boss,wolf);if(!(b&&b.boss))return;const A=(id,n)=>{const a=Math.random()*6.28;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*110,vy:Math.sin(a)*55,z:0,vz:300,t:0})};A('ch-thach',b.yt==='mac'?15+((Math.random()*8)|0):8+((Math.random()*6)|0));if(Math.random()<.35)A('ho-khi-phu',1)}}
// ===== tính toán =====
const gLuck=g=>(g.f&&g.f[g.e||0])||0;   // tích vận nhớ riêng từng sao: không mất khi thành công, tụt rồi leo lại vẫn còn
const chCost=g=>{const e=g.e||0;return {s:Math.ceil(CH_C[e]*CH_T[g.set]),l:Math.round(10*(e+1)*CH_T[g.set])}};
const chRate=g=>Math.min(1,CH_P[g.e||0]+gLuck(g)*.05+fgStar()*.02);
function chDo(id,ward){   // trả về 1 thành công, 0 thất bại, -1 không làm được
 const it=ITEMS[id],g=it.gear,e=g.e||0;if(e>=CH_MAX[g.q])return -1;const c=chCost(g);if(invN('ch-thach')<c.s||invN(STONE_ID)<c.l)return -1;
 invTake('ch-thach',c.s);invTake(STONE_ID,c.l);const risk=e>=6;if(risk&&ward&&invN('ho-khi-phu'))invTake('ho-khi-phu',1);else ward=0;let ok=Math.random()<chRate(g);
 g.f=g.f||{};if(ok){g.e=e+1;if(CH_MOC.includes(g.e)){g.b=g.b||{};if(!g.b[g.e]&&g.subs.length)g.b[g.e]=g.subs[(Math.random()*g.subs.length)|0]}khiExp(2+g.e)}
 else{g.f[e]=(g.f[e]||0)+1;if(risk&&!ward)g.e=Math.max(6,e-1);khiExp(1)}
 gRefresh(id);syncWeapon();return ok?1:0}
const fixN=L=>L.reduce((a,id)=>{const g=ITEMS[id].gear;return a+Math.max(0,gMax(g)-gDur(g))*({lang:.3,hac:.6,huyet:1.1,loan:1.1,phk:.6})[g.set]*GQ_M[g.q]},0);
const fixGold=L=>Math.ceil(fixN(L)),fixOre=L=>{const n=fixN(L);return n?Math.max(1,Math.ceil(n/9)):0};
function fixDo(L,ore){const w=ore?['quang-sat',fixOre(L)]:[STONE_ID,fixGold(L)];if(!w[1])return;if(!invTake(w[0],w[1])){toast('Không đủ '+ITEMS[w[0]].name);return}for(const id of L){const g=ITEMS[id].gear;g.d=gMax(g);gRefresh(id)}if(ore)khiExp(2);syncWeapon();SFX.play('perfect');toast('Đã sửa '+L.length+' món');}
const meltable=()=>INV.filter(o=>{const it=ITEMS[o.id];return it.cat==='yeu'&&it.sell>0&&!['ch-thach','ho-khi-phu','bo-sua','yeu-dan-1','mac-lan','giao-chau'].includes(o.id)});
const heirTo=(a,b)=>{const A=ITEMS[a].gear,G=ITEMS[b].gear;return Math.min(CH_MAX[G.q],Math.max(0,(A.e||0)-1))};
// ===== bảng =====
const CHP=document.createElement('div');CHP.id='chp';CHP.hidden=true;CHP.innerHTML='<div class="chbox"><div class="chbar"><button data-t="up">⭐ Cường Hóa</button><button data-t="fix">🛠️ Sửa Đồ</button><button data-t="melt">🔥 Nung Đá</button><button data-t="heir">🔁 Kế Thừa</button><span id="chW"></span><button class="fmx" id="chX" aria-label="Đóng">✕</button></div><div class="chbody"><div class="chl" id="chL"></div><div class="chr" id="chR"></div></div></div>';document.body.appendChild(CHP);
const chBtn=document.createElement('button');chBtn.id='chBtn';chBtn.hidden=true;chBtn.innerHTML='<b>⭐ Cường Hóa · Sửa Đồ</b>';document.getElementById('ctxB').appendChild(chBtn);
const CHS={t:'up',id:null,to:null,ward:0,melt:{},res:null,home:0,last:null},cq=i=>document.getElementById(i),cImg=id=>'<img src="'+withVer(ITEMS[id].icon)+'" alt="">';
const chWhere=()=>{if(!started||P.lock||P.ko>0||FD.to)return 0;if(scene==='town'&&npcInit){const n=NPCS.find(n=>n.k==='smith');return n&&n.near<170?1:0}return scene==='home'&&furnNear&&ITEMS[furnNear.id].forge?2:0};
{const _s=updateShopBtn;window.updateShopBtn=updateShopBtn=function(){_s();const w=chWhere();setHid(chBtn,!w);if(!CHP.hidden&&!w)CHP.hidden=true}}
function chOpen(t){CHS.home=chWhere()===2;CHS.t=t||'up';CHS.res=null;CHS.melt={};const L=wornGear().concat(bagGear());if(!L.includes(CHS.id))CHS.id=L[0]||null;CHS.to=null;CHP.hidden=false;chRender()}
chBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();chOpen();if(typeof eatClick==='function')eatClick()});
cq('chX').onclick=()=>{CHP.hidden=true};CHP.addEventListener('pointerdown',e=>{if(e.target===CHP)CHP.hidden=true});
CHP.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{CHS.t=b.dataset.t;CHS.res=null;CHS.to=null;chRender()});
const gTile=(id,on,worn)=>'<button class="cht'+(on?' on':'')+'" data-id="'+id+'">'+cImg(id)+gBadge(id)+(worn?'<em>Mặc</em>':'')+'</button>';
function chRender(){
 CHP.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===CHS.t));cq('chW').innerHTML=cImg('ch-thach')+invN('ch-thach')+' &nbsp;💎 '+fmtN(invN(STONE_ID));
 const W=wornGear(),A=W.concat(bagGear());if(!A.includes(CHS.id))CHS.id=A[0]||null;const L=cq('chL'),R=cq('chR'),y=L.scrollTop;
 if(CHS.t==='melt'){const M=meltable();for(const k in CHS.melt)if(!M.some(o=>o.id===k))delete CHS.melt[k];
  L.innerHTML=M.length?'<div class="chg">'+M.map(o=>'<button class="cht'+(CHS.melt[o.id]?' on':'')+'" data-id="'+o.id+'">'+cImg(o.id)+'<b>'+(CHS.melt[o.id]||0)+'/'+o.n+'</b></button>').join('')+'</div>':'<div class="chn">Chưa có nguyên liệu nào để nung.</div>';
  const v=Object.keys(CHS.melt).reduce((a,k)=>a+ITEMS[k].sell*CHS.melt[k],0),n=Math.floor(v/CH_V),l=CHS.last&&CHS.melt[CHS.last]!==undefined?CHS.last:null;
  R.innerHTML='<div class="chh">Nung nguyên liệu thừa</div><div class="chn">Chạm để thêm từng cái. Cứ '+CH_V+' điểm giá trị ra 1 Cường Hóa Thạch, món càng hiếm càng nhiều điểm.</div>'+(l?'<div class="chrow"><span>'+ITEMS[l].name+' · '+ITEMS[l].sell+' điểm</span><span><button class="chs" id="chAll">Hết</button><button class="chs" id="chLess">Bỏ</button></span></div>':'')+
   '<div class="chrow"><span>Tổng điểm</span><b>'+v+'</b></div><div class="chbig">'+cImg('ch-thach')+' × '+n+'</div>'+(v%CH_V&&n?'<div class="chn">Dư '+v%CH_V+' điểm sẽ mất</div>':'')+'<button class="chgo'+(n?'':' dis')+'" id="chGo">🔥 Nung</button>';
  L.querySelectorAll('.cht').forEach(b=>b.onclick=()=>{const k=b.dataset.id;CHS.last=k;CHS.melt[k]=Math.min(invN(k),(CHS.melt[k]||0)+1);chRender()});
  if(l){cq('chAll').onclick=()=>{CHS.melt[l]=invN(l);chRender()};cq('chLess').onclick=()=>{delete CHS.melt[l];CHS.last=null;chRender()}}
  cq('chGo').onclick=()=>{if(!n)return;if(!invN('ch-thach')&&INV.length>=INV_CAP&&!Object.keys(CHS.melt).some(k=>CHS.melt[k]>=invN(k))){toast('Nhẫn trữ vật đã đầy');return}for(const k in CHS.melt)if(CHS.melt[k])invTake(k,CHS.melt[k]);invPut('ch-thach',n);CHS.melt={};CHS.last=null;khiExp(1);SFX.play('perfect');toast('Nung được '+n+' Cường Hóa Thạch');chRender()};L.scrollTop=y;return}
 L.innerHTML=A.length?'<div class="chg">'+A.map(id=>gTile(id,id===CHS.id||id===CHS.to,W.includes(id))).join('')+'</div>':'<div class="chn">Bạn chưa có trang bị nào. Thợ Rèn có bán bộ Lang Bì.</div>';
 L.querySelectorAll('.cht').forEach(b=>b.onclick=()=>{const k=b.dataset.id;if(CHS.t==='heir'&&CHS.id&&k!==CHS.id&&ITEMS[k].gear.p===ITEMS[CHS.id].gear.p&&(ITEMS[CHS.id].gear.e||0)>1)CHS.to=k;else{CHS.id=k;CHS.to=null}CHS.res=null;SFX.play('step');chRender()});L.scrollTop=y;
 if(!CHS.id){R.innerHTML='';return}const it=ITEMS[CHS.id],g=it.gear,e=g.e||0,mx=CH_MAX[g.q],hd='<div class="chhd">'+cImg(CHS.id)+'<div><b style="color:'+PQ_COL[g.q]+'">'+it.name+'</b><span class="chst">'+gStars(e,mx)+'</span><small>Độ bền <i style="color:'+dbCol(g)+'">'+Math.ceil(gDur(g))+'/'+gMax(g)+'</i></small></div></div>';
 if(CHS.t==='up'){
  if(e>=mx){R.innerHTML=hd+'<div class="chn">'+GQ_N[g.q]+' tối đa '+mx+' sao. '+(g.q<3?'Phẩm cao hơn lên được nhiều sao hơn, có thể dùng Kế Thừa để chuyển sao sang.':'Trang bị đã đạt đỉnh!')+'</div>';return}
  const c=chCost(g),r=chRate(g),risk=e>=6,nx=Object.assign({},g,{e:e+1}),f=(G,k)=>gfmt(k,gRnd(k,G.st[k]*gStar(G,k))),okS=invN('ch-thach')>=c.s,okL=invN(STONE_ID)>=c.l,hp=invN('ho-khi-phu');if(!risk||!hp)CHS.ward=0;
  R.innerHTML=hd+(CHS.res?'<div class="chres '+(CHS.res.ok?'ok':'no')+'">'+CHS.res.s+'</div>':'')+(it.weapon?'<div class="chrow"><span>Công binh khí</span><b>'+Math.round(g.watk*(1+.06*e))+' → '+Math.round(g.watk*(1+.06*e+.06))+'</b></div>':'')+'<div class="chrow"><span>'+glbl(g.mk)+'</span><b>'+f(g,g.mk)+' → '+f(nx,g.mk)+'</b></div>'+
   (CH_MOC.includes(e+1)?'<div class="chrow mo"><span>Mốc '+(e+1)+' sao</span><b>'+(g.b&&g.b[e+1]?glbl(g.b[e+1]):'1 dòng phụ ngẫu nhiên')+' +25%</b></div>':'')+
   '<div class="chrow"><span>Tỉ lệ</span><b class="'+(r>=.6?'ok':'no')+'">'+Math.round(r*100)+'%'+(gLuck(g)?' <small>(tích vận +'+gLuck(g)*5+'%)</small>':'')+'</b></div><div class="chrow"><span>Thất bại</span><b>'+(r>=1?'—':risk?(e>6?(CHS.ward?'Giữ nguyên sao':'Trừ 1 sao'):'Chỉ mất đá'):'Chỉ mất đá')+'</b></div>'+
   (e>6?'<label class="chward"><input type="checkbox" id="chWd"'+(CHS.ward?' checked':'')+(hp?'':' disabled')+'> '+cImg('ho-khi-phu')+' Dùng Hộ Khí Phù (có '+hp+')</label>':'')+
   '<div class="chcost"><span class="'+(okS?'ok':'no')+'">'+cImg('ch-thach')+c.s+'</span><span class="'+(okL?'ok':'no')+'">💎 '+c.l+'</span></div><button class="chgo'+(okS&&okL?'':' dis')+'" id="chGo">⭐ Cường Hóa lên '+(e+1)+' sao</button>';
  const wd=cq('chWd');if(wd)wd.onchange=()=>{CHS.ward=wd.checked?1:0;chRender()};
  cq('chGo').onclick=()=>{if(CHS.busy)return;if(!okS||!okL){toast(okS?'Không đủ Linh Thạch':'Thiếu Cường Hóa Thạch, sang mục Nung Đá để nung nguyên liệu thừa');return}CHS.busy=1;const b=cq('chGo');b.classList.add('run');SFX.play('hitH');setTimeout(()=>SFX.play('hitH'),220);setTimeout(()=>{CHS.busy=0;const e0=g.e||0,k=chDo(CHS.id,CHS.ward);if(k<0){chRender();return}SFX.play(k?'perfect':'shatter');const e1=g.e||0;CHS.res={ok:k,s:k?'✦ Thành công · '+e1+' sao'+(CH_MOC.includes(e1)?' · '+glbl(g.b[e1])+' +25%':''):'Thất bại'+(e1<e0?' · còn '+e1+' sao':'')+' · tích vận +5%'};chRender()},460)};return}
 if(CHS.t==='fix'){const all=W.filter(i=>gDur(ITEMS[i].gear)<gMax(ITEMS[i].gear)),one=gDur(g)<gMax(g)?[CHS.id]:[],ore=CHS.home,cost=L=>ore?ITEMS['quang-sat'].name+' × '+fixOre(L):'💎 '+fixGold(L);
  R.innerHTML=hd+'<div class="chn">'+(ore?'Sửa bằng Quặng Sắt, được thêm kinh nghiệm Luyện Khí Sư.':'Thợ Rèn sửa lấy Linh Thạch. Sửa ở Lò Rèn nhà bạn thì tốn quặng thay cho Linh Thạch.')+'</div><button class="chgo ghost'+(one.length?'':' dis')+'" id="chF1">Sửa món này · '+(one.length?cost(one):'còn nguyên')+'</button><button class="chgo'+(all.length?'':' dis')+'" id="chF2">🛠️ Sửa hết đồ đang mặc · '+(all.length?cost(all):'còn nguyên')+'</button>';
  cq('chF1').onclick=()=>{if(one.length){fixDo(one,ore);chRender()}};cq('chF2').onclick=()=>{if(all.length){fixDo(all,ore);chRender()}};return}
 // kế thừa
 if(e<2){R.innerHTML=hd+'<div class="chn">Chọn món đang có từ 2 sao trở lên, rồi chọn món cùng loại để nhận sao. Chuyển sang mất 1 sao.</div>';return}
 if(!CHS.to){R.innerHTML=hd+'<div class="chn">Giờ chọn một '+GTYPE[g.p].replace('Vũ khí · ','')+' khác để nhận '+(e-1)+' sao.'+(A.some(i=>i!==CHS.id&&ITEMS[i].gear.p===g.p)?'':' Bạn chưa có món nào cùng loại.')+'</div>';return}
 const T=ITEMS[CHS.to],G=T.gear,ne=heirTo(CHS.id,CHS.to),c=Math.round(60*CH_T[G.set]*ne),bad=ne<=(G.e||0);
 R.innerHTML=hd+'<div class="charr">⬇️</div><div class="chhd">'+cImg(CHS.to)+'<div><b style="color:'+PQ_COL[G.q]+'">'+T.name+'</b><span class="chst">'+gStars(ne,CH_MAX[G.q])+'</span></div></div><div class="chn">'+(bad?'Món nhận đã có '+(G.e||0)+' sao, chuyển sang không lợi.':'Món cũ về 0 sao. Món mới thành '+ne+' sao'+(ne<e-1?' (giới hạn của '+GQ_N[G.q]+')':'')+'.')+'</div><button class="chgo'+(bad||invN(STONE_ID)<c?' dis':'')+'" id="chGo">🔁 Kế Thừa · 💎 '+c+'</button>';
 cq('chGo').onclick=()=>{if(bad)return;if(!invTake(STONE_ID,c)){toast('Không đủ Linh Thạch');return}G.e=ne;G.f={};G.b=G.b||{};for(const m of CH_MOC)if(ne>=m&&!G.b[m]&&G.subs.length)G.b[m]=G.subs[(Math.random()*G.subs.length)|0];g.e=0;g.f={};gRefresh(CHS.id);gRefresh(CHS.to);syncWeapon();CHS.id=CHS.to;CHS.to=null;SFX.play('ascend');toast(T.name+' đã nhận '+ne+' sao');chRender()}}
// ===== ánh sáng vũ khí theo sao =====
const CH_GL={lang:'150,225,255',hac:'170,190,255',huyet:'255,80,70'};
{const _f=drawRootFront;drawRootFront=function(){_f();const id=EQUIP[2],g=id&&ITEMS[id]&&ITEMS[id].gear,e=g?g.e||0:0;if(e<4||P.ko>0)return;const act=P.atk>0||P.ks,v=V[P.dir]||[0,1],c=e>=10?'255,214,90':e>=7?CH_GL[g.set]:'225,240,255',x=P.x+v[0]*(act?46:20)+(v[0]?0:14),y=P.y-58+v[1]*(act?30:6),k=(e>=10?.75:e>=7?.55:.32)*(act?1:.42)*(.85+.15*Math.sin(t0*6)),R=(e>=10?74:e>=7?60:46)*(act?1:.7);
 glow(c,x,y,R,R,k);if(e>=7&&act&&gfxFx()&&Math.random()<(e>=10?.6:.3))spark(x+(Math.random()-.5)*50,y+(Math.random()-.5)*50,'rgb('+c+')',1,60,.4,20);if(e>=10)glow(c,P.x,P.y-6,54,16,.28+.1*Math.sin(t0*3))}}
// nhắc sửa đồ trên màn hình
{const _h=drawHUD2;drawHUD2=function(){_h();if(!started||P.lock)return;let w=null;for(const id of wornGear()){const g=ITEMS[id].gear,f=gDF(g);if(f<1&&(!w||f<w[1]))w=[GTYPE[g.p].replace('Vũ khí · ',''),f]}if(!w)return;ctx.font='bold 12px system-ui';ctx.textAlign='left';const s='🛠️ '+w[0]+(w[1]<.5?' hỏng · chỉ số 40%':' sắp hỏng · chỉ số 80%'),x=Math.max(16,VW>VH?48:16)+4,W=ctx.measureText(s).width+12;ctx.fillStyle='rgba(11,20,22,.7)';ctx.fillRect(x-4,143,W,18);ctx.fillStyle=w[1]<.5?'#ff7a6a':'#ffd86a';ctx.fillText(s,x+2,156)}}
