// THÁP THÍ LUYỆN của tông môn: leo từng tầng đánh yêu thú trên lôi đài, mở tới tầng 240, tổng 999 tầng. Tầng cao nhất đi theo nhân vật, mỗi tầng chỉ thưởng lần đầu.
// Tầng 1-120: mười tầng một bậc Luyện Khí, tầng chia hết cho 10 là boss. Tầng 121-240: ba mươi tầng một kỳ Trúc Cơ, boss ở 150, 180, 210, 240.
// Cảnh 'thap' có bầy yêu thú riêng (mineSwap tráo), không rơi đồ, gục ở đây không mất gì. Yêu thú từng tầng cố định theo số tầng.
// Rương: 0 Cổ Đồng, 1 Bích Ngọc, 2 Hắc Long. Nâng hỏng thì tụt một bậc, Cổ Đồng hỏng thì mất. Kết quả tính sẵn theo nhân vật, tầng, lần thử nên tải lại game cũng không đổi.
// Ở nhân vật: P.thap={m tầng cao nhất,r:{tầng:[bậc,số lần đã nâng]}}. Máy chủ: tha/{uid}/{ô} {m,ten,lv,nh,nv,at} luật chỉ cho tăng.
const THP={k:0,st:'',t:0,tab:'leo',lai:0,R:{},luc:0,loi:'',gui:0,cho:'',hoi:''},THP_MAX=240,THP_HET=999,THP_K=1.5,THP_W=3864,THP_H=1935,THP_RN=['Rương Cổ Đồng','Rương Bích Ngọc','Rương Hắc Long'],THP_LEN=[.5,.1];
SC_NAME.thap='Tháp Thí Luyện';SO_CANH.push('thap');
P.thap={m:0,r:{}};SAVE_P.push('thap');{const _=saveApply;saveApply=function(d){P.thap={m:0,r:{}};_(d);const o=P.thap;if(!o||typeof o!=='object')P.thap={m:0,r:{}};P.thap.m=Math.max(0,Math.min(THP_MAX,P.thap.m|0));if(!P.thap.r||typeof P.thap.r!=='object')P.thap.r={}}}
{const _=saveData;saveData=function(...a){const d=_(...a);if(d&&d.sc==='thap'){d.sc='home';d.x=null}return d}}
// số ngẫu nhiên cố định theo chữ
const thpHat=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);return((h^h>>>16)>>>0)/4294967296};
// ===== mỗi tầng có gì =====
const THP_SP=['heo','soi','xa','vuon','cao','nhen','coc','dieu','bao','qua','da'];
function thpTang(k){const tc=k>120?1:0,g=tc?Math.floor((k-121)/30):0,L=tc?12:Math.ceil(k/10),v=tc?(k-121)%30+1:(k-1)%10+1,boss=v===(tc?30:10),n=boss?1:tc?(v>22?3:v>10?2:1):v>6?3:v>3?2:1,sp=[];
 for(let i=0;i<n;i++){const A=THP_SP.filter(s=>!sp.includes(s)&&(s!=='qua'||n===1&&!boss&&!tc||tc));sp.push(A[thpHat('t'+k+'.'+i)*A.length|0])}return {k,tc,g,L,v,boss,n,sp,lt:tc?200+100*g:10*L,ten:tc?'Trúc Cơ '+PHASES[g]:'Luyện Khí Tầng '+L}}
