// Đan Nhị Phẩm: tác dụng, điều kiện luyện, nguồn đan phương. Dữ liệu ở dan2-data.js.
// Luyện: Linh Hồn đạt mức Trúc Cơ (110) và lò từ Hắc Thiết Lò trở lên. Tu vi, sao Luyện Đan Sư nào cũng được. Bỏ dược liệu Nhị Phẩm trở lên vào lò là tính theo luật này.
// Đan phương không ai bán: rơi từ yêu thú Trúc Cơ, Mặc Lân Mãng, kho báu. Cố Cơ Đan cực hiếm, nhưng rơi là trọn bộ.
const D2_HON=SOUL_LK[12],D2_TC=new Set(['ngung-dich','tu-nguyen','khai-khieu','co-khieu','cam-khieu','huyen-giap','ngu-phong','thien-nhan','pha-canh','that-khieu','co-co']);
P.d2n={tho:0,dich:0};   // số viên đã hấp thu của loại có giới hạn cả đời
function d2Cam(slots){if(!slots.some(s=>s&&ITEMS[s].grade!=='Nhất Phẩm'))return '';const lo=ALC.f&&ITEMS[ALC.f.id].lo||1;
 if(lo<2)return 'Dược lực Nhị Phẩm quá mạnh, lò này không chịu nổi. Cần Hắc Thiết Lò trở lên';if(ST.soul<D2_HON)return 'Linh Hồn '+ST.soul+'/'+D2_HON+': cần Linh Hồn đạt mức Trúc Cơ mới khống chế được dược liệu Nhị Phẩm';return ''}
const d2Fl=(s,c='#ffe08a')=>floats.push({x:P.x,y:P.y-150,t:1.4,s,c,big:1});
function dan2Dung(it,k,no){
 if(D2_TC.has(k)&&P.lv<13)return no('Cần Trúc Cơ mới hấp thu được '+it.name);
 switch(k){
  case 'ngung-dich':{if(P.exp>=expNeed())return no(P.peak?'Tu vi đã viên mãn':ccDay());const n=Math.round(2500*PM);gainExp(n);d2Fl('+'+n.toLocaleString('vi-VN')+' tu vi','#bfeee0');break}
  case 'pha-canh':{if(P.exp>=expNeed())return no(P.peak?'Tu vi đã viên mãn':ccDay());const n=Math.round(expNeed()*.1*PM);gainExp(n);d2Fl('Ngộ đạo · +'+n.toLocaleString('vi-VN')+' tu vi');SFX.play('grand');break}
  case 'dai-hoan':if(P.hp>=ST.hp-.5)return no('Sinh Lực đang đầy');healHP(Math.min(1,.5*PM));break;
  case 'huyen-giap':if(P.kh>=khMax()-1)return no('Khiên đang đầy');P.kh=khMax();P.khF=.3;d2Fl('Khiên đầy','#ffd98a');break;
  case 'thanh-doc':if(!(P.tox>0))return no('Trong người không có đan độc');P.tox=Math.max(0,P.tox-80*PM);d2Fl('Đan độc −'+Math.round(80*PM),'#bff7e6');break;
  case 'pha-chuong':if(!(P.weak>0))return no('Không bị suy yếu');P.weak=Math.max(0,P.weak-900*PM);if(!P.weak)refreshStats();toast(P.weak?'Suy yếu còn '+dkpGio(P.weak):'Đã hết suy yếu');break;
  case 'that-khieu':{const o=khS();if(!o.s){o.s=1+(Math.random()*2e9|0);o.m='0'.repeat(101)}if(khSo()>=KH_CAP[P.lv-13])return no('Kỳ này đã mở đủ số pháp khiếu');
   const L=[];for(let i=0;i<99;i++)if(!khMo(i)&&khLoai()[i][0]<=2)L.push(i);if(!L.length)return no('Không còn giới bích nào từ Cứng trở xuống');
   const N=L.filter(khThay).sort((a,b)=>khCan(b)-khCan(a)),i=N.length?N[0]:L[(Math.random()*L.length)|0];khDat(i,'2');delete o.n[i];if(o.h===i)o.h=-1;refreshStats();toast('Giới bích '+KH_L[khLoai()[i][0]][0]+' ở '+khVung(i)+' vỡ tan, khai mở thêm một pháp khiếu');SFX.play('ascend');break}
  case 'dien-tho':if(P.d2n.tho>=5)return no('Đã hấp thu đủ 5 viên Diên Thọ Đan');P.d2n.tho++;P.lifeExtra=(P.lifeExtra||0)+10;d2Fl('Thọ nguyên +10 năm');toast('Diên Thọ Đan '+P.d2n.tho+'/5 viên');break;
  case 'linh-dich':if(P.d2n.dich>=10)return no('Đã hấp thu đủ 10 viên Linh Dịch Đan');P.d2n.dich++;P.perm.mp=Math.round((P.perm.mp+.01)*1000)/1000;refreshStats();d2Fl('Linh Khí tối đa +1%','#8fd0ff');toast('Linh Dịch Đan '+P.d2n.dich+'/10 viên');break;
  case 'co-co':if(P.dc>=2)return no(P.dc>2?'Đã là Thiên Đạo Cơ, không cần đúc lại':'Địa Đạo Cơ đã là cực hạn của Cố Cơ Đan');P.dc++;refreshStats();banner.s='Đúc lại Đạo Cơ · '+DC_N[P.dc];banner.t=3.5;SFX.play('grand');kpFlash(P.x,P.y-60,320,DC_C[P.dc],.5,1);break;
  default:addBuff(k,it.dur*(D2_MOT.has(k)?1:PM));d2Fl(it.name)}
 return true}
