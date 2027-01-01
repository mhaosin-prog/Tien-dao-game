// BIA THIÊN KIÊU: bảng vinh danh ở quảng trường Thiên Cơ Thành. Ba bảng: Cảnh Giới, Chiến Lực, Phú Hào (chỉ hiện thứ hạng, không hiện số linh thạch).
// Máy chủ: bia/{uid}/{ô} {ten,lv,e phần tu vi 0..1,cl chiến lực,tien,nh ngoại hình,at}. Mỗi máy tự ghi của mình, lúc xem thì đọc hết rồi tự xếp hạng.
const BIA={L:[],t:0,tab:'lv',gui:0,sig:'',dang:0,raf:0,f:-1},BIA_N=20;
const biaLuc=()=>Math.round(ST.atkT*(1+Math.min(1,ST.crT/100)*(ST.cd/100-1))*3+ST.hp/4+ST.def*2+ST.mp/20);
const BIA_TAB={lv:['Cảnh Giới','Tu vi cao nhất thành',(a,b)=>b.lv-a.lv||b.e-a.e||a.at-b.at],cl:['Chiến Lực','Tính từ chỉ số thật của nhân vật',(a,b)=>b.cl-a.cl||b.lv-a.lv],tien:['Phú Hào','Chỉ nói ai giàu, không nói giàu bao nhiêu',(a,b)=>b.tien-a.tien||b.lv-a.lv]};
const BIA_DANH={lv:['Thiên Kiêu Đệ Nhất','Thiên Kiêu Đệ Nhị','Thiên Kiêu Đệ Tam'],cl:['Chiến Thần','Võ Tôn','Hào Kiệt'],tien:['Phú Khả Địch Quốc','Kim Ngọc Mãn Đường','Gia Tài Vạn Quán']};
// ===== ghi tên mình lên bia =====
function biaGhi(){if(!clCo()||!started||SG||DU||ageDead||CL.nghi||CL.u!==MANG.uid||!SAVE.slot||!P.root)return;const now=performance.now();if(now-BIA.gui<(BIA.sig?12e4:8e3))return;const d={ten:String(P.name||'').slice(0,16),lv:P.lv,e:Math.round(Math.min(1,P.exp/expNeed())*1000)/1000||0,cl:biaLuc()||0,tien:stoneN(),nh:nhKhoa(P.nh)||''},s=JSON.stringify(d);BIA.gui=now;if(s===BIA.sig)return;BIA.sig=s;MANG.T.dat('bia/'+MANG.uid+'/'+SAVE.slot,Object.assign(d,{at:MANG.T.gio()})).catch(e=>{BIA.sig='';BIA.gui=now+6e5;console.warn('Chưa ghi được lên bia',e)})}
function biaLoc(D){const L=[];for(const u in D||{})for(const o in D[u]||{}){const q=D[u][o];if(!q||typeof q.ten!=='string'||![q.lv,q.e,q.cl,q.tien].every(v=>typeof v==='number'&&isFinite(v)&&v>=0))continue;L.push({u,o:+o,ten:q.ten.slice(0,16),lv:Math.min(16,q.lv|0),e:Math.min(1,q.e),cl:q.cl,tien:q.tien,nh:nhKhoa(q.nh)||'',at:q.at||0,toi:u===MANG.uid&&+o===SAVE.slot})}return L}
async function biaDoc(ep){if(!clCo())return false;if(!ep&&BIA.t&&Date.now()-BIA.t<3e5)return true;if(BIA.dang)return BIA.dang;return BIA.dang=clHan(MANG.T.lay('bia'),12000).then(D=>{BIA.L=biaLoc(D);BIA.t=Date.now();BIA.loi='';return true}).catch(e=>{BIA.loi=mangLoi(e);BIA.t=Date.now()-24e4;return false}).finally(()=>{BIA.dang=0})}
const biaXep=k=>BIA.L.slice().sort(BIA_TAB[k][2]);
// ===== bảng =====
const biaP=document.createElement('div');biaP.id='biaP';biaP.hidden=true;document.body.appendChild(biaP);
function biaMo(){if(!started||!biaP.hidden)return;if(P.med)setMed(0);for(const h in held)held[h]=0;P.lock=1;toastEl.style.opacity=0;BIA.gui=BIA.sig?BIA.gui:0;biaP.hidden=false;
 biaP.innerHTML='<div class="bt"><div class="tb">'+Object.keys(BIA_TAB).map(k=>'<button data-k="'+k+'">'+BIA_TAB[k][0]+'</button>').join('')+'</div><h2>Thiên Kiêu Bảng</h2><button class="x" aria-label="Đóng">✕</button></div><div class="bb"><div class="bd"></div><div class="bl"></div></div>';biaVe();
 if(!clCo())return;biaGhi();setTimeout(()=>biaDoc(1).then(()=>{if(!biaP.hidden)biaVe()}),300)}
