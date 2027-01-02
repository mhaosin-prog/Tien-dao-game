// Lưu game: 3 ô trên máy (localStorage), tự động lưu, mã sao lưu để chuyển sang máy khác.
// Khoá: tt-save-1..3 (bản chính), tt-save-1b..3b (bản dự phòng chép lúc vào game). SV: số phiên bản cấu trúc bản lưu.
const SV=1,SAVE_N=3,SAVE_EVERY=15,SK_=i=>'tt-save-'+i;
const SAVE={slot:0,t:0,sig:'',sid:Math.random().toString(36).slice(2,8),off:0,lost:[],play:0,made:0,boss:null};
const saveOK=(()=>{try{localStorage.setItem('tt-t','1');localStorage.removeItem('tt-t');return true}catch(_){return false}})();
// ===== đọc / ghi =====
const SAVE_P=['name','av','root','law','km','peak','mp','hp','exp','lv','sp','tr','trc','lt','cho','nd','ctr','nmach','nvq','hq','yeu','tp','dpk','tox','perm','pmUsed','prof','title','kp','seenH','age','ngo','kdk','pdk','qs',
 'gBo','brewOk','brewBest','brewTh','dan1','dan1t','dan2','forgeOk','forgeBest','forgePerf5','phuOk','phuPb','phuBest','phuKinds','phuPerf','phuBut','lifeExtra','trv','bao','baoOk','vmSeen','trdk','trw','trh','trDao','trKinds','khieu','d2n','dc','weak','dpN','dpDang','trOk','trBest','trPerf','trPb','hoa','hoaF','hoaC'];
P.dc=0;P.weak=0;P.dpN=0;P.dpDang=0;
P.trv=3;   // 3: cân bằng v10 · 2: trần luyện Tấn Công, Phòng Thủ giảm dần theo kỳ (từ v9.56)
const allBoars=()=>[...new Set([...BOARS,...MINE_B,...DAM_B,...(WILD_B||[])])];
const bossTag=b=>(b.yt?'d':b.rock?'m':'w')+(b.boss?'b':'g')+Math.round(b.hx)+','+Math.round(b.hy);
const gearGhi=id=>{const it=ITEMS[id];return {id,t:it.tpl,mk:it.gear.mk,st:it.gear.st,sb:it.gear.subs,e:it.gear.e||0,d:gDur(it.gear),f:it.gear.f||{},b:it.gear.b||{},v:it.gear.v||'',vc:it.gear.vc||0,o:it.gear.o||0,tn:it.gear.tn||0,lk:it.gear.lk||0,lb:it.gear.lb||0}};   // một món trang bị thành dữ liệu lưu được
function saveData(){
 const p={};for(const k of SAVE_P)if(P[k]!==undefined)p[k]=P[k];
 if(P.ko>0||p.hp<=0)p.hp=ST.hp;
 const ids=new Set(INV.map(o=>o.id).concat(EQUIP).filter(Boolean)),gear=[];
 for(const id of ids){const it=ITEMS[id];if(it&&it.inst)gear.push(gearGhi(id))}
 const buff={};for(const k in BUFF)if(!k.startsWith('phu-'))buff[k]=Math.round(BUFF[k]*10)/10;   // phù hộ thân, phân thân… chỉ tồn tại trong trận
 const cd={};for(const k in PCD)if(PCD[k]>0)cd[k]=PCD[k];
 const dead={};for(const b of allBoars())if((b.boss||b.guard)&&!b.tc&&b.st==='dead')dead[bossTag(b)]=Math.round(b.ft);
 if(SAVE.boss)for(const k in SAVE.boss)if(k[0]==='d'&&!(k in dead))dead[k]=SAVE.boss[k];
 const inv=INV.map(o=>({id:o.id,n:o.n}));if(FPLACE){const e=inv.find(o=>o.id===FPLACE.id);if(e)e.n++;else inv.push({id:FPLACE.id,n:1})}   // lò đang cầm trên tay chưa đặt xuống
 return {v:SV,nk:SAVE.nk||undefined,ver:($('ver').textContent||'').replace('v',''),at:Date.now(),made:SAVE.made,play:Math.round(SAVE.play),sid:SAVE.sid,
  p,gear,gs:gSeq,inv:inv.concat(SAVE.lost),eq:EQUIP.slice(),buff,cd,dead,
  lt:DSP.map(s=>Math.ceil(s.cd)),sc:FD.to&&!FD.sw?FD.to:scene,x:FD.to&&!FD.sw?null:Math.round(P.x),y:Math.round(P.y),dir:P.dir,
  farm:FARM.plots.map(q=>[q.st,Math.round(q.wet),q.seed,Math.round(q.g*1e4)/1e4,Math.round(q.gia||0)]),furn:FURN.map(f=>({id:f.id,x:Math.round(f.x),y:Math.round(f.y)})),
  tcs:tcSaveOut(),
  ore:ONODES.map(n=>n.st?0:Math.max(1,Math.round(n.rt)))};
}
function saveRead(i){   // bản chính hỏng thì lấy bản dự phòng
 for(const k of [SK_(i),SK_(i)+'b'])try{const s=localStorage.getItem(k);if(!s)continue;const d=JSON.parse(s);if(d&&d.v&&d.p)return d}catch(_){}
 return null}
