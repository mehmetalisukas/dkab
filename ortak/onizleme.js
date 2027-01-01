/* DKAB Materyalleri · dosya önizleme ve indirme (önce telefon)
   - PDF "Aç" bağlantıları sayfadan çıkmadan tam ekran açılır: üstte büyük "Kapat", altta İndir / Paylaş / − / +.
     Telefonun geri hareketi de önizlemeyi kapatır.
   - iPhone ve iPad'de "İndir" dosyayı arka planda alır, "Dosyalar'a Kaydet" menüsünü açar
     (ana ekrana eklenmiş sayfada ve uygulama içi tarayıcıda normal indirme çalışmadığı için).
     Android ve bilgisayarda tarayıcının kendi indirmesi kullanılır.
   menu.js ve sayac.js tarafından yüklenir. data-onizleme="yok" yazılan bağlantıya dokunulmaz. */
(function(){
if(window.__onizleme)return;window.__onizleme=1;
var KOK='/dkab/ortak/pdfjs/';
var UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),AND=/Android/i.test(UA);
/* Bilgisayarda tarayıcının kendi PDF görüntüleyicisi (yazdırma, arama) çerçeve içinde kullanılır. */
var YERLI=!IOS&&!AND&&navigator.pdfViewerEnabled===true;
var DOSYA=/\.(pdf|zip|docx?|xlsx?|pptx?)$/i;
var TIP={pdf:'application/pdf',png:'image/png',zip:'application/zip',html:'text/html',doc:'application/msword',xls:'application/vnd.ms-excel',ppt:'application/vnd.ms-powerpoint',
 docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation'};

var css='#onz,#onk{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#fff}'+
'#onz[hidden],#onk[hidden]{display:none!important}'+
'#onz{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;background:#3a4152;overscroll-behavior:contain}'+
'#onz button,#onk button{font:800 1.05rem/1.1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#fff;border:0;border-radius:14px;min-height:50px;padding:0 16px;margin:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .08s,box-shadow .08s;white-space:nowrap}'+
'#onz button:active,#onk button:active{transform:translateY(4px);box-shadow:none!important}'+
'#onz button:focus-visible,#onk button:focus-visible{outline:3px solid #E2C98F;outline-offset:2px}'+
'#onz .oz-ust,#onz .oz-alt{flex:none;display:flex;align-items:center;gap:10px;background:#252c3d;touch-action:none}'+
'#onz .oz-ust{padding:calc(10px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) 14px calc(12px + env(safe-area-inset-left))}'+
'#onz .oz-alt{padding:10px calc(12px + env(safe-area-inset-right)) calc(14px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))}'+
'#onz .oz-kp{background:#A65A45;box-shadow:0 4px 0 #5b2f23;font-size:1.15rem;padding:0 20px}'+
'#onz .oz-ad{flex:1;min-width:0;font-weight:700;font-size:.95rem;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'#onz .oz-sy{flex:none;font-weight:800;font-size:.95rem;color:#E2C98F}'+
'#onz .oz-in{flex:1.2;background:#347557;box-shadow:0 4px 0 #1a3d2d}#onz .oz-py{flex:1;background:#374DA4;box-shadow:0 4px 0 #1c2858}'+
'#onz .oz-z{flex:none;width:50px;padding:0;font-size:1.6rem;background:#3B4560;box-shadow:0 4px 0 #161b26}'+
'#onz .oz-gv{flex:1;min-height:0;position:relative;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-x pan-y}'+
'#onz iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
'#onz .oz-ic{padding:8px 0;margin:0 auto}#onz .oz-sf{position:relative;margin:0 8px 10px;background:#fff;overflow:hidden}'+
'#onz .oz-sf canvas{position:absolute;inset:0;width:100%;height:100%;display:block}#onz .oz-sf a{position:absolute}'+
'#onz .oz-du{position:absolute;inset:0;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;text-align:center;padding:24px;font-weight:700;font-size:1.1rem;line-height:1.5}#onz .oz-du[hidden]{display:none}'+
'#onz .oz-du button{background:#374DA4;box-shadow:0 4px 0 #1c2858}'+
'#onk{position:fixed;left:0;right:0;top:0;z-index:100001;padding:calc(14px + env(safe-area-inset-top)) 16px 18px;background:#252c3d;border-bottom:3px solid #A88536;box-shadow:0 10px 30px rgba(0,0,0,.4);text-align:center}'+
'#onk p{margin:0 auto;max-width:520px;font-weight:700;font-size:1.05rem;line-height:1.45}#onk .ok-cb{max-width:520px;height:10px;margin:12px auto 0;border-radius:9px;background:#3B4560;overflow:hidden}#onk .ok-cb i{display:block;height:100%;width:0;background:#4f9b77}'+
'#onk .ok-dg{display:flex;gap:10px;max-width:520px;margin:14px auto 0}#onk .ok-dg button{flex:1}#onk .ok-kd{background:#347557;box-shadow:0 4px 0 #1a3d2d}#onk .ok-vz{background:#3B4560;box-shadow:0 4px 0 #161b26}'+
'#onk [hidden]{display:none!important}'+
'html.onz-acik,html.onz-acik body{overflow:hidden!important}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function adres(a){try{return new URL(a.getAttribute('href'),location.href);}catch(_){return null;}}
function dosyaAdi(u){return decodeURIComponent(u.pathname).split('/').pop();}
function uzanti(f){return (f.split('.').pop()||'').toLowerCase();}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild;}

/* ---------- İndirme ---------- */
var kutu,iptal=null,hazir=null,kapZ=null;
function kutuKur(){if(kutu)return;
 kutu=el('<div id="onk" role="status" hidden><p></p><div class="ok-cb"><i></i></div><div class="ok-dg"><button type="button" class="ok-vz">Vazgeç</button><button type="button" class="ok-kd">⬇ Kaydet</button></div></div>');
 document.body.appendChild(kutu);
 kutu.querySelector('.ok-vz').onclick=kutuKapat;
 kutu.querySelector('.ok-kd').onclick=function(){if(hazir)hazir();};}
function kutuKapat(){clearTimeout(kapZ);if(iptal){iptal.abort();iptal=null;}hazir=null;kutu.hidden=true;}
function kutuYaz(yazi,yuzde,dugme,vazgec){kutuKur();clearTimeout(kapZ);kutu.hidden=false;kutu.querySelector('p').textContent=yazi;
 var cb=kutu.querySelector('.ok-cb');cb.hidden=yuzde==null;if(yuzde!=null)cb.firstChild.style.width=yuzde+'%';
 var kd=kutu.querySelector('.ok-kd');kd.hidden=!dugme;if(dugme)kd.textContent=dugme;
 kutu.querySelector('.ok-vz').textContent=vazgec||'Vazgeç';}
function getir(url,sinyal,ilerle){return fetch(url,{signal:sinyal}).then(function(r){
 if(!r.ok)throw new Error('HTTP '+r.status);
 var top=+r.headers.get('content-length')||0;if(r.headers.get('content-encoding'))top=0;
 if(!r.body||!r.body.getReader)return r.blob();
 var o=r.body.getReader(),p=[],n=0;
 return o.read().then(function al(x){if(x.done)return new Blob(p);p.push(x.value);n+=x.value.length;ilerle(n,top);return o.read().then(al);});});}
function blobIndir(b,ad){var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=ad;a.setAttribute('data-onizleme','yok');a.setAttribute('data-sayac','yok');
 document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},60000);}
