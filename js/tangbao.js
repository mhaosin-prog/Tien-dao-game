// Tàng Bảo Đồ: nhặt 4 mảnh → ghép thành bản đồ → đọc hình mực tàu mà tìm chỗ → đào → rương ba bậc.
// Mỗi bản đồ là một chỗ ngẫu nhiên thật trong Hoang Dã hoặc Hắc Thủy Đàm; hình vẽ dựng từ đúng địa hình quanh đó, không ghi tên vùng.
// P.bao = [{sc, x, y, t bậc 0..2, st 0 chưa đào · 1 rương đã lộ · 2 đã mở, ox, oy vị trí dấu son trong khung, wr bề rộng vùng vẽ, gd 1 đã hạ thú canh}]
const RUONG=loadImg('maps/ruong.webp'),BDGIAY=loadImg('maps/bao-do.webp');
const BAO_N=['Rương Cổ Đồng','Rương Bích Ngọc','Rương Hắc Long'],BAO_C=['#e0b070','#7fe8d0','#ffd84a'],BAO_MAX=5,BAO_W=[2300,2000,1700],BAO_P=[.6,.3,.1];
P.bao=[];
const BM_N=['Mảnh Bản Đồ · Góc Núi','Mảnh Bản Đồ · Góc Tùng','Mảnh Bản Đồ · Góc Sông','Mảnh Bản Đồ · Góc Son'];
for(let i=1;i<=4;i++)ITEMS['bd-manh-'+i]={id:'bd-manh-'+i,k:'bd-manh-'+i,name:BM_N[i-1],cat:'phuong',type:'Tàng Bảo Đồ · Mảnh '+i+'/4',grade:'Nhất Phẩm',icon:'assets/items/bd-manh-'+i+'.png',sell:12,main:['Ghép đủ','4 mảnh'],sub:[['Nguồn','Yêu thú sâu trong Hoang Dã, Hắc Thủy Đàm']],sec2:'✦ Thông tin',use:1,useTxt:'🧩 Ghép Bản Đồ',baom:1,_img:loadImg('items/bd-manh-'+i+'.png'),
 desc:'Một góc tấm bản đồ cổ, mép giấy cháy sém, nét mực còn rõ. Đủ bốn góc thì ghép thành Tàng Bảo Đồ. Thừa ba mảnh bất kỳ đổi được một mảnh còn thiếu.'};
ITEMS['bao-do']={id:'bao-do',k:'bao-do',name:'Tàng Bảo Đồ',cat:'phuong',type:'Tàng Bảo Đồ',grade:'Nhị Phẩm',icon:'assets/items/bao-do.png',sell:0,nosell:1,main:['Chỉ tới','Kho báu cổ'],sub:[['Cách dùng','So hình trên giấy với bản đồ lớn']],sec2:'✦ Thông tin',use:1,useTxt:'🗺️ Mở Bản Đồ',baod:1,_img:loadImg('items/bao-do.png'),
 desc:'Bản đồ tiền nhân để lại, chỉ vẽ sông núi quanh chỗ chôn báu, không đề tên vùng. Nhìn đường, bờ nước, rừng đá mà đoán. Vòng son đỏ là nơi cần đào.'};
