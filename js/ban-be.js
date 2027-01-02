// KẾT BẠN (Đạo Hữu): mã số 6 chữ số cho mỗi tài khoản, tên nhân vật không trùng, tìm theo mã số hoặc tên, lời mời vào Hộp Thư, đồng ý thì hai bên thành đạo hữu, nhắn riêng được.
// Máy chủ: id/{6 số} = uid · hs/{uid} {id, c ô đang chơi, t/{ô} {k khoá tên,ten,lv,tuoi,nh,at}} · ten/{khoá} {u,o ô,ten,kd không dấu,at} · lm/{người nhận}/{người gửi} {at} · bb/{uid}/{bạn} {at}
//          nt/{uidA_uidB}/{uid}_{0..19} {u,d người nhận,t,at} tin riêng · tb/{người nhận}/{người gửi} giờ tin riêng mới nhất.
// Một tên được giữ khi hs/{u}/t/{o}/k còn trỏ đúng nó; đổi tên hay xoá nhân vật là tên tự nhả cho người khác.
const BBE={uid:'',id:'',t:{},L:new Map(),M:new Map(),hs:new Map(),tb:{},doc:{},off:[],luc:0,loi:'',tab:'ds',kq:null,hoi:'',tn:'',tin:[],tOff:null,o:{},gui:{},nhan:'',sig:'',cho:0,xoa:'',ban:0},BBE_MAX=50;
// ===== tên =====
const bbeSach=s=>String(s||'').normalize('NFC').replace(/\s+/g,' ').trim(),bbeKhoa=s=>bbeSach(s).toLowerCase(),bbeKd=s=>bbeKhoa(s).normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/ /g,'');
// lọc từ thô tục: có dấu thì so cả tiếng hoặc cụm chắc chắn bậy (viết dính vẫn bắt), không dấu thì chỉ bắt tiếng đứng riêng, để không oan tên thường như Long, Các, Lồng
const BBE_TIENG=new Set('địt đụ lồn cặc buồi đéo đĩ điếm cứt ỉa dâm hiếp nứng vú đm đkm đcm dcm dkm dmm đmm vcl vkl vcc clgt cmm cmn cmnr cax cak loz lozz lìn cẹc dit lon cac buoi cut nung sex dick cock cunt rape shit anal porn slut whore tits boob nigga nigger fuck'.split(' ')),
 BBE_DINH=/địt(?!h)|đụm[áaẹ]|đụ(?=m[áẹ]|cha|bà)|lồn(?!g)|cặc|đầubuồi|conđĩ|đĩđiếm|gáiđiếm|cứt|đéo|hiếpdâm|dâmđãng|thủdâm|ấudâm|loạnluân|kíchdục|làmtình|óc(chó|lợn|cặc)|chóchết|conchó|mẹmày|m[áa]mày|bốmày|chamày|tổsư(mày|nhà)|(^|[^a-zà-ỹ])đm|ditme|ditcon|ditbo|dume(may)|dumamay|conmemay|memay|fuck|bitch|pussy|penis|vagina|nigg|asshole|motherf|hitler/u,
 BBE_RIENG=new Set('admin,quantri,quantrivien,hethong,gamemaster,gm,truonghaclaonhan,truonghac,laothuthu,danlao,duoclao,thoren,thuongnhan,maclanmang'.split(','));
