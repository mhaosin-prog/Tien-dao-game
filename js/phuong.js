// TÁN TU PHƯỜNG: chợ riêng của người chơi, cảnh thứ ba dùng chung bộ máy của Thanh Vân Trấn (scene vẫn là 'town', TTP.on = số khu 1..4). Màn hình ở phuong-ui.js.
// Máy chủ: sap/{khu-ô} {u,nv,ten,sap tên sạp,k kiểu,nh ngoại hình,at} giữ 3 ngày · cho/{mã} {u,nv,ten,m gói đồ,g giá,v giá trị,at, mua:{u,nv,ten,at,nhan}}. Luật bảo đảm một món chỉ bán được một lần và chủ không rút được món khách đã mua mà chưa nhận.
// Ở nhân vật: P.ttp={ban:{mã:{m,g,v,t,ok,tra}} đồ đang bày, mua:{mã:{g,t}} linh thạch đang giữ chờ máy chủ, o:'1-07' ô của mình}.
const TTP={mo:1,on:0,img:null,A:null,W:null,ia:0,oa:null,S:{},C:{},off:[],noi:0,ve:{},tt:0,t:0,luat:0},TTP_KHU=4,TTP_MAX=8,TTP_HAN=2592e5,TTP_PHI=.05;
const TTP_KIEU=['','Vải thô','Lụa đỏ','Trúc xanh','Gỗ quý','Ngọc'],ttpIs=s=>/^phuong[1-4]$/.test(s),ttpO=()=>TTP.on&&scene==='town',ttpCanh=()=>ttpO()?'phuong'+TTP.on:'';
for(let i=1;i<=TTP_KHU;i++){SC_NAME['phuong'+i]='Tán Tu Phường'+(i>1?' · Khu '+i:'');SO_CANH.push('phuong'+i)}
const ttpKho=()=>{let o=P.ttp;if(!o||typeof o!=='object')o=P.ttp={};for(const k of ['ban','mua'])if(!o[k]||typeof o[k]!=='object')o[k]={};if(typeof o.o!=='string')o.o='';return o};
P.ttp={};SAVE_P.push('ttp');{const _=saveApply;saveApply=function(d){P.ttp={};_(d)}}
const ttpSong=(s,t=dhGio())=>!!s&&typeof s.at==='number'&&t<s.at+TTP_HAN,ttpCua=s=>!!s&&s.u===MANG.uid&&s.nv===dhNv(),ttpMa=(k,i)=>k+'-'+String(i+1).padStart(2,'0');
const ttpSapToi=()=>{for(const o in TTP.S)if(ttpCua(TTP.S[o])&&ttpSong(TTP.S[o]))return o;return ''},ttpHang=s=>Object.keys(TTP.C).filter(i=>{const q=TTP.C[i];return q.u===s.u&&q.nv===s.nv&&!q.mua}).sort((a,b)=>TTP.C[a].at-TTP.C[b].at).slice(0,TTP_MAX);
const ttpGiaR=v=>({min:Math.max(1,Math.ceil(v*.2)),max:Math.max(50,Math.ceil(v*5)),goi:Math.max(5,Math.round(v))});
// ===== nghe sạp và hàng: chỉ khi đang ở chợ =====
function ttpNghe(on){if(!on||!dhCo()){for(const f of TTP.off)f();TTP.off=[];TTP.noi=0;TTP.S={};TTP.C={};ttpDoi();return}if(TTP.noi)return;TTP.noi=1;const T=MANG.T,hong=e=>{if(clLuat(e))TTP.luat=1;console.warn('Chưa đọc được chợ',e)};
 const dat=(K,k,v)=>{if(v&&typeof v.at==='number'&&typeof v.u==='string'&&typeof v.ten==='string'){v.ten=v.ten.slice(0,16);if(K==='C'){const o=dhMoGoi(v.m,'ph'+k);if(!o||!(v.g>0))return;v.o=o}else{v.sap=String(v.sap||'').slice(0,20);v.k=Math.max(1,Math.min(5,v.k|0))}TTP[K][k]=v}else delete TTP[K][k];ttpDoi(K)};
 for(const [p,K] of [['sap','S'],['cho','C']])for(const ev of ['child_added','child_changed','child_removed'])TTP.off.push(T.nghe(p,ev,(k,v)=>dat(K,k,ev==='child_removed'?null:v),hong))}