function mb(n){return (n/1048576).toLocaleString('tr-TR',{maximumFractionDigits:1})+' MB';}
function iosIndir(url,ad){kutuKur();if(iptal)iptal.abort();hazir=null;var k=iptal=new AbortController();
 kutuYaz('Dosya hazırlanıyor…',0);
 getir(url,k.signal,function(n,t){if(iptal===k)kutuYaz('Dosya hazırlanıyor… '+(t?'%'+Math.min(100,Math.round(n/t*100)):mb(n)),t?Math.min(100,n/t*100):50);})
 .then(function(b){if(iptal!==k)return;iptal=null;
  var f=new File([b],ad,{type:TIP[uzanti(ad)]||'application/octet-stream'});
  if(!(navigator.canShare&&navigator.canShare({files:[f]}))){blobIndir(f,ad);kutuYaz('İndirme başladı. Ekranda soru çıkarsa “İndir”e dokunun.',null,null,'Tamam');kapZ=setTimeout(kutuKapat,8000);return;}
  function paylas(){navigator.share({files:[f]}).then(function(){if(hazir===paylas)kutuKapat();},function(){/* Menü kapandı ya da yeniden dokunmak gerekiyor: düğme ekranda kalır. */});}
  hazir=paylas;
  kutuYaz('Dosya hazır. “Kaydet”e dokunun, açılan menüden “Dosyalar’a Kaydet”i seçin.',null,'⬇ Kaydet','Kapat');
  paylas();
 }).catch(function(h){if(iptal!==k||h.name==='AbortError')return;iptal=null;hazir=function(){iosIndir(url,ad);};
  kutuYaz('Dosya indirilemedi. İnternetinizi kontrol edip yeniden deneyin.',null,'↻ Yeniden dene','Kapat');});}