function bbeTuc(s){const k=bbeKhoa(s),d=k.replace(/[01345]/g,c=>({0:'o',1:'i',3:'e',4:'a',5:'s'})[c]);for(const v of [k,d]){if(v.split(' ').some(w=>BBE_TIENG.has(w))||BBE_DINH.test(v.replace(/ /g,''))||v.replace(/ /g,'').length<5&&BBE_TIENG.has(v.replace(/ /g,'')))return 'Tên có từ thô tục, chọn tên khác'}return BBE_RIENG.has(bbeKd(s))?'Tên này dành riêng cho game, chọn tên khác':''}
function bbeLoiTen(s){const n=bbeSach(s);return n.length<2?'Tên cần có ít nhất 2 ký tự':n.length>16?'Tên dài nhất 16 ký tự':!/^[\p{L}\p{M}\p{N} ]+$/u.test(n)?'Tên chỉ gồm chữ, số và khoảng trắng':bbeTuc(n)}
const bbeTrungMay=(n,i)=>[1,2,3].some(j=>{if(j===i)return 0;const d=saveRead(j);return d&&d.p&&bbeKhoa(d.p.name)===bbeKhoa(n)});
const bbeCo=()=>clCo()&&BBE.uid===MANG.uid,bbeLay=p=>clHan(MANG.T.lay(p),9000),bbeDat=(p,v)=>clHan(MANG.T.dat(p,v),9000);
const bbeTam=(ten,q)=>({k:bbeKhoa(ten),ten:bbeSach(ten),lv:q.lv|0,tuoi:Math.floor(q.tuoi||16),nh:nhKhoa(q.nh)||'',at:MANG.T.gio()});
// giữ tên cho ô i: 'ok' · 'trung' · 'mang' chưa nối được · 'luat' máy chủ chưa có luật
async function bbeGiu(i,ten,q){if(!clCo())return 'mang';const u=MANG.uid,k=bbeKhoa(ten);let daGhi=0;try{
 const r=await bbeLay('ten/'+k),cu=BBE.t[i]&&BBE.t[i].k;
 if(r){if(r.u!==u){if(await bbeLay('hs/'+r.u+'/t/'+r.o+'/k')===k)return 'trung'}else if(+r.o!==i&&bbeTrungMay(ten,i))return 'trung'}
 if(u!==MANG.uid)return 'mang';await bbeDat('hs/'+u+'/t/'+i,bbeTam(ten,q));daGhi=1;
 if(!r||r.u!==u||+r.o!==i||r.ten!==bbeSach(ten))await bbeDat('ten/'+k,{u,o:String(i),ten:bbeSach(ten),kd:bbeKd(ten),at:MANG.T.gio()});
 BBE.t[i]={k};if(cu&&cu!==k)MANG.T.xoa('ten/'+cu).catch(()=>{});return 'ok'}
 catch(e){if(!clLuat(e))return 'mang';if(!daGhi)return 'luat';MANG.T.xoa('hs/'+u+'/t/'+i).catch(()=>{});delete BBE.t[i];return 'trung'}}   // có người giành trước trong tích tắc
