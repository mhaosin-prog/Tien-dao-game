// Cân bằng v20.3: Linh Khí hồi theo độ lớn của thanh, công pháp Hoàng Giai tốn theo cảnh giới, trận tâm ma dài hơn. Nạp sau mọi file công pháp.
// ===== hồi Linh Khí: ngồi thiền chừng này giây thì đầy (đứng thì gấp 5), không bao giờ chậm hơn tốc độ cũ =====
const CB_DAY={hoanmy:60,thien:60,dia:90,huyen:120,hoang:180};
{const _=mpRate;mpRate=function(){const cu=_();if(!(cu>0))return cu;const b=(P.med?MP_MED:MP_IDLE)*rootMult(),m=ST.mp/((P.root&&CB_DAY[P.root.tier])||180)*(P.med?1:.2);return m>b?cu/b*m:cu}}
// ===== công pháp Hoàng Giai: 3% đến 8% thanh Linh Khí thường gặp ở cảnh giới đang đứng (chiêu nhẹ 3%, tuyệt kỹ 8%) =====
const cbMp=m=>Math.max(m,Math.round((.03+.05*Math.min(1,Math.max(0,(m-12)/43)))*310*SER[Math.max(1,Math.min(16,P.lv))]));
for(const it of KPS){const d=it.def;if(d.hg||typeof d.mp!=='number')continue;const m=d.mp;Object.defineProperty(d,'mp',{get:()=>cbMp(m),enumerable:true,configurable:true});
 const r=it.sub&&it.sub.find(s=>s[0]==='Linh Khí / Hồi chiêu');if(r)Object.defineProperty(r,1,{get:()=>cbMp(m).toLocaleString('vi')+' / '+d.cd+' giây',enumerable:true,configurable:true})}
// ===== tâm ma: trong tâm cảnh Sinh Lực của cả hai bên nhân lên như nhau =====
const TM_MAU=8;
{const _=calcStats;calcStats=function(...a){const s=_(...a);if(tmDang())s.hp=Math.round(s.hp*TM_MAU);return s}}
{const _=tmVao;tmVao=function(...a){_(...a);if(!tmDang())return;const D=DU,G=D.G||D.r.G,v=D.r.v;refreshStats();P.hp=ST.hp;D.hpT=P.hp;let m=ST.hp;if(G)voi(G,()=>{refreshStats();P.hp=ST.hp;m=ST.hp});v.hp=v.max=m;D.b.hp=D.b.max=m}}
// ===== chỉ giải nén sẵn hình sắp dùng: yêu thú Trúc Cơ ở gần, chiêu đang trang bị =====
let cbT=3;{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(SG||(cbT-=dt)>0)return;cbT=3;const L=new Set();
 for(const b of BOARS)if((b.tc||b.tcf)&&b.st!=='dead'&&Math.hypot(b.x-P.x,b.y-P.y)<1900){if(b.wolf)L.add(SOI2);else if(b.yt&&YT[b.yt])L.add(YT[b.yt].im2);else if(b.boss)L.add(b.rock?kingImg:bossImg)}
 if(FIGHT()&&!P.ks&&!HGS&&!DU)for(const id of P.kp.eq){const d=id&&ITEMS[id]&&ITEMS[id].def;if(!d||d.hg||d._am)continue;d._am=1;for(const t of [.05,.25,.5])try{P.ks={k:d.k,t,a:0,T:d.T||.8};const r=kpSprite();if(r&&r[0] instanceof HTMLImageElement)L.add(r[0])}catch(_){}finally{P.ks=null}}
 for(const i of L)warmThem(i)}}
// ===== máy ít RAM (4 GB trở xuống): giữ ít mảnh nền đã vẽ hơn, rời Hoang Dã hay đầm thì bỏ hẳn =====
if((navigator.deviceMemory||8)<=4){WCO.cap=22;DCO.cap=22;const _=switchScene;switchScene=function(to){const s=scene;_(to);if(scene!==s){if(s==='wild')WCC.clear();if(s==='dam')DCC.clear()}}}
