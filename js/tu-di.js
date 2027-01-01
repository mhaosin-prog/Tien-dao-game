// TỰ ĐI: tìm đường (A*) tới một điểm trong cảnh hiện tại rồi đẩy cần điều khiển thay người chơi. Chạm cần, phím đi, đánh, bị thương là dừng.
// Cũng lo việc nhặt đồ rơi: bấm Đánh khi đứng gần (130) hoặc chạm thẳng vào món đồ, ở xa thì tự đi tới.
const TD={on:0,L:null,k:0,o:null,sc:'',nx:0,ny:0,ket:0,lai:0,thoi(){if(!TD.on)return;TD.on=0;TD.L=null;if(jid===null)joy.x=joy.y=0;runK=0}};
// cửa sang cảnh khác trên đường tới đó: [x, y, 1] số 1 là phải đi xuyên qua
function tdToi(s){if(s===scene)return null;const di=(x,y)=>[x,y,1];if(scene==='home')return s==='town'?di(724*MS,28*MS):di(680*MS,742*MS);if(scene==='town')return di(TOWN_IN.x,TOWN_OUT_Y+14);if(scene==='wild')return s==='mine'?di(79.5*TL,.8*TL):di(47.5*TL,.8*TL);if(scene==='mine')return di(MINE_IN.x,1542*MSC);
 if(scene==='dam'){let g=null;for(const q of DGATE)if(!g||Math.hypot(P.x-q.dx,P.y-q.dy)<Math.hypot(P.x-g.dx,P.y-g.dy))g=q;return di(g.dx,g.dy)}return null}
function tdDuong(x1,y1,r){   // danh sách điểm đã nắn thẳng, null là không tới được
 const C=scene==='wild'||scene==='dam'||scene==='mine'?40:26,gw=Math.ceil(W/C),gh=Math.ceil(H/C),N=gw*gh,ok=new Uint8Array(N),G=new Float32Array(N).fill(1e9),F=new Int32Array(N).fill(-1),X=c=>(c%gw+.5)*C,Y=c=>((c/gw|0)+.5)*C;
 const di=c=>ok[c]||(ok[c]=walkOK(X(c),Y(c))?1:2);   // 1 đi được, 2 chặn
 const thay=(p,q)=>{const m=Math.hypot(q[0]-p[0],q[1]-p[1]),k=Math.ceil(m/12);for(let t=1;t<=k;t++)if(!walkOK(p[0]+(q[0]-p[0])*t/k,p[1]+(q[1]-p[1])*t/k))return false;return true};   // đường thẳng giữa hai điểm có trống không
 let s=-1,bd=1e9;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=(P.x/C|0)+i,b=(P.y/C|0)+j;if(a<0||b<0||a>=gw||b>=gh)continue;const c=b*gw+a,d=Math.hypot(X(c)-P.x,Y(c)-P.y);if(d<bd&&di(c)===1&&thay([P.x,P.y],[X(c),Y(c)])){bd=d;s=c}}
 // đang đứng lọt trong khe, không thấy thẳng ô nào: nhích ra một bước nhỏ rồi mới tìm ô, đừng chọn bừa ô ở bên kia vật chắn
 let ra=null;if(s<0)for(let r=8;r<=40&&s<0;r+=8)for(let u=0;u<16;u++){const w=[P.x+Math.cos(u*.3927)*r,P.y+Math.sin(u*.3927)*r];if(!walkOK(w[0],w[1])||!thay([P.x,P.y],w))continue;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=(w[0]/C|0)+i,b=(w[1]/C|0)+j;if(a<0||b<0||a>=gw||b>=gh)continue;const c=b*gw+a,d=Math.hypot(X(c)-w[0],Y(c)-w[1])+r;if(d<bd&&di(c)===1&&thay(w,[X(c),Y(c)])){bd=d;s=c;ra=w}}}
 if(s<0)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=(P.x/C|0)+i,b=(P.y/C|0)+j;if(a<0||b<0||a>=gw||b>=gh)continue;const c=b*gw+a,d=Math.hypot(X(c)-P.x,Y(c)-P.y);if(d<bd&&di(c)===1){bd=d;s=c}}if(s<0)return null;
 const h=c=>Math.hypot(X(c)-x1,Y(c)-y1),Q=[[h(s),s]],them=(v,c)=>{let i=Q.push([v,c])-1;while(i>0){const p=i-1>>1;if(Q[p][0]<=Q[i][0])break;[Q[p],Q[i]]=[Q[i],Q[p]];i=p}},lay=()=>{const t=Q[0],e=Q.pop();if(Q.length){Q[0]=e;let i=0;for(;;){let m=i;for(const k of [2*i+1,2*i+2])if(k<Q.length&&Q[k][0]<Q[m][0])m=k;if(m===i)break;[Q[m],Q[i]]=[Q[i],Q[m]];i=m}}return t};
 G[s]=0;{const o=ra||[P.x,P.y];for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const a=(o[0]/C|0)+i,b=(o[1]/C|0)+j;if(a<0||b<0||a>=gw||b>=gh)continue;const c=b*gw+a;if(c===s||di(c)!==1||!thay(o,[X(c),Y(c)]))continue;G[c]=Math.hypot(X(c)-o[0],Y(c)-o[1]);them(G[c]+h(c),c)}}const xong=new Uint8Array(N);let e=-1,gan=s,gd=h(s),n=0;while(Q.length&&n++<40000){const c=lay()[1];if(xong[c])continue;xong[c]=1;const d=h(c);if(d<gd){gd=d;gan=c}if(d<=Math.max(r,C*.75)){e=c;break}const cx=c%gw,cy=c/gw|0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const a=cx+i,b=cy+j;if(a<0||b<0||a>=gw||b>=gh)continue;const q=b*gw+a;if(xong[q]||di(q)!==1)continue;if(i&&j&&(di(cy*gw+a)!==1||di(b*gw+cx)!==1))continue;const g=G[c]+(i&&j?1.414:1)*C;if(g<G[q]&&thay([X(c),Y(c)],[X(q),Y(q)])){G[q]=g;F[q]=c;them(g+h(q),q)}}}
 if(e<0){if(gd>r+90)return null;e=gan}
 const L=[];for(let c=e;c>=0;c=F[c])L.push([X(c),Y(c)]);L.reverse();const O=[];let a=[P.x,P.y],i=0;if(ra){O.push(ra);a=ra}
 while(i<L.length){let j=Math.min(L.length-1,i+14);while(j>i&&!thay(a,L[j]))j--;O.push(L[j]);a=L[j];i=j+1}return O}
