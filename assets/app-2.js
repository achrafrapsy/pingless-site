
/* Sticky download button: shown on the home page only, after the hero
   buttons scroll out of view, and hidden again when the footer arrives
   so it never covers the footer links. */
(function(){
  var btn=document.getElementById("stickyDl");
  var cta=document.querySelector("#page-home .cta");
  var foot=document.querySelector("#page-home footer");
  if(!btn||!cta||!foot)return;
  var pastHero=false,atFooter=false;
  function update(){
    var home=document.getElementById("page-home").classList.contains("active");
    var show=home&&pastHero&&!atFooter;
    btn.classList.toggle("show",show);
    btn.setAttribute("aria-hidden",show?"false":"true");
    btn.tabIndex=show?0:-1;
  }
  new IntersectionObserver(function(es){
    es.forEach(function(e){pastHero=!e.isIntersecting&&e.boundingClientRect.top<0;});
    update();
  }).observe(cta);
  new IntersectionObserver(function(es){
    es.forEach(function(e){atFooter=e.isIntersecting;});
    update();
  },{rootMargin:"0px 0px -40px 0px"}).observe(foot);
  window.addEventListener("hashchange",function(){setTimeout(update,50);});
  update();
})();
