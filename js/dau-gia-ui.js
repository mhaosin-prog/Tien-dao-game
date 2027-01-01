// Màn hình đấu giá Thiên Bảo Các. Luật nằm ở dau-gia.js. Ảnh nền, chân dung chưa có thì dùng hình vẽ bằng CSS (DG_ANH=1 khi đã có ảnh).
const DG_ANH=0,dgP=document.createElement('div');dgP.id='dgP';dgP.hidden=true;document.body.appendChild(dgP);
const DGU={st:'',S:null,raf:0,t:0,loi:0,cam:0};
const DG_LOI={mo:['Kính chào chư vị đạo hữu! Thiên Bảo Các hôm nay có năm món, món nào cũng có lai lịch.'],len:['Mời xem món thứ {i}: {t}. Giá khởi điểm {g} linh thạch!','Món thứ {i}, {t}. Chư vị cứ nhìn cho kỹ, {g} linh thạch!'],cuoi:['Và đây, món cuối của hôm nay: {t}! Giá khởi điểm {g} linh thạch!'],ra:['{n}, {g} linh thạch!','{g}! {n} trả {g}!','Đã có {g} từ {n}!'],ban:['Vị đạo hữu này trả {g} linh thạch!','{g} linh thạch! Có ai hơn không?'],g1:['{g} lần thứ nhất…','{g}, lần một! Còn vị nào không?'],g2:['{g} lần thứ hai…','Lần hai! Nghĩ cho kỹ nhé chư vị.'],g3:['Chưa vị nào ra giá sao?'],chot:['Chốt! {t} thuộc về {n}, {g} linh thạch!'],toi:['Chốt! Chúc mừng đạo hữu, {t} là của ngài!'],e:['Không ai ra giá, món này cất lại vậy.'],het:['Phiên hôm nay tới đây là hết. Mai lại mời chư vị ghé qua.']};
const dgLoi=(k,o={})=>{const A=DG_LOI[k];let s=A[DGU.loi++%A.length].replace(/\{(\w)\}/g,(_,x)=>o[x]===undefined?'':o[x]);const e=dgP.querySelector('.dgq');if(e){e.textContent=s;e.classList.remove('moi');void e.offsetWidth;e.classList.add('moi')}};
const dgTien=n=>Math.round(n).toLocaleString('vi'),dgMat=(g)=>'<span class="dgav" style="--c:'+g.mau+'">'+(DG_ANH?'<img src="'+withVer('assets/ui/dg-'+g.k+'.webp')+'" alt="">':'<i></i>')+'</span>';
function dgKhung(){const H=dgPhien();dgP.innerHTML='<div class="dgsan"></div><div class="dgtop"><b>Thiên Bảo Các</b><span class="dgi"></span><span class="dgst"></span><button class="dgx" aria-label="Rời phiên">✕</button></div><div class="dgcot t">'+[0,1,2].map(dgO).join('')+'</div><div class="dggiua"><p class="dgq"></p><div class="dgbe"><div class="dgm"></div></div><div class="dggia"></div><div class="dgn"></div></div><div class="dgcot p">'+[3,4,5].map(dgO).join('')+'</div><div class="dgbua"><i></i></div>';DGU.kh=H.k}
const dgO=i=>{const g=DG_NG[i];return '<div class="dgo" data-i="'+i+'">'+dgMat(g)+'<div><b>'+g.n+'</b><small>'+g.c+'</small><em></em></div><q></q></div>'};
function dgVeTop(){const o=dgKho();setTxt(dgP.querySelector('.dgst'),'💎 '+dgTien(stoneN()));setTxt(dgP.querySelector('.dgi'),DGU.st==='san'||DGU.st==='ket'?'Món '+o.i+' / '+DG_N:'')}
function dgNoi(i,s){const e=dgP.querySelector('.dgo[data-i="'+i+'"] q');if(!e||!s)return;e.textContent=s;e.classList.remove('ra');void e.offsetWidth;e.classList.add('ra')}
const dgChon=A=>A[Math.random()*A.length|0];
function dgVeNg(){const S=DGU.S;for(const e of dgP.querySelectorAll('.dgo')){const q=S&&S.ng[+e.dataset.i],v=q?dgVe2(S,q):-1;e.classList.toggle('dan',!!S&&S.ai===+e.dataset.i);e.classList.toggle('bo',v===2);setTxt(e.querySelector('em'),v<0?'':S.ai===+e.dataset.i?'Đang dẫn · '+dgTien(S.gia):v===2?(q.im?'Không quan tâm':'Bỏ cuộc'):v===1?'Do dự':'Theo dõi')}}
// nét mặt: gần chạm mức chịu chi thì lộ vẻ do dự
const dgVe2=(S,q)=>q.bo?2:dgKe(S)>q.muc*.86?1:0;
function dgVeGia(){const S=DGU.S,e=dgP.querySelector('.dggia');if(!S){e.innerHTML='';return}const ai=S.ai<0?'Giá khởi điểm':S.ai===9?'Bạn đang dẫn giá':DG_NG[S.ai].n+' đang dẫn giá';e.className='dggia'+(S.ai===9?' ban':'');
 e.innerHTML='<b>💎 '+dgTien(S.ai<0?S.m.khoi:S.gia)+'</b><small>'+ai+'</small><u><i></i><i></i><i></i></u>';dgVeNut()}