function yerliIndir(url,ad){var a=document.createElement('a');a.href=url;a.download=ad;a.setAttribute('data-onizleme','yok');a.setAttribute('data-sayac','yok');document.body.appendChild(a);a.click();a.remove();
 kutuYaz('İndirme başladı. Dosyayı telefonunuzun ya da bilgisayarınızın “İndirilenler” klasöründe bulabilirsiniz.',null,null,'Tamam');clearTimeout(kapZ);kapZ=setTimeout(kutuKapat,6000);}
function indir(url,ad){if(IOS)iosIndir(url,ad);else yerliIndir(url,ad);}

/* ---------- Önizleme ---------- */
function paylasAc(t,u){if(window.dkabPaylas){dkabPaylas(t,u);return;}var s=document.createElement('script');s.src='/dkab/ortak/paylas-kutu.js';s.onload=function(){dkabPaylas(t,u);};s.onerror=function(){if(navigator.share)navigator.share({url:u}).catch(function(){});else window.open('https://wa.me/?text='+encodeURIComponent(u),'_blank','noopener');};document.head.appendChild(s);}
var oz,gv,ic,du,sy,acik=null,z=1,donus=null;
function ozKur(){if(oz)return;
 oz=el('<div id="onz" role="dialog" aria-modal="true" aria-label="Dosya önizleme" hidden>'+
  '<div class="oz-ust"><button type="button" class="oz-kp">✕ Kapat</button><div class="oz-ad"></div><div class="oz-sy"></div></div>'+
  '<div class="oz-gv"><div class="oz-ic"></div><div class="oz-du"><span></span><button type="button" hidden>↻ Yeniden dene</button></div></div>'+
  '<div class="oz-alt"><button type="button" class="oz-in">⬇ İndir</button><button type="button" class="oz-py">↗ Paylaş</button>'+
  '<button type="button" class="oz-z oz-kc" aria-label="Küçült">−</button><button type="button" class="oz-z oz-by" aria-label="Büyüt">+</button></div></div>');
 document.body.appendChild(oz);
 gv=oz.querySelector('.oz-gv');ic=oz.querySelector('.oz-ic');du=oz.querySelector('.oz-du');sy=oz.querySelector('.oz-sy');
 oz.querySelector('.oz-kp').onclick=kapat;
 oz.querySelector('.oz-py').onclick=function(){paylasAc(acik.baslik,acik.url);};
 oz.querySelector('.oz-in').onclick=function(){indir(acik.url,acik.ad);};
 oz.querySelector('.oz-by').onclick=function(){olcek(z*1.5);tazele();};
 oz.querySelector('.oz-kc').onclick=function(){olcek(z/1.5);tazele();};
 du.querySelector('button').onclick=function(){yukle(acik);};
 gv.addEventListener('scroll',sayfaNo,{passive:true});
 /* İki parmakla yakınlaştırma: yalnız belge büyür, çubuklar ve "Kapat" hep yerinde kalır. */
 oz.addEventListener('gesturestart',function(e){e.preventDefault();});
 var p=null;
 function olc(e){var a=e.touches[0],b=e.touches[1],r=gv.getBoundingClientRect();return{d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top};}
 oz.addEventListener('touchstart',function(e){if(e.touches.length===2){p=olc(e);p.z=z;}},{passive:true});
 oz.addEventListener('touchmove',function(e){if(e.touches.length<2)return;e.preventDefault();if(p){var m=olc(e);olcek(p.z*m.d/p.d,m.x,m.y);}},{passive:false});
 oz.addEventListener('touchend',function(e){if(p&&e.touches.length<2){p=null;tazele();}});
 oz.addEventListener('touchcancel',function(){if(p){p=null;tazele();}});
 var son=0,sx=0,syy=0;
 gv.addEventListener('click',function(e){if(e.target.closest('a,button'))return;var t=Date.now();
  if(t-son<350&&Math.hypot(e.clientX-sx,e.clientY-syy)<40){var r=gv.getBoundingClientRect();olcek(z>1.1?1:2.5,e.clientX-r.left,e.clientY-r.top);tazele();son=0;}
  else{son=t;sx=e.clientX;syy=e.clientY;}});
 window.addEventListener('resize',function(){if(acik&&!YERLI){olcek(z);tazele();}});}
