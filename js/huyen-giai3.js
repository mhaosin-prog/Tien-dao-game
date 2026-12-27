// HUYỀN GIAI TRUNG PHẨM: bấm một lần để bật, có sẵn mấy thức; mỗi lần bấm tiếp tung một thức. Đi lại, đánh thường bình thường trong lúc bật.
// Bát Hoang Liệt Quyền 4 thức · Thất Tinh Trảm Nguyệt 7 thức · Long Du Tứ Hải 4 thức. Tổng trúng đủ: 1000% khi Nhập Thể, 715% khí trắng, 1200% Dung Linh.
// Chưa tung chỉ có khí thế quanh người. Hết giờ còn thức thì tự thu, trả 60% Linh Khí của phần chưa dùng.
const HT_T=12,HT_LV=15,HT_HUYET=6,HT_TAM={'bat-hoang':440,'that-tinh':470,'long-du':640},HT_HE=[1.8,2.1,2.5],HT_RONG=[1.9,2.2,2.5];
let HTS=null;   // {k,d,i,id,n,c,t,m,moc:[[x,y],…]} · c: đã tung mấy thức · moc: chỗ các thức trước (hố, sao)
let HTD=null;   // đang lướt tới mục tiêu {x0,y0,x1,y1,t,T}
const htMp=()=>Math.round(nhMp()*4.5),htCo=()=>!HGS&&KPR.some(e=>e.k==='hg'&&HT[e.hk]&&e.t<2)&&!KPR.some(e=>e.k==='hg'&&!HT[e.hk]&&e.t-(e.no||0)<1.7);
for(const d of [
 {k:'bat-hoang',n:'Bát Hoang Liệt Quyền',w:['Bát','Hoang','Liệt','Quyền'],wt:'quyen',ic:96,ink:'#ffd8c0',eff:'4 thức. Ba thức đầu lướt tới mục tiêu, một quyền vỡ đất ×180%, ×210%, ×250%, để lại hố. Thức cuối đấm vào lòng đất ×240%, cự quyền trồi lên từ mọi hố ×120%',desc:'Một quyền nứt một phương. Bốn quyền, tám cõi hoang đều vỡ.'},
 {k:'that-tinh',n:'Thất Tinh Trảm Nguyệt',w:['Thất','Tinh','Trảm','Nguyệt'],wt:'kiem',ic:97,ink:'#e0e4ff',eff:'7 thức. Sáu thức đầu chớp tới từng mục tiêu, chém chéo ×100% và để lại một ngôi sao. Thức bảy nối đủ bảy sao, vầng trăng kiếm chém xuống ×400%',desc:'Sáu kiếm điểm sao, kiếm thứ bảy mượn trăng làm lưỡi.'},
 {k:'long-du',n:'Long Du Tứ Hải',w:['Long','Du','Tứ','Hải'],wt:'thuong',ic:94,ink:'#ffe0b0',eff:'4 thức. Ba thức đầu mỗi thức phóng một con rồng tự lượn qua bầy ×190%, ×220%, ×250%. Thức cuối bốn rồng quấn lại ×200% rồi cùng bổ xuống ×140%',desc:'Thương ra như rồng rời vực, bốn biển đều là chỗ dạo chơi.'}]){
 d.hg=2;d.grade='Huyền Giai Trung Phẩm';d.minLv=HT_LV;d.huyet=HT_HUYET;d.cd=45;d.rg=HT_TAM[d.k];d.price=150000;d.T=.5;Object.defineProperty(d,'mp',{get:htMp,enumerable:true});const it=kpItem(d);
 it.type='Công Pháp Huyền Giai · '+WT_N[d.wt];it.icon='assets/items/book-huyen.webp';it.sell=15000;it.sub=[['Vũ khí',WT_N[d.wt]],['Cảnh giới cần','Trúc Cơ Hậu Kỳ'],['Lĩnh ngộ tốn','🩸 '+HT_HUYET+' Tổ Huyết'],['Hồi chiêu',d.cd+' giây, tính từ lúc bật'],['Uy lực','1000% khi Nhập Thể · 715% khí trắng · 1200% khi Dung Linh'],['Số thức',HT[d.k]+' thức, dùng trong '+HT_T+' giây']];
 it.desc=d.desc+' Chiêu đổi theo hệ đang Nhập Thể. Bấm một lần để bật, mỗi lần bấm tiếp tung một thức. Thức chưa dùng được trả lại 60% Linh Khí.';
 KPX[d.k]={ev:[],fn(){},sp:()=>null,rg:d.rg};KP_EV[d.k]=[];KP_AIM[d.k]=['pos',d.rg,130]}