ITEMS['bao-xeng']={id:'bao-xeng',k:'bao-xeng',name:'Xẻng Tầm Bảo',cat:'yeu',type:'Đồ nghề',grade:'Nhất Giai',icon:'assets/items/bao-xeng.png',price:80,sell:24,main:['Dùng để','Đào kho báu'],sub:[['Nơi mua','Thợ Rèn'],['Độ bền','Dùng mãi']],sec2:'✦ Thông tin',_img:loadImg('items/bao-xeng.png'),desc:'Xẻng sắt cũ cán quấn vải, buộc sẵn lá bùa trấn tà. Có xẻng trong nhẫn mới đào được kho báu.'};
SMITH_BUY.splice(1,0,ITEMS['bao-xeng']);
// ===== chọn chỗ chôn =====
function baoWalk(sc,x,y){const s=scene;scene=sc;const r=sc==='dam'?walkDam(x,y,0):walkWild(x,y,0);scene=s;return r}
function baoSpot(t){if(P.lv>=6)damBuild();
 for(let k=0;k<900;k++){const sc=P.lv>=6&&Math.random()<[.4,.5,.65][t]?'dam':'wild',x=sc==='dam'?(5+Math.random()*(DW-10))*TL:(5+Math.random()*86)*TL,y=sc==='dam'?(9+Math.random()*(DH-14))*TL:(9+Math.random()*58)*TL;
  if(sc==='wild'){const d=wDeep(x,y);if(d<[22,32,40][t]||(P.lv<4&&d>38)||inRiver(x,y)||Math.hypot(x-BZ.x,(y-BZ.y)/.6)<BZ.r+260||DGATE.some(g=>Math.hypot(g.x-x,g.y-y)<360))continue;const r=roadD(x,y);if(r<60||r>420)continue}
  else{if(damF(DAM.land,x,y)>-70||Math.hypot(x-DBZ.x,(y-DBZ.y)/DBZ.k)<DBZ.r+160||DGATE.some(g=>Math.hypot(g.dx-x,g.dy-y)<420)||DAM.dan.some(q=>Math.hypot(q[0]-x,q[1]-y)<240))continue}
  let ok=baoWalk(sc,x,y);for(let i=0;i<10&&ok;i++)ok=baoWalk(sc,x+Math.cos(i*.63)*62,y+Math.sin(i*.63)*44);if(!ok||P.bao.some(b=>b.sc===sc&&Math.hypot(b.x-x,b.y-y)<500))continue;
  return {sc,x:Math.round(x),y:Math.round(y)}}return null}
