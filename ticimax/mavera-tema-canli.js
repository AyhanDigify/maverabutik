window.MV_CANLI=true;window.MV_IMG={"kat-yeni": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/f587d766-742a-4fcd-83fb-568f740bc3d2.jpg", "kat-yeni-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/7e219dd4-96e8-43d2-8309-4228f91ce70b.jpg", "kat-elbise": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/5bf39a84-badd-4ebc-ae78-d6f250725ddc.jpg", "kat-elbise-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/f673c0f9-ade6-462c-a9a9-276be78dd605.jpg", "kat-takim": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/c59d2ff4-285e-47a2-a061-638f690cc7d9.jpg", "kat-takim-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/82e3cca0-0fda-4f28-9c6e-295a1407be27.jpg", "kat-ust": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/5590ed28-00db-43a2-b77d-3e3d30347fe0.jpg", "kat-ust-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/2192ffd0-f306-4247-ac42-7c4bdffabfc3.jpg", "kat-alt": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/94c94547-fb6f-48c5-81d9-00b140cbc0a4.jpg", "kat-alt-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/6f8a4980-f1aa-4784-99aa-721d4997ba24.jpg", "kat-dis": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/430bb8d7-6e2d-49e9-b914-cec5007c3786.jpg", "kat-dis-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/500767ee-2654-460d-9609-629369cfb0ca.jpg", "kat-ithal": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/a3a0a0e6-2684-48a3-bcaf-64224339d053.jpg", "kat-ithal-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/b739db61-95fb-4c19-8478-5c09a6256bbd.jpg", "kat-indirim": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/9febfd42-cce0-49cf-814e-5235560f266a.jpg", "kat-indirim-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/312ef6b8-1a5d-491b-9797-e48f8d479296.jpg", "kat-son": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/b670ce3c-b7a3-4f5f-b5dd-c066635ec538.jpg", "kat-son-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/efbc2c53-60f4-4a7b-8d17-8cea7804a71f.jpg", "kat-cok": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/80b49e74-fec1-4606-9db1-e866face4a6d.jpg", "kat-cok-mobil": "https://static.ticimax.cloud/77451/uploads/sayfatasarim/sayfa3/e196773a-0352-414d-acdd-d14bf80c5370.jpg"};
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
  var ERKEN = !!document.getElementById('mvTemaCss');
  var l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;1,400;1,500&family=Roboto:wght@300;400;500;700;900&display=swap';
  if (!ERKEN) document.head.appendChild(l);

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
    + '@media(max-width:768px){.mvRozet{width:44px;height:44px;font-size:6.5px;left:6px;bottom:6px}.mvRozet b{font-size:10px}.productItem .productIconRight{right:6px!important;bottom:6px!important}}'
    + '.mvCok{position:absolute;left:0;top:14px;z-index:4;background:#151212;color:#fff;font-size:10.5px;font-weight:900;letter-spacing:.12em;padding:7px 12px 7px 10px;box-shadow:0 3px 10px rgba(0,0,0,.2);pointer-events:none}.mvCok:after{content:"";position:absolute;right:-8px;top:0;border-style:solid;border-width:15.5px 0 15.5px 8px;border-color:transparent transparent transparent #151212}@media(max-width:768px){.mvCok{font-size:9px;padding:5px 8px;top:8px}.mvCok:after{border-width:12px 0 12px 6px;right:-6px}}'
    /* ürün kartı (demo) */
    + '.productItem .productDetail .productMarka,.productItem div.productMarka{display:none!important}.productItem .productDetail{text-align:left!important;padding:12px 2px 4px!important}.productItem .productName,.productItem .productName a{text-align:left!important;font-size:14px!important;min-height:38px;display:block}.productItem .productPrice{display:flex!important;justify-content:flex-start!important;align-items:baseline;gap:8px;text-align:left!important;margin:6px 0 12px!important}.productItem .productPrice .discountPrice span{font-size:16px!important;font-weight:700!important}.productItem .productPrice .regularPrice span{font-size:13px!important}.productItem .productIcon{display:block!important;position:static!important;padding:0!important;margin:0!important;background:none!important;text-align:left!important}.productItem .productIcon>div{background:none!important;border-radius:0!important;box-shadow:none!important;margin:0!important;float:none!important}.productItem .examineIcon,.productItem .productIcon .cargoIcon,.productItem .urunListeAdet{display:none!important}.productItem .productIcon .favori{position:absolute!important;top:10px;right:10px;z-index:5;width:38px!important;height:38px!important;border-radius:50%!important;background:#fff!important;display:flex!important;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.08)!important}.productItem .mycartIcon{display:block!important;width:100%!important}.productItem .btnAddToCart{display:flex!important;align-items:center;justify-content:center;width:100%!important;height:46px!important;border:0!important;background:#B83D63!important;border-radius:0!important;color:#fff!important;transition:background .2s;box-shadow:none!important;padding:0!important}.productItem .btnAddToCart:before,.productItem .btnAddToCart:after,.productItem .btnAddToCart svg,.productItem .btnAddToCart i,.productItem .btnAddToCart img{display:none!important}.productItem .btnAddToCart span,.productItem .btnAddToCart span.urunListeSpanSepeteEkle{background:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important;width:auto!important;height:auto!important;font-size:13px!important;font-weight:700!important;letter-spacing:.12em;text-transform:uppercase;color:inherit!important}.productItem .btnAddToCart span:before,.productItem .btnAddToCart span:after{display:none!important;content:none!important}.productItem .btnAddToCart:hover{background:#9E2F52!important;color:#fff!important}.productItem .productImage{overflow:hidden}#mainHolder_divDesign .owl-nav>div{position:absolute;top:38%;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.12);font-size:26px;line-height:42px;text-align:center;color:#151212;cursor:pointer;z-index:6}#mainHolder_divDesign .owl-nav .owl-prev{left:-6px}#mainHolder_divDesign .owl-nav .owl-next{right:-6px}'
    + '.productItem .productPrice .discountIcon{position:static!important;display:inline-flex!important;align-items:center;order:-1;background:#151212!important;color:#fff!important;border-radius:0!important;padding:5px 8px!important;margin:0!important;width:auto!important;height:auto!important;top:auto!important;left:auto!important;box-shadow:none!important}.productItem .productPrice .discountIcon span{color:#fff!important;font-size:14px!important;font-weight:700!important;background:none!important;padding:0!important}.productItem .productPrice .discountIconDetail,.productItem .productPrice .discountIcon_s2{display:none!important}.productItem .productPrice .discountIcon{opacity:1!important;visibility:visible!important}.productItem .productPrice{align-items:center!important;min-height:31px}'
    + '.productItem{height:auto!important;min-height:0!important}.productItem .productIcon,.productItem .productEx{display:block!important;position:static!important;opacity:1!important;visibility:visible!important;height:auto!important;max-height:none!important;transform:none!important;width:100%!important;margin:0!important;padding:0!important;background:none!important}'
    + '#customFooterContent>section,#tetFoot_CLEAN,#tetFootLink_CLEAN,#tetFootLine_CLEAN{display:none!important}.mvFoot{background:#151212;color:#d9d4d0;font-family:Roboto,Arial,sans-serif;margin-top:40px}.mvFoot a{color:#d9d4d0!important;text-decoration:none!important}.mvFoot a:hover{color:#fff!important}.mvFootIc{max-width:1280px;margin:0 auto;padding:54px 24px 34px;display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr 1.2fr;gap:32px}.mvFoot h4{color:#fff;font-size:13px;font-weight:700;letter-spacing:.14em;margin:0 0 16px;text-transform:uppercase}.mvFoot .mvFKol a{display:block;font-size:13px;line-height:2.1}.mvFoot .mvMarka img{height:46px;width:auto;filter:brightness(0) invert(1);margin-bottom:14px}.mvFoot .mvMarka p{font-size:13px;line-height:1.6;margin:0 0 16px}.mvFoot .mvSos{display:flex;gap:10px}.mvFoot .mvSos a{width:36px;height:36px;border:1px solid #4a4340;border-radius:50%;display:flex;align-items:center;justify-content:center}.mvFoot .mvSos svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:1.6}.mvFoot .mvIlet p{font-size:13px;line-height:1.9;margin:0}.mvFootAlt{border-top:1px solid #2c2624}.mvFootAltIc{max-width:1280px;margin:0 auto;padding:18px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.mvBanka{display:flex;gap:8px;flex-wrap:wrap}.mvBanka img{height:26px;width:auto;background:#fff;border-radius:3px;padding:2px 6px}.mvCopy{font-size:12px;color:#a59c97}.mvImza{background:#0d0b0b;text-align:center;padding:12px 16px;font-size:12px;letter-spacing:.04em;color:#a59c97}.mvImza a{color:#fff!important;font-weight:700}@media(max-width:900px){.mvFootIc{grid-template-columns:1fr 1fr;gap:26px}.mvFoot .mvMarka{grid-column:1/-1}.mvFootAltIc{justify-content:center;text-align:center}}'
    + '@media(max-width:768px){.productItem .productPrice{flex-wrap:wrap!important;gap:4px 6px!important;min-height:46px!important;align-content:flex-start!important;margin:4px 0 10px!important;overflow:visible!important}.productItem .productPrice .discountIcon{padding:3px 6px!important;flex:0 0 auto!important;max-width:none!important;white-space:nowrap!important}.productItem .productPrice .discountIcon span{font-size:12px!important;white-space:nowrap!important}.productItem .productPrice .discountPrice span{font-size:14px!important}.productItem .productPrice .regularPrice span{font-size:11px!important}.productItem .productPrice .regularPrice{flex-basis:100%!important}.productItem .productDetail,.productItem .productPrice>div{overflow:visible!important}.productItem .productName,.productItem .productName a{font-size:12.5px!important;min-height:34px}.productItem .btnAddToCart{height:40px!important}.productItem .btnAddToCart span{font-size:11px!important;letter-spacing:.08em}}'
    /* kategori bannerı */
    + '.mvKatBanner{margin:0 0 20px}.mvKatBanner img{width:100%;display:block;aspect-ratio:1920/420;height:auto;background:#f3efec}@media(max-width:768px){.mvKatBanner img{aspect-ratio:800/460}}'
    /* ürün detay kutuları */
    + '.mvBilgi{margin:16px 0;font-family:Roboto,Arial,sans-serif;width:100%;flex:0 0 100%;max-width:100%;clear:both;box-sizing:border-box}'
    + '.mvKutular{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}'
    + '.mvKutular div{padding:14px 10px;text-align:center;font-size:11.5px;font-weight:700;letter-spacing:.1em;color:#fff;border-radius:2px;box-shadow:0 4px 14px rgba(0,0,0,.10)}.mvKutular div:first-child{background:#087F80}.mvKutular div:last-child{background:#B83D63}'
    + '.mvKutular b{display:block;font-size:19px;font-weight:900;color:#fff;letter-spacing:.04em;margin-bottom:2px}'
    + '.mvSatir{font-size:12px;color:#444;margin:8px 0}'
    + '.mvIade{border-left:3px solid ' + BORDO + ';background:#faf6f4;padding:12px 14px;font-size:13px;line-height:1.5;color:#222}'
    + '.mvIade b{color:' + BORDO + '}'
    + '.mvAyniGun{display:flex;gap:14px;align-items:center;background:#151212;color:#fff;padding:14px 16px;margin-top:10px}'
    + '.mvAyniGun strong{font-size:22px;font-weight:900;line-height:1;letter-spacing:.02em}'
    + '.mvAyniGun span{font-size:12px;line-height:1.45;opacity:.92}'
    + '.mvWa{display:block;text-align:center;border:1px solid #d9d9d9;padding:11px;font-size:13px;color:#151212!important;margin-top:10px;text-decoration:none!important}'
    + '.mvWa:hover{border-color:#25D366}'
    /* 30 Kas revize: ürün sayfası sepete ekle + takip şeridi + kart kargo etiketi + başlıklar + SSS + öneriler */
    + '.ProductDetail input.Addtobasket,.btnAddBasketOnDetail{background:#B83D63!important;border-color:#B83D63!important;color:#fff!important;transition:background .2s}.ProductDetail input.Addtobasket:hover,.btnAddBasketOnDetail:hover{background:#9E2F52!important}'
    + '.FixedBoxed{background:#B83D63!important;box-shadow:0 -6px 20px rgba(0,0,0,.18)!important;border:0!important}.FixedBoxed .FB-Title{color:#fff!important;font-weight:700!important}.FixedBoxed .FB-Title:after{content:"  ·  🚚 Aynı gün kargo · 3.500₺ üzeri ücretsiz";font-weight:400;font-size:12px;opacity:.9}.FixedBoxed input.Addtobasket{background:#fff!important;color:#B83D63!important;border:0!important;font-weight:900!important;letter-spacing:.08em}.FixedBoxed input.Addtobasket:hover{background:#151212!important;color:#fff!important}.FixedBoxed input[type=text],.FixedBoxed input[type=number],.FixedBoxed .spinner,.FixedBoxed [class*=Adet]{background:#fff!important}.FixedBoxed .FB-Favori a,.FixedBoxed .FB-Favori span,.FixedBoxed .FB-Favori i{color:#fff!important}.FixedBoxed .FB-Favori .box1{background:transparent!important;border:1.5px solid rgba(255,255,255,.85)!important}@media(max-width:768px){.FixedBoxed .FB-Title:after{display:none}}'
    + '.productItem .productIconRight{left:auto!important;right:10px!important;top:auto!important;bottom:10px!important;width:auto!important;z-index:4}.productItem .productIconRight .cargoIcon{width:auto!important;overflow:visible!important;white-space:nowrap!important;background:#087F80!important;color:#fff!important;font-size:11px!important;font-weight:700!important;letter-spacing:.06em;padding:6px 10px!important;text-transform:uppercase;border-radius:2px;box-shadow:0 2px 8px rgba(0,0,0,.15)}.productItem .productIconRight .cargoIcon:before{content:"🚚 "}@media(max-width:768px){.productItem .productIconRight .cargoIcon{font-size:9.5px!important;padding:4px 6px!important}}'
    + '#mainHolder_divDesign .JKatAdi.categoryTitle,.mvBas{text-align:center!important;margin:10px 0 26px!important;float:none!important;width:100%!important}.mvUst,.mvBas>span{display:block;font-family:Roboto,Arial,sans-serif!important;font-size:12px!important;font-weight:700!important;letter-spacing:.32em!important;color:#B83D63!important;margin-bottom:8px}.mvBaslik,.mvBas h2{display:inline-flex!important;align-items:center;gap:18px;font-family:"Playfair Display",Georgia,serif!important;font-style:italic;font-weight:500!important;font-size:38px!important;line-height:1.15!important;color:#151212!important;letter-spacing:0!important;text-transform:none!important;margin:0!important}.mvBaslik:before,.mvBaslik:after,.mvBas h2:before,.mvBas h2:after{content:"";width:46px;height:1px;background:#c9a9a0}@media(max-width:768px){.mvBaslik,.mvBas h2{font-size:27px!important;gap:10px}.mvBaslik:before,.mvBaslik:after,.mvBas h2:before,.mvBas h2:after{width:22px}.mvUst,.mvBas>span{font-size:10.5px!important;letter-spacing:.22em!important}}'
    + '.mvAlt{max-width:1240px;margin:40px auto 10px;padding:0 16px;box-sizing:border-box;clear:both;font-family:Roboto,Arial,sans-serif}.mvAlt .mvBas{margin-bottom:20px!important}'
    + '.mvSss details{border-bottom:1px solid #eee}.mvSss summary{list-style:none;cursor:pointer;padding:17px 34px 17px 0;font-size:15px;font-weight:500;color:#151212;position:relative}.mvSss summary::-webkit-details-marker{display:none}.mvSss summary:after{content:"+";position:absolute;right:4px;top:12px;font-size:24px;font-weight:300;color:#B83D63}.mvSss details[open] summary:after{content:"–"}.mvSss details p{margin:0 0 18px;font-size:14px;line-height:1.65;color:#444}.mvSss{max-width:860px;margin:0 auto}'
    + '.mvOner{display:grid;grid-auto-flow:column;grid-auto-columns:calc(25% - 12px);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px;scrollbar-width:thin}.mvOner a{scroll-snap-align:start;color:#151212!important;text-decoration:none!important;display:block}.mvOner .mvOI{aspect-ratio:3/4;background:#f3efec;overflow:hidden}.mvOner img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}.mvOner a:hover img{transform:scale(1.04)}.mvOner .mvOA{font-size:13.5px;margin:10px 0 4px;line-height:1.35;min-height:36px}.mvOner .mvOF{font-size:15px;font-weight:700}.mvOner .mvOF s{font-weight:400;color:#8a8a8a;font-size:12.5px;margin-left:6px}.mvOner .mvOB{display:block;margin-top:10px;text-align:center;background:#B83D63;color:#fff;font-size:12px;font-weight:700;letter-spacing:.1em;padding:11px 0}.mvOner a:hover .mvOB{background:#9E2F52}@media(max-width:768px){.mvOner{grid-auto-columns:calc(50% - 6px);gap:12px}}';
  css += 'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}@media(max-width:768px){.productItem .productIconRight{left:0!important;right:0!important;bottom:0!important;top:auto!important;width:100%!important;display:block!important}.productItem .productIconRight .cargoIcon{display:block!important;width:100%!important;box-sizing:border-box!important;text-align:center!important;font-size:9px!important;line-height:1.2!important;padding:4px 2px!important;border-radius:0!important;box-shadow:none!important;overflow:hidden!important;text-overflow:ellipsis!important;letter-spacing:.04em!important}.mvRozet{bottom:34px!important;left:5px!important;width:40px!important;height:40px!important}.mvRozet b{font-size:9.5px!important}.mvCok{max-width:calc(100% - 52px);white-space:nowrap;overflow:visible}#mainHolder_divDesign .owl-nav>div{width:32px!important;height:32px!important;font-size:20px!important;line-height:30px!important;opacity:.92}#mainHolder_divDesign .owl-nav .owl-prev{left:2px!important}#mainHolder_divDesign .owl-nav .owl-next{right:2px!important}.productItem .productDetail,.productItem .productPrice,.productItem .productIcon,.productItem .mycartIcon{height:auto!important;position:relative!important}.productItem .mycartIcon{margin-top:6px!important;clear:both}.productItem .productPrice>*{position:static!important;float:none!important}.productItem .productPrice .discountPrice,.productItem .productPrice .discountPrice span{white-space:nowrap!important}.mvpFloatBtn{width:44px!important;height:44px!important}.mvpFloatBtn svg,.mvpFloatBtn img{max-width:24px;max-height:24px}}@media(max-width:600px){#mainHolder_divDesign .ulUrunSlider .owl-nav{top:0!important;bottom:auto!important;left:0!important;right:0!important;height:0!important}#mainHolder_divDesign .ulUrunSlider .owl-nav>div{top:calc(31.5vw - 25px)!important}}@media(max-width:380px){.mvCok{font-size:8px!important;letter-spacing:.06em!important;padding:4px 6px!important}}';
  var st = document.createElement('style');
  st.id = 'mvTemaCss';
  st.textContent = css;
  if (!ERKEN) document.head.appendChild(st);

  var yol = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  var ara = (location.search || '').toLowerCase();
  var ITHAL = /[İIiı]\u0307?thal/;

  /* ---------- 2) İTHAL ROZETİ (ürün kartları) ---------- */
  var COK = ["/kurklu-kusakli-angora-kaban-bej-222", "/kurklu-kusakli-angora-kaban-lacivert-223", "/ithal-kurk-siyah", "/flora-ithal-elbise-lacivert", "/julide-ithal-elbise", "/sude-ithal-elbise", "/orjinal-alpaka-kurk-bordo-91", "/orjinal-alpaka-kurk-ekru-92"];
  function rozetle() {
    var kartlar = document.querySelectorAll('.productItem');
    for (var i = 0; i < kartlar.length; i++) {
      var k = kartlar[i];
      var yz = k.querySelector('.discountIcon'), fy = k.querySelector('.productPrice');
      if (yz && fy && yz.parentNode !== fy) fy.insertBefore(yz, fy.firstChild);
      if (k.getAttribute('data-mv')) continue;
      k.setAttribute('data-mv', '1');
      var ad = (k.querySelector('.productName') || k).textContent || '';
      var lk = k.querySelector('.productName a'), yolU = lk ? (lk.getAttribute('href') || '').toLowerCase().replace(/^https?:\/\/[^/]+/, '') : '';
      if (COK.indexOf(yolU) > -1) {
        var cs = document.createElement('span'); cs.className = 'mvCok'; cs.textContent = '★ ÇOK SATAN';
        var rs = k.querySelector('.productImage') || k;
        if (getComputedStyle(rs).position === 'static') rs.style.position = 'relative';
        rs.appendChild(cs);
      }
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
    'kat-yeni': ['/tum-urunler', '/en-yeniler'],
    'kat-son': ['/tek-fiyat', '/son-kalanlar'],
    'kat-cok': ['/cok-satanlar']
  };
  function katBanner() {
    var ad = null;
    for (var k in KAT) if (KAT[k].indexOf(yol) > -1) ad = k;
    if ((yol === '/arama' && /ithal/.test(ara)) || yol === '/ithal-secki') ad = 'kat-ithal';
    if (!ad || !IMG[ad] || document.querySelector('.mvKatBanner')) return;
    var hedef = document.getElementById('ProductListMainContainer');
    if (!hedef) return;
    var d = document.createElement('div');
    d.className = 'mvKatBanner';
    var kucult = function (u, w) { return u.replace('https://static.ticimax.cloud/', 'https://static.ticimax.cloud/cdn-cgi/image/width=' + w + ',quality=82/'); };
    d.innerHTML = '<picture><source media="(max-width:768px)" srcset="' + kucult(IMG[ad + '-mobil'], 800) + '"><img src="' + kucult(IMG[ad], 1600) + '" alt="" fetchpriority="high" decoding="async"></picture>';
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
      : '<b>Bu üründe değişim hakkınız vardır.</b>';
    var d = document.createElement('div');
    d.className = 'mvBilgi';
    d.innerHTML = '<div class="mvKutular"><div><b>🚚 AYNI GÜN</b>KARGODA</div><div><b>3.500₺</b>ÜZERİ KARGO ÜCRETSİZ</div></div>'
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

  /* ---------- 6) FOOTER (nisantasibutiks düzeni, Mavera kimliği) ---------- */
  function footer() {
    var f = document.getElementById('customFooterContent');
    if (!f || document.querySelector('.mvFoot')) return;
    var logo = document.querySelector('#hb-logo img, .logo img, header img');
    var logoSrc = logo ? (logo.getAttribute('data-original') || logo.getAttribute('src')) : '';
    var B = 'https://static.ticimax.cloud/77451/uploads/footertasarim/11/';
    var banka = ['74e6dec8-d484-4880-85f4-57d4fa24fb63', 'a491f7fa-4bbd-4431-b900-89587edf3fa6', '885b723e-b7f8-4fc7-9f6e-97fb1d24693c', '73179786-4c2d-43ff-96e4-d0a0d11915f7', 'dc18c4ab-4e82-4088-9ea1-a8b77c332458', '3e2e87a7-8d1f-4a9e-b838-907d5f13adec'];
    var d = document.createElement('div');
    d.className = 'mvFoot';
    d.innerHTML = '<div class="mvFootIc">'
      + '<div class="mvMarka">' + (logoSrc ? '<img src="' + logoSrc + '" alt="Mavera Butik">' : '') + '<p>Zamansız şıklık seninle başlar. Günlük ve şık kadın giyimde sezonun seçkileri.</p>'
      + '<div class="mvSos"><a href="https://www.instagram.com/butikmavera.co" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>'
      + '<a href="https://wa.me/905520825378" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg></a></div></div>'
      + '<div class="mvFKol"><h4>Kurumsal</h4><a href="/hakkimizda">Hakkımızda</a><a href="/magazamiz">Mağazamız</a><a href="/bize-ulasin">Bize Ulaşın</a><a href="/kvkk">KVKK</a></div>'
      + '<div class="mvFKol"><h4>Müşteri İlişkileri</h4><a href="/iade-degisim">İptal, İade &amp; Değişim</a><a href="/odeme-teslimat-kargo">Ödeme, Teslimat &amp; Kargo</a><a href="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</a><a href="/gizlilik-politikasi">Gizlilik Politikası</a></div>'
      + '<div class="mvFKol"><h4>Yardım</h4><a href="/kargo-takip">Kargo Takip</a><a href="/musteri-hizmetleri">Müşteri Hizmetleri</a><a href="/uye-ol">Üyelik</a><a href="/sepetim">Sepetim</a></div>'
      + '<div class="mvIlet"><h4>Bize Ulaşın</h4><p>WhatsApp: <a href="https://wa.me/905520825378" target="_blank" rel="noopener">0552 082 53 78</a></p><p>Instagram: <a href="https://www.instagram.com/butikmavera.co" target="_blank" rel="noopener">@butikmavera.co</a></p><p>Aynı gün kargo · Kapıda ödeme</p></div>'
      + '</div>'
      + '<div class="mvFootAlt"><div class="mvFootAltIc"><div class="mvBanka">' + banka.map(function (b) { return '<img loading="lazy" src="' + B + b + '.jpg" alt="">'; }).join('') + '</div>'
      + '<div class="mvCopy">© ' + new Date().getFullYear() + ' maverabutik.com — Tüm Hakları Saklıdır.</div></div></div>'
      + '<div class="mvImza"><a href="https://dijitalpazarlamakomiseri.com" target="_blank" rel="noopener">dijitalpazarlamakomiseri.com</a> tarafından düzenlenmiştir</div>';
    f.appendChild(d);
  }

  /* ---------- 7) ANA SAYFA ÜRÜN KAYDIRICILARI (Ticimax başlatmazsa) ---------- */
  function urunSlider() {
    var $ = window.jQuery;
    if (!$ || !$.fn.owlCarousel) return;
    $('#mainHolder_divDesign .jCarouselLite ul.ulUrunSlider').each(function () {
      var ul = $(this);
      if (ul.hasClass('owl-loaded') || ul.closest('.owl-loaded').length) return;
      ul.find('img[data-original]').each(function () { this.src = this.getAttribute('data-original'); });
      ul.find('img[data-src]').each(function () { this.src = this.getAttribute('data-src'); $(this).removeClass('owl-lazy'); });
      ul.removeClass('sliderOpacity').addClass('owl-carousel owl-theme');
      ul.owlCarousel({ margin: 16, nav: true, dots: false, responsive: { 0: { items: 2, margin: 10 }, 769: { items: 3 }, 1100: { items: 4 } } });
      setTimeout(rozetle, 300);
    });
  }

  /* ---------- 8) DUYURU ÇUBUĞU METNİ (Header html_1 marquee) ---------- */
  function duyuru() {
    var M = ['3.500₺ ve Üzeri Alışverişlerde Ücretsiz Kargo!', 'Aynı Gün Kargo', 'İthal Gruplarda 3 Gün İade & Değişim', 'Kapıda Ödeme İmkânı'];
    var it = document.querySelectorAll('.tm-marquee__item');
    for (var i = 0; i < it.length; i++) { var t = M[i % M.length]; if (it[i].textContent !== t) it[i].textContent = t; }
  }

  /* ---------- 9) ANA SAYFA BÖLÜM BAŞLIKLARI (şık başlık) ---------- */
  var BAS = { 'Yeni Ürünler': ['YENİ SEZON', 'Yeni Ürünler'], 'İndirimdekiler': ['FIRSATLAR', 'İndirimdekiler'] };
  function basliklar() {
    var b = document.querySelectorAll('#mainHolder_divDesign .JKatAdi.categoryTitle');
    for (var i = 0; i < b.length; i++) {
      if (b[i].getAttribute('data-mv')) continue;
      var t = b[i].textContent.replace(/\s+/g, ' ').trim(), u, a;
      if (BAS[t]) { u = BAS[t][0]; a = BAS[t][1]; }
      else if (t.indexOf('·') > -1) { a = t.split('·')[0].trim(); u = t.split('·')[1].trim().toLocaleUpperCase('tr-TR'); }
      else { a = t; u = 'MAVERA'; }
      b[i].setAttribute('data-mv', '1');
      b[i].innerHTML = '<span class="mvUst">' + u + '</span><span class="mvBaslik">' + a + '</span>';
    }
  }

  /* ---------- 10) ÜRÜN SAYFASI ALTI: Bunları da sevebilirsin + Kombinini tamamla + SSS ---------- */
  var KOMBIN = { '/elbise': '/dis-giyim', '/dis-giyim': '/elbise', '/ust-giyim': '/alt-giyim', '/alt-giyim': '/ust-giyim', '/takim': '/dis-giyim' };
  var SSS = [
    ['Siparişim ne zaman kargoya verilir?', 'Siparişleriniz <b>aynı gün</b> özenle paketlenip kargoya teslim edilir.'],
    ['Hangi kargo firması ile gönderiyorsunuz?', 'Site üzerinden ödemeli siparişler <b>Yurtiçi Kargo</b> ile, kapıda ödemeli siparişler <b>Aras, Sürat ve PTT Kargo</b> ile gönderilir.'],
    ['Kargo ücreti ne kadar?', '<b>3.500₺ ve üzeri</b> alışverişlerde kargo ücretsizdir.'],
    ['İade ve değişim yapabilir miyim?', '<b>İthal gruplarda</b> teslimattan itibaren 3 gün içinde iade veya değişim yapabilirsiniz. <b>Diğer ürünlerde</b> değişim hakkınız vardır.'],
    ['Kapıda ödeme var mı?', 'Evet, kapıda ödeme seçeneği ile sipariş verebilirsiniz.'],
    ['Beden seçiminde kararsız kaldım, nasıl yardım alabilirim?', 'Ürün sayfasındaki WhatsApp düğmesinden ya da <a href="https://wa.me/905520825378" target="_blank" rel="noopener">0552 082 53 78</a> numarasından bize yazın; ölçü ve kumaş bilgisi verelim.'],
    ['Siparişimi nasıl takip ederim?', 'Kargoya verilen siparişinizin takip numarası size iletilir; <a href="/kargo-takip">Kargo Takip</a> sayfasından ya da kargo firmasının sitesinden sorgulayabilirsiniz.']
  ];
  function onerKart(it) {
    return '<a href="' + it.u + '"><div class="mvOI"><img loading="lazy" src="' + it.r + '" alt=""></div><div class="mvOA">' + it.a + '</div><div class="mvOF">' + it.f + (it.e ? '<s>' + it.e + '</s>' : '') + '</div><span class="mvOB">İNCELE</span></a>';
  }
  function listeCek(url, cb) {
    var x = new XMLHttpRequest();
    x.open('GET', url, true);
    x.onload = function () {
      try {
        var d = new DOMParser().parseFromString(x.responseText, 'text/html'), o = [];
        d.querySelectorAll('.productItem').forEach(function (k) {
          var a = k.querySelector('.productName a'), im = k.querySelector('.productImage img');
          if (!a || !im) return;
          var r = im.getAttribute('data-original') || im.getAttribute('data-src') || im.getAttribute('src') || '';
          if (/load\.gif/.test(r)) return;
          var f = k.querySelector('.discountPrice span, .discountPrice'), e = k.querySelector('.regularPrice span, .regularPrice');
          var tx = function (z) { return z ? z.textContent.replace(/KDV\s*Dahil/i, '').replace(/\s+/g, ' ').trim() : ''; }, ff = tx(f), ee = tx(e);
          o.push({ u: a.getAttribute('href'), a: a.textContent.trim(), r: r, f: ff, e: ee && ee !== ff ? ee : '' });
        });
        cb(o);
      } catch (er) { cb([]); }
    };
    x.onerror = function () { cb([]); };
    x.send();
  }
  function urunAlti() {
    var ana = document.getElementById('ProductDetailMain');
    if (!ana || document.querySelector('.mvAlt')) return;
    var bc = [].slice.call(document.querySelectorAll('.breadcrumb a, [class*=readcrumb] a')).map(function (a) { return a.pathname.toLowerCase(); }).filter(function (p) { return p && p !== '/'; });
    var urun = location.pathname.toLowerCase();
    bc = bc.filter(function (p, i) { return p !== urun && bc.indexOf(p) === i; });
    var ust = bc[0] || '/tum-urunler', alt = bc[bc.length - 1] || ust;
    var kab = document.createElement('div');
    kab.className = 'mvAlt';
    kab.innerHTML = '<div class="mvBlok mvB1" style="display:none"><div class="mvBas"><span>SENİN İÇİN SEÇTİK</span><h2>Bunları da Sevebilirsin</h2></div><div class="mvOner"></div></div>'
      + '<div class="mvBlok mvB2" style="display:none;margin-top:44px"><div class="mvBas"><span>KOMBİNİNİ TAMAMLA</span><h2>Birlikte Yakışanlar</h2></div><div class="mvOner"></div></div>'
      + '<div class="mvBlok" style="margin-top:50px"><div class="mvBas"><span>MERAK EDİLENLER</span><h2>Sık Sorulan Sorular</h2></div><div class="mvSss">'
      + SSS.map(function (q, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div></div>';
    ana.parentNode.insertBefore(kab, ana.nextSibling);
    var gor = {}; gor[urun] = 1;
    function doldur(sinif, url, adet) {
      listeCek(url, function (o) {
        var s = o.filter(function (it) { var k = it.u.toLowerCase(); if (gor[k]) return false; gor[k] = 1; return true; }).slice(0, adet);
        if (s.length < 2) return;
        var b = kab.querySelector(sinif);
        b.querySelector('.mvOner').innerHTML = s.map(onerKart).join('');
        b.style.display = '';
      });
    }
    doldur('.mvB1', alt, 8);
    var kb = KOMBIN[ust] || (ust === '/elbise' ? '/dis-giyim' : '/en-yeniler');
    setTimeout(function () { doldur('.mvB2', kb, 8); }, 400);
  }

  function hepsi() { try { duyuru(); } catch (e) {} try { footer(); } catch (e) {} try { urunSlider(); } catch (e) {} try { anasayfaOnizle(); } catch (e) {} try { rozetle(); } catch (e) {} try { katBanner(); } catch (e) {} try { urunDetay(); } catch (e) {} try { basliklar(); } catch (e) {} try { urunAlti(); } catch (e) {} }
  try { katBanner(); } catch (e) {}
  try { duyuru(); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hepsi); else hepsi();
  setTimeout(hepsi, 1200);
  setTimeout(hepsi, 3500);
  var mvBekle = 0;
  try { new MutationObserver(function () { if (mvBekle) return; mvBekle = setTimeout(function () { mvBekle = 0; rozetle(); }, 250); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