// ===== vào tài khoản: nhận mã số, nghe lời mời, bạn, tin riêng =====
function bbeRa(){for(const f of BBE.off)try{f()}catch(_){}if(BBE.tOff)BBE.tOff();Object.assign(BBE,{uid:'',id:'',t:{},off:[],tOff:null,tn:'',tin:[],kq:null,nhan:'',sig:'',loi:'',tb:{},gui:{},o:{}});BBE.L.clear();BBE.M.clear();BBE.hs.clear();bbeMoi()}
async function bbeVao(){const u=MANG.uid,T=MANG.T;if(!u||!MANG.g||!T.gop||BBE.uid===u)return;bbeRa();BBE.uid=u;BBE.luc=Date.now();try{BBE.doc=JSON.parse(localStorage.getItem('tt-bb-doc-'+u)||'{}')||{}}catch(_){BBE.doc={}}
 try{let h=await bbeLay('hs/'+u)||{};if(BBE.uid!==u)return;BBE.t=Object.assign({},h.t);BBE.luc=dhGio();
  for(let n=0;!h.id&&n<12;n++){const m=String(1e5+Math.floor(Math.random()*9e5)),c=await bbeLay('id/'+m);if(c&&c!==u)continue;try{if(!c)await bbeDat('id/'+m,u);await bbeDat('hs/'+u+'/id',m);h.id=m}catch(e){if(!clLuat(e))throw e;if(!n&&!await bbeThuLuat())throw e;h=await bbeLay('hs/'+u)||{}}}   // mã vừa có người lấy thì bốc mã khác
  if(BBE.uid!==u)return;BBE.id=h.id||'';BBE.loi='';bbeMoi();
  const hong=e=>{BBE.loi=mangLoi(e);bbeMoi()},S=(p,ev,f)=>BBE.off.push(T.nghe(p+'/'+u,ev,f,hong));
  S('bb','child_added',(k,v)=>{BBE.L.set(k,v||{});const moi=v&&v.at>BBE.luc-3e3;bbeHs(k).then(h=>{if(moi&&started&&bbeP.hidden)toast('Đã kết đạo hữu với '+bbeNv(h).ten);bbeMoi()})});S('bb','child_removed',k=>{BBE.L.delete(k);if(BBE.tn===k)bbeMoTin('');bbeMoi()});
  S('lm','child_added',(k,v)=>{BBE.M.set(k,v||{});bbeHs(k).then(h=>{if(BBE.M.has(k)&&v&&v.at>BBE.luc-3e3&&started){if(bbeP.hidden)toast(bbeNv(h).ten+' gửi lời mời kết bạn, xem trong Hộp Thư');SFX.play('perfect')}bbeMoi()})});S('lm','child_removed',k=>{BBE.M.delete(k);bbeMoi()});
  for(const ev of ['child_added','child_changed'])S('tb',ev,(k,v)=>{BBE.tb[k]=+v||0;bbeMoi();if(v>BBE.luc-3e3&&BBE.tn!==k)bbeXemTruoc(k)})}
 catch(e){BBE.loi=clLuat(e)?'luat':mangLoi(e);BBE.uid='';BBE.hen=performance.now()+(clLuat(e)?6e5:2e4);bbeMoi()}}
const bbeThuLuat=()=>bbeDat('hs/'+MANG.uid+'/c','1').then(()=>1,()=>0);
MANG.khi.push(v=>{if(v)bbeVao();else bbeRa()});if(MANG.uid)setTimeout(bbeVao,0);
// hồ sơ người khác: nhớ một phút
async function bbeHs(u,ep){const c=BBE.hs.get(u);if(c&&!ep&&performance.now()-c.t0<6e4)return c;try{const h=await bbeLay('hs/'+u)||{};h.t0=performance.now();BBE.hs.set(u,h);return h}catch(_){return c||{}}}
// nhân vật tiêu biểu: ô đang chơi, không có thì ô mới nhất
function bbeNv(h,o){const t=h&&h.t||{},L=[1,2,3].map(i=>t[i]).filter(q=>q&&typeof q.ten==='string'),q=t[o||h&&h.c]||L.sort((a,b)=>(b.at||0)-(a.at||0))[0]||{};return {ten:bbeSach(q.ten).slice(0,16)||'Đạo hữu',lv:Math.max(0,Math.min(16,q.lv|0)),tuoi:Math.max(0,Math.min(9999,q.tuoi|0))||16,nh:nhKhoa(q.nh)||'',co:!!q.ten}}
const bbeChua=()=>{let n=0;for(const k in BBE.tb)if(BBE.L.has(k)&&BBE.tb[k]>(BBE.doc[k]||0)&&BBE.tn!==k)n++;return n},bbeBao=()=>BBE.M.size+bbeChua();
// ===== lời mời =====
async function bbeMoiKB(u){if(!bbeCo())return toast('Cần đăng nhập Google để kết bạn');if(u===MANG.uid||BBE.L.has(u))return;if(BBE.M.has(u))return bbeNhan(u);if(BBE.L.size>=BBE_MAX)return toast('Đã đủ '+BBE_MAX+' đạo hữu');
 try{await bbeDat('lm/'+u+'/'+MANG.uid,{at:MANG.T.gio()});BBE.gui[u]=1;if(bbeP.hidden)toast('Đã gửi lời mời kết bạn');SFX.play('perfect')}catch(e){if(clLuat(e)&&await bbeLay('lm/'+u+'/'+MANG.uid).catch(()=>0)){BBE.gui[u]=1;toast('Đã gửi lời mời từ trước, chờ người kia trả lời')}else toast(clLuat(e)?'Máy chủ từ chối lời mời này':mangLoi(e))}bbeMoi()}
