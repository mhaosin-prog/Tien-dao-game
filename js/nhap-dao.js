// NHẬP ĐẠO: chuỗi nhiệm vụ đầu của người mới. P.nd là bước đang làm, 99 là đã xong (nhân vật có trước v19.2 tính là xong).
// 0 khai mở linh căn · 1 đọc thư · 2 tới trấn gặp Lão Thủ Thư · 4 học tâm pháp trong nhẫn · 5 xem ô tâm pháp · 6 ngồi thiền tới Tầng 1 · 6.5 vận linh căn · 7 xem chỉ số · 8 ảo cảnh · 20 trở đi: chương hai (nhiem-vu.js) · 99 xong
P.nd=P.nd||0;P.ctr=1;   // ctr: đang theo cốt truyện
const ND={noi:null,tan:null,ph:'',ne:0,tr:0,t:0,giu:null,mo:0,chac:0,vu:0,xem:0,cuoi:0,st:'',hut:0},ND_W=2000,ND_H=1125,ND_SAN=[230,268,1770,812];
const ndChay=()=>started&&!SG&&P.root&&P.nd<99,ndMong=()=>scene==='mong';
const ndGiuKhi=()=>P.nd<6,ndKhoa=()=>!!P.root&&(P.lv<1||P.nd<20);
SC_NAME.mong='Ảo Cảnh';
ITEMS['thu-su-phu']={id:'thu-su-phu',name:'Thư của sư phụ',cat:'phuong',type:'Thư từ',grade:'Nhất Phẩm',icon:'assets/items/thu-su-phu.webp',main:['Người viết','Trường Hạc Lão Nhân'],sub:[],sec2:'✦ Thông tin',desc:'Lá thư sư phụ để lại trước khi rời núi vân du.',use:1,useTxt:'📜 Đọc thư',nosell:1,sell:0,_img:Object.assign(new Image(),{src:withVer('assets/items/thu-su-phu.webp')})};
const ndEl=(id,h='')=>{const d=document.createElement('div');d.id=id;d.hidden=true;d.innerHTML=h;document.body.appendChild(d);return d};
const ndQ=ndEl('ndQ','<b></b><p></p><button>Bỏ qua</button>'),ndTro=ndEl('ndTro','<i></i><span></span>'),ndN=ndEl('ndN'),ndT=ndEl('ndT'),ndC=ndEl('ndC'),ndMan=ndEl('ndMan','<i></i><i></i>'),ndD=ndEl('ndD'),ndV=document.createElement('canvas');ndV.id='ndV';ndV.hidden=true;document.body.appendChild(ndV);
// ===== lá thư =====
function ndThu(xong){ndT.innerHTML='<div class="ndto"><div class="ndtx"><p>Đồ nhi <b>'+svEsc(P.name||'')+'</b>,</p><p>Khi con đọc thư này, vi sư đã rời núi vân du, chưa hẹn ngày về. Con chớ lo, đường tu những ngày đầu vi sư đã sắp xếp ổn thỏa.</p><p>Linh căn đã mở, nhưng chưa có tâm pháp thì chớ vội dẫn khí nhập thể. Tâm pháp là gốc của người tu: linh khí vào thân chạy theo đường nào, thân thể mạnh lên ở chỗ nào, đều do nó định. Cuốn nào cũng có điểm mạnh, cũng có điểm yếu. Hãy chọn cuốn hợp với con, chớ chọn cuốn người khác khen.</p></div><div class="ndtx t2" hidden><p>Con theo đường núi phía Bắc tới Thanh Vân Trấn, tìm <b>Lão Thủ Thư</b>, bạn cũ của vi sư. Ông ấy sẽ đưa con một cuốn.</p><p>Hoang Dã nhiều yêu thú, chưa thành Luyện Khí thì đừng bước ra.</p><p class="ndky">Trường Hạc Lão Nhân</p></div><button>Đọc tiếp</button></div>';
 toastEl.style.opacity=0;ndT.hidden=false;SFX.play('step');ndT.querySelector('button').onclick=e=>{const T=ndT.querySelectorAll('.ndtx');if(T[1].hidden){T[0].hidden=true;T[1].hidden=false;e.target.textContent='Cất thư';SFX.play('step');return}ndT.hidden=true;eatClick();if(xong)xong()}}
{const _=usePill;usePill=function(id){if(id==='thu-su-phu'){charPanel.close();ndThu();return false}return _(id)}}
// ===== hội thoại: chạm để sang câu sau =====
const ND_AI={su:['Trường Hạc Lão Nhân','assets/ui/cd-su-phu.webp'],thu:['Lão Thủ Thư','assets/ui/cd-thu-thu.webp'],ta:[0,0],loi:['Lời sư phụ dặn','assets/ui/cd-su-phu.webp'],ren:['Thợ Rèn','assets/ui/cd-tho-ren.webp'],duoc:['Dược Lão','assets/ui/cd-duoc-lao.webp'],thuong:['Thương Nhân','assets/ui/cd-thuong-nhan.webp'],dan:['Đan Lão','assets/ui/cd-dan-lao.webp']};
function ndNoi(L,xong){ND.noi={L,i:0,xong,l:performance.now()};toastEl.style.opacity=0;if(cpKin())P.lock=1;setMed(0);ndNoiVe()}
const cpKin=()=>document.getElementById('cp').hidden;
function ndNoiVe(){const N=ND.noi,[ai,s]=N.L[N.i],A=ND_AI[ai],ta=ai==='ta';ndN.className=ta?'ta':'';ndN.innerHTML='<img src="'+(ta?P.av||nhAv(P.nh)||withVer('assets/ui/avatar-default.png'):withVer(A[1]))+'" alt=""><div><b>'+(ta?svEsc(P.name||'Ta'):A[0])+'</b><p>'+s+'</p><small>'+(N.i+1)+' / '+N.L.length+' · chạm để tiếp</small></div>';ndN.hidden=false}
ndN.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();eatClickUntil=performance.now()+260;const N=ND.noi;if(!N||performance.now()-N.l<260)return;N.l=performance.now();SFX.play('step');if(++N.i<N.L.length){ndNoiVe();return}
 ND.noi=null;ndN.hidden=true;P.lock=0;if(N.xong)N.xong()});