subBadgeReady(kpBooks);
// sách: chỉ yêu thú phản tổ Đỉnh Phong rơi, 15% (chưa có bộ Trung Phẩm nào thì 30%)
function htRoi(b){if((b.tg||0)<3)return;const A=KPS.filter(i=>i.def.hg===2),N=A.filter(i=>!(i.id in P.kp.learned)&&!invN(i.id));if(!N.length||Math.random()>.15*(N.length===A.length?2:1))return;const W=N.filter(i=>i.def.wt===wType()),it=W.length&&Math.random()<.6?W[0]:N[(Math.random()*N.length)|0];DROPS.push({id:it.id,n:1,x:b.x,y:b.y+6,vx:RA(-60,60),vy:30,z:0,vz:420,t:0});floats.push({x:b.x,y:b.y-210,t:3,s:'Huyền Giai Trung Phẩm: '+it.name+'!',c:'#ffd070',big:1})}
// ===== bật, tung thức, thu =====
const htHe=()=>{const n=NH&&NH.t>=NT_LE?NH:null;return [n?n.k:'',n&&n.k2||'']};
function htBat(i,d,id){
 if(paused||P.lock||P.hvS||P.hvb||P.nhG>0||P.ko>0||P.hurt>0||P.ks||P.dash>0||FD.to||HGS)return;if(duKhoa()||acKhoa(3))return;if(!FIGHT()){toast('Nơi yên ổn, không cần vận Huyền Giai');return}
 if(d.wt!==wType()){toast(d.n+' cần '+WT_N[d.wt]+(d.wt==='quyen'?' · tháo vũ khí ra':' · trang bị '+WT_N[d.wt]));return}if(P.fly||P.flh>0){toast('Đang ngự kiếm, hạ xuống mới vận được Huyền Giai');return}
 if((KCD[d.k]||0)>0){toast(d.n+' đang hồi, chờ '+Math.ceil(KCD[d.k])+' giây');return}const m=d.mp;if(P.mp<m){toast('Linh Khí không đủ (cần '+m.toLocaleString('vi')+')');return}
 P.mp-=m;setMed(0);KCD[d.k]=ADM&&ADM.cd?0:d.cd*(kpStage(id)===4?.85:1);const E=htHe();for(const e of ['',...E])hgI(d.k,e);if(d.k==='long-du')for(const e of E)hgI('ba-vuong',e);
 HTS={k:d.k,d,i,id,n:HT[d.k],c:0,t:0,m,moc:[],da:new Map(),cho:.25,E0:null};const c=HG_C[E[0]||'trang'];hgTen(d.n,'Trung Phẩm · '+HT[d.k]+' thức · '+hgHe(E),c);SFX.play('voidOpen');SFX.play('perfect');shake(6,.5);kpWave(P.x,P.y-4,230,c,{lw:15});kpWave(P.x,P.y-4,130,'#ffffff',{lw:8});dust(P.x,P.y,14,0,0,170,2);if(coDich())duGui('hb',d.k,E[0],E[1],EQUIP[2]||'')}
function htXong(vi){const S=HTS;if(!S)return;HTS=null;if(SG)return;const du=S.n-S.c;if(du>0&&vi){P.mp=Math.min(ST.mp,P.mp+Math.round(S.m*.6*du/S.n));floats.push({x:P.x,y:P.y-170,t:1.5,s:vi+', trả lại Linh Khí của '+du+' thức',c:'#cfe8ff'})}if(coDich())duGui('hd')}
// chọn mục tiêu: kẻ đang khoá, nếu không thì kẻ ít bị thức này chém nhất rồi tới gần nhất
function htMuc(S,man){const T=HT_TAM[S.k];if(man&&man.dist){const x=P.x+Math.cos(man.a)*man.dist,y=P.y+Math.sin(man.a)*man.dist;return {x,y}}
 if(TGT.lock&&TGT.b&&TGT.b.st!=='dead'&&!TGT.b.hid&&Math.hypot(TGT.b.x-P.x,TGT.b.y-P.y)<T*1.1)return TGT.b;let r=null,m=1e9;for(const b of BOARS){if(b.st==='dead'||b.hid)continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d>T)continue;const q=d+(S.k==='that-tinh'?(S.da.get(b)||0)*300:0);if(q<m){m=q;r=b}}return r}