async function bbeNhan(u){if(!bbeCo())return;if(BBE.L.size>=BBE_MAX)return toast('Đã đủ '+BBE_MAX+' đạo hữu');const me=MANG.uid,at=MANG.T.gio();try{await clHan(MANG.T.gop({['bb/'+me+'/'+u]:{at},['bb/'+u+'/'+me]:{at},['lm/'+me+'/'+u]:null}),9000);SFX.play('perfect')}catch(e){toast(mangLoi(e))}}
const bbeTuChoi=u=>clHan(MANG.T.xoa('lm/'+MANG.uid+'/'+u),9000).catch(e=>toast(mangLoi(e)));
async function bbeXoa(u){const me=MANG.uid;try{await clHan(MANG.T.gop({['bb/'+me+'/'+u]:null,['bb/'+u+'/'+me]:null}),9000);toast('Đã xoá khỏi danh sách đạo hữu')}catch(e){toast(mangLoi(e))}}
// ===== tìm =====
async function bbeTim(s){s=bbeSach(s);BBE.hoi=s;BBE.kq=null;if(!s){bbeMoi();return}BBE.ban=1;bbeMoi();const R=[],co=new Set(),them=async(u,o)=>{if(typeof u!=='string'||co.has(u+o))return;co.add(u+o);const h=await bbeHs(u,1);if(h.id)R.push([u,h,o])};
 try{if(/^\d{6}$/.test(s)){const u=await bbeLay('id/'+s);if(u)await them(u,'')}
  const kd=bbeKd(s);if(kd){const D=await clHan(MANG.T.tim('ten','kd',kd,12),9000)||{};const k0=bbeKhoa(s);for(const [k,r] of Object.entries(D).sort((a,b)=>(b[0]===k0)-(a[0]===k0)||a[0].length-b[0].length)){if(!r)continue;const h=await bbeHs(r.u,1);if(h.t&&h.t[r.o]&&h.t[r.o].k===k)await them(r.u,r.o)}}
  await Promise.all(R.map(async([u])=>{if(u!==MANG.uid&&!BBE.gui[u]&&!BBE.L.has(u)&&await bbeLay('lm/'+u+'/'+MANG.uid).catch(()=>0))BBE.gui[u]=1}));
  BBE.kq=BBE.hoi===s?R:null}catch(e){BBE.kq=[];toast(clLuat(e)?'Máy chủ chưa có luật kết bạn, cần dán luật mới':mangLoi(e))}BBE.ban=0;bbeMoi()}
