// Nuôi trận: trận đang chạy hút Linh Khí của người bày mỗi giây (cộng với Linh Thạch), cạn Linh Khí thì trận tự tắt.
// Tu sửa: đứng trong hoặc sát trận, truyền Linh Khí vào trận kỳ để vá độ bền, tốn nhanh hơn hẳn duy trì. Đi, đánh, phóng, dùng phù hay bị đánh trúng đều ngắt.
// Mức hút chỉ theo loại, phẩm và chất lượng trận kỳ. Nhất Phẩm: Hạ → Cực ×1 → ×4; từ Nhị Phẩm tăng theo cảnh giới.
const TR_NU={tu:.5,khon:4,sat:5,hoi:3,kim:5,vu:4,loi:5,bang:4,du:2},TR_NQ=[[1,1.6,2.5,4],[1,1.25,1.5,2]],TR_SUA=.025,TR_SK=3;   // hút mỗi giây ở Nhất Phẩm Hạ · hệ số chất lượng · vá bao nhiêu phần độ bền mỗi giây · sửa tốn gấp mấy lần duy trì
const trMps=(k,q,p)=>{const F=TR_MP[p]/80;return Math.round(TR_NU[k]*TR_NQ[p<2?0:1][q]*(p<2?1:k==='tu'?Math.sqrt(F):F)*10)/10},trSuaMp=f=>trMps(f.k,f.q,f.p)*(f.p<2?TR_SK:2),trSuaV=()=>TR_SUA*(1+.05*trStar());
for(const id in ITEMS){const t=ITEMS[id].trk;if(!t)continue;for(const s of ITEMS[id].sub)if(s[0]==='Duy trì')s[1]=trFm2(trMps(t.k,t.q,t.p))+' 💧 / giây · '+s[1]}
function trFm2(v){return v<10?trNum(v):trFm(v)}
let TRS=null;   // {f trận đang sửa, t, n phần đã vá chờ hiện số}
const trsBan=()=>P.moving||movingInput()||P.med||P.lock||P.ko>0||P.hurt>0||P.ks||P.skill>0||P.atk>0||P.dash>0||P.phc||P.phg||P.mine||P.pick||P.trA||FD.to||phuUnder();
function trsDung(s){if(!TRS)return;TRS=null;SFX.play('fade');if(s)toast(s)}
function trsBat(f){if(TRS){trsDung('Dừng tu sửa');return}if(f.hp>=f.hm)return;if(P.med)setMed(0);if(trsBan()){toast(P.phg?'Đang cầm phù, thu phù lại trước':'Đứng yên và rảnh tay mới tu sửa được');return}
 if(P.mp<trSuaMp(f)||f.act&&P.mp<ST.mp*.1){toast('Linh Khí còn quá ít để tu sửa');return}TRS={f,t:0,n:0,h:0};SFX.play('absorb')}
const trsBtn=trB('trsBtn','🔧 Tu Sửa');trPD(trsBtn,()=>{const f=TRS?TRS.f:trNear;if(f)trsBat(f)});
{const _b=trBtns;trBtns=function(){_b();const f=TRS?TRS.f:trNear,on=!!f&&!f.home&&(TRS||f.hp<f.hm*.995);setHid(trsBtn,!on);if(!on)return;const h=TRS?'<b>⏹ Dừng Sửa</b><small>'+Math.floor(f.hp/f.hm*100)+'%</small>':'<b>🔧 Tu Sửa</b><small>'+trFm2(trSuaMp(f))+' 💧 mỗi giây</small>';if(trsBtn._h2!==h){trsBtn._h2=h;trsBtn.innerHTML=h}setCls(trsBtn,'dis',!TRS&&(P.mp<trSuaMp(f)||f.act&&P.mp<ST.mp*.1))}}
let trLoT=-99;
{const _t=trTick;trTick=function(dt){
 for(const f of FORMS){if(!f.act||f.s!==scene)continue;const v=trMps(f.k,f.q,f.p)*dt;
  if(P.mp<v){trToggle(f);P.mp=0;toast('Linh Khí đã cạn, '+TRD[f.k].n+' tự tắt');continue}P.mp-=v;f.nv=(f.nv||0)+v;
  if((f.nT=(f.nT||0)+dt)>=1.6){f.nT=0;f.nv=0;const q=f.fl[f.ni=((f.ni||0)+1)%f.fl.length];if(Math.hypot(q.x-P.x,q.y-P.y)<700)TRX.push({k:'hut',x:q.x,y:q.y-70,x0:P.x,y0:P.y-60,t:0,D:.6,c:f.c})}
  if(!f.home&&P.mp<ST.mp*.15&&t0-trLoT>20){trLoT=t0;toast('Linh Khí sắp cạn, trận sẽ tự tắt')}}
 const s=TRS;if(s){const f=s.f;if(!FORMS.includes(f)||f.s!==scene||f.hp<=0)TRS=null;else if(trsBan())trsDung('Ngắt tu sửa');else if(!trIn(f,P.x,P.y,1.3))trsDung('Ra xa trận, ngắt tu sửa');
  else{const c=trSuaMp(f)*dt;if(P.mp<c||f.act&&P.mp<ST.mp*.1)trsDung('Linh Khí còn quá ít, dừng tu sửa để giữ trận');else{P.mp-=c;s.t+=dt;const v=Math.min(f.hm-f.hp,f.hm*trSuaV()*dt);f.hp+=v;s.n+=v;
   if((s.h-=dt)<=0){s.h=.28;const q=f.fl[s.i=((s.i||0)+1)%f.fl.length];TRX.push({k:'hut',x:q.x,y:q.y-70,x0:P.x,y0:P.y-84,t:0,D:.45,c:f.c});spark(q.x,q.y-60,'#9fffc8',3,40,.5,20)}
   if(s.t>=1){s.t=0;floats.push({x:f.cx,y:f.cy-f.R*TR_EK-52,t:.9,s:'+'+trFm(s.n),c:'#9fffb0'});s.n=0}
   if(f.hp>=f.hm){f.hp=f.hm;trsDung('');floats.push({x:f.cx,y:f.cy-60,t:1.5,s:'Trận đã lành lặn',c:'#9fffb0',big:1});SFX.play('perfect')}}}}
 _t(dt)}}
{const _w=switchScene;switchScene=function(to){TRS=null;_w(to)}}
// dáng thi pháp: hai tay kết ấn, dưới chân có vòng bát quái theo màu trận
{const _k=kpSprite;kpSprite=function(){if(TRS&&PX_IMG.niem.naturalWidth)return [PX_IMG.niem,330,330,Math.floor(t0*3)%2];return _k()}}
{const _g=drawKPGround;drawKPGround=function(){if(TRS){const im=pnRing(TRS.f.c),R=70;if(im){ctx.save();ctx.translate(P.x,P.y-3);ctx.scale(1,TR_EK);ctx.rotate(t0*1.4);ctx.globalAlpha*=.9;ctx.drawImage(im,-R,-R,R*2,R*2);ctx.restore()}}_g()}}