const baoTier=()=>{const r=Math.random();return P.lv<4?0:r<BAO_P[2]&&P.lv>=7?2:r<BAO_P[2]+BAO_P[1]?1:0};
function baoMake(t=baoTier()){const s=baoSpot(t);if(!s)return null;Object.assign(s,{t,st:0,ox:.22+Math.random()*.56,oy:.26+Math.random()*.48,wr:BAO_W[t],gd:0});P.bao.push(s);invAdd('bao-do',1);return s}
// ===== vẽ bản đồ mực tàu =====
const BD_CV=new Map();
function baoInk(b){const key=[b.sc,b.x,b.y,b.wr].join();if(BD_CV.has(key))return BD_CV.get(key);
 const W=1120,H=560,c=mkC(W,H),g=c.getContext('2d'),k=b.wr/W,x0=b.x-b.ox*b.wr,y0=b.y-b.oy*H*k,X=x=>(x-x0)/k,Y=y=>(y-y0)/k,dam=b.sc==='dam';if(dam)damBuild();
 // trường mực: nước quét xám, bờ nét đậm, đường viền nâu
 const n=2,w=W/n,h=H/n,I=g.createImageData(w,h),sm=mkC(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=x0+i*n*k,y=y0+j*n*k,o=(j*w+i)*4,no=(wns(x/40,y/40)-.5)*16;let r=70,q=52,B=34,a=0;
  if(dam){const out=x<0||y<0||x>DWW||y>DWH,l=out?300:Math.min(damF(DAM.land,x,y),damF(DAM.da,x,y),damF(DAM.go,x,y),damF(DAM.cat,x,y)),la=out?300:damF(DAM.land,x,y),go=out?300:damF(DAM.go,x,y),da=out?300:damF(DAM.da,x,y),ca=out?300:damF(DAM.cat,x,y),rd=Math.min(go,da,ca,out?300:damF(DAM.mon,x,y));
   if(l>0){a=26+20*wns(x/300,y/90);if(l<120)a+=(1-l/120)*46;if(Math.sin(l/21+no*.1)>.93&&l<150)a+=44}
   if(Math.abs(la+no*.4)<11)a=205;else if(la>0&&(Math.abs(go)<9||Math.abs(da)<9))a=190;else if(la>0&&Math.abs(ca)<9)a=h%2||(i+j)%7<4?130:40;
   if(la>0&&go<0&&((x+y)%46+46)%46<9)a=150;if(la<0&&Math.abs(rd)<7&&((i+j)%9)<6)a=Math.max(a,120)}
  else{const out=x<0||y<0||x>WW||y>WH;if(inRiver(x,y)){a=58+34*wns(x/260,y/50);if(Math.sin(y/17+wns(x/150,3)*7)>.86)a+=60}else if(inRiver(x,y+15)||inRiver(x,y-15))a=200;
   else if(!out){const rd=roadD(x,y);if(Math.abs(rd+no*.3)<8)a=165;else if(rd<0){r=150;q=112;B=66;a=34}}if(y<5*TL&&y>3*TL)a=Math.max(a,60+80*(Math.sin(x/24+wns(x/90,1)*6)>.2))}
  I.data[o]=r;I.data[o+1]=q;I.data[o+2]=B;I.data[o+3]=a}
 sm.getContext('2d').putImageData(I,0,0);g.imageSmoothingEnabled=true;g.drawImage(sm,0,0,W,H);
 // cây, đá, công trình: ký hiệu bút lông
 g.strokeStyle='rgba(58,44,30,.82)';g.fillStyle='rgba(70,58,42,.4)';g.lineCap='round';g.lineJoin='round';const L=(p,lw=1.7)=>{g.lineWidth=lw;g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()},S={
  pine:(x,y,s)=>{for(let i=0;i<3;i++){const u=y-s*(.28+.26*i),v=s*(.36-.09*i);L([[x-v,u],[x,u-s*.3],[x+v,u]])}L([[x,y],[x,y-s*.3]],2)},
  tree:(x,y,s)=>{g.beginPath();g.arc(x-s*.2,y-s*.55,s*.24,0,7);g.arc(x+s*.2,y-s*.55,s*.24,0,7);g.arc(x,y-s*.78,s*.26,0,7);g.fill();g.lineWidth=1.5;g.beginPath();g.arc(x,y-s*.62,s*.42,2.7,6.7);g.stroke();L([[x,y],[x,y-s*.42]],2.2)},
  tre:(x,y,s)=>{for(const d of [-.18,.02,.2]){L([[x+d*s,y],[x+d*s*1.5,y-s*.95]],1.6);L([[x+d*s*1.4,y-s*.7],[x+d*s*1.4+s*.22,y-s*.82]],1.3);L([[x+d*s*1.5,y-s*.9],[x+d*s*1.5-s*.2,y-s*.78]],1.3)}},
  kho:(x,y,s)=>{L([[x,y],[x,y-s*.5],[x-s*.3,y-s*.9]],2);L([[x,y-s*.45],[x+s*.32,y-s*.85]]);L([[x-s*.15,y-s*.68],[x-s*.4,y-s*.66]])},
  da:(x,y,s)=>{g.beginPath();g.moveTo(x-s*.45,y);g.lineTo(x-s*.28,y-s*.5);g.lineTo(x+.02*s,y-s*.7);g.lineTo(x+s*.3,y-s*.42);g.lineTo(x+s*.46,y);g.closePath();g.fill();g.lineWidth=1.8;g.stroke();L([[x-.02*s,y-s*.66],[x+.06*s,y-s*.3],[x-.05*s,y-s*.05]],1.2)},
  cot:(x,y,s)=>{g.lineWidth=1.8;g.strokeRect(x-s*.14,y-s*.85,s*.28,s*.8);L([[x-s*.25,y],[x+s*.25,y]],2.4)},
  cong:(x,y,s)=>{L([[x-s*.4,y],[x-s*.4,y-s*.7]],3);L([[x+s*.4,y],[x+s*.4,y-s*.7]],3);L([[x-s*.62,y-s*.66],[x-s*.4,y-s*.82],[x+s*.4,y-s*.82],[x+s*.62,y-s*.66]],2.6);L([[x-s*.4,y-s*.58],[x+s*.4,y-s*.58]],2)},
  tuong:(x,y,s)=>{L([[x-s*.35,y],[x+s*.35,y],[x+s*.28,y-s*.2],[x-s*.28,y-s*.2],[x-s*.35,y]],2);L([[x+s*.18,y-s*.22],[x-s*.12,y-s*.36],[x+s*.14,y-s*.56],[x-.02*s,y-s*.84],[x-s*.26,y-s*.72]],3)},
  dan:(x,y,s)=>{for(const [v,u] of [[.5,0],[.36,.16],[.24,.38]]){g.lineWidth=1.9;g.beginPath();g.ellipse(x,y-u*s-s*.06,v*s,v*s*.34,0,0,7);g.stroke()}},
  thuyen:(x,y,s)=>{L([[x-s*.5,y-s*.24],[x-s*.3,y],[x+s*.32,y],[x+s*.52,y-s*.28],[x-s*.5,y-s*.24]],2);L([[x,y-s*.05],[x+s*.05,y-s*.85]],2);L([[x+s*.05,y-s*.8],[x+s*.36,y-s*.36],[x+s*.04,y-s*.36]],1.5)}};
 const K={pine1:'pine',pine2:'pine',oak1:'tree',oak2:'tree',duoc:'tree',lieu:'tree',bambooC:'tre',bambooS:'tre',kho:'kho',rockBig:'da',dalon:'da',danho:'da',tinh:'da',cot:'cot',bia:'cot',tablet:'cot',tomb1:'cot',lanT:'cot',den:'cot',cong:'cong',tuong:'tuong',dan:'dan',thuyen:'thuyen'},Z={cong:78,tuong:66,dan:62,thuyen:64,cot:34,da:34},sc=1900/b.wr,used=[];
 const OB=(dam?DAM.obj:WOBJ).filter(o=>K[o.n]&&X(o.x)>-20&&X(o.x)<W+20&&Y(o.y)>10&&Y(o.y)<H+20).sort((p,q)=>(Z[K[q.n]]||0)-(Z[K[p.n]]||0)),dr=[];
 for(const o of OB){const x=X(o.x),y=Y(o.y),big=Z[K[o.n]]>=60;if(!big&&used.some(u=>Math.abs(u[0]-x)<27&&Math.abs(u[1]-y)<20))continue;if(Math.hypot(x-b.ox*W,y-b.oy*H)<34&&!big)continue;used.push([x,y]);dr.push([y,K[o.n],x,big])}
 dr.sort((p,q)=>p[0]-q[0]).forEach(([y,t,x])=>S[t](x,y,(Z[t]||42)*Math.min(1.25,sc)*(.9+.2*whs(x|0,y|0))));
 if(!dam&&48*TL>x0-200&&48*TL<x0+b.wr+200&&56*TL>y0&&53*TL<y0+H*k){const x=X(48*TL);L([[x-22,Y(53.6*TL)],[x-22,Y(58.4*TL)]],3);L([[x+22,Y(53.6*TL)],[x+22,Y(58.4*TL)]],3);for(let y=Y(53.8*TL);y<Y(58.3*TL);y+=11)L([[x-22,y],[x+22,y]],1.4)}
 // vòng son
 const cx=b.ox*W,cy=b.oy*H;g.strokeStyle='rgba(190,34,26,.88)';for(let i=0;i<26;i++){const a=.5+i*.226,q=a+.25;g.lineWidth=8.5-5.5*Math.abs(i/25-.4);g.beginPath();g.arc(cx+Math.sin(i)*1.1,cy,27,a,q);g.stroke()}L([[cx-9,cy-9],[cx+9,cy+9]],4.5);L([[cx+9,cy-9],[cx-9,cy+9]],4.5);
 // mờ dần ra mép
 g.globalCompositeOperation='destination-out';for(const [a,p,q,u] of [[0,0,70,0],[W,0,W-70,0],[0,0,0,56],[0,H,0,H-56]]){const f=g.createLinearGradient(a,p,q,u);f.addColorStop(0,'rgba(0,0,0,1)');f.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=f;g.fillRect(0,0,W,H)}
 g.globalCompositeOperation='source-over';if(BD_CV.size>6)BD_CV.clear();BD_CV.set(key,c);return c}
