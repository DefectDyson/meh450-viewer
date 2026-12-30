// Supply this tab's key after a service-worker restart; never persist plaintext assets.
'use strict';
(()=>{
  const VERSION='7f8ec4cf3146ae64',STORAGE='meh450-key:'+VERSION;
  sessionStorage.removeItem(STORAGE+':opening');
  const url=new URL(location.href);
  if(url.searchParams.has('__access')){url.searchParams.delete('__access');history.replaceState(history.state,'',url.href);}
  navigator.serviceWorker.addEventListener('message',event=>{
    if(event.data?.type==='key-request'&&event.data.version===VERSION){
      event.ports[0]?.postMessage({raw:sessionStorage.getItem(STORAGE)});
    }
  });
  // Keep the decrypting worker alive while this page is open (see sw.js).
  setInterval(()=>navigator.serviceWorker.controller?.postMessage({type:'keepalive'}),8000);
})();
