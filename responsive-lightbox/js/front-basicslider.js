!function(){
(e=>{const t=new WeakMap,s=s=>{if(t.has(s))return void t.get(s).refresh();const n=s.parentElement,r=(t=>{const s=t.getAttribute("data-gallery_no");if(!/^\d+$/.test(s))return null;const n=window["rlArgsBasicSliderGallery"+(parseInt(s,10)+1)];return e.isPlainObject(n)?n:null})(s);if(!(null!==r&&n&&n.classList.contains("splide")&&s.classList.contains("splide__track")&&Array.from(s.children).some(e=>e.classList.contains("splide__list"))))return;n.removeAttribute("data-splide");const i=new Splide(n,r);i.mount(),t.set(s,i)};e(document).on("doResponsiveLightbox",()=>{e(".rl-basicslider-gallery").each((e,t)=>{try{s(t)}catch(n){window.console.error(n)}})})})(jQuery);

}();
