// Bảng Linh Căn · Kinh Mạch (nút riêng cạnh nút Nhân vật)
// Trái: linh căn, từng thuộc tính theo % cảm ứng, Quy Tắc. Phải: sơ đồ Kỳ Kinh Bát Mạch (mặt trước / mặt lưng).
// Kinh mạch hiện mới là sơ đồ, chưa có tác dụng.
const lcBtn=document.createElement('button');lcBtn.id='lcBtn';lcBtn.setAttribute('aria-label','Linh căn và kinh mạch');
lcBtn.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.6"/><path d="M12 7.6V15M12 11c-3 0-5 1-6 4M12 11c3 0 5 1 6 4M12 15l-3 6M12 15l3 6"/></svg><span>Linh căn</span>';
document.body.appendChild(lcBtn);
const lcP=document.createElement('div');lcP.id='lcP';lcP.hidden=true;
lcP.innerHTML='<div class="lcbox" role="dialog" aria-label="Linh căn và kinh mạch"><div class="lcbar"><span class="lct">🌱 Linh Căn</span><span class="lct r">🧘 Kinh Mạch <small id="kmN"></small></span><button class="lcx" id="lcX" aria-label="Đóng">✕</button></div><div class="lcbody"><div class="lcl" id="lcL"></div><div class="lcr"><div class="kmfig" id="kmF"></div><div class="kmside"><div class="kmlist" id="kmL"></div><div class="kminfo" id="kmI"></div></div></div></div></div>';
document.body.appendChild(lcP);
// ===== hình người: toạ độ theo khung 200×360, dx tính từ trục giữa, đối xứng hai bên =====
const KM_BODY=[[0,50],[6.5,52],[7,61],[12,66],[26,71],[37,77],[43,87],[46,104],[50,128],[56,152],[61,174],[65,189],[64,202],[59,207],[55.5,198],[53,182],[46,158],[40,134],[35,113],[31.5,102],[29,118],[25.5,136],[24.5,147],[27.5,161],[30,177],[30,198],[27,222],[23.5,246],[24.5,266],[22,288],[17.5,310],[18,321],[25,332],[21,337],[9.5,336.5],[7.5,326],[8.5,310],[9.5,286],[6.5,262],[6.5,244],[5,215],[1.2,191],[0,189]];
// s: mặt vẽ (t trước, l lưng, tl cả hai) · one: chỉ một đường giữa · h: huyệt [tên, dx, y]
const KM=[
 {k:'nham',n:'Nhâm Mạch',c:'#ff9a8a',s:'t',one:1,p:[[0,186],[0,150],[0,104],[0,66],[0,47]],h:[['Hội Âm',0,186],['Quan Nguyên',0,166],['Đản Trung',0,104],['Thiên Đột',0,66],['Thừa Tương',0,47]],d:'Bể của các kinh âm. Chạy giữa thân trước, từ Hội Âm lên bụng, ngực, tới dưới môi.'},
 {k:'doc',n:'Đốc Mạch',c:'#ffd76a',s:'l',one:1,p:[[0,186],[0,146],[0,112],[0,66],[0,40],[0,14]],h:[['Trường Cường',0,186],['Mệnh Môn',0,148],['Chí Dương',0,112],['Đại Chùy',0,66],['Bách Hội',0,14]],d:'Bể của các kinh dương. Chạy dọc sống lưng, từ xương cùng lên gáy tới đỉnh đầu.'},
 {k:'xung',n:'Xung Mạch',c:'#ff7ac0',s:'t',p:[[2,182],[7,170],[8,140],[9,112],[9,88],[6,64],[5,50]],h:[['Khí Xung',7,170],['U Môn',9,116]],d:'Bể của mười hai kinh. Đi sát hai bên đường giữa bụng, lên ngực, tới họng.'},
 {k:'doi',n:'Đới Mạch',c:'#8dffb8',s:'tl',belt:1,p:[[24,142],[14,149],[0,152]],h:[['Đới Mạch',23,143]],d:'Vòng quanh eo như dây đai, bó giữ các kinh chạy dọc thân.'},
 {k:'akieu',n:'Âm Kiều Mạch',c:'#7fd0ff',s:'t',p:[[11,324],[11,300],[11,245],[9,205],[14,172],[15,130],[15,94],[9,62],[7,36]],h:[['Chiếu Hải',11,322],['Tình Minh',7,36]],d:'Từ mắt cá trong, men mặt trong chân lên bụng ngực, tới khoé mắt.'},
 {k:'dkieu',n:'Dương Kiều Mạch',c:'#ffb35a',s:'l',p:[[17,324],[17,290],[21,245],[25,185],[21,142],[27,100],[31,78],[11,58],[10,36]],h:[['Thân Mạch',17,322],['Cự Cốt',31,78]],d:'Từ mắt cá ngoài, men mặt ngoài chân, hông, vai, lên đầu.'},
 {k:'aduy',n:'Âm Duy Mạch',c:'#c9a0ff',s:'t',p:[[14,300],[16,250],[17,205],[21,170],[20,140],[22,108],[14,76],[4,58]],h:[['Trúc Tân',14,292],['Kỳ Môn',21,116]],d:'Từ bắp chân trong, lên bụng, sườn, ngực, tới họng. Nối các kinh âm.'},
 {k:'dduy',n:'Dương Duy Mạch',c:'#9ff0e8',s:'l',p:[[12,326],[11,290],[14,245],[17,190],[13,142],[17,104],[22,78],[7,58],[5,28]],h:[['Kim Môn',12,324],['Phong Trì',7,52]],d:'Từ mắt cá ngoài, dọc chân, lưng, vai, tới gáy. Nối các kinh dương.'}];