const dgManh=S=>S.ai<0?S.m.khoi+dgBuoc(S.m.khoi)*3:S.gia+dgBuoc(S.gia)*4;
function dgVeNut(){const S=DGU.S,n=dgP.querySelector('.dgn');if(DGU.st!=='san'||!S)return;const a=dgKe(S),b=dgManh(S),t=stoneN(),d=S.ai===9;
 n.innerHTML='<button data-a="bo" class="phu">'+(d?'Chờ gõ búa':'Bỏ món này')+'</button><button data-a="theo"'+(d||t<a?' disabled':'')+'><b>Theo giá</b><small>💎 '+dgTien(a)+'</small></button><button data-a="manh"'+(d||t<b?' disabled':'')+'><b>Nâng mạnh</b><small>💎 '+dgTien(b)+'</small></button>';if(d)n.querySelector('[data-a=bo]').disabled=true}
function dgVeMon(m){const it=ITEMS[m.id],co=it.id in P.kp.learned,e=dgP.querySelector('.dgm');e.innerHTML='<img src="'+withVer(it.icon)+'" alt=""><div><b>'+it.name+(m.n>1?' ×'+m.n:'')+'</b><small>'+it.grade+' · '+DG_LOAI[m.loai]+(co?' · bạn đã học':it.def&&it.def.el&&!hasEls(it.def)?' · không hợp linh căn':'')+'</small><button data-a="xem">Xem kỹ</button></div>';e.classList.remove('len');void e.offsetWidth;e.classList.add('len');e.parentNode.className='dgbe'+(m.loai==='hiem'?' quy':'')+(m.gia>=20000?' huyen':'')}
// ===== các chặng =====
function dauGiaMo(){if(!started||!dgP.hidden)return;if(P.med)setMed(0);for(const h in held)held[h]=0;P.lock=1;toastEl.style.opacity=0;DGU.S=null;dgKhung();dgP.hidden=false;const o=dgKho();o.i>=DG_N?dgHet():dgCho();DGU.t=performance.now();if(!DGU.raf)DGU.raf=requestAnimationFrame(dgNhip)}
function dauGiaDong(){if(dgP.hidden)return;if(DGU.st==='san'&&DGU.S.ai===9&&!DGU.S.xong){toast('Bạn đang dẫn giá, chờ gõ búa đã');return}dgP.hidden=true;dgP.innerHTML='';DGU.S=null;DGU.st='';P.lock=0;cancelAnimationFrame(DGU.raf);DGU.raf=0;eatClick();saveNow()}
function dgCho(){DGU.st='cho';const o=dgKho(),L=dgPhien().L;dgVeTop();dgLoi('mo');dgVeNg();dgP.querySelector('.dgbe').className='dgbe ds';
 dgP.querySelector('.dgm').innerHTML='<div class="dgds">'+L.map((m,i)=>{const it=ITEMS[m.id],an=i===DG_N-1&&o.i<i;return '<div class="'+(i<o.i?'qua':'')+(i===DG_N-1?' cuoi':'')+'"><span>'+(an?'<i>?</i>':'<img src="'+withVer(it.icon)+'" alt="">')+'</span><b>'+(an?'Trân phẩm cuối phiên':it.name+(m.n>1?' ×'+m.n:''))+'</b><small>'+(i<o.i?'Đã qua':an?'Chưa tiết lộ':'từ 💎 '+dgTien(m.khoi))+'</small></div>'}).join('')+'</div>';
 dgP.querySelector('.dggia').innerHTML='';dgP.querySelector('.dgn').innerHTML='<button data-a="ve" class="phu">Để sau</button><button data-a="ke"><b>'+(o.i?'Vào tiếp, món '+(o.i+1):'Mở phiên')+'</b></button>'}
