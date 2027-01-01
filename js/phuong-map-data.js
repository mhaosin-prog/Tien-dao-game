// Tán Tu Phường: chỗ đứng trên ảnh nền 2720x1530 (toạ độ ảnh). Lưới chặn TTP_G mỗi ô 4px, 1 = không đi được.
const TTP_VAO=[1360,1400],TTP_RA=1500,TTP_SR=150,TTP_BANG=[1110,1330];
const TTP_CHO=(()=>{const L=[];for(const y of [470,700,930,1160])for(const x0 of [250,1620])for(let i=0;i<5;i++)L.push([x0+85+i*172,y]);return L})();
const TTP_VAT=[{a:'cay',x:1360,y:800,w:420,c:[[0,80]],h:50},{a:'bang',x:1110,y:1290,w:170,c:[[0,70]]},{a:'cong',x:1360,y:1470,w:620,c:[[-280,24],[-110,20],[110,20],[280,24]]}].concat([[1170,560],[1550,560],[1170,1040],[1550,1040]].map(([x,y])=>({a:'den',x,y,w:54,c:[[0,10]]})));
const TTP_G=(()=>{const g=new Uint8Array(TOWN_GW*TOWN_GH).fill(1);for(let j=80;j<TOWN_GH;j++)for(let i=45;i<635;i++)if(j<355||i>270&&i<410)g[j*TOWN_GW+i]=0;return g})();