let kmSel='nham',lcOpenK=null;
const kmPath=(pts,sg)=>{const P_=pts.map(([x,y])=>[100+x*sg,y]);let s='M'+P_[0].join(' ');for(let i=0;i<P_.length-1;i++){const a=P_[Math.max(0,i-1)],b=P_[i],c=P_[i+1],d=P_[Math.min(P_.length-1,i+2)],q=v=>v.toFixed(1);
 s+='C'+q(b[0]+(c[0]-a[0])/6)+' '+q(b[1]+(c[1]-a[1])/6)+' '+q(c[0]-(d[0]-b[0])/6)+' '+q(c[1]-(d[1]-b[1])/6)+' '+q(c[0])+' '+q(c[1])}return s};
function kmFigure(side){
 const back=side==='l',body=kmPath(KM_BODY,1)+' '+kmPath(KM_BODY.slice().reverse(),-1).replace('M','L')+'Z';
 // bóng người: một khối liền không viền, sáng mờ, chân tan vào sương
 const id='km'+side;let g='<defs><linearGradient id="'+id+'g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="344"><stop offset="0" stop-color="#a9f5e0" stop-opacity=".5"/><stop offset=".45" stop-color="#5fb8a4" stop-opacity=".38"/><stop offset="1" stop-color="#2f6f68" stop-opacity=".2"/></linearGradient>'+
  '<radialGradient id="'+id+'h"><stop offset="0" stop-color="#8ff0d8" stop-opacity=".2"/><stop offset=".6" stop-color="#5fb8a4" stop-opacity=".07"/><stop offset="1" stop-color="#5fb8a4" stop-opacity="0"/></radialGradient>'+
  '<clipPath id="'+id+'c"><path d="'+body+'"/><path d="M100 17C109.5 17 114 25 113.6 35C113.2 45 107 56 100 56C93 56 86.8 45 86.4 35C86 25 90.5 17 100 17Z"/><path d="M100 4C105 4 107.5 7.6 107 11.5C106.6 15 104 18.5 100 18.5C96 18.5 93.4 15 93 11.5C92.5 7.6 95 4 100 4Z"/></clipPath></defs>'+
  '<ellipse cx="100" cy="150" rx="98" ry="172" fill="url(#'+id+'h)"/><g class="kmb"><rect x="20" y="0" width="160" height="344" fill="url(#'+id+'g)" clip-path="url(#'+id+'c)"/></g>';
 for(const m of KM){if(!m.s.includes(side))continue;const on=m.k===kmSel,cl='class="kml'+(on?' on':'')+'" style="--c:'+m.c+'"';
  const ds=m.one?[kmPath(m.p,1)]:m.belt?[kmPath(m.p.concat(m.p.slice(0,-1).reverse().map(([x,y])=>[-x,y])),1)]:[kmPath(m.p,1),kmPath(m.p,-1)];
  g+='<g '+cl+' data-k="'+m.k+'">'+ds.map(d=>'<path class="hit" d="'+d+'"/><path class="ln" d="'+d+'"/>'+(on?'<path class="fl" d="'+d+'"/>':'')).join('')+
   m.h.map(([n,x,y])=>(x?[1,-1]:[1]).map(q=>'<circle cx="'+(100+x*q)+'" cy="'+y+'" r="'+(on?3.4:2.1)+'"/>').join('')+(on?'<text x="'+(x?100+x+7:109)+'" y="'+(y+3.4)+'">'+n+'</text>':'')).join('')+'</g>'}
 if(!back)g+=[['Hạ',166],['Trung',104],['Thượng',30]].map(([n,y])=>'<circle class="dt" cx="100" cy="'+y+'" r="7"/>').join('');
 return '<figure><svg viewBox="28 0 144 344" aria-label="'+(back?'Mặt lưng':'Mặt trước')+'">'+g+'</svg><figcaption>'+(back?'Mặt lưng':'Mặt trước')+'</figcaption></figure>'}
