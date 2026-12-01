(function(){
  // ---- Mobile menu ----
  var hb = document.getElementById('hamburgerBtn');
  var mm = document.getElementById('mobileMenu');
  hb.addEventListener('click', function(){
    var open = mm.classList.toggle('open');
    document.body.classList.toggle('menu-open', open);
    hb.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mm.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      mm.classList.remove('open');
      document.body.classList.remove('menu-open');
      hb.setAttribute('aria-expanded','false');
    });
  });

  // ---- Reveal on scroll ----
  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.15});
  revealEls.forEach(function(el){ io.observe(el); });

  // ---- Gallery lightbox ----
  var lightbox = document.getElementById('galleryLightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('#galleryGrid [data-full]').forEach(function(item){
    item.addEventListener('click', function(){
      var full = item.getAttribute('data-full');
      var alt = item.querySelector('img').getAttribute('alt');
      lightboxImg.src = full;
      lightboxImg.alt = alt;
      lightbox.classList.add('open');
      document.body.classList.add('menu-open');
    });
  });
  function closeLightbox(){
    lightbox.classList.remove('open');
    document.body.classList.remove('menu-open');
    lightboxImg.src = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e){
    if(e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeLightbox();
  });

  // ---- Services data (grid built dynamically to keep icon markup compact) ----
  var services = [
    {name:"Cuci kering", desc:"Cuci dan lipat rapi untuk pakaian sehari-hari, dihitung per kilogram.", price:"Rp4.000/kg", icon:'<path d="M4 8h16l-1.5 11a2 2 0 01-2 1.8H7.5a2 2 0 01-2-1.8L4 8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 016 0v2" stroke="currentColor" stroke-width="1.6"/>'},
    {name:"Laundry Satuan", desc:"Cocok untuk item tertentu yang butuh penanganan khusus per potong.", price:"Mulai Rp15.000/item", icon:'<path d="M8 4h3l1 2 1-2h3l2 4-2 2v10H6V10L4 8l4-4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'},
    {name:"Cuci + Setrika", desc:"Pakaian dicuci bersih lalu disetrika rapi, siap langsung dipakai.", price:"Rp6.000/kg", icon:'<path d="M4 16h13l3-3-3-7H8L4 16z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 19h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'},
    {name:"Setrika Saja", desc:"Untuk pakaian yang sudah bersih dan hanya perlu disetrika.", price:"Rp4.000/kg", icon:'<path d="M4 16h13l3-3-3-7H8L4 16z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'},
    {name:"Laundry Express", desc:"Proses lebih cepat untuk kebutuhan mendesak, tetap terjaga kualitasnya.", price:"Rp10.000/kg", icon:'<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'},
    {name:"Laundry Sepatu", desc:"Deep cleaning untuk sepatu, mengangkat noda dan bau membandel.", price:"Mulai Rp15.000/pasang", icon:'<path d="M3 17c0-2 2-3 4-3l4-4 3 2h4a3 3 0 013 3v2H3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'},
    {name:"Laundry Tas dan Helm", desc:"Perawatan permukaan, interior tas agar bersih tanpa merusak bahan dan cuci helm serta bisa service juga.", price:"Mulai Rp15.000/item", icon:'<path d="M7 9V6a5 5 0 0110 0v3" stroke="currentColor" stroke-width="1.6"/><rect x="4" y="9" width="16" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/>'},
    {name:"Laundry Karpet dan Bed Cover", desc:"Cuci karpet dan Bed Cover dengan proses yang aman untuk berbagai jenis serat.", price:"Mulai Rp10.000/m²", icon:'<rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M7 5v14M11 5v14M15 5v14" stroke="currentColor" stroke-width="1.2"/>'}
  ];
  var grid = document.getElementById('serviceGrid');
  services.forEach(function(s){
    var card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML =
      '<div class="icon-tile"><svg viewBox="0 0 24 24" fill="none">'+s.icon+'</svg></div>'+
      '<h3>'+s.name+'</h3>'+
      '<p class="desc">'+s.desc+'</p>'+
      '<div class="price-row"><span class="price">'+s.price+' <small>mulai dari</small></span></div>'+
      '<a href="#pesan" class="btn btn-outline btn-block pesan-trigger" style="margin-top:14px;" data-service="'+s.name+'">Pesan</a>';
    grid.appendChild(card);
  });

  // ---- Prefill order form service from any "pesan-trigger" ----
  var layananSelect = document.getElementById('f-layanan');
  document.addEventListener('click', function(e){
    var trigger = e.target.closest('.pesan-trigger');
    if(!trigger) return;
    var svc = trigger.getAttribute('data-service');
    var matched = false;
    Array.prototype.forEach.call(layananSelect.options, function(opt){
      if(opt.value === svc){ layananSelect.value = svc; matched = true; }
    });
    if(!matched){
      // service not in calculator list (e.g. satuan/sepatu/tas/karpet) — leave default, note in catatan
      document.getElementById('f-catatan').value = 'Tertarik dengan layanan: ' + svc;
    }
    updateCalc();
  });

  // ---- Calculator logic ----
  var beratInput = document.getElementById('f-berat');
  var jemputToggle = document.getElementById('f-jemput');
  var namaInput = document.getElementById('f-nama');
  var waInput = document.getElementById('f-wa');
  var alamatInput = document.getElementById('f-alamat');
  var pickupInput = document.getElementById('f-pickup');
  var catatanInput = document.getElementById('f-catatan');

  function formatRupiah(num){
    return 'Rp' + Math.round(num).toLocaleString('id-ID');
  }

  function updateCalc(){
    var opt = layananSelect.options[layananSelect.selectedIndex];
    var hargaPerKg = parseInt(opt.getAttribute('data-harga'), 10);
    var berat = Math.max(parseFloat(beratInput.value) || 0, 0);
    var total = hargaPerKg * berat;

    document.getElementById('sumLayanan').textContent = opt.value;
    document.getElementById('sumBerat').textContent = berat + ' kg';
    document.getElementById('sumHarga').textContent = formatRupiah(hargaPerKg) + '/kg';
    document.getElementById('sumJemput').textContent = jemputToggle.checked ? 'Gratis' : 'Antar sendiri ke outlet';
    document.getElementById('sumTotal').textContent = formatRupiah(total);

    var pesan = 'Halo, saya ingin memesan layanan laundry.%0A%0A' +
      'Nama: ' + encodeURIComponent(namaInput.value || '-') + '%0A' +
      'No. WhatsApp: ' + encodeURIComponent(waInput.value || '-') + '%0A' +
      'Alamat: ' + encodeURIComponent(alamatInput.value || '-') + '%0A' +
      'Layanan: ' + encodeURIComponent(opt.value) + '%0A' +
      'Berat: ' + encodeURIComponent(berat + ' kg') + '%0A' +
      'Antar Jemput: ' + encodeURIComponent(jemputToggle.checked ? 'Ya' : 'Tidak') + '%0A' +
      'Jadwal Pickup: ' + encodeURIComponent(pickupInput.value || '-') + '%0A' +
      'Catatan: ' + encodeURIComponent(catatanInput.value || '-') + '%0A' +
      'Estimasi Total: ' + encodeURIComponent(formatRupiah(total));

    document.getElementById('waOrderBtn').href = 'https://wa.me/6281542528340?text=' + pesan;
  }

  [layananSelect, beratInput, jemputToggle, namaInput, waInput, alamatInput, pickupInput, catatanInput].forEach(function(el){
    el.addEventListener('input', updateCalc);
    el.addEventListener('change', updateCalc);
  });
  updateCalc();

  // ---- Stat counters ----
  var counters = document.querySelectorAll('.stat-num');
  var counted = false;
  var statsSection = document.querySelector('.stats-band');
  var statIo = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting && !counted){
        counted = true;
        counters.forEach(function(el){
          var target = parseFloat(el.getAttribute('data-count'));
          var decimals = parseInt(el.getAttribute('data-decimal') || '0', 10);
          var suffix = el.getAttribute('data-suffix') || '';
          var duration = 1400;
          var startTime = null;
          function step(ts){
            if(!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = target * eased;
            el.textContent = (decimals ? current.toFixed(decimals) : Math.floor(current).toLocaleString('id-ID')) + suffix;
            if(progress < 1) requestAnimationFrame(step);
            else el.textContent = (decimals ? target.toFixed(decimals) : target.toLocaleString('id-ID')) + suffix;
          }
          requestAnimationFrame(step);
        });
      }
    });
  }, {threshold:0.4});
  if(statsSection) statIo.observe(statsSection);

  // ---- Testimonial carousel ----
  var slidesWrap = document.getElementById('testiSlides');
  var slides = slidesWrap.children;
  var dotsWrap = document.getElementById('testiDots');
  var current = 0;
  for(var i=0;i<slides.length;i++){
    var dot = document.createElement('button');
    dot.className = 'testi-dot' + (i===0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Testimoni ' + (i+1));
    (function(idx){
      dot.addEventListener('click', function(){ goToSlide(idx); });
    })(i);
    dotsWrap.appendChild(dot);
  }
  function goToSlide(idx){
    current = idx;
    slidesWrap.style.transform = 'translateX(-' + (idx*100) + '%)';
    Array.prototype.forEach.call(dotsWrap.children, function(d,i){
      d.classList.toggle('active', i===idx);
    });
  }
  var autoplay = setInterval(function(){
    goToSlide((current+1) % slides.length);
  }, 5500);
  dotsWrap.addEventListener('click', function(){ clearInterval(autoplay); });

  // ---- FAQ accordion ----
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function(){
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(openItem){
        if(openItem !== item){
          openItem.classList.remove('open');
          openItem.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      if(isOpen){
        item.classList.remove('open');
        a.style.maxHeight = null;
      } else {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  // ---- Footer year ----
  document.getElementById('year').textContent = new Date().getFullYear();
})();