function ttpDoi(K){if(K!=='C')ttpLuoi();if(typeof ttpVeLai==='function')ttpVeLai()}
// ===== sạp =====
async function ttpSap(o,ten,k){if(!dhCo()||CL.u!==MANG.uid)return 'Cần đăng nhập Google để dựng sạp';if(SAVE.nk)return 'Nhân vật khôi phục từ mã sao lưu không bày bán được';const cu=ttpSapToi();if(cu&&cu!==o)return 'Bạn đang có sạp ở ô '+cu;ten=String(ten||'').replace(/\s+/g,' ').trim().slice(0,20)||'Sạp của '+P.name.slice(0,11);
 try{await clHan(MANG.T.dat('sap/'+o,{u:MANG.uid,nv:dhNv(),ten:P.name.slice(0,16),sap:ten,k,nh:nhKhoa(P.nh)||'',at:MANG.T.gio()}),9000);ttpKho().o=o;saveNow();return ''}catch(e){return clLuat(e)?TTP.S[o]&&!ttpCua(TTP.S[o])?'Có người vừa dựng sạp ở ô này':'Máy chủ từ chối: chưa dán luật mới':'Chưa nối được máy chủ, thử lại sau'}}
async function ttpDep(){const o=ttpKho(),s=ttpSapToi()||o.o;for(const ma of Object.keys(o.ban)){const e=await ttpRut(ma);if(e)return e}try{if(s)await clHan(MANG.T.xoa('sap/'+s),9000)}catch(e){if(!clLuat(e))return 'Chưa nối được máy chủ, thử lại sau'}o.o='';saveNow();return ''}
// ===== bày một món =====
async function ttpBay(id,n,g){const o=ttpKho(),it=ITEMS[id];if(!dhCo()||CL.u!==MANG.uid)return 'Cần đăng nhập Google';if(!ttpSapToi())return 'Dựng sạp trước đã';if(Object.keys(o.ban).length>=TTP_MAX)return 'Mỗi sạp bày được '+TTP_MAX+' món';const v=dhTri(it)*n,R=ttpGiaR(v);if(!(v>0))return 'Món này không bày bán được';g=Math.floor(g);if(!(g>=R.min&&g<=R.max))return 'Giá từ '+R.min.toLocaleString('vi')+' tới '+R.max.toLocaleString('vi');
 const m=dhGoi(id,n),s=m&&JSON.stringify(m);if(!s||s.length>1900)return 'Món này không bày bán được';const ma='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);if(!invTake(id,n))return 'Không đủ số lượng';o.ban[ma]={m,g,v,t:Date.now(),ok:0};saveNow();charPanel.refresh();
 if(!await dhLuu()){ttpTra(ma);return 'Chưa lưu được lên tài khoản nên chưa bày hàng'}
 try{await clHan(MANG.T.dat('cho/'+ma,{u:MANG.uid,nv:dhNv(),ten:P.name.slice(0,16),m:s,g,v,at:MANG.T.gio()}),12000);if(o.ban[ma])o.ban[ma].ok=1;saveNow();return ''}catch(e){if(clLuat(e)){ttpTra(ma);return 'Máy chủ từ chối, đồ đã trả lại nhẫn'}return 'Mạng chậm, lát nữa sẽ tự đối chiếu'}}
function ttpTra(ma){const o=ttpKho(),q=o.ban[ma];if(!q)return;delete o.ban[ma];const x=dhMoGoi(q.m);if(x)invPut(x.id,x.n);saveNow();charPanel.refresh()}
async function ttpRut(ma){const o=ttpKho(),q=o.ban[ma];if(!q)return '';if(q.tra)return '';try{const c=await clHan(MANG.T.lay('cho/'+ma),9000);if(c&&c.mua){await ttpThu();return ''}if(c)await clHan(MANG.T.xoa('cho/'+ma),9000)}catch(e){if(clLuat(e)){ttpThu();return 'Món này vừa có người mua'}return 'Chưa nối được máy chủ, thử lại sau'}ttpTra(ma);clDay();return ''}
// ===== mua: giữ tiền, xin máy chủ, được thì nhận đồ rồi mới báo đã nhận =====
async function ttpMua(ma,gia){let q=TTP.C[ma];const o=ttpKho();if(q&&gia>0)q=Object.assign({},q,{g:gia});if(!q||q.mua)return 'Món này vừa bán mất rồi';if(!dhCo()||CL.u!==MANG.uid)return 'Cần đăng nhập Google để mua';if(q.u===MANG.uid)return 'Đây là hàng của bạn';if(o.mua[ma])return 'Đang mua, chờ một chút';if(!invTake(STONE_ID,q.g))return 'Không đủ linh thạch';o.mua[ma]={g:q.g,t:Date.now()};saveNow();charPanel.refresh();
 if(!await dhLuu()){ttpHoan(ma);return 'Chưa lưu được lên tài khoản nên chưa mua'}
 try{await clHan(MANG.T.dat('cho/'+ma+'/mua',{u:MANG.uid,nv:dhNv(),ten:P.name.slice(0,16),g:q.g,at:MANG.T.gio()}),12000)}catch(e){if(clLuat(e)){ttpHoan(ma);return 'Có người mua trước bạn một bước, linh thạch đã trả lại'}return 'Mạng chậm, lát nữa sẽ tự đối chiếu'}
 return await ttpNhan(ma,q)}