function kmRender(){
 const m=KM.find(x=>x.k===kmSel);$('kmN').textContent='Kỳ Kinh Bát Mạch · 0/8';
 $('kmF').innerHTML=kmFigure('t')+kmFigure('l');
 $('kmL').innerHTML=KM.map(x=>'<button data-k="'+x.k+'" style="--c:'+x.c+'"'+(x.k===kmSel?' class="on"':'')+'><i></i>'+x.n+'</button>').join('');
 $('kmI').innerHTML='<b style="color:'+m.c+'">'+m.n+'</b><p>'+m.d+'</p><small>🔒 Chưa khai thông</small>'}
// ===== linh căn =====
function lcRender(){
 const r=P.root,L=$('lcL');if(!r){L.innerHTML='<div class="lcnone">Chưa khai mở linh căn</div>';return}
 const R=ROOTS[r.tier],n=r.el.length,x=v=>'×'+fmtN(v);
 L.innerHTML='<div class="lchead"><b style="color:'+R.c+'">'+R.n+'</b><span>'+n+' thuộc tính</span></div>'+
  '<div class="lcst"><div><small>Tu hành</small><b>'+x(rootSpd(r))+'</b></div><div><small>Cảm ứng</small><b>'+Math.round(pcAvg(r))+'%</b></div><div><small>Linh Khí</small><b>×'+n+'</b></div></div>'+
  '<div class="lcels'+(n>6?' many':'')+'">'+r.el.map(k=>{const p=rootPc(k),g=gradeOf(p),op=n<=3||lcOpenK===k;
   return '<div class="lce'+(op?' op':'')+'" data-k="'+k+'" style="--c:'+ELI[k].c+'"><img src="'+withVer('assets/elements/'+k+'.png')+'" alt=""><span class="nm">'+ELI[k].n+'</span><span class="br"><i style="width:'+p+'%"></i><u style="left:25%"></u><u style="left:50%"></u><u style="left:75%"></u></span><span class="gr" style="color:'+g.c+'">'+g.n+'</span><b>'+p+'%</b>'+
    (op?'<p>Sức mạnh '+x(pcPow(p))+' · hấp thu linh khí '+p+'%<br>'+EL_INFO[k]+'</p>':'')+'</div>'}).join('')+'</div>'+
  '<div class="lclaw'+(P.law?' on':'')+'">'+(P.law?'<img src="'+withVer('assets/elements/vo.png')+'" alt=""><div><b>Quy Tắc · Vô</b><small>Hư Vô Pháp Tắc: xuyên phòng thủ, Thôn Phệ, phản đòn, dịch chuyển, tàng hình.</small></div>':'<i>?</i><div><b>Quy Tắc</b><small>Chưa giác ngộ</small></div>')+'</div>'}
function lcOpen(){if(!started||!lcP.hidden)return;charPanel.close();toastEl.style.opacity=0;lcOpenK=null;lcP.hidden=false;lcRender();kmRender()}
function lcClose(){lcP.hidden=true}
lcBtn.addEventListener('click',lcOpen);$('lcX').addEventListener('click',lcClose);
lcP.addEventListener('pointerdown',e=>{if(e.target===lcP)lcClose()});
lcP.addEventListener('click',e=>{const m=e.target.closest('[data-k]');if(!m)return;if(m.classList.contains('lce')){lcOpenK=lcOpenK===m.dataset.k?null:m.dataset.k;lcRender()}else{kmSel=m.dataset.k;kmRender()}});
addEventListener('keydown',e=>{if(e.key==='Escape')lcClose();else if((e.key==='r'||e.key==='R')&&!e.repeat&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))lcP.hidden?lcOpen():lcClose()});
$('cpRoot').addEventListener('click',lcOpen);
