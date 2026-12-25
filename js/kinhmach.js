// Kinh Mạch: Kỳ Kinh Bát Mạch, mỗi mạch 3 nấc, đả thông bằng tu vi đang có (không bao giờ tụt tầng).
// Tổng 8 mạch × (100 + 250 + 500) = 6.800 tu vi, đúng bằng một thanh tu vi đầy của Luyện Khí Tầng 12.
const KM_COST=[100,250,500],KM_LV=[1,4,7];   // chi phí và tầng cần có của nấc 1, 2, 3
P.km={};
const kmLv=k=>P.km&&P.km[k]||0,kmN=()=>KM.reduce((s,m)=>s+kmLv(m.k),0);
// f: tác dụng cộng dồn theo nấc
const kmF=k=>{const n=kmLv(k);return n&&P.lv>=1?KM.find(m=>m.k===k).f[n-1]:0};
// Chu Thiên: tăng tốc độ tu hành. Tối đa +12%, chỉ bằng khoảng 20% cảm ứng nên không thay được linh căn
const ZT_TIEU=.05,ZT_DAI=.12;
const ztTieu=()=>kmLv('nham')>=3&&kmLv('doc')>=3,ztDai=()=>KM.every(m=>kmLv(m.k)>=3);
const kmCult=()=>ztDai()?ZT_DAI:ztTieu()?ZT_TIEU:0;
// s: mặt vẽ (t trước, l lưng, tl cả hai) · one: một đường giữa · p: đường đi · h: huyệt [tên, dx, y] · toạ độ khung 200×224, dx từ trục giữa
const KM=[
 {k:'nham',n:'Nhâm Mạch',c:'#ff9a8a',s:'t',one:1,f:[4,8,15],e:v=>'Linh Khí tối đa +'+v+'%',p:[[0,194],[0,170],[0,112],[0,74],[0,53]],h:[['Hội Âm',0,194],['Quan Nguyên',0,172],['Đản Trung',0,112],['Thiên Đột',0,74],['Thừa Tương',0,53]],d:'Bể của các kinh âm. Từ Hội Âm lên giữa bụng, ngực, tới dưới môi.'},
 {k:'doc',n:'Đốc Mạch',c:'#ffd76a',s:'l',one:1,f:[3,5,8],e:v=>'Tấn Công +'+v+'%',p:[[0,196],[0,158],[0,122],[0,74],[0,46],[0,21]],h:[['Trường Cường',0,196],['Mệnh Môn',0,158],['Chí Dương',0,122],['Đại Chùy',0,74],['Bách Hội',0,21]],d:'Bể của các kinh dương. Dọc sống lưng, từ xương cùng lên gáy tới đỉnh đầu.'},
 {k:'xung',n:'Xung Mạch',c:'#ff7ac0',s:'t',f:[4,8,15],e:v=>'Sinh Lực +'+v+'%',p:[[2,190],[9,178],[11,150],[12,122],[11,98],[7,76],[6,58]],h:[['Khí Xung',9,178],['U Môn',12,126]],d:'Bể của mười hai kinh. Sát hai bên đường giữa bụng, lên ngực, tới họng.'},
 {k:'doi',n:'Đới Mạch',c:'#8dffb8',s:'tl',belt:1,f:[4,8,15],e:v=>'Phòng Thủ +'+v+'%',p:[[27,151],[15,158],[0,161]],h:[['Đới Mạch',26,152]],d:'Vòng quanh eo như dây đai, bó giữ các kinh chạy dọc thân.'},
 {k:'akieu',n:'Âm Kiều Mạch',c:'#7fd0ff',s:'t',f:[5,10,20],e:v=>'Phóng đỡ tốn '+v+'% thể lực',p:[[20,206],[48,204],[74,199],[83,192],[66,184],[36,180],[19,170],[18,140],[18,106],[10,74],[7,42]],h:[['Chiếu Hải',22,206],['Tình Minh',7,42]],d:'Từ mắt cá trong, men chân lên bụng ngực, tới khoé mắt.'},
 {k:'dkieu',n:'Dương Kiều Mạch',c:'#ffb35a',s:'l',f:[2,4,8],e:v=>'Tốc Độ +'+v,p:[[24,208],[60,207],[86,200],[91,190],[70,181],[40,175],[26,152],[29,114],[36,87],[11,70],[11,42]],h:[['Thân Mạch',26,208],['Cự Cốt',36,87]],d:'Từ mắt cá ngoài, men mặt ngoài chân, hông, vai, lên đầu.'},
 {k:'aduy',n:'Âm Duy Mạch',c:'#c9a0ff',s:'t',f:[6,12,25],e:v=>'Hồi Linh Khí +'+v+'%',p:[[44,209],[74,206],[90,196],[86,187],[62,177],[34,172],[25,158],[24,132],[25,112],[16,84],[4,66]],h:[['Trúc Tân',48,209],['Kỳ Môn',24,124]],d:'Từ bắp chân trong, lên bụng, sườn, ngực, tới họng. Nối các kinh âm.'},
 {k:'dduy',n:'Dương Duy Mạch',c:'#9ff0e8',s:'l',f:[4,8,15],e:v=>'Kháng hiệu ứng +'+v+'%',p:[[16,203],[50,200],[76,194],[60,186],[26,179],[14,154],[18,116],[25,86],[7,66],[6,32]],h:[['Kim Môn',18,203],['Phong Trì',7,60]],d:'Từ mắt cá ngoài, dọc chân, lưng, vai, tới gáy. Nối các kinh dương.'}];