function ttpHoan(ma){const o=ttpKho(),h=o.mua[ma];if(!h)return;delete o.mua[ma];invPut(STONE_ID,h.g);saveNow();charPanel.refresh()}
async function ttpNhan(ma,q){const o=ttpKho();if(!o.mua[ma])return '';const m=dhMoGoi(q.m);if(!m){ttpHoan(ma);return 'Gói đồ hỏng, linh thạch đã trả lại'}delete o.mua[ma];invPut(m.id,m.n);saveNow();charPanel.refresh();if(typeof ttpDuoc==='function')ttpDuoc(m,q.g);dhLuu().then(()=>MANG.T.dat('cho/'+ma+'/mua/nhan',1)).catch(()=>{});return ''}
// ===== đối chiếu: bán được thì nhận 95%, sạp hết hạn thì thu đồ về, mua dở thì xong nốt =====
let ttpBan=0;
async function ttpThu(){if(ttpBan||!started||!dhCo()||CL.u!==MANG.uid)return;ttpBan=1;const o=ttpKho(),T=MANG.T;try{
  for(const ma of Object.keys(o.mua)){const h=o.mua[ma];if(Date.now()-h.t<15e3)continue;const c=await clHan(T.lay('cho/'+ma),12000);if(!o.mua[ma])continue;if(c&&c.mua&&c.mua.u===MANG.uid&&c.mua.nv===dhNv())await ttpNhan(ma,Object.assign({},c,{g:h.g}));else ttpHoan(ma)}
  let tien=0,L=[];for(const ma of Object.keys(o.ban)){const q=o.ban[ma],c=await clHan(T.lay('cho/'+ma),12000);if(!o.ban[ma])continue;
   if(!c){if(q.tra){delete o.ban[ma];saveNow()}else if(Date.now()-q.t>6e4)ttpTra(ma);continue}q.ok=1;if(!c.mua)continue;
   if(!q.tra){q.tra=1;const n=Math.max(1,Math.floor((c.mua.g>0?c.mua.g:q.g)*(1-TTP_PHI)));tien+=n;L.push((ITEMS[q.m.id]||{}).name);if(typeof lthThuong==='function')lthThuong(n,'Bán được '+(ITEMS[q.m.id]||{}).name);else invPut(STONE_ID,n);saveNow()}
   if(c.mua.nhan===1){await dhLuu();await clHan(T.xoa('cho/'+ma),9000);delete o.ban[ma];saveNow()}}
  if(tien){charPanel.refresh();clDay();toast('Sạp bán được '+(L.length>1?L.length+' món':L[0])+', trừ phí 5% còn 💎 '+tien.toLocaleString('vi'))}
  if(o.o){const s=await clHan(T.lay('sap/'+o.o),12000);if(!ttpCua(s)||!ttpSong(s)){let n=0;for(const ma of Object.keys(o.ban))if(!o.ban[ma].tra&&!await ttpRut(ma))n++;if(ttpCua(s))await clHan(T.xoa('sap/'+o.o),9000);o.o='';saveNow();toast('Sạp ở Tán Tu Phường đã hết hạn'+(n?', '+n+' món chưa bán đã về nhẫn':''))}}}
 catch(e){console.warn('Chưa đối chiếu được sạp',e)}finally{ttpBan=0;if(typeof ttpVeLai==='function')ttpVeLai()}}