// ===== chọn 1 trong 5 tâm pháp nhập môn =====
const ND_TP={'liet-huyet':['Đánh đau hơn','Không giúp gì cho sức chịu đòn, trúng đòn vẫn đau như thường'],'thiet-cot':['Trâu bò, khó gục','Không tăng sát thương, hạ yêu thú lâu hơn'],'phong-hanh':['Chạy nhanh, Phóng được nhiều','Không thêm sát thương hay sức chịu đòn, né hụt là thiệt'],'tu-linh':['Nhiều Linh Khí để tung chiêu','Lúc đầu ít chiêu tốn Linh Khí nên chưa thấy lợi ngay'],'thanh-tam':['Học công pháp nhanh, luyện đan tốt','Không giúp gì lúc giao chiến']};
let ndSel='';
function ndChon(){ndSel='';ndC.innerHTML='<div class="ndcb"><h2>Chọn một tâm pháp nhập môn</h2><p>Chỉ được nhận một cuốn, những cuốn khác về sau phải mua. Mới học phát huy 25% công hiệu, Viên Mãn mới đủ con số dưới đây.</p><div class="ndcl">'+Object.keys(ND_TP).map(k=>{const it=ITEMS['tp-'+k],co=it.id in P.tp.learned||invN(it.id);return '<button data-k="'+k+'"'+(co?' disabled':'')+'><img src="'+it.icon+'" alt=""><b>'+it.name+'</b><em>'+it.def.main[0]+'<br>'+it.def.main[1]+'</em><span class="m">'+ND_TP[k][0]+'</span><span class="y">'+ND_TP[k][1]+'</span>'+(co?'<i>Đã có</i>':'')+'</button>'}).join('')+'</div><button class="ndcg" disabled>Chạm một cuốn để chọn</button></div>';toastEl.style.opacity=0;ndC.hidden=false}
ndC.addEventListener('pointerdown',e=>e.stopPropagation());
ndC.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const g=ndC.querySelector('.ndcg');
 if(b!==g){ndSel=b.dataset.k;for(const x of ndC.querySelectorAll('[data-k]'))x.classList.toggle('on',x===b);g.disabled=false;g.textContent='Nhận '+ITEMS['tp-'+ndSel].name;SFX.play('step');return}
 const it=ITEMS['tp-'+ndSel];invPut(it.id,1);chKho().tp=1;ndC.hidden=true;SFX.play('perfect');toast('Nhận được '+it.name);if(P.nd===2)P.nd=4;saveNow();
 if(P.nd===4)ndNoi([['thu','Sách nằm trong Nhẫn Trữ Vật của ngươi rồi. Mở nhẫn ra, chọn cuốn sách rồi bấm Lĩnh Ngộ.']]);else if(!$('shop').hidden)$('shX').click()});
// ===== Lão Thủ Thư =====
const ndGoi=k=>P.nd>=99||P.nd<2?null:P.nd===2&&k==='thuthu'?ndGap:typeof nvGoi==='function'?nvGoi(k):null;   // người này đang có chuyện cần nói?
const ndLao=()=>npcInit&&scene==='town'&&NPCS.find(n=>n.k==='thuthu');
function ndGap(){if(ND.noi||!ndC.hidden)return;ndNoi([['ta','Vãn bối là đệ tử của Trường Hạc Lão Nhân, vâng lời sư phụ tới bái kiến tiền bối.'],['thu','Lão hạc già ấy lại bỏ đi rong chơi rồi sao? Có thư báo trước cho ta. Lại đây, để ta nhìn xem nào.'],['ta','Sư phụ dặn vãn bối tới nhận một cuốn tâm pháp.'],['thu','Ở đây có năm cuốn nhập môn. Có cuốn giúp ngươi đánh mạnh, có cuốn giúp ngươi đứng vững, chẳng cuốn nào vẹn cả đôi đường.'],['thu','Ta chỉ tặng một cuốn thôi. Đọc cho kỹ rồi hãy chọn.']],ndChon)}
for(const k of ['pointerdown','click'])document.addEventListener(k,e=>{if(!started||!npcInit||scene!=='town'||!ndN.hidden||!ndC.hidden)return;const n=NPCS.find(n=>!n.walk&&n.near<170&&ndGoi(n.k));if(!n)return;const nut=e.target.closest&&e.target.closest('#shopBtn');
 if(!nut){if(k==='click'||e.target.id!=='c')return;const s=VH/520*zoom,x=cam.x+(e.clientX-VW/2)/s,y=cam.y+(e.clientY-VH/2)/s;if(Math.abs(x-n.x)>70||y>n.y+20||y<n.y-190)return}
 e.preventDefault();e.stopPropagation();eatClick();TD.thoi();ndGoi(n.k)()},true);