// ===== tin riêng: hiện trong thẻ Bạn Bè của khung chat =====
const bbeCap=u=>'nt/'+[MANG.uid,u].sort().join('_');
function bbeDocXong(u){BBE.doc[u]=Math.max(BBE.tb[u]||0,BBE.doc[u]||0);try{localStorage.setItem('tt-bb-doc-'+MANG.uid,JSON.stringify(BBE.doc))}catch(_){}}
function bbeMoTin(u){if(BBE.tOff){BBE.tOff();BBE.tOff=null}BBE.tn=u;BBE.tin=[];if(u){bbeDocXong(u);bbeHs(u);BBE.tOff=MANG.T.ngheCuoi(bbeCap(u),40,(k,v)=>{if(BBE.tn!==u||!v||typeof v.t!=='string'||typeof v.at!=='number')return;const t=chtSach(v.t),c=BBE.tin.find(q=>q.k===k&&q.t===t&&Math.abs(q.at-v.at)<2e4);if(!t)return;if(c)c.at=v.at;else{const n=v.u===MANG.uid?{ten:P.name,lv:P.lv,nh:nhKhoa(P.nh)||''}:bbeNv(BBE.hs.get(u));BBE.tin.push({k,u:String(v.u),ten:n.ten,lv:n.lv,nh:n.nh,t,at:v.at,s:''})}BBE.tin.sort((a,b)=>a.at-b.at);bbeDocXong(u);chtVe()},()=>{})}chtVe()}
async function bbeGui(t){t=chtSach(t);const u=BBE.tn;if(!t||!u)return '';if(!bbeCo())return 'Cần đăng nhập Google để nhắn tin';const now=Date.now();if(now-CHT.gui<900)return 'Nói chậm lại một chút';CHT.gui=now;const O=BBE.o[u]=BBE.o[u]||Array(20).fill(0);
 for(let n=0;n<20;n++){const i=O.indexOf(Math.min(...O));if(O[i]&&now-O[i]<30500)return 'Bạn nhắn nhanh quá, chờ vài giây nhé';O[i]=now;try{await bbeDat(bbeCap(u)+'/'+MANG.uid+'_'+i,{u:MANG.uid,d:u,t,at:MANG.T.gio()});MANG.T.dat('tb/'+u+'/'+MANG.uid,MANG.T.gio()).catch(()=>{});return ''}catch(e){if(!clLuat(e))return 'Mạng chậm, tin chưa gửi được';if(!BBE.L.has(u))return 'Hai người không còn là đạo hữu'}}return 'Máy chủ từ chối tin này'}
