window.MV_IMG={"kat-yeni": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/f587d766-742a-4fcd-83fb-568f740bc3d2.jpg", "kat-yeni-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/7e219dd4-96e8-43d2-8309-4228f91ce70b.jpg", "kat-elbise": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/5bf39a84-badd-4ebc-ae78-d6f250725ddc.jpg", "kat-elbise-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/f673c0f9-ade6-462c-a9a9-276be78dd605.jpg", "kat-takim": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/c59d2ff4-285e-47a2-a061-638f690cc7d9.jpg", "kat-takim-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/82e3cca0-0fda-4f28-9c6e-295a1407be27.jpg", "kat-ust": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/197f7043-03ae-47af-b085-f1887e9486b0.jpg", "kat-ust-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/1d8ed171-89e7-4ccb-ac1d-2b9b0ae37c07.jpg", "kat-alt": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/a6b70429-a31c-44af-8b6c-da7a4fefff0a.jpg", "kat-alt-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/c9d12b5a-e686-4e4e-b10b-2d937ff2e4e4.jpg", "kat-dis": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/35a11837-5f9c-4b6b-8cd7-1be0366eece8.jpg", "kat-dis-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/c95b1fb0-2b96-4876-8aac-8ea83840ddab.jpg", "kat-ithal": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/a3a0a0e6-2684-48a3-bcaf-64224339d053.jpg", "kat-ithal-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/b739db61-95fb-4c19-8478-5c09a6256bbd.jpg", "kat-indirim": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/8de4babf-6a7d-4214-a55b-009a9fff5ae3.jpg", "kat-indirim-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/7cb7594c-749f-42f0-b866-f6d75cb4ba14.jpg"};
/* ===== MAVERA YENİ TASARIM — genel tema eki (Script Yönetimi > Tüm Sayfalar) =====
   Demo: ayhandigify.github.io/maverabutik  |  29 Kas 2026
   ÖNİZLEME: window.MV_CANLI false iken yalnızca localStorage 'mvTema'='1' olan tarayıcıda çalışır. */