function thpTha(T){const X=THP_W/2,M=[];T.sp.forEach((sp,i)=>{const x=X+(i-(T.n-1)/2)*330,y=1060+(T.n>2&&i===1?-70:0),b=tcMake(sp,x,y,'thap');if(T.tc&&b.g&&b.g.m.length>1){for(const q of b.g.m)if(q!==b){const j=BOARS.indexOf(q);if(j>=0)BOARS.splice(j,1)}b.g.m=[b]}const nhom=b.g&&b.g.m.includes(b)?b.g.m:[b];if(T.tc){tcUp(b);ltSet(b,T.g)}else for(const q of nhom)setBoarLv(q,T.L);for(const q of nhom)if(!M.includes(q))M.push(q)});
 // đông con thì từng con yếu bớt, boss thì máu dày và to hơn
 const h=T.boss?(T.tc?1.8:3.2):[1,1,T.tc?.85:.92,T.tc?.7:.82][T.n],a=T.boss?(T.tc?1.3:1.4):[1,1,T.tc?.95:1,T.tc?.85:.95][T.n];
 for(const q of M){q.max=q.hp=Math.max(1,Math.round(q.max*h));if(q.khM)q.kh=q.khM=Math.round(q.khM*h);q.atk=Math.max(1,Math.round(q.atk*a));q.canh=1;q.khongRoi=1;q.chayR=1;q.hid=0;q.fin=.8;q.st='idle';q.tm=1;if(T.boss){q.thb=1;if(!T.tc)q.sc=(q.sc||1)*1.35}}}
{const _=bName;bName=b=>b&&b.thb&&!b.to?'Phản Tổ · '+_(b):_(b)}
// ===== vào, ra =====
const thpO=()=>scene==='thap',thpCo=()=>tmcO()&&TMC.ds.some(o=>o.k==='thap'&&o.d);
function thpVao(k){if(FD.to||P.lock||!tmgCo()||DU||SG)return;if(!thpCo()&&!thpO())return;if(k>P.thap.m+1||k<1||k>THP_MAX)return;if(P.ko>0)return;if(P.med)setMed(0);TD.thoi();thpDong();THP.k=k;THP.st='vao';goScene('thap')}
function thpDau(){const T=thpTang(THP.k);BOARS.length=DROPS.length=YG.length=0;YP.length=YZ.length=YL.length=0;TCX.length=0;if(typeof UB!=='undefined')UB.length=UZ.length=UG.length=0;P.x=THP_W/2;P.y=1380;P.dir='up';if(!THP.z){THP.z=zoom;zoom=Math.min(zoom,.72)}LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;floats=[];TGT.b=null;TGT.t=0;TGT.lock=0;
 P.hp=ST.hp;P.mp=ST.mp;P.sp=spMax();P.kh=khMax();P.ko=P.hurt=P.dash=P.atk=P.skill=0;P.ks=null;P.dots=null;P.safe=1.6;P.lock=0;thpTha(T);THP.st='danh';THP.t=0;thpKq.hidden=true;banner.s='Tầng '+T.k+(T.boss?' · Boss':'');banner.t=2.6;SFX.play(T.boss?'voidOpen':'grand')}
{const _=switchScene;switchScene=function(to){
 if(to==='thap'){const ve=TMC.ve;_('home');TMC.ve=ve;mineSwap('home','thap');scene='thap';W=THP_W;H=THP_H;thpDau();return}
 if(scene==='thap'){BOARS.length=0;mineSwap('thap','home');scene='home';W=HW;H=HH;THP.st='';if(THP.z){zoom=THP.z;THP.z=0}THP.k=0;thpKq.hidden=true;P.ko=P.hurt=0;P.dots=null;P.safe=3;P.hp=Math.max(P.hp,Math.round(ST.hp*.5));if(to==='tong'&&!tmgCo())to='home';_(to);if(to==='tong'){const o=TMC.ds.find(o=>o.k==='thap'&&o.d);if(o){P.x=LP.x=o.x*TSC;P.y=LP.y=(o.y+30)*TSC;P.dir='down';cam.x=P.x;cam.y=P.y-55;tmcLuoi()}}return}
 _(to)}}
