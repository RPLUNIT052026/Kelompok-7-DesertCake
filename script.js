const IMG = {
  cream: 'images/image-02.png',
  word: 'images/image-03.png',
  red: 'images/image-04.png',
  lava: 'images/image-05.png',
  roll: 'images/image-06.png',
  crc: 'images/image-07.png',
  matcha: 'images/image-08.png',
  pist: 'images/image-09.png',
  choux: 'images/image-10.png',
  cheese: 'images/image-11.png',
  lotus: 'images/image-12.png',
  short: 'images/image-13.png',
  cr1: 'images/image-14.png',
  cr2: 'images/image-15.png',
  mac: 'images/image-16.png'
};

const $ = s => document.querySelector(s);
const fmt = n => 'Rp ' + n.toLocaleString('id-ID');
const DELIV = 15000;

const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const vis = i => `<img src="${i.img}" alt="${i.n}" loading="lazy">`;

const ITEMS = [
  {id:1,n:'Red Velvet Berry Slice',c:'Cake',p:28000,r:4.9,v:112,img:IMG.red,d:'Red velvet berlapis krim keju lembut, ditutup stroberi segar dan sejumput remah merah.'},
  {id:2,n:'Strawberry Velvet Roll',c:'Cake',p:26000,r:4.8,v:87,img:IMG.roll,d:'Roll cake red velvet dengan krim vanila dan stroberi, dibingkai rempel krim merah muda.'},
  {id:3,n:'Strawberry Shortcake',c:'Cake',p:27000,r:4.9,v:134,img:IMG.short,d:'Sponge vanila ringan berisi krim dan irisan stroberi, dengan pita krim di atasnya.'},
  {id:4,n:'Strawberry Cream Roll',c:'Cake',p:24000,r:4.7,v:76,img:IMG.cream,d:'Roll cake lembut dengan pusaran krim dan stroberi, ditaburi gula halus.'},
  {id:5,n:'Matcha Oreo Cake',c:'Cake',p:29000,r:4.8,v:91,img:IMG.matcha,d:'Mousse matcha berlapis remah cokelat, dihias krim dan biskuit Oreo.'},
  {id:6,n:'Biscoff Cheesecake',c:'Cheesecake',p:30000,r:4.9,v:143,img:IMG.lotus,d:'Cheesecake creamy dengan saus karamel biskuit dan remah renyah di atasnya.'},
  {id:7,n:'Berry Cheesecake',c:'Cheesecake',p:28000,r:4.8,v:98,img:IMG.cheese,d:'Cheesecake panggang yang lembut dengan saus beri, buah segar, dan gula halus.'},
  {id:8,n:'Cloudy Choco Melt',c:'Cake',p:20000,r:4.8,v:120,img:IMG.lava,d:'Dessert cokelat lembut dengan lelehan cokelat premium yang creamy. Perpaduan manis dan rich-nya cocok untuk menemani waktu santaimu.'},
  {id:9,n:'Strawberry Cloud Croissant',c:'Pastry',p:26000,r:4.7,v:69,img:IMG.crc,d:'Croissant renyah dengan krim stroberi, whipped cream, dan marshmallow mungil.'},
  {id:10,n:'Choco Drizzle Croissant',c:'Pastry',p:24000,r:4.8,v:105,img:IMG.cr1,d:'Croissant berlapis dengan siraman cokelat dan serpihan cokelat di atasnya.'},
  {id:11,n:'Molten Choco Croissant',c:'Pastry',p:25000,r:4.9,v:118,img:IMG.cr2,d:'Croissant garing dengan isian cokelat cair yang meleleh saat dibelah.'},
  {id:12,n:'Choco Cream Puff',c:'Pastry',p:22000,r:4.7,v:64,img:IMG.choux,d:'Kue sus isi krim vanila, dilapisi ganache cokelat yang mengilap.'},
  {id:13,n:'Macaron Garden',c:'Cookies',p:35000,r:4.9,v:58,img:IMG.mac,d:'Macaron warna-warni dengan isian krim, renyah di luar dan lembut di dalam.'},
  {id:14,n:'Dubay Chewy Cookie',c:'Cookies',p:23000,r:4.8,v:52,img:IMG.pist,d:'Kue cokelat berisi pistachio dan cokelat leleh, bertabur pistachio cincang.'},
  {id:15,n:'Blueberry Pie Pocket',c:'Pastry',p:18000,r:4.8,v:61,img:'images/image-17.png',d:'Pie mungil berisi blueberry juicy dengan kulit pastry renyah dan taburan gula halus.'},
  {id:16,n:'Choco Chip Cookies',c:'Cookies',p:16000,r:4.8,v:89,img:'images/image-18.png',d:'Cookies klasik dengan chocolate chips melimpah, renyah di pinggir dan chewy di tengah.'},
  {id:17,n:'Blueberry Cheesecake',c:'Cheesecake',p:32000,r:4.9,v:126,img:'images/image-19.png',d:'Cheesecake creamy dengan topping blueberry segar dan saus beri yang glossy.'},
  {id:18,n:'Chocolate Cheesecake',c:'Cheesecake',p:31000,r:4.8,v:93,img:'images/image-20.png',d:'Cheesecake lembut dengan saus cokelat pekat dan sentuhan mint.'},
  {id:19,n:'Caramel Crunch Cheesecake',c:'Cheesecake',p:33000,r:4.9,v:101,img:'images/image-21.png',d:'Cheesecake klasik dengan saus karamel, whipped cream, dan remah crunchy.'},
  {id:20,n:'Key Lime Cheesecake',c:'Cheesecake',p:30000,r:4.8,v:78,img:'images/image-22.png',d:'Cheesecake lime segar dengan krim lembut, zest lime, dan crumb buttery.'},
  {id:21,n:'Lemon Mint Iced Tea',c:'Minuman',p:18000,r:4.8,v:73,img:'images/image-23.png',d:'Teh dingin lemon dengan mint segar, citrusy dan menyegarkan.'},
  {id:22,n:'Oreo Cream Chocolate',c:'Minuman',p:25000,r:4.9,v:110,img:'images/image-24.png',d:'Minuman cokelat creamy dengan remahan Oreo, whipped cream, dan biskuit di atasnya.'},
  {id:23,n:'Caramel Nut Latte',c:'Minuman',p:26000,r:4.8,v:84,img:'images/image-25.png',d:'Latte dengan foam lembut, karamel, dan taburan kacang renyah.'},
  {id:24,n:'Pistachio Cream Shake',c:'Minuman',p:28000,r:4.9,v:97,img:'images/image-26.png',d:'Pistachio shake creamy dengan whipped cream dan pistachio cincang.'},
  {id:25,n:'Cookie Cream Caramel Frappe',c:'Minuman',p:27000,r:4.9,v:96,img:'images/image-27.png',d:'Minuman kopi dingin dengan saus karamel, krim lembut, dan taburan remah biskuit. Manis, creamy, dan menyegarkan.'},
  {id:26,n:'Caramel Affogato',c:'Minuman',p:29000,r:4.9,v:88,img:'images/image-28.png',d:'Perpaduan espresso dan es krim vanilla dengan swirl karamel yang lembut. Cocok untuk pencinta kopi dan dessert.'}
];