(function () {
  var CANLI = window.MV_CANLI === true;
  try {
    var q = location.search;
    if (/[?&]mvonizle=1/.test(q)) localStorage.setItem('mvTema', '1');
    if (/[?&]mvonizle=0/.test(q)) localStorage.removeItem('mvTema');
    if (!CANLI && localStorage.getItem('mvTema') !== '1') return;
  } catch (e) { if (!CANLI) return; }

  var IMG = window.MV_IMG || {};
  var BORDO = '#6B1E2C';

  /* ---------- 1) FONT + GENEL CSS ---------- */
  var l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap';
  document.head.appendChild(l);

  var css = ''
    + 'body,body *:not(i):not([class*="icon"]):not(.fa){font-family:Roboto,Arial,sans-serif}'
    + 'body{background:#fff}'
    /* menü */
    + '#wide-nav a,.navUl>li>a,.menuItem>a{white-space:nowrap;text-transform:uppercase;font-size:13px!important;font-weight:500!important;letter-spacing:.06em}'
    /* ürün kartı */
    + '.productItem .productName,.productItem .productName a{font-size:13px!important;font-weight:400!important;color:#151212!important;line-height:1.35}'
    + '.productItem .discountPrice,.productItem .discountPrice span{font-weight:700!important;color:#151212!important}'
    + '.productItem .regularPrice{color:#8a8a8a!important}'
    + '.productItem{position:relative}'
    + '.mvRozet{position:absolute;left:8px;bottom:8px;z-index:3;width:58px;height:58px;border-radius:50%;background:' + BORDO + ';color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:8px;font-weight:700;letter-spacing:.06em;line-height:1.1;text-align:center;pointer-events:none}'
    + '.mvRozet b{font-size:13px;font-weight:900}'
    /* ürün kartı (demo) */
    + '.productItem .productDetail .productMarka,.productItem div.productMarka{display:none!important}.productItem .productDetail{text-align:left!important;padding:12px 2px 4px!important}.productItem .productName,.productItem .productName a{text-align:left!important;font-size:14px!important;min-height:38px;display:block}.productItem .productPrice{display:flex!important;justify-content:flex-start!important;align-items:baseline;gap:8px;text-align:left!important;margin:6px 0 12px!important}.productItem .productPrice .discountPrice span{font-size:16px!important;font-weight:700!important}.productItem .productPrice .regularPrice span{font-size:13px!important}.productItem .productIcon{display:block!important;position:static!important;padding:0!important;margin:0!important;background:none!important;text-align:left!important}.productItem .productIcon>div{background:none!important;border-radius:0!important;box-shadow:none!important;margin:0!important;float:none!important}.productItem .examineIcon,.productItem .productIcon .cargoIcon,.productItem .urunListeAdet{display:none!important}.productItem .productIcon .favori{position:absolute!important;top:10px;right:10px;z-index:5;width:38px!important;height:38px!important;border-radius:50%!important;background:#fff!important;display:flex!important;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.08)!important}.productItem .mycartIcon{display:block!important;width:100%!important}.productItem .btnAddToCart{display:flex!important;align-items:center;justify-content:center;width:100%!important;height:46px!important;border:1.5px solid #6B1E2C!important;background:#fff!important;border-radius:0!important;color:#6B1E2C!important;box-shadow:none!important;padding:0!important}.productItem .btnAddToCart:before,.productItem .btnAddToCart:after,.productItem .btnAddToCart svg,.productItem .btnAddToCart i,.productItem .btnAddToCart img{display:none!important}.productItem .btnAddToCart span,.productItem .btnAddToCart span.urunListeSpanSepeteEkle{background:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important;width:auto!important;height:auto!important;font-size:13px!important;font-weight:700!important;letter-spacing:.12em;text-transform:uppercase;color:inherit!important}.productItem .btnAddToCart span:before,.productItem .btnAddToCart span:after{display:none!important;content:none!important}.productItem .btnAddToCart:hover{background:#6B1E2C!important;color:#fff!important}.productItem .productImage{overflow:hidden}#mainHolder_divDesign .owl-nav>div{position:absolute;top:38%;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.12);font-size:26px;line-height:42px;text-align:center;color:#151212;cursor:pointer;z-index:6}#mainHolder_divDesign .owl-nav .owl-prev{left:-6px}#mainHolder_divDesign .owl-nav .owl-next{right:-6px}'
    + '.productItem .productPrice .discountIcon{position:static!important;display:inline-flex!important;align-items:center;order:-1;background:#151212!important;color:#fff!important;border-radius:0!important;padding:5px 8px!important;margin:0!important;width:auto!important;height:auto!important;top:auto!important;left:auto!important;box-shadow:none!important}.productItem .productPrice .discountIcon span{color:#fff!important;font-size:14px!important;font-weight:700!important;background:none!important;padding:0!important}.productItem .productPrice .discountIconDetail,.productItem .productPrice .discountIcon_s2{display:none!important}.productItem .productPrice .discountIcon{opacity:1!important;visibility:visible!important}.productItem .productPrice{align-items:center!important;min-height:31px}'
    /* kategori bannerı */
    + '.mvKatBanner{margin:0 0 20px}.mvKatBanner img{width:100%;display:block}'
    /* ürün detay kutuları */
    + '.mvBilgi{margin:16px 0;font-family:Roboto,Arial,sans-serif;width:100%;flex:0 0 100%;max-width:100%;clear:both;box-sizing:border-box}'
    + '.mvKutular{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}'
    + '.mvKutular div{border:1px dashed ' + BORDO + ';padding:12px;text-align:center;font-size:11px;letter-spacing:.08em;color:#333}'
    + '.mvKutular b{display:block;font-size:15px;color:' + BORDO + ';letter-spacing:.04em}'
    + '.mvSatir{font-size:12px;color:#444;margin:8px 0}'
    + '.mvIade{border-left:3px solid ' + BORDO + ';background:#faf6f4;padding:12px 14px;font-size:13px;line-height:1.5;color:#222}'
    + '.mvIade b{color:' + BORDO + '}'
    + '.mvAyniGun{display:flex;gap:14px;align-items:center;background:#151212;color:#fff;padding:14px 16px;margin-top:10px}'
    + '.mvAyniGun strong{font-size:22px;font-weight:900;line-height:1;letter-spacing:.02em}'
    + '.mvAyniGun span{font-size:12px;line-height:1.45;opacity:.92}'
    + '.mvWa{display:block;text-align:center;border:1px solid #d9d9d9;padding:11px;font-size:13px;color:#151212!important;margin-top:10px;text-decoration:none!important}'
    + '.mvWa:hover{border-color:#25D366}';
  var st = document.createElement('style');
  st.id = 'mvTemaCss';
  st.textContent = css;
  document.head.appendChild(st);

  var yol = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  var ara = (location.search || '').toLowerCase();
  var ITHAL = /[İIiı]\u0307?thal/;

  /* ---------- 2) İTHAL ROZETİ (ürün kartları) ---------- */
  function rozetle() {
    var kartlar = document.querySelectorAll('.productItem');
    for (var i = 0; i < kartlar.length; i++) {
      var k = kartlar[i];
      var yz = k.querySelector('.discountIcon'), fy = k.querySelector('.productPrice');
      if (yz && fy && yz.parentNode !== fy) fy.insertBefore(yz, fy.firstChild);
      if (k.getAttribute('data-mv')) continue;
      k.setAttribute('data-mv', '1');
      var ad = (k.querySelector('.productName') || k).textContent || '';
      if (ITHAL.test(ad)) {
        var r = document.createElement('span');
        r.className = 'mvRozet';
        r.innerHTML = 'İTHAL<b>3 GÜN</b>İADE';
        var resim = k.querySelector('.productImage') || k;
        if (getComputedStyle(resim).position === 'static') resim.style.position = 'relative';
        resim.appendChild(r);
      }
    }
  }

  /* ---------- 3) KATEGORİ ÜST BANNERI ---------- */
  var KAT = {
    'kat-elbise': ['/elbise', '/viskon-elbiseler'],
    'kat-takim': ['/takim', '/pantolonlu-takim', '/etekli-takim'],
    'kat-ust': ['/ust-giyim', '/gomlek', '/tunik', '/kazak', '/sweat'],
    'kat-alt': ['/alt-giyim', '/jean', '/pantolon', '/etek'],
    'kat-dis': ['/dis-giyim', '/ceket', '/kaban', '/yelek', '/kurk', '/hirka', '/kase', '/mont'],
    'kat-indirim': ['/indirim'],
    'kat-yeni': ['/tum-urunler', '/en-yeniler', '/tek-fiyat']
  };
  function katBanner() {
    var ad = null;
    for (var k in KAT) if (KAT[k].indexOf(yol) > -1) ad = k;
    if (yol === '/arama' && /ithal/.test(ara)) ad = 'kat-ithal';
    if (!ad || !IMG[ad] || document.querySelector('.mvKatBanner')) return;
    var hedef = document.getElementById('ProductListMainContainer');
    if (!hedef) return;
    var d = document.createElement('div');
    d.className = 'mvKatBanner';
    d.innerHTML = '<picture><source media="(max-width:768px)" srcset="' + IMG[ad + '-mobil'] + '"><img src="' + IMG[ad] + '" alt=""></picture>';
    hedef.parentNode.insertBefore(d, hedef);
  }

  /* ---------- 4) ÜRÜN DETAY: kargo + iade + WhatsApp ---------- */
  function urunDetay() {
    var satin = document.getElementById('divSatinAl');
    if (!satin || document.querySelector('.mvBilgi')) return;
    var adEl = document.querySelector('.ProductName h1, h1.ProductName, #ProductDetailMain h1, h1');
    var ad = adEl ? adEl.textContent : document.title;
    var ithal = ITHAL.test(ad);
    var iade = ithal
      ? '<b>İthal grup ürünüdür:</b> teslimattan itibaren <b>3 gün içinde iade veya değişim</b> yapabilirsiniz.'
      : '<b>Bu üründe değişim hakkınız vardır.</b> Değişimlerde gidiş ve dönüş kargo ücreti müşteriye aittir.';
    var d = document.createElement('div');
    d.className = 'mvBilgi';
    d.innerHTML = '<div class="mvKutular"><div><b>AYNI GÜN</b>KARGODA</div><div><b>3.500₺</b>ÜZERİ KARGO ÜCRETSİZ</div></div>'
      + '<div class="mvSatir">🚚 Site siparişleri Yurtiçi Kargo ile · Kapıda ödeme: Aras, Sürat ve PTT Kargo</div>'
      + '<div class="mvIade">' + iade + '</div>'
      + '<div class="mvAyniGun"><strong>AYNI<br>GÜN</strong><span><b>Siparişiniz aynı gün kargoda.</b><br>Özenle paketlenip bekletilmeden yola çıkar.</span></div>'
      + '<a class="mvWa" target="_blank" rel="noopener" href="https://wa.me/905520825378?text=' + encodeURIComponent('Merhaba, ' + ad.trim() + ' hakkında bilgi almak istiyorum.') + '">💬 Beden / kumaş sorunuz mu var? WhatsApp’tan sorun</a>';
    satin.parentNode.insertBefore(d, satin.nextSibling);
  }

  /* ---------- 5) ÖNİZLEME: ana sayfada pasif 'MAVERA YENI' (ID 3) tasarımını göster (sadece yönetici oturumu) ---------- */
  function anasayfaOnizle() {
    if (CANLI || yol !== '/' || window.__mvAna) return;
    var hol = document.getElementById('mainHolder_divDesign');
    if (!hol) return;
    window.__mvAna = 1;
    var f = document.createElement('iframe');
    f.style.display = 'none';
    f.src = '/Admin/SayfaTasarim/SayfaTasarla.aspx?ID=3';
    f.onload = function () {
      setTimeout(function () {
        try {
          f.contentWindow.Admin_SayfaTasarim_SayfaTasarla.Select(3, function (res) {
            if (!res.value || !res.value.IcerikHtml) return;
            hol.innerHTML = res.value.IcerikHtml;
            var li = hol.querySelectorAll('img[data-original]'); for (var j = 0; j < li.length; j++) li[j].src = li[j].getAttribute('data-original');
            var ld = hol.querySelectorAll('img[data-src]'); for (var j2 = 0; j2 < ld.length; j2++) { ld[j2].src = ld[j2].getAttribute('data-src'); ld[j2].classList.remove('owl-lazy'); }
            var c = document.createElement('style');
            c.textContent = '@media(min-width:769px){#mainHolder_divDesign .hide-desktop{display:none!important}}@media(max-width:768px){#mainHolder_divDesign .hide-mobile{display:none!important}}';
            document.head.appendChild(c);
            var $ = window.jQuery;
            if ($ && $.fn.owlCarousel) {
              $('#mainHolder_divDesign .anasayfa_tek_slider').each(function () {
                $(this).find('img.owl-lazy').each(function () { this.src = this.getAttribute('data-src'); });
                $(this).owlCarousel({ items: 1, loop: true, autoplay: true, autoplayTimeout: 5000, nav: true, dots: true });
              });
              $('#mainHolder_divDesign .jCarouselLite ul.ulUrunSlider').each(function () {
                var ul = $(this); ul.addClass('owl-carousel owl-theme');
                ul.find('img[data-original]').each(function () { this.src = this.getAttribute('data-original'); });
                ul.owlCarousel({ margin: 16, nav: true, dots: false, responsive: { 0: { items: 2, margin: 10 }, 769: { items: 3 }, 1100: { items: 4 } } });
              });
            }
            var etk = document.createElement('div');
            etk.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;background:#6B1E2C;color:#fff;font:600 12px Roboto,Arial;padding:8px 12px;border-radius:4px';
            etk.textContent = 'ÖNİZLEME — yeni tasarım (müşteriler görmüyor)';
            document.body.appendChild(etk);
            rozetle(); f.remove();
          });
        } catch (e) {}
      }, 800);
    };
    document.body.appendChild(f);
  }

  function hepsi() { try { anasayfaOnizle(); } catch (e) {} try { rozetle(); } catch (e) {} try { katBanner(); } catch (e) {} try { urunDetay(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hepsi); else hepsi();
  setTimeout(hepsi, 1200);
  setTimeout(hepsi, 3500);
  try { new MutationObserver(function () { rozetle(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
