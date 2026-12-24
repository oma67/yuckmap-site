(function(){
  var all=["fr","en","de","es","it","pt","ru","zh","hi","bn","ar","he","id"];
  var names={fr:"Français",en:"English",de:"Deutsch",es:"Español",it:"Italiano",pt:"Português",ru:"Русский",zh:"中文",hi:"हिन्दी",bn:"বাংলা",ar:"العربية",he:"עברית",id:"Bahasa Indonesia"};
  var meta=document.querySelector('meta[name="langs"]');
  var has=!meta||meta.content==="all"?all:meta.content.split(" ");
  var q=new URLSearchParams(location.search).get("lang");
  var l=q||localStorage.getItem("lang")||(navigator.language||"en").slice(0,2);
  if(all.indexOf(l)<0)l="en";
  function set(x){
    // Pages only in fr/en/de (legal texts) are shown in English for the other languages; menus stay translated.
    var shown=has.indexOf(x)<0?"en":x, h=document.documentElement;
    h.setAttribute("data-lang",shown);h.setAttribute("data-ui",x);h.lang=shown;
    h.dir=(shown==="ar"||shown==="he")?"rtl":"ltr";
    localStorage.setItem("lang",x);
    var s=document.querySelector(".langs select");if(s)s.value=x;
    var t=document.querySelector('meta[name="t-'+shown+'"]');if(t)document.title=t.content;}
  set(l);
  document.addEventListener("DOMContentLoaded",function(){
    var box=document.querySelector(".langs");
    if(box&&!box.querySelector("select")){
      var s=document.createElement("select");s.setAttribute("aria-label","Language");
      all.forEach(function(c){var o=document.createElement("option");o.value=c;o.textContent=names[c];s.appendChild(o)});
      s.addEventListener("change",function(){l=s.value;set(l)});box.appendChild(s);}
    set(l);
  });
})();