async function bbeXemTruoc(u){if(!started||!BBE.L.has(u))return;try{const D=await bbeLay(bbeCap(u)),q=Object.values(D||{}).filter(v=>v&&v.u===u&&typeof v.t==='string').sort((a,b)=>b.at-a.at)[0];if(q)chtChay('bb',{ten:bbeNv(await bbeHs(u)).ten,t:chtSach(q.t)})}catch(_){}}
function bbeDsChat(){const L=[...BBE.L.keys()];if(!L.length)return '<p>Chưa có đạo hữu nào.</p><div class="bbm"><button data-bbe="tim">Tìm đạo hữu</button></div>';return bbeXep(L).map(u=>{const n=bbeNv(BBE.hs.get(u)),c=BBE.tb[u]>(BBE.doc[u]||0);return '<button class="bbn" data-tn="'+svEsc(u)+'"><img data-nh="'+n.nh+'" src="'+(nhAv(n.nh)||withVer('assets/ui/avatar-default.png'))+'" alt=""><span><b>'+svEsc(n.ten)+'</b><small>'+(bbeOn(u)?'<u>Đang chơi</u>':'Ngoại tuyến')+' · '+realmName(n.lv)+'</small></span>'+(c?'<em>Tin mới</em>':'')+'</button>'}).join('')+'<div class="bbm"><button data-bbe="tim">Tìm đạo hữu</button></div>'}
// ===== bảng Đạo Hữu =====
const bbeOn=u=>SVT.ONL.has(u),bbeXep=L=>L.sort((a,b)=>(BBE.tb[b]>(BBE.doc[b]||0))-(BBE.tb[a]>(BBE.doc[a]||0))||bbeOn(b)-bbeOn(a)||bbeNv(BBE.hs.get(b)).lv-bbeNv(BBE.hs.get(a)).lv);
const bbeP=document.createElement('div');bbeP.id='bbeP';bbeP.hidden=true;document.body.appendChild(bbeP);
bbeP.innerHTML='<div class="k"><div class="d"><h2>Đạo Hữu</h2><button class="id" data-id></button><button class="x" aria-label="Đóng">✕</button></div><div class="g"><div class="t"><button data-k="ds">Đạo Hữu</button><button data-k="tim">Tìm Đạo Hữu</button><button data-k="thu">Hộp Thư<em hidden></em></button></div><div class="n"><form hidden><input id="bbeI" maxlength="16" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Mã số 6 chữ số hoặc tên" aria-label="Tìm theo mã số hoặc tên"><button>Tìm</button></form><div class="l"></div></div></div></div>';
const bbeQ=s=>bbeP.querySelector(s);
function bbeMo(tab){if(!started||P.lock)return;if(typeof charPanel!=='undefined'&&!$('cp').hidden)return;if(!chtP.hidden)chtMo(0);for(const h in held)held[h]=0;BBE.tab=tab||(BBE.M.size?'thu':'ds');BBE.xoa='';bbeP.hidden=false;bbeMoi();if(bbeCo())Promise.all([...BBE.L.keys(),...BBE.M.keys()].map(u=>bbeHs(u))).then(bbeMoi);else if(clCo()&&!BBE.uid)bbeVao()}
function bbeDong(){if(bbeP.hidden)return;bbeP.hidden=true;$('bbeI').blur();eatClick()}
const bbeThe=(u,h,o,phai,duoi)=>{const n=bbeNv(h,o);return '<div class="c"><div class="a"><img data-nh="'+n.nh+'" src="'+(nhAv(n.nh)||withVer('assets/ui/avatar-default.png'))+'" alt=""><i>'+n.tuoi+'</i></div><div class="s"><b>'+svEsc(n.ten)+'</b><span>'+realmName(n.lv)+'</span>'+(duoi?'<small>'+duoi+'</small>':'')+'</div>'+phai+'</div>'};
function bbeMoi(){const B=bbeBao();setHid(bbeB.lastChild,!B);if(B)setTxt(bbeB.lastChild,B+'');setCls(kgB,'bb',B>0);chtVe();const q=$('cpId');if(q){const s=BBE.id?'ID '+BBE.id:'';if(q.textContent!==s)q.textContent=s}if(bbeP.hidden)return;const K=BBE.tab,l=bbeQ('.l');let h='';
 for(const b of bbeP.querySelectorAll('[data-k]'))b.classList.toggle('on',b.dataset.k===K);{const e=bbeQ('.t em');e.hidden=!BBE.M.size;e.textContent=BBE.M.size}const i=bbeQ('.id');i.hidden=!BBE.id;i.textContent='ID của bạn: '+BBE.id+' · Chép';
 const loi=!clCo()?'Đăng nhập Google để có mã số và kết bạn.<br>Vào Cài Đặt, Về menu, Đăng nhập.':BBE.loi?(BBE.loi==='luat'?'Máy chủ chưa có luật kết bạn. Dán luật mới rồi vào lại game.':BBE.loi):!BBE.id?'Đang đọc danh sách…':'';bbeQ('form').hidden=K!=='tim'||!!loi;
 if(loi)h='<p>'+loi+'</p>';
 else if(K==='ds'){const L=bbeXep([...BBE.L.keys()]);h=L.length?'<h3>'+L.length+' / '+BBE_MAX+' đạo hữu</h3>'+L.map(u=>{const c=BBE.tb[u]>(BBE.doc[u]||0),hs=BBE.hs.get(u);return bbeThe(u,hs,'','<button data-tn="'+svEsc(u)+'" class="'+(c?'co':'')+'">Nhắn tin</button><button data-xoa="'+svEsc(u)+'" class="do">'+(BBE.xoa===u?'Chắc chắn?':'Xoá')+'</button>',(bbeOn(u)?'<u>Đang chơi</u>':'Ngoại tuyến')+(hs&&hs.id?' · ID '+svEsc(String(hs.id)):''))}).join(''):'<p>Chưa có đạo hữu nào.<br>Vào Tìm Đạo Hữu, gõ mã số hoặc tên của người kia.</p>'}
 else if(K==='thu')h=BBE.M.size?'<h3>Lời mời kết bạn</h3>'+[...BBE.M].sort((a,b)=>(b[1].at||0)-(a[1].at||0)).map(([u,v])=>bbeThe(u,BBE.hs.get(u),'','<button data-nhan="'+svEsc(u)+'" class="go">Đồng ý</button><button data-tu="'+svEsc(u)+'" class="do">Từ chối</button>','Gửi '+svAgo(v.at-DHO.lech))).join(''):'<p>Hộp thư trống.</p>';
 else h=BBE.ban?'<p>Đang tìm…</p>':!BBE.kq?'<p>Gõ tên không cần dấu, không cần cách cũng tìm được.</p>':BBE.kq.length?BBE.kq.map(([u,hs,o])=>bbeThe(u,hs,o,u===MANG.uid?'<span class="r">Là bạn</span>':BBE.L.has(u)?'<span class="r">Đạo hữu</span>':BBE.M.has(u)?'<button data-nhan="'+svEsc(u)+'" class="go">Đồng ý</button>':BBE.gui[u]?'<span class="r">Đã gửi</span>':'<button data-moi="'+svEsc(u)+'" class="cong" aria-label="Gửi lời mời kết bạn">+</button>','ID '+svEsc(String(hs.id)))).join(''):'<p>Không thấy ai tên hoặc mã số “'+svEsc(BBE.hoi)+'”.</p>';
 if(l._h!==h){l._h=h;l.innerHTML=h}}