// ===== bảng xem và ghép =====
const BDP=document.createElement('div');BDP.id='bdp';BDP.hidden=true;document.body.appendChild(BDP);let bdI=0;
BDP.addEventListener('pointerdown',e=>{if(e.target===BDP)BDP.hidden=true});
function baoOpen(i){if(!P.bao.length){toast('Chưa có Tàng Bảo Đồ nào');return}bdI=(i+P.bao.length)%P.bao.length;const b=P.bao[bdI];charPanel.close();
 BDP.innerHTML='<div class="bdw"><canvas id="bdCv" width="1400" height="788"></canvas><div class="bdt" style="color:#7a2a18">'+(P.bao.length>1?'Bản đồ '+(bdI+1)+' / '+P.bao.length+' · ':'')+'<b>'+BAO_N[b.t]+'</b></div><button class="fmx" id="bdX">✕</button>'+(P.bao.length>1?'<button class="bdn l" id="bdL">‹</button><button class="bdn r" id="bdR">›</button>':'')+'<button class="bdm" id="bdM">🗺️ Bản đồ lớn</button></div>';BDP.hidden=false;
 const g=cq('bdCv').getContext('2d');g.drawImage(BDGIAY,0,0,1400,788);g.globalCompositeOperation='multiply';g.drawImage(baoInk(b),140,119,1120,560);
 cq('bdX').onclick=()=>{BDP.hidden=true};if(cq('bdL')){cq('bdL').onclick=()=>baoOpen(bdI-1);cq('bdR').onclick=()=>baoOpen(bdI+1)}cq('bdM').onclick=()=>{BDP.hidden=true;openFullMap()}}