function saveNow(manual){
 if(!started||!SAVE.slot||SAVE.off||ageDead)return false;
 if(!saveOK){if(manual)toast('Trình duyệt đang chặn lưu dữ liệu (chế độ ẩn danh?). Hãy dùng Mã sao lưu.');return false}
 try{
  const old=saveRead(SAVE.slot);
  if(old&&old.sid!==SAVE.sid&&old.at>SAVE.at0){SAVE.off=1;toast('Nhân vật này đang được chơi ở cửa sổ khác. Cửa sổ này đã ngừng lưu.');return false}
  localStorage.setItem(SK_(SAVE.slot),JSON.stringify(saveData()));SAVE.t=0;saveBlink();
  if(manual)toast('💾 Đã lưu vào ô '+SAVE.slot);return true
 }catch(e){console.warn('Lỗi lưu:',e);if(manual||!SAVE.warn){SAVE.warn=1;toast('Không lưu được: bộ nhớ trình duyệt đã đầy hoặc bị chặn. Hãy dùng Mã sao lưu.')}return false}
}
// ===== kiểm tra dữ liệu đọc vào (bản lưu có thể đến từ mã người khác gửi) =====
function saveClean(d){
 const ok=(v,k)=>{if(typeof v==='string')return k==='av'?/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v):k==='m'&&/^[012]{0,120}$/.test(v)||v.length<80&&/^[\p{L}\p{M}\p{N} _\-#.,:·]*$/u.test(v);
  if(typeof v==='number')return Number.isFinite(v);if(v&&typeof v==='object')return Object.entries(v).every(([a,b])=>ok(a,'')&&ok(b,a));return v===null||typeof v==='boolean'||v===undefined};
 return !!(d&&d.v>=1&&d.v<=SV&&d.p&&typeof d.p.name==='string'&&Array.isArray(d.inv)&&Array.isArray(d.eq)&&ok(d,''))}
const saveMix=(cur,v)=>{   // giữ mục mới của bản game hiện tại, chép đè phần đã lưu
 if(Array.isArray(cur)&&Array.isArray(v)){const o=cur.slice();v.forEach((x,i)=>{o[i]=x});return o}
 if(cur&&v&&typeof cur==='object'&&typeof v==='object'&&!Array.isArray(v)){const o=Object.assign({},cur);for(const k in v)o[k]=saveMix(cur[k],v[k]);return o}
 return v===undefined?cur:v};