function htDuong(x,y){const D=Math.hypot(x-P.x,y-P.y),c=(x-P.x)/(D||1),s=(y-P.y)/(D||1);let ok=0,ho=0;for(let r=8;r<=D;r+=8){if(walkOK(P.x+c*r,P.y+s*r,0)&&P.x+c*r>50&&P.x+c*r<W-50&&P.y+s*r>80&&P.y+s*r<H-50){ok=r;ho=0}else if((ho+=8)>90)break}return [P.x+c*ok,P.y+s*ok]}
function htTung(man){const S=HTS;if(!S||S.cho>0||P.ko>0||P.hurt>0||P.lock||P.hvS||P.hvb||duKhoa()||acKhoa(3))return;if(P.fly||P.flh>0){toast('Đang ngự kiếm, hạ xuống mới tung được');return}
 const E=htHe(),b=htMuc(S,man),cuoi=S.c===S.n-1,V_=D8.indexOf(P.dir)*Math.PI/4;let x=b?b.x:P.x+Math.cos(V_)*260,y=b?b.y:P.y+Math.sin(V_)*200;if(b&&b.st)S.da.set(b,(S.da.get(b)||0)+1);const a=Math.atan2(y-P.y,x-P.x),x0=P.x,y0=P.y;P.dir=hg2Huong(a);P.atk=0;P.dash=0;P.rec=0;P.ks=null;setMed(0);
 if(S.k!=='long-du'){const D=Math.hypot(x-P.x,y-P.y),g=S.k==='bat-hoang'?62:cuoi?1e9:-70;   // quyền dừng sát trước mặt, kiếm chớp ra sau lưng
  if(D-g>16){const [x1,y1]=htDuong(P.x+Math.cos(a)*(D-g),P.y+Math.sin(a)*(D-g));HTD={x0,y0,x1,y1,t:0,T:S.k==='bat-hoang'?.15:.09};P.safe=Math.max(P.safe||0,.3)}}
 S.cho=S.k==='that-tinh'?.2:S.k==='long-du'?.34:.42;htRa(S,S.c,x0,y0,x,y,a,E);kpAddExp(S.id,(cuoi?2:1)*ngoF());if(coDich())duGui('hc',S.k,S.c,soR(x0),soR(y0),soR(x),soR(y),soR3(a),E[0],E[1]);
 hgTen(cuoi?S.d.n+' · Tuyệt':S.d.n,'Thức '+(S.c+1)+' / '+S.n+' · '+hgHe(E),HG_C[E[0]||'trang']);S.c++;if(S.c>=S.n)htXong()}
// sinh một thức (cả mình lẫn bóng đối thủ)
function htRa(S,th,x0,y0,x,y,a,E){const cuoi=th===HT[S.k]-1,e={k:'hg',hk:S.k,ht:1,th,cuoi,t:0,x,y,x0,y0,a,E,m:(E[0]?1:HG_TRANG)*(E[1]?HG_DL:1),tu:0,n:{},hits:new Map(),moc:S.moc.slice(),step:HG_STEP[S.k],draw:HG_VE[S.k],g:HG_DAT[S.k],q:Math.random()};
 if(SG)SG.nh=S.k;if(S.k==='that-tinh'&&!cuoi)S.moc.push([x,y]);if(S.k==='bat-hoang'){S.moc.push([x,y]);e.moc.push([x,y])}if(cuoi)for(const o of KPR)if(o.ht&&o.hk===S.k&&!o.tat)o.tat=o.t+(S.k==='that-tinh'?.75:1.6);
 if(S.k==='long-du')rongSinh(e,cuoi);KPR.push(e);e.km=kpDmgMul(S.k);e.kbs=1;HGP={k:S.k,t:S.k==='that-tinh'?.3:.5,q:S.k==='bat-hoang'?cuoi?{k:'hau-tho',t:.5,T:.95}:{k:'bach-quyen',t:(th%2?2:3)+.01,T:9}:S.k==='that-tinh'?cuoi?{k:'thien-loi',t:.6,T:1.4}:{k:'doan-khong',t:2.01,T:9}:{k:'ba-vuong',t:3.01,T:9}};SFX.play('swing',S.k==='bat-hoang'?.8:1.2);if(cuoi)SFX.play('perfect')}