function baoJoin(){charPanel.close();const n=[1,2,3,4].map(i=>invN('bd-manh-'+i)),full=n.every(v=>v),ex=n.reduce((a,v)=>a+Math.max(0,v-1),0),miss=n.indexOf(0);
 BDP.innerHTML='<div class="bdj"><button class="fmx" id="bdX">✕</button><div class="bjh">🧩 Ghép Tàng Bảo Đồ</div><div class="bjg">'+n.map((v,i)=>'<div class="'+(v?'':'no')+'"><img src="'+withVer(ITEMS['bd-manh-'+(i+1)].icon)+'" alt=""><b>× '+v+'</b><small>'+BM_N[i].split('· ')[1]+'</small></div>').join('')+'</div><div class="bjn">'+(full?'Đủ bốn góc, có thể ghép.':'Còn thiếu '+n.filter(v=>!v).length+' góc.'+(ex>=3?'':' Cần 3 mảnh thừa để đổi một mảnh thiếu (đang thừa '+ex+').'))+'</div><div class="bjb">'+(!full&&miss>=0?'<button class="chgo ghost'+(ex>=3?'':' dis')+'" id="bjE">🔁 Đổi 3 mảnh thừa lấy '+BM_N[miss].split('· ')[1]+'</button>':'')+'<button class="chgo'+(full?'':' dis')+'" id="bjG">🗺️ Ghép Bản Đồ</button></div></div>';BDP.hidden=false;
 cq('bdX').onclick=()=>{BDP.hidden=true};if(cq('bjE'))cq('bjE').onclick=()=>{if(ex<3)return;let k=3;while(k--){let b=1;for(let i=1;i<=4;i++)if(invN('bd-manh-'+i)>invN('bd-manh-'+b))b=i;invTake('bd-manh-'+b,1)}invPut('bd-manh-'+(miss+1),1);SFX.play('absorb');baoJoin()};
 cq('bjG').onclick=()=>{if(!full)return;if(P.bao.length>=BAO_MAX){toast('Đang giữ '+BAO_MAX+' bản đồ, hãy đi đào bớt đã');return}const b=baoMake();if(!b){toast('Nét mực nhoè, thử ghép lại');return}for(let i=1;i<=4;i++)invTake('bd-manh-'+i,1);SFX.play('perfect');toast('Ghép thành Tàng Bảo Đồ: '+BAO_N[b.t]);baoOpen(P.bao.length-1)}}
{const _u=usePill;usePill=function(id,...a){const it=ITEMS[id];if(it&&it.baom){baoJoin();return false}if(it&&it.baod){baoOpen(0);return false}return _u(id,...a)}}
// ===== rơi mảnh =====
{const _s=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B;_s(x,y,L,boss,wolf);if(!b||b.fake||b.yt==='con'||b.yt==='xac'||b.canh)return;const p=b.boss?1:scene==='dam'?.055:scene==='wild'&&L>=3?.04:b.rock?.03:0;if(Math.random()<p*(b.yt==='qua'?.35:1))DROPS.push({id:'bd-manh-'+(1+((Math.random()*4)|0)),n:1,x,y:y+4,vx:(Math.random()-.5)*90,vy:20,z:0,vz:300,t:0})}}
// ===== đào và mở =====
const baoBtn=document.createElement('button');baoBtn.id='baoBtn';baoBtn.hidden=true;baoBtn.innerHTML='<b></b>';document.getElementById('ctxB').appendChild(baoBtn);
let baoNow=null,baoDig=null,baoFx=[];const BAO_T=4.2;
const baoG=[];   // thú canh mộ của rương đang đào
function baoGuard(b){const n=b.t===2?3:2,W=scene==='dam'?['bao','cao','dieu','nhen']:['bao','cao','vuon','nhen'];let L=Math.max(3,Math.min(12,P.lv+(b.t===2?1:0)));baoG.length=0;
 for(let i=0;i<n;i++){const g={ar:'',m:[],one:1},a=i/n*6.283+.6;let x=b.x+Math.cos(a)*190,y=b.y+Math.sin(a)*130;if(!walkOK(x,y,1)){x=b.x+(i-1)*40;y=b.y+60}YG.push(g);yFill(g,W[(Math.random()*W.length)|0],x,y,L);for(const m of g.m){m.canh=1;m.st='chase';m.hid=0;baoG.push(m)}kpBurst('khoi',x,y-20,10,200,{r:44})}
 banner.s='Yêu thú canh mộ xuất hiện!';banner.t=3;shake(5,.5);SFX.play('hurt')}