const thpRa=()=>{if(!thpO()||FD.to)return;thpKq.hidden=true;P.lock=0;goScene('tong')};
// ===== sàn đài =====
const THP_TRU=[[607,1000,92,48],[1968,1000,92,48],[778,566,66,34],[1796,566,66,34]];
function thpDi(x,y){x/=THP_K;y/=THP_K;if(y<566||y>1000)return false;const u=(y-535)/475,l=748-235*u,r=1828+235*u;return x>l&&x<r&&!THP_TRU.some(t=>((x-t[0])/t[2])**2+((y-t[1])/t[3])**2<1)}
{const _=drawWildGround;drawWildGround=function(...a){if(!thpO())return _(...a);const im=tmcAnh('dai');ctx.fillStyle='#20282c';ctx.fillRect(VIEW.x0,VIEW.y0,VIEW.x1-VIEW.x0,VIEW.y1-VIEW.y0);if(!im)return;ctx.imageSmoothingEnabled=true;ctx.drawImage(im,0,0,THP_W,THP_H);
 for(const t of THP_TRU){const x=t[0]*THP_K,y=(t[1]-118)*THP_K,f=.55+.2*Math.sin(t0*5+t[0]);glow('90,255,200',x,y,150,120,f*.5)}}}
{const _=visObjs;visObjs=function(){const o=_();if(thpO())for(const b of BOARS)if(b.thb&&!b.to&&b.st!=='dead'&&!(b.tk&&b.tk.to==='hien')){const S=430*(b.tc?1.1:1),sp=tcSp(b);ptI(sp);o.push({y:b.y-3,f:()=>ptO(sp,1,b.x,b.y+14+Math.sin(t0*1.5)*6,S,.34+.07*Math.sin(t0*2.2))})}return o}}
{const _=drawWildHerbs;drawWildHerbs=function(...a){if(!thpO())_(...a)}}{const _=updateWildHerbs;updateWildHerbs=function(...a){if(!thpO())_(...a)}}
{const _=spawnDrops;spawnDrops=function(...a){if(!thpO())_(...a)}}{const _=nqSu;nqSu=function(ev,...a){if(!(ev==='giet'&&thpO()))_(ev,...a)}}   // yêu thú trong tháp không rơi đồ, không tính nhiệm vụ săn
{const _=mapBg;mapBg=function(){if(!thpO())return _();const im=tmcAnh('dai');return im?{img:im,k:THP_K}:null}}{const _=mapMarks;mapMarks=function(){return thpO()?[['⚔️','Lôi đài',THP_W/2,1180,'Hạ hết yêu thú để qua tầng']]:_()}}
{const _=taiRieng;taiRieng=function(c){return c==='thap'?[taiAnh(()=>(tmcAnh('dai'),TMC_ANH.dai))]:_(c)}}
// ===== thắng, thua =====
function thpThang(){const k=THP.k,T=thpTang(k),moi=k>P.thap.m;THP.st='xong';THP.moi=moi;if(moi){P.thap.m=k;lthThuong(T.lt,'Tháp tầng '+k);if(T.boss)P.thap.r[k]=[k>=150?1:0,0];gdLuuThap();thpGui()}SFX.play('ascend');thpKqVe()}
const gdLuuThap=()=>{saveNow();clDay()};
function thpThua(){THP.st='thua';P.ko=0;P.hp=ST.hp;P.dots=null;P.safe=99;BOARS.length=0;YP.length=YZ.length=YL.length=0;thpKqVe()}
{const _=updateMinimap;updateMinimap=function(dt){_(dt);dt=dt||.016;if(SG)return;setHid(thpX,!(thpO()&&THP.st==='danh'&&!FD.to&&!P.lock));if(!thpO()){if(!thpKq.hidden)thpKq.hidden=true;if(!thpP.hidden&&(P.lock||!thpCo()))thpDong();return}
 setTxt($('mmName'),'Tầng '+THP.k);if(FD.to)return;if(THP.st==='xong'||THP.st==='thua'){P.safe=3;return}if(THP.st!=='danh')return;THP.t+=dt;
 for(let i=BOARS.length-1;i>=0;i--){const b=BOARS[i];if(b.st==='dead'){if(b.ft>1.5){BOARS.splice(i,1);for(let j=YG.length-1;j>=0;j--)if(YG[j].m.includes(b)){YG[j].m=YG[j].m.filter(q=>q!==b);if(!YG[j].m.length)YG.splice(j,1)}}continue}
  b.hx=b.x;b.hy=b.y;b.back=0;if(THP.t>1.5&&/^(idle|move|hide|fear)$/.test(b.st)&&P.ko<=0&&!stealthOn()){b.st='chase';b.hid=0}}
 if(P.hp<=0&&P.ko>0){if(P.ko<1.6)thpThua();return}
 if(THP.t>1&&!BOARS.some(b=>b.st!=='dead'&&!b.fake))thpThang()}}