function htTick(dt){const D=HTD;if(D&&!SG){D.t+=dt;const u=Math.min(1,D.t/D.T);P.x=D.x0+(D.x1-D.x0)*u;P.y=D.y0+(D.y1-D.y0)*u;P.moving=false;P.safe=Math.max(P.safe||0,.12);if(u>=1||P.ko>0)HTD=null}
 const S=HTS;if(!S)return;S.t+=dt;if(S.cho>0)S.cho-=dt;if(SG){if(S.t>HT_T+3||P.ko>0)HTS=null;return}
 if(P.ko>0||!FIGHT()||FD.to||P.lock||wType()!==S.d.wt){htXong();return}if(S.t>=HT_T){htXong('Hết khí thế');return}if(S.hen&&S.cho<=0){const m=S.hen;S.hen=0;htTung(m===1?undefined:m)}}
{const _=updateKP;updateKP=function(dt){htTick(dt);return _(dt)}}
{const _=switchScene;switchScene=function(to){HTS=null;HTD=null;for(let i=KPR.length-1;i>=0;i--)if(KPR[i].k==='hg')KPR.splice(i,1);return _(to)}}
{const _=kpCast;kpCast=function(i,man){const id=P.kp.eq[i],d=id&&ITEMS[id]&&ITEMS[id].def;if(SG||!d)return _(i,man);
 if(d.hg===2){if(!started)return;if(HTS){if(HTS.k===d.k){if(HTS.cho>0)HTS.hen=man||1;else htTung(man)}else toast('Đang vận '+HTS.d.n)}else htBat(i,d,id);return}
 if(d.hg&&HTS){toast('Đang vận '+HTS.d.n+', còn '+(HTS.n-HTS.c)+' thức');return}return _(i,man)}}
{const _=updateKPBtns;updateKPBtns=function(){_();KB.forEach((b,i)=>{const id=P.kp.eq[i],d=id&&ITEMS[id].def,on=!!(HTS&&d&&d.k===HTS.k),v=on?String(HTS.n-HTS.c):'';if(on){setCls(b,'treo',true);setCls(b,'dis',false);setVar(b,'--cd','0.000')}if(b._th!==v){b._th=v;const t=b.querySelector('.th')||b.insertBefore(Object.assign(document.createElement('b'),{className:'th'}),b.lastChild);t.textContent=v;t.hidden=!v}if(on){const g=b.querySelector('.gi');if(g)setTxt(g,'')}})}}
{const _=hgNhan;hgNhan=function(e){const k=e[0];if(k!=='hb'&&k!=='hc'&&k!=='hd')return _(e);if(k==='hd'){HTS=null;return}const N=(i,a=-1e5,b=1e5)=>soSo(e[i],a,b,0),L=v=>EL_KEYS.includes(v)&&v!=='vo'?v:'',d=KPD[e[1]],id='kp-'+e[1];if(!d||d.hg!==2||!(id in P.kp.learned))return;
 const moi=E=>{HTS={k:d.k,d,i:0,id,n:HT[d.k],c:0,t:0,m:0,moc:[],da:new Map(),cho:0,E0:E};for(const q of ['',...E])hgI(d.k,q)};
 if(k==='hb'){if(d.wt!==wType()){const v=e[4]||null;if(v&&!(ITEMS[v]&&/^[a-z0-9-]{2,40}$/.test(v)))return;EQUIP[2]=v;syncWeapon()}P.ks=null;moi([L(e[2]),L(e[3])]);SFX.play('voidOpen');return}
 const th=N(2,0,HT[d.k]-1)|0,E=[L(e[8]),L(e[9])];if(!HTS||HTS.k!==d.k)moi(E);const S=HTS;if(th<S.c)return;S.E0=E;S.c=th+1;P.ks=null;P.atk=P.dash=0;htRa(S,th,N(3),N(4),N(5),N(6),N(7,-7,7),E);if(S.c>=S.n)HTS=null}}