// đồ rèn trước v10: đổi giá trị theo tỉ lệ bảng mới / bảng cũ, giữ nguyên độ may mắn của từng dòng
function gDoi(g){for(const k in g.st){const m=k===g.mk,a=(m?GMV0:GSV0)[k],b=(m?GMV:GSV)[k];if(!a||!b)continue;const v=g.st[k]*b/a;g.st[k]=gIsP(k)?Math.max(.1,Math.round(v*10)/10):Math.max(1,Math.round(v))}}
// dựng một món trang bị có chỉ số riêng từ dữ liệu đã lưu
function gearDoc(g){const T=ITEMS[g.t];if(!T||!T.gear||T.inst||ITEMS[g.id]||!(g.mk in GMV)||!(g.sb||[]).every(k=>k in GSV))return false;gearBuild(g.t,g.id,g.mk,g.st,g.sb||[]);const G=ITEMS[g.id].gear;if(typeof g.v==='string'&&/^[kmthdlabq]{0,36}$/.test(g.v)){vNhan(G,g);if(g.lk>0)G.lk=Math.min(G.lb?4:2,g.lk)}G.e=Math.max(0,Math.min(CH_MAX[G.q],g.e|0));if(typeof g.d==='number')G.d=Math.max(0,Math.min(gMax(G),g.d));G.f={};if(g.f&&typeof g.f==='object')for(const k in g.f)G.f[k]=Math.max(0,Math.min(20,g.f[k]|0));G.b={};for(const m of CH_MOC)if(g.b&&G.subs.includes(g.b[m]))G.b[m]=g.b[m];gRefresh(g.id);return true}
function saveApply(d){
 d=JSON.parse(JSON.stringify(d));SAVE.made=d.made||Date.now();SAVE.nk=d.nk||0;SAVE.play=d.play||0;
 // trang bị có chỉ số riêng phải dựng lại trước khi bỏ vào nhẫn
 for(const g of d.gear||[]){if(d.p.trv!==3){gDoi(g);g._d=1}if(d.p.gBo!==1)boDoi(g,d.p.lv|0);gearDoc(g)}
 gSeq=Math.max(gSeq,d.gs||0);
 // Tẩy Linh Đan đã bỏ (v9.36): đan và đan phương còn giữ đổi thành linh thạch
 {const V0=[14,15,20,30,21].reduce((a,i)=>a+ITEMS[hid(i)].V,0);let back=0;d.inv=d.inv.filter(o=>{if(!o||!/tay-linh/.test(o.id))return true;back+=Math.round(V0*2.4*(o.id.startsWith('dp-')?.6:1))*o.n;return false});
  if(back>0){const e=d.inv.find(o=>o.id===STONE_ID);if(e)e.n+=back;else d.inv.push({id:STONE_ID,n:back});setTimeout(()=>toast('Tẩy Linh Đan đã bị loại bỏ, hoàn lại '+back+' Linh Thạch'),2600)}if(d.p.dpk)delete d.p.dpk['tay-linh']}
 {const L=d.p.lv||1;for(const o of d.inv)if(o)o.id=phMig(o.id,L);if(Array.isArray(d.p.qs))d.p.qs=d.p.qs.map(i=>phMig(i,L))}   // phù cũ chưa có phẩm (trước v9.85)
 INV.length=0;SAVE.lost=[];for(const o of d.inv)if(o&&o.id&&o.n>0){const e=INV.find(q=>q.id===o.id);if(e)e.n+=o.n;else (ITEMS[o.id]?INV:SAVE.lost).push(o)}   // vật phẩm bản này chưa biết: giữ lại, không xoá
 for(let i=0;i<EQUIP.length;i++){const id=d.eq[i];EQUIP[i]=id&&ITEMS[id]?id:null}
 P.nvq=undefined;for(const k of SAVE_P)if(k in d.p)P[k]=saveMix(P[k],d.p[k]);if(!d.p.lt)P.lt=undefined;if(!d.p.cho)P.cho=undefined;if(d.p.lt&&P.lt){if(d.p.lt.g===undefined)P.lt.g=d.p.lv|0;if(!d.p.lt.hut)P.lt.hut={}}P.hq=d.p.hq===undefined?10:d.p.hq;P.nmach=d.p.nmach&&typeof d.p.nmach==='object'?d.p.nmach:{};P.yeu=d.p.yeu|0;P.nd=d.p.nd===undefined?(d.p.root?99:0):d.p.nd;P.ctr=d.p.ctr===undefined?(P.nd<99?1:0):d.p.ctr;   // bản lưu trước v18.4: Luyện Thể dựng lại từ phần đã luyện (sau khi đổi P.tr bên dưới)
 P.bao=(Array.isArray(d.p.bao)?d.p.bao:[]).filter(b=>b&&(b.sc==='wild'||b.sc==='dam')&&isFinite(b.x)&&isFinite(b.y)&&b.t>=0&&b.t<3&&b.st<2).slice(0,BAO_MAX);
 if(d.p.trv!==3){const cu=d.p.trv===2?[50,25,14,8]:[50,50,50,50];   // trần cũ theo kỳ: đổi theo phần trăm đã luyện
  for(const [k,m] of [['atk',1],['def',.5]])P.tr[k]=P.tr[k].map((v,L)=>L<1||L>12?0:Math.round(Math.min(1,v/Math.max(1,Math.round(cu[phaseIdx(L)]*SER[L]*m)))*trCap(k,L)));
  for(const k in P.perm)P.perm[k]=Math.round((P.perm[k]||0)*150)/1000;P.trv=3;P.trc.hit=P.trc.hurt=0;setTimeout(()=>toast('Đã cân bằng lại toàn bộ chỉ số. Phần trăm luyện tập, trang bị, cường hoá của bạn được giữ nguyên'),2600)}
 {const had=P.law;rootMigrate();if(P.law&&!had)setTimeout(()=>toast('Sức mạnh Hư Vô trong linh căn Ám đã hoá thành Quy Tắc Vô'),5200)}
 P.qs=[0,1].map(i=>{const id=P.qs&&P.qs[i];return id&&ITEMS[id]?id:null});
 P.kp.eq=P.kp.eq.map(id=>id&&ITEMS[id]?id:null);for(const k in P.kp.learned)if(!ITEMS[k])delete P.kp.learned[k];
 if(P.title&&!P.prof[P.title])P.title=null;
 (d.farm||[]).forEach((a,i)=>{const q=FARM.plots[i];if(!q)return;q.st=a[0];q.wet=a[1];q.seed=a[2]&&ITEMS[a[2]]?a[2]:null;q.g=q.seed?a[3]:0;q.gia=q.seed&&a[4]>0?a[4]:0});
 FURN.length=0;for(const f of d.furn||[])if(ITEMS[f.id])FURN.push({id:f.id,x:f.x,y:f.y,t:9});
 (d.lt||[]).forEach((t,i)=>{if(DSP[i]&&t>0)DSP[i].cd=Math.min(DSP_CD,t)});
 (d.ore||[]).forEach((t,i)=>{const n=ONODES[i];if(n&&t){n.st=0;n.rt=t}});
 for(const k in d.buff||{})if(ITEMS['dan-'+k])BUFF[k]=d.buff[k];Object.assign(PCD,d.cd||{});
 tcSaveIn(d.tcs);
 SAVE.boss=d.dead&&Object.keys(d.dead).length?d.dead:null;saveBosses();
 for(const p of PILLS)if(p.recipe)dpSeen[p.k]=dpN(p.k);   // không báo lại đan phương đã biết
 setAvatar(P.av||null);
}
// boss đã hạ vẫn phải chờ đủ giờ mới hồi sinh, tải lại game không làm chúng sống lại
function saveBosses(){if(!SAVE.boss)return;for(const b of allBoars()){if(!(b.boss||b.guard)||b.tc)continue;const k=bossTag(b);if(!(k in SAVE.boss))continue;
  Object.assign(b,{st:'dead',hp:0,ft:SAVE.boss[k],fallen:1,kb:0});delete SAVE.boss[k]}if(!Object.keys(SAVE.boss).length)SAVE.boss=null}
{const _i=initBoss;initBoss=function(){_i();saveBosses()}}
// ===== vào game =====
function saveStart(){   // nhân vật mới
 if(!SAVE.slot)SAVE.slot=saveFree()||1;SAVE.made=Date.now();SAVE.at0=Date.now();SAVE.play=0;saveNow();
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(_){}
}
function saveLoad(i){
 const d=saveRead(i);if(!d){toast('Ô '+i+' đang trống');return}
 if(!saveClean(d)){toast(d.v>SV?'Bản lưu này thuộc phiên bản mới hơn. Hãy tải lại trang để cập nhật game.':'Bản lưu ở ô '+i+' bị hỏng.');return}
 try{localStorage.setItem(SK_(i)+'b',JSON.stringify(d))}catch(_){}
 SAVE.slot=i;SAVE.at0=Date.now();saveApply(d);svP.hidden=true;
 const root=P.root,hp=P.hp,mp=P.mp,sp=P.sp;started=1;paused=0;t0=0;dpGiveKy();syncWeapon();
 if(!root)beginMortal();
 else{P.lock=0;RT.st='done';RT.zoom=0;zoom=1;document.body.classList.remove('rootlock');if(P.ngo==null)P.ngo=rollNgo();
  if(d.sc&&d.sc!=='home'&&SC_NAME[d.sc])switchScene(d.sc);
  const ex=P.x,ey=P.y;if(d.x!=null&&d.sc===scene){P.x=d.x;P.y=d.y;if(!walkOK(P.x,P.y)){P.x=ex;P.y=ey}}   // bản đồ đổi làm chỗ đứng bị chặn: về lối vào
  if(V[d.dir])P.dir=d.dir;LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;setMed(0)}
 refreshStats();if(root){P.hp=Math.min(ST.hp,Math.max(1,hp));P.mp=Math.min(ST.mp,mp);P.sp=Math.min(spMax(),sp)}
 rootUI();renderTitles();kpButtons();charPanel.refresh();
 document.body.classList.add('playing');const m=$('menu');m.classList.add('out');setTimeout(()=>{m.style.display='none'},400);
 saveNow();taiVao(()=>toast('Mừng đạo hữu '+P.name+' trở lại!'));
}
const saveFree=()=>{for(let i=1;i<=SAVE_N;i++)if(!saveRead(i))return i;return 0};
function saveNewSlot(){const f=saveFree();if(f){SAVE.slot=f;return true}saveOpen('full');return false}
// ===== tự động lưu =====
setInterval(()=>{
 if(!started||!SAVE.slot||SAVE.off)return;
 if(ageDead){if(!SAVE.dead){SAVE.dead=1;try{const d=saveRead(SAVE.slot);if(d&&d.sid===SAVE.sid){d.gone=1;d.p.age=P.age;localStorage.setItem(SK_(SAVE.slot),JSON.stringify(d))}}catch(_){}}return}
 if(!paused){SAVE.t++;SAVE.play++}
 const s=[P.lv,P.root?1:0,scene,INV.length,EQUIP.join(),P.title,FURN.length,P.kp.eq.join(),Object.keys(P.kp.learned).length,Object.values(P.prof).map(x=>x.star).join('')].join('|');
 if(s!==SAVE.sig){const first=!SAVE.sig;SAVE.sig=s;if(!first)SAVE.t=Math.max(SAVE.t,SAVE_EVERY-2)}   // có thay đổi quan trọng: lưu trong vòng 2 giây
 if(SAVE.t>=SAVE_EVERY)saveNow();
},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
addEventListener('pagehide',()=>saveNow());
const svTag=document.createElement('div');svTag.id='svTag';svTag.textContent='💾 Đã lưu';document.body.appendChild(svTag);
let svTT=0;function saveBlink(){svTag.classList.add('on');clearTimeout(svTT);svTT=setTimeout(()=>svTag.classList.remove('on'),1100)}
// ===== mã sao lưu: TT1.<nén + base64>.<kiểm tra> (không kèm ảnh đại diện riêng cho mã ngắn) =====
const svSum=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const svB64=u=>{let s='';for(const b of u)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const svUn=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const svPipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
async function saveCode(d){d=JSON.parse(JSON.stringify(d));delete d.p.av;delete d.sid;delete d.cl;const u=new TextEncoder().encode(JSON.stringify(d));
 const z=typeof CompressionStream==='function',b=(z?'z':'p')+svB64(z?await svPipe(u,new CompressionStream('deflate')):u);return 'TT1.'+b+'.'+svSum(b)}
async function saveDecode(s){s=String(s).replace(/\s+/g,'');const m=/^TT1\.([zp])([\w-]+)\.([0-9a-z]+)$/.exec(s);if(!m||svSum(m[1]+m[2])!==m[3])throw Error('sai mã');
 let u=svUn(m[2]);if(m[1]==='z')u=await svPipe(u,new DecompressionStream('deflate'));const d=JSON.parse(new TextDecoder().decode(u));if(!saveClean(d))throw Error('sai dữ liệu');return d}
// ===== bảng ô lưu =====
const svP=document.createElement('div');svP.id='svP';svP.hidden=true;
svP.innerHTML='<div class="svbox"><div class="gfbar"><span id="svT"></span><button class="gfx" id="svX" aria-label="Đóng">✕</button></div><div class="svbody" id="svB"></div></div>';
document.body.appendChild(svP);
const svAgo=t=>{const s=(Date.now()-t)/1000;return s<60?'vừa xong':s<3600?Math.floor(s/60)+' phút trước':s<86400?Math.floor(s/3600)+' giờ trước':new Date(t).toLocaleDateString('vi-VN')};
const svPlay=s=>s<3600?Math.max(1,Math.round(s/60))+' phút':(s/3600).toFixed(1).replace('.',',')+' giờ';
let svMode='load',svDel=0;
function svEsc(s){const d=document.createElement('i');d.textContent=s;return d.innerHTML}
function saveOpen(mode){svMode=mode;svDel=0;svP.hidden=false;saveRender();eatClick()}
function saveRender(){
 $('svT').textContent=svMode==='full'?'💾 Cả 3 ô đã đầy · xóa một ô để chơi mới':'💾 Chọn nhân vật';
 $('svB').innerHTML='<div class="svrow">'+[1,2,3].map(i=>{const d=saveRead(i);
  if(!d)return '<div class="svc empty"><small>Ô '+i+'</small><b>Trống</b><button data-new="'+i+'">✨ Tạo nhân vật</button><button data-imp="'+i+'" class="al">📋 Dán mã sao lưu</button></div>';
  if(!saveClean(d))return '<div class="svc"><small>Ô '+i+'</small><b>Không đọc được</b><p>'+(d.v>SV?'Bản lưu của phiên bản mới hơn':'Dữ liệu bị hỏng')+'</p><button data-del="'+i+'" class="dl">'+(svDel===i?'Chạm lần nữa để xóa':'🗑 Xóa')+'</button></div>';
  const R=d.p.root&&ROOTS[d.p.root.tier];
  return '<div class="svc'+(d.gone?' gone':'')+'"><small>Ô '+i+' · '+svAgo(d.at)+'</small><div class="svh"><img data-nh="'+(d.p.av?'':nhKhoa(d.p.nh))+'" src="'+(d.p.av||nhAv(d.p.nh)||withVer('assets/ui/avatar-default.png'))+'" alt=""><div><b>'+svEsc(d.p.name)+'</b><span>'+realmName(d.p.lv||0)+'</span></div></div>'+
   '<p>'+(R?'<em style="color:'+R.c+'">'+R.n+'</em>':'Chưa khai mở linh căn')+'<br>'+(SC_NAME[d.sc]||'')+' · '+Math.floor(d.p.age||16)+' tuổi · chơi '+svPlay(d.play||0)+'</p>'+
   (d.gone?'<button disabled>Đã tọa hóa</button>':'<button data-load="'+i+'" class="go">▶ Chơi tiếp</button>')+
   '<div class="svs"><button data-exp="'+i+'" class="al">📋 Mã</button><button data-del="'+i+'" class="dl">'+(svDel===i?'Chắc chắn xóa?':'🗑 Xóa')+'</button></div></div>'}).join('')+'</div>'+
  '<div class="gfnote">Game tự lưu trên máy này. Xóa dữ liệu trình duyệt sẽ mất bản lưu, nên thỉnh thoảng chép Mã sao lưu cất đi.</div>'}
async function saveShowCode(d){const c=await saveCode(d);
 svP.hidden=false;$('svT').textContent='📋 Mã sao lưu · '+d.p.name;
 $('svB').innerHTML='<textarea id="svTx" readonly rows="6"></textarea><div class="svs"><button id="svCp" class="go">Chép mã</button><button id="svBk" class="al">Quay lại</button></div><div class="gfnote">Dán mã này vào Zalo, ghi chú hoặc email để cất. Sang máy khác: mở game › Khôi phục từ mã sao lưu (hoặc Tiếp tục) › ô trống › Dán mã sao lưu. Mã không kèm ảnh đại diện riêng.</div>';
 $('svTx').value=c;$('svBk').onclick=()=>{if(started)svP.hidden=true;else saveOpen('load')};
 $('svCp').onclick=async()=>{const t=$('svTx');try{await navigator.clipboard.writeText(c)}catch(_){t.focus();t.select();t.setSelectionRange(0,c.length);if(!document.execCommand('copy')){toast('Không tự chép được. Giữ vào ô mã rồi chọn Sao chép.');return}}toast('Đã chép mã ('+c.length+' ký tự)')}}
function saveShowImport(i){$('svT').textContent='📋 Dán mã sao lưu vào ô '+i;
 $('svB').innerHTML='<textarea id="svTx" rows="6" placeholder="Dán mã bắt đầu bằng TT1. vào đây" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><div class="svs"><button id="svOk" class="go">Khôi phục</button><button id="svBk" class="al">Quay lại</button></div>';
 const t=$('svTx');for(const ev of ['keydown','keyup'])t.addEventListener(ev,e=>e.stopPropagation());
 $('svBk').onclick=()=>saveOpen(svMode);
 $('svOk').onclick=async()=>{let d;try{d=await saveDecode(t.value)}catch(_){toast('Mã không đúng hoặc bị thiếu. Hãy chép lại toàn bộ mã.');return}
  if(saveRead(i)){toast('Ô này vừa có người dùng, chọn ô khác');saveOpen('load');return}
  d.sid='';d.nk=Date.now();try{localStorage.setItem(SK_(i),JSON.stringify(d))}catch(_){toast('Không ghi được vào bộ nhớ trình duyệt');return}
  toast('Đã khôi phục '+d.p.name+' vào ô '+i);saveMenu();saveOpen('load')}}
svP.addEventListener('click',e=>{if(e.target===svP||e.target.closest('#svX')){svP.hidden=true;return}
 const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.load){if(!GAME_READY){b.textContent='Đang tải…';b.disabled=true;const t=setInterval(()=>{if(GAME_READY){clearInterval(t);if(!svP.hidden&&!started)saveLoad(+D.load)}},200);return}saveLoad(+D.load)}
 else if(D.new){SAVE.slot=+D.new;svP.hidden=true;uiNewName()}
 else if(D.imp)saveShowImport(+D.imp);
 else if(D.exp)saveShowCode(saveRead(+D.exp));
 else if(D.del){const i=+D.del;if(svDel!==i){svDel=i;saveRender();return}svDel=0;if(typeof clXoa==='function')clXoa(i,saveRead(i));try{localStorage.removeItem(SK_(i));localStorage.removeItem(SK_(i)+'b')}catch(_){}if(svMode==='full')svMode='load';saveRender();saveMenu();toast('Đã xóa ô '+i)}});
// ===== menu chính và bảng Cài Đặt =====
function saveMenu(){const L=[1,2,3].map(saveRead).filter(Boolean).sort((a,b)=>b.at-a.at),c=$('contBtn'),n=$('newBtn');
 c.hidden=false;c.classList.toggle('pri',!!L.length);n.classList.toggle('pri',!L.length);c.innerHTML=L.length?'Tiếp tục <small>'+svEsc(L[0].p.name)+'</small>':'Khôi phục từ mã sao lưu';
 c.style.order=L.length?'':'1';for(const e of $('mainv').querySelectorAll('.nr,[data-act=quit]'))e.style.order=L.length?'':'2'}   // chưa có bản lưu: nút này dùng để dán mã từ máy khác
saveMenu();
function saveGfx(){$('gfSave').innerHTML=started&&SAVE.slot?'<div class="gfsec">Lưu game · Ô '+SAVE.slot+'</div><div class="gfrow svg"><button data-sv="now"><b>💾 Lưu ngay</b><small>Game cũng tự lưu mỗi 15 giây</small></button><button data-sv="code"><b>📋 Mã sao lưu</b><small>Để chuyển sang máy khác</small></button><button data-sv="menu"><b>🚪 Về menu</b><small>Lưu rồi đổi nhân vật</small></button></div>':''}
{const _o=openGfx;openGfx=function(){saveGfx();_o()}}
$('gfSave').addEventListener('click',e=>{const b=e.target.closest('[data-sv]');if(!b)return;const a=b.dataset.sv;
 if(a==='now')saveNow(1);else if(a==='code')saveShowCode(saveData());
 else if(saveNow(1)||SAVE.off||b._w){SAVE.off=1;location.reload()}else{b._w=1;b.querySelector('small').textContent='Chưa lưu được! Chạm lần nữa để thoát'}});