// ===== nối vào chỉ số =====
{const _t=tpMod;tpMod=function(s){_t(s);if(P.lv<1)return;const q=s.pc;q.mp+=kmF('nham')/100;q.atk+=kmF('doc')/100;q.hp+=kmF('xung')/100;q.def+=kmF('doi')/100;s.spd+=kmF('dkieu');if(kmF('dduy'))s.res=Math.min(75,(s.res||0)+kmF('dduy'))}}
// ===== đả thông =====
let kmSel='nham',kmSide='t',kmFlash=0;
function kmOpen(k){
 const m=KM.find(x=>x.k===k),n=kmLv(k);if(!m||n>=3)return;
 if(P.lv>12){toast('Đã Trúc Cơ, kinh mạch khép lại, không đả thông được nữa');return}
 if(!P.root||P.lv<1){toast('Cần đạt Luyện Khí Tầng 1 mới dẫn khí vào kinh mạch được');return}
 if(P.lv<KM_LV[n]){toast('Nấc '+(n+1)+' cần Luyện Khí Tầng '+KM_LV[n]);return}
 if(P.exp<KM_COST[n]){toast('Tu vi chưa đủ: cần '+KM_COST[n]+', đang có '+Math.floor(P.exp));return}
 const t0_=ztTieu(),d0=ztDai();P.exp-=KM_COST[n];P.peak=0;P.km[k]=n+1;refreshStats();kmFlash=1;
 SFX.play(n===2?'ascend':'absorb');spark(P.x,P.y-60,m.c,18,100,.9,40);
 if(ztDai()&&!d0){banner.s='Đại Chu Thiên viên mãn';banner.t=3.5;toast('Bát mạch thông suốt · Đại Chu Thiên: tốc độ tu hành +'+ZT_DAI*100+'%');SFX.play('grand')}
 else if(ztTieu()&&!t0_){banner.s='Tiểu Chu Thiên vận chuyển';banner.t=3;toast('Nhâm Đốc tương thông · Tiểu Chu Thiên: tốc độ tu hành +'+ZT_TIEU*100+'%')}
 saveNow();lcRender();kmRender();kmFlash=0}
// ===== hình: bóng đen ngồi thiền trước vầng linh quang =====
const KM_BODY=[[0,58],[7.5,59],[8.5,67],[14,73],[28,78],[41,84],[48,97],[53,118],[58,139],[65,155],[75,166],[87,176],[96,188],[95,201],[80,209],[52,213],[24,214],[0,213]];
const KM_GAP=[[32,106],[38,124],[45,143],[53,158],[60,168],[46,171],[33,171],[28,160],[27,146],[30,126]];   // khoảng trống giữa tay và thân
const kmPath=(pts,sg)=>{const P_=pts.map(([x,y])=>[100+x*sg,y]);let s='M'+P_[0].join(' ');for(let i=0;i<P_.length-1;i++){const a=P_[Math.max(0,i-1)],b=P_[i],c=P_[i+1],d=P_[Math.min(P_.length-1,i+2)],q=v=>v.toFixed(1);
 s+='C'+q(b[0]+(c[0]-a[0])/6)+' '+q(b[1]+(c[1]-a[1])/6)+' '+q(c[0]-(d[0]-b[0])/6)+' '+q(c[1]-(d[1]-b[1])/6)+' '+q(c[0])+' '+q(c[1])}return s};
