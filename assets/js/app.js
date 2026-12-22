(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var hd=$(".hd"), nav=$(".nav"), bg=$(".bg");
  function onScroll(){ if(hd) hd.classList.toggle("solid", window.scrollY>40); }
  onScroll(); window.addEventListener("scroll",onScroll,{passive:true});
  if(bg&&nav){bg.addEventListener("click",function(){nav.classList.toggle("open")});
    $$(".nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});}

  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},
      {rootMargin:"0px 0px -10% 0px",threshold:.06});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add("in")}); }

  $$(".fq__q").forEach(function(b){
    b.addEventListener("click",function(){
      var box=b.parentNode, a=$(".fq__a",box), open=box.classList.toggle("on");
      a.style.maxHeight=open?(a.scrollHeight+"px"):"0px";
      b.setAttribute("aria-expanded",open?"true":"false");
    });
  });

  /* этапы: сцена + панель */
  var STAGES=[
    ["Проектирование","Разбираем участок, площадь и бюджет, готовим проект и организацию стройки. На этом этапе понятно, что строим, за сколько и в какие сроки.","proekt.jpg"],
    ["Фундамент","Основание под дом: тип фундамента выбирается по грунту и нагрузке, а не «как у соседа».","karkas.jpg"],
    ["Коробка","Стены и перекрытия: дом обретает объём, можно заходить внутрь и видеть реальные помещения.","karkas.jpg"],
    ["Кровля","Скаты, узлы примыканий, водосток. Кровля закрывает дом от осадков, чтобы внутри можно было работать дальше.","dom.jpg"],
    ["Фасад, окна и двери","Фасадные материалы, окна и входные двери: дом становится закрытым контуром и начинает выглядеть как готовый.","fasad.jpg"],
    ["Инженерия","Отопление, водоснабжение, канализация, электрика и инженерные системы — с подключением коммуникаций.","inzheneriya.jpg"],
    ["Отделка","Внутренняя отделка: от черновых работ до финишных поверхностей, по согласованному решению.","interier.jpg"],
    ["Благоустройство","Территория вокруг дома: подъезд, дорожки, газон, посадки. Дом встраивается в участок.","uchastok.jpg"],
    ["Мебель и интерьер","Финальный этап: мебель и элементы интерьера. Дом готов к переезду.","interier.jpg"]
  ];
  var steps=$$(".steps button"), zones=$$(".scene [data-z]"),
      capNum=$("#stageNum"), sTitle=$("#stageTitle"), sText=$("#stageText"), sImg=$("#stageImg");

  function setStage(i){
    steps.forEach(function(b,k){
      var li=b.parentNode;
      li.classList.toggle("on",k===i);
      b.setAttribute("aria-current",k===i?"true":"false");
    });
    zones.forEach(function(g){
      var z=parseInt(g.getAttribute("data-z"),10);
      g.classList.toggle("on",z===i+1);
      g.classList.toggle("past",z<i+1);
    });
    if(capNum) capNum.textContent=(i+1)+" / 9";
    if(sTitle) sTitle.textContent=STAGES[i][0];
    if(sText) sText.textContent=STAGES[i][1];
    if(sImg){
      sImg.style.opacity="0";
      setTimeout(function(){ sImg.src="assets/img/"+STAGES[i][2]; sImg.style.opacity="1"; },160);
    }
  }
  steps.forEach(function(b,i){ b.addEventListener("click",function(){setStage(i)}); });
  if(steps.length) setStage(0);
})();