// ===== rồng: đầu tự bẻ lái theo mục tiêu, thân nối theo vết đầu =====
function rongSinh(e,cuoi){e.R=[];const n=cuoi?4:1;for(let i=0;i<n;i++){const g=cuoi?i*Math.PI/2+e.a:0,x=cuoi?e.x+Math.cos(g)*330:e.x0,y=cuoi?e.y+Math.sin(g)*330*.7:e.y0;e.R.push({x,y,a:cuoi?g+2:e.a+(e.th%2?.75:-.75),v:[[x,y]],g,i,lat:cuoi?1:Math.cos(e.a)<0?-1:1,A:0})}}
function rongTick(e,dt){for(const r of e.R){
  if(e.cuoi){const u=Math.min(1,e.t/.95),q=330*(1-u*.72)*(e.t>.95?Math.max(0,1-(e.t-.95)/.16):1),z=r.g+7.6*u*u+3*u;r.x=e.x+Math.cos(z)*q;r.y=e.y+Math.sin(z)*q*.7-nvE(u)*190*(e.t>.95?Math.max(0,1-(e.t-.95)/.16):1)}
  else{let b=null,m=1e9;if(e.t<1.6)each(o=>{if(e.hits.get(o)||o.hid)return;const d=Math.hypot(o.x-r.x,o.y-r.y);if(d<m&&d<700){m=d;b=o}});const w=b?Math.atan2(b.y-r.y,b.x-r.x):r.a;let q=w-r.a;q=Math.atan2(Math.sin(q),Math.cos(q));const lai=(m<170?11:6)*dt;r.a+=Math.max(-lai,Math.min(lai,q))+Math.sin(e.t*9)*1.5*dt;const v=(m<170?620:780)*dt;r.x+=Math.cos(r.a)*v;r.y+=Math.sin(r.a)*v*.86;
   each(o=>{if(!e.hits.get(o)&&Math.hypot(o.x-r.x,(o.y-r.y)*1.2)<85+boarR(o)*.6){e.hits.set(o,1);hgNo(e,0,0,0,HT_RONG[e.th]||1.9,{chi:o,to:1,kb:14,stun:.5});hitStop(.05);shake(7,.22);SFX.play('hitH');kpWave(o.x,o.y-30,150,hgMau(e),{lw:10,L:.35});kpBurst(hgHat(e.E[0]),o.x,o.y-34,16,460,{r:40});tcCrk(o.x,o.y,80,r.a)}})}
  const V_=r.v,L=V_[0];if(Math.hypot(L[0]-r.x,L[1]-r.y)>9)V_.unshift([r.x,r.y]);if(V_.length>95)V_.length=95}}
// vẽ rồng bằng các lát hẹp cắt ngang thân, mỗi lát xoay theo vết: đầu · thân · đuôi
function rongVe(e,r,el,A,S,dai){const im0=hgI('long-du',el);if(A<=0||!im0.complete||!im0.naturalWidth)return;const im=tuNho(im0),N_=im===im0?HG_N:HG_N/2,V_=r.v,cao=e.cuoi?0:52+10*Math.sin(e.t*7),bu=tuNhe()?30:20;if(V_.length<3)return;
 // điểm trên vết, cách đầu s
 let i=0,di=0,seg=Math.hypot(V_[0][0]-r.x,V_[0][1]-r.y),px=r.x,py=r.y;const diem=s=>{while(di+seg<s&&i<V_.length-1){di+=seg;px=V_[i][0];py=V_[i][1];i++;seg=Math.hypot(V_[i][0]-px,V_[i][1]-py)}const u=seg>0?Math.min(1,(s-di)/seg):0;return [px+(V_[i][0]-px)*u,py+(V_[i][1]-py)*u]};
 let tong=Math.hypot(V_[0][0]-r.x,V_[0][1]-r.y);for(let j=1;j<V_.length;j++)tong+=Math.hypot(V_[j][0]-V_[j-1][0],V_[j][1]-V_[j-1][1]);const T=Math.min(dai,tong-4),Dd=S*.46,Du=S*.95;if(T<20)return;
 ctx.save();ctx.globalAlpha=A*(el?1:.85);const P_=[];let h=[r.x,r.y];for(let s=bu;s<=T;s+=bu){const q=diem(s);P_.push([(h[0]+q[0])/2,(h[1]+q[1])/2,Math.atan2(h[1]-q[1],h[0]-q[0]),s-bu/2]);h=q}
 const M=ctx.getTransform();for(let j=P_.length-1;j>=0;j--){const [x,y,a,s]=P_[j];if(tuNgoai(x,y-cao,S*.3))continue;const con=T-s;let c,sx;if(con<Du&&T>Du*.6){c=2;sx=Math.max(0,Math.min(.97,con/Du))}else{if(s<Dd*.5)continue;c=1;sx=1-((s/S)%1)}
   const w=bu/S*1.35,x_=Math.max(0,Math.min(1-w,sx-w/2));ctx.save();ctx.translate(x,y-cao);ctx.rotate(a);if(r.lat<0)ctx.scale(1,-1);ctx.drawImage(im,(c+x_)*N_,.12*N_,w*N_,.8*N_,-bu*.675,-S*.394,bu*1.35,S*.8);ctx.restore()}
 const k=P_[0];if(k){ctx.translate(r.x,r.y-cao);ctx.rotate(k[2]);if(r.lat<0)ctx.scale(1,-1);ctx.drawImage(im,0,.02*N_,N_-1,.94*N_,-S*.6,-S*.494,S,S*.94)}ctx.restore()}
