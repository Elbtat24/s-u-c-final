(function(){
  const KEY = "batoot_lang";
  const htmlEl = document.documentElement;
  const bodyEl = document.body;

  function apply(lang){
    const isEn = lang === "en";
    bodyEl.classList.toggle("is-en", isEn);
    htmlEl.setAttribute("lang", isEn ? "en" : "ar");
    htmlEl.setAttribute("dir", isEn ? "ltr" : "rtl");

    const btn = document.getElementById("langBtn");
    if(btn){
      btn.textContent = isEn ? "العربية" : "English";
      btn.setAttribute("aria-label", isEn ? "Switch to Arabic" : "Switch to English");
    }
  }

  function init(){
    const saved = localStorage.getItem(KEY);
    const lang = (saved === "en" || saved === "ar") ? saved : "ar";
    apply(lang);

    const btn = document.getElementById("langBtn");
    if(btn){
      btn.addEventListener("click", function(){
        const next = bodyEl.classList.contains("is-en") ? "ar" : "en";
        localStorage.setItem(KEY, next);
        apply(next);
      });
    }
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();