let ttpCd=8;{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(ttpO())setTxt($('mmName'),SC_NAME[ttpCanh()]);if(!started||SG)return;if(ttpO()&&dhCo()&&!TTP.noi)ttpNghe(1);if((ttpCd-=dt||.016)<=0){ttpCd=ttpO()?15:45;const o=ttpKho();if(dhCo()&&(o.o||Object.keys(o.ban).length||Object.keys(o.mua).length))ttpThu()}}}
MANG.khi.push(v=>{if(!v)ttpNghe(0)});
// xoá nhân vật thì dẹp luôn sạp và hàng chưa bán, khỏi nằm lại trên máy chủ
{const _=clXoa;clXoa=function(i,d){_(i,d);const o=d&&d.p&&d.p.ttp,u=d&&d.cl&&d.cl.u;if(!o||!u||u!==MANG.uid||!MANG.T)return;for(const ma in o.ban||{})MANG.T.xoa('cho/'+ma).catch(()=>{});if(o.o)MANG.T.xoa('sap/'+o.o).catch(()=>{})}}
// ===== cảnh =====
const TTP_ANH={};function ttpAnh(n){let i=TTP_ANH[n];if(!i){i=TTP_ANH[n]=new Image();i.src=withVer('assets/phuong/'+n+'.webp')}return i.complete&&i.naturalWidth?i:null}
const ttpNap=()=>!!ttpAnh('nen');
// lưới chặn: lưới của ảnh nền cộng chân các sạp đã dựng và vật bày trên đất
function ttpLuoi(){if(!TTP.on)return;TGRID.set(TTP_G);const ch=(x,y,rx,ry)=>{for(let j=Math.floor((y-ry)/4);j<=(y+ry*.3)/4;j++)for(let i=Math.floor((x-rx)/4);i<=(x+rx)/4;i++)if(i>=0&&j>=0&&i<TOWN_GW&&j<TOWN_GH)TGRID[j*TOWN_GW+i]=1};
 TTP_CHO.forEach(([x,y],i)=>{const s=TTP.S[ttpMa(TTP.on,i)];if(ttpSong(s))ch(x,y,TTP_SR*.46,26)});for(const v of TTP_VAT)if(v.c)for(const c of v.c)ch(v.x+c[0],v.y,c[1],v.h||16);NGRID=null;
 if(!walkTown(P.x,P.y))for(let r=12;r<260;r+=12){let ok=0;for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1]])if(walkTown(P.x+a*r,P.y+b*r)){P.x+=a*r;P.y+=b*r;ok=1;break}if(ok)break}}
function ttpTrao(on){const thay=(A,B)=>{A.length=0;A.push(...B)};if(!!TTP.on===!!on){TTP.on=on;if(on)ttpLuoi();return}
 if(on){Object.assign(TTP,{A:NPCS.slice(),W:NPC_WP.slice(),B:SHOPS.slice(),ia:npcInit,oa:OCCS,on});thay(NPCS,[]);thay(NPC_WP,[]);thay(SHOPS,[]);npcInit=1;OCCS=[];ttpLuoi()}
 else{TTP.on=0;TGRID.set(THN_G0);thay(NPCS,TTP.A);thay(NPC_WP,TTP.W);thay(SHOPS,TTP.B);npcInit=TTP.ia;OCCS=TTP.oa;TTP.A=null;ttpNghe(0)}NGRID=null;nmGan=nmDang=null}
{const _=switchScene;switchScene=function(to){const tu=ttpO()?TTP.on:0;if(ttpIs(to)){if(THN.on)thnTrao(0);if(!tu)_('town');ttpTrao(+to[6]);P.x=TTP_VAO[0]*TSC;P.y=TTP_VAO[1]*TSC;P.dir='up';banner.s=SC_NAME[to];banner.t=3}else{if(tu)ttpTrao(0);_(to);if(tu&&to==='thanh'){P.x=TTP_CUA2[0]*TSC;P.y=TTP_CUA2[1]*TSC;P.dir='right'}}
 if(ttpIs(to)||tu){LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55}}}