function taban(){return Math.min(gv.clientWidth,1100);}
function olcek(nz,cx,cy){if(cx==null){cx=gv.clientWidth/2;cy=gv.clientHeight/2;}
 nz=Math.max(1,Math.min(nz,5));var w0=ic.offsetWidth||1,h0=ic.offsetHeight||1,l0=ic.offsetLeft;
 var px=(gv.scrollLeft+cx-l0)/w0,py=(gv.scrollTop+cy)/h0;
 z=nz;ic.style.width=taban()*z+'px';
 gv.scrollLeft=px*ic.offsetWidth+ic.offsetLeft-cx;gv.scrollTop=py*ic.offsetHeight-cy;}
function sayfaNo(){if(!acik||!acik.sf)return;var y=gv.scrollTop+gv.clientHeight/2,n=1;
 for(var i=0;i<acik.sf.length;i++){if(acik.sf[i].el.offsetTop<=y)n=i+1;else break;}
 sy.textContent=n+' / '+acik.sf.length;}
function durum(t,tekrar){du.hidden=!t;du.querySelector('span').textContent=t||'';du.querySelector('button').hidden=!tekrar;}

var kit=null;
function pdfjs(){if(!kit)kit=import(KOK+'pdf.min.mjs').then(function(m){m.GlobalWorkerOptions.workerSrc=KOK+'pdf.worker.min.mjs';return m;}).catch(function(h){kit=null;throw h;});return kit;}
function yukle(o){bosalt(o);durum('Belge açılıyor…');ic.innerHTML='';ic.style.width=taban()+'px';sy.textContent='';
 pdfjs().then(function(m){if(acik!==o)return;
  o.gorev=m.getDocument({url:o.url,standardFontDataUrl:KOK+'standard_fonts/',isEvalSupported:false,disableAutoFetch:true,disableStream:true});
  o.gorev.onProgress=function(p){if(acik===o&&!o.sf&&p.total)durum('Belge açılıyor… %'+Math.min(100,Math.round(p.loaded/p.total*100)));};
  return o.gorev.promise.then(function(b){return b.getPage(1).then(function(s1){if(acik!==o)return;
   var v=s1.getViewport({scale:1});durum('');o.sf=[];
   o.io=new IntersectionObserver(function(es){es.forEach(function(e){var s=o.sf[+e.target.dataset.n-1];s.gor=e.isIntersecting;if(s.gor)ciz(o,s);else birak(s);});},{root:gv,rootMargin:'60% 0px'});
   for(var i=1;i<=b.numPages;i++){var d=document.createElement('div');d.className='oz-sf';d.dataset.n=i;d.style.aspectRatio=v.width+' / '+v.height;ic.appendChild(d);o.sf.push({n:i,el:d,belge:b});o.io.observe(d);}
   sayfaNo();});});
 }).catch(function(h){if(acik!==o)return;if(window.console)console.warn('Önizleme:',h);bosalt(o);ic.innerHTML='';durum('Belge açılamadı. İnternetinizi kontrol edip yeniden deneyin ya da aşağıdaki “İndir”e dokunun.',true);});}
function birak(s){if(s.is){s.is.cancel();s.is=null;}if(s.cv){s.cv.width=s.cv.height=0;s.cv.remove();s.cv=null;}s.w=0;}
function ciz(o,s){(s.pg?Promise.resolve(s.pg):s.belge.getPage(s.n)).then(function(pg){
  if(acik!==o||!s.gor)return;
  var v=pg.getViewport({scale:1});
  if(!s.pg){s.pg=pg;s.el.style.aspectRatio=v.width+' / '+v.height;baglar(s,pg,v);}
  /* iPhone bellek sınırı için bir sayfa en çok ~6 milyon noktayla çizilir. */
  var k=Math.min(s.el.clientWidth*Math.min(window.devicePixelRatio||1,3)/v.width,Math.sqrt(6e6/(v.width*v.height)));
  if(s.w&&Math.abs(s.w-k)<.01)return;
  if(s.is)s.is.cancel();s.w=k;
  var vp=pg.getViewport({scale:k}),c=document.createElement('canvas');c.width=Math.floor(vp.width);c.height=Math.floor(vp.height);
  var is=s.is=pg.render({canvasContext:c.getContext('2d'),viewport:vp});
  return is.promise.then(function(){if(s.is===is)s.is=null;if(acik!==o||!s.gor||s.w!==k){c.width=c.height=0;return;}
   var e=s.cv;s.cv=c;s.el.insertBefore(c,s.el.firstChild);if(e){e.width=e.height=0;e.remove();}});
 }).catch(function(h){if(h&&h.name==='RenderingCancelledException')return;s.w=0;if(window.console)console.warn('Sayfa '+s.n+':',h);});}
