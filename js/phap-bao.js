// SKILL PHÁP BẢO: nút riêng cho món đang ở ô Pháp Khí (Ấn, Chuông, Gương, Hồ Lô). Phẩm theo ô ấn, chưa khắc ô ấn thì chưa dùng được.
//  Ấn   · Phiên Thiên Ấn: giữ nút, ấn phóng to và rút mạnh Linh Khí; thả ra thì giáng xuống. Rút càng nhiều đánh càng đau, phẩm quyết định rút được bao nhiêu.
//  Chuông · Trấn Hồn Lao: úp kẻ địch vào trong, hao Linh Khí mỗi giây. Kẻ bên trong chỉ đánh được vào chuông: vỡ chuông, hoặc mình cạn Linh Khí thì thoát.
//  Gương · Nghịch Quang Kính: treo trên đầu, chỉ chịu 50% sát thương, dội lại 50%. Mòn độ bền rất nhanh.
//  Hồ Lô · Nạp Linh Hồ: tự tích linh khí, dùng thì tốn ít mà rót lại nhiều; cạn thì phải chờ tích.
// Đạo văn của món chỉ chạy theo đòn của chính nó (ấn giáng, chuông ngân, gương dội).
const PB_N={an:'Phiên Thiên Ấn',chuong:'Trấn Hồn Lao',guong:'Nghịch Quang Kính',holo:'Nạp Linh Hồ'},PB_CD={an:10,chuong:18,guong:8,holo:3},PB_TAM={an:430,chuong:430};
const AN_MAX=[0,.2,.35,.5,.7],AN_HS=[0,12,14,16,20],AN_RUT=.25,AN_ROI=.34;   // phần Linh Khí tối đa rút được · % Tấn Công cho mỗi 1% Linh Khí · tốc độ rút mỗi giây · thời gian rơi
const CH_BEN=[0,.5,.8,1.2,1.8],CH_NGAN=[0,.3,.4,.5,.7],CH_HAO=.05,CH_NANG=1.6,CH_R=110;   // độ cứng = phần Sinh Lực của mình · tiếng ngân mỗi 2 giây · hao mỗi giây · hệ số khi nhốt boss, Trúc Cơ, người
const GU_GIAY=1,GU_DON=[0,4,3.5,3,2];   // độ bền mòn mỗi giây, mỗi đòn chịu
const HL_SUC=[0,.6,.9,1.3,2],HL_TOC=[0,.0035,.0045,.006,.009],HL_TON=.02,HL_ROT=.9;   // sức chứa, tốc độ tích mỗi giây (phần Linh Khí tối đa) · tốn khi dùng · tốc độ rót mỗi giây
let PBS=null,PBV=0,LKV=[];   // PBS: trạng thái skill đang chạy {k,ph,st,t,…} · PBV: đòn đang tính là của pháp bảo
const pbCd={},pbMon=()=>{const it=EQUIP[5]&&ITEMS[EQUIP[5]],g=it&&it.gear;return g&&g.set==='phk'?it:null},pbPh=()=>{const it=pbMon();return it?vPh(it.gear):0};
const V_LON='assets/fx/pb-lon.webp',PB_MAU=['','#d8cfbf','#8ff0da','#cf9cff','#ffd84a'],PB_HANG={an:0,chuong:1,guong:2},PF=n=>pkAnh('assets/fx/pb-'+n+'.webp');
// ===== đòn của pháp bảo =====
function pbDanh(b,mul,o){const v=ST.van&&ST.van.pk,pb=B;if(b.st==='dead')return;let luc=1;if(v)for(const k in v.luc)if(P.root&&(P.root.el||[]).includes(k))luc+=v.luc[k];B=b;PBV=1;try{const r=rollDmg(mul*luc*pbNon(),1);hitBoar(r.d,Object.assign({crit:r.crit},o))}finally{PBV=0;B=pb}}
const pbQuanh=(x,y,R)=>BOARS.filter(b=>b.st!=='dead'&&!b.fake&&Math.hypot(b.x-x,(b.y-y)*1.32)<R+boarR(b)*.6);
// ===== ngắm =====
function pbNham(T,p){   // p: {len,dx,dy} khi đang kéo nút
 if(p&&p.len>22){const a=Math.atan2(p.dy,p.dx),D=T*Math.min(1,p.len/80);let x=P.x+Math.cos(a)*D,y=P.y+Math.sin(a)*D,m=85,r=null;for(const b of BOARS){if(b.st==='dead'||b.hid)continue;const d=Math.hypot(b.x-x,b.y-y);if(d<m+boarR(b)*.4){m=d;r=b}}return r?{x:r.x,y:r.y,b:r}:{x,y}}
 const on=b=>b&&b.st!=='dead'&&!b.hid&&BOARS.includes(b)&&Math.hypot(b.x-P.x,b.y-P.y)<T*1.1;if(TGT.b&&on(TGT.b))return {x:TGT.b.x,y:TGT.b.y,b:TGT.b};let r=null,m=1e9;for(const b of BOARS)if(on(b)){const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<m){m=d;r=b}}
 if(r)return {x:r.x,y:r.y,b:r};const v=V[P.dir]||[0,1];return {x:P.x+v[0]*180,y:P.y+v[1]*150}}
const anR=q=>95+240*q;   // bán kính ấn theo phần Linh Khí đã rút
// ===== dùng =====
const bqL=(A,lb)=>lb?LB_BANG.get(A):A,pbNon=()=>{const it=pbMon();return it&&it.gear.lb&&P.lv<13?.5:1};   // chưa tới Trúc Cơ mà dùng Linh Khí: nửa uy lực, hao gấp đôi
const LB_N={an:'Trấn Vực Ấn',chuong:'Luyện Hồn Lao',guong:'Vạn Tượng Kính',holo:'Thôn Thiên Hồ'};
const LB_BANG=new Map([[AN_HS,[0,18,18,19,20]],[CH_BEN,[0,1.2,1.8,2.5,3.5]],[CH_NGAN,[0,.6,.7,1,1.4]],[GU_DON,[0,3,2.5,2,1.5]],[HL_SUC,[0,1.3,2,2.8,4]],[HL_TOC,[0,.006,.009,.012,.016]]]);
let pbGiu=null;   // ngón đang giữ nút: {id,x0,y0,dx,dy,len,huy}
function pbDuoc(k){if(!started||paused||P.lock||P.ko>0||P.hvS||P.hvb||FD.to||duKhoa()||P.nhot)return false;const it=pbMon();if(!it)return false;
 if(!it.gear.o){toast('Khắc ô ấn cho '+it.name+' ở Thợ Rèn hoặc Lò Rèn thì mới dùng được');return false}
 if(gDur(it.gear)<=0){toast(it.name+' đã cạn độ bền, đem đi sửa đã');return false}
 if(k!=='holo'&&!FIGHT()){toast('Nơi yên ổn, không cần dùng '+it.name);return false}
 if(pbCd[k]>0){toast(PB_N[k]+' đang hồi, chờ '+Math.ceil(pbCd[k])+' giây');return false}return true}
