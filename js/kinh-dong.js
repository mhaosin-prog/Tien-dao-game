// Nhổ linh dược Nhị Phẩm trở lên: dược hương lan ra, có tỷ lệ kinh động yêu thú. Yêu thú quanh đó kéo tới, yêu thú Trúc Cơ trong vùng rời hang lần theo mùi.
// b.kd={x,y,t} đang lần theo mùi: t giây còn bám. Chưa thấy người thì đi theo đường (ltGo 'kd'), thấy rồi thì đánh, hết giờ thì quay về.
const KDG={tl:[0,.5,.8],tuoi:.1,gan:1100,xa:3600,T:55,mui:30,nhieu:7};
const kdHop=b=>ltOk(b)&&!b.fake&&!b.guard&&!b.ng&&!b.ev&&!b.du&&!b.hoP&&!b.ndb&&!b.ndh&&!(b.thua>0)&&!/^(con|mac|xac|hl)$/.test(b.yt||'')&&/^(idle|move|hide)$/.test(b.st)&&!(b.boss&&!b.tc);
function kdNo(h){const tl=Math.min(.95,(KDG.tl[h.rare]||0)+KDG.tuoi*(tdTuoi(h.id)||0));if(scene==='mine'||Math.random()>=tl)return 0;
 const D=b=>Math.hypot(b.x-h.x,b.y-h.y),A=BOARS.filter(kdHop).sort((a,b)=>D(a)-D(b)),L=A.filter(b=>!b.tc&&D(b)<KDG.gan).slice(0,KDG.nhieu),T=A.filter(b=>b.tc&&D(b)<KDG.xa);
 const C=L.concat(T.slice(0,1),T.slice(1,2).filter(()=>Math.random()<.35));let n=0,tc=null;
 for(const b of C){b.kd={x:h.x,y:h.y,t:KDG.T,r:Math.random()*.6};b.hid=0;if(b.st==='hide')b.st='idle';n++;if(b.tc&&!tc)tc=b;ltSay(b,'!','#ff6a6a')}
 if(!n)return 0;
 banner.s=tc?'Dược hương lan xa, kinh động '+bName(tc)+'!':'Dược hương lan ra, yêu thú quanh đây kéo tới!';banner.t=4;shake(tc?7:3,.5);SFX.play(tc?'voidBurst':'hitH');kpWave(h.x,h.y-10,tc?420:240,tc?'#ff7a6a':'#ffd27a',{lw:tc?14:8});return n}
function kdVe(b){const s=scene;b.kd=null;if(b.di&&b.di.k==='kd')b.di=null;if(b.st==='chase')b.st='idle';b.tm=1;if(b.lt)ltBack(b);else if(b.hx!==undefined&&Math.hypot(b.hx-b.x,b.hy-b.y)>200)ltGo(b,s,b.hx,b.hy,'ve')}
{const _=updateBoar;updateBoar=function(dt){const b=B,k=b.kd;if(!k||SG)return _(dt);
 if(b.st==='dead'||b.ev||b.ma||DU){b.kd=null;return _(dt)}
 k.t-=dt;const d=Math.hypot(P.x-b.x,P.y-b.y),an=stealthOn()||P.ko>0||P.safe>1||scene==='wild'&&wDeep(P.x,P.y)<20;
 if(k.t<=0||k.t<KDG.T-6&&an&&Math.hypot(k.x-b.x,k.y-b.y)<140){kdVe(b);return _(dt)}   // hết mùi, hoặc tới nơi mà người đã ẩn thân, đã ra khỏi vùng sâu
 if(!an&&d<430){if(b.di&&b.di.k==='kd')b.di=null;if(/^(idle|move|hide)$/.test(b.st))b.st='chase';b.pT=Math.max(b.pT||0,t0+.4);return _(dt)}   // thấy người: bám tới cùng, không quay về hang
 if(!/^(idle|move|hide|chase)$/.test(b.st)||b.stun>0||b.kb>0)return _(dt);
 if(!an&&k.t>KDG.T-KDG.mui&&Math.hypot(P.x-k.x,P.y-k.y)<2600){k.x0=P.x;k.y0=P.y}   // người vừa nhổ thuốc còn vương mùi
 if((k.r-=dt)<=0||!b.di){k.r=2.2+Math.random();b.st='move';if(!ltGo(b,scene,k.x0||k.x,k.y0||k.y,'kd')&&!ltGo(b,scene,k.x,k.y,'kd')){kdVe(b);return _(dt)}}
 b.st='move';ltWalk(b,dt)}}
