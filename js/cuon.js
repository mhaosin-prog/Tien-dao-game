// VUỐT CUỘN: cả trang mặc định touch-action:none (để cần điều khiển không kéo trang), nên khung cuộn nào quên mở khoá là điện thoại không kéo được.
// Ở đây đọc toàn bộ CSS, khung nào có overflow auto/scroll thì tự mở khoá cho nó và mọi phần tử con. Bảng thêm về sau không cần khai báo nữa.
(function(){const R=[],quet=L=>{for(const r of L){if(r.cssRules&&!r.selectorText){quet(r.cssRules);continue}const s=r.style;if(!s||!r.selectorText||r.selectorText.includes('::'))continue;const x=/auto|scroll/.test(s.overflowX),y=/auto|scroll/.test(s.overflowY);if(!x&&!y||s.touchAction==='none')continue;
  const t=s.overflowY==='hidden'||!y?'pan-x':s.overflowX==='hidden'||!x?'pan-y':'pan-x pan-y';const S=[];let n=0,a='';for(const c of r.selectorText){if(c==='(')n++;if(c===')')n--;if(c===','&&!n){S.push(a);a=''}else a+=c}S.push(a);R.push(S.map(q=>q.trim()).flatMap(q=>[q,q+' :not(input):not(textarea)']).join(',')+'{touch-action:'+t+'}')}};
 for(const sh of document.styleSheets)try{quet(sh.cssRules)}catch(_){}
 const e=document.createElement('style');e.id='cuonCss';e.textContent=R.join('\n');document.head.appendChild(e)})();
