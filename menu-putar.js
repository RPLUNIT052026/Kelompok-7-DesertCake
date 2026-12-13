/* Crumella - menu berputar (korsel piring) */
(function () {
  // id = id menu, foto = PNG transparan di folder images
  var SLIDE = [
    { id: 10,  judul: 'Croissant',   foto: 'images/croissant-piring.png', warna: '#c98f62' },
    { id: 11,  judul: 'Choco Melt',  foto: 'images/putar-2.png', warna: '#b87a5c' },
    { id: 101, judul: 'Donut',       foto: 'images/putar-3.png', warna: '#b56b63' },
    { id: 102, judul: 'Peach',       foto: 'images/putar-4.png', warna: '#e39a6b' },
    { id: 103, judul: 'Cupcake',     foto: 'images/putar-5.png', warna: '#c7a35f' }
  ];
  // Menu baru sesuai foto. GANTI nama, harga (p), dan deskripsi sesuai tokomu.
  var BARU = [
    { id: 101, n: 'Chocolate Glazed Donut', c: 'Pastry', p: 18000, r: 4.8, v: 0, img: 'images/putar-3.png', d: 'Donat empuk berlapis glaze cokelat yang mengilap.' },
    { id: 102, n: 'Peach Danish',           c: 'Pastry', p: 26000, r: 4.8, v: 0, img: 'images/putar-4.png', d: 'Pastry renyah berlapis dengan irisan persik di tengahnya.' },
    { id: 103, n: 'Caramel Nut Cupcake',    c: 'Cake',   p: 22000, r: 4.8, v: 0, img: 'images/putar-5.png', d: 'Cupcake lembut dengan krim vanila dan taburan kacang karamel.' }
  ];
  var ORNAMEN = [
    '<svg viewBox="0 0 24 24"><path d="M12 1C20 7 21 17 12 23 3 17 4 7 12 1Z"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12 0Q13.5 10.500 24 12Q13.500 13.500 12 24Q10.500 13.500 0 12Q10.500 10.500 12 0Z"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11"/></svg>'
  ];
  var css = `
  #popWrap{display:none}
  .korsel{position:relative;overflow:hidden;min-height:640px;margin:28px 0;border-radius:36px;background:linear-gradient(160deg,#f8dfc8,#eec7a7);color:var(--wine);box-shadow:inset 0 0 0 1px rgba(255,255,255,.55),0 20px 44px rgba(92,22,27,.12)}
  .korsel .lingkar{position:absolute;left:50%;top:46%;width:440px;max-width:90%;aspect-ratio:1;border-radius:50%;translate:-50% -50%;opacity:.45;box-shadow:0 0 0 22px rgba(255,250,246,.35),0 0 0 23px rgba(255,250,246,.9)}
  .korsel .raksasa{position:absolute;left:0;right:0;top:36px;text-align:center;white-space:nowrap;font:600 clamp(54px,12vw,160px)/1 var(--serif);letter-spacing:-.02em;color:var(--wine)}
  .korsel .pp{position:absolute;left:50%;top:46%;width:min(400px,68%);aspect-ratio:1;translate:-50% -50%;padding:0;transition:transform .8s cubic-bezier(.6,0,.2,1),opacity .8s,filter .8s}
  .korsel .pp img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 24px 24px rgba(92,22,27,.28))}
  .korsel .pp img.bulat{object-fit:cover;border-radius:50%}
  .korsel [data-pos="0"]{z-index:3}
  .korsel [data-pos="0"] img{animation:kputar 15s linear infinite}
  .korsel [data-pos="1"]{transform:translateX(92%) scale(.52);filter:saturate(.8);opacity:.8;z-index:2}
  .korsel [data-pos="-1"]{transform:translateX(-92%) scale(.52);filter:saturate(.8);opacity:.8;z-index:2}
  .korsel [data-pos="2"]{transform:translateX(60%) scale(.3);opacity:0;pointer-events:none}
  .korsel [data-pos="-2"]{transform:translateX(-60%) scale(.3);opacity:0;pointer-events:none}
  .korsel .hias{position:absolute;width:var(--u);z-index:4;pointer-events:none;transition:color .8s;animation:layang 7s ease-in-out infinite}
  .korsel .hias svg{display:block;width:100%;fill:currentColor;filter:drop-shadow(0 6px 6px rgba(92,22,27,.18))}
  .korsel .bawah{position:absolute;left:32px;right:32px;bottom:26px;z-index:5;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
  .korsel .info{max-width:360px;font-size:15px}
  .korsel .info b{display:block;font-size:19px}
  .korsel .aksi{display:flex;gap:10px;align-items:center}
  .korsel .panah{width:46px;height:46px;border-radius:50%;border:1.5px solid var(--wine);color:var(--wine);font-size:24px;transition:background .2s,color .2s}
  .korsel .panah:hover{background:var(--wine);color:#fff3e6}
  .korsel .masuk{animation:kmasuk .7s ease}
  @keyframes kputar{to{rotate:360deg}}
  @keyframes layang{50%{translate:8px -16px;rotate:28deg}}
  @keyframes kmasuk{from{opacity:0;scale:.7}}
  @media(max-width:760px){.korsel{min-height:600px}.korsel .pp,.korsel .lingkar{top:38%}.korsel .bawah{left:20px;right:20px}}
  /* ===== Font sama dengan halaman pertama ===== */
  #menu,#menu button,#menu input,#dProd,#dProd button{font-family:Poppins,system-ui,sans-serif}
  #menu h2,#menu h3,#dProd h3{font-family:Poppins,system-ui,sans-serif!important;font-weight:700!important;letter-spacing:-.01em}
  .korsel .raksasa{font:700 clamp(36px,8.5vw,108px)/1.1 Poppins,system-ui,sans-serif;letter-spacing:-.035em}
  /* ===== Judul section lebih kecil ===== */
  #menu h2{font-size:clamp(24px,3.4vw,38px)!important;line-height:1.2;margin-bottom:6px}
  #menu h2 + p{font-size:15px}
  /* ===== Animasi kalem ===== */
  #menu h2::after{content:none}
  .korsel .hias{display:none}
  .korsel .pp{transition:transform 1.3s cubic-bezier(.77,0,.18,1),opacity 1.1s,filter 1.1s}
  .korsel [data-pos="0"] img{animation:kputar 40s linear infinite}
  .korsel .raksasa.masuk{animation:naik 1.1s cubic-bezier(.16,1,.3,1)}
  .korsel .lingkar{transition:background 1.2s ease}
  .korsel .lingkar.masuk{animation:none}
  #menu .grid .card{animation:none}
  #menu .card:hover .pic img{animation:none;transform:scale(1.05)}
  #menu .card .pic img{transition:transform .7s cubic-bezier(.16,1,.3,1)}
  @keyframes naik{from{opacity:0;transform:translateY(28px)}}
  @media(min-width:761px){.korsel{min-height:700px}.korsel .pp{top:55%;width:380px}.korsel .lingkar{top:55%;width:420px}}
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
  #menu .korsel .lingkar{
    opacity:1;
    background:
      radial-gradient(circle at 50% 36%,rgba(255,255,255,.2),rgba(255,255,255,0) 60%),
      radial-gradient(circle,var(--w,#b87a5c) 0%,rgba(0,0,0,0) 72%)!important;
    border:1px solid rgba(245,213,184,.28);
    box-shadow:
      0 0 0 18px rgba(245,213,184,.07),
      0 0 0 19px rgba(245,213,184,.22),
      0 0 0 46px rgba(245,213,184,.04),
      0 0 0 47px rgba(245,213,184,.14),
      inset 0 -30px 60px rgba(0,0,0,.28),
      inset 0 20px 40px rgba(255,255,255,.08)}
  #menu .korsel .pp img{filter:drop-shadow(0 30px 28px rgba(0,0,0,.45)) drop-shadow(0 4px 6px rgba(0,0,0,.25))}
  #menu .korsel [data-pos="1"],#menu .korsel [data-pos="-1"]{filter:saturate(.85) brightness(.9)}
  @media(min-width:761px){
    #menu .korsel::after{content:"";position:absolute;left:50%;top:calc(55% + 175px);width:300px;height:36px;translate:-50% 0;background:radial-gradient(ellipse,rgba(0,0,0,.38),rgba(0,0,0,0) 70%);filter:blur(6px);z-index:1;pointer-events:none}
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
  BARU.forEach(function (x) { ITEMS.push(x); });
  window.animateCards = function () {}; // matikan efek kartu memantul
  renderMenu();
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

  var kotak = document.createElement('div'); kotak.className = 'korsel';
  kotak.innerHTML = '<div class="lingkar"></div><div class="raksasa"></div>' +
    [[9,34,34,0],[86,27,22,1],[17,62,12,2],[80,61,38,0],[27,28,18,1],[71,40,10,2],[91,52,16,0]].map(function (p, i) {
      return '<span class="hias" aria-hidden="true" style="left:' + p[0] + '%;top:' + p[1] + '%;--u:' + p[2] + 'px;rotate:' + i * 47 + 'deg;animation-delay:-' + i * 1.3 + 's">' + ORNAMEN[p[3]] + '</span>';
    }).join('') +
    '<div class="bawah"><div class="info"></div><div class="aksi"><button type="button" class="panah" data-arah="-1" aria-label="Sebelumnya">‹</button><button type="button" class="panah" data-arah="1" aria-label="Berikutnya">›</button><button type="button" class="btn">Pesan sekarang</button></div></div>';
  alat.parentNode.insertBefore(kotak, alat);

  var aktif = 0, n = SLIDE.length;
  var piring = SLIDE.map(function (s, i) {
    var item = ITEMS.find(function (x) { return x.id === s.id; });
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pp'; b.setAttribute('aria-label', item.n);
    var g = new Image(); g.alt = item.n;
    g.onerror = function () { g.onerror = null; g.className = 'bulat'; g.src = item.img; };
    g.src = s.foto; b.appendChild(g); b.onclick = function () { tampil(i); };
    kotak.appendChild(b); return b;
  });

  function segar(el) { el.classList.remove('masuk'); void el.offsetWidth; el.classList.add('masuk'); }

  function tampil(i) {
    aktif = (i + n) % n;
    var s = SLIDE[aktif], item = ITEMS.find(function (x) { return x.id === s.id; });
    piring.forEach(function (b, k) { b.dataset.pos = ((k - aktif + n + 2) % n) - 2; });
    var judul = kotak.querySelector('.raksasa'), lingkar = kotak.querySelector('.lingkar');
    judul.textContent = s.judul; lingkar.style.setProperty('--w', s.warna);
    kotak.querySelector('.info').innerHTML = '<span>0' + (aktif + 1) + ' / 0' + n + '</span><b>' + item.n + ' · ' + fmt(item.p) + '</b>' + item.d;
    kotak.querySelectorAll('.hias').forEach(function (h) { h.style.color = s.warna; });
    segar(judul); segar(lingkar);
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