// ===== khoá Hoang Dã =====
{const _=goScene;goScene=function(to){if(ndMong())return;if(to==='wild'&&scene==='home'&&ndKhoa()){P.y=735*MS-26;LP.y=P.y;if(performance.now()-ND.hut>2500){ND.hut=performance.now();toast(P.lv<1?'Chưa đạt Luyện Khí Tầng 1, chưa thể ra Hoang Dã':'Tâm chưa vững, chưa thể ra Hoang Dã')}return}_(to)}}
{const _=switchScene;switchScene=function(to){if(ndMong())return;_(to)}}
{const _=saveNow;saveNow=function(m){return ndMong()?false:_(m)}}
// ===== bước đang làm: chữ, chỗ cần tới, nút cần bấm =====
const ndHien=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.width>4&&r.height>4?e:null};
const ndNut=(q,s)=>{if(/^#(charBtn|nhanBtn|lcBtn|theBtn)$/.test(q)&&!kgMo())return ndNut('#kgB','Bấm > mở khung nút');const e=ndHien(typeof q==='string'?document.querySelector(q):q);return e?{e,s}:null};
function ndNhan(id,s,cuoi){   // đường tới một món trong nhẫn
 if(cpKin())return ndNut('#nhanBtn','Mở Nhẫn Trữ Vật');if(!$('cp').classList.contains('nhan'))return ndNut('#cpClose','Đóng bảng này');
 if(!$('cpInfo').hidden)return id.some(k=>ITEMS[k]&&$('iName').textContent===ITEMS[k].name)?ndNut('#iAct',cuoi):ndNut('#iX','Đóng lại');
 for(const k of id){const o=document.querySelector('#cpGrid [data-vp="'+k+'"]');if(o){const g=$('cpGrid').getBoundingClientRect(),r=o.getBoundingClientRect();if(r.bottom>g.bottom||r.top<g.top)o.scrollIntoView({block:'nearest'});return ndNut(o,s)}}
 return ndNut('#cpChips button','Chọn mục Tất cả')}
const ndMoKhac=()=>['shop','ltP','lcP','kpTrain','stFull','fm','adm','svP','gfxP','ccP'].some(k=>{const e=document.getElementById(k);return e&&!e.hidden});
const ndSach=()=>INV.map(o=>o.id).filter(k=>/^tp-/.test(k)&&ITEMS[k]&&!ITEMS[k].def.tier&&!ITEMS[k].def.hg);
const ndVuKhi=()=>INV.map(o=>o.id).filter(k=>ITEMS[k]&&ITEMS[k].weapon&&ITEMS[k].slot===2);
const ndTab=(t,s)=>ndNut('#cp .cpt[data-tab='+t+']',s);
function ndBuoc(){   // {t: chữ, n: nút cần bấm, d: [x,y] chỗ cần tới}
 const n=P.nd,cp=!cpKin(),nhan=$('cp').classList.contains('nhan');
 if(n===2){const L=ndLao();if(scene==='home')return {t:'Theo đường núi phía Bắc tới Thanh Vân Trấn',d:tdToi('town')};if(L)return {t:'Tìm Lão Thủ Thư'+(L.near<170?', chạm vào ông ấy':''),d:[L.x,L.y],mo:ndGap,n:L.near<170?ndNut('#shopBtn','Trò chuyện'):null};return {t:'Tới Thanh Vân Trấn gặp Lão Thủ Thư'}}
 if(n===4){const S=ndSach();return {t:'Mở nhẫn, chọn sách tâm pháp rồi lĩnh ngộ',n:!$('shop').hidden?ndNut('#shX','Đóng cửa hàng'):S.length?ndNhan(S,'Chọn cuốn tâm pháp','Bấm Lĩnh Ngộ'):null}}
 if(n===5)return {t:'Mở Nhân Vật, vào Công Pháp, chạm ô Tâm Pháp',n:!cp?ndNut('#charBtn','Mở Nhân Vật'):nhan?ndNut('#cpClose','Đóng nhẫn lại'):$('cpCong').hidden?ndTab('cong','Vào Công Pháp'):tpPick.hidden?ndNut('#cgTam','Chạm ô Tâm Pháp'):null};
 if(n===6)return scene==='town'?{t:'Về Gia Viên ngồi tu luyện tới Luyện Khí Tầng 1',d:tdToi('home')}:{t:'Ngồi tu luyện tới Luyện Khí Tầng 1 · '+Math.floor(Math.min(1,P.exp/expNeed())*100)+'%',n:P.med?null:cp?ndNut('#cpClose','Đóng bảng'):ndNut('#med','Tu Luyện')};
 if(n===7)return {t:ND.xem?'Đóng bảng Nhân Vật':'Mở Nhân Vật xem chỉ số',n:!NTP.hidden||P.lock?null:!cp?ndNut('#charBtn','Mở Nhân Vật'):nhan||ND.xem?ndNut('#cpClose','Đóng bảng'):$('cpChar').hidden?ndTab('char','Vào Nhân Vật'):null};
 if(n===6.5&&ND.ph==='tl'){const on=Object.keys(EL).length||ES.wall||ND.dat;return {t:on?'Linh khí đã bao bọc thân thể. Giữ nút Đánh · trúng '+ND.dem+'/3':'Chạm biểu tượng linh căn của con',n:on?(ND.dem?null:ndNut('#atk','Đánh con heo')):ndNut('#elBar .elb','Vận '+(elBar.firstChild?ELI[elBar.firstChild.dataset.k].n:''))}}
 if(n===8&&ndMong()){if(ND.ph==='vk'){const V=ndVuKhi();return {t:'Trang bị một món vũ khí: kiếm hoặc thương',n:EQUIP[2]?(cp?ndNut('#cpClose','Đóng nhẫn'):null):ndNhan(V,'Chọn kiếm hoặc thương','Bấm Trang Bị')}}
  if(ND.ph==='ne')return {t:'Né cú húc: bước ngang hoặc bấm Phóng. Chưa được đánh'};if(ND.ph==='danh')return {t:'Hạ con heo rừng'}}
 if(n>=20)return nvBuoc(cp,nhan);
 return {t:''}}
// ===== vào ảo cảnh =====
function ndNgat(){ND.mo=.001;P.lock=1;setMed(0);P.moving=false;SFX.play('voidOpen');toast('Trước mắt bỗng mơ hồ…');ndMan.className='';ndMan.hidden=false}
function ndHeo(ne){const b=Object.assign(newBoar(ND_W*.59,ND_H*.54),{ndb:1});setBoarLv(b,1);b.hx=b.x;b.hy=b.y;b.dir='left';b.tm=99;b.nT=ne?1.6:0;return b}
for(const k of ['drawHUDTT','drawBuffHUD','drawTargetHUD']){const _=window[k];window[k]=function(...a){if(ND.ph!=='lc')return _(...a)}}   // đang chiếu phim thì ẩn khung trạng thái
function ndVao(ph='vk'){hintT=14;ND.giu={s:scene,x:P.x,y:P.y,d:P.dir,W,H,b:BOARS.splice(0),r:DROPS.splice(0),g:YG.splice(0)};scene='mong';W=ND_W;H=ND_H;P.x=ND_W*.34;P.y=ND_H*.58;P.dir='right';LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;floats=[];TGT.b=null;TGT.t=0;TGT.lock=0;
 P.hp=ST.hp;P.sp=spMax();P.ko=0;P.hurt=0;document.body.classList.add('ndmong');BOARS.push(ndHeo(1));ND.ph=ph;ND.ne=ND.tr=0;if(ph==='vk'&&!EQUIP[2]&&!ndVuKhi().length)invPut('thanh-van-kiem',1);banner.t=0}
function ndVe(){const g=ND.giu;ND.giu=null;ND.ph='';BOARS.splice(0,1e9,...g.b);DROPS.splice(0,1e9,...g.r);YG.splice(0,1e9,...g.g);scene=g.s;W=g.W;H=g.H;P.x=g.x;P.y=g.y;P.dir=g.d;LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;floats=[];TGT.b=null;TGT.t=0;TGT.lock=0;P.hp=ST.hp;P.mp=ST.mp;P.ko=0;P.hurt=0;P.dash=0;P.atk=0;P.ks=null;P.safe=3;P.kx=P.ky=0;document.body.classList.remove('ndmong','ndne')}
const ndGapHeo=(ph)=>{BOARS.splice(0,1e9,ndHeo(ph==='ne'));P.x=ND_W*.34;P.y=ND_H*.58;P.dir='right';LP.x=P.x;LP.y=P.y;P.hp=ST.hp;P.sp=spMax();P.ko=0;P.hurt=0;P.dash=0;P.atk=0;ND.ph=ph;ND.ne=ND.tr=0;document.body.classList.toggle('ndne',ph==='ne');saveHud()};
function saveHud(){ndD.hidden=ND.ph!=='ne';if(!ndD.hidden)ndD.innerHTML='<span class="n">Né '+[0,1,2,3,4].map(i=>'<i class="'+(i<ND.ne?'on':'')+'"></i>').join('')+'</span><span class="t">Trúng '+[0,1,2].map(i=>'<i class="'+(i<ND.tr?'on':'')+'"></i>').join('')+'</span>'}
const ndHieu=ph=>{banner.s=ph==='ne'?'Né cú húc 5 lần':'Hạ con heo rừng';banner.t=3};
// heo lúc tập né: đứng thở rồi tông, cứ thế lặp lại
{const _=updateBoar;updateBoar=function(dt){const b=B;if(!b||!b.ndb||SG){_(dt);return}if(ND.ph==='lc'||ND.ph==='tl'){boarStatus(dt);if(b.fl>0)b.fl-=dt;b.t+=dt;b.hp=b.max;b.kb=0;b.st='idle';b.tm=9;b.dir='left';return}   // đứng yên cho người chơi xem
 if(P.lock||ND.ph==='vk'||ND.ph==='tan'&&b.st!=='dead'){b.st='idle';b.tm=9;b.t+=dt;return}
 if(ND.ph==='danh'){if(b.st==='fear')b.st='chase';if(b.st==='idle'||b.st==='move')b.st='chase';
  const dx=P.x-b.x,dy=P.y-b.y,n=Math.hypot(dx,dy)||1;if(b.st==='chase'&&n>400&&!(b.stun>0)){const ox=b.x,oy=b.y;b.x+=dx/n*150*dt;b.y+=dy/n*150*dt;resolve(b,ox,oy,1);b.dir=boarDir(dx,dy);b.t+=dt;b.st='move';return}_(dt);return}   // sân rộng: ở xa thì chạy lại, không đứng im
 if(ND.ph!=='ne')return;b.hp=b.max;
 if(b.st==='rtele'||b.st==='rush'){const s=b.st;_(dt);if(s==='rush'&&b.st!=='rush')ndXong(b);return}
 b.t+=dt;const dx=P.x-b.x,dy=P.y-b.y,n=Math.hypot(dx,dy)||1;b.dir=boarDir(dx,dy);b.st='idle';b.tm=9;if(P.hurt>0)return;b.nT-=dt;
 if(n<340&&b.nT>-1.8){const X=P.x<ND_W/2?ND_SAN[2]-90:ND_SAN[0]+90,ex=X-b.x,ey=ND_H*.53-b.y,m=Math.hypot(ex,ey)||1,v=190*dt,ox=b.x,oy=b.y;if(m>20){b.x+=ex/m*v;b.y+=ey/m*v;resolve(b,ox,oy,1);b.dir=boarDir(ex,ey);b.st='move';return}}   // lùi ra lấy đà cho người chơi kịp nhìn

 if(b.nT<=0){b.cx=dx/n;b.cy=dy/n;b.tt=b.tt0=1.05;b.rlen=Math.max(300,Math.min(620,n+130));b.st='rtele';b.trung=0;SFX.play('grunt');floats.push({x:b.x,y:b.y-112,t:.8,s:'Tông!',c:'#ff6a6a'})}}}
function ndXong(b){b.nT=.9;b.stun=0;b.st='idle';if(ND.ph!=='ne')return;if(b.trung)ND.tr++;else{ND.ne++;SFX.play('perfect');floats.push({x:P.x,y:P.y-150,t:1,s:'Né được '+ND.ne+'/5',c:'#9ff0d8',big:1})}saveHud();
 if(ND.tr>=3)ndNoi([['loi','Chớ nhìn con heo, hãy nhìn vệt đỏ dưới đất. Vệt đỏ hiện ra là nó đã chọn hướng, bước ngang qua một bên là thoát. Làm lại nào.']],()=>{ndGapHeo('ne');ndHieu('ne')});
 else if(ND.ne>=5)ndNoi([['loi','Tốt. Biết né rồi mới nên học đánh.'],['loi','Giờ hãy hạ nó. Đợi nó húc hụt, lúc nó khựng lại thì xông vào giữ nút Đánh.']],()=>{ndGapHeo('danh');ndHieu('danh')})}
{const _=hurtPlayer;hurtPlayer=function(d,x,y){if(SG||!ndMong()||ND.ph!=='ne'){_(d,x,y);return}if(P.hurt>0||P.lock)return;if(dashInv()){perfectDodge();return}if(B)B.trung=1;const n=Math.hypot(P.x-x,P.y-y)||1;P.kx=(P.x-x)/n;P.ky=(P.y-y)/n;P.hurt=.55;P.dash=0;P.atk=0;SFX.play('hurt');shake(4,.2);floats.push({x:P.x,y:P.y-140,t:1,s:'Trúng rồi!',c:'#ff7a7a',big:1})}}
{const _=hitBoar;hitBoar=function(d,o={}){const b=B;if(b&&b.ndb&&!SG&&ND.ph!=='danh'&&ND.ph!=='lc'&&ND.ph!=='tl'){if(!(b.nhac>t0)){b.nhac=t0+1.2;floats.push({x:b.x,y:b.y-110,t:.9,s:'Chưa tới lúc đánh',c:'#bfeee0'})}return}return _(d,o)}}
{const _=boarDie;boarDie=function(k){const b=B;if(!b||!b.ndb||SG)return _(k);b.st='dead';b.hp=0;b.ft=0;b.fallen=0;b.stun=0;b.kb=0;b.burn=null;SFX.play('kill');hitStop(.12);shake(4,.22);if(ND.ph==='danh'){ND.ph='tan';ND.t=0}}}
{const _=ltRen;ltRen=function(...a){if(!ndMong())_(...a)}}   // trong ảo cảnh không rèn thân, không bị thương
// ===== cảnh lôi đài: mặt đài hình thang, bốn trụ hạc cản đường, hai trụ dưới che được người đứng sau =====
const ND_TRU=[[349,264],[1657,264],[245,834],[1756,834]],ndDi=(x,y)=>{if(y<ND_SAN[1]||y>ND_SAN[3])return false;const k=(y-212)/664;return x>297-115*k&&x<1701+124*k&&!ND_TRU.some(t=>((x-t[0])/72)**2+((y-t[1])/36)**2<1)};
const ND_HINH=[[202,545],[292,545],[292,612],[281,628],[283,790],[298,806],[297,846],[272,858],[222,858],[197,846],[196,806],[210,790],[208,628],[202,612]];
function ndTru(dx){ctx.save();ctx.beginPath();for(const [x,y] of ND_HINH)ctx.lineTo(x+dx,y);ctx.closePath();ctx.clip();ctx.drawImage(ndNen,190+dx,540,114,322,190+dx,540,114,322);ctx.restore()}
const ndNen=loadImg('maps/loi-dai.webp');
{const _=walkOK;walkOK=function(x,y,...a){return ndMong()?ndDi(x,y):_(x,y,...a)}}
{const _=drawWildGround;drawWildGround=function(...a){if(!ndMong())return _(...a);ctx.imageSmoothingEnabled=true;ctx.drawImage(ndNen,0,0,ND_W,ND_H)}}
{const _=drawQiInfo;drawQiInfo=function(...a){if(!ndMong()&&!ND.noi)_(...a)}}{const _=visObjs;visObjs=function(){return ndMong()?[{y:834,f:()=>ndTru(0)},{y:834,f:()=>ndTru(1512)}]:_()}}{const _=drawWildHerbs;drawWildHerbs=function(...a){if(!ndMong())_(...a)}}{const _=updateWildHerbs;updateWildHerbs=function(...a){if(!ndMong())_(...a)}}
// ===== ảo cảnh vỡ như gương =====
function ndVo(){const src=document.getElementById('c'),w=ndV.width=src.width,h=ndV.height=src.height,sn=document.createElement('canvas');sn.width=w;sn.height=h;sn.getContext('2d').drawImage(src,0,0);
 const cx=w*.5,cy=h*.46,R=[0,.1,.24,.44,.72,1.15].map(r=>r*Math.max(w,h)*.62),N=13,pt=[];for(let i=0;i<R.length;i++){pt.push([]);for(let j=0;j<N;j++){const a=(j+(i%2)*.5+(Math.random()-.5)*.45)/N*6.283,r=R[i]*(1+(Math.random()-.5)*.22);pt[i].push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}}
 const S=[];for(let i=0;i<R.length-1;i++)for(let j=0;j<N;j++){const a=pt[i][j],b=pt[i][(j+1)%N],c=pt[i+1][j],d=pt[i+1][(j+1)%N];for(const T of i?[[a,b,c],[b,d,c]]:[[a,d,c]]){const x=(T[0][0]+T[1][0]+T[2][0])/3,y=(T[0][1]+T[1][1]+T[2][1])/3,g=Math.hypot(x-cx,y-cy)||1;S.push({T,x,y,vx:(x-cx)/g*(60+Math.random()*180),vy:(y-cy)/g*60-60-Math.random()*120,q:(Math.random()-.5)*4,d:g/Math.max(w,h)*.5+Math.random()*.12,s:.1+Math.random()*.25})}}
 ND.vo={S,sn,t:0,k:0,cx,cy};ndV.hidden=false;ndVoVe(0)}
function ndVoVe(dt){const V=ND.vo;if(!V)return;const g=ndV.getContext('2d'),w=ndV.width,h=ndV.height,K=h/360;V.t+=dt;const nut=Math.min(1,V.t/.9),r=V.t-1.05;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);
 for(const [i,s] of [0,.3,.62].entries())if(V.t>=s&&V.k===i){V.k++;SFX.play('crack')}if(r>0&&V.k===3){V.k=4;SFX.play('shatter');ndVe()}
 for(const m of V.S){const t=Math.max(0,r-m.d*.5),a=1-Math.max(0,t-.5)/.7;if(a<=0)continue;g.save();g.globalAlpha=Math.min(1,a);g.translate(m.x+m.vx*K*t,m.y+m.vy*K*t+520*K*t*t);g.rotate(m.q*t);const z=1-.25*Math.min(1,t);g.scale(z*Math.cos(Math.min(1.3,t*Math.abs(m.q)*.7)),z);g.translate(-m.x,-m.y);
  g.beginPath();g.moveTo(...m.T[0]);g.lineTo(...m.T[1]);g.lineTo(...m.T[2]);g.closePath();g.save();g.clip();g.drawImage(V.sn,0,0);g.fillStyle='rgba(225,240,255,'+m.s*Math.min(1,nut*.25+t*2)+')';g.fillRect(m.x-w,m.y-h,w*2,h*2);g.restore();
  const hien=nut*1.25-Math.hypot(m.x-V.cx,m.y-V.cy)/Math.max(w,h)*1.4;if(hien>0){g.lineWidth=1.4*K;g.strokeStyle='rgba(240,250,255,'+Math.min(.95,hien*3)+')';g.stroke()}g.restore()}
 if(r>1.75){ND.vo=null;ndV.hidden=true;ndHet()}}
function ndHet(){P.nd=20;setTimeout(()=>lthThuong(60,'Phá tan ảo cảnh'),900);P.lock=0;for(const [k,n] of [['dan-sinh-co',3],['dan-hoi-khi',3]])if(ITEMS[k])invPut(k,n);SFX.play('grand');banner.s='Tâm vững, đường mở';banner.t=3.5;saveNow();
 ndNoi([['loi','Con tỉnh lại rồi. Đó là ảo trận vi sư để lại trong nhà, chờ ngày con dẫn khí nhập thể.'],['loi','Tâm đã vững, từ nay con được ra Hoang Dã. Đi từ ven rừng trước, chớ ham vào sâu.']],()=>toast('Nhận 3 Sinh Cơ Đan, 3 Hồi Khí Đan · Hoang Dã đã mở'))}
// ===== vận linh căn: sư phụ cho xem đoạn phim chín thuộc tính trên lôi đài, rồi người chơi tự thử =====
const ND_LC=[['kim','Kim quang phủ thân, da thịt cứng hơn'],['moc','Sinh khí nuôi thân, tự hồi Sinh Lực'],['thuy','Dòng nước bao quanh, nuốt bớt lực đánh'],['hoa','Đòn đánh bùng lửa, thiêu đốt kẻ địch'],['tho','Dựng tường đất chắn trước mặt'],['loi','Sấm sét theo đòn, đánh tê liệt'],['bang','Hơi lạnh thấm vào, làm chậm và đóng băng'],['quang','Ánh sáng chói lòa, địch đánh trượt'],['am','Bóng tối ăn mòn, địch yếu dần']],ND_LT=2.3;
const ndPh=ndEl('ndPh','<i></i><i></i><p></p><button>Bỏ qua ▸</button>');
ndPh.querySelector('button').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();eatClick();if(ND.ph==='lc'&&!ND.den)ndHetPhim()});
function ndDen(f,xong){ND.den={t:0,f,xong,k:0};P.lock=1;ndMan.className='';ndMan.style.background='rgba(0,0,0,0)';ndMan.hidden=false}
function ndDenTick(dt){const D=ND.den;D.t+=dt;const t=D.t;if(t>=.7&&!D.k){D.k=1;D.f()}ndMan.style.background='rgba(0,0,0,'+Math.max(0,Math.min(1,t<.9?t/.7:1-(t-.9)/.7)).toFixed(2)+')';if(t>=1.6){ND.den=null;ndMan.hidden=true;P.lock=0;if(D.xong)D.xong()}}
function ndLinhCan(){ndNoi([['loi','Khí đã nhập thể. Từ hôm nay con là tu sĩ Luyện Khí.'],['loi','Linh căn không chỉ để hấp thu linh khí. Luyện Khí Sơ Kỳ, dù mới Tầng 1, cũng đã có thể vận linh khí <b>bao bọc thân thể</b>.'],['loi','Mỗi thuộc tính một vẻ khác nhau. Nhắm mắt lại, vi sư cho con xem.']],()=>ndDen(()=>{ndVao('lc');ND.pt=0;ND.pi=-1;ndPh.lastChild.textContent='Bỏ qua ▸';ndPh.lastChild.className='';P.x=ND_W*.47;P.y=ND_H*.56;LP.x=P.x;LP.y=P.y;cam.x=P.x+45;cam.y=P.y-75;P.eqG=EQUIP[2];ndPh.hidden=false;document.body.classList.add('ndphim')}))}
function ndPhim(dt){const b=BOARS[0];if(!b)return;P.mp=ST.mp;P.sp=99;P.hp=ST.hp;P.x=ND_W*.47;P.y=ND_H*.56;P.dir='right';b.x=P.x+(ND.pi>=0&&ND_LC[ND.pi]&&ND_LC[ND.pi][0]==='tho'?205:88);b.y=P.y;if(ND.den&&!ND.den.k)return;P.lock=0;
 ND.pt+=dt;const i=Math.floor(ND.pt/ND_LT),t=ND.pt-i*ND_LT;if(i!==ND.pi){ndPhTat();if(i>=ND_LC.length){if(ND.den)return;ND.pt=0;ND.pi=-1;ndPh.lastChild.textContent='Tiếp tục ▸';ndPh.lastChild.className='xong';return}ND.pi=i;ND.pe=0;const [k,s]=ND_LC[i],co=P.root.el.includes(k);ndPh.children[2].innerHTML='<img src="'+withVer('assets/elements/'+k+'.png')+'" alt=""><b style="color:'+ELI[k].c+'">'+ELI[k].n+'</b> '+s+(co?'<em>Linh căn của con</em>':'')}
 const k=ND_LC[i][0],lan=(n,v)=>t>=v&&!(ND.pe&n)&&(ND.pe|=n);
 if(lan(1,.25)){const e=elBar.querySelector('[data-k='+k+']');if(e){e.classList.add('tap');setTimeout(()=>e.classList.remove('tap'),220)}SFX.play('absorb');spark(P.x,P.y-60,ELI[k].c,12,90,.8,30);if(k==='tho'){ES.thoCd=0;ES.wall={x:P.x+100,y:P.y,side:1,t:0,hp:THO_HP,st:'rise'};shake(3,.2);dust(P.x+100,P.y-2,10,0,0,90,1.2);SFX.play('fall')}else EL[k]=1}
 if(k==='tho')return;if(lan(2,.75)||lan(4,1.25))attack();
 if(lan(8,1.5)){B=b;const cy=b.y-40;if(k==='loi'){fxPlay('loi',2,b.x,b.y-150,340,.55);shake(5,.25);SFX.play('hitH');b.par=.7}else if(k==='bang'){b.frz=b.frz0=.75;SFX.play('hit')}else if(k==='quang')b.blind=.75;else if(k==='am')amAdd(b,3);else if(k==='kim')ES.kimHit=.4;else if(k==='thuy'){ES.thuyHit=.45;ES.thuyFlip=true}else if(k==='moc'){fxPlay('moc',1,P.x,P.y-62,215,.7,{follow:1});floats.push({x:P.x,y:P.y-150,t:.8,s:'+Sinh Lực',c:'#8df0a0'})}else if(k==='hoa')fxPlay('hoa',0,b.x,cy,190,.45)}}
