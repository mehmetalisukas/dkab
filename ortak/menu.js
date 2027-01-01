/* DKAB Materyalleri · ortak menü
   Üstte menü çubuğu, telefonda altta tek elle kullanılan çubuk, "Bölümler" paneli. */
(function(){
 if(window.__dkabMenu)return;window.__dkabMenu=1;
 var K='https://mehmetalisukas.github.io/';
 var B=[
  {y:'akilli-tahta/',ad:'Akıllı Tahta',ic:'akilli-tahta',c:'#347557'},
  {y:'ders-sunumlari/',ad:'Ders Sunumları',ic:'sunum',c:'#5D6A1F'},
  {y:'UNITE-OZETLERI/',ad:'Özetler ve Testler',ic:'ozet-test',c:'#323F85'},
  {y:'dkab/yazililar/',ad:'Sınavlar',ic:'sinav',c:'#374DA4'},
  {y:'dkab-etkinlik-setleri/',ad:'Panolar ve Etkinlikler',ic:'pano',c:'#9A4038'},
  {y:'dkab/planlar/',ad:'Yıllık ve Günlük Planlar',ic:'plan',c:'#744012'},
  {y:'dkab/cizelge/',ad:'Çizelgeler ve Evraklar',ic:'cizelge',c:'#274F84'},
  {y:'dkab/soru-atolyesi/',ad:'Soru Atölyesi',ic:'soru',c:'#1F6F7A'},
  {y:'oyun-atolyesi/',ad:'Oyun Atölyesi',ic:'oyun',c:'#624497'}
 ];
 function rs(a){return '<img alt="" width="40" height="40" src="'+K+'dkab/ortak/simge/'+a+'.webp">';}
 var yol=location.pathname.toLowerCase(),ak=null;
 B.forEach(function(b){if(yol.indexOf('/'+b.y.toLowerCase())===0)ak=b;});
 var ev=yol==='/dkab/'||yol==='/dkab/index.html';
 function e(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild;}
 function geri(ev2){if(history.length>1&&document.referrer){ev2.preventDefault();history.back();}}
 var kok=ak?'/'+ak.y.toLowerCase():'';
 var gHref=ak&&(location.hash||(yol!==kok&&yol!==kok+'index.html'))?K+ak.y:K+'dkab/';

 var ub=e('<div id="ub" role="navigation" aria-label="Site menüsü">'+
  (ev?'<span class="ub-bos"></span>':'<a class="ub-geri" href="'+gHref+'" aria-label="Geri"><b aria-hidden="true">←</b> Geri</a>')+
  '<a class="ub-ad" href="'+K+'dkab/"><i aria-hidden="true">'+rs('cami')+'</i><span>DKAB Materyalleri'+(ak?'<small>'+ak.ad+'</small>':'<small>Mehmet Ali Sukas</small>')+'</span></a>'+
  (ev?'<span class="ub-bos"></span>':'<a class="ub-ev" href="'+K+'dkab/"><b aria-hidden="true">⌂</b> Ana sayfa</a>')+'</div>');
 var ubl=e('<nav id="ubl" aria-label="Bölümler"><div class="ubl-ic">'+B.map(function(b){return '<a href="'+K+b.y+'" style="--c:'+b.c+'"'+(b===ak?' class="on" aria-current="page"':'')+'><i aria-hidden="true">'+rs(b.ic)+'</i><span>'+b.ad+'</span></a>';}).join('')+'</div></nav>');
 var ab=e('<div id="ab" role="navigation" aria-label="Hızlı menü">'+
  (ev?'<button type="button" class="ab-p"><b aria-hidden="true">↗</b>Paylaş</button>':'<a href="'+gHref+'" class="ab-g"><b aria-hidden="true">←</b>Geri</a>')+
  '<a href="'+K+'dkab/"><b aria-hidden="true">⌂</b>Ana sayfa</a>'+
  '<button type="button" class="ab-mn" aria-expanded="false" aria-controls="up"><b aria-hidden="true">☰</b>Bölümler</button>'+
  (ev?'':'<button type="button" class="ab-p"><b aria-hidden="true">↗</b>Paylaş</button>')+
  '<button type="button" class="ab-y"><b aria-hidden="true">↑</b>Yukarı</button></div>');
 var ort=e('<div id="up-ort"></div>');
 var up=e('<div id="up" role="dialog" aria-modal="true" aria-label="Bölümler"><div class="up-tut"></div><h2>Bölümler</h2><div class="up-gr">'+
  B.map(function(b){return '<a href="'+K+b.y+'" style="--c:'+b.c+'"'+(b===ak?' class="on"':'')+'><i aria-hidden="true">'+rs(b.ic)+'</i>'+b.ad+'</a>';}).join('')+
  '<a class="ev'+(ev?' on':'')+'" href="'+K+'dkab/"><i aria-hidden="true">⌂</i>Ana sayfa</a></div><button type="button" class="up-kp">Kapat</button></div>');

 var bd=document.body;
 bd.insertBefore(ubl,bd.firstChild);bd.insertBefore(ub,ubl);
 var on=ubl.querySelector('a.on');if(on&&ubl.firstChild.scrollWidth>ubl.firstChild.clientWidth)ubl.firstChild.scrollLeft=on.offsetLeft-(ubl.firstChild.clientWidth-on.offsetWidth)/2;
 bd.appendChild(ab);bd.appendChild(ort);bd.appendChild(up);
 document.documentElement.classList.add('ub-on');

 var dg=[ab.querySelector('.ab-mn')];
 function ac(a){document.documentElement.classList.toggle('up-acik',a);dg.forEach(function(d){d.setAttribute('aria-expanded',a?'true':'false');});if(a){var f=up.querySelector('a');if(f)f.focus({preventScroll:true});}}
 dg.forEach(function(d){d.addEventListener('click',function(){ac(!document.documentElement.classList.contains('up-acik'));});});
 ort.addEventListener('click',function(){ac(false);});
 up.querySelector('.up-kp').addEventListener('click',function(){ac(false);});
 document.addEventListener('keydown',function(k){if(k.key==='Escape')ac(false);});
 [ub.querySelector('.ub-geri'),ab.querySelector('.ab-g')].forEach(function(a){if(a)a.addEventListener('click',geri);});
 var pb=ab.querySelector('.ab-p');
 if(!ev)ab.classList.add('ab-5');
 /* Paylaş: alt çubuktaki düğme bulunulan sayfayı, [data-paylas="ad"] düğmesi o programın sayfasını paylaşır. */
 function paylas(t,u){if(window.dkabPaylas){dkabPaylas(t,u);return;}var s=document.createElement('script');s.src='/dkab/ortak/paylas-kutu.js';s.onload=function(){dkabPaylas(t,u);};s.onerror=function(){if(navigator.share)navigator.share({url:u}).catch(function(){});else window.open('https://wa.me/?text='+encodeURIComponent(u),'_blank','noopener');};document.head.appendChild(s);}
 function sayfaAdi(){var d=document.querySelector('[data-paylas]:not([data-yer])');if(d)return d.getAttribute('data-paylas');
  if(location.hash){var h=[].filter.call(document.querySelectorAll('main h2'),function(x){return x.offsetParent;})[0];if(h)return (ak?ak.ad+' · ':'')+h.textContent.trim();}
  return ak?'DKAB Materyalleri · '+ak.ad:document.title;}
 function sayfaUrl(){return location.origin+location.pathname+location.hash;}
 if(pb)pb.addEventListener('click',function(){if(ev)paylas('DKAB Ders Materyalleri',K+'dkab/');else paylas(sayfaAdi(),sayfaUrl());});
 document.addEventListener('click',function(k){var d=k.target.closest&&k.target.closest('[data-paylas]');if(d)paylas(d.getAttribute('data-paylas'),location.origin+location.pathname+(d.getAttribute('data-yer')||''));});
 /* Sayfadaki bölüm karekodu (.kr): dokununca o bölümün paylaş penceresi açılır. */
 document.querySelectorAll('.gp[id] .kr').forEach(function(x){var s=x.closest('.gp'),h=s.querySelector('h3');
  x.style.cursor='pointer';x.tabIndex=0;x.setAttribute('role','button');x.setAttribute('aria-label','Bu bölümü paylaş');
  function a(){paylas(h?h.textContent.trim():document.title,location.origin+location.pathname+'#'+s.id);}
  x.addEventListener('click',a);x.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();a();}});});
 ab.querySelector('.ab-y').addEventListener('click',function(){window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
 /* Kandil haftası açılır penceresi (tarihi geçince kendiliğinden susar) */
 var kj=document.createElement('script');kj.src='/dkab/ortak/kandil.js';document.head.appendChild(kj);
 /* Paylaş penceresi önceden yüklenir: dokununca beklemeden açılır. */
 if(!window.dkabPaylas){var pj=document.createElement('script');pj.src='/dkab/ortak/paylas-kutu.js';document.head.appendChild(pj);}
 /* Dosya önizleme (Kapat düğmeli) ve telefonda gerçek indirme */
 if(!window.__onizleme){var oj=document.createElement('script');oj.src='/dkab/ortak/onizleme.js';document.head.appendChild(oj);}
 /* Tazelik: tarayıcı (en çok Safari) eski kopyayı açarsa sayfa kendini bir kez yeniler.
    Sayfada bir şeye dokunulmuşsa yenilemez; her yeni yayın için en çok bir kez dener. */
 (function(){
  if(!/^https?:$/.test(location.protocol)||!window.fetch)return;
  var dok=0,son=0,adr=location.pathname+location.search;
  ['input','pointerdown','keydown'].forEach(function(o){addEventListener(o,function(){dok=1;},{capture:true,passive:true});});
  function bak(){
   if(dok||Date.now()-son<60000)return;son=Date.now();
   fetch(adr,{method:'HEAD',cache:'no-store'}).then(function(r){
    var y=Date.parse(r.ok&&r.headers.get('last-modified')||''),b=Date.parse(document.lastModified),a='dkab-taze:'+adr;
    if(!y||!b||y-b<3000||dok||sessionStorage.getItem(a)===String(y))return;
    sessionStorage.setItem(a,y);
    return fetch(adr,{cache:'reload'}).then(function(q){return q.text();}).then(function(){if(!dok)location.reload();});
   }).catch(function(){});
  }
  bak();
  addEventListener('pageshow',function(o){if(o.persisted){son=0;bak();}});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)bak();});
  /* Oyun Atölyesi programı: bağlantıya sürüm numarası eklenir, eski sürüm açılmaz */
  var oy=document.querySelectorAll('a[href="Oyun-Atolyesi.html"]');
  if(oy.length)fetch('surum.json',{cache:'no-store'}).then(function(r){return r.json();}).then(function(v){
   if(v&&+v.no)[].forEach.call(oy,function(x){x.href='Oyun-Atolyesi.html?v='+(+v.no);});}).catch(function(){});
 })();
})();