// ===== sát thương =====
Object.assign(HG_STEP,{
 'bat-hoang'(e,dt){hgLan(e,'a',.16,()=>{const R=e.cuoi?250:165+12*e.th;hgNo(e,e.x,e.y,R,e.cuoi?2.4:HT_HE[e.th]||1.8,{to:1,kb:e.cuoi?20:30,stun:e.cuoi?1:.5});e.no2=e.t;if(e.cuoi)hgChan(e,300,17);else{hitStop(.07);shake(9+e.th*2,.35);SFX.play('hitH');SFX.play('crack');kpWave(e.x,e.y-4,R*1.5,hgMau(e),{lw:13});kpBurst(hgHat(e.E[0]),e.x,e.y-26,26,560,{r:70});kpBurst('da',e.x,e.y-16,12,520,{r:70});if(typeof tcBreak==='function')tcBreak(e.x,e.y,R*.6)}});
  if(e.cuoi)hgLan(e,'b',.62,()=>{const dau=new Set();for(const [x,y] of e.moc){each(b=>{if(!dau.has(b)&&Math.hypot(b.x-x,(b.y-y)*1.32)<215+boarR(b)*.6){dau.add(b);hgNo(e,0,0,0,1.2,{chi:b,kb:26,stun:.4})}});kpWave(x,y-4,260,hgMau(e,1),{lw:12,L:.5});kpBurst(hgHat(e.E[0]),x,y-30,16,620,{r:60})}shake(13,.5);SFX.play('voidBurst')});
  return e.t<(e.tat||(e.cuoi?5.4:HT_T))},
 'that-tinh'(e,dt){if(!e.cuoi){hgLan(e,'a',.08,()=>{hgNo(e,e.x,e.y,115,1,{to:e.th%3===2,kb:4,stun:.35});hitStop(.03);shake(4,.14);SFX.play('hit',1+.06*e.th);kpBurst(hgHat(e.E[e.th%2&&e.E[1]?1:0]),e.x,e.y-34,12,420,{r:24})});return e.t<(e.tat||HT_T)}
  hgLan(e,'n',.5,()=>{hgNo(e,e.x,e.y,310,4,{to:1,kb:36,stun:1,mot:1});for(const [x,y] of e.moc)hgNo(e,x,y,170,4,{to:1,kb:20,stun:1,mot:1});hgChan(e,320,18);for(const [x,y] of e.moc){kpWave(x,y-20,150,hgMau(e,1),{lw:9,L:.45});kpBurst('sao',x,y-40,8,380,{r:20})}});return e.t<5.6},
 'long-du'(e,dt){if(e.t<(e.cuoi?1.12:2.4))rongTick(e,dt);if(!e.cuoi)return e.t<2.4;
  for(let i=0;i<4;i++)hgLan(e,'q'+i,.2+i*.2,()=>{hgNo(e,e.x,e.y,250,.5,{kb:1,stun:.35});shake(4,.15);SFX.play('hit',.8+.1*i)});if(e.t<1)each(b=>{if(b.boss||b.ng)return;const dx=e.x-b.x,dy=e.y-b.y,D=Math.hypot(dx,dy);if(D<330&&D>30){const ox=b.x,oy=b.y;b.x+=dx/D*170*dt;b.y+=dy/D*170*dt;resolve(b,ox,oy,1)}});
  hgLan(e,'n',1.1,()=>{hgNo(e,e.x,e.y,290,1.4,{to:1,kb:40,stun:.9});e.no2=e.t;hgChan(e,310,18)});return e.t<6}});
