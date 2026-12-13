/* Crumella - tampilan menu berputar. Data diambil dari kartu menu yang sudah ada. */
(function () {
  var css = `
  #popWrap{display:none}
  .putar{display:grid;grid-template-columns:1fr auto;gap:28px;align-items:center;max-width:860px;margin:24px auto;padding:28px 36px;border-radius:28px;background:var(--wine);color:#f9e4cf;overflow:hidden}
  .putar h3{font:600 clamp(24px,3vw,32px)/1.15 var(--serif)}
  .putar .harga{font-weight:700;margin:4px 0}
  .putar .ket{color:#e9c9b4;font-size:15px;min-height:3.4em}
  .putar .kecil{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}
  .putar .kecil button{width:46px;height:46px;padding:0;border-radius:50%;overflow:hidden;border:2px solid transparent;transition:transform .2s}
  .putar .kecil button:hover{transform:translateY(-3px)}
  .putar .kecil button[aria-pressed=true]{border-color:#f5d5b8;transform:scale(1.1)}
  .putar .btn{padding:10px 22px;font-size:15px}
  .putar img{width:100%;height:100%;object-fit:cover;display:block}
  .putar .piring{width:250px;aspect-ratio:1;border-radius:50%;overflow:hidden;border:8px solid #fff3e6;box-shadow:0 18px 36px rgba(20,0,2,.45)}
  .putar .piring img{border-radius:50%;animation:putar-foto 15s linear infinite}
  .putar .piring.masuk{animation:masuk .5s cubic-bezier(.2,.7,.2,1)}
  .putar .teks.masuk{animation:muncul .6s ease}
  @keyframes putar-foto{to{transform:rotate(360deg)}}
  @keyframes masuk{from{opacity:0;transform:scale(.8)}}
  @keyframes muncul{from{opacity:0;transform:translateY(14px)}}
  @media(max-width:760px){.putar{grid-template-columns:1fr;padding:24px;text-align:center}.putar .piring{order:-1;justify-self:center;width:200px}.putar .kecil{justify-content:center}}`;

  function ambil(kartu, sel) { var el = kartu.querySelector(sel); return el ? el.textContent.trim() : ''; }

  function deskripsi(k) {
    var item = typeof ITEMS !== 'undefined' && ITEMS.find(function (x) { return x.n === ambil(k, 'h3'); });
    return item ? item.d : ambil(k, '.m');
  }

  function buat() {
    var menu = document.getElementById('menu');
    if (!menu || menu.querySelector('.putar')) return true;
    var data = Array.from(menu.querySelectorAll('.card')).filter(function (k) { return k.querySelector('.pic img'); })
      .filter(function (k, i, semua) { return semua.findIndex(function (x) { return ambil(x, 'h3') === ambil(k, 'h3'); }) === i; })
      .slice(0, 5).map(function (k) {
        return { foto: k.querySelector('.pic img').src, nama: ambil(k, 'h3'), ket: deskripsi(k), harga: ambil(k, '.pr') };
      });
    var alat = menu.querySelector('.tools');
    if (!data.length || !alat) return false;

    var gaya = document.createElement('style'); gaya.textContent = css; document.head.appendChild(gaya);
    var kotak = document.createElement('div'); kotak.className = 'putar';
    kotak.innerHTML = '<div><div class="teks"><h3></h3><p class="harga"></p><p class="ket"></p></div><div class="kecil"></div><button type="button" class="btn light">Pesan sekarang</button></div><div class="piring"><img alt=""></div>';
    alat.parentNode.insertBefore(kotak, alat);

    var teks = kotak.querySelector('.teks'), piring = kotak.querySelector('.piring'), aktif = 0;
    var tombol = data.map(function (d, i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', d.nama);
      var g = new Image(); g.src = d.foto; g.alt = ''; b.appendChild(g);
      b.onclick = function () { tampil(i); };
      kotak.querySelector('.kecil').appendChild(b); return b;
    });

    function tampil(i) {
      var d = data[i]; aktif = i;
      teks.querySelector('h3').textContent = d.nama;
      teks.querySelector('.harga').textContent = d.harga;
      teks.querySelector('.ket').textContent = d.ket;
      piring.firstChild.src = d.foto; piring.firstChild.alt = d.nama;
      tombol.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); });
      [teks, piring].forEach(function (el) { el.classList.remove('masuk'); void el.offsetWidth; el.classList.add('masuk'); });
    }

    kotak.querySelector('.btn').onclick = function () {
      var kartu = Array.from(menu.querySelectorAll('.card')).find(function (k) { return ambil(k, 'h3') === data[aktif].nama; });
      if (kartu) kartu.click();
    };
    tampil(0);

    // Foto berganti tiap 3 detik; berhenti saat kursor di atas kotak
    var JEDA = 3000, jam;
    function henti() { clearInterval(jam); }
    function jalan() {
      henti();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      jam = setInterval(function () { tampil((aktif + 1) % data.length); }, JEDA);
    }
    kotak.addEventListener('mouseenter', henti);
    kotak.addEventListener('mouseleave', jalan);
    jalan();
    return true;
  }

  function mulai() {
    if (buat()) return;
    var pantau = new MutationObserver(function () { if (buat()) pantau.disconnect(); });
    pantau.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai); else mulai();
})();
