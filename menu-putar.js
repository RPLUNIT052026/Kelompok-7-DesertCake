/* Crumella - menu berputar (korsel piring) */
(function () {
  // id = id menu, foto = PNG transparan di folder images
  // Slide tanpa id hanya pajangan: tidak ada di daftar menu, tanpa harga dan tombol pesan
  var SLIDE = [
    { id: 10, judul: 'Croissant',  foto: 'images/croissant-piring.png', warna: '#c98f62' },
    { id: 11, judul: 'Choco Melt', foto: 'images/putar-2.png', warna: '#b87a5c' },
    { judul: 'Donut',   foto: 'images/putar-3.png', warna: '#b56b63', n: 'Chocolate Glazed Donut', d: 'Donat empuk berlapis glaze cokelat yang mengilap.' },
    { judul: 'Peach',   foto: 'images/putar-4.png', warna: '#e39a6b', n: 'Peach Danish', d: 'Pastry renyah berlapis dengan irisan persik di tengahnya.' },
    { judul: 'Cupcake', foto: 'images/putar-5.png', warna: '#c7a35f', n: 'Caramel Nut Cupcake', d: 'Cupcake lembut dengan krim vanila dan taburan kacang karamel.' }
  ];
  var css = `
  #popWrap{display:none}
  .korsel{position:relative;overflow:hidden;min-height:640px;margin:28px 0;border-radius:36px}
  .korsel .lingkar{position:absolute;left:50%;top:38%;width:440px;max-width:90%;aspect-ratio:1;border-radius:50%;translate:-50% -50%}
  .korsel .raksasa{position:absolute;left:0;right:0;top:36px;text-align:center;white-space:nowrap;font:700 clamp(36px,8.5vw,108px)/1.1 Poppins,system-ui,sans-serif;letter-spacing:-.035em;z-index:0}
  .korsel .pp{position:absolute;left:50%;top:38%;width:min(480px,80%);aspect-ratio:1;translate:-50% -50%;padding:0;transition:transform 1.3s cubic-bezier(.77,0,.18,1),opacity 1.1s,filter 1.1s}
  .korsel .pp img{width:100%;height:100%;object-fit:contain}
  .korsel .pp img.bulat{object-fit:cover;border-radius:50%}
  .korsel [data-pos="0"]{z-index:3}
  .korsel [data-pos="0"] img{animation:kputar 40s linear infinite}
  .korsel [data-pos="1"]{transform:translateX(92%) scale(.52);opacity:.8;z-index:2}
  .korsel [data-pos="-1"]{transform:translateX(-92%) scale(.52);opacity:.8;z-index:2}
  .korsel [data-pos="2"]{transform:translateX(60%) scale(.3);opacity:0;pointer-events:none}
  .korsel [data-pos="-2"]{transform:translateX(-60%) scale(.3);opacity:0;pointer-events:none}
  .korsel .bawah{position:absolute;left:32px;right:32px;bottom:26px;z-index:5;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
  .korsel .info{max-width:360px;font-size:15px}
  .korsel .info b{display:block;font-size:19px}
  .korsel .aksi{display:flex;gap:10px;align-items:center}
  .korsel .panah{width:46px;height:46px;border-radius:50%;border:1.5px solid;font-size:24px;transition:background .2s,color .2s}
  .korsel .raksasa.masuk{animation:naik 1.1s cubic-bezier(.16,1,.3,1)}
  @keyframes kputar{to{rotate:360deg}}
  @keyframes naik{from{opacity:0;transform:translateY(28px)}}
  @media(max-width:760px){.korsel{min-height:600px}.korsel .bawah{left:20px;right:20px}}
  @media(min-width:761px){.korsel{min-height:760px}.korsel .pp{top:55%;width:460px}.korsel .lingkar{top:55%;width:500px}}
  /* ===== Font sama dengan halaman pertama ===== */
  #menu,#menu button,#menu input,#dProd,#dProd button{font-family:Poppins,system-ui,sans-serif}
  #menu h2,#menu h3,#dProd h3{font-family:Poppins,system-ui,sans-serif!important;font-weight:700!important;letter-spacing:-.01em}
  /* ===== Judul section lebih kecil ===== */
  #menu h2{font-size:clamp(20px,2.6vw,30px)!important;line-height:1.25;margin-bottom:6px}
  #menu h2 + p{font-size:13.5px}
  #menu h2::after{content:none}
  /* ===== Animasi kartu menu: muncul bergantian, terangkat saat disentuh ===== */
  #menu .grid .card{animation:kartu .8s cubic-bezier(.16,1,.3,1) backwards;transition:translate .4s ease,box-shadow .4s ease}
  #menu .grid .card:nth-child(4n+2){animation-delay:.1s}
  #menu .grid .card:nth-child(4n+3){animation-delay:.2s}
  #menu .grid .card:nth-child(4n+4){animation-delay:.3s}
  #menu .grid .card:hover{translate:0 -10px;box-shadow:0 22px 36px rgba(92,22,27,.2)}
  #menu .card .pic img{transition:transform .7s cubic-bezier(.16,1,.3,1)}
  #menu .card:hover .pic img{animation:none;transform:scale(1.1) rotate(3deg)}
  @keyframes kartu{from{opacity:0;translate:0 40px;scale:.94}}
  @media(prefers-reduced-motion:reduce){#menu .grid .card{animation:none}}
  /* ===== Kotak merah gradasi ===== */
  #menu .korsel{
    background:
      radial-gradient(circle at 50% 55%,rgba(214,110,96,.42) 0%,rgba(214,110,96,0) 50%),
      linear-gradient(160deg,#8a2a31 0%,#5c161b 55%,#3a0c10 100%);
    box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 24px 50px rgba(92,22,27,.35);
    color:#f9e4cf}
  #menu .korsel .raksasa{color:#f9e4cf}
  #menu .korsel .panah{border-color:#f5d5b8;color:#f9e4cf}
  #menu .korsel .panah:hover{background:#f5d5b8;color:#5c161b}
  #menu .korsel .btn{background:#fff;color:#5c161b}
  /* ===== Lingkaran alas piring ===== */
  #menu .korsel .lingkar{z-index:1;background:#7a4a2e;box-shadow:inset 0 -30px 60px rgba(0,0,0,.28),inset 0 20px 40px rgba(255,255,255,.08)}
  #menu .korsel .pp img{filter:drop-shadow(0 30px 28px rgba(0,0,0,.45)) drop-shadow(0 4px 6px rgba(0,0,0,.25))}
  #menu .korsel [data-pos="1"],#menu .korsel [data-pos="-1"]{filter:saturate(.85) brightness(.9)}
  @media(min-width:761px){
    #menu .korsel::after{content:"";position:absolute;left:50%;top:calc(55% + 212px);width:360px;height:40px;translate:-50% 0;background:radial-gradient(ellipse,rgba(0,0,0,.38),rgba(0,0,0,0) 70%);filter:blur(6px);z-index:1;pointer-events:none}
  }
  /* ===== Popup detail ===== */
  #dProd{margin:auto;width:min(920px,94vw);max-height:90vh;overflow-x:hidden}
  #dProd[open]{display:grid;grid-template-columns:1fr 1fr;animation:naik .6s cubic-bezier(.16,1,.3,1)}
  #dProd::before,#dProd::after,#dProd .hero-pic::before,#dProd .hero-pic::after{content:none!important}
  #dProd .hero-pic{position:relative;min-height:500px;padding:0;overflow:hidden;background:linear-gradient(160deg,#f8dfc8,#eec7a7)}
  #dProd .hero-pic img{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;object-fit:cover}
  #dProd .hero-pic img[src*="putar-"]{object-fit:contain;padding:28px}
  #dProd .db{display:flex;flex-direction:column;justify-content:center;padding:36px}
  #dProd .db h3{font-size:30px!important;line-height:1.2;color:var(--wine)}
  #dProd .db>.row2:last-child{flex-wrap:wrap;margin-top:12px}
  #dProd #add{flex:1 1 100%}
  @media(max-width:760px){#dProd[open]{grid-template-columns:1fr}#dProd .hero-pic{min-height:0;aspect-ratio:4/3}#dProd .db{padding:24px}}`;

  if (typeof ITEMS === 'undefined') return;
  var alat = document.querySelector('#menu .tools');
  if (!alat) return;
  window.animateCards = function () {}; // matikan efek kartu memantul bawaan
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');
  renderMenu();

  var kotak = document.createElement('div'); kotak.className = 'korsel';
  kotak.innerHTML = '<div class="lingkar"></div><div class="raksasa"></div>' +
    '<div class="bawah"><div class="info"></div><div class="aksi"><button type="button" class="panah" data-arah="-1" aria-label="Sebelumnya">‹</button><button type="button" class="panah" data-arah="1" aria-label="Berikutnya">›</button><button type="button" class="btn">Pesan sekarang</button></div></div>';
  alat.parentNode.insertBefore(kotak, alat);

  function cari(s) { return ITEMS.find(function (x) { return x.id === s.id; }); }

  var aktif = 0, n = SLIDE.length;
  var piring = SLIDE.map(function (s, i) {
    var item = cari(s), nama = item ? item.n : s.n;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pp'; b.setAttribute('aria-label', nama);
    var g = new Image(); g.alt = nama;
    g.onerror = function () { g.onerror = null; if (item) { g.className = 'bulat'; g.src = item.img; } };
    g.src = s.foto; b.appendChild(g); b.onclick = function () { tampil(i); };
    kotak.appendChild(b); return b;
  });

  function tampil(i) {
    aktif = (i + n) % n;
    var s = SLIDE[aktif], item = cari(s);
    piring.forEach(function (b, k) { b.dataset.pos = ((k - aktif + n + 2) % n) - 2; });
    var judul = kotak.querySelector('.raksasa');
    judul.textContent = s.judul;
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
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) jam = setInterval(function () { tampil(aktif + 1); }, 4500);
  }
  kotak.addEventListener('mouseenter', henti);
  kotak.addEventListener('mouseleave', jalan);
  jalan();
})();