const TTP_CUA=[848,1036],TTP_CUA2=[900,1040];   // bậc đá ngay trước cánh cửa gỗ (phía phố, chỗ đi bộ tới được) · chỗ đứng khi từ chợ bước ra
{const _=checkPortal;checkPortal=function(){if(FD.to||scene!=='town')return _();const x=P.x/TSC,y=P.y/TSC;if(TTP.on){if(y>TTP_RA)goScene('thanh');return}
 if(THN.on&&TTP.mo){const d=Math.hypot(x-TTP_CUA[0],y-TTP_CUA[1]);if(d<500)ttpNap();if(d<28){if(ttpNap())goScene('phuong'+(+(ttpKho().o[0])||1));else if(!(TTP.bao>performance.now())){TTP.bao=performance.now()+4e3;toast('Cửa chợ đang mở, chờ một chút')}return}}_()}}
{const _=tdToi;tdToi=function(s){if(ttpO())return ttpIs(s)?null:[TTP_VAO[0]*TSC,(TTP_RA+12)*TSC,1];if(ttpIs(s))return THN.on&&scene==='town'?[TTP_CUA[0]*TSC,TTP_CUA[1]*TSC,1]:_('thanh');return _(s)}}
{const _=drawTownGround;drawTownGround=function(){if(!TTP.on)return _();const im=ttpAnh('nen');if(!im){ctx.fillStyle='#8c9094';ctx.fillRect(VIEW.x0,VIEW.y0,VIEW.x1-VIEW.x0,VIEW.y1-VIEW.y0);return}
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=GFX.q==='low'?'low':'medium';const sx=Math.max(0,Math.floor(VIEW.x0/TSC)-2),sy=Math.max(0,Math.floor(VIEW.y0/TSC)-2),ex=Math.min(2720,Math.ceil(VIEW.x1/TSC)+2),ey=Math.min(1530,Math.ceil(VIEW.y1/TSC)+2);if(ex>sx&&ey>sy)ctx.drawImage(im,sx,sy,ex-sx,ey-sy,sx*TSC,sy*TSC,(ex-sx)*TSC,(ey-sy)*TSC)}}
// người bán ngồi sau quầy: đúng ngoại hình của chủ sạp, vẽ trước, sạp đè lên
function ttpNguoi(nh,x,y,cao,f,g=ctx){const goc=IMGS.find(i=>i.nhk==='p8-idle4'),im=nh&&nhAnh('p8-idle4',nh)||goc;if(!im||!im.naturalWidth)return;const w=cao*280/290,cu=P.nh;P.nh='';try{g.drawImage(im,f*280,0,280,290,x-w/2,y-cao,w,cao)}finally{P.nh=cu}}
function ttpVeO(i){const [x,y]=TTP_CHO[i],s=TTP.S[ttpMa(TTP.on,i)],co=ttpSong(s),im=ttpAnh('sap'+(co?s.k:6));if(!im)return;const w=TTP_SR*TSC*(co?1:.94),h=w*im.naturalHeight/im.naturalWidth,X=x*TSC,Y=y*TSC;if(X+w<VIEW.x0||X-w>VIEW.x1||Y<VIEW.y0||Y-h>VIEW.y1)return;
 const sau=P.y<Y&&P.y>Y-h*.8&&Math.abs(P.x-X)<w*.45;ctx.save();if(sau)ctx.globalAlpha=.6;if(co){ctx.fillStyle='rgba(0,0,0,.24)';ctx.beginPath();ctx.ellipse(X,Y-5,w*.45,13,0,0,7);ctx.fill();ttpNguoi(s.nh,X,Y-16,SH*.9,Math.floor(t0*3+i)%4)}ctx.drawImage(im,X-w/2,Y-h,w,h);ctx.restore()}