const CATS = ['Semua','Cake','Cheesecake','Pastry','Cookies','Minuman'];
const POP = [8,1,13,17,25];
const NAMA_CAT = {Cake:'Kue',Cookies:'Kue Kering'};

let cat = 'Semua', cart = [], user = null, toastT;

try {
  cart = JSON.parse(localStorage.getItem('crumella-cart') || '[]');
  localStorage.removeItem('crumella-user');
} catch(e) {}

const save = () => {
  try { localStorage.setItem('crumella-cart',JSON.stringify(cart)); } catch(e) {}
};

const toast = m => {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'),2600);
};

const price = l => {
  const i = ITEMS.find(x => x.id == l.id);
  return i.p * l.qty;
};

const sub = () => cart.reduce((s,l) => s + price(l),0);

/* Hero dan langkah */
document.querySelectorAll('[data-img]').forEach(e => e.src = IMG[e.dataset.img]);

/* Piring di hero: menggelinding keluar, piring berikutnya menggelinding masuk */
const PIRING = ['images/croissant-piring.png','images/chocolate-cake-piring.png'];
const piringImg = $('.duo .a'), piringBox = $('.duo');
let piringKe = 0;
PIRING.forEach(src => { new Image().src = src; });
piringImg.alt = '';
piringImg.src = PIRING[0];

