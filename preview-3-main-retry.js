(function(){
  var MAX=3, BASE=900;
  var DATA='./preview-5-data.enc.json';
  var BUNDLE='./preview-3-main-b64.txt';
  var testFail=/(^|[?&])retrytest=1(&|$)/.test(location.search);
  ['preview-4-fonts-a.css','preview-4-fonts-b.css'].forEach(function(h){var l=document.createElement('link');l.rel='stylesheet';l.href='./'+h;document.head.appendChild(l);});
  function getData(attempt){
    var url=(testFail&&attempt===1)?'./__retrytest-missing.json':DATA;
    return fetch(url+'?r='+attempt,{cache:'no-store'}).then(function(r){
      if(!r.ok) throw new Error('HTTP '+r.status);
      return r.text();
    }).then(function(t){
      if(!t||t.charAt(0)!=='{'||t.indexOf('"ct"')<0) throw new Error('bad body');
      return t;
    });
  }
  function tryData(attempt){
    return getData(attempt).catch(function(e){
      if(attempt>=MAX) throw e;
      return new Promise(function(res){setTimeout(res,BASE*attempt);}).then(function(){return tryData(attempt+1);});
    });
  }
  window.__boardRetry={attempts:0};
  tryData(1).then(function(t){
    window.__boardRetry.attempts=1;
    var el=document.getElementById('board-data');
    if(!el){ el=document.createElement('script'); el.type='application/json'; el.id='board-data'; document.body.appendChild(el); }
    el.textContent=t;
  }).catch(function(e){
    window.__boardRetry.error=String(e&&e.message||e);
    console.error('board data failed after retries', e);
  }).then(function(){
    return fetch(BUNDLE,{cache:'no-store'});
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