function biaDong(){if(biaP.hidden)return;biaP.hidden=true;biaP.innerHTML='';cancelAnimationFrame(BIA.raf);P.lock=0;eatClick()}
const biaGt=(k,q,i)=>k==='cl'?'⚔ '+q.cl.toLocaleString('vi'):k==='tien'?(i<3?BIA_DANH.tien[i]:realmName(q.lv)):realmName(q.lv);
function biaVe(){const k=BIA.tab,A=biaXep(k),D=biaP.querySelector('.bd'),B=biaP.querySelector('.bl');for(const b of biaP.querySelectorAll('.tb button'))b.classList.toggle('on',b.dataset.k===k);
 if(!clCo()){D.innerHTML='<p class="tr">Đăng nhập Google thì tên bạn mới được khắc lên bia, và mới xem được người khác.</p>';B.innerHTML='';return}
 if(!A.length){D.innerHTML='<p class="tr">'+(BIA.loi||(BIA.t?'Mặt bia còn trống. Chơi thêm vài phút, tên bạn sẽ được khắc đầu tiên.':'Đang đọc mặt bia…'))+'</p>';B.innerHTML='';return}
 D.innerHTML='<div class="buc">'+[1,0,2].map(i=>{const q=A[i];return '<div class="h h'+(i+1)+(q&&q.toi?' toi':'')+'"><div class="hq"></div><canvas width="280" height="300"></canvas><div class="de"><i>'+(i+1)+'</i></div><b>'+(q?svEsc(q.ten):'Còn trống')+'</b><small>'+(q?k==='tien'?BIA_DANH.tien[i]:BIA_DANH[k][i]:'')+'</small><em>'+(q&&k!=='tien'?biaGt(k,q,i):q?realmName(q.lv):'')+'</em></div>'}).join('')+'</div>';
 const me=A.findIndex(q=>q.toi),h=(q,i)=>'<li class="'+(q.toi?'toi':'')+(i<10?' m':'')+'"><i>'+(i+1)+'</i><img data-nh="'+q.nh+'" src="'+(nhAv(q.nh)||withVer('assets/ui/avatar-default.png'))+'" alt=""><span><b>'+svEsc(q.ten)+'</b><small>'+biaGt(k,q,i)+'</small></span></li>';
 B.innerHTML='<p>'+BIA_TAB[k][1]+'</p><ul>'+(A.length>3?A.slice(3,BIA_N).map((q,i)=>h(q,i+3)).join(''):'<li class="tr">Từ hạng 4 trở xuống còn trống</li>')+'</ul><div class="me">'+(me>=0?h(A[me],me):'<li class="toi"><span><b>Bạn chưa có tên trên bia</b><small>Tên được khắc sau vài giây chơi</small></span></li>')+'</div>';
 BIA.top=A.slice(0,3);BIA.f=-1;cancelAnimationFrame(BIA.raf);BIA.raf=requestAnimationFrame(biaNhip)}
