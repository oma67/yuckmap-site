(function(){
  var ok=["fr","en","de"],q=new URLSearchParams(location.search).get("lang");
  var l=q||localStorage.getItem("lang")||(navigator.language||"en").slice(0,2);
  if(ok.indexOf(l)<0)l="en";
  function set(x){document.documentElement.setAttribute("data-lang",x);document.documentElement.lang=x;localStorage.setItem("lang",x);
    document.querySelectorAll(".langs button").forEach(function(b){b.classList.toggle("on",b.dataset.set===x)});
    var t=document.querySelector('meta[name="t-'+x+'"]');if(t)document.title=t.content;}
  set(l);
  document.addEventListener("DOMContentLoaded",function(){set(l);document.querySelectorAll(".langs button").forEach(function(b){b.addEventListener("click",function(){l=b.dataset.set;set(l)})})});
})();