// ===== rương =====
const thpNang=(k,r)=>thpHat([SAVE.made,k,r[1],'nang'].join('|'))<THP_LEN[r[0]];
function thpNangR(k){const r=P.thap.r[k];if(!r||r[0]>1)return;const ok=thpNang(k,r);r[1]++;if(ok)r[0]++;else if(r[0]>0)r[0]--;else delete P.thap.r[k];gdLuuThap();return ok?1:P.thap.r[k]?-1:-2}
function thpDo(k,b){const T=thpTang(k),s=T.tc?16+4*T.g:T.L,R=(a,c)=>a+(Math.random()*(c-a+1)|0),p=a=>a[Math.random()*a.length|0],L=[[STONE_ID,[50,150,1200][b]*s]],add=(id,n=1)=>id&&ITEMS[id]&&L.push([id,n]);
 if(b===0){add('ch-thach',R(4,8));add(nqDan(T.tc,1),T.tc?1:2)}
 else if(b===1){add('ch-thach',R(12,20));add(nqDan(T.tc,2),3);add(PHU_CO(T.tc?2:1,R(0,1)));if(T.tc)add(kdtTC());else add(KP_BOOK(T.L>6?'Trung':'Hạ'))}
 else{add('ch-thach',R(50,70));add('ho-khi-phu',3);add(KP_BOOK(T.tc||T.L>6?'Thượng':'Trung'));add('tb-'+(T.tc?p(['hac','huyet','loan']):'lang')+'-'+p(FG_P)+'-'+(T.tc&&Math.random()<.7?2:3));add(nqDan(T.tc,2),5);add(PHU_CO(T.tc?2:1,R(2,3)),2)}
 return L}