function pbXong(k,cd){if(!SG){pbCd[k]=ADM&&ADM.cd?0:cd===undefined?PB_CD[k]:cd}}
function pbDung(p){const it=pbMon();if(!it)return;const k=it.gear.p,ph=vPh(it.gear);
 if(PBS){if(PBS.k!==k)return;if(k==='chuong'&&PBS.st!=='bay')chThu('thu');else if(k==='guong')guTat();return}
 if(!pbDuoc(k))return;setMed(0);
 if(k==='an'){if(P.mp<ST.mp*.05){toast('Linh Khí quá ít, ấn không nhúc nhích');return}const g=pbNham(PB_TAM.an);PBS={k,ph,lb:it.gear.lb,st:'nap',t:0,q:0,x:g.x,y:g.y};SFX.play('voidOpen');if(coDich())duGui('ka','an',ph);return}
 if(k==='chuong'){if(P.mp<ST.mp*.08){toast('Linh Khí quá ít, chuông không úp xuống được');return}const g=pbNham(PB_TAM.chuong,p);chUp(ph,g.x,g.y);if(coDich())duGui('ka','chuong',ph,soR(g.x),soR(g.y));return}
 if(k==='guong'){PBS={k,ph,lb:it.gear.lb,kho:0,st:'treo',t:0,m:0,tia:[]};SFX.play('perfect');SFX.play('absorb');kpWave(P.x,P.y-60,170,PB_MAU[ph],{lw:8});if(coDich())duGui('ka','guong',ph);return}
 const g=it.gear,co=g.lk||0;if(co<.05){toast('Hồ lô chưa tích đủ linh khí');return}if(P.mp>=ST.mp*.98){toast('Linh Khí đang đầy');return}
 P.mp-=Math.min(P.mp,ST.mp*HL_TON);PBS={k,ph,lb:it.gear.lb,st:'rot',t:0,nhan:0};SFX.play('absorb');if(coDich())duGui('ka','holo',ph)}
// ----- ấn -----
function anTha(huy){const S=PBS;if(!S||S.k!=='an'||S.st!=='nap')return;if(huy){P.mp=Math.min(ST.mp,P.mp+ST.mp*S.q*.6);PBS=null;pbXong('an',2);floats.push({x:P.x,y:P.y-165,t:1.2,s:'Thu ấn, trả lại 60% Linh Khí',c:'#cfe8ff'});if(coDich())duGui('kb','an',-1);return}
 if(S.t<.3){S.hen=1;return}S.st='roi';S.t=0;SFX.play('swing',.6);if(coDich())duGui('kb','an',soR3(S.q),soR(S.x),soR(S.y))}
function anGiang(S){const R=anR(S.q),mul=S.q*bqL(AN_HS,S.lb)[S.ph],L=pbQuanh(S.x,S.y,R);S.st='in';S.t=0;S.R=R;anIn.push({x:S.x,y:S.y,R,ph:S.ph,k:pkChinh((pbMon()||{gear:{}}).gear),t:t0,q:S.q,lb:S.lb});if(S.lb)lkVuc(S,R,mul);for(const b of L)pbDanh(b,mul,{heavy:true,kb:30,stun:.6+S.q,stop:.05});
 const c=PB_MAU[S.ph];hitStop(.06);shake(6+16*S.q,.3+.4*S.q);SFX.play('crack');SFX.play('hitH');if(S.q>.3)SFX.play('voidBurst');kpWave(S.x,S.y-4,R*1.5,c,{lw:14});kpWave(S.x,S.y-4,R*.9,'#ffffff',{lw:7});kpBurst('da',S.x,S.y-16,10+30*S.q|0,480+300*S.q,{r:R*.6});dust(S.x,S.y,16,0,0,190,2);tcCrk(S.x,S.y,R*1.05,8);if(!SG)tcBreak(S.x,S.y,R*.8)}
// ----- chuông -----
function chUp(ph,x,y){PBS={k:'chuong',ph,lb:(pbMon()||{gear:{}}).gear.lb,st:'bay',t:0,x,y,x0:P.x,y0:P.y-80,R:CH_R,L:[],ng:[],hp:1,hpM:1,ngan:1.2,rung:0};SFX.play('voidOpen')}
function chThu(kieu){const S=PBS;if(!S||S.k!=='chuong')return;for(const b of S.L)b.nhot=null;S.L=[];S.ng=[];S.st=kieu;S.t=0;const c=PB_MAU[S.ph];if(kieu==='vo'){SFX.play('shatter');SFX.play('crack');shake(8,.35);kpBurst('kim',S.x,S.y-60,30,560,{r:50});kpWave(S.x,S.y-10,220,c,{lw:12})}else SFX.play('fade');
 if(SG)return;pbXong('chuong');if(kieu==='vo'){dbWear(5,6);floats.push({x:S.x,y:S.y-190,t:1.5,s:'Chuông bị đánh vỡ thế!',c:'#ff9a7a',big:1})}else if(S.can)floats.push({x:P.x,y:P.y-165,t:1.3,s:'Cạn Linh Khí, chuông tự thu',c:'#9fd0ff'});if(coDich())duGui('kb','chuong',kieu==='vo'?1:0)}
function chMat(d){const S=PBS;if(!S||S.k!=='chuong'||S.st!=='nhot')return;S.hp-=d;S.rung=.3;SFX.play('hit',.55);floats.push({x:S.x+(Math.random()-.5)*60,y:S.y-170,t:.7,s:'🔔 -'+soR(d),c:'#ffd84a'});if(S.hp<=0)chThu('vo')}
const chNang=b=>b.boss||b.tc||b.to||b.ng;
// kẻ bị nhốt: không đi, không ra chiêu, chỉ húc vào vách chuông
{const _=updateBoar;updateBoar=function(dt){const b=B,S=b.nhot;if(!S)return _(dt);if(S.st!=='nhot'||b.st==='dead'||PBS!==S){b.nhot=null;return _(dt)}
 boarStatus(dt);if(b.st==='dead'){b.nhot=null;return}b.t+=dt;if(b.fl>0)b.fl-=dt;b.kb=0;b.st='chase';b.at=0;const r=S.R*.42,dx=b.x-S.x,dy=b.y-S.y,D=Math.hypot(dx,dy*1.3);if(D>r){const k=Math.min(1,dt*10)*(1-r/D);b.x-=dx*k;b.y-=dy*k}
 if(b.stun>0){return}b.huc=(b.huc===undefined?.5+Math.random()*.6:b.huc)-dt;b.x+=Math.sin(t0*31+b.lv)*34*dt;if(b.huc<=0){b.huc=1.1+Math.random()*.4;chMat(Math.max(1,b.atk*defMul(b.atk,ST.def)*amCut(b)))}}}
