// Khiên Phòng Thủ (Trúc Cơ trở lên): Phòng Thủ không còn giảm phần trăm sát thương nữa mà hoá thành một lớp khiên linh khí.
// Dày = Linh Khí tối đa × tỉ lệ hộ thể; tỉ lệ = Phòng Thủ / (Phòng Thủ + Phòng Thủ gốc của kỳ). Linh Khí là chất liệu, giáp càng cao thì ngưng được càng nhiều phần Linh Khí thành khiên.
// Tăng cái nào khiên cũng dày thêm, không có hệ số tự đặt. Khiên không tiêu Linh Khí, chỉ tính theo Linh Khí tối đa. Mọi đòn (yêu thú, người, độc, lửa) trừ vào khiên trước, hết khiên mới tới Sinh Lực. Còn khiên thì không bị choáng, dính độc theo đòn.
// Hết giao tranh KH_CHO giây (không trúng đòn, không đánh trúng ai) thì hồi dần, từ cạn tới đầy mất KH_HOI giây.
const KH_CHO=5,KH_HOI=12;
const khCo=()=>P.lv>12,khTl=()=>khCo()?ST.def/(ST.def+10*SER[P.lv]):0,khMax=()=>khCo()?Math.round(ST.mp*khTl()):0,khDef=()=>khCo()?0:ST.def,khDay=()=>{P.kh=khMax();P.khT=99};
function khDo(d){   // trả về phần sát thương lọt vào Sinh Lực
 if(SG||!khCo()||!(d>0))return d;P.khT=0;if(!(P.kh>0))return d;
 const x=Math.min(P.kh,d);P.kh-=x;P.khF=.2;floats.push({x:P.x+26,y:P.y-122,t:.8,s:'🛡 -'+Math.round(x),c:'#ffd98a'});
 if(P.kh<.5){P.kh=0;P.khV=.5;floats.push({x:P.x,y:P.y-172,t:1.3,s:'Vỡ khiên!',c:'#ffe08a',big:1});SFX.play('shatter');shake(4,.22);boVo()}
 return Math.round(d-x)}
{const _u=updateStats;updateStats=function(dt){_u(dt);if(SG)return;if(P.khF>0)P.khF-=dt;if(P.khV>0)P.khV-=dt;if(!khCo()){P.kh=undefined;return}
 const m=khMax();if(P.kh===undefined)khDay();if(P.khM&&P.khM!==m)P.kh*=m/P.khM;P.khM=m;if(P.ko>0){P.kh=0;P.khT=0;return}   // đổi đồ: giữ nguyên tỉ lệ
 P.khT=(P.khT||0)+dt;if(P.khT>=KH_CHO&&P.kh<m){if(!P.khH){P.khH=1;SFX.play('absorb')}P.kh=Math.min(m,P.kh+m/KH_HOI*dt)}else P.khH=0;P.kh=Math.min(m,P.kh)}}
{const _h=hitBoar;hitBoar=function(d,o={}){if(!SG&&!o.dot)P.khT=0;return _h(d,o)}}
GD_MAU.kh=[['#fff6cf',0],['#f3cd62',.22],['#b9802a',.65],['#5c3a0c',1]];