function tdDi(x,y,o={}){const L=tdDuong(x,y,o.r||30);if(!L){TD.thoi();return false}Object.assign(TD,{on:1,L,k:0,o:Object.assign({x,y},o),sc:scene,nx:P.x,ny:P.y,ket:0,lai:o.lai|0});if(P.med)setMed(0);return true}
function tdTick(dt){if(!TD.on)return;const o=TD.o;if(TD.sc!==scene||FD.to){const f=o.xong;TD.thoi();return}
 if(jid!==null||held.up||held.down||held.left||held.right||P.lock||P.ko>0||P.hurt>0||P.atk>0||P.ks||P.dash>0||!document.getElementById('cp').hidden){TD.thoi();if(P.hurt>0&&o.nv)toast('Bị tấn công, dừng tự đi');if(typeof ND==='object')ND.theo=0;return}
 const d=Math.hypot(o.x-P.x,o.y-P.y);let q=TD.L[TD.k];while(q&&Math.hypot(q[0]-P.x,q[1]-P.y)<(TD.k||TD.L.length<2?16:5))q=TD.L[++TD.k];
 if(!o.qua&&(d<=(o.r||30)||!q)){TD.thoi();if(o.xong)o.xong();return}if(!q)q=[o.x,o.y];if(o.qua&&d<8){TD.thoi();return}
 const dx=q[0]-P.x,dy=q[1]-P.y,n=Math.hypot(dx,dy)||1;joy.x=dx/n;joy.y=dy/n;runK=P.sp>(runK?12:45)?1:0;
 TD.ket+=dt;if(TD.ket>.7){if(Math.hypot(P.x-TD.nx,P.y-TD.ny)<14){if(TD.lai>3){TD.thoi();toast('Đường bị vướng, bạn tự đi thêm một đoạn nhé');if(typeof ND==='object')ND.theo=0;return}tdDi(o.x,o.y,Object.assign({},o,{lai:TD.lai+1}));return}TD.ket=0;TD.nx=P.x;TD.ny=P.y}}
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(!SG)tdTick(dt)}}
// ===== nhặt đồ =====
const doGan=r=>FIGHT()&&!SG&&P.ko<=0?DROPS.filter(d=>d.t>.6&&!d.hut&&Math.hypot(d.x-P.x,d.y-P.y)<r):[];
{const _=attack;attack=function(...a){const L=doGan(130);if(L.length){for(const d of L)d.hut=1;if(!DU&&!BOARS.some(b=>b.st!=='dead'&&!b.ng&&Math.hypot(b.x-P.x,b.y-P.y)<230)){P.agap=.35;return}}return _(...a)}}
document.getElementById('c').addEventListener('pointerdown',e=>{if(!started||P.lock||DU||!DROPS.length||!FIGHT()||ptr.size>1)return;const s=VH/520*zoom,x=cam.x+(e.clientX-VW/2)/s,y=cam.y+(e.clientY-VH/2)/s;let g=null,bd=46;for(const d of DROPS){const q=Math.hypot(d.x-x,d.y-18-y);if(q<bd){bd=q;g=d}}if(!g)return;
 if(Math.hypot(g.x-P.x,g.y-P.y)<150)g.hut=1;else tdDi(g.x,g.y,{r:60,xong(){for(const d of doGan(130))d.hut=1}})});
{const _=drawFxTop;drawFxTop=function(){_();if(SG||P.lock||!DROPS.length)return;const L=doGan(130);if(!L.length)return;ctx.font='700 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.fillStyle='#ffe7a8';for(const d of L.slice(0,5)){const s=ITEMS[d.id].name;ctx.strokeText(s,d.x,d.y-54);ctx.fillText(s,d.x,d.y-54)}}}