// ----- gương -----
function guTat(vi){const S=PBS;if(!S||S.k!=='guong')return;if(S.lb&&P.ko<=0)lkKinh(S);PBS=null;if(SG)return;pbXong('guong');SFX.play('fade');if(vi)floats.push({x:P.x,y:P.y-170,t:1.4,s:vi,c:'#ff9a7a'});charPanel.refresh();if(coDich())duGui('kb','guong')}
function guMon(n){const it=pbMon();if(!it)return;PBS.m+=n;if(PBS.m>=1){const k=Math.floor(PBS.m);PBS.m-=k;dbWear(5,k);if(gDur(it.gear)<=0)guTat('Gương cạn độ bền!')}}
const guCo=()=>!!PBS&&PBS.k==='guong';
{const _=hurtPlayer;hurtPlayer=function(d,x,y){if(!SG&&P.nhot&&!LTS.o)return;   // đang bị úp trong chuông của người khác: yêu thú bên ngoài không với tới
 const b=B,co=!SG&&guCo()&&!LTS.o,h=P.hp+(P.kh||0)+(P.gShield||0);_(d,x,y);if(!co)return;const mat=h-P.hp-(P.kh||0)-(P.gShield||0);if(!(mat>0))return;const S=PBS;if(!S)return;if(FIGHT()&&b&&b.st!=='dead'&&BOARS.includes(b)&&!b.ng){S.tia.push({x:b.x,y:b.y-46,t:t0});const pb=B;B=b;PBV=1;try{hitBoar(Math.max(1,Math.round(mat)),{raw:1,kb:6})}finally{PBV=0;B=pb}}if(S.lb)lkKho(S,mat);SFX.play('perfect');guMon(bqL(GU_DON,S.lb)[S.ph]);if(P.ko>0&&PBS)guTat()}}
// ----- hồ lô: tích theo thời gian, ngồi thiền tích nhanh gấp ba -----
function hlTich(dt){for(let i=0;i<1;i++){const it=pbMon();if(!it||it.gear.p!=='holo'||!it.gear.o)return;const g=it.gear,ph=vPh(g);if(PBS&&PBS.k==='holo')return;g.lk=Math.min(bqL(HL_SUC,g.lb)[ph],(g.lk||0)+bqL(HL_TOC,g.lb)[ph]*(P.med?3:1)*gDF(g)*dt)}}
// ===== mỗi khung =====
function pbTick(dt){const S=PBS;if(!SG){for(const k in pbCd)if(pbCd[k]>0)pbCd[k]-=dt;hlTich(dt)}if(!S)return;S.t+=dt;
 if(!SG){const it=pbMon();if(!it||it.gear.p!==S.k||P.ko>0||P.hvb||FD.to||S.k!=='holo'&&!FIGHT()){pbHuy();return}}
 if(S.k==='an'){if(S.st==='nap'){if(SG){const M=BOARS[0];if(M){S.x+=(M.x-S.x)*Math.min(1,dt*5);S.y+=(M.y-S.y)*Math.min(1,dt*5)}S.q=Math.min(AN_MAX[S.ph],S.q+AN_RUT*dt);if(S.t>8)PBS=null;return}
   const g=pbNham(PB_TAM.an,pbGiu),k=Math.min(1,dt*9);S.x+=(g.x-S.x)*k;S.y+=(g.y-S.y)*k;S.b=g.b;const n=Math.min(AN_RUT*dt,AN_MAX[S.ph]-S.q,P.mp/ST.mp);S.q+=n;P.mp=Math.max(0,P.mp-n*ST.mp);if(S.hen&&S.t>=.3||S.q>=AN_MAX[S.ph]-1e-4||P.mp<=1||duKhoa())anTha()}
  else if(S.st==='roi'){if(S.t>=AN_ROI)anGiang(S)}else{if(!S.cd){S.cd=1;pbXong('an')}if(S.t>.55)PBS=null}return}
 if(S.k==='chuong'){if(S.rung>0)S.rung-=dt;if(S.lb)lkChuong(S,dt);if(S.st==='bay'){if(S.t<.42)return;S.st='nhot';S.t=0;S.hpM=S.hp=Math.max(1,ST.hp*bqL(CH_BEN,S.lb)[S.ph]);const c=PB_MAU[S.ph];shake(6,.25);SFX.play('hitH',.6);SFX.play('crack');dust(S.x,S.y,14,0,0,150,2);kpWave(S.x,S.y-4,S.R*1.7,c,{lw:11});
    if(!SG){S.L=pbQuanh(S.x,S.y,S.R*.8).filter(b=>!b.ng);for(const b of S.L){b.nhot=S;b.huc=undefined}}return}
  if(S.st!=='nhot'){if(S.t>(S.st==='vo'?.6:.4))PBS=null;return}
  S.ngan-=dt;if(S.ngan<=0){S.ngan=2;const c=PB_MAU[S.ph];S.song=t0;SFX.play('hitH',.42);S.rung=.35;kpWave(S.x,S.y-50,S.R*1.4,c,{lw:7});for(const b of SG?BOARS.filter(b=>S.coM):S.L.slice())pbDanh(b,bqL(CH_NGAN,S.lb)[S.ph]*(b.ta?2:1)*(1+(S.luyen||0)),{kb:1,stun:.12});if(S.lb)lkNgan(S)}   // người bị nhốt chỉ chịu 50% đòn từ ngoài, nên tiếng ngân bù lại cho đủ
  if(SG){if(S.t>45)PBS=null;return}S.L=S.L.filter(b=>b.st!=='dead'&&b.nhot===S);S.ng=S.ng.filter(b=>b.ng&&BOARS.includes(b));
  if(!S.L.length&&!S.ng.length){if(S.t>(coDich()?1.2:.15)){const co=S.da;chThu('thu');if(!co)pbCd.chuong=Math.min(pbCd.chuong,4)}return}S.da=1;
  P.mp-=ST.mp*CH_HAO*(S.L.concat(S.ng).some(chNang)?CH_NANG:1)*(pbNon()<1?2:1)*dt;if(P.mp<=0){P.mp=0;S.can=1;chThu('thu')}return}
 if(S.k==='guong'){S.tia=S.tia.filter(q=>t0-q.t<.3);if(!SG)guMon(GU_GIAY*dt);return}
 if(SG){if(S.t>2.4)PBS=null;return}
 const g=pbMon().gear,n=Math.min(HL_ROT*dt,g.lk||0,1-P.mp/ST.mp);g.lk-=n;P.mp=Math.min(ST.mp,P.mp+n*ST.mp);S.nhan+=n;if(n<=1e-5||P.mp>=ST.mp-1){if(S.t<1.5)return;floats.push({x:P.x,y:P.y-168,t:1.4,s:'+'+soR(S.nhan*ST.mp).toLocaleString('vi')+' Linh Khí',c:'#8fd4ff',big:1});PBS=null;pbXong('holo');if(S.lb)lkRong(S);if(coDich())duGui('kb','holo',soR3(S.nhan))}}
