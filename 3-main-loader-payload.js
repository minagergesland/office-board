(function(){
  function addCss(href){var l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);}
  addCss('./4-fonts-a.css'); addCss('./4-fonts-b.css');
  Promise.all([
    fetch('./3-main-a.txt',{cache:'no-store'}).then(function(r){return r.text();}),
    fetch('./3-main-b.txt',{cache:'no-store'}).then(function(r){return r.text();})
  ]).then(function(p){
    var code=p[0]+p[1];
    var s=document.createElement('script');
    s.textContent=code;
    document.body.appendChild(s);
  }).catch(function(e){ console.error('board load failed', e); });
})();
