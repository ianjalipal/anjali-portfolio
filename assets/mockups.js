/* Wraps project screenshots in phone or laptop-browser frames. */
(function(){
  var PHONE=/assets\/(clear-start-tax-app|kissa-x|dc|sahyatri|jay-hyzmat|mostly-events)\/|^data:image/;
  var SKIP=/(cover|hero-cover|fig-recruiter|design-system|filters|annotated|logo)/;
  var WEB=/assets\/(car-arbab|clear-start-tax|sfcs)\//;
  var css=
  '.mk-phone{position:relative;display:block;width:100%;max-width:290px;margin:0 auto;padding:3.4%;background:#121214;border-radius:14%/6.6%;box-shadow:0 0 0 1.5px #4a4b50 inset,0 22px 44px -20px rgba(0,0,0,.45);overflow:visible}'+
  '.mk-phone::after{content:"";position:absolute;top:2.4%;left:36%;width:28%;height:2.9%;background:#050506;border-radius:99px;z-index:2;pointer-events:none}'+
  '.mk-phone>img{display:block!important;width:100%!important;height:auto!important;aspect-ratio:390/844!important;object-fit:cover!important;object-position:top center;border:0!important;box-shadow:none!important;margin:0!important;border-radius:11.5%/5.3%!important;background:#fff;transition:object-position 2.4s ease}'+
  '.mk-phone:hover>img{object-position:bottom center}'+
  '.mk-web{display:block;width:100%;border-radius:14px;overflow:hidden;background:#fff;border:1px solid rgba(0,0,0,.1);box-shadow:0 22px 44px -24px rgba(0,0,0,.35)}'+
  '.mk-web::before{content:"";display:block;height:30px;background:radial-gradient(circle 5px at 18px 50%,#d6d7dc 98%,transparent) ,radial-gradient(circle 5px at 34px 50%,#d6d7dc 98%,transparent),radial-gradient(circle 5px at 50px 50%,#d6d7dc 98%,transparent) #f1f2f4}'+
  '.mk-web>img{display:block;width:100%!important;border:0!important;border-radius:0!important;box-shadow:none!important}'+
  '.collage:has(.mk-phone){grid-auto-rows:auto!important;align-items:start;gap:clamp(14px,2.4vw,28px)!important;padding:clamp(16px,3vw,32px)!important}'+
  '.collage:has(.mk-phone)>*{grid-row:auto!important;grid-column:auto!important}'+
  '.collage .mk-web>img{height:auto!important;aspect-ratio:auto!important;object-position:top center}'+
  '.collage .mk-web.tall>img{aspect-ratio:16/10!important;object-fit:cover!important}'+
  '.collage .mk-web{border-radius:10px}.collage .mk-web::before{height:20px;background-size:70%}'+
  '.phone.mk-host{border:0!important;background:none!important;box-shadow:none!important;border-radius:0!important;overflow:visible!important;padding:0!important}'+
  '.shot:has(>.mk-phone),.shot-inner:has(>.mk-phone){border:0!important;box-shadow:none!important;overflow:visible!important;background:none!important}'+
  '@media (prefers-reduced-motion:reduce){.mk-phone>img{transition:none}.mk-phone:hover>img{object-position:top center}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function wrap(img,cls){var s=document.createElement('span');s.className=cls;img.parentNode.insertBefore(s,img);s.appendChild(img)}
  [].slice.call(document.querySelectorAll('img')).forEach(function(img){
    var src=img.getAttribute('src')||'';
    if(SKIP.test(src)||img.closest('.mk-phone,.mk-web,.browser'))return;
    if(PHONE.test(src)){var h=img.parentNode;if(h.classList.contains('phone'))h.classList.add('mk-host');wrap(img,'mk-phone')}
    else if(WEB.test(src)){wrap(img,'mk-web');var box=img.parentNode,fit=function(){if(img.naturalWidth/img.naturalHeight<1.6)box.classList.add('tall')};img.complete?fit():img.addEventListener('load',fit)}
  });
})();