function pbHuy(){const S=PBS;if(!S)return;if(S.k==='chuong')for(const b of S.L)b.nhot=null;PBS=null;if(!SG){pbXong(S.k,S.k==='an'&&S.st==='nap'?2:undefined);if(coDich())duGui('kb',S.k,S.k==='an'?-1:0)}}
{const _=updateGear;updateGear=function(dt){_(dt);pbTick(dt);if(LKV.length)lkTick(dt)}}
{const _=switchScene;switchScene=function(to){pbHuy();anIn.length=0;LKV=[];return _(to)}}
{const _=syncWeapon;syncWeapon=function(){_();if(!SG)pbNut()}}
// ===== đạo văn và luật nhốt trong đòn đánh =====
{const _=hitBoar;hitBoar=function(d,o={}){const b=B;if(!SG&&P.nhot)return;if(b&&b.nhot&&!PBV&&!o.dot)d=Math.max(1,Math.round(d*.5));return _(d,o)}}
// ===== đấu người: 'ka' bật · 'kb' thả, tắt · 'kc' tôi bị chuông úp trúng =====
function pbNhan(e){const N=(i,a=-1e5,b=1e5)=>soSo(e[i],a,b,0),k=e[1];
 if(e[0]==='ka'){const it=pbMon();if(!it||it.gear.p!==k)return;const ph=vPh(it.gear);if(!ph)return;if(k==='an'){const M=BOARS[0]||P;PBS={k,ph,lb:it.gear.lb,st:'nap',t:0,q:0,x:M.x,y:M.y};SFX.play('voidOpen')}else if(k==='chuong')chUp(ph,N(3),N(4));else if(k==='guong')PBS={k,ph,lb:it.gear.lb,kho:0,st:'treo',t:0,m:0,tia:[]};else PBS={k,ph,lb:it.gear.lb,st:'rot',t:0,nhan:0};return}
 const S=PBS;if(!S||S.k!==k)return;if(k==='an'){if(S.st!=='nap')return;const q=N(2,-1,1);if(q<0){PBS=null;return}S.q=Math.min(q,AN_MAX[S.ph]);S.x=N(3);S.y=N(4);S.st='roi';S.t=0}else if(k==='chuong')chThu(e[2]?'vo':'thu');else{if(k==='holo'&&S.lb){S.nhan=N(2,0,1);lkRong(S)}PBS=null}}
{const _=duNhanChung;duNhanChung=function(D,e){const k=e[1];if(k==='ka'||k==='kb'){D.cho.push(e.slice(1));return}if(k==='kc'){const S=PBS;if(S&&S.k==='chuong'&&S.st==='nhot'&&!S.ng.includes(D.b)){S.ng.push(D.b);S.da=1;if(D.free){TU.danh=D.thu=performance.now()}}return}return _(D,e)}}
{const _=duDien;duDien=function(G,e){if(e[0]==='ka'||e[0]==='kb'){if(e[1]==='trieu'){if(tp2K()==='thuong-hai')cyP().song={t:.1};return}pbNhan(e);return}return _(G,e)}}
const chGiam=D=>{const S=PBS;return !!S&&S.k==='chuong'&&S.st==='nhot'&&S.ng.includes(D.b)};
{const _=duPhaVach;duPhaVach=function(b,k){const S=PBS;if(S&&S.k==='chuong'&&S.st==='nhot'&&S.ng.includes(b)){const m={a:1,k:4,e:3.5,s:3,hc:2.5,hx:8,kb:4}[k];if(m)chMat(Math.max(1,b.atk*m*defMul(b.atk,khDef())));return}return _(b,k)}}
{const _=duChiu;duChiu=function(D,G,dt){const M=G.M;if(chGiam(D)){G.don.length=0;for(const k of ['stun','slow','par','frz','rootT','phuStk'])M[k]=0}   // kẻ đang bị mình nhốt không đánh ra ngoài được
 const co=guCo(),h=P.hp+(P.kh||0)+(P.gShield||0),dn=G.don.some(q=>!q.dot);_(D,G,dt);if(!co||!dn||!PBS)return;const mat=h-P.hp-(P.kh||0)-(P.gShield||0);if(!(mat>0))return;const S=PBS;S.tia.push({x:D.b.x,y:D.b.y-50,t:t0});S.D=D;if(S.lb)lkKho(S,mat);guiD(D,'r',soR(mat));SFX.play('perfect');
 const v=ST.van&&ST.van.pk;if(v)for(const k in v.on)if(Math.random()<v.on[k].p||k==='hoa'||k==='am')guiD(D,'pv',k,Math.round(v.on[k].p*1000)/1000,v.on[k].t);guMon(bqL(GU_DON,S.lb)[S.ph])}}
{const _=gNhip;gNhip=function(D,dt,now){_(D,dt,now);const G=D.G,S=G&&G.s[SO_I.PBS];if(!S||S.k!=='chuong'||S.st!=='nhot'||P.ko>0)return;
 if(!S.xet){S.xet=1;if(D.t>=0&&!D.xong&&!(D.free&&P.safe>0)&&!dashInv()&&!P.hvb&&!P.hgL&&!guMien()&&Math.hypot(P.x-S.x,(P.y-S.y)*1.32)<S.R*.8+20){S.coM=1;guiD(D,'kc',1);P.dash=0;floats.push({x:P.x,y:P.y-170,t:1.8,s:'Bị chuông úp! Đánh vỡ nó',c:'#ffd84a',big:1})}}
 if(!S.coM||D.xong)return;if(!(S.kcT>t0)){if(S.kcT)guiD(D,'kc',1);S.kcT=t0+.4}P.nhot=t0;   // nhắc lại: tin đầu có thể tới lúc chuông bên kia chưa kịp chạm đất
 const r=S.R*.42,dx=P.x-S.x,dy=P.y-S.y,q=Math.hypot(dx,dy*1.3);if(q>r){P.x=S.x+dx*r/q;P.y=S.y+dy*r/q;P.dash=0}}}
