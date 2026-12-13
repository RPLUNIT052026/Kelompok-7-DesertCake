/* Crumella - menu putar */
(function () {
  // Slide tanpa id hanya pajangan (tidak ada di daftar menu)
  var SLIDE = [
    { id: 10, judul: 'Croissant',  foto: 'images/croissant-piring.png', warna: '#e8b48a' },
    { id: 11, judul: 'Choco Melt', foto: 'images/putar-2.png', warna: '#c98d6f' },
    { judul: 'Donut',   foto: 'images/putar-3.png', warna: '#d99089', n: 'Chocolate Glazed Donut', d: 'Donat empuk berlapis glaze cokelat.' },
    { judul: 'Peach',   foto: 'images/putar-4.png', warna: '#f2ad7c', n: 'Peach Danish', d: 'Pastry renyah dengan irisan persik.' },
    { judul: 'Cupcake', foto: 'images/putar-5.png', warna: '#dcba72', n: 'Caramel Nut Cupcake', d: 'Cupcake lembut dengan kacang karamel.' }
  ];
  // emoji, kiri%, atas%, ukuran px
  var HIASAN = [['🍓',8,32,42],['🍃',20,66,34],['🍫',87,26,40],['🌰',79,68,30],['🍒',93,52,36],['🍃',30,20,28]];

  var css = `
  #popWrap{display:none}
  #menu{padding-top:88px!important;font-family:Poppins,system-ui,sans-serif}
  #menu h2{font:700 clamp(20px,2.6vw,30px)/1.25 Poppins,system-ui,sans-serif;margin-bottom:6px}
  #menu h2::after{content:none}
  #menu h2 + p{font-size:14px}

  /* menu putar, menyatu dengan latar halaman */
  .korsel{position:relative;overflow:hidden;min-height:730px;margin:24px 0;color:#5c161b}
  .korsel .raksasa{position:absolute;left:0;right:0;top:40px;text-align:center;white-space:nowrap;text-transform:uppercase;font:400 clamp(52px,15vw,210px)/1.1 Anton,Impact,sans-serif}
  .korsel .lingkar{position:absolute;left:50%;top:53%;width:470px;max-width:90%;aspect-ratio:1;border-radius:50%;translate:-50% -50%;transition:background 1.2s}
  .korsel .pp{position:absolute;left:50%;top:53%;width:min(430px,74%);aspect-ratio:1;translate:-50% -50%;padding:0;border:0;background:none;cursor:pointer;transition:transform 1.2s cubic-bezier(.77,0,.18,1),opacity 1s}
  .korsel .pp img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 26px 24px rgba(92,22,27,.32))}
  .korsel .pp img.bulat{object-fit:cover;border-radius:50%}
  .korsel [data-pos="0"]{z-index:3}
  .korsel [data-pos="0"] img{animation:kputar 40s linear infinite}
  .korsel [data-pos="1"]{transform:translateX(92%) scale(.52);z-index:2}
  .korsel [data-pos="-1"]{transform:translateX(-92%) scale(.52);z-index:2}
  .korsel [data-pos="2"]{transform:translateX(60%) scale(.3);opacity:0;pointer-events:none}
  .korsel [data-pos="-2"]{transform:translateX(-60%) scale(.3);opacity:0;pointer-events:none}
  .korsel .hias{position:absolute;z-index:4;pointer-events:none;animation:layang 6s ease-in-out infinite}
  .korsel .bawah{position:absolute;left:0;right:0;bottom:16px;z-index:5;display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px}
  .korsel .info{max-width:320px;font-size:15px}
  .korsel .info b{display:block;font-size:19px}
  .korsel .aksi{display:flex;gap:10px;align-items:center}
  .korsel .panah{width:46px;height:46px;border-radius:50%;border:1.5px solid #5c161b;background:none;color:#5c161b;font-size:24px;cursor:pointer}
  .korsel .panah:hover{background:#5c161b;color:#fff3e6}
  .korsel .masuk{animation:naik 1s cubic-bezier(.16,1,.3,1)}

  /* kartu menu */
  #menu .grid .card{animation:kartu .8s cubic-bezier(.16,1,.3,1) backwards;transition:translate .4s,box-shadow .4s}
  #menu .grid .card:nth-child(4n+2){animation-delay:.1s}
  #menu .grid .card:nth-child(4n+3){animation-delay:.2s}
  #menu .grid .card:nth-child(4n+4){animation-delay:.3s}
  #menu .grid .card:hover{translate:0 -10px;box-shadow:0 22px 36px rgba(92,22,27,.2)}
  #menu .card .pic img{transition:transform .7s}
  #menu .card:hover .pic img{animation:none;transform:scale(1.1) rotate(3deg)}

  /* kontak: sejajar dengan bagian lain */
  #kontak h2{text-align:left;font-size:clamp(20px,2.6vw,30px)}
  .susun{max-width:none;margin:0;grid-template-columns:1fr 1fr;gap:24px}
  .kotak{flex:1;padding:24px 28px}
  .kotak h3{font-size:20px}
  .kotak p{font-size:16px}
  .peta{height:100%;min-height:440px}

  /* popup detail */
  #dProd{margin:auto;width:min(920px,94vw);max-height:90vh;overflow-x:hidden}
  #dProd[open]{display:grid;grid-template-columns:1fr 1fr}
  #dProd::before,#dProd::after,#dProd .hero-pic::before,#dProd .hero-pic::after{content:none!important}
  #dProd .hero-pic{position:relative;min-height:500px;padding:0;overflow:hidden}
  #dProd .hero-pic img{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;object-fit:cover}
  #dProd .db{display:flex;flex-direction:column;justify-content:center;padding:36px}
  #dProd #add{flex:1 1 100%}

  @keyframes kputar{to{rotate:360deg}}
  @keyframes layang{50%{translate:8px -18px;rotate:25deg}}
  @keyframes naik{from{opacity:0;transform:translateY(36px)}}
  @keyframes kartu{from{opacity:0;translate:0 40px;scale:.94}}
  @media(max-width:760px){
    .korsel{min-height:580px}
    .korsel .pp,.korsel .lingkar{top:42%}
    .korsel .hias{display:none}
    .susun{grid-template-columns:1fr}
    .peta{height:300px;min-height:0}
    #dProd[open]{grid-template-columns:1fr}
    #dProd .hero-pic{min-height:0;aspect-ratio:4/3}
  }
  @media(prefers-reduced-motion:reduce){.korsel *,#menu .grid .card{animation:none!important}}`;

  if (typeof ITEMS === 'undefined') return;
  var alat = document.querySelector('#menu .tools');
  if (!alat) return;
  window.animateCards = function () {};
  document.head.insertAdjacentHTML('beforeend',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&display=swap"><style>' + css + '</style>');
  renderMenu();

  var kotak = document.createElement('div');
  kotak.className = 'korsel';
  kotak.innerHTML = '<div class="raksasa"></div><div class="lingkar"></div>' +
    HIASAN.map(function (h, i) {
      return '<span class="hias" aria-hidden="true" style="left:' + h[1] + '%;top:' + h[2] + '%;font-size:' + h[3] + 'px;animation-delay:-' + i + 's">' + h[0] + '</span>';
    }).join('') +
    '<div class="bawah"><div class="info"></div><div class="aksi"><button type="button" class="panah" data-arah="-1" aria-label="Sebelumnya">‹</button><button type="button" class="panah" data-arah="1" aria-label="Berikutnya">›</button><button type="button" class="btn">Pesan sekarang</button></div></div>';
  alat.parentNode.insertBefore(kotak, alat);

  function cari(s) { return ITEMS.find(function (x) { return x.id === s.id; }); }

  var aktif = 0, n = SLIDE.length;
  var piring = SLIDE.map(function (s, i) {
    var item = cari(s), nama = item ? item.n : s.n;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pp'; b.setAttribute('aria-label', nama);
    var g = new Image();
    g.alt = nama;
    g.onerror = function () { g.onerror = null; if (item) { g.className = 'bulat'; g.src = item.img; } };
    g.src = s.foto;
    b.appendChild(g);
    b.onclick = function () { tampil(i); };
    kotak.appendChild(b);
    return b;
  });

  function tampil(i) {
    aktif = (i + n) % n;
    var s = SLIDE[aktif], item = cari(s);
    piring.forEach(function (b, k) { b.dataset.pos = ((k - aktif + n + 2) % n) - 2; });
    var judul = kotak.querySelector('.raksasa');
    judul.textContent = s.judul;
    kotak.querySelector('.lingkar').style.background = s.warna;
    kotak.querySelector('.info').innerHTML = '<span>0' + (aktif + 1) + ' / 0' + n + '</span><b>' +
      (item ? item.n + ' · ' + fmt(item.p) : s.n) + '</b>' + (item ? item.d : s.d);
    kotak.querySelector('.btn').style.display = item ? '' : 'none';
    judul.classList.remove('masuk'); void judul.offsetWidth; judul.classList.add('masuk');
  }

  kotak.querySelectorAll('.panah').forEach(function (p) {
    p.onclick = function () { tampil(aktif + Number(p.dataset.arah)); };
  });
  kotak.querySelector('.btn').onclick = function () { openProd(SLIDE[aktif].id); };
  tampil(0);

  var jam;
  function henti() { clearInterval(jam); }
  function jalan() {
    henti();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) jam = setInterval(function () { tampil(aktif + 1); }, 4000);
  }
  kotak.addEventListener('mouseenter', henti);
  kotak.addEventListener('mouseleave', jalan);
  jalan();
})();
