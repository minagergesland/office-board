(function(){
  ['4-fonts-a.css','4-fonts-b.css'].forEach(function(h){var l=document.createElement('link');l.rel='stylesheet';l.href='./'+h;document.head.appendChild(l);});
  fetch('./5-data.v2.enc.json',{cache:'no-store'}).then(function(r){return r.ok?r.text():null;}).then(function(t){
    var el=document.getElementById('board-data');
    if(t && el) el.textContent=t;
  }).catch(function(){}).then(function(){
    return fetch('./3-main-b64.txt',{cache:'no-store'});
  }).then(function(r){return r.text();}).then(function(b64){
    var bin=atob(b64.trim()); var u8=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
    return new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  }).then(function(code){
    var url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    var s=document.createElement('script'); s.src=url; s.onload=function(){URL.revokeObjectURL(url);};
    document.body.appendChild(s);
  }).catch(function(e){ console.error('board load failed', e); });
})();