// ba người đứng trên bục: lấy đúng tấm hình đã tô theo ngoại hình của họ
function biaNhip(t){if(biaP.hidden)return;BIA.raf=requestAnimationFrame(biaNhip);const f=Math.floor(t/300)%4,C=biaP.querySelectorAll('.buc canvas'),goc=IMGS.find(i=>i.nhk==='p8-idle4');let du=1;if(!goc||!C.length)return;const V=[1,0,2];
 for(let j=0;j<3;j++){const q=BIA.top[V[j]];if(!q)continue;const im=q.nh?nhAnh('p8-idle4',q.nh):goc;if(!im)du=0}
 if(f===BIA.f&&du===BIA.du)return;BIA.f=f;BIA.du=du;const nh=P.nh;P.nh='';try{for(let j=0;j<3;j++){const q=BIA.top[V[j]],g=C[j].getContext('2d');g.clearRect(0,0,280,300);if(!q)continue;const im=(q.nh&&nhAnh('p8-idle4',q.nh))||goc;if(!im.naturalWidth)continue;g.imageSmoothingEnabled=false;g.fillStyle='rgba(0,0,0,.34)';g.beginPath();g.ellipse(140,288,58,8,0,0,7);g.fill();if(q.nh&&im===goc)g.globalAlpha=.35;g.drawImage(im,f*280,0,280,290,0,6,280,290);g.globalAlpha=1}}finally{P.nh=nh}}
biaP.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target===biaP)biaDong()});
biaP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.className==='x'){biaDong();return}if(b.dataset.k){BIA.tab=b.dataset.k;SFX.play('step');biaVe()}});
addEventListener('keydown',e=>{if(e.key==='Escape')biaDong()});
// ===== ngoài quảng trường: tên ba người đầu bảng sáng trên mặt bia =====
function biaKhac(){const A=BIA.L.length?biaXep('lv').slice(0,3):[];if(!A.length)return;const x=1360*TSC,y=622*TSC,M=['#ffd870','#dfe9f5','#eeb27c'],s=.72+.28*Math.sin(t0*1.8);ctx.save();ctx.textAlign='center';ctx.shadowBlur=GFX.q==='low'?0:9;ctx.font='700 13px Lora,Georgia,serif';ctx.fillStyle=ctx.shadowColor='rgba(150,235,255,'+s+')';ctx.fillText('THIÊN KIÊU',x,y);
 A.forEach((q,i)=>{let c=15-i;const ten=q.ten;do{ctx.font='700 '+c+'px Lora,Georgia,serif'}while(ctx.measureText(ten).width>98&&--c>7);ctx.globalAlpha=i?.86:s*.3+.7;ctx.fillStyle=ctx.shadowColor=M[i];ctx.fillText(ten,x,y+30+i*27)});ctx.restore()}
{const _=thnVeNen;thnVeNen=function(){_();biaKhac()}}
{const _=drawOcc;drawOcc=function(o){_(o);if(o.k==='bia'&&THN.on)biaKhac()}}
const biaB=document.createElement('button');biaB.id='biaBtn';biaB.hidden=true;biaB.innerHTML='<b>🏆 Bia Thiên Kiêu</b>';document.getElementById('ctxB').appendChild(biaB);tapBtn(biaB,biaMo);
let biaCd=0;{const _=updateMinimap;updateMinimap=function(dt){_(dt);const g=thnO()&&!P.lock&&!DU&&Math.hypot(P.x/TSC-1360,(P.y/TSC-790)*1.5)<135;setHid(biaB,!g);if((biaCd-=dt||.016)>0)return;biaCd=3;if(!started||SG)return;biaGhi();if(thnO()&&clCo()&&!BIA.t)biaDoc()}}
MANG.khi.push(()=>{BIA.L=[];BIA.t=0;BIA.sig='';BIA.gui=0});{const _=saveLoad;saveLoad=function(i){BIA.sig='';BIA.gui=performance.now();_(i)}}
