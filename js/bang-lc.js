// Bảng Linh Căn · Kinh Mạch (nút riêng cạnh nút Nhân vật)
// Trái: linh căn, từng thuộc tính theo % cảm ứng, Quy Tắc. Phải: sơ đồ Kỳ Kinh Bát Mạch (mặt trước / mặt lưng).
// Phần kinh mạch (dữ liệu, tác dụng, hình vẽ) ở kinhmach.js.
const lcBtn=document.createElement('button');lcBtn.id='lcBtn';lcBtn.setAttribute('aria-label','Linh căn và kinh mạch');
lcBtn.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.6"/><path d="M12 7.6V15M12 11c-3 0-5 1-6 4M12 11c3 0 5 1 6 4M12 15l-3 6M12 15l3 6"/></svg><span>Linh căn</span>';
document.body.appendChild(lcBtn);
const lcP=document.createElement('div');lcP.id='lcP';lcP.hidden=true;
lcP.innerHTML='<div class="lcbox" role="dialog" aria-label="Linh căn và kinh mạch"><div class="lcbar"><span class="lct">🌱 Linh Căn</span><span class="lct r"><span id="kmTd">🧘 Kinh Mạch </span><small id="kmN"></small></span><button class="lcx" id="lcX" aria-label="Đóng">✕</button></div><div class="lcbody"><div class="lcl" id="lcL"></div><div class="lcr"><div class="kmmain"><div class="kmfig" id="kmF"></div><div class="kminfo" id="kmI"></div></div><div class="kmside" id="kmL"></div></div></div></div>';
document.body.appendChild(lcP);
// ===== linh căn =====
let lcOpenK=null;
function lcRender(){
 const r=P.root,L=$('lcL');if(!r){L.innerHTML='<div class="lcnone">Chưa khai mở linh căn</div>';return}
 const R=ROOTS[r.tier],n=r.el.length,x=v=>'×'+fmtN(v);
 L.innerHTML='<div class="lchead"><b style="color:'+R.c+'">'+R.n+'</b><span>'+n+' thuộc tính</span></div>'+
  '<div class="lcst"><div><small>Tu hành</small><b>'+x(rootSpd(r))+'</b></div><div><small>Cảm ứng</small><b>'+Math.round(pcAvg(r))+'%</b></div><div><small>Linh Khí</small><b>×'+n+'</b></div></div>'+
  '<div class="lcels'+(n>6?' many':'')+'">'+r.el.map(k=>{const p=rootPc(k),g=gradeOf(p),op=n<=2||lcOpenK===k;
   return '<div class="lce'+(op?' op':'')+'" data-k="'+k+'" style="--c:'+ELI[k].c+'"><img src="'+withVer('assets/elements/'+k+'.png')+'" alt=""><span class="nm">'+ELI[k].n+'</span><span class="br"><i style="width:'+p+'%"></i><u style="left:25%"></u><u style="left:50%"></u><u style="left:75%"></u></span><span class="gr" style="color:'+g.c+'">'+g.n+'</span><b>'+p+'%</b>'+
    (op?'<p>Sức mạnh '+x(pcPow(p))+' · hấp thu linh khí '+p+'%<br>'+EL_INFO[k]+(typeof nhGioi==='function'?nhGioi(k):'')+'</p>':'')+'</div>'}).join('')+'</div>'+
  '<div class="lclaw'+(P.law?' on':'')+'">'+(P.law?'<img src="'+withVer('assets/elements/vo.png')+'" alt=""><div><b>Quy Tắc · Vô</b><small>Hư Vô Pháp Tắc: xuyên phòng thủ, Thôn Phệ, phản đòn, dịch chuyển, tàng hình.</small></div>':'<i>?</i><div><b>Quy Tắc</b><small>Chưa giác ngộ</small></div>')+'</div>'}
function lcOpen(){if(!started||!lcP.hidden)return;charPanel.close();toastEl.style.opacity=0;lcOpenK=null;lcP.hidden=false;lcRender();kmRender()}
function lcClose(){lcP.hidden=true}
tapBtn(lcBtn,lcOpen);$('lcX').addEventListener('click',lcClose);
lcP.addEventListener('pointerdown',e=>{if(e.target===lcP)lcClose()});
lcP.addEventListener('click',e=>{const go=e.target.closest('[data-go]');if(go){kmOpen(go.dataset.go);return}if(e.target.closest('[data-flip]')){kmSide=kmSide==='t'?'l':'t';const q=KM.find(x=>x.k===kmSel);if(!q.s.includes(kmSide))kmSel=kmSide==='t'?'nham':'doc';kmRender();return}
 const m=e.target.closest('[data-k]');if(!m)return;if(m.classList.contains('lce')){lcOpenK=lcOpenK===m.dataset.k?null:m.dataset.k;lcRender()}else{const q=KM.find(x=>x.k===m.dataset.k);kmSel=q.k;if(!q.s.includes(kmSide))kmSide=q.s[0];kmRender()}});
addEventListener('keydown',e=>{if(e.key==='Escape')lcClose();else if((e.key==='r'||e.key==='R')&&!e.repeat&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))lcP.hidden?lcOpen():lcClose()});
$('cpRoot').addEventListener('click',lcOpen);