function ndPhTat(){for(const k in EL)delete EL[k];if(ES.wall&&ES.wall.st!=='break'){ES.wall.st='break';ES.wall.t=0}const b=BOARS[0];if(b)Object.assign(b,{burn:null,par:0,frz:0,blind:0,blImm:0,amN:0,amT:0,slow:0,ccImm:0,stun:0});P.hp=ST.hp}
function ndHetPhim(){ndDen(()=>{ndPhTat();ES.wall=null;ES.thoCd=0;FXA.length=0;ndPh.hidden=true;document.body.classList.remove('ndphim');ND.ph='tl';ND.dem=0;ND.dat=0;P.atk=P.rec=0;P.atkHeld=0;P.mp=ST.mp;P.x=ND_W*.44;P.y=ND_H*.56;LP.x=P.x;LP.y=P.y;cam.x=P.x;const b=BOARS[0];b.x=ND_W*.52;b.y=P.y;refreshStats();for(const k of elBar.children)k.classList.remove('tap')},()=>{const L=P.root.el.map(k=>ELI[k].n);
 ndNoi([['loi','Con mang linh căn <b>'+L.join(', ')+'</b>'+(P.root.el.length>8?'':', chỉ vận được '+(L.length>1?'những thuộc tính ấy':'thuộc tính ấy'))+'. Sơ Kỳ mỗi lúc vận được một thuộc tính, lên cao hơn thì vận được nhiều cùng lúc.'],['loi','Con heo kia đứng yên cho con tập. Chạm biểu tượng linh căn ở cuối màn hình, rồi đánh nó thử xem.']])})}
