/* THE INDIAN SALON — premium motion layer. Standalone: add after script.js. */
(function(){
  var doc=document.documentElement, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  // Hero headline: split into words (keeps <br> and <em>)
  function splitWords(el){
    var i=0;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(t){
            if(!t) return;
            if(/^\s+$/.test(t)){frag.appendChild(document.createTextNode(' '));return}
            var w=document.createElement('span');w.className='px-word';
            var s=document.createElement('span');s.textContent=t;s.style.setProperty('--i',i++);
            w.appendChild(s);frag.appendChild(w);
          });
          node.replaceChild(frag,n);
        }else if(n.nodeType===1&&n.tagName!=='BR'){walk(n)}
      });
    })(el);
  }
  var h1=$('.hero h1'); if(h1&&!reduce) splitWords(h1);
  $$('.hero .eyebrow,.hero-copy,.hero-buttons,.hero-aside,.scroll-cue,.hero-index').forEach(function(el,k){
    el.classList.add('px-fade-up');el.style.setProperty('--d',k*130);
  });

  function startHero(){doc.classList.add('px-hero-in')}

  // Cinematic intro
  function runIntro(){
    if(reduce){startHero();return}
    doc.classList.add('px-lock');
    var el=document.createElement('div');el.className='px-intro';
    el.innerHTML='<div class="px-curtain px-l"></div><div class="px-curtain px-r"></div>'+
      '<div class="px-core"><svg class="px-arch" viewBox="0 0 132 176" aria-hidden="true">'+
      '<path d="M3 173V68C3 30 30 6 66 6s63 24 63 62v105z"/><path class="px-inner" d="M11 173V70C11 36 35 15 66 15s55 21 55 55v103"/>'+
      '<rect x="62" y="0" width="8" height="8" transform="rotate(45 66 4)"/></svg>'+
      '<div class="px-name">THE<b>INDIAN</b>SALON</div><div class="px-tag">A RITUAL OF YOUR OWN</div><div class="px-bar"><i></i></div></div>';
    document.body.appendChild(el);
    var done=false;
    function open(){
      if(done) return; done=true;
      el.classList.add('px-open');
      setTimeout(startHero,650);
      setTimeout(function(){el.remove();doc.classList.remove('px-lock')},1300);
    }
    el.addEventListener('click',open);
    setTimeout(open,2300);
  }

  // Hero extras: cursor light, gold dust
  var hero=$('.hero');
  if(hero&&!reduce){
    var spot=document.createElement('div');spot.className='px-spot';
    var shade=$('.hero-shade',hero);shade?shade.after(spot):hero.appendChild(spot);
    hero.addEventListener('mousemove',function(e){
      var r=hero.getBoundingClientRect();
      spot.style.setProperty('--mx',(e.clientX-r.left)+'px');spot.style.setProperty('--my',(e.clientY-r.top)+'px');
    });
    var dust=document.createElement('div');dust.className='px-dust';
    for(var d=0;d<16;d++){
      var p=document.createElement('i');
      p.style.left=(Math.random()*100)+'%';p.style.setProperty('--dx',(Math.random()*60-30)+'px');
      p.style.animationDuration=(9+Math.random()*9)+'s';p.style.animationDelay=(Math.random()*-14)+'s';
      p.style.width=p.style.height=(2+Math.random()*2.5)+'px';dust.appendChild(p);
    }
    spot.after(dust);
  }

  // Scroll progress + hero parallax
  var bar=document.createElement('div');bar.className='px-progress';document.body.appendChild(bar);
  var photo=$('.hero-photo'),ticking=false;
  function onScroll(){
    if(ticking) return;ticking=true;
    requestAnimationFrame(function(){
      var max=doc.scrollHeight-innerHeight;
      bar.style.setProperty('--p',max>0?Math.min(1,scrollY/max):0);
      if(photo&&!reduce&&scrollY<innerHeight*1.2) photo.style.setProperty('--py',(scrollY*.18)+'px');
      ticking=false;
    });
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Reveal on scroll
  function reveal(sel,opts){
    $$(sel).forEach(function(el,k){
      el.classList.add('px-reveal');if(opts&&opts.arch) el.classList.add('px-arch-r');
      el.style.setProperty('--i',(opts&&opts.stagger)?(k%(opts.stagger)):0);
    });
  }
  if(!reduce&&'IntersectionObserver' in window){
    reveal('.mood-card',{stagger:6,arch:true});
    reveal('.section-top,.look-layout,.filter-row,.rail-track,.film-frame,.reel-arc,.bridal-card,.bridal-detail,.bridal-intro,.booking-content,.fan-caption');
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('px-in');io.unobserve(e.target)}});
    },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    $$('.px-reveal').forEach(function(el){io.observe(el)});
  }

  runIntro();
})();