/* Mavera Butik — demo (tugceadayildiz.com düzeninin Mavera kimliğine uyarlanmış hali) */
(function(){
const U = window.URUNLER || [];
const $ = (s,r=document)=>r.querySelector(s);
const WA = '905520825378';
const KARGO_LIMIT = 3500;

/* ---------- KATEGORİ AĞACI (maverabutik.com menüsüyle birebir) ---------- */
const KAT = [
  {s:'tum-urunler', t:'Tüm Ürünler'},
  {s:'en-yeniler', t:'En Yeniler'},
  {s:'ust-giyim', t:'Üst Giyim', alt:[['gomlek','Gömlek'],['tunik','Tunik'],['kazak','Kazak'],['sweat','Sweat'],['iclik','İçlik']]},
  {s:'alt-giyim', t:'Alt Giyim', alt:[['jean','Jean'],['pantolon','Pantolon'],['etek','Etek'],['iclik','İçlik']]},
  {s:'dis-giyim', t:'Dış Giyim', alt:[['ceket','Ceket'],['kaban','Kaban'],['yelek','Yelek'],['kurk','Kürk'],['hirka','Hırka'],['kase','Kaşe'],['mont','Mont']]},
  {s:'takim', t:'Takım', alt:[['pantolonlu-takim','Pantolonlu Takım'],['etekli-takim','Etekli Takım']]},
  {s:'elbise', t:'Elbise', alt:[['viskon-elbiseler','Viskon Elbiseler'],['iclik','İçlik']]},
  {s:'ithal', t:'İthal Seçki', rozet:true},
  {s:'indirim', t:'İndirim', kirmizi:true},
  {s:'tek-fiyat', t:'Tek Fiyat'},
];
const katBul = s => KAT.find(k=>k.s===s);
function katUrun(s){
  if(s==='tum-urunler') return U;
  if(s==='en-yeniler') return U.slice(0,16);
  if(s==='indirim') return U.filter(u=>u.o && u.o>u.p);
  if(s==='ithal') return U.filter(u=>u.ithal);
  if(s==='tek-fiyat') return U.filter(u=>u.p===499);
  return U.filter(u=>u.cat===s);
}

/* ---------- YARDIMCILAR ---------- */
const tl = n => '₺'+n.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});
const yuzde = u => (u.o && u.o>u.p) ? Math.round((1-u.p/u.o)*100) : 0;
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls = {get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}, set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ok = y => `<svg viewBox="0 0 24 24"><path d="${y==='sol'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.z);toast.z=setTimeout(()=>t.classList.remove('on'),2200)}

/* ---------- ÜRÜN KARTI ---------- */
function kart(u){
  const y = yuzde(u), fav = ls.get('fav',[]).includes(u.id);
  return `<div class="kart">
    <a class="kart-gorsel" href="#/u/${u.id}">
      <img loading="lazy" src="${u.img}" alt="${esc(u.n)}">
      ${u.ithal ? `<span class="rozet-yuvarlak">İTHAL<b>3 GÜN</b>İADE</span>` : (y>=40 ? `<span class="rozet-yuvarlak">FIRSAT<b>%${y}</b>İNDİRİM</span>`:'')}
    </a>
    <button class="fav ${fav?'on':''}" data-fav="${u.id}" aria-label="Favori"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.6 5 7 5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.4 0 5.4 3.3 4 6.4-2 4.2-9 8.6-9 8.6z"/></svg></button>
    <a class="kart-ad" href="#/u/${u.id}">${esc(u.n)}</a>
    <div class="fiyat">${y?`<span class="yuzde">%${y}</span>`:''}<div class="fiyat-k">${y?`<span class="eski">${tl(u.o)}</span>`:''}<span class="yeni">${tl(u.p)}</span></div></div>
    <button class="btn-cizgi" data-ekle="${u.id}">SEPETE EKLE</button>
  </div>`;
}
function slider(liste, cls=''){
  const id='s'+Math.random().toString(36).slice(2,7);
  return `<div class="slider"><button class="s-ok sol" data-kay="${id}" data-y="-1">${ok('sol')}</button>
    <div class="slider-iz ${cls}" id="${id}">${liste}</div>
    <button class="s-ok sag" data-kay="${id}" data-y="1">${ok('sag')}</button></div>`;
}
const blokBas = (ust,baslik,link,alt='') => `<div class="bas"><div>${ust?`<span class="ust-etiket">${ust}</span>`:''}<h2>${baslik}</h2>${alt?`<p class="alt-yazi">${alt}</p>`:''}</div>${link?`<a class="tumu" href="${link}">Tümünü Gör</a>`:''}</div>`;
const SERIT = (()=>{const m=['ZAMANSIZ ŞIKLIK','AYNI GÜN KARGO','3.500₺ ÜZERİ ÜCRETSİZ KARGO','İTHAL GRUPLARDA 3 GÜN İADE','KAPIDA ÖDEME','GÜNLÜK & ŞIK KADIN GİYİM'];const s=m.map(x=>`<span>${x}</span><em>✦</em>`).join('');return `<div class="serit"><div>${s}${s}${s}${s}</div></div>`})();

/* ---------- SAYFA: ANASAYFA ---------- */
function anasayfa(){
  const yeni = U.slice(0,12);
  const ithal = U.filter(u=>u.ithal);
  const indirim = U.filter(u=>yuzde(u)>0);
  const yorumGorsel = ['takim','dis-giyim','ust-giyim','elbise'].map(c=>U.find(u=>u.cat===c && u.imgs.length>1)).filter(Boolean);
  const yorumKart = (i)=> i%2 ? `<div class="ykart siyah yer-tutucu"><span class="tirnak">“</span><p>Müşteri mesajı buraya gelecek — Instagram / WhatsApp yorumlarınızdan seçilecek.</p><div class="imza">A. B.<small>Instagram yorumu</small></div></div>`
    : `<div class="ykart yer-tutucu"><div class="yg"><img loading="lazy" src="${(yorumGorsel[(i/2)%yorumGorsel.length]||U[0]).imgs.slice(-1)[0]}" alt=""></div><div class="yt"><span>Müşterinin ürünle fotoğrafı + kısa yorumu (demo yer tutucu).</span><small>♥ WhatsApp mesajı</small></div></div>`;
  $('#app').innerHTML = `
  <section class="hero" id="hero">
    <div class="hero-iz"><a href="#/k/tum-urunler"><picture><source media="(max-width:680px)" srcset="img/b3/hero-kargo-mobil.jpg?v=6"><img src="img/b3/hero-kargo.jpg?v=6" alt="3.500₺ ve üzeri ücretsiz kargo"></picture></a><a href="#/k/indirim"><picture><source media="(max-width:680px)" srcset="img/b3/hero-indirim-mobil.jpg?v=8"><img src="img/b3/hero-indirim.jpg?v=8" alt="Seçili ürünlerde %70e varan indirim"></picture></a><a href="#/u/sude-ithal-elbise"><picture><source media="(max-width:680px)" srcset="img/b3/hero-ithal-mobil.jpg?v=6"><img src="img/b3/hero-ithal.jpg?v=6" alt="İthal seçki — 3 gün içinde iade ve değişim"></picture></a><a href="#/k/dis-giyim"><picture><source media="(max-width:680px)" srcset="img/b3/hero-kurk-mobil.jpg?v=6"><img src="img/b3/hero-kurk.jpg?v=6" alt="Kürk sezonu"></picture></a></div>
    <button class="hero-ok sol" data-hero="-1">${ok('sol')}</button><button class="hero-ok sag" data-hero="1">${ok('sag')}</button>
    <div class="hero-nok"><i class="on"></i><i></i><i></i><i></i></div>
  </section>
  ${SERIT}
  <section class="blok"><div class="kap">${blokBas('YENİ SEZON','Yeni Ürünler','#/k/en-yeniler')}${slider(yeni.map(kart).join(''))}</div></section>
  <section class="kap"><a class="ara-banner" href="#/k/dis-giyim"><picture><source media="(max-width:680px)" srcset="img/b3/ara-dis-giyim-mobil.jpg?v=6"><img loading="lazy" src="img/b3/ara-dis-giyim.jpg?v=6" alt="Dış giyim seçkisi — 799₺den başlayan fiyatlar"></picture></a></section>
  <section class="blok" style="padding-top:20px"><div class="kap">${blokBas('KOLEKSİYONLAR','Kategoriye Göre Keşfet')}
    <div class="koleksiyon"><a class="kol" href="#/k/en-yeniler"><img loading="lazy" src="img/b3/kapak-yeni.jpg?v=7" alt="Yeni Sezon"></a><a class="kol" href="#/k/elbise"><img loading="lazy" src="img/b3/kapak-elbise.jpg?v=7" alt="Elbise"></a><a class="kol" href="#/k/takim"><img loading="lazy" src="img/b3/kapak-takim.jpg?v=7" alt="Takım"></a><a class="kol" href="#/k/dis-giyim"><img loading="lazy" src="img/b3/kapak-dis.jpg?v=7" alt="Dış Giyim"></a><a class="kol" href="#/k/ust-giyim"><img loading="lazy" src="img/b3/kapak-ust.jpg?v=7" alt="Üst Giyim"></a><a class="kol" href="#/k/ithal"><img loading="lazy" src="img/b3/kapak-ithal.jpg?v=7" alt="İthal"></a></div>
    <div class="ikili"><a href="#/k/ithal"><img loading="lazy" src="img/b3/ikili-elbise.jpg?v=6" alt="İthal elbise seçkisi"></a><a href="#/k/takim"><img loading="lazy" src="img/b3/ikili-triko.jpg?v=6" alt="Triko takımlar"></a></div>
    <a class="genis-banner" href="#/k/tum-urunler"><picture><source media="(max-width:680px)" srcset="img/b3/mavera-farki-mobil.jpg?v=6"><img loading="lazy" src="img/b3/mavera-farki.jpg?v=6" alt="Neden Mavera — aynı gün kargo, 3.500₺ üzeri ücretsiz kargo, ithal ürünlerde 3 gün iade, kapıda ödeme"></picture></a>
  </div></section>
  <section class="blok"><div class="kap">${blokBas('İTHAL GRUP · 3 GÜN İÇİNDE İADE & DEĞİŞİM','İthal Seçki','#/k/ithal')}${slider(ithal.map(kart).join(''))}</div></section>
  <section class="blok"><div class="kap">${blokBas('SİZDEN GELENLER ♥','Mavera’yla, sizden.','', 'Instagram ve WhatsApp’tan gelen mesajlarınız, isimler gizlenerek. Kaydırarak hepsini görün →')}
    <div class="demo-not">Demo notu: Bu bölüm Tuğçe’deki “Kolunuzdan, bize.” alanının karşılığıdır. Gerçek müşteri mesajları/fotoğrafları gelince doldurulacak — şu an yer tutucu.</div><br>
    ${slider([0,1,2,3,4,5,6,7].map(yorumKart).join(''),'yorumlar')}</div></section>
  <section class="blok"><div class="kap">${blokBas('@BUTIKMAVERA.CO','Instagram’da Mavera','https://www.instagram.com/butikmavera.co')}
    <div class="ig-izgara">${['leopar_1','kurk_krem_2','tasli_bordo_4','sude_2','kurk_bordo_2','triko_mor','pelus_lac','kurk_siyahbej_3','hirka_haki_2','fermuar_bordo','tasli_bordo_3','leopar_tam_2'].map(a=>`<a href="https://www.instagram.com/butikmavera.co" target="_blank" rel="noopener"><img loading="lazy" src="img/ig/${a}.jpg" alt="Mavera Butik Instagram"></a>`).join('')}</div></div></section>
  <section class="blok"><div class="kap">${blokBas('FIRSATLAR','İndirimdekiler','#/k/indirim')}${slider(indirim.map(kart).join(''))}</div></section>`;
  heroBaslat();
}
function heroBaslat(){
  const h=$('#hero'); if(!h) return; let i=0; const iz=$('.hero-iz',h), n=[...h.querySelectorAll('.hero-nok i')], N=n.length;
  const git=k=>{i=(k+N)%N;iz.style.transform=`translateX(-${i*100}%)`;n.forEach((e,j)=>e.classList.toggle('on',j===i))};
  h.onclick=e=>{const b=e.target.closest('[data-hero]');if(b){git(i+ +b.dataset.hero);clearInterval(heroBaslat.t)}const d=e.target.closest('.hero-nok i');if(d)git(n.indexOf(d))};
  clearInterval(heroBaslat.t); heroBaslat.t=setInterval(()=>{if(document.body.contains(h))git(i+1);else clearInterval(heroBaslat.t)},5000);
}

const KATB={'tum-urunler':'kat-yeni','en-yeniler':'kat-yeni','tek-fiyat':'kat-yeni',elbise:'kat-elbise',takim:'kat-takim','ust-giyim':'kat-ust','alt-giyim':'kat-alt','dis-giyim':'kat-dis',ithal:'kat-ithal',indirim:'kat-indirim'};
/* ---------- SAYFA: KATEGORİ ---------- */
function kategori(s, alt){
  const k = katBul(s); if(!k){ return anasayfa(); }
  let liste = katUrun(s);
  const altlar = (k.alt||[]).filter(([a])=>liste.some(u=>u.sub===a));
  if(alt) liste = liste.filter(u=>u.sub===alt);
  const altAd = alt && (k.alt||[]).find(a=>a[0]===alt);
  const sirala = ls.get('sira','onerilen');
  const sirali = [...liste];
  if(sirala==='artan') sirali.sort((a,b)=>a.p-b.p);
  if(sirala==='azalan') sirali.sort((a,b)=>b.p-a.p);
  if(sirala==='indirim') sirali.sort((a,b)=>yuzde(b)-yuzde(a));
  $('#app').innerHTML = `${SERIT}<div class="kap">
    <div class="kirinti"><a href="#/">Anasayfa</a> &nbsp;›&nbsp; <a href="#/k/${k.s}">${k.t}</a>${altAd?` &nbsp;›&nbsp; ${altAd[1]}`:''}</div>
    ${KATB[s]?`<div class="kat-banner"><picture><source media="(max-width:680px)" srcset="img/b3/${KATB[s]}-mobil.jpg?v=6"><img src="img/b3/${KATB[s]}.jpg?v=6" alt="${k.t}"></picture></div>`:''}
    <div class="kat-bas"><h1>${altAd?altAd[1]:k.t}</h1><span>${liste.length} ürün</span></div>
    ${s==='ithal'?`<div class="iade-kutu" style="margin:0 0 18px"><b>İthal gruplarımızda iade vardır:</b> teslimattan itibaren 3 gün içinde iade veya değişim yapabilirsiniz.</div>`:''}
    ${altlar.length?`<div class="cipler"><a class="cip ${!alt?'on':''}" href="#/k/${k.s}">Tümü</a>${altlar.map(([a,t])=>`<a class="cip ${alt===a?'on':''}" href="#/k/${k.s}/${a}">${t}</a>`).join('')}</div>`:''}
    <div class="arac-cubugu"><span>${liste.length} ürün listeleniyor</span>
      <label>Sırala: <select id="sirala"><option value="onerilen">Önerilen</option><option value="artan">Fiyat: Artan</option><option value="azalan">Fiyat: Azalan</option><option value="indirim">İndirim Oranı</option></select></label></div>
    ${sirali.length?`<div class="izgara">${sirali.map(kart).join('')}</div>`:`<div class="bos">Bu kategoride demo için ürün bulunmuyor — canlıda Ticimax’tan otomatik dolar.</div>`}
  </div>`;
  const sl=$('#sirala'); sl.value=sirala; sl.onchange=()=>{ls.set('sira',sl.value);kategori(s,alt)};
}

/* ---------- SAYFA: ÜRÜN DETAY ---------- */
function urun(id){
  const u = U.find(x=>x.id===id); if(!u) return anasayfa();
  const y = yuzde(u), k = katBul(u.cat), altAd = k && (k.alt||[]).find(a=>a[0]===u.sub);
  const kardes = U.filter(x=>x.b===u.b);
  let son = ls.get('son',[]).filter(x=>x!==id); son.unshift(id); ls.set('son',son.slice(0,10));
  const benzer = U.filter(x=>x.cat===u.cat && x.b!==u.b).slice(0,12);
  const iadeMetni = u.ithal
    ? `<b>İthal grup ürünüdür:</b> teslimattan itibaren <b>3 gün içinde iade veya değişim</b> yapabilirsiniz.`
    : `<b>Bu üründe değişim hakkınız vardır.</b> Değişimlerde gidiş ve dönüş kargo ücreti müşteriye aittir.`;
  $('#app').innerHTML = `<div class="kap">
    <div class="kirinti"><a href="#/">Anasayfa</a>${k?` &nbsp;›&nbsp; <a href="#/k/${k.s}">${k.t}</a>`:''}${altAd?` &nbsp;›&nbsp; <a href="#/k/${k.s}/${altAd[0]}">${altAd[1]}</a>`:''}</div>
    <div class="detay">
      <div class="galeri">
        <div class="kucukler">${u.imgs.map((g,i)=>`<img src="${g}" data-g="${i}" class="${i?'':'on'}" alt="">`).join('')}</div>
        <div class="buyuk" id="buyuk"><img src="${u.imgs[0]}" alt="${esc(u.n)}"></div>
      </div>
      <div class="bilgi">
        <h1>${esc(u.n)}</h1>
        <div class="kod">${u.kod?`Ürün Kodu: ${esc(u.kod)} · `:''}${u.ithal?'İthal Grup':'Mavera Butik'}</div>
        <div class="fiyat">${y?`<span class="yuzde">%${y}</span>`:''}<div class="fiyat-k">${y?`<span class="eski">${tl(u.o)}</span>`:''}<span class="yeni">${tl(u.p)}</span></div></div>
        <div class="kampanya"><div><b>AYNI GÜN</b>KARGODA</div><div><b>3.500₺</b>ÜZERİ KARGO ÜCRETSİZ</div></div>
        <p class="not-satir">🚚 Site siparişleri Yurtiçi Kargo ile · Kapıda ödeme: Aras, Sürat ve PTT Kargo</p>
        ${kardes.length>1?`<div class="secenek"><h5>RENK: <span>${esc(u.c||'—')}</span></h5><div class="renkler">${kardes.map(x=>`<a href="#/u/${x.id}" class="${x.id===u.id?'on':''}" title="${esc(x.c)}"><img src="${x.img}" alt="${esc(x.c)}"></a>`).join('')}</div></div>`:''}
        ${u.beden.length?`<div class="secenek"><h5>BEDEN: <span id="bedenAd">${u.beden.length===1?esc(u.beden[0]):'Seçiniz'}</span></h5><div class="bedenler">${u.beden.map((b,i)=>`<button data-beden="${esc(b)}" class="${u.beden.length===1?'on':''}">${esc(b)}</button>`).join('')}</div></div>`:''}
        <div class="adet-satir"><div class="adet"><button data-adet="-1">−</button><input id="adet" value="1" inputmode="numeric"><button data-adet="1">+</button></div><button class="btn-dolu" data-ekle="${u.id}" data-detay>SEPETE EKLE</button></div>
        <button class="btn-koyu hemen" data-hemen="${u.id}">HEMEN AL</button>
        <a class="wa-sor" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Merhaba, '+u.n+' hakkında bilgi almak istiyorum.')}"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg>Beden / kumaş sorunuz mu var? WhatsApp’tan sorun</a>
        <div class="iade-kutu">${iadeMetni}</div>
        <div class="kargo-zaman"><div class="gun">AYNI<small>GÜN</small></div><div><p><b>Siparişiniz aynı gün kargoda.</b><br>Özenle paketlenip beklemeden yola çıkar.</p><div class="adim"><span>Sipariş</span><span>Paketleme</span><span>Kargoda</span></div></div></div>
        <div class="akordiyon">
          <details open><summary>Ürün Açıklaması</summary><div class="ic">${esc(u.n)}${u.beden.length?` · Beden seçenekleri: ${u.beden.map(esc).join(', ')}`:''}.<br><span style="color:#999">Ürün açıklaması canlıda Ticimax ürün kartından otomatik gelir.</span></div></details>
          <details><summary>Kargo & Teslimat</summary><div class="ic">• 3.500₺ ve üzeri alışverişlerde kargo ücretsizdir.<br>• Siparişler aynı gün kargoya verilir.<br>• Sitedeki alışverişlerin kargosu Yurtiçi Kargo ile gönderilir.<br>• Kapıda ödemeli siparişler Aras Kargo, Sürat Kargo ve PTT Kargo ile gönderilir.</div></details>
          <details><summary>İade & Değişim</summary><div class="ic">• <b>İthal gruplarımızda iade vardır:</b> 3 gün içinde iade veya değişim yapabilirsiniz.<br>• Diğer ürünlerimizde <b>değişim</b> yapabilirsiniz.<br>• Değişimlerde kargo ücretleri gidiş ve dönüş olarak müşteriye yansıtılır.</div></details>
        </div>
      </div>
    </div>
  </div>
  <section class="sss"><div class="kap">${blokBas('SIKÇA SORULAN SORULAR','Aklınıza takılanlar','', 'Konular arasında geçmek için kartları yana kaydırın →')}
    ${slider(SSS.map((g,i)=>`<div class="sss-kart"><small>${g[0]} · ${i+1}/${SSS.length}</small>${g[1].map(([s,c])=>`<details><summary>${s}</summary><div class="ic">${c}</div></details>`).join('')}</div>`).join(''),'sss-iz')}
  </div></section>
  ${benzer.length?`<section class="blok"><div class="kap">${blokBas('','Bunları da Beğenebilirsiniz',k?`#/k/${k.s}`:'')}${slider(benzer.map(kart).join(''))}</div></section>`:''}
  ${son.length>1?`<section class="blok" style="padding-top:10px"><div class="kap">${blokBas('','Hâlâ Aklında mı?')}${slider(son.slice(1).map(i=>U.find(x=>x.id===i)).filter(Boolean).map(kart).join(''))}</div></section>`:''}`;
  const by=$('#buyuk img');
  document.querySelectorAll('.kucukler img').forEach(im=>im.onclick=()=>{by.src=im.src;document.querySelectorAll('.kucukler img').forEach(x=>x.classList.toggle('on',x===im))});
  $('#buyuk').onmousemove=e=>{const r=e.currentTarget.getBoundingClientRect();by.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;by.style.transform='scale(1.8)'};
  $('#buyuk').onmouseleave=()=>by.style.transform='';
}
const SSS = [
  ['KARGO',[
    ['Kargo ücreti ne kadar?','3.500₺ ve üzeri alışverişlerde kargo ücretsizdir.'],
    ['Siparişim ne zaman kargoya verilir?','Siparişleriniz aynı gün kargoya verilir.'],
    ['Hangi kargo firmasıyla gönderiyorsunuz?','Sitedeki alışverişlerin kargosu Yurtiçi Kargo ile gönderilir. Kapıda ödemeli siparişler Aras Kargo, Sürat Kargo ve PTT Kargo ile gönderilir.'],
  ]],
  ['İADE & DEĞİŞİM',[
    ['İade yapabilir miyim?','İthal gruplarımızda iade vardır: teslimattan itibaren 3 gün içinde iade veya değişim yapabilirsiniz. Diğer ürünlerimizde değişim yapabilirsiniz.'],
    ['Değişimde kargo ücretini kim öder?','Değişimlerde kargo ücretleri gidiş ve dönüş olarak müşteriye yansıtılır.'],
    ['Ürünün ithal grupta olduğunu nasıl anlarım?','İthal grup ürünlerinde “İTHAL · 3 GÜN İADE” rozeti bulunur; ayrıca menüdeki “İthal Seçki” sayfasında tümünü görebilirsiniz.'],
  ]],
  ['ÖDEME',[
    ['Hangi ödeme yöntemleri var?','Kredi/banka kartı ile online ödeme ve kapıda ödeme seçeneklerimiz bulunur.'],
    ['Kapıda ödeme yapabilir miyim?','Evet. Kapıda ödemeli siparişler Aras Kargo, Sürat Kargo ve PTT Kargo ile gönderilir.'],
  ]],
  ['İLETİŞİM',[
    ['Beden / kumaş sorum var','Sipariş öncesi WhatsApp hattımızdan yazın, birlikte seçelim: <a style="color:#6B1E2C;font-weight:600" href="https://wa.me/905520825378" target="_blank" rel="noopener">0552 082 53 78</a>'],
    ['Mağazanız var mı?','Evet, ürünleri mağazamızda yakından görebilir, deneme kabininde deneyebilirsiniz. Konum için WhatsApp’tan yazabilirsiniz.'],
  ]],
];

/* ---------- MENÜ ---------- */
function menuKur(){
  $('#menu').innerHTML = KAT.map(k=>`<div class="mi"><a href="#/k/${k.s}" data-k="${k.s}" class="${k.kirmizi?'kirmizi':''}">${k.t}${k.alt?` <svg class="ok" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>`:''}</a>${k.alt?`<div class="alt-menu">${k.alt.map(([a,t])=>`<a href="#/k/${k.s}/${a}">${t}</a>`).join('')}</div>`:''}</div>`).join('');
  $('#mobMenuIc').innerHTML = KAT.map(k=>`<a class="mm-a" href="#/k/${k.s}" ${k.alt?`data-mm="${k.s}"`:''}>${k.t}<span>${k.alt?'+':'›'}</span></a>${k.alt?`<div class="mm-alt" id="mm-${k.s}"><a href="#/k/${k.s}">Tümü</a>${k.alt.map(([a,t])=>`<a href="#/k/${k.s}/${a}">${t}</a>`).join('')}</div>`:''}`).join('')
   + `<a class="mm-a" href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp Destek<span>›</span></a>`;
}

/* ---------- SEPET ---------- */
let sepet = ls.get('sepet',[]);
function sepetCiz(){
  const top = sepet.reduce((t,s)=>{const u=U.find(x=>x.id===s.id);return t+(u?u.p*s.a:0)},0);
  $('#sepetSay').textContent = sepet.reduce((t,s)=>t+s.a,0);
  $('#sepetToplam').textContent = tl(top);
  const kalan = KARGO_LIMIT - top;
  $('#kargoMetin').innerHTML = kalan>0 ? `Ücretsiz kargo için <b>${tl(kalan)}</b> daha ekleyin.` : `<b>Tebrikler!</b> Kargonuz ücretsiz.`;
  $('#kargoDolu').style.width = Math.min(100, top/KARGO_LIMIT*100)+'%';
  $('#sepetIc').innerHTML = sepet.length ? sepet.map((s,i)=>{const u=U.find(x=>x.id===s.id); if(!u) return ''; return `<div class="s-urun"><img src="${u.img}" alt=""><div><div>${esc(u.n)}</div>${s.b?`<small style="color:#777">Beden: ${esc(s.b)}</small><br>`:''}<small>${s.a} adet</small><br><button class="sil" data-sil="${i}">Kaldır</button></div><b>${tl(u.p*s.a)}</b></div>`}).join('') : `<p class="bos">Sepetiniz boş.</p>`;
  ls.set('sepet',sepet);
}
function ekle(id, detay){
  const u=U.find(x=>x.id===id); let b='', a=1;
  if(detay){
    if(u.beden.length>1){ b=document.querySelector('.bedenler .on')?.dataset.beden; if(!b){toast('Lütfen beden seçiniz');return false} }
    else b=u.beden[0]||'';
    a=Math.max(1,parseInt($('#adet').value)||1);
  }
  const v=sepet.find(s=>s.id===id&&s.b===b); v? v.a+=a : sepet.push({id,b,a});
  sepetCiz(); return true;
}
const ac = el => {el.classList.add('acik');$('#perde').classList.add('acik')};
const kapat = () => {document.querySelectorAll('.acik').forEach(e=>{if(e.id!=='araKutu')e.classList.remove('acik')})};

/* ---------- OLAYLAR ---------- */
document.addEventListener('click', e=>{
  const t=e.target;
  const ek=t.closest('[data-ekle]'); if(ek){ if(ekle(ek.dataset.ekle, ek.hasAttribute('data-detay'))){toast('Ürün sepete eklendi');ac($('#sepet'))} return }
  const hm=t.closest('[data-hemen]'); if(hm){ if(ekle(hm.dataset.hemen,true)) ac($('#sepet')); return }
  const fv=t.closest('[data-fav]'); if(fv){ let f=ls.get('fav',[]); const id=fv.dataset.fav; f=f.includes(id)?f.filter(x=>x!==id):[...f,id]; ls.set('fav',f); fv.classList.toggle('on'); toast(f.includes(id)?'Favorilere eklendi':'Favorilerden çıkarıldı'); return }
  const ky=t.closest('[data-kay]'); if(ky){ const z=document.getElementById(ky.dataset.kay); z.scrollBy({left:z.clientWidth*ky.dataset.y,behavior:'smooth'}); return }
  const bd=t.closest('[data-beden]'); if(bd){ document.querySelectorAll('.bedenler button').forEach(b=>b.classList.toggle('on',b===bd)); $('#bedenAd').textContent=bd.dataset.beden; return }
  const ad=t.closest('[data-adet]'); if(ad){ const i=$('#adet'); i.value=Math.max(1,(parseInt(i.value)||1)+ +ad.dataset.adet); return }
  const sl=t.closest('[data-sil]'); if(sl){ sepet.splice(+sl.dataset.sil,1); sepetCiz(); return }
  const mm=t.closest('[data-mm]'); if(mm && t.closest('span')){ e.preventDefault(); $('#mm-'+mm.dataset.mm).classList.toggle('acik'); return }
  if(t.closest('[data-kapat]')||t.id==='perde'){ kapat(); return }
  if(t.closest('#sepetAc')){ ac($('#sepet')); return }
  if(t.closest('#menuAc')){ ac($('#mobMenu')); return }
  if(t.closest('#araAc')){ $('#araKutu').classList.toggle('acik'); $('#araInput').focus(); return }
});
$('#araInput').addEventListener('input', e=>{
  const q=e.target.value.toLocaleLowerCase('tr').trim();
  $('#araSonuc').innerHTML = q.length<2 ? '' : U.filter(u=>u.n.toLocaleLowerCase('tr').includes(q)).slice(0,12).map(u=>`<a href="#/u/${u.id}"><img src="${u.img}" alt=""><span>${esc(u.n)}<br><b>${tl(u.p)}</b></span></a>`).join('') || '<span style="color:#888">Sonuç bulunamadı</span>';
});

/* ---------- DUYURU (Tuğçe gibi dönen tek satır) ---------- */
const DUY=['3.500₺ VE ÜZERİ KARGO ÜCRETSİZ','AYNI GÜN KARGO','İTHAL GRUPLARDA 3 GÜN İÇİNDE İADE & DEĞİŞİM','KAPIDA ÖDEME İMKÂNI'];
let di=0; setInterval(()=>{const s=$('#duyuruMetin'); s.style.opacity=0; setTimeout(()=>{di=(di+1)%DUY.length; s.textContent=DUY[di]; s.style.opacity=1},350)},3500);

/* ---------- YÖNLENDİRME ---------- */
function yonlendir(){
  kapat(); $('#araKutu').classList.remove('acik');
  const p=(location.hash.replace(/^#\/?/,'')||'').split('/');
  if(p[0]==='k') kategori(p[1],p[2]);
  else if(p[0]==='u') urun(p[1]);
  else anasayfa();
  document.querySelectorAll('.menu .mi>a').forEach(a=>a.classList.toggle('aktif', p[0]==='k' && a.dataset.k===p[1]));
  window.scrollTo(0,0);
}
menuKur(); sepetCiz(); window.addEventListener('hashchange',yonlendir); yonlendir();
})();