function kmFigure(side,khieu){
 const back=side==='l',gap=q=>kmPath(KM_GAP.concat([KM_GAP[0]]),q)+'Z',all=kmN()/24;
 const body=kmPath(KM_BODY,1)+' '+kmPath(KM_BODY.slice().reverse(),-1).replace('M','L')+'Z '+gap(1)+' '+gap(-1);
 let g='<defs><radialGradient id="kmh"><stop offset="0" stop-color="#b8ffe9" stop-opacity="'+(.5+.3*all)+'"/><stop offset=".45" stop-color="#5fc4ac" stop-opacity="'+(.27+.2*all)+'"/><stop offset="1" stop-color="#2f6f68" stop-opacity="0"/></radialGradient></defs>'+
  '<ellipse cx="100" cy="122" rx="128" ry="118" fill="url(#kmh)"/><circle class="kmr" cx="100" cy="104" r="88"/><circle class="kmr" cx="100" cy="104" r="80" stroke-dasharray="1.5 6"/><ellipse cx="100" cy="211" rx="104" ry="9" fill="rgba(0,0,0,.45)"/>'+
  '<g class="kmb"><path fill-rule="evenodd" d="'+body+'"/><path d="M100 20C110.5 20 116 28.5 115.6 39.5C115.2 50.5 108 62 100 62C92 62 84.8 50.5 84.4 39.5C84 28.5 89.5 20 100 20Z"/><path d="M100 5C105.6 5 108.4 9 108 13.5C107.6 17.5 104.5 22 100 22C95.5 22 92.4 17.5 92 13.5C91.6 9 94.4 5 100 5Z"/></g>'+
  '<g class="kmc">'+(back?'<path d="M22 197C50 205 72 206 100 206C128 206 150 205 178 197"/>':'<path d="M14 190C44 188 84 196 128 208"/><path d="M186 190C164 189 140 192 118 198"/>')+'</g>';
 if(khieu!==undefined)return '<svg viewBox="-14 0 228 222" aria-label="Pháp khiếu">'+g+khieu+'</svg>';
 for(const m of KM){if(!m.s.includes(side))continue;const on=m.k===kmSel,n=kmLv(m.k);
  const ds=m.one?[kmPath(m.p,1)]:m.belt?[kmPath(m.p.concat(m.p.slice(0,-1).reverse().map(([x,y])=>[-x,y])),1)]:[kmPath(m.p,1),kmPath(m.p,-1)];
  g+='<g class="kml n'+n+(on?' on':'')+(on&&kmFlash?' fsh':'')+'" style="--c:'+m.c+'" data-k="'+m.k+'">'+ds.map(d=>'<path class="hit" d="'+d+'"/><path class="ln" d="'+d+'"/>'+(n?'<path class="fl" d="'+d+'"/>':'')).join('')+
   m.h.map(([t,x,y])=>(x?[1,-1]:[1]).map(q=>'<circle cx="'+(100+x*q)+'" cy="'+y+'" r="'+(on?3:n?2.1:1.6)+'"/>').join('')+(on?'<text x="'+(100+x+6)+'" y="'+(y+3)+'">'+t+'</text>':'')).join('')+'</g>'}
 if(!back)g+=[172,112,37].map(y=>'<circle class="dt" cx="100" cy="'+y+'" r="6.5"/>').join('');
 return '<svg viewBox="-14 0 228 222" aria-label="'+(back?'Mặt lưng':'Mặt trước')+'">'+g+'</svg>'}
function kmRender(){
 const tc=P.lv>12;document.querySelector('#lcP .lcr').classList.toggle('tc',tc);$('kmTd').textContent=tc?'✦ Pháp Khiếu ':'🧘 Kinh Mạch ';if(tc){$('kmN').textContent='';khTom();return}
 const m=KM.find(x=>x.k===kmSel),n=kmLv(m.k),open=KM.filter(x=>kmLv(x.k)>=3).length;if(!m.s.includes(kmSide))kmSide=m.s[0];
 $('kmN').textContent='Kỳ Kinh Bát Mạch · thông '+open+'/8';
 $('kmF').innerHTML=kmFigure(kmSide)+'<button class="kmflip" data-flip="1">⟲ '+(kmSide==='t'?'Mặt trước':'Mặt lưng')+'</button>';
 $('kmL').innerHTML=KM.map(x=>'<button data-k="'+x.k+'" style="--c:'+x.c+'"'+(x.k===kmSel?' class="on"':'')+'><span>'+x.n.replace(' Mạch','')+'</span><u>'+[1,2,3].map(i=>'<i'+(kmLv(x.k)>=i?' class="f"':'')+'></i>').join('')+'</u></button>').join('')+
  '<div class="zt'+(ztTieu()?' on':'')+'"><b>Tiểu Chu Thiên</b>Nhâm + Đốc viên mãn<br>Tu hành +'+ZT_TIEU*100+'%</div><div class="zt'+(ztDai()?' on':'')+'"><b>Đại Chu Thiên</b>Đủ 8 mạch viên mãn<br>Tu hành tổng +'+ZT_DAI*100+'%</div>';
 const lock=n<3&&P.lv<KM_LV[n],poor=n<3&&P.exp<KM_COST[n];
 $('kmI').innerHTML='<div class="kmt"><b style="color:'+m.c+'">'+m.n+'</b><p>'+m.d+'</p><p class="ef">'+(n?'<em>Đang có: '+m.e(m.f[n-1])+'</em>':'<span>Chưa đả thông</span>')+(n<3?'<span> → Nấc '+(n+1)+': '+m.e(m.f[n])+'</span>':'')+'</p></div>'+
  (n>=3?'<div class="kmdone">Đã<br>viên mãn</div>':'<button class="kmgo'+(lock||poor?' dis':'')+'" data-go="'+m.k+'"><b>'+(lock?'🔒 Cần Tầng '+KM_LV[n]:'Đả thông nấc '+(n+1))+'</b><small>'+KM_COST[n]+' tu vi · có '+Math.floor(P.exp)+'</small></button>')}