const guMien=()=>false;
{const _=updateKP;updateKP=function(dt){if(!SG&&P.nhot&&!(Math.abs(t0-P.nhot)<.12))P.nhot=0;return _(dt)}}
// ===== vẽ =====
let anIn=[];   // dấu ấn hằn trên đất
// hình lớn của Linh Khí: ấn núi, chuông quai rồng, gương song long
const LKI=(k,ph)=>pkAnh('assets/fx/lk-'+k+'-'+ph+'.webp'),pbHinh=(k,ph,lb)=>lb?LKI(k,ph):PF(k+'-'+ph);
const pbO=(k,ph,x,y,S,a=1,r=0,sy=1,lb=0)=>{const im=lb?LKI(k,ph):pkAnh(V_LON);if(!im)return;ctx.save();ctx.globalAlpha*=Math.max(0,Math.min(1,a));ctx.translate(x,y);if(r)ctx.rotate(r);if(sy!==1)ctx.scale(2-sy>1.6?1.6:2-sy,sy);if(lb)ctx.drawImage(im,-S/2,-S/2,S,S);else ctx.drawImage(im,(ph-1)*320,PB_HANG[k]*320,320,320,-S/2,-S/2,S,S);ctx.restore()};
// dòng linh khí chảy từ (x0,y0) tới (x1,y1)
function pbDong(x0,y0,x1,y1,c,n,A,cong=60){ctx.save();ctx.lineCap='round';const m=tuNhe()?n>>1:n;for(let i=0;i<m;i++){const s=((i*.618)%1-.5)*2,v=(t0*(1.1+.5*((i*.37)%1))+i*.271)%1,f=u=>{const w=Math.sin(u*Math.PI);return [x0+(x1-x0)*u+s*cong*w*.7,y0+(y1-y0)*u-cong*w*(.5+.5*s)]},[a,b]=f(v),[d,e]=f(Math.max(0,v-.09)),z=Math.sin(v*Math.PI);ctx.globalAlpha=A*z;ctx.strokeStyle=c;ctx.lineWidth=2+3.4*z;ctx.beginPath();ctx.moveTo(d,e);ctx.lineTo(a,b);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1.3*z+.4;ctx.beginPath();ctx.moveTo((a+d)/2,(b+e)/2);ctx.lineTo(a,b);ctx.stroke()}ctx.restore()}
// dòng nước linh khí liền mạch, uốn nhẹ, có giọt chạy theo
function pbSuoi(x0,y0,x1,y1,dai){const f=(u,k)=>{const w=Math.sin(u*Math.PI),z=Math.sin(u*9-t0*13+k)*5*w;return [x0+(x1-x0)*u-w*20+z,y0+(y1-y0)*u-w*8+z*.5]};ctx.save();ctx.lineCap=ctx.lineJoin='round';for(const [k,w,c,a] of [[0,13,'#1f5fc4',.6],[.5,9,'#4fa6f5',.85],[1,4.5,'#aee2ff',.95],[1.4,1.8,'#ffffff',1]]){ctx.globalAlpha=a;ctx.strokeStyle=c;for(let i=0;i<12;i++){const u=i/12*dai,v=(i+1)/12*dai;ctx.lineWidth=w*(1-.45*u);ctx.beginPath();ctx.moveTo(...f(u,k));ctx.lineTo(...f(v,k));ctx.stroke()}}
 for(let i=0;i<9;i++){const u=(t0*1.7+i*.618)%1;if(u>dai)continue;const [x,y]=f(u,i),d=((i*.37)%1-.5)*30;ctx.globalAlpha=.9*Math.sin(u*Math.PI);ctx.fillStyle=i%3?'#8fd0ff':'#fff';ctx.beginPath();ctx.arc(x+d,y+Math.abs(d)*.3,1.6+(i%3)*.8,0,7);ctx.fill()}ctx.restore()}
const pbVan=(x,y,rx,ry,g,A,z,sau)=>{const ch=pkAnh(V_CHU);if(!ch||!g||!g.v)return;const T=[...new Set(g.v)],n=8;for(let i=0;i<n;i++){const a=i/n*TAU+t0*.9,s=Math.sin(a);if(sau!==undefined&&(s<0)!==sau)continue;ctx.globalAlpha=A*(.55+.45*(s+1)/2);ctx.drawImage(ch,VAN_E.indexOf(VAN_K[T[i%T.length]])*128,0,128,128,x+Math.cos(a)*rx-z/2,y+s*ry-z/2,z,z)}ctx.globalAlpha=1};
// ô thứ i trong dải ảnh n cột, tâm ở (x,y), cỡ w (cao theo tỉ lệ ô)
function pbI(im,i,n,hg,x,y,w,a=1,r=0,fx=1,fy=1){if(!im||a<=0)return;const cw=im.width/n,ch=im.height/hg,h=w*ch/cw;ctx.save();ctx.globalAlpha*=Math.min(1,a);ctx.translate(x,y);if(r)ctx.rotate(r);if(fx!==1||fy!==1)ctx.scale(fx,fy);ctx.drawImage(im,i%n*cw,(i/n|0)*ch,cw,ch,-w/2,-h/2,w,h);ctx.restore()}
// chữ kinh nhuộm màu, nhớ lại theo màu
const kinhNho={};function pbKinh(c){if(kinhNho[c])return kinhNho[c];const im=PF('kinh');if(!im)return null;const o=document.createElement('canvas');o.width=im.width;o.height=im.height;const g=o.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,o.width,o.height);const k=document.createElement('canvas');k.width=o.width;k.height=o.height;const q=k.getContext('2d');q.shadowColor='#140a04';q.shadowBlur=3;q.drawImage(o,0,0);q.drawImage(o,0,0);return kinhNho[c]=k}
// vòng kinh văn nằm ngang: sau=true vẽ nửa khuất, false nửa trước, undefined cả vòng
function pbVong(x,y,rx,ry,c,A,z,n,v,sau){const im=pbKinh(c);if(!im)return;for(let i=0;i<n;i++){const a=i/n*TAU+t0*v,s=Math.sin(a),co=Math.cos(a);if(sau!==undefined&&(s<0)!==sau)continue;const w=z*(.35+.65*Math.abs(s)),h=z*(.86+.14*s);ctx.globalAlpha=A*(.6+.4*(s+1)/2);ctx.drawImage(im,i*5%12*72,0,72,72,x+co*rx-w/2,y+s*ry-h/2,w,h)}ctx.globalAlpha=1}
const pbHe=S=>{const it=pbMon(),k=it?pkChinh(it.gear):'';return k?(VAN_SAC[k]||PB_MAU[S.ph]):S.ph===1?'#efe6d4':PB_MAU[S.ph]},VAN_SAC={kim:'#ffe08a',moc:'#a4f58c',thuy:'#8fdcff',hoa:'#ffa040',tho:'#e8bd7c',loi:'#dca6ff',am:'#b98cff',bang:'#d4f6ff',quang:'#fff6c8'};
function pbVeDat(){const S=PBS;if(!SG){anIn=anIn.filter(e=>t0-e.t<3.6&&t0>=e.t);const ho=PF('ho'),dl=pkAnh('assets/fx/dia-liet.webp');for(const e of anIn){const d=t0-e.t,A=Math.min(1,(3.6-d)/1.3),z=Math.min(1,.72+d*4);
   if(e.ph===1){if(dl)pbI(dl,15,4,4,e.x,e.y+4,e.R*2.6*z,A)}else if(ho)pbI(ho,Math.max(0,VAN_E.indexOf(e.k||'tho')),3,3,e.x,e.y-e.R*.1,e.R*2.4*z,A)}}
 if(!S)return;const c=PB_MAU[S.ph];
 if(S.ph===4&&!SG&&(S.k==='an'||S.k==='chuong'&&(S.st==='bay'||S.st==='nhot'&&S.t<1.2)||S.k==='guong'&&S.t<1||S.k==='holo'&&S.t<1.5)){const u=S.k==='an'?(S.st==='in'?1-S.t/.55:Math.min(1,S.st==='roi'?1:S.t*2)):S.k==='chuong'?(S.st==='bay'?S.t/.42:1-S.t/1.2):Math.sin(Math.min(1,S.t/(S.k==='guong'?1:1.5))*Math.PI);ctx.fillStyle='rgba(8,5,20,'+(.46*Math.max(0,u)).toFixed(3)+')';ctx.fillRect(VIEW.x0-20,VIEW.y0-20,VIEW.x1-VIEW.x0+40,VIEW.y1-VIEW.y0+40)}
 if(S.k==='an'&&S.st!=='in'){const R=anR(S.q),u=S.st==='roi'?S.t/AN_ROI:0;ctx.save();ctx.translate(S.x,S.y);ctx.scale(1,1/1.32);ctx.fillStyle='rgba(8,10,14,'+(.22+.3*u)+')';ctx.beginPath();ctx.arc(0,0,R*(.75+.25*u),0,7);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.globalAlpha=.7;ctx.setLineDash([14,10]);ctx.lineDashOffset=-t0*40;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();ctx.restore();if(S.ph>1)pbVong(S.x,S.y,R*.84,R*.62,pbHe(S),.85,22+R*.05,S.ph>2?16:10,-.7)}
 if(S.k==='chuong'&&(S.st==='nhot'||S.st==='bay')){ctx.save();ctx.translate(S.x,S.y);ctx.scale(1,.55);ctx.fillStyle='rgba(8,10,14,.38)';ctx.beginPath();ctx.arc(0,0,S.R*(S.st==='bay'?Math.min(1,S.t/.42):1)*1.04,0,7);ctx.fill();ctx.restore();
  if(S.song&&t0>=S.song&&t0-S.song<.9){const u=(t0-S.song)/.9,r=S.R*(1+1.3*u);pbVong(S.x,S.y,r,r*.56,pbHe(S),(1-u)*.95,30,S.ph>1?20:12,.5);if(S.ph>2){const q=S.R*(.8+1.1*u);pbVong(S.x,S.y,q,q*.56,'#fff6d8',(1-u)*.6,20,14,-.5)}}}}