function dgLen(){const o=dgKho();if(o.i>=DG_N){dgHet();return}const m=dgPhien().L[o.i],it=ITEMS[m.id];o.i++;saveNow();   // lên sàn là tính đã qua
 DGU.st='san';DGU.S=dgMo(m,dgTui(),Math.random,dgEv);dgVeMon(m);dgVeTop();dgLoi(o.i===DG_N?'cuoi':'len',{i:o.i,t:it.name,g:dgTien(m.khoi)});dgVeNg();dgVeGia();DGU.S.t=-1.2;dgHen(DGU.S);SFX.play('absorb')}
function dgEv(k,a,g){const S=DGU.S;if(!S||DGU.im)return;const it=ITEMS[S.m.id];
 if(k==='ra'){const o=a===9?null:dgP.querySelector('.dgo[data-i="'+a+'"]');dgLoi(a===9?'ban':'ra',{n:a===9?'':DG_NG[a].n,g:dgTien(g)});if(a!==9)dgNoi(a,dgChon(DG_NG[a].ra));SFX.play(a===9?'perfect':'step');const c=dgP.querySelector('.dgbe');lthVong(...(lthTam(c)||[400,160]),a===9?70:46);const v=lthTam(a===9?dgP.querySelector('.dgst'):o.querySelector('.dgav'));if(v)lthBay(v,()=>lthTam(c)||[400,160],a===9?6:4)}
 else if(k==='bo')dgNoi(a,dgChon(DG_NG[a].bo));
 else if(k==='goi'){dgLoi(S.ai<0?'g3':a===1?'g1':'g2',{g:dgTien(S.gia)});SFX.play('step')}
 else if(k==='chot'){dgChot();return}
 dgVeNg();dgVeGia()}
function dgChot(){const S=DGU.S,m=S.m,it=ITEMS[m.id],o=dgKho(),bua=dgP.querySelector('.dgbua');DGU.st='ket';
 if(S.ai===9){if(!invTake(STONE_ID,S.gia)){S.ai=-1}else{invPut(m.id,m.n);charPanel.refresh()}}
 o.q.push([m.id,m.n,S.ai<0?0:S.gia,S.ai]);saveNow();bua.className='dgbua';void bua.offsetWidth;bua.className='dgbua go';SFX.play('crack',.6);dgP.querySelector('.dgsan').classList.add('rung');setTimeout(()=>{const e=dgP.querySelector('.dgsan');e&&e.classList.remove('rung')},320);
 const c=lthTam(dgP.querySelector('.dgbe'))||[400,160];lthVong(c[0],c[1],100,{T:.7,m:22});
 if(S.ai===9){dgLoi('toi',{t:it.name});SFX.play('grand');lthBay(lthTam(dgP.querySelector('.dgst'))||[700,20],()=>c,Math.min(20,6+Math.round(S.gia/400)));setTimeout(()=>{if(!dgP.hidden)lthMon(it,m.n,c,[innerWidth*.5,innerHeight+30])},700)}
 else if(S.ai<0)dgLoi('e');else{dgLoi('chot',{t:it.name,n:DG_NG[S.ai].n,g:dgTien(S.gia)});dgNoi(S.ai,dgChon(DG_NG[S.ai].thang))}
 dgVeNg();dgVeTop();const e=dgP.querySelector('.dggia');e.className='dggia xong'+(S.ai===9?' ban':'');e.innerHTML='<b>'+(S.ai<0?'Không ai mua':'💎 '+dgTien(S.gia))+'</b><small>'+(S.ai===9?'Bạn đã mua được':S.ai<0?'Món này cất lại':DG_NG[S.ai].n+' đã mua')+'</small>';
 dgP.querySelector('.dgn').innerHTML='<button data-a="ke"><b>'+(o.i>=DG_N?'Xem tổng kết':'Món kế tiếp')+'</b></button>'}