async function gantiPiring() {
  if (document.hidden) return;
  const jauh = innerWidth - piringBox.getBoundingClientRect().left + 40;
  const keluar = piringBox.animate(
    [{ translate: '0', rotate: '0deg' }, { translate: `${jauh}px`, rotate: '300deg' }],
    { duration: 700, easing: 'cubic-bezier(.6,-.25,.9,.6)', fill: 'forwards' });
  await keluar.finished;
  piringKe = (piringKe + 1) % PIRING.length;
  piringImg.src = PIRING[piringKe];
  await piringImg.decode().catch(() => {});
  piringBox.animate(
    [{ translate: `${jauh}px`, rotate: '300deg' }, { translate: '0', rotate: '0deg' }],
    { duration: 1100, easing: 'cubic-bezier(.2,.9,.25,1.12)' });
  keluar.cancel();
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(gantiPiring, 4500);

$('.belt div').innerHTML = [
  'Red velvet','Cheesecake','Choco croissant','Strawberry roll',
  'Macaron','Cloudy choco melt','Matcha cake','Cream puff',
  'Caramel frappe','Affogato'
].map(t => `<span>${t}</span><span>✦</span>`).join('').repeat(2);

$('#steps').innerHTML = [
  ['Pilih dessert','Temukan kue, pastry, dan camilan manis yang dibuat segar setiap hari.'],
  ['Atur pesanan','Pilih jumlah, lalu masukkan ke keranjang.'],
  ['Bayar','Isi alamat, pilih pembayaran, lalu konfirmasi.'],
  ['Pantau pesanan','Ikuti pesananmu dari dapur sampai ke depan pintu.']
].map((t,k) => `<div class="step"><b>${k+1}</b><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('');

/* Menu */
const card = i => `<button class="card" data-id="${i.id}" data-c="${i.c}">
  <i class="glare"></i>
  <div class="pic">${vis(i)}</div>
  <h3>${i.n}</h3>
  <span class="m">★ ${i.r} (${i.v} ulasan) · ${NAMA_CAT[i.c] || i.c}</span>
  <span class="pr">${fmt(i.p)}</span>
</button>`;

function renderMenu() {
  const q = $('#q').value.trim().toLowerCase();
  const list = ITEMS.filter(i =>
    (cat == 'Semua' || i.c == cat) && i.n.toLowerCase().includes(q)
  );

  $('#chips').innerHTML = CATS.map(c =>
    `<button class="chip" aria-pressed="${c==cat}" data-cat="${c}">${NAMA_CAT[c] || c}</button>`
  ).join('');

  $('#popWrap').hidden = !!q || cat != 'Semua';
  $('#allT').textContent = q || cat != 'Semua' ? `Hasil (${list.length})` : 'Semua menu';
  $('#pop').innerHTML = POP.map(id => card(ITEMS.find(i => i.id == id))).join('');
  $('#all').innerHTML = list.length
    ? list.map(card).join('')
    : '<p class="empty">Belum ada dessert yang cocok. Coba kata kunci atau kategori lain.</p>';
  animateCards();
}

$('#q').oninput = renderMenu;

$('#chips').onclick = e => {
  const b = e.target.closest('[data-cat]');
  if (b) {
    cat = b.dataset.cat;
    renderMenu();
  }
};

document.addEventListener('click',e => {
  const c = e.target.closest('.card');
  if (c) openProd(+c.dataset.id);

  const a = e.target.closest('[data-auth]');
  if (a) openAuth(a.dataset.auth);

  if (e.target.closest('.x')) e.target.closest('dialog')?.close();
  if (e.target.tagName == 'DIALOG') e.target.close();
});

/* Detail produk */
function openProd(id) {
  const i = ITEMS.find(x => x.id == id);
  let qty = 1;
  const d = $('#dProd');

  const draw = () => {
    d.innerHTML = `<div class="hero-pic${i.img?' ph':''}">${vis(i)}</div>
    <div class="db">
      <div class="row2">
        <div>
          <h3 style="font:700 24px var(--sans)">${i.n}</h3>
          <div style="font-size:22px;margin:2px 0">${fmt(i.p)}</div>
        </div>
        <button class="x" aria-label="Tutup">×</button>
      </div>
      <p style="margin:6px 0"><span style="color:#f0a500">★</span> <b>${i.r}</b> (${i.v} ulasan)</p>
      <p style="margin:10px 0 16px;color:var(--mute)">${i.d}</p>
      <div class="row2">
        <div class="qty">
          <button data-q="-1" aria-label="Kurangi">−</button>
          <span>${qty}</span>
          <button data-q="1" aria-label="Tambah">+</button>
        </div>
        <button class="btn" id="add">Tambah ke keranjang · ${fmt(i.p*qty)}</button>
      </div>
    </div>`;
  };

  d.onclick = e => {
    const q = e.target.closest('[data-q]');

    if (q) {
      qty = Math.max(1,Math.min(20,qty + +q.dataset.q));
      draw();
    } else if (e.target.closest('#add')) {
      const f = cart.find(l => l.id == id);
      f ? f.qty += qty : cart.push({id,qty});
      save();
      upd();
      d.close();
      toast(`${i.n} masuk keranjang`);
    }
  };

  draw();
  d.showModal();
}

/* Keranjang */
function upd() {
  $('#cnt').textContent = cart.reduce((s,l) => s + l.qty,0);
}

function openCart() {
  const d = $('#dCart'), s = sub();

  const foto = ITEMS.find(x => x.id == (cart.length ? cart[cart.length-1].id : 11));
  const gulir = d.querySelector('.gulir')?.scrollTop || 0;

  const daftar = cart.map((l,k) => {
        const i = ITEMS.find(x => x.id == l.id);
        return `<div class="item">
          <div class="t">${vis(i)}</div>
          <div class="n">
            <b>${i.n}</b>
            <small>${fmt(price(l)/l.qty)}</small>
            <div class="qty" style="margin-top:6px">
              <button data-k="${k}" data-q="-1" aria-label="Kurangi">−</button>
              <span>${l.qty}</span>
              <button data-k="${k}" data-q="1" aria-label="Tambah">+</button>
            </div>
          </div>
          <button class="x" data-del="${k}" aria-label="Hapus ${i.n}" style="font-size:16px">🗑</button>
        </div>`;
      }).join('');

  d.innerHTML = `<div class="kiri">${vis(foto)}</div>
  <div class="kanan">
    <div class="dh">
      <h3>Keranjang kamu</h3>
      <button class="x" aria-label="Tutup">×</button>
    </div>` + (cart.length
    ? `<div class="db gulir">${daftar}</div>
    <div class="db kaki">
      <div class="tot">
        <div><span>Subtotal</span><b>${fmt(s)}</b></div>
        <div><span>Ongkos kirim</span><b>${fmt(DELIV)}</b></div>
        <div class="g"><span>Total</span><span>${fmt(s+DELIV)}</span></div>
      </div>
      <button class="btn" id="go" style="width:100%;margin-top:12px">Lanjut ke pembayaran</button>
    </div>`
    : `<div class="db gulir">
      <p class="empty" style="padding:40px 0">Keranjangmu masih kosong.<br>Pilih dessert favoritmu dulu.</p>
      <button class="btn" style="width:100%" onclick="$('#dCart').close();location.hash='menu'">Lihat menu</button>
    </div>`
  ) + `</div>`;

  const g = d.querySelector('.gulir');
  g.scrollTop = gulir;

  if (!d.open) d.showModal();
}

$('#dCart').onclick = e => {
  const q = e.target.closest('[data-q]');
  const del = e.target.closest('[data-del]');

  if (q) {
    const l = cart[+q.dataset.k];
    l.qty += +q.dataset.q;
    if (l.qty < 1) cart.splice(+q.dataset.k,1);
    save();
    upd();
    openCart();
  } else if (del) {
    cart.splice(+del.dataset.del,1);
    save();
    upd();
    openCart();
  } else if (e.target.closest('#go')) {
    $('#dCart').close();
    openOut();
  }
};

$('#cartBtn').onclick = openCart;

/* Checkout */
function openOut() {
  const d = $('#dOut'), s = sub();

  d.innerHTML = `<div class="kiri ringkas">
    <h3>Ringkasan pesanan</h3>
    <div class="gulir">
      ${cart.map(l => {
        const i = ITEMS.find(x => x.id == l.id);
        return `<div class="baris">
          ${vis(i)}
          <span>${l.qty}× ${i.n}</span>
          <b>${fmt(price(l))}</b>
        </div>`;
      }).join('')}
    </div>
    <div class="tot">
      <div><span>Subtotal</span><span>${fmt(s)}</span></div>
      <div><span>Ongkos kirim</span><span>${fmt(DELIV)}</span></div>
      <div class="g"><span>Total</span><span>${fmt(s+DELIV)}</span></div>
    </div>
  </div>
  <div class="kanan">
    <div class="dh">
      <h3>Pembayaran</h3>
      <button class="x" aria-label="Tutup">×</button>
    </div>
    <form class="db gulir" id="fo">
      <label class="f" for="nm">Nama penerima</label>
      <input class="in" id="nm" required autocomplete="name" value="${esc(user||'')}">

      <label class="f" for="ad">Alamat pengiriman</label>
      <input class="in" id="ad" required autocomplete="street-address" placeholder="Jalan, nomor rumah, kota">

      <label class="f" style="margin-bottom:0">Metode pembayaran</label>
      <div class="opts bayar">
        ${['Transfer bank','E-wallet','Bayar di tempat (COD)'].map((m,k) =>
          `<label class="opt" style="position:relative"><input type="radio" name="pay" ${k?'':'checked'}>${m}</label>`
        ).join('')}
      </div>
      <button class="btn" style="width:100%">Konfirmasi pesanan</button>
    </form>
  </div>`;

  d.showModal();

  $('#fo').onsubmit = e => {
    e.preventDefault();

    /* Simpan pesanan agar muncul di dashboard admin (admin.html) */
    try {
      const orders = JSON.parse(localStorage.getItem('crumella-orders') || '[]');
      orders.unshift({
        id: 'CR-' + (100000 + Math.floor(Math.random() * 900000)),
        buyer: $('#nm').value.trim(),
        addr: $('#ad').value.trim(),
        total: s + DELIV,
        items: cart.map(l => ({ n: ITEMS.find(x => x.id == l.id).n, q: l.qty })),
        status: 'Dibayar',
        date: new Date().toISOString()
      });
      localStorage.setItem('crumella-orders', JSON.stringify(orders));
    } catch (err) {}

    const foto = ITEMS.find(x => x.id == cart[0].id);

    cart = [];
    save();
    upd();

    d.innerHTML = `<div class="kiri">${vis(foto)}</div>
    <div class="kanan">
    <div class="dh">
      <span class="cek" aria-hidden="true"><svg viewBox="0 0 24 24"><path pathLength="1" d="M6 12.5l4 4 8-9"/></svg></span>
      <h3>Pesanan diterima</h3>
      <button class="x" aria-label="Tutup">×</button>
    </div>
    <div class="db gulir">
      <p style="color:var(--mute)">Terima kasih! Dapur kami mulai menyiapkan dessert-mu.</p>
      <ul class="track">
        <li>Pesanan dikonfirmasi</li>
        <li class="o">Sedang dipanggang di dapur</li>
        <li class="o">Kurir menuju alamatmu</li>
        <li class="o">Sampai, selamat menikmati</li>
      </ul>
      <button class="btn" style="width:100%" onclick="$('#dOut').close()">Kembali ke menu</button>
    </div>
    </div>`;
  };
}

/* Masuk / daftar
   Akun disimpan di browser ini. Kata sandi tidak disimpan asli, hanya sidik (hash)-nya. */
const bacaAkun = () => {
  try { return JSON.parse(localStorage.getItem('crumella-akun') || '[]'); } catch(e) { return []; }
};

async function sidik(sandi, garam) {
  const data = new TextEncoder().encode(garam + ':' + sandi);
  const hasil = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hasil)].map(b => b.toString(16).padStart(2,'0')).join('');
}

function setUser(akun) {
  user = akun ? akun.nama : null;
  try {
    akun ? localStorage.setItem('crumella-sesi', akun.email)
         : localStorage.removeItem('crumella-sesi');
  } catch(e) {}
  $('#authBtn').textContent = user ? user.split(' ')[0] : 'Masuk';
}

const kolom = (id, label, tipe, auto) =>
  `<label class="f" for="${id}">${label}</label>
   <input class="in" id="${id}" type="${tipe}" autocomplete="${auto}" required ${tipe=='password'?'minlength="6"':''}>`;

function openAuth(mode='in') {
  const d = $('#dAuth'), up = mode == 'up';
  const sisi = `<div class="kiri etalase">
    <div class="kanopi" aria-hidden="true"></div>
    <div class="isi">
      <img src="images/image-01.png" alt="Crumella">
      <h3>${up ? 'Gabung bersama kami' : 'Selamat datang kembali'}</h3>
      <p>${up ? 'Buat akun untuk memesan dessert favoritmu.' : 'Masuk dan lanjutkan momen manismu.'}</p>
    </div>
    <small>Dibuat segar setiap hari di Kota Langsa</small>
  </div>`;
  const kepala = `<div class="dh">
    <h3>${user ? 'Akunmu' : up ? 'Buat akun' : 'Masuk'}</h3>
    <button class="x" aria-label="Tutup">×</button>
  </div>`;

  d.onclick = e => {
    const m = e.target.closest('[data-m]');
    if (m) { e.preventDefault(); openAuth(m.dataset.m); }
  };

  if (user) {
    d.innerHTML = sisi + `<div class="kanan">${kepala}
      <div class="db gulir tengah">
        <h3 style="font:700 24px var(--sans)">Halo, ${esc(user)}</h3>
        <p style="color:var(--mute);margin:6px 0 20px">Kamu sudah masuk.</p>
        <button class="btn ghost" id="out">Keluar</button>
      </div>
    </div>`;
    if (!d.open) d.showModal();
    $('#out').onclick = () => { setUser(null); d.close(); toast('Kamu sudah keluar'); };
    return;
  }

  d.innerHTML = sisi + `<div class="kanan">${kepala}
    <form class="db gulir" id="fa">
      <div class="tabs">
        <button type="button" aria-selected="${!up}" data-m="in">Masuk</button>
        <button type="button" aria-selected="${up}" data-m="up">Daftar</button>
      </div>
      ${up ? kolom('un','Nama','text','name') : ''}
      ${kolom('em','Email','email','email')}
      ${kolom('pw','Kata sandi (minimal 6 karakter)','password',up?'new-password':'current-password')}
      ${up ? kolom('pw2','Ulangi kata sandi','password','new-password') : ''}
      <label class="lihat"><input type="checkbox" id="lihat"> Tampilkan kata sandi</label>
      <p class="salah" id="salah" role="alert"></p>
      <button class="btn" style="width:100%">${up?'Daftar':'Masuk'}</button>
      <p class="pindah">${up?'Sudah punya akun?':'Belum punya akun?'}
        <a href="#" data-m="${up?'in':'up'}">${up?'Masuk':'Daftar'}</a></p>
    </form>
  </div>`;

  if (!d.open) d.showModal();

  $('#lihat').onchange = e =>
    d.querySelectorAll('#pw,#pw2').forEach(i => i.type = e.target.checked ? 'text' : 'password');

  $('#fa').onsubmit = async e => {
    e.preventDefault();
    const gagal = t => { $('#salah').textContent = t; };
    const email = $('#em').value.trim().toLowerCase(), sandi = $('#pw').value;
    const daftar = bacaAkun();
    let akun = daftar.find(a => a.email == email);

    if (up) {
      const nama = $('#un').value.trim();
      if (!nama) return gagal('Nama belum diisi.');
      if (akun) return gagal('Email ini sudah terdaftar. Silakan masuk.');
      if (sandi !== $('#pw2').value) return gagal('Kata sandi tidak sama.');
      const garam = String(crypto.getRandomValues(new Uint32Array(2)));
      akun = { nama, email, garam, sandi: await sidik(sandi, garam) };
      try { localStorage.setItem('crumella-akun', JSON.stringify([...daftar, akun])); }
      catch(x) { return gagal('Browser ini tidak bisa menyimpan akun.'); }
    } else {
      if (!akun) return gagal('Email belum terdaftar. Silakan daftar dulu.');
      if (await sidik(sandi, akun.garam) !== akun.sandi) return gagal('Kata sandi salah.');
    }

    setUser(akun);
    d.close();
    toast(up ? 'Akun berhasil dibuat' : `Halo, ${akun.nama}!`);
  };
}

$('#authBtn').onclick = () => openAuth('in');

try {
  setUser(bacaAkun().find(a => a.email == localStorage.getItem('crumella-sesi')));
} catch(e) {}
/* ===== Animasi kartu menu ===== */
const cardIO = new IntersectionObserver(es => {
  es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    cardIO.unobserve(el);
    el.style.opacity = '';
    el.animate([
      { opacity: 0, transform: 'translateY(50px) scale(.85) rotate(-3deg)' },
      { opacity: 1, transform: 'translateY(-8px) scale(1.03) rotate(1deg)', offset: .65 },
      { opacity: 1, transform: 'none' }
    ], { duration: 800, delay: (+el.dataset.d || 0) * 110, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
  });
}, { threshold: .12 });

function animateCards() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('#pop .card, #all .card').forEach((el, k) => {
    el.dataset.d = k % 4;
    el.style.opacity = 0;
    cardIO.observe(el);
  });
}

/* Kartu miring mengikuti kursor + kilau */
document.addEventListener('pointermove', e => {
  if (e.pointerType != 'mouse') return;
  const c = e.target.closest && e.target.closest('.card');
  if (!c) return;
  const r = c.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  c.style.setProperty('--ry', ((x - .5) * 14).toFixed(1) + 'deg');
  c.style.setProperty('--rx', ((.5 - y) * 14).toFixed(1) + 'deg');
  c.style.setProperty('--mx', (x * 100).toFixed(0) + '%');
  c.style.setProperty('--my', (y * 100).toFixed(0) + '%');
});
document.addEventListener('pointerout', e => {
  const c = e.target.closest && e.target.closest('.card');
  if (c && !c.contains(e.relatedTarget)) {
    c.style.removeProperty('--rx');
    c.style.removeProperty('--ry');
  }
});

/* Langkah cara pesan muncul saat di-scroll */
const io = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: .15 });
document.querySelectorAll('.step').forEach(el => { el.classList.add('rv'); io.observe(el); });

upd();
renderMenu();
/* Menu navbar aktif mengikuti scroll */
const navLinks = [...document.querySelectorAll('.nav a.l')];
function spy() {
  let best = navLinks[0], bt = -Infinity;
  navLinks.forEach(a => {
    const s = document.querySelector(a.getAttribute('href'));
    if (!s) return;
    const t = s.getBoundingClientRect().top;
    if (t <= 140 && t > bt) { bt = t; best = a; }
  });
  navLinks.forEach(a => a.classList.toggle('on', a === best));
}
addEventListener('scroll', spy, { passive: true });
spy();
