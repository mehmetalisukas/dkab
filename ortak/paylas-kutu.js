/* DKAB Materyalleri · ortak paylaş penceresi: WhatsApp, Telegram, bağlantıyı kopyala, diğer uygulamalar.
   Kullanım: dkabPaylas(başlık, adres). Yalnız bağlantı gönderilir, açıklama metni eklenmez (kullanıcı kuralı).
   menu.js, onizleme.js, paylas.js ve tek başına duran sayfalar bunu kullanır. */
(function(){
if(window.dkabPaylas)return;
var WA='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3z"/></svg>';
var TG='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M21.6 3.3 2.9 10.5c-1 .4-1 1.7.1 2l4.6 1.4 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.7 3.5c.7.5 1.6.1 1.8-.7L23 4.6c.2-1-.6-1.7-1.4-1.3zM9.7 14.4l-.3 3.2-1.3-4.3 9.7-6.1c.3-.2.5.2.3.4z"/></svg>';
var KP='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>';
var DG='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="5" cy="12" r="2.3"/><circle cx="12" cy="12" r="2.3"/><circle cx="19" cy="12" r="2.3"/></svg>';
var css='#dpy{position:fixed;inset:0;z-index:2147483000;background:rgba(20,20,24,.6);display:flex;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}#dpy[hidden]{display:none}'+
'#dpy .dpy-k{outline:0;box-sizing:border-box;background:#fff;color:#1d2433;width:100%;max-width:460px;border-radius:22px 22px 0 0;padding:20px 16px calc(20px + env(safe-area-inset-bottom));text-align:center}'+
'@media(min-width:600px){#dpy{align-items:center}#dpy .dpy-k{border-radius:22px}}'+
'#dpy h2{margin:0 0 16px;font:800 1.15rem/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1d2433}'+
'#dpy .dpy-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
'#dpy .dpy-g>*{box-sizing:border-box;width:100%;min-height:58px;margin:0;padding:8px;display:flex;flex-direction:row;box-shadow:none;align-items:center;justify-content:center;gap:9px;border:0;border-radius:16px;font:800 1.05rem/1.15 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-decoration:none;cursor:pointer;color:#fff;touch-action:manipulation}'+
'#dpy .dpy-g>[hidden]{display:none}#dpy svg{width:26px;height:26px;flex:none}'+
'#dpy .dpy-wa{background:#117C43}#dpy .dpy-tg{background:#1874AD}#dpy .dpy-kp,#dpy .dpy-dg{background:#323F58}#dpy .dpy-x{background:#EEEAE2;color:#333}#dpy .dpy-t{grid-column:1/-1}'+
'#dpy .dpy-g>:focus-visible{outline:3px solid #C9A24A;outline-offset:2px}';
var d,adr='',bas='',once=null;
function q(s){return d.querySelector(s);}
function kapat(){d.hidden=true;if(once&&once.focus)once.focus({preventScroll:true});}
function kur(){
 var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
 d=document.createElement('div');d.id='dpy';d.hidden=true;
 d.innerHTML='<div class="dpy-k" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="dpy-b"><h2 id="dpy-b"></h2><div class="dpy-g">'+
  '<a class="dpy-wa" target="_blank" rel="noopener">'+WA+'WhatsApp</a><a class="dpy-tg" target="_blank" rel="noopener">'+TG+'Telegram</a>'+
  '<button type="button" class="dpy-kp">'+KP+'<span></span></button><button type="button" class="dpy-dg">'+DG+'Diğer</button>'+
  '<button type="button" class="dpy-x dpy-t">Kapat</button></div></div>';
 document.body.appendChild(d);
 d.addEventListener('click',function(e){e.stopPropagation();if(e.target===d||e.target.closest('.dpy-x,.dpy-wa,.dpy-tg'))setTimeout(kapat,0);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!d.hidden){e.stopPropagation();kapat();}},true);
 q('.dpy-kp').onclick=function(){var y=q('.dpy-kp span');function ok(){y.textContent='Kopyalandı ✓';}
  function eski(){var t=document.createElement('textarea');t.value=adr;q('.dpy-k').appendChild(t);t.select();try{if(document.execCommand('copy'))ok();}catch(_){}t.remove();}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(adr).then(ok,eski);else eski();};
 q('.dpy-dg').onclick=function(){navigator.share({url:adr}).then(kapat,function(){});};}
window.dkabPaylas=function(baslik,url){
 if(!d)kur();(document.querySelector('dialog[open]')||document.body).appendChild(d); /* açık <dialog> varsa onun üstünde kalır */
 bas=baslik||document.title;adr=url||location.href;once=document.activeElement;
 q('h2').textContent=bas;q('.dpy-kp span').textContent='Kopyala';
 q('.dpy-wa').href='https://wa.me/?text='+encodeURIComponent(adr);
 q('.dpy-tg').href='https://t.me/share/url?url='+encodeURIComponent(adr);
 var p=!!navigator.share;q('.dpy-dg').hidden=!p;q('.dpy-kp').classList.toggle('dpy-t',!p);
 d.hidden=false;q('.dpy-k').focus({preventScroll:true});};
})();