function thpMoR(k){const r=P.thap.r[k];if(!r)return [];delete P.thap.r[k];const L=thpDo(k,r[0]);for(const [id,n] of L){if(id===STONE_ID)lthThuong(n,THP_RN[r[0]]);else if(ITEMS[id].gear&&!ITEMS[id].inst)invPut(gearMake(id),n);else invPut(id,n)}gdLuuThap();charPanel.refresh();SFX.play('ascend');return L}
// ===== xếp hạng =====
function thpGui(){if(!clCo()||CL.u!==MANG.uid||!SAVE.slot||SAVE.nk||!(P.thap.m>0))return;const nv=dhNv(),s=nv+'.'+P.thap.m;if(THP.cho===s)return;THP.cho=s;MANG.T.dat('tha/'+MANG.uid+'/'+SAVE.slot,{m:P.thap.m,ten:bbeSach(P.name).slice(0,16),lv:P.lv,nh:nhKhoa(P.nh)||'',nv,at:MANG.T.gio()}).then(()=>{THP.luc=0}).catch(e=>{if(!clLuat(e))THP.cho=''})}
async function thpDoc(){if(!clCo()||THP.dang||Date.now()-THP.luc<3e4)return;THP.dang=1;try{THP.R=await clHan(MANG.T.lay('tha'),12000)||{};THP.loi='';THP.luc=Date.now()}catch(e){THP.loi=clLuat(e)?'Máy chủ chưa có luật của tháp. Dán luật mới rồi vào lại game.':mangLoi(e);THP.luc=Date.now()-2e4}finally{THP.dang=0;thpVe()}}
function thpHang(tong){const L=[];for(const u in THP.R)if(!tong||TMG.tv[u])for(const o in THP.R[u]||{}){const q=THP.R[u][o];if(q&&q.m>0&&typeof q.ten==='string')L.push({m:Math.min(THP_HET,q.m|0),ten:bbeSach(q.ten).slice(0,16)||'?',lv:Math.max(0,Math.min(16,q.lv|0)),nh:nhKhoa(q.nh)||'',at:q.at||0,toi:u===MANG.uid&&+o===SAVE.slot})}return L.sort((a,b)=>b.m-a.m||a.at-b.at)}
// ===== bảng tháp =====
const thpEl=(id,h)=>{const e=document.createElement('div');e.id=id;e.hidden=true;e.innerHTML=h;document.body.appendChild(e);return e};
const thpP=thpEl('thpP','<div class="k"><div class="d"><h2>Tháp Thí Luyện</h2><button class="x" aria-label="Đóng">✕</button></div><div class="g"><div class="t"></div><div class="n"><div class="l"></div></div></div></div>'),thpKq=thpEl('thpKq','');
const thpX=document.createElement('button');thpX.id='thpX';thpX.hidden=true;thpX.innerHTML='<b>🚪 Rời tháp</b>';document.getElementById('ctxB').appendChild(thpX);tapBtn(thpX,()=>{if(!THP.chac||THP.chac<performance.now()){THP.chac=performance.now()+3000;setTxt(thpX.firstChild,'Chắc chắn rời?');setTimeout(()=>setTxt(thpX.firstChild,'🚪 Rời tháp'),3000);return}thpRa()});
function thpMo(tab){if(!started||P.lock||!tmgCo())return;for(const h in held)held[h]=0;TD.thoi();THP.tab=tab||'leo';THP.hoi=THP.bao='';THP.lai=0;thpP.hidden=false;thpGui();thpDoc();thpVe()}
function thpDong(){if(thpP.hidden)return;thpP.hidden=true;eatClick()}
const thpHinh=b=>'<i class="rg" style="background-image:url('+withVer('assets/maps/ruong.webp')+');background-position:0 '+(b*33.333)+'%"></i>';
const thpTa=T=>T.boss?'Boss '+T.ten+', huyết mạch phản tổ':T.n+' yêu thú '+T.ten;
function thpTheR(k){const r=P.thap.r[k],b=r[0];return '<div class="c"><div class="a2">'+thpHinh(b)+'</div><div class="s"><b>'+THP_RN[b]+'</b><span>Boss tầng '+k+'</span><small>'+(b>1?'Bậc cao nhất':'Nâng lên '+THP_RN[b+1]+': '+THP_LEN[b]*100+'%. Hỏng thì '+(b?'tụt về '+THP_RN[b-1]:'mất rương'))+'</small></div>'+(b<2?'<button data-nang="'+k+'" class="phu">'+(THP.hoi==='n'+k?'Chắc chắn?':'Nâng '+THP_LEN[b]*100+'%')+'</button>':'')+'<button data-mo="'+k+'" class="go">Mở</button></div>'}
function thpVe(){if(!thpKq.hidden)thpKqVe();if(thpP.hidden)return;const K=THP.tab,m=P.thap.m,rk=Object.keys(P.thap.r).filter(k=>P.thap.r[k]),th=[['leo','Leo tháp'],['ruong','Rương'],['tong','Hạng trong tông'],['het','Hạng máy chủ']].map(a=>'<button data-k="'+a[0]+'" class="'+(a[0]===K?'on':'')+'">'+a[1]+(a[0]==='ruong'&&rk.length?'<em>'+rk.length+'</em>':'')+'</button>').join(''),e=thpP.querySelector('.t');if(e._h!==th){e._h=th;e.innerHTML=th}
 let h='';if(K==='leo'){if(!P.root)h='<p>Khai mở linh căn rồi mới vào tháp được.</p>';else{const k=m+1;if(k<=THP_MAX){const T=thpTang(k);h='<div class="c to"><div class="so"><small>Tầng</small><b>'+k+'</b></div><div class="s"><b>'+(T.boss?'Tầng boss':'Tầng kế tiếp')+'</b><span>'+thpTa(T)+'</span><small>Qua tầng nhận 💎 '+T.lt+(T.boss?' và một '+THP_RN[k>=150?1:0]:'')+'</small></div><button data-vao="'+k+'" class="go">Vào tháp</button></div>'}else h='<div class="c to"><div class="so"><small>Tầng</small><b>241</b></div><div class="s"><b>Cửa tầng 241 đóng kín</b><span>Chờ ngày Kim Đan xuất thế. Tháp cao 999 tầng.</span></div></div>';
   if(m>0){const l=THP.lai||m,T=thpTang(l);h+='<h3>Đánh lại tầng đã qua, không có thưởng</h3><div class="c"><button data-lai="-10">−10</button><button data-lai="-1">−</button><div class="s giua"><b>Tầng '+l+'</b><small>'+thpTa(T)+'</small></div><button data-lai="1">+</button><button data-lai="10">+10</button><button data-vao="'+l+'" class="phu">Vào</button></div>'}
   h+='<p class="gc">Vào mỗi tầng đều đầy máu, dùng được đan, phù, trận. Gục thì ra cửa tháp, không mất gì.</p>'}}
 else if(K==='ruong')h=(THP.bao?'<p class="bao">'+THP.bao+'</p>':'')+(rk.length?rk.map(thpTheR).join(''):THP.bao?'':'<p>Chưa có rương nào. Hạ boss ở mỗi tầng mốc thì được một rương.</p>');
 else if(!clCo())h='<p>Đăng nhập Google để xem bảng xếp hạng.</p>';else if(THP.loi)h='<p>'+THP.loi+'</p>';else{const A=thpHang(K==='tong'),me=A.findIndex(q=>q.toi);h=A.length?'<h3>'+(me>=0?'Bạn đang hạng '+(me+1)+' trên '+A.length:'Bạn chưa có tên, qua tầng 1 là được ghi')+'</h3>'+A.slice(0,50).map((q,i)=>'<div class="c hg'+(q.toi?' toi':'')+'"><u class="h'+(i<3?i+1:'')+'">'+(i+1)+'</u><div class="a"><img data-nh="'+q.nh+'" src="'+(nhAv(q.nh)||withVer('assets/ui/avatar-default.png'))+'" alt=""></div><div class="s"><b>'+svEsc(q.ten)+'</b><span>'+realmName(q.lv)+'</span></div><span class="r">Tầng '+q.m+'</span></div>').join(''):'<p>'+(THP.luc?'Chưa ai vượt tầng nào.':'Đang đọc bảng xếp hạng…')+'</p>'}
 const l=thpP.querySelector('.l');if(l._h!==h){const y=l._k===K?l.scrollTop:0;l._h=h;l._k=K;l.innerHTML=h;l.scrollTop=y}}
