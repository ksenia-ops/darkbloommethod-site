/* Cookie consent for Google Analytics (G-X2QRG0XWBZ).
   Google Analytics loads only after the visitor chooses Accept.
   The choice is kept in localStorage for 12 months. */
(function(){
  var GA_ID='G-X2QRG0XWBZ', KEY='dbm_cookie_consent', DAYS=365, POLICY=window.DBM_PRIVACY_URL||'/privacy/#cookies';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);} window.gtag=window.gtag||gtag;
  function read(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.t&&(Date.now()-v.t)<DAYS*864e5)return v.c;}catch(e){}return null;}
  function save(c){try{localStorage.setItem(KEY,JSON.stringify({c:c,t:Date.now()}));}catch(e){}}
  var loaded=false;
  function loadGA(){
    if(loaded)return; loaded=true;
    window.gtag('consent','update',{analytics_storage:'granted'});
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(s);
    window.gtag('js',new Date()); window.gtag('config',GA_ID);
  }
  function clearGA(){
    var h=location.hostname, parts=h.split('.'), doms=['',h];
    for(var i=0;i<parts.length-1;i++)doms.push('.'+parts.slice(i).join('.'));
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(n==='_ga'||n.indexOf('_ga_')===0||n==='_gid'||n==='_gat'){
        doms.forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:'');});
      }
    });
  }
  var css='#dbm-cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin:0 auto;background:#141312;color:#EDE6DA;border:1px solid #B8915C;border-radius:10px;padding:18px 20px;font:14px/1.6 Inter,Arial,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.45)}'+
    '#dbm-cc p{margin:0 0 14px;color:#EDE6DA}#dbm-cc a{color:#B8915C;text-decoration:underline}'+
    '#dbm-cc .b{display:flex;gap:10px;flex-wrap:wrap}#dbm-cc button{flex:1 1 140px;cursor:pointer;font:600 14px/1 Inter,Arial,sans-serif;padding:12px 16px;border-radius:6px;border:1px solid #B8915C}'+
    '#dbm-cc .y{background:#B8915C;color:#0B0B0C}#dbm-cc .n{background:transparent;color:#EDE6DA}#dbm-cc button:focus-visible{outline:2px solid #EDE6DA;outline-offset:2px}';
  function show(){
    if(document.getElementById('dbm-cc'))return;
    if(!document.getElementById('dbm-cc-css')){var st=document.createElement('style');st.id='dbm-cc-css';st.textContent=css;document.head.appendChild(st);}
    var d=document.createElement('div'); d.id='dbm-cc'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Cookie choice');
    d.innerHTML='<p>May we use Google Analytics cookies to see which pages people read? They are set only if you choose Accept. Essential cookies that keep the site working stay on either way. <a href="'+POLICY+'">Privacy Policy</a></p>'+
      '<div class="b"><button type="button" class="y">Accept</button><button type="button" class="n">Decline</button></div>';
    document.body.appendChild(d);
    d.querySelector('.y').onclick=function(){save('granted');d.remove();loadGA();};
    d.querySelector('.n').onclick=function(){var was=loaded;save('denied');d.remove();clearGA();if(was)location.reload();};
  }
  window.dbmCookieSettings=function(e){if(e&&e.preventDefault)e.preventDefault();var x=document.getElementById('dbm-cc');if(x)x.remove();show();};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cookie-settings],a[href$="#cookie-settings"]');if(a)window.dbmCookieSettings(e);});
  function addFooterLink(){
    if(!window.DBM_ADD_FOOTER_LINK||document.querySelector('[data-cookie-settings]'))return;
    var link=document.createElement('a'); link.href='#cookie-settings'; link.setAttribute('data-cookie-settings',''); link.textContent='Cookie settings';
    var spot=document.querySelector('footer .links')||document.querySelector('footer nav')||document.querySelector('footer .wrap')||document.querySelector('footer');
    if(spot){spot.appendChild(link);}else{var p=document.createElement('p');p.style.cssText='text-align:center;font-size:13px;margin:24px 0';p.appendChild(link);document.body.appendChild(p);}
  }
  function start(){addFooterLink();var c=read(); if(c==='granted')loadGA(); else if(c==='denied')clearGA(); else show();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start); else start();
})();
