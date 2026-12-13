/* Crumella - menu berputar (korsel piring) */
(function () {
  // id = id menu di script.js, foto = PNG transparan. Kalau file PNG belum ada, dipakai foto menu (bulat).
  var SLIDE = [
    { id: 10, judul: 'Croissant',  foto: 'images/croissant-piring.png', hias: '🍫', warna: '#8a4b2a' },
    { id: 8,  judul: 'Choco Melt', foto: 'images/putar-2.png', hias: '🍫', warna: '#7a3b22' },
    { id: 1,  judul: 'Red Velvet', foto: 'images/putar-3.png', hias: '🍓', warna: '#a3242f' },
    { id: 17, judul: 'Blueberry',  foto: 'images/putar-4.png', hias: '🫐', warna: '#4b2f63' },
    { id: 25, judul: 'Frappe',     foto: 'images/putar-5.png', hias: '☕', warna: '#9a6231' }
  ];
  var css = `
  #popWrap{display:none}
  .korsel{position:relative;overflow:hidden;min-height:640px;margin:28px 0;border-radius:36px;background:var(--wine);color:#f9e4cf}
  .korsel .lingkar{position:absolute;left:50%;top:46%;width:440px;max-width:90%;aspect-ratio:1;border-radius:50%;translate:-50% -50%}
  .korsel .raksasa{position:absolute;left:0;right:0;top:36px;text-align:center;white-space:nowrap;font:700 clamp(46px,11vw,150px)/1 Poppins,sans-serif;text-transform:uppercase}
  .korsel .pp{position:absolute;left:50%;top:46%;width:min(400px,68%);aspect-ratio:1;translate:-50% -50%;padding:0;transition:transform .8s cubic-bezier(.6,0,.2,1),opacity .8s,filter .8s}
  .korsel .pp img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 22px 22px rgba(20,0,2,.5))}
  .korsel .pp img.bulat{object-fit:cover;border-radius:50%}
  .korsel [data-pos="0"]{z-index:3}
  .korsel [data-pos="0"] img{animation:kputar 15s linear infinite}
  .korsel [data-pos="1"]{transform:translateX(92%) scale(.52);filter:brightness(.7);z-index:2}
  .korsel [data-pos="-1"]{transform:translateX(-92%) scale(.52);filter:brightness(.7);z-index:2}
  .korsel [data-pos="2"]{transform:translateX(60%) scale(.3);opacity:0;pointer-events:none}
  .korsel [data-pos="-2"]{transform:translateX(-60%) scale(.3);opacity:0;pointer-events:none}
  .korsel .hias{position:absolute;font-size:34px;z-index:4;pointer-events:none;animation:layang 4s ease-in-out infinite}
  .korsel .bawah{position:absolute;left:32px;right:32px;bottom:26px;z-index:5;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
  .korsel .info{max-width:360px;font-size:15px}
  .korsel .info b{display:block;font-size:19px}
  .korsel .aksi{display:flex;gap:10px;align-items:center}
  .korsel .panah{width:46px;height:46px;border-radius:50%;border:1.5px solid #f5d5b8;color:#f9e4cf;font-size:24px}
  .korsel .masuk{animation:kmasuk .7s ease}
  @keyframes kputar{to{rotate:360deg}}
  @keyframes layang{50%{translate:0 -18px;rotate:20deg}}
  @keyframes kmasuk{from{opacity:0;scale:.7}}
  @media(max-width:760px){.korsel{min-height:600px}.korsel .pp,.korsel .lingkar{top:38%}.korsel .bawah{left:20px;right:20px}}`;

  if (typeof ITEMS === 'undefined') return;
  var alat = document.querySelector('#menu .tools');
  if (!alat) return;
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

  var kotak = document.createElement('div'); kotak.className = 'korsel';
  kotak.innerHTML = '<div class="lingkar"></div><div class="raksasa"></div>' +
    [[8, 30], [84, 24], [20, 66], [76, 64]].map(function (p, i) {
      return '<span class="hias" aria-hidden="true" style="left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:-' + i + 's"></span>';
    }).join('') +
    '<div class="bawah"><div class="info"></div><div class="aksi"><button type="button" class="panah" data-arah="-1" aria-label="Sebelumnya">‹</button><button type="button" class="panah" data-arah="1" aria-label="Berikutnya">›</button><button type="button" class="btn light">Pesan sekarang</button></div></div>';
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
    judul.textContent = s.judul; lingkar.style.background = s.warna;
    kotak.querySelector('.info').innerHTML = '<span>0' + (aktif + 1) + ' / 0' + n + '</span><b>' + item.n + ' · ' + fmt(item.p) + '</b>' + item.d;
    kotak.querySelectorAll('.hias').forEach(function (h) { h.textContent = s.hias; });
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
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) jam = setInterval(function () { tampil(aktif + 1); }, 3000);
  }
  kotak.addEventListener('mouseenter', henti);
  kotak.addEventListener('mouseleave', jalan);
  jalan();
})();