function ttpVeVat(v){const im=ttpAnh(v.a);if(!im)return;const w=v.w*TSC,h=w*im.naturalHeight/im.naturalWidth,X=v.x*TSC,Y=v.y*TSC;if(X+w/2<VIEW.x0||X-w/2>VIEW.x1||Y<VIEW.y0||Y-h>VIEW.y1)return;ctx.save();if(P.y<Y&&P.y>Y-h&&Math.abs(P.x-X)<w*.46)ctx.globalAlpha=.5;const ax=v.ax||.5;ctx.translate(X,Y);if(v.f)ctx.scale(-1,1);ctx.drawImage(im,-w*ax,-h,w,h);if(v.a==='cong'){ctx.textAlign='center';ctx.font='700 15px Lora,Georgia,serif';ctx.fillStyle='#ffe3a0';ctx.strokeStyle='#3a1c08';ctx.lineWidth=3;ctx.strokeText('TÁN TU PHƯỜNG',0,-h*.582);ctx.fillText('TÁN TU PHƯỜNG',0,-h*.582)}ctx.restore()}
{const _=townOccItems;townOccItems=function(e){if(!TTP.on)return _(e);return {ghost:false,items:TTP_CHO.map(([x,y],i)=>({y:y*TSC,f:()=>ttpVeO(i)})).concat(TTP_VAT.map(v=>({y:v.y*TSC,f:()=>ttpVeVat(v)})))}}}
{const _=npcGrid;npcGrid=function(){return TTP.on?TGRID:_()}}
// biển tên sạp, hiện dần khi lại gần
{const _=drawShopSigns;drawShopSigns=function(){_();if(!TTP.on)return;ctx.save();ctx.textAlign='center';TTP_CHO.forEach(([x,y],i)=>{const s=TTP.S[ttpMa(TTP.on,i)];if(!ttpSong(s))return;const X=x*TSC,Y=y*TSC,d=Math.hypot(P.x-X,P.y-Y),a=Math.max(0,Math.min(1,(430-d)/120));if(!a)return;const n=ttpHang(s).length,t=s.sap||s.ten,toi=ttpCua(s);ctx.globalAlpha=a;ctx.font='700 14px Lora,Georgia,serif';const w=Math.max(ctx.measureText(t).width+24,84),yy=Y-TTP_SR*TSC*1.02;ctx.fillStyle='rgba(20,26,24,.86)';ctx.strokeStyle=toi?'#8ff0cf':'#c9a45a';ctx.lineWidth=1.6;ctx.beginPath();ctx.roundRect(X-w/2,yy-17,w,38,8);ctx.fill();ctx.stroke();ctx.fillStyle=toi?'#b6ffe4':'#f6dfa6';ctx.fillText(t,X,yy);ctx.font='12px system-ui';ctx.fillStyle='#cfe5dd';ctx.fillText(n?n+' món':'Hết hàng',X,yy+15)});ctx.restore()}}
// ===== bản đồ, lưu =====
{const _=mapBg;mapBg=function(){return ttpO()?ttpNap()?{img:ttpAnh('nen'),k:TSC}:null:_()}}
{const _=mapMarks;mapMarks=function(){if(!ttpO())return _();const m=[['⛩️','Cổng chợ',TTP_VAO[0]*TSC,(TTP_RA-6)*TSC,'Về Thiên Cơ Thành'],['📋','Bảng tra hàng',TTP_BANG[0]*TSC,TTP_BANG[1]*TSC,'Tìm theo loại, theo giá']];TTP_CHO.forEach(([x,y],i)=>{const s=TTP.S[ttpMa(TTP.on,i)];if(ttpSong(s))m.push([ttpCua(s)?'🏠':'🛒',s.sap||s.ten,x*TSC,y*TSC,ttpHang(s).length+' món'])});return m}}
{const _=openFullMap;openFullMap=function(...a){const r=_(...a);if(ttpO())$('fmTitle').textContent='🗺️ Bản đồ · '+SC_NAME[ttpCanh()];return r}}
{const _=saveData;saveData=function(...a){const d=_(...a);if(d&&ttpO()&&d.sc==='town'&&!FD.to)d.sc=ttpCanh();return d}}
{const _=saveLoad;saveLoad=function(i){const d=saveRead(i);_(i);if(started&&d&&ttpIs(d.sc)&&ttpO()&&d.x!=null){const x=P.x,y=P.y;P.x=d.x;P.y=d.y;if(!walkOK(P.x,P.y)){P.x=x;P.y=y}LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55}}}

// vòng sáng trước cửa chợ cho dễ nhận ra lối vào
{const _=thnVeNen;thnVeNen=function(){_();if(!TTP.mo)return;const x=TTP_CUA[0]*TSC,y=TTP_CUA[1]*TSC;if(x<VIEW.x0-60||x>VIEW.x1+60||y<VIEW.y0-60||y>VIEW.y1+60)return;const k=.5+.5*Math.sin(t0*2.6);ctx.save();ctx.strokeStyle='rgba(255,214,120,'+(.45+.4*k)+')';ctx.fillStyle='rgba(255,206,110,'+(.12+.1*k)+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y,34+3*k,15+1.5*k,0,0,7);ctx.fill();ctx.stroke();ctx.restore()}}