function pbVeTren(){const S=PBS;if(!S)return;const c=PB_MAU[S.ph],it=pbMon(),g=it&&it.gear;
 if(S.k==='an'){const R=anR(S.q),Z=Math.min(330,Math.max(90,R*1.9))*(S.st==='nap'?Math.min(1,.35+S.t*2.2):1);let h=Math.max(46,Math.min(78+R*.3,S.y-VIEW.y0-Z*.8))+7*Math.sin(t0*2.6);if(S.st==='roi'){const u=S.t/AN_ROI;h=(h+40*Math.sin(Math.min(1,u*2.2)*1.57))*(1-u*u*u)}else if(S.st==='in')h=0;const y=S.y-h-Z*.37;
  if(S.ph>2&&S.st!=='in'){const f=Math.min(3,S.q/AN_MAX[S.ph]*4|0),w=Z*(S.ph>3?2:1.5);pbI(PF('may'),f,4,1,S.x,S.y-Math.min(78+R*.3,S.y-VIEW.y0-Z*.8)-Z*.42,w*(1+.03*Math.sin(t0*3)),(S.st==='roi'?1-S.t/AN_ROI*.6:Math.min(1,S.t*2.5))*.95)}
  if(S.st==='nap'){pbDong(P.x,P.y-66,S.x,y+Z*.1,c,14,.9,70);pbVan(S.x,y+Z*.08,Z*.52,Z*.17,g,.95,26+Z*.06,true)}
  if(S.st==='roi'&&S.t>AN_ROI*.45)for(let i=0;i<7;i++){const x=S.x+(i-3)*Z*.095;ctx.save();ctx.globalAlpha=.55;ctx.strokeStyle=i%2?c:'#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y-Z*.38);ctx.lineTo(x,y-Z*(.62+.1*(i%3)));ctx.stroke();ctx.restore()}
  const ru=S.st==='nap'&&S.q>=AN_MAX[S.ph]*.85?Math.sin(t0*60)*2:0;pbO('an',S.ph,S.x+ru,y+(S.st==='in'?Z*.03*Math.max(0,1-S.t*8):0),Z,S.st==='in'?Math.min(1,(.42-S.t)*4):1,0,S.st==='in'?1-.1*Math.max(0,1-S.t*7):1,S.lb);
  if(S.st==='nap'){pbVan(S.x,y+Z*.08,Z*.52,Z*.17,g,.95,26+Z*.06,false);if(!SG){const w=74,x=S.x-w/2,yy=S.y+20;ctx.fillStyle='rgba(6,12,16,.85)';ctx.fillRect(x-2,yy-2,w+4,10);ctx.fillStyle=c;ctx.fillRect(x,yy,w*S.q/AN_MAX[S.ph],6);ctx.save();ctx.font='700 13px '+GD_F;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(6,10,12,.9)';const s='×'+vS(S.q*bqL(AN_HS,S.lb)[S.ph]);ctx.strokeText(s,S.x,yy+22);ctx.fillStyle='#fff3cc';ctx.fillText(s,S.x,yy+22);ctx.restore()}}return}
 if(S.k==='chuong'){const Z=S.R*2/.66,im=pbHinh('chuong',S.ph,S.lb),he=pbHe(S);let x=S.x,y=S.y-Z*.36,z=Z,A=1,r=0,xi=-1;
  if(S.st==='bay'){const u=Math.min(1,S.t/.42),f=u<.5?0:(u-.5)/.5;xi=Math.min(2,u*4|0);x=S.x;y=S.y-Z*.36-170*(1-f*f);z=Z*(.55+.45*u);A=Math.min(1,u*2.2);r=(1-u)*Math.sin(u*14)*.2}
  else if(S.st==='nhot'){r=S.rung>0?Math.sin(t0*46)*.05*S.rung/.35:0;A=.75;xi=3}
  const xich=PF('xich');
  if(xi>=0)pbI(xich,xi,4,2,S.x,S.y-S.R*.98,S.R*2.75,1);
  if(S.st==='nhot'&&S.ph>1)pbVong(S.x,S.y-Z*.2,Z*.37,Z*.085,he,.8,25,14,.8,true);
  if(S.st==='vo'){const f=Math.min(3,S.t/.15|0),a=1-Math.max(0,S.t-.42)/.18;pbI(xich,4+f,4,2,S.x,S.y-S.R*.98,S.R*2.75,a);pbI(im,4+f,4,2,x,y,Z*1.25,a);return}
  if(S.st==='thu'){const u=S.t/.4;pbI(xich,2-Math.min(2,u*3|0),4,2,S.x,S.y-S.R*.98,S.R*2.75,1-u);x=S.x+(P.x-S.x)*u;y+=(P.y-80-y)*u;z=Z*(1-u*.8);A=1-u*.5}
  const f=Math.max(0,S.hp/S.hpM),nu=S.st!=='nhot'||f>.8?0:f>.5?1:f>.22?2:3;pbI(im,nu,4,2,x,y,z,A,r);
  if(S.st==='nhot'){if(S.ph>1)pbVong(S.x,S.y-Z*.2,Z*.37,Z*.085,he,1,27,14,.8,false);if(S.ph>2)pbVong(S.x,S.y-Z*.5,Z*.24,Z*.055,'#fff6d8',.85,18,10,-1.1,false);
   if(!SG)pbDong(P.x,P.y-66,S.x,y-Z*.3,c,6,.7,50);
   const w=96,X=S.x-w/2,Y=y-Z*.5;ctx.fillStyle='rgba(6,12,16,.85)';ctx.fillRect(X-2,Y-2,w+4,10);ctx.fillStyle=f>.35?c:'#ff7a5a';ctx.fillRect(X,Y,w*f,6)}return}}
// linh thú trong ấn thoát ra gầm (Thượng, Cực)
function pbVeThu(e){const d=t0-e.t;if(d<.12||d>1.35)return;const u=d-.12,f=u<.12?0:u<.3?1:u<.85?2:3,im=PF('thu-'+e.ph),z=(170+e.R*.7)*(1+.05*Math.min(1,u*3)),A=f===3?1-(u-.85)/.38:Math.min(.95,u*7);if(f>=2&&!e.gam){e.gam=1;SFX.play('voidBurst');shake(5,.35)}pbI(im,f,4,1,e.x+z*.06,e.y-z*.42-u*14,z,A)}
// gương treo trên đầu với các mảnh gương xoay quanh người; hồ lô thả rồng nước
const GU_MANH=[0,3,4,5,6];
function pbVeNguoi(sau){const S=PBS;if(!S)return;
 if(S.k==='guong'){const vao=Math.min(1,S.t*2.6),Z=[0,150,165,182,200][S.ph]*(.3+.7*vao*(2-vao)),y=P.y-148+5*Math.sin(t0*2.2),mh=PF('manh'),lo=S.tia.length?1-(t0-S.tia[S.tia.length-1].t)/.3:0;
  if(sau){const kh=pkAnh(V_KHI),f=Math.floor(t0*7)%4;if(S.ph>3)pbI(PF('may'),1+(t0*1.5|0)%2,4,1,P.x,y,Z*1.75,.55*vao);if(kh)pbI(kh,f+(S.ph-1)*4,4,Math.round(kh.height/(kh.width/4)),P.x,y,Z*1.25,.5);
   pbI(pbHinh('guong',S.ph,S.lb),0,1,1,P.x,y,Z*(1+.05*lo),vao,Math.sin(t0*.9)*.05);if(lo>0)pbI(mh,6,4,2,P.x,y,Z*.75,lo*.9,t0*2)}
  const n=GU_MANH[S.ph];for(let i=0;i<n;i++){const a=i/n*TAU+t0*1.5,s=Math.sin(a);if((s<0)!==!!sau)continue;pbI(mh,i%6,4,2,P.x+Math.cos(a)*78*vao,P.y-54+s*25+4*Math.sin(t0*3+i*2),46*(.85+.15*s)*vao,1,Math.cos(a)*.28,.55+.45*Math.abs(s))}
  if(!sau)for(let j=0;j<S.tia.length;j++){const q=S.tia[j],u=(t0-q.t)/.3,v=Math.min(1,u*2.2),x0=P.x,y0=y,a=Math.atan2(q.y-y0,q.x-x0);   // mảnh gương mang bóng đòn vừa chịu bắn trả
   if(v<1)for(let k=4;k>=0;k--){const w=Math.max(0,v-k*.08);pbI(mh,(j+k)%6,4,2,x0+(q.x-x0)*w,y0+(q.y-y0)*w,64-k*8,.95-k*.2,a+Math.PI/2)}else pbI(mh,u<.75?6:7,4,2,q.x,q.y,u<.75?150:170,1.6-u)}return}
 if(S.k!=='holo')return;const it=pbMon(),im=it&&pkAnh(it.iv||it.icon),t=S.t,ro=PF('rong'),kh=PF('khi'),ra=Math.min(1,t*5),D=1.5,cu=t>D-.25?Math.max(0,1-(t-D+.25)/.35):1;if(!im)return;
 const hx=P.x+64,hy=P.y-66+3*Math.sin(t0*3),Zh=[0,58,64,70,78][S.ph]*(S.lb?1.3:1),mx=hx-Zh*.2,my=hy-Zh*.4;
 if(sau&&S.ph>3)pbI(PF('may'),1+(t0*2|0)%2,4,1,P.x,P.y-165,300,.75*Math.sin(Math.min(1,t/D)*Math.PI));
 if(t>.75&&kh){const u=Math.min(1,(t-.75)/.75);pbI(kh,1+Math.min(3,u*4|0),5,1,P.x,P.y-64,172,(sau?.75:.3)*cu)}
 if(ro&&t>.42){const u=Math.min(1,(t-.42)*4),w=[0,236,252,268,286][S.ph]*(.5+.5*u),sy=.86,h=w;   // rồng lượn một vòng quanh người: xoay ảnh trong mặt phẳng tròn rồi ép dẹt lại
  ctx.save();ctx.beginPath();const cy=P.y-56;if(sau)ctx.rect(P.x-w,cy-w,w*2,w);else ctx.rect(P.x-w,cy,w*2,w);ctx.clip();ctx.translate(P.x,cy);ctx.scale(1,sy*.72);ctx.rotate(t*7.2);ctx.scale(1,1/.72);ctx.globalAlpha*=u*cu;const q=ro.width/5;ctx.drawImage(ro,4*q,0,q,ro.height,-w*.5,-h*.52,w,h);ctx.restore()}
 if(!sau){ctx.save();ctx.translate(hx,hy);ctx.rotate(-.5*ra);ctx.globalAlpha*=cu;ctx.drawImage(im,-Zh/2,-Zh/2,Zh,Zh);ctx.restore();
  if(ro&&t<.68){const f=Math.min(3,t/.14|0),w=[0,150,165,185,205][S.ph];pbI(ro,f,5,1,mx-w*.3,my-w*.3,w,t>.5?1-(t-.5)/.18:Math.min(1,t*9),0,-1)}
  if(kh)pbI(kh,0,5,1,mx,my,64,.8*cu*ra,t0*5)}}
// hồ lô đang tích: linh khí xoáy vào miệng bình; tọa thiền thì xoáy lớn
function pbHut(x,y,Z){if(PBS)return;const it=pbMon();if(!it||it.gear.p!=='holo'||!it.gear.o||(it.gear.lk||0)>=bqL(HL_SUC,it.gear.lb)[vPh(it.gear)]-.01)return;pbI(PF('khi'),0,5,1,x,y-Z*.36,Z*(P.med?2.1:.95),P.med?.75:.42,t0*(P.med?4:2.2))}
{const _=pkLuon;pkLuon=function(sau){pbVeNguoi(sau);if(PBS&&!(PBS.k==='chuong'&&PBS.st==='thu'))return;const a=t0*1.25,q=Math.sin(a);if((q<0)===!!sau&&!(P.ko>0))pbHut(P.x+Math.cos(a)*74,P.y-82+q*20+Math.sin(t0*2.7)*4,70);_(sau)}}
{const _=drawKPGround;drawKPGround=function(){_();if(!SG){pbVeDat();for(const D of soVeDS())if(D.G&&D.G.M&&D.G.s[SO_I.PBS])voi(D.G,pbVeDat)}}}
{const _=visObjs;visObjs=function(){const o=_();if(SG)return o;for(const e of anIn)if(e.ph>2&&t0-e.t<1.4)o.push({y:e.y+30,f:()=>pbVeThu(e)});const th=(S,ve)=>{if(S&&(S.k==='an'||S.k==='chuong'))o.push({y:S.y+(S.k==='an'?400:S.R*.5),f:()=>ve(pbVeTren)})};th(PBS,f=>f());for(const D of soVeDS())if(D.G&&D.G.M)th(D.G.s[SO_I.PBS],f=>voi(D.G,f));return o}}
// ===== nút =====
const pkS=document.createElement('button');pkS.id='pkS';pkS.hidden=true;pkS.innerHTML='<i class="cd"></i><i class="vg"></i><img alt=""><b></b>';document.querySelector('.acts').appendChild(pkS);
function pbNut(){const it=pbMon();pkS.hidden=!it;if(!it)return;const im=pkS.querySelector('img'),u=withVer(it.icon);if(im.getAttribute('src')!==u)im.src=u;pkS.setAttribute('aria-label',pbTen(it.gear));const k=it.gear.p,q=Math.max(1,vPh(it.gear));for(const n of {an:['ho','lon','kinh','may',...(q>2?['thu-'+q]:[])],chuong:['chuong-'+q,'xich','kinh'],guong:['guong-'+q,'manh','may'],holo:['rong','khi','may']}[k])PF(n)}   // tải sẵn ảnh của món đang mang
let pbNutT=0;
{const _=updateKPBtns;updateKPBtns=function(){_();const it=pbMon();if(pkS.hidden!==!it)pbNut();if(!it)return;const g=it.gear,k=g.p,cd=pbCd[k]>0?pbCd[k]:0,ph=vPh(g);let s='',v=0;if(cd){s=String(Math.ceil(cd));v=cd/PB_CD[k]}else if(!g.o)s='🔒';else if(k==='holo')s=Math.floor((g.lk||0)*100)+'%';else if(k==='guong')s=PBS?Math.ceil(gDur(g)):'';else if(k==='chuong'&&PBS&&PBS.st==='nhot')s='Thu';
 setTxt(pkS.lastChild,s);setVar(pkS,'--cd',Math.min(1,v).toFixed(3));setCls(pkS,'dis',!!cd||!g.o||k==='holo'&&!((g.lk||0)>=.05));setCls(pkS,'on',!!PBS&&PBS.k===k);setCls(pkS,'day',k==='holo'&&ph>0&&g.lk>=bqL(HL_SUC,g.lb)[ph]-.01)}}
pkS.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const it=pbMon();if(!it||pbGiu)return;pbGiu={id:e.pointerId,x0:e.clientX,y0:e.clientY,dx:0,dy:0,len:0,huy:0,k:it.gear.p};try{pkS.setPointerCapture(e.pointerId)}catch(_){}pkS.classList.add('an');if(it.gear.p==='an'){if(!PBS)pbDung()}});
pkS.addEventListener('pointermove',e=>{const p=pbGiu;if(!p||e.pointerId!==p.id)return;p.dx=e.clientX-p.x0;p.dy=e.clientY-p.y0;p.len=Math.hypot(p.dx,p.dy);p.huy=p.len>30&&e.clientY<innerHeight*.28?1:0;pkS.classList.toggle('cancel',!!p.huy)});
const pbNha=e=>{const p=pbGiu;if(!p||e.pointerId!==p.id)return;pkS.classList.remove('an','cancel');if(p.k==='an')anTha(p.huy);else if(!p.huy)pbDung(p);pbGiu=null};
pkS.addEventListener('pointerup',pbNha);pkS.addEventListener('pointercancel',pbNha);pkS.addEventListener('contextmenu',e=>e.preventDefault());
// kéo nút chuông: vòng chỉ chỗ sẽ úp
{const _=drawKPAim;drawKPAim=function(){_();const p=pbGiu;if(!p||p.k!=='chuong'||PBS||p.len<=22||!started)return;const g=pbNham(PB_TAM.chuong,p),c=p.huy?'#ff5a5a':PB_MAU[Math.max(1,pbPh())];ctx.save();ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=3;ctx.globalAlpha=.4;ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.lineTo(g.x,g.y);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=.2;ctx.beginPath();ctx.ellipse(g.x,g.y,CH_R*.8,CH_R*.6,0,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.stroke();ctx.restore()}}
{const _=ctlReset;ctlReset=function(){if(pbGiu){if(pbGiu.k==='an')anTha(1);pbGiu=null;pkS.classList.remove('an','cancel')}return _()}}
// ===== mô tả =====
const pbTen=g=>(g.lb?LB_N:PB_N)[g.p];
function pbTa(p,ph,lb){if(lb)return lkTa(p,ph);const q=Math.max(1,ph),mp=v=>Math.round(v*100)+'%';
 if(p==='an')return [['Cách dùng','Giữ nút để rút Linh Khí, kéo để ngắm, thả ra thì giáng'],['Rút tối đa',mp(AN_MAX[q])+' Linh Khí'],['Uy lực','×'+vS(AN_HS[q])+'% Tấn Công mỗi 1%, tới '+Math.round(AN_MAX[q]*AN_HS[q]*100)+'%'],['Hồi chiêu',PB_CD.an+' giây']];
 if(p==='chuong')return [['Cách dùng','Bấm để úp mục tiêu, kéo để chọn chỗ, bấm lại để thu'],['Hao','5% Linh Khí mỗi giây, 8% với boss, Trúc Cơ, người'],['Độ cứng',mp(CH_BEN[q])+' Sinh Lực của bạn'],['Tiếng ngân','Mỗi 2 giây ×'+mp(CH_NGAN[q])+' Tấn Công'],['Kẻ bên trong','Chỉ chịu 50% đòn đánh từ ngoài vào'],['Hồi chiêu',PB_CD.chuong+' giây']];
 if(p==='guong')return [['Cách dùng','Bấm để treo gương, bấm lại để thu'],['Tác dụng','Chịu 50% sát thương, dội lại 50%'],['Mòn độ bền','1 mỗi giây, '+vS(GU_DON[q])+' mỗi đòn chịu'],['Hồi chiêu',PB_CD.guong+' giây']];
 return [['Cách dùng','Bấm để rót linh khí trong bình, tốn 2% Linh Khí'],['Sức chứa',mp(HL_SUC[q])+' Linh Khí tối đa của bạn'],['Tích đầy','Khoảng '+Math.round(HL_SUC[q]/HL_TOC[q]/60*10)/10+' phút, toạ thiền nhanh gấp 3'],['Hồi chiêu',PB_CD.holo+' giây']]}
{const _=gRefresh;gRefresh=function(id){_(id);const it=ITEMS[id],g=it&&it.inst&&it.gear;if(!g||g.set!=='phk')return;it.sub.push(['✦ Skill',pbTen(g)+(g.o?'':' (cần khắc ô ấn)')],...pbTa(g.p,vPh(g),g.lb))}}
for(const p in PK_LOAI)ITEMS['pk-'+p].sub.push(['✦ Skill',PB_N[p]+' (Hạ Phẩm)'],...pbTa(p,1));
pbNut();