const KP_BOOK=(g)=>{const A=KPS.filter(it=>it.grade&&it.grade.includes(g)&&it.def.el&&(!P.root||hasEls(it.def))),N=A.filter(it=>!P.kp.learned[it.id]),S=N.length?N:A;return S.length?S[(Math.random()*S.length)|0].id:null};
const PHU_CO=(p,s)=>{const K=['ho','ho','dinh','hoa','loi','dt','ao'];return phuId(K[(Math.random()*K.length)|0],(Math.random()*3)|0,p,s)};   // phù của tu sĩ đời trước để lại trong mộ
function baoLoot(b){const R=(a,c)=>a+((Math.random()*(c-a+1))|0),L=[],add=(id,n=1)=>id&&ITEMS[id]&&L.push([id,n]),rare=['noc-xa','da-trao','trao-hoa-nha','ho-hoa-chau','noc-nang','han-chau','sung-dieu','loi-giac'],p=a=>a[(Math.random()*a.length)|0],hi=P.lv>=6;
 if(b.t===0){add(STONE_ID,R(60,120));add('ch-thach',R(6,12));add('bo-sua',1);add(p(rare),R(2,3));add(p(rare),1);if(Math.random()<.45)add(KP_BOOK('Hạ'));if(Math.random()<.4)add('tb-lang-'+p(FG_P)+'-'+(hi?2:1));if(Math.random()<.5)add('phu-giay-2',R(2,4))}
 else if(b.t===1){add(STONE_ID,R(180,320));add('ch-thach',R(18,30));add('ho-khi-phu',R(1,2));add('huyet-tinh',2);add(p(rare),3);add(p(rare),2);if(Math.random()<.6)add(KP_BOOK('Trung'));add('tb-lang-'+p(FG_P)+'-'+(Math.random()<.45?3:2));if(Math.random()<.45)add('tdt-'+p(['kim','loi','sat']));if(Math.random()<.5)add(PHU_CO(2,R(0,1)));if(Math.random()<.4)add('phu-giay-3',R(1,2))}
 else{add(STONE_ID,R(500,800));add('ch-thach',R(45,70));add('ho-khi-phu',3);add('huyet-tinh',R(4,5));add(kdtTC(),1);add(kdtTC(),1);add(p(rare),4);add('yeu-dan-1',3);if(Math.random()<.3)add('giao-chau');add(KP_BOOK(Math.random()<.55?'Thượng':'Trung'));add('tb-'+(P.lv>12?p(['hac','huyet','loan']):'lang')+'-'+p(FG_P)+'-'+(Math.random()<.15?3:Math.random()<.6?2:1));add('tdt-'+p(['kim','loi','sat']),R(1,2));add(PHU_CO(2,R(1,3)));if(Math.random()<.35)add(PHU_CO(3,0));add('phu-giay-4',R(1,2))}
 return L}