// ===== vẽ mặt đất =====
Object.assign(HG_DAT,{
 'bat-hoang'(e){if(!e.no2)return;const u=e.t-e.no2,L=e.tat||(e.cuoi?5.4:HT_T),A=Math.min(1,(L-e.t)/1.2)*(e.cuoi||u<3?1:.72);hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),(e.cuoi?640:350+50*e.th)*nvE(u/.2),q*A,{ay:.62,fx:(e.th+i)%2,sang:.14+.1*Math.sin(t0*5)}))},
 'that-tinh'(e){if(!e.cuoi){const L=e.tat||HT_T,A=Math.min(1,e.t*4,(L-e.t)*3);ctx.save();ctx.globalAlpha=.5*A;ctx.strokeStyle=hgMau(e);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y,34,20,0,0,7);ctx.stroke();ctx.restore();return}
  const Q=[...e.moc,[e.x,e.y]],v=Math.min(1,e.t/.32),A=hgTan(e.t,.9,1.4);if(A>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(const [w,c,a] of [[9,hgMau(e),.45],[2.6,'#ffffff',.95]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=a*A;ctx.beginPath();const n=(Q.length-1)*v;ctx.moveTo(Q[0][0],Q[0][1]-120);for(let i=1;i<=Math.ceil(n);i++){const u=Math.min(1,n-i+1),p=Q[i-1],q=Q[i];ctx.lineTo(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-120)}ctx.stroke()}ctx.restore()}
  if(e.t>.5){const u=e.t-.5;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),680*nvE(u/.2),q*hgTan(u,3.9,5),{ay:.66,fx:i,sang:.14+.12*Math.sin(t0*5)}))}},
 'long-du'(e){if(!e.no2)return;const u=e.t-e.no2;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),660*nvE(u/.2),q*hgTan(u,3.7,4.8),{ay:.64,fx:i,sang:.14+.12*Math.sin(t0*5)}))}});
// ===== vẽ chiêu =====
Object.assign(HG_VE,{
 'bat-hoang'(e){const t=e.t,c=Math.cos(e.a),s=Math.sin(e.a);if(t<.17&&!e.cuoi){const u=t/.16,x=e.x0+(e.x-e.x0)*u,y=e.y0+(e.y-e.y0)*u;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,0,x+c*20,y-54+s*20,330+30*e.th,q*Math.min(1,u*4),{r:e.a,fy:i?c>=0:c<0,sang:.3}))}
  if(e.no2){const u=t-e.no2;if(!e.cuoi){if(u<.62)hgHai(e.E,(el,q,i)=>hgO(e.hk,el,1,e.x,e.y+6,(430+50*e.th)*(.6+.4*nvE(u/.16)),q*hgTan(u,.3,.62),{ay:.66,fx:i,sang:.35*hgTan(u,.04,.3)}))}
   else{if(u<1.05)hgHai(e.E,(el,q,i)=>hgO(e.hk,el,2,e.x,e.y+40,680,q*hgTan(u,.7,1.05),{ay:.93,fx:i,sy:.2+.85*nvE(u/.2),sang:.3*hgTan(u,.1,.5)}));const v=t-.62;if(v>=0&&v<.8)for(let j=0;j<e.moc.length-1;j++){const [x,y]=e.moc[j];hgHai(e.E,(el,q,i)=>hgO(e.hk,el,2,x,y+24,400,q*hgTan(v,.45,.8),{ay:.93,fx:(i+j)%2,sy:.2+.85*nvE(v/.16),sang:.25}))}}}},
 'that-tinh'(e){const t=e.t;if(!e.cuoi){if(t<.34)hgHai(e.E,(el,q,i)=>hgO(e.hk,el,0,e.x,e.y-46,300*(.7+.4*nvE(t/.12)),q*hgTan(t,.14,.34),{r:(e.q-.5)*1.1,sang:.45}));
   const L=e.tat||HT_T,A=Math.min(1,(t-.12)*5,(L-t)*3);if(A>0){const z=(e.tat?1+.5*Math.max(0,1-(L-t)/.75):1)*(86+5*Math.sin(t0*4+e.th));hgHai(e.E,(el,q,i)=>hgO(e.hk,el,1,e.x,e.y-120-6*Math.sin(t0*2+e.th),z,A*q,{r:Math.sin(t0*.8+e.th)*.16,sang:.3}))}return}
  if(t<.52){const v=Math.max(0,(t-.12)/.38),q=v*v,y=e.y-60-760*(1-q);if(v>0){glow(hexRgb(hgMau(e)),e.x,y,420,260,.5);hgHai(e.E,(el,al,i)=>hgO(e.hk,el,2,e.x,y-90,860,al*Math.min(1,v*4),{r:Math.PI/2+(1-q)*.5,sang:.4}))}}
  else{const u=t-.5;if(u<.5)hgHai(e.E,(el,al,i)=>hgO(e.hk,el,2,e.x,e.y-120,860*(1+.12*u),al*hgTan(u,.12,.5),{r:Math.PI/2,sang:.5*hgTan(u,.02,.3)}));if(u<.45){hgHai(e.E,(el,al,i)=>hgO(e.hk,el,0,e.x,e.y-50,720*(.7+.4*nvE(u/.14)),al*hgTan(u,.15,.45),{sang:.4}))}}},
 'long-du'(e){const t=e.t;for(const r of e.R){const A=e.cuoi?Math.min(1,t*5)*hgTan(t,1.05,1.22):Math.min(1,t*6)*hgTan(t,1.75,2.35),k=e.E[1]?r.i%2||!e.cuoi&&e.th%2?1:0:0;rongVe(e,r,e.E[k],A,e.cuoi?215:235,e.cuoi?620:660)}
  if(e.no2){const u=t-e.no2;if(u<.95)hgHai(e.E,(el,q,i)=>hgO('ba-vuong',el,2,e.x,e.y+34,740*(.7+.3*nvE(u/.16)),q*hgTan(u,.5,.95),{ay:.93,fx:i,sy:.3+.8*nvE(u/.16),sang:.35*hgTan(u,.05,.4)}))}}});