const D2_MOT=new Set(['khai-khieu','cam-khieu','niet-ban']);   // dùng một lần rồi tan: phẩm chất không kéo dài thời gian
// Niết Bàn: gục trước yêu thú (không phải trong trận đấu với người, tâm ma) thì sống lại
{const _=updatePills;updatePills=function(dt){if(!SG&&BUFF['niet-ban']&&P.ko>0&&!(P.hp>0)&&!DU&&!TU.ve){delete BUFF['niet-ban'];P.ko=0;P.hp=Math.round(ST.hp*.5);P.safe=Math.max(P.safe||0,2);P.dots=null;refreshStats();banner.s='Niết Bàn Trùng Sinh';banner.t=2.8;SFX.play('grand');kpFlash(P.x,P.y-60,380,'#ff9a4a',.6,1);spark(P.x,P.y-60,'#ffb060',26,150,1,40)}_(dt)}}
// ===== đan phương rơi =====
const D2_TH=PILLS.filter(p=>p.q2&&p.grp!=='Trân phẩm').map(p=>p.k),D2_TR=PILLS.filter(p=>p.q2&&p.grp==='Trân phẩm'&&p.k!=='co-co').map(p=>p.k);
// một nửa số lần ưu tiên đan phương đang chép dở, để còn ghép cho đủ
function d2Phuong(tr){let L=(Math.random()<tr?D2_TR:D2_TH).filter(k=>dpN(k)<5);if(!L.length)L=[...D2_TH,...D2_TR].filter(k=>dpN(k)<5);if(!L.length)return null;const D=L.filter(k=>dpN(k)>0);if(D.length&&Math.random()<.5)L=D;return 'dp-'+L[(Math.random()*L.length)|0]}
{const _=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B,mac=b&&b.yt==='mac',tc=b&&b.tc&&b.st!=='ken';_(x,y,L,boss,wolf);if(!mac&&!tc)return;
 const A=id=>{if(!id)return;const a=Math.random()*6.283;DROPS.push({id,n:1,x,y:y+6,vx:Math.cos(a)*90,vy:Math.sin(a)*45+14,z:0,vz:330,t:0})};if(mac||Math.random()<.7)A(d2Phuong(.2));if(mac&&dpN('co-co')<5&&Math.random()<.02)A('dp-co-co')}}
{const _=baoLoot;baoLoot=function(b){const L=_(b),A=id=>id&&L.push([id,1]);if(b.t===1&&Math.random()<.35)A(d2Phuong(.1));if(b.t===2){A(d2Phuong(.4));if(dpN('co-co')<5&&Math.random()<.02)A('dp-co-co')}return L}}
{const _=openFragment;openFragment=function(id){const it=ITEMS[id];if(!it.tron)return _(id);const k=it.dpOf;if(dpN(k)>=5){toast(ITEMS[it.pill].name+' đã là Hoàn Mỹ Đan Phương');return}invTake(id,1);P.dpk[k]=[0,1,2,3,4];charPanel.refresh();SFX.play('grand');viewRecipe(k,[0,1,2,3,4])}}
for(const k of ['dai-hoan','quy-nguyen','bao-linh','huyen-vu','loi-anh','van-phap'])DU_DAN.add(k);
document.getElementById('admPq2').addEventListener('click',()=>{for(const p of PILLS)if(p.q2)invPut(p.id,1);toast('+1 viên mỗi loại đan Nhị Phẩm');charPanel.refresh()});
document.getElementById('admDp2').addEventListener('click',()=>{for(const p of PILLS)if(p.q2)P.dpk[p.k]=[0,1,2,3,4];for(const h of HERBS)if(h.grade!=='Nhất Phẩm')invPut(h.id,2);toast('Đủ đan phương Nhị Phẩm, +2 mỗi vị Nhị, Tam Phẩm');charPanel.refresh()});