function ndTuThu(){if(ND.den||ND.noi)return;const b=BOARS[0];P.hp=ST.hp;if(P.mp<ST.mp*.3)P.mp=ST.mp;if(ES.wall)ND.dat=1;
 if(ND.dem>=3){ND.dem=0;ND.ph='tx';ndNoi([['loi','Tốt lắm. Vận linh căn thì hao Linh Khí từng giây, xong việc nhớ chạm lần nữa để thu lại. Thổ thì khác, mỗi lần dựng tường mới tốn.'],['loi','Mở mắt ra đi. Còn một chuyện nữa vi sư phải dặn.']],()=>ndDen(()=>{ndPhTat();ES.wall=null;ES.thoCd=0;ndVe();P.nd=7;ND.xem=0;refreshStats();saveNow()}))}}
{const _=hitBoar;hitBoar=function(d,o={}){const b=B;_(d,o);if(b&&b.ndb&&!SG&&ND.ph==='tl'&&!o.dot&&!o.el&&(Object.keys(EL).length||ND.dat))ND.dem++}}
// ===== lời dặn =====
function ndGiangTP(){const it=ITEMS[P.tp.main]||ITEMS[Object.keys(P.tp.learned)[0]];ndNoi([['loi','Đây là nơi con đặt tâm pháp chủ tu. Con đang tu <b>'+it.name+'</b>.'],['loi','Tâm pháp có bốn bậc. <b>Nhập Môn</b> phát huy 25% công hiệu, <b>Tiểu Thành</b> 50%, <b>Đại Thành</b> 75%, <b>Viên Mãn</b> đủ 100% và mở thêm năng lực riêng.'],['loi','Sách cũng chia phẩm. Hoàng Giai Hạ Phẩm học được ngay, Trung Phẩm chờ Tầng 4, Thượng Phẩm chờ Tầng 7, Huyền Giai phải tới Trúc Cơ.'],['loi','Ngồi tu luyện thì tâm pháp tự tiến dần. '+it.name+' còn tiến nhanh hơn khi '+it.def.src+'.'],['loi','Muốn nhanh nữa thì bấm <b>Bế Quan</b>: đổi tuổi thọ lấy lĩnh ngộ. Ngộ Tính càng cao thì mỗi năm ngộ được càng nhiều. Ngộ Tính của con là <b>'+NGO[ngoI()]+'</b>.'],['loi','Nhưng thọ nguyên có hạn, cạn là hết đường tu. Lên Tầng 1 rồi hãy bế quan. Giờ về Gia Viên ngồi tu luyện đi.']],()=>{P.nd=6;tpPick.hidden=true;charPanel.close();saveNow()})}
function ndGiangCS(){ndNoi([['loi','Đây là chỉ số của con. Tu vi chỉ cho phần gốc, phần còn lại con phải tự rèn.'],['loi','Đánh trúng thì rèn <b>Tay</b>, tăng Tấn Công. Chịu đòn thì rèn <b>Lưng</b>, tăng Phòng Thủ. Chạy thì rèn <b>Chân</b>, tăng Tốc Độ. Còn bốn chỗ nữa, tới <b>Trung Kỳ</b> vi sư sẽ chỉ.'],['loi','Mỗi tầng tu vi mở thêm một mức rèn. Chưa rèn tới đỉnh mà đã lên tầng thì phần thiếu <b>mất luôn</b>, sau này không bù được.'],['loi','Vì vậy khi tu vi đầy mà thân thể còn thiếu, con sẽ không tự lên tầng. Nút <b>Đột Phá</b> hiện ra, trong đó ghi rõ còn thiếu chỗ nào. Chớ vội, phải giữ vững căn cơ.']],()=>{ND.xem=1})}
// ===== mỗi khung hình =====
ndQ.querySelector('button').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();eatClick();if(!ND.chac){ND.chac=3;e.target.textContent='Chạm lần nữa';return}ND.chac=0;ndBo()});
function ndBo(){if(ND.vo||ND.mo||ND.den)return;ND.theo=0;TD.thoi();ndPh.hidden=true;for(const k in EL)delete EL[k];ES.wall=null;document.body.classList.remove('ndphim');if(ndMong())ndVe();P.nd=99;P.ctr=0;P.lock=0;ND.noi=null;for(const e of [ndN,ndT,ndC,ndD,ndTro,ndMan,ndQ,nvH,cgP])e.hidden=true;document.getElementById('c').style.filter='';toast(P.lv<1?'Đã bỏ qua hướng dẫn. Đạt Tầng 1 thì ra được Hoang Dã, Lão Thủ Thư vẫn còn một cuốn tâm pháp tặng bạn':'Đã bỏ qua hướng dẫn');saveNow()}
function ndTick(dt){
 if(!ndChay()&&!ND.vo){if(!ndQ.hidden)ndQ.hidden=true;if(!ndTro.hidden)ndTro.hidden=true;return}
 if(P.nd<20&&P.lv>=2){ndBo();return}
 if(ND.chac>0&&(ND.chac-=dt)<=0){ND.chac=0;ndQ.querySelector('button').textContent='Bỏ qua'}
 const n=P.nd,yen=!ND.noi&&ndT.hidden&&ndC.hidden&&!P.lock;
 if(n===0&&yen&&RT.st==='done'){P.nd=1;setMed(0);if(!invN('thu-su-phu'))invPut('thu-su-phu',1)}
 else if(n===1&&yen&&!FD.to)ndThu(()=>{P.nd=2;saveNow();toast('Thư đã cất trong Nhẫn Trữ Vật, mở ra đọc lại lúc nào cũng được')});
 else if(n===2&&(Object.keys(P.tp.learned).length||ndSach().length))P.nd=4;
 else if(n===4&&Object.keys(P.tp.learned).length){P.nd=5;saveNow()}
 else if(n===5&&!ND.noi&&!tpPick.hidden&&!cpKin())ndGiangTP();
 else if(n===6&&P.lv>=1){P.nd=6.5;ND.xem=0;setMed(0);saveNow()}
 else if(n===6.5&&!ndMong()&&yen&&!ND.den&&NTP.hidden&&!NT.q&&!NT.g&&cpKin()&&!FD.to&&P.ko<=0&&!ndMoKhac()&&(ND.cho=(ND.cho||0)-dt)<=0)ndLinhCan();
 else if(n===7&&!ND.noi&&NTP.hidden&&!ND.den){if(!ND.xem&&!cpKin()&&!$('cpChar').hidden)ndGiangCS();else if(ND.xem&&cpKin()){P.nd=8;ND.cho=1.6;saveNow()}}
 else if(n===8&&!ndMong()&&!ND.mo&&!ND.vo&&yen&&cpKin()&&!FD.to&&P.ko<=0&&!ndMoKhac()&&(ND.cho=(ND.cho||0)-dt)<=0)ndNgat();
 // choáng → tối → mở mắt
 if(ND.mo){ND.mo+=dt;const t=ND.mo,c=document.getElementById('c');if(t<2.6){c.style.filter='blur('+(2+Math.sin(t*5)*1.6+t*1.4).toFixed(1)+'px)';ndMan.style.background='rgba(0,0,0,'+Math.min(1,Math.max(0,(t-.7)/1.7)).toFixed(2)+')'}
  else if(ND.ph===''){c.style.filter='blur(4px)';ndVao();ndMan.style.background='none';ndMan.className='mat'}
  if(t>=2.6){const k=t-3.2,m=k<0?0:k<.7?Math.sin(k/.7*3.14)*.35:k<1?0:Math.min(1,(k-1)/1.1);ndMan.style.setProperty('--m',(m*52).toFixed(1)+'%');c.style.filter=k<1.4?'blur('+(4-Math.max(0,k)*2.8).toFixed(1)+'px)':'';if(k>2.2){ND.mo=0;ndMan.hidden=true;c.style.filter='';P.lock=0;ndNoi([['ta','Lại là lôi đài này? Rõ ràng ta vừa còn đứng trong sân nhà.'],['loi','Phía trước có yêu thú. Mở Nhẫn Trữ Vật, cầm vũ khí lên đã. Kiếm nhanh, thương dài, chọn món nào cũng được.']])}}}
 if(ndMong()&&!ND.mo&&!ND.noi){if(ND.ph==='vk'&&EQUIP[2]&&cpKin()){ndNoi([['loi','Khoan đánh. Trước hết phải biết né.'],['loi','Con heo chọn hướng nào, đất hiện <b>vệt đỏ</b> hướng ấy. Bước ngang ra khỏi vệt đỏ, hoặc bấm <b>Phóng</b> đúng lúc nó lao tới.'],['loi','Né được 5 lần là qua, trúng 3 lần thì làm lại.']],()=>{ndGapHeo('ne');ndHieu('ne')})}
  else if(ND.ph==='danh'&&P.ko>0&&P.ko<.9){P.ko=0;P.hp=ST.hp;ndNoi([['loi','Ngã thì đứng dậy, đây chỉ là ảo cảnh. Thấy vệt đỏ thì tránh, nó khựng lại thì đánh. Làm lại nào.']],()=>{ndGapHeo('danh');ndHieu('danh')})}
  else if(ND.ph==='tan'){ND.t+=dt;if(ND.t>1.3&&!ND.vo){charPanel.close();P.lock=1;ndVo()}}}
 if(n>=20&&n<99)nvTick(dt,yen);
 if(ND.den)ndDenTick(dt);if(ND.ph==='lc')ndPhim(dt);else if(ND.ph==='tl')ndTuThu();
 if(ndMong()&&P.med)setMed(0);
 if(ND.vo)return;
 // dòng nhiệm vụ, vòng sáng quanh nút
 const an=!!ND.noi||!ndT.hidden||!ndC.hidden||!!ND.mo||P.nd<2||P.nd===8&&!ndMong()||P.nd===6.5&&ND.ph!=='tl'||!!ND.den||ND.ph==='tan'||P.nd>=99,b=an?{t:''}:ndBuoc();ND.d=an?null:b.d;setHid(ndQ,an||!b.t||!cpKin()||ndMoKhac());if(!ndQ.hidden){setTxt(ndQ.firstChild,ndMong()?'Ảo cảnh':P.nd>=70?C4_TEN[70]:P.nd>=60?C4_TEN[60]:P.nd>=40?'Căn Cơ Vững Như Núi':P.nd>=20?'Bước Chân Đầu Tiên':'Nhập Đạo');setCls(ndQ,'di',!!b.d);setCls(ndQ,'dang',!!ND.theo);setTxt(ndQ.children[1],b.t)}setHid(ndD,an||ND.ph!=='ne');
 const N=an||P.lock?null:b.n;setHid(ndTro,!N);if(N){const r=N.e.getBoundingClientRect(),k=Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+','+Math.round(r.height)+N.s;if(k!==ND.st){ND.st=k;const d=r.top>innerHeight*.55,x=Math.max(74,Math.min(innerWidth-74,r.left+r.width/2));ndTro.className=d?'tren':'';ndTro.style.cssText='left:'+(r.left-5)+'px;top:'+(r.top-5)+'px;width:'+(r.width+10)+'px;height:'+(r.height+10)+'px;--x:'+(x-r.left+5)+'px';ndTro.lastChild.textContent=N.s}}else ND.st=''}
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(!SG){ndTick(dt);if(ND.vo)ndVoVe(Math.min(.05,dt||.016))}}}
// mũi tên chỉ chỗ cần tới
{const _=drawFxTop;drawFxTop=function(){_();const d=ND.d;if(!d||SG||P.lock||P.nd>=99)return;const dx=d[0]-P.x,dy=d[1]-P.y,n=Math.hypot(dx,dy),nh=Math.sin(t0*5)*6,ve=(x,y,a)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(-10,-15);ctx.lineTo(-3,0);ctx.lineTo(-10,15);ctx.closePath();ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(40,24,4,.85)';ctx.stroke();ctx.fillStyle='#ffd76a';ctx.fill();ctx.restore()};
 if(d[0]>VIEW.x0+30&&d[0]<VIEW.x1-30&&d[1]>VIEW.y0+190&&d[1]<VIEW.y1)ve(d[0],d[1]-(scene==='town'&&P.nd===2?205:70)+nh,Math.PI/2);else if(n>90)ve(P.x+dx/n*(92+nh),P.y-50+dy/n*(78+nh),Math.atan2(dy,dx))}}
