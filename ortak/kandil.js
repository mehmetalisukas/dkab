/* DKAB Materyalleri · kandil açılır penceresi
   Siteye girene kandili ve videosunu tanıtır. Cihaz başına günde bir kez açılır, "bitis" saatinden sonra hiç görünmez.
   Yeni kandil için yalnız K bilgilerini değiştirin. menu.js tarafından yüklenir. */
(function(){
 if(window.__kandil)return;window.__kandil=1;
 var K={ad:'Miraç Kandili',gun:'2027-01-04',tarih:'4 Ocak 2027 Pazartesi',bitis:'2027-01-05T07:00:00+03:00',
  yazi:'Hüzün Yılı’ndan göğe yükselişe, Miraç’ı 6 dakikalık sesli anlatımla birlikte hatırlayalım.',
  video:'/dkab-etkinlik-setleri/kandil/Mirac-Goge-Yukselis-Sesli-Video.mp4',
  kapak:'/dkab-etkinlik-setleri/kandil/onizleme/mirac-video.jpg'};
 var an=Date.now();
 if(an>=Date.parse(K.bitis)||/\/kandil\//.test(location.pathname)||!window.HTMLDialogElement)return;
 var bugun=new Date(an+108e5).toISOString().slice(0,10),AN='dkab-kandil';
 try{if(localStorage.getItem(AN)===K.gun+'|'+bugun)return;localStorage.setItem(AN,K.gun+'|'+bugun);}catch(_){
  if(document.referrer.indexOf(location.origin)===0)return;}
 var st=document.createElement('style');
 st.textContent='#knd{box-sizing:border-box;width:min(720px,calc(100vw - 28px));max-height:calc(100dvh - 28px);margin:auto;padding:0;border:0;border-radius:24px;overflow:auto;background:#fffdf8;color:#1d2433;text-align:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 0 0 4px #A88536,0 10px 0 4px #6d5520,0 30px 60px rgba(0,0,0,.5)}'+
 '#knd::backdrop{background:rgba(12,18,38,.72)}#knd[open]{animation:knd .35s ease-out}@keyframes knd{from{opacity:0;transform:translateY(24px) scale(.96)}}@media(prefers-reduced-motion:reduce){#knd[open]{animation:none}}'+
 '#knd .kn-r{position:relative;aspect-ratio:16/9;max-height:56dvh;width:100%;background:#0a1030}#knd .kn-r>*{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}'+
 '#knd .kn-i{padding:18px 20px 24px}#knd h2{margin:0;font-size:clamp(1.5rem,4.5vw,2.1rem);line-height:1.2;color:#274D83}#knd .kn-t{margin:6px 0 0;font-weight:800;color:#80601B;font-size:1.1rem}#knd .kn-y{margin:10px auto 0;max-width:520px;font-size:1.05rem;line-height:1.5}'+
 '#knd .kn-d{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:520px;margin:18px auto 0}#knd button{font-family:inherit;font-size:1.1rem;font-weight:800;line-height:1.2;min-height:54px;padding:8px 10px;border:0;border-radius:16px;color:#fff;background:#274D83;box-shadow:0 5px 0 #142a4a;cursor:pointer;touch-action:manipulation}#knd .kn-k{background:#5A6275;box-shadow:0 5px 0 #30364a}#knd button:active{transform:translateY(4px);box-shadow:none}#knd button:focus-visible{outline:3px solid #A88536;outline-offset:3px}'+
 '#knd.iz .kn-i{padding-top:0}#knd.iz h2,#knd.iz .kn-t,#knd.iz .kn-y,#knd.iz .kn-v{display:none}#knd.iz .kn-d{grid-template-columns:minmax(0,253px);justify-content:center}'+
 '@media(max-height:500px) and (min-width:560px){#knd:not(.iz){display:none;grid-template-columns:1fr 1fr;align-items:center}#knd[open]:not(.iz){display:grid}#knd:not(.iz) .kn-r{height:100%;max-height:none;min-height:240px;aspect-ratio:auto}#knd:not(.iz) .kn-r img{object-fit:cover}}';
 document.head.appendChild(st);
 var d=document.createElement('dialog');d.id='knd';d.setAttribute('aria-labelledby','knd-b');
 d.innerHTML='<div class="kn-r"><img alt="" src="'+K.kapak+'"></div><div class="kn-i"><h2 id="knd-b">'+K.ad+'</h2><p class="kn-t">'+(bugun>=K.gun?'Bu gece · '+K.tarih:K.tarih+' gecesi')+'</p><p class="kn-y">'+K.yazi+'</p>'+
  '<div class="kn-d"><button type="button" class="kn-v">▶ Videoyu izle</button><button type="button" class="kn-k">Kapat</button></div></div>';
 document.body.appendChild(d);
 d.querySelector('.kn-v').onclick=function(){
  var v=document.createElement('video');v.controls=true;v.playsInline=true;v.poster=K.kapak;v.src=K.video;
  d.querySelector('.kn-r').replaceChildren(v);d.classList.add('iz');d.querySelector('.kn-k').focus();
  var p=v.play();if(p)p.catch(function(){});};
 d.querySelector('.kn-k').onclick=function(){d.close();};
 d.addEventListener('click',function(e){if(e.target===d&&!d.classList.contains('iz'))d.close();});
 d.addEventListener('close',function(){var v=d.querySelector('video');if(v)v.pause();d.remove();});
 d.showModal();d.scrollTop=0;
})();