function dgHet(){DGU.st='het';DGU.S=null;const o=dgKho();dgVeTop();dgVeNg();dgLoi('het');dgP.querySelector('.dgbe').className='dgbe ds';
 dgP.querySelector('.dgm').innerHTML='<div class="dgds">'+o.q.map((q,i)=>{const it=ITEMS[q[0]];return it?'<div class="'+(q[3]===9?'ban':'')+(i===DG_N-1?' cuoi':'')+'"><span><img src="'+withVer(it.icon)+'" alt=""></span><b>'+it.name+(q[1]>1?' ×'+q[1]:'')+'</b><small>'+(q[3]===9?'Bạn mua · 💎 ':q[3]<0?'Không ai mua':DG_NG[q[3]].n+' · 💎 ')+(q[3]<0?'':dgTien(q[2]))+'</small></div>':''}).join('')+'</div>';
 dgP.querySelector('.dggia').innerHTML='<small>Phiên mới mở vào nửa đêm.</small>';dgP.querySelector('.dgn').innerHTML='<button data-a="ve"><b>Rời Thiên Bảo Các</b></button>'}
// bỏ món: chạy nhanh phần còn lại rồi báo kết quả
function dgNhanh(){const S=DGU.S;if(!S||S.xong||S.ai===9)return;DGU.im=1;let n=0;while(!S.xong&&n++<20000)dgBuocGio(S,.1);DGU.im=0;dgChot()}
function dgNhip(now){if(dgP.hidden){DGU.raf=0;return}DGU.raf=requestAnimationFrame(dgNhip);const dt=Math.min(.1,(now-DGU.t)/1000);DGU.t=now;if(DGU.st!=='san'||!DGU.S||!$('dgCt').hidden)return;dgBuocGio(DGU.S,dt);const S=DGU.S;if(DGU.st==='san'){const I=dgP.querySelectorAll('.dggia u i');for(let j=0;j<I.length;j++)I[j].style.setProperty('--v',Math.max(0,Math.min(1,S.t/DG_NHIP-j)).toFixed(3))}}
const dgCt=document.createElement('div');dgCt.id='dgCt';dgCt.hidden=true;document.body.appendChild(dgCt);dgCt.addEventListener('click',()=>{dgCt.hidden=true;DGU.t=performance.now()});
function dgXem(){const S=DGU.S;if(!S)return;const it=ITEMS[S.m.id];dgCt.innerHTML='<div><h3>'+it.name+'</h3><small>'+it.grade+' · '+(it.type||'')+'</small>'+(it.main?'<p><b>'+it.main[0]+':</b> '+it.main[1]+'</p>':'')+(it.sub||[]).slice(0,5).map(s=>'<p><b>'+s[0]+':</b> '+s[1]+'</p>').join('')+'<p>'+(it.desc||'')+'</p><em>Phiên tạm dừng. Chạm để đóng.</em></div>';dgCt.hidden=false}
dgP.addEventListener('pointerdown',e=>e.stopPropagation());
dgP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a,S=DGU.S;if(b.className==='dgx'||a==='ve'){dauGiaDong();return}
 if(a==='ke')dgLen();else if(a==='xem')dgXem();else if(a==='bo')dgNhanh();else if(a==='theo'||a==='manh'){const g=a==='theo'?dgKe(S):dgManh(S);if(!dgTra(S,g))toast(S.ai===9?'Bạn đang dẫn giá rồi':'Không đủ linh thạch')}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dgP.hidden){if(!dgCt.hidden)dgCt.hidden=true;else dauGiaDong()}});
// thử trước khi có bản đồ: mở từ bảng Quản Trị
{const o=(id,f)=>document.getElementById(id).addEventListener('click',()=>{adm.hidden=true;f()});let lan=0;o('admDg',dauGiaMo);o('admPhuc',()=>shBan('phusu'));o('admTcac',()=>shBan('transu'));o('admDg2',()=>{P.dg={k:chNgay(),i:0,q:[]};lan++;const k=dgKhoa();DGP={k,L:dgHang(k+'|'+Date.now()+lan)};const r=chRng(k+'|tui'+Date.now());DGP.tui=DG_NG.map(g=>{const u=r();return Math.round((g.tui[0]+(g.tui[1]-g.tui[0])*u*u)/10)*10});dauGiaMo()})}
