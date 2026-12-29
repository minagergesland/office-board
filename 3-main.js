(function(){
  var l=document.createElement('link'); l.rel='stylesheet'; l.href='./4-main-29dec.css';
  document.head.appendChild(l);
  fetch('./3-main-29dec.js',{cache:'no-store'}).then(function(r){return r.text();}).then(function(c){
    var s=document.createElement('script'); s.textContent=c; document.body.appendChild(s);
  }).catch(function(e){ console.error('board load failed', e); });
})();
