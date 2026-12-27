(function(){
  var ok=["ja", "en", "es"],key="mokoshima_lang",def="en",q=new URLSearchParams(location.search).get("lang"),saved=null;
  try{saved=localStorage.getItem(key)}catch(e){}
  var nav=(navigator.language||def).slice(0,2).toLowerCase();
  var l=[q,saved,nav,def].filter(function(x){return ok.indexOf(x)>=0})[0];
  function set(x,keep){
    var r=document.documentElement;r.setAttribute("data-l",x);r.lang=x;
    var t=document.querySelector('meta[name="title-'+x+'"]');if(t)document.title=t.content;
    document.querySelectorAll(".langs button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.set===x))});
    if(keep){try{localStorage.setItem(key,x)}catch(e){}}
  }
  document.documentElement.setAttribute("data-l",l);
  document.addEventListener("DOMContentLoaded",function(){
    document.querySelectorAll(".langs button").forEach(function(b){b.addEventListener("click",function(){set(b.dataset.set,true)})});
    set(l,l===q);  /* ?lang= で開いたら、ほかのページへ移っても同じ言葉にする */
    var v=document.querySelector("video");if(!v)return;
    /* 読み込み中の印が絵に重ならないよう、操作ボタンは触ったときだけ出す */
    var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
    if(!calm){v.controls=false;v.tabIndex=0;["pointerenter","touchstart","click","focus"].forEach(function(n){v.addEventListener(n,function(){v.controls=true},{passive:true})});v.addEventListener("pointerleave",function(){if(!v.paused)v.controls=false})}
    if(!calm&&"IntersectionObserver" in window)
      new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var p=v.play();if(p)p.catch(function(){})}else v.pause()})},{threshold:.4}).observe(v);
  });
})();