const bbeChep=()=>{const s=BBE.id;if(!s)return;const ok=()=>toast('Đã chép mã số '+s);navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(s).then(ok,()=>toast('Mã số của bạn: '+s)):toast('Mã số của bạn: '+s)};
bbeP.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target===bbeP){e.preventDefault();bbeDong()}});for(const k of ['keydown','keyup'])bbeP.addEventListener(k,e=>{e.stopPropagation();if(e.key==='Escape')bbeDong()});
bbeP.addEventListener('submit',e=>{e.preventDefault();const i=$('bbeI');i.blur();if(!BBE.ban)bbeTim(i.value)});
bbeP.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.type==='submit'&&b.closest('form'))return;const D=b.dataset;if(b.className==='x')return bbeDong();if('id' in D)return bbeChep();if(D.k){BBE.tab=D.k;BBE.xoa='';SFX.play('step');bbeQ('.l').scrollTop=0;return bbeMoi()}
 if(D.tn){bbeDong();CHT.tab='bb';chtMo(1);bbeMoTin(D.tn);return}
 if(D.xoa){if(BBE.xoa!==D.xoa){BBE.xoa=D.xoa;return bbeMoi()}BBE.xoa='';b.disabled=true;return bbeXoa(D.xoa)}
 b.disabled=true;if(D.moi)await bbeMoiKB(D.moi);else if(D.nhan)await bbeNhan(D.nhan);else if(D.tu)await bbeTuChoi(D.tu);b.disabled=false});
