(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#yr').textContent=new Date().getFullYear();

  // Menu mobile
  var burger=$('#burger'), menu=$('#menu');
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'✕':'☰'});
  $$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.textContent='☰';burger.setAttribute('aria-expanded','false')})});

  // Menu aktif saat scroll
  var secs=$$('header[id],section[id]'), links=$$('#menu a');
  var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){spy.observe(s)});

  // Teks mengetik
  var roles=['Mahasiswa Sistem Informasi','Web Developer Pemula','Universitas Tanjungpura'], t=$('#typed'), ri=0, ci=0, del=false;
  function type(){
    var w=roles[ri];
    if(reduce){t.textContent=w;return}
    t.textContent=w.slice(0,ci);
    if(!del&&ci<w.length){ci++;setTimeout(type,70)}
    else if(!del){del=true;setTimeout(type,1400)}
    else if(ci>0){ci--;setTimeout(type,35)}
    else{del=false;ri=(ri+1)%roles.length;setTimeout(type,300)}
  }
  type();

  var rv=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    var el=e.target; el.classList.add('in'); rv.unobserve(el);
    $$('[data-count]',el).forEach(count);
  })},{threshold:.15});
  $$('.rv').forEach(function(el){rv.observe(el)});
  function count(el){
    var end=parseFloat(el.dataset.count), dec=String(el.dataset.count).indexOf('.')>-1?1:0, t0=null;
    function step(ts){t0=t0||ts;var p=Math.min((ts-t0)/1200,1);el.textContent=(end*p).toFixed(dec);if(p<1)requestAnimationFrame(step)}
    reduce?el.textContent=end.toFixed(dec):requestAnimationFrame(step);
  }

  // Filter proyek
  $$('#filters button').forEach(function(b){b.addEventListener('click',function(){
    $$('#filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    $$('.card').forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f)});
  })});

  // Foto kenangan: perbesar (lightbox)
  var lb=$('#lb'), lbImg=$('#lbImg'), lbCap=$('#lbCap'), lbPh=$('#lbPh'), lbX=$('#lbClose'), lastBtn=null;
  function openLb(btn){
    var img=$('img',btn), cap=$('figcaption',btn.parentNode);
    lastBtn=btn;
    if(img){lbImg.src=img.src;lbImg.alt=img.alt;lbImg.hidden=false;lbPh.hidden=true}
    else{lbImg.hidden=true;lbPh.hidden=false}
    lbCap.textContent=cap?cap.textContent:'';
    lb.hidden=false;document.body.classList.add('lock');lbX.focus();
  }
  function closeLb(){
    if(lb.hidden)return;
    lb.hidden=true;lbImg.removeAttribute('src');document.body.classList.remove('lock');
    if(lastBtn)lastBtn.focus();
  }
  $$('.ph-btn').forEach(function(b){b.addEventListener('click',function(){openLb(b)})});
  lbX.addEventListener('click',closeLb);
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});

  // Galeri kenangan
  var kn=$('#kenangan'), knPages=$$('.kn-page');

  // Artikel: daftar, halaman baca, dan rekomendasi (alamat #artikel, #artikel-1, #artikel-2, ...)
  var headA=$('#artikelHead'), listA=$('#artikelList'), reads=$$('.aread'), actsA=$('#artikelActions'), recA=$('#artikelRec'), backA=$('#artikelBack');
  function route(scroll){
    var h=location.hash.replace('#',''), id=h.indexOf('artikel-')===0?h.slice(8):'', found=false;
    reads.forEach(function(r){var on=r.dataset.id===id;r.hidden=!on;if(on)found=true});
    headA.hidden=found; listA.hidden=found; actsA.hidden=!found; backA.hidden=!found;
    document.body.classList.toggle('reading',found);
    var kid=h.indexOf('kenangan-')===0?h.slice(9):'', gal=false;
    knPages.forEach(function(p){var on=p.dataset.id===kid;p.hidden=!on;if(on)gal=true});
    kn.hidden=!gal; document.body.classList.toggle('gallery',gal);
    closeLb();
    if(found){
      recA.innerHTML='';
      $$('.acard',listA).forEach(function(c){
        if(c.getAttribute('href')!=='#artikel-'+id)recA.appendChild(c.cloneNode(true));
      });
    }
    if(scroll){
      if(found||gal){window.scrollTo(0,0)}
      else if(h){var el=document.getElementById(h);if(el)el.scrollIntoView()}
    }
  }
  window.addEventListener('hashchange',function(){route(true)});
  route(true);
})();