function thpKqVe(){const k=THP.k,T=thpTang(k),ok=THP.st==='xong',r=P.thap.r[k],h='<div class="o"><h2>'+(ok?'Qua tầng '+k:'Dừng bước ở tầng '+k)+'</h2><p>'+(ok?THP.moi?'Nhận 💎 '+T.lt:'Tầng này đã qua từ trước nên không có thưởng':'Dưỡng sức rồi lên lại, tầng đã qua vẫn còn đó')+'</p>'+(THP.bao?'<p class="bao">'+THP.bao+'</p>':'')+(ok&&r?thpTheR(k):'')+'<div class="n2"><button data-b="ra">Ra tháp</button>'+(ok?k<THP_MAX?'<button data-b="len" class="go">Lên tầng '+(k+1)+'</button>':'':'<button data-b="lai" class="go">Đánh lại</button>')+'</div></div>';if(thpKq.hidden){THP.bao='';THP.hoi='';thpKq.hidden=false;for(const q in held)held[q]=0;eatClick();return thpKqVe()}if(thpKq._h!==h){thpKq._h=h;thpKq.innerHTML=h}}
function thpBam(e){const b=e.target.closest('button');if(!b||b.disabled)return 0;const D=b.dataset;
 if(D.nang){if(THP.hoi!=='n'+D.nang){THP.hoi='n'+D.nang;THP.bao='';SFX.play('step')}else{THP.hoi='';const r=thpNangR(D.nang);SFX.play(r>0?'ascend':'shatter');THP.bao=r>0?'<b class="t">Nâng thành công: '+THP_RN[P.thap.r[D.nang][0]]+'!</b>':r===-1?'<b class="x2">Nâng hỏng, tụt về '+THP_RN[P.thap.r[D.nang][0]]+'</b>':'<b class="x2">Nâng hỏng, rương vỡ tan</b>'}thpVe();return 1}
 if(D.mo){THP.hoi='';const L=thpMoR(D.mo);THP.bao='Nhận: '+L.map(([i,n])=>(i===STONE_ID?'💎 '+n.toLocaleString('vi'):ITEMS[i].name+(n>1?' ×'+n:''))).join(', ');thpVe();return 1}return 0}
for(const E of [thpP,thpKq]){E.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target===thpP){e.preventDefault();thpDong()}});for(const k of ['keydown','keyup'])E.addEventListener(k,e=>{e.stopPropagation();if(e.key==='Escape')thpDong()})}
thpP.addEventListener('click',e=>{if(thpBam(e))return;const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;if(b.className==='x')return thpDong();SFX.play('step');if(D.k){THP.tab=D.k;THP.bao='';if(D.k==='tong'||D.k==='het')thpDoc();return thpVe()}if(D.lai){THP.lai=Math.max(1,Math.min(P.thap.m,(THP.lai||P.thap.m)+ +D.lai));return thpVe()}if(D.vao)thpVao(+D.vao)});
thpKq.addEventListener('click',e=>{if(thpBam(e))return;const b=e.target.closest('button');if(!b)return;SFX.play('step');if(b.dataset.b==='ra')return thpRa();if(b.dataset.b==='len')THP.k=Math.min(THP_MAX,THP.k+1);eatClick();thpDau()});