// nút trong khung nút, cạnh Luyện Thể
const bbeB=document.createElement('button');bbeB.id='bbeBtn';bbeB.innerHTML='Đạo Hữu<em hidden></em>';kgR.firstChild.appendChild(bbeB);tapBtn(bbeB,()=>bbeMo());
{const e=document.createElement('button');e.id='cpId';e.addEventListener('click',bbeChep);$('cpRealm').after(e)}
// ===== đổi tên: chỉ hiện khi tên đang trùng hoặc không hợp lệ =====
const bbeT=document.createElement('div');bbeT.id='bbeT';bbeT.hidden=true;document.body.appendChild(bbeT);for(const k of ['keydown','keyup','pointerdown'])bbeT.addEventListener(k,e=>e.stopPropagation());
function bbeDoiTen(ly){if(!bbeT.hidden)return;const cu=paused;paused=1;for(const h in held)held[h]=0;bbeT.innerHTML='<form><h2>Đổi tên nhân vật</h2><p>'+ly+' Chọn tên khác, không mất gì cả.</p><input maxlength="16" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-label="Tên mới"><div class="e" role="alert"></div><button>Dùng tên này</button></form>';bbeT.hidden=false;const i=bbeT.querySelector('input'),e=bbeT.querySelector('.e'),b=bbeT.querySelector('button');i.value=P.name;
 const xong=()=>{bbeT.hidden=true;paused=cu;eatClick()};
 bbeT.firstChild.onsubmit=async v=>{v.preventDefault();const n=bbeSach(i.value),l=bbeLoiTen(n)||(bbeTrungMay(n,SAVE.slot)?'Nhân vật khác của bạn đang dùng tên này':'');if(l){e.textContent=l;return}b.disabled=true;e.textContent='Đang xem tên còn trống không…';const r=await bbeGiu(SAVE.slot,n,{lv:P.lv,tuoi:P.age,nh:P.nh});b.disabled=false;
  if(r==='trung'){e.textContent='Tên này đã có người dùng';return}if(r!=='ok'){toast('Chưa nối được máy chủ, lát nữa sẽ hỏi lại');BBE.cho=performance.now()+6e4;xong();return}
  P.name=n;BBE.nhan=SAVE.slot+'|'+bbeKhoa(n);BBE.sig='';BIA.sig='';BIA.gui=0;saveNow();clDay();charPanel.refresh();xong();toast('Từ nay đạo hữu tên là '+n)}}
// ===== đang chơi: giữ tên, cập nhật hồ sơ =====
let bbeCd=0;async function bbeNhip(){if(!clCo())return;if(!BBE.uid){if(performance.now()>(BBE.hen||0)){BBE.hen=performance.now()+3e4;bbeVao()}return}
 if(!BBE.id||!started||SG||DU||ageDead||CL.nghi||CL.u!==MANG.uid||!SAVE.slot||BBE.dang||performance.now()<BBE.cho||!bbeT.hidden)return;
 const o=SAVE.slot,ma=o+'|'+bbeKhoa(P.name),yen=!P.lock&&!FD.to&&!TMH.on&&P.ko<=0&&$('cp').hidden;BBE.dang=1;try{
  const loi=bbeLoiTen(P.name);if(loi){if(yen)bbeDoiTen('Tên hiện tại không dùng được: '+loi.toLowerCase()+'.');return}
  if(BBE.nhan!==ma){const r=await bbeGiu(o,P.name,{lv:P.lv,tuoi:P.age,nh:P.nh});if(r==='ok')BBE.nhan=ma;else if(r==='trung'){if(yen)bbeDoiTen('Tên “'+svEsc(P.name)+'” đã có người dùng.')}else BBE.cho=performance.now()+(r==='luat'?6e5:3e4);if(r!=='ok')return}
  const q={lv:P.lv,tuoi:P.age,nh:P.nh},s=[o,ma,P.lv,Math.floor(P.age),nhKhoa(P.nh)].join();if(s!==BBE.sig&&performance.now()-(BBE.tg||-1e9)>2e4){BBE.tg=performance.now();await bbeDat('hs/'+MANG.uid+'/t/'+o,bbeTam(P.name,q));if(BBE.c!==o+MANG.uid){await bbeDat('hs/'+MANG.uid+'/c',String(o));BBE.c=o+MANG.uid}BBE.sig=s}}
 catch(e){BBE.cho=performance.now()+3e4}finally{BBE.dang=0}}
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if((bbeCd-=dt||.016)>0)return;bbeCd=1.5;bbeNhip();if(!bbeP.hidden&&P.lock)bbeDong()}}setInterval(()=>{if(!bbeP.hidden)bbeMoi()},5000);
// xoá nhân vật: nhả tên
{const _=clXoa;clXoa=function(i,d){_(i,d);if(!clCo()||!BBE.uid||!d||!d.p)return;const k=BBE.t[i]&&BBE.t[i].k;if(!k)return;delete BBE.t[i];MANG.T.xoa('ten/'+k).catch(()=>{});MANG.T.xoa('hs/'+MANG.uid+'/t/'+i).catch(()=>{})}}