// ===== khí thế lúc đang bật: đốm lực quay quanh người (mỗi thức còn lại một đốm), khí bốc theo thân =====
function htKhi(tr){const S=HTS;if(!S||P.ko>0||P.hvb)return;const E=SG?S.E0||['','']:htHe(),c=HG_C[E[0]||'trang'],c2=E[1]?HG_C[E[1]]:c,A=Math.min(1,S.t*3,(HT_T-S.t)*1.5+.25),n=S.n-S.c,G=tuNhe();if(A<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 if(!tr){for(let i=0;i<(G?1:2);i++){const v=(t0*.8+i/2)%1,r=40+v*130;ctx.strokeStyle='rgba('+hexRgb(c)+','+.85*(1-v)*A+')';ctx.lineWidth=9*(1-v)+1.5;ctx.beginPath();ctx.ellipse(P.x,P.y,r,r*AC_E,0,0,7);ctx.stroke()}
  for(let i=0,m=G?9:18;i<m;i++){const v=(t0*1.3+i*.618)%1,x=P.x+(((i*37)%100)/50-1)*50*(1-.3*v),y=P.y+4-v*190,l=46*Math.sin(v*3.14);ctx.strokeStyle='rgba('+hexRgb(i%3?i%2?c:c2:'#ffffff')+','+.7*A*Math.sin(v*3.14)+')';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-l);ctx.stroke()}}
 for(let i=0;i<n;i++){const z=t0*2.4+i/n*TAU,sau=Math.sin(z)<0;if(sau===!!tr)continue;const x=P.x+Math.cos(z)*66,y=P.y-56+Math.sin(z)*24,r=n===1?14:10,q=i%2?c2:c;ctx.fillStyle='rgba('+hexRgb(q)+','+.5*A+')';ctx.beginPath();ctx.arc(x,y,r*1.9,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,'+.95*A+')';ctx.beginPath();ctx.arc(x,y,r*.62,0,7);ctx.fill();ctx.strokeStyle='rgba('+hexRgb(q)+','+.7*A+')';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(P.x,P.y-56,66,24,0,z-.7,z);ctx.stroke()}ctx.restore()}
{const _=visObjs;visObjs=function(){const o=_();if(SG)return o;const th=(q,ve)=>{if(q)o.push({y:P.y-1,f:()=>ve(()=>htKhi(0))},{y:P.y+1,f:()=>ve(()=>htKhi(1))})};th(HTS,f=>f());for(const D of soVeDS())if(D.G&&D.G.M&&D.G.s[SO_I.HTS])voi(D.G,()=>th(1,f=>voi(D.G,f)));return o}}