function baglar(s,pg,v){pg.getAnnotations().then(function(L){L.forEach(function(b){if(b.subtype!=='Link'||!b.url)return;
  var r=v.convertToViewportRectangle(b.rect),a=document.createElement('a');a.href=b.url;a.target='_blank';a.rel='noopener';a.setAttribute('data-sayac','yok');a.setAttribute('aria-label','Bağlantıyı aç');
  a.style.left=Math.min(r[0],r[2])/v.width*100+'%';a.style.top=Math.min(r[1],r[3])/v.height*100+'%';a.style.width=Math.abs(r[2]-r[0])/v.width*100+'%';a.style.height=Math.abs(r[3]-r[1])/v.height*100+'%';
  s.el.appendChild(a);});}).catch(function(){});}
function tazele(){if(acik&&acik.sf)acik.sf.forEach(function(s){if(s.gor)ciz(acik,s);});}
function bosalt(o){if(o.io){o.io.disconnect();o.io=null;}if(o.sf){o.sf.forEach(birak);o.sf=null;}if(o.gorev){o.gorev.destroy();o.gorev=null;}}

function ac(o){ozKur();if(acik)gizle();donus=document.activeElement;acik=o;z=1;
 oz.querySelector('.oz-ad').textContent=o.baslik;
 /* İndirme sayacı: sayfadaki "İndir" düğmesiyle aynı sayıya eklenir. */
 var ib=oz.querySelector('.oz-in');ib.removeAttribute('data-syk');if(o.sayac)ib.setAttribute('data-syk',o.sayac);
 oz.querySelectorAll('.oz-z').forEach(function(b){b.hidden=YERLI;b.style.display=YERLI?'none':'';});
 oz.hidden=false;document.documentElement.classList.add('onz-acik');
 history.pushState({onz:1},'',location.href);
 oz.querySelector('.oz-kp').focus({preventScroll:true});gv.scrollTop=gv.scrollLeft=0;
 if(YERLI){durum('');sy.textContent='';ic.innerHTML='';var f=document.createElement('iframe');f.title=o.baslik;f.src=o.url;ic.appendChild(f);}
 else yukle(o);}
function gizle(){if(!acik)return;var o=acik;acik=null;bosalt(o);ic.innerHTML='';oz.hidden=true;document.documentElement.classList.remove('onz-acik');
 if(kutu&&!kutu.hidden)kutuKapat();
 if(donus&&donus.focus)donus.focus({preventScroll:true});}
function kapat(){if(!acik)return;gizle();if(history.state&&history.state.onz)history.back();}
window.addEventListener('popstate',gizle);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&acik)kapat();});

/* ---------- Bağlantıları yakala ---------- */
function baslikBul(a,ad){for(var k=a.parentElement,i=0;k&&k!==document.body&&i<5;k=k.parentElement,i++){var h=k.querySelector('h1,h2,h3,h4,h5');if(h&&h.textContent.trim())return h.textContent.trim();}
 return ad.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ');}
function ikizSayac(u){var L=document.querySelectorAll('a[download][data-syk]');for(var i=0;i<L.length;i++){var v=adres(L[i]);if(v&&v.href.split('#')[0]===u)return L[i].dataset.syk;}return '';}
document.addEventListener('click',function(e){
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.getAttribute('data-onizleme')==='yok')return;
 var u=adres(a);if(!u||u.origin!==location.origin)return;
 var f=dosyaAdi(u),inen=a.hasAttribute('download');
 if(!inen&&!DOSYA.test(f))return;
 if(inen||uzanti(f)!=='pdf'){if(!IOS)return;e.preventDefault();iosIndir(u.href,a.getAttribute('download')||f);return;}
 e.preventDefault();var h=u.href.split('#')[0];
 ac({url:h,ad:a.dataset.ad||f,baslik:a.dataset.ad?a.dataset.ad.replace(/\.[a-z]+$/,''):baslikBul(a,f),sayac:ikizSayac(h)});
});
})();