function baoOpenChest(b){b.st=2;b.ot=0;SFX.play('ascend');hitStop(.05);shake(4,.4);kpWave(b.x,b.y-10,190,'#ffe08a',{lw:10});baoFx.push(b);
 const L=baoLoot(b);L.forEach(([id,n],i)=>{const a=i/L.length*6.283+.3,s=80+Math.random()*70;DROPS.push({id,n,x:b.x,y:b.y+8,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5+18,z:30,vz:300+Math.random()*120,t:-.5})});
 banner.s='Mở '+BAO_N[b.t]+'!';banner.t=3;const i=P.bao.indexOf(b);if(i>=0)P.bao.splice(i,1);invTake('bao-do',1);P.baoOk=(P.baoOk||0)+1}
function baoTick(dt){
 for(let i=baoFx.length-1;i>=0;i--){baoFx[i].ot+=dt;if(baoFx[i].ot>9||baoFx[i].sc!==scene)baoFx.splice(i,1)}
 baoNow=null;let bd=1e9;if((scene==='wild'||scene==='dam')&&P.bao.length)for(const b of P.bao)if(b.sc===scene){const d=Math.hypot(P.x-b.x,(P.y-b.y)*1.2);if(d<bd){bd=d;baoNow=b}}
 const b=baoNow,ok=b&&started&&!P.lock&&!P.ks&&P.ko<=0&&!FD.to;
 if(baoDig){const q=baoDig;if(q.b!==b||P.hurt>0||movingInput()||P.atk>0||P.ks||P.dash>0||P.ko>0){floats.push({x:P.x,y:P.y-150,t:.9,s:'Ngắt đào',c:'#ff9a8a'});baoDig=null}
  else{q.t+=dt;const s=Math.floor(q.t/.7);if(s!==q.s){q.s=s;kpBurst('da',b.x+(Math.random()-.5)*30,b.y-8,7,190,{r:20});dust(b.x,b.y,5,0,0,60,1);SFX.play('hit');P.dir=dir8(b.x-P.x,b.y-P.y+.1)}if(q.t>=BAO_T){b.st=1;b.up=0;baoDig=null;shake(4,.3);SFX.play('hitH');kpBurst('da',b.x,b.y-10,18,320,{r:44});if(b.t>0&&!b.gd)baoGuard(b);else{b.gd=1;banner.s='Đào trúng '+BAO_N[b.t]+'!';banner.t=3}}}}
 if(b&&b.st===1){b.up=Math.min(1,(b.up??1)+dt*2);if(!b.gd){if(!baoG.length||!baoG.some(m=>BOARS.includes(m))){if(baoG.length&&baoG.every(m=>m.st==='dead'))b.gd=1;else if(bd<240)baoGuard(b)}else if(baoG.every(m=>m.st==='dead'))b.gd=1;if(b.gd){baoG.length=0;toast('Phong ấn đã tan, mở rương được rồi');SFX.play('perfect')}}}
 let s='';if(ok&&!baoDig&&bd<96){if(b.st===0)s=invN('bao-xeng')?'⛏️ Đào Kho Báu':'⛏️ Cần Xẻng Tầm Bảo';else if(b.st===1)s=b.gd?'🎁 Mở '+BAO_N[b.t]:'🔒 Hạ thú canh mộ trước'}
 setHid(baoBtn,!s);if(s&&baoBtn._t!==s){baoBtn._t=s;baoBtn.querySelector('b').textContent=s}
 if(b&&b.st===0&&bd<260&&!b.sn){b.sn=1;floats.push({x:P.x,y:P.y-165,t:1.6,s:'Dưới đất có linh khí lạ…',c:'#ffe08a',big:1});SFX.play('absorb')}else if(b&&bd>420)b.sn=0}
baoBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const b=baoNow;if(!b||baoDig)return;if(b.st===0){if(!invN('bao-xeng')){toast('Mua Xẻng Tầm Bảo ở Thợ Rèn, 80 Linh Thạch');return}setMed(0);P.atk=0;P.dir=dir8(b.x-P.x,b.y-P.y+.1);baoDig={b,t:0,s:-1}}else if(b.gd)baoOpenChest(b);if(typeof eatClick==='function')eatClick()});
{const _m=updateMinimap;updateMinimap=function(dt){baoTick(dt);_m(dt)}}
// ===== vẽ trong cảnh =====
const rg=(c,r,x,y,S,a=1)=>{if(!RUONG.complete||a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.drawImage(RUONG,c*256,r*256,256,256,x-S/2,y-S*.86,S,S);ctx.restore()};
function baoDraw(b){const S=150+b.t*14;if(b.st===0){if(baoDig&&baoDig.b===b){const k=baoDig.t/BAO_T;rg(k<.35?0:k<.7?1:2,3,b.x,b.y+16,130)}return}
 const c=b.st===2?(b.ot<2.2?2:3):b.gd&&Math.sin(t0*3)>.2?1:0,al=b.st===2?Math.min(1,9-b.ot):1,up=b.st===1?1-(b.up??1):0;rg(2,3,b.x,b.y+18,170,al*.95);if(b.st===2&&b.ot<2.2)glow('255,220,120',b.x,b.y-50,170,130,.7*Math.min(1,2.2-b.ot));else if(b.st===1)glow(b.t===2?'255,200,80':b.t===1?'90,240,210':'255,210,130',b.x,b.y-30,90,60,.3+.12*Math.sin(t0*4));rg(c,b.t,b.x+(b.st===1&&!b.gd?Math.sin(t0*40)*1.2:0),b.y+up*40,S,al*(1-up))}
{const _v=visObjs;visObjs=function(){const o=_v();if(scene==='wild'||scene==='dam')for(const b of P.bao.concat(baoFx)){if(b.sc!==scene||b.x<VIEW.x0-120||b.x>VIEW.x1+120||b.y<VIEW.y0-60||b.y>VIEW.y1+160)continue;o.push({y:b.st===0?b.y-20:b.y,f:()=>baoDraw(b)});if(b.t>0&&b.st<2)o.push({y:b.y-34,f:()=>rg(3,3,b.x+78,b.y-30,118)})}return o}}
{const _g=drawKPGround;drawKPGround=function(){const b=baoNow;if(b&&b.st===0&&!baoDig){const d=Math.hypot(P.x-b.x,P.y-b.y);if(d<330){const a=(1-d/330)*(.55+.25*Math.sin(t0*3));glow('255,214,110',b.x,b.y,60,30,a);ctx.save();ctx.fillStyle='rgba(255,230,150,'+a+')';for(let i=0;i<5;i++){const q=(t0*.5+i*.2)%1;ctx.fillRect(b.x+Math.sin(i*2.6+t0)*26,b.y-q*52,3,3)}ctx.restore()}}_g()}}
{const _d=drawPickBar;drawPickBar=function(){_d();if(!baoDig)return;const f=Math.min(1,baoDig.t/BAO_T),x=P.x-38,y=P.y+16;ctx.fillStyle='rgba(11,20,22,.8)';ctx.fillRect(x-1,y-1,78,10);ctx.fillStyle='#ffd27a';ctx.fillRect(x,y,76*f,8);ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.fillStyle='#ffe2a0';ctx.fillText('Đang đào…',P.x,y+24)}}
