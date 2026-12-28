{
const $ = s => document.querySelector(s), sakin = location.hash === '#hazir'; // Windows'ta animasyonlar kapalı olsa da nakış açar: sitenin asıl içeriği bu. #hazir = hareketsiz hali

/* Haberler: derneğin YouTube kanalındaki kayıtlar, yayın tarihleriyle */
const H = [
  ['-UX-Swc1wm8', 'Dernek korosundan Atatürk’ün sevdiği şarkılar', 'Şef Ertan Cetemen yönetiminde Türk Sanat Müziği Korosu', '16 Kasım 2026'],
  ['qqamW9uyigU', 'Kırım Hanlığı’ndan Gagauzya’ya Bucak toprakları', 'Prof. Dr. Bülent Hünerli', '26 Kasım 2026'],
  ['wR4WNmraHkM', 'Kırım Türkleri müziği ve Türk dünyasının müzikleri', 'Bünyamin Aksungur ve Elif Avcı', '15 Kasım 2026'],
  ['5IYR3WB9VSc', 'İsmail Gaspıralı', 'Prof. Dr. Gayana Yüksel', '15 Ekim 2026'],
  ['yrfBJPok24s', '18 Mayıs 1944 sürgününün 82. yılında anma ve dua', 'Anma programı', '21 Mayıs 2026']];
const img = (id, b) => `<img src="img/video/${id}.webp" alt="" ${b || 'loading="lazy"'}>`, url = id => 'https://www.youtube.com/watch?v=' + id;
const [m, ...diger] = H;
$('#manset').href = url(m[0]);
$('#manset').innerHTML = `${img(m[0], ' ')}<h3>${m[1]}</h3><p>${m[2]}</p><small>${m[3]}, konser kaydı</small>`;
$('#haberler').innerHTML = diger.map(h => `<a href="${url(h[0])}"><div><h3>${h[1]}</h3><p>${h[2]}</p><small>${h[3]}</small></div>${img(h[0])}</a>`).join('');

/* Dergi duvarı. Kapağı taranmamış sayılar yazıyla gösterilir */
const kapaksiz = new Set(['22', '23', '24', '25', '26', '27-28', '30']);
$('#duvar').innerHTML = ARSIV.filter(a => a[2]).map(([s, d, u]) => `<a href="${u}" aria-label="Bahçesaray sayı ${s}, ${d}" ${kapaksiz.has(s) ? 'class="yazi"' : ''}>${kapaksiz.has(s) ? `<b>${s}</b><span>${d}</span>` : `<img src="img/kapak/${s}.webp" alt="" loading="lazy">`}<i>Sayı ${s}<br>${d}</i></a>`).join('');
$('#kayip').textContent = ARSIV.filter(a => !a[2]).reverse().map(a => a[0] === '8' ? '8 (1998)' : `${a[0]} (${a[1].match(/\d{4}/)[0]})`).join(', ');

/* Hesaplar */
$('#hesaplar').innerHTML = [['Türk lirası', 'TR97 0006 4000 0011 0491 4055 98'], ['Euro', 'TR56 0006 4000 0021 0490 8708 91'], ['Dolar', 'TR94 0006 4000 0021 0490 8708 86']].map(([a, i]) => `<div><dt>${a}</dt><dd>${i}</dd><button type="button" data-i="${i}" aria-label="${a} IBAN’ını kopyala">Kopyala</button></div>`).join('');
let sayac;
const bildir = t => { const b = $('#bildirim'); b.textContent = t; b.classList.add('ac'); clearTimeout(sayac); sayac = setTimeout(() => b.classList.remove('ac'), 2400); };
$('#hesaplar').addEventListener('click', async e => {
  const i = e.target.dataset.i; if (!i) return;
  try { await navigator.clipboard.writeText(i.replace(/ /g, '')); bildir('IBAN kopyalandı'); } catch { bildir('Kopyalanamadı, IBAN’ı elle seçin'); }
});

/* Nakış */
const R = { ak: '#ffffff', pembe: '#f7a3b4', acik: '#ffd3d9', koyu: '#e2607f', gok: '#74c3ea', laci: '#16244f', sari: '#f5c244', yes: '#93cf98', yes2: '#2f7a5c', kok: '#8e1836' };
const lale1 = [R.kok, R.ak, R.sari, R.sari, R.yes2], lale2 = [R.pembe, R.ak, R.kok, R.kok, R.yes2], karanfil1 = [R.kok, R.pembe, R.ak, R.sari, R.yes2, R.yes], gul1 = [R.ak, R.koyu, R.acik, R.laci, R.sari], badem1 = [R.ak, R.sari, R.laci, R.laci, R.laci];

// Bir dil, konuşuldukça çiçek açar: her çiçeğe bir Kırım Tatarca kelime (Dijital Qırım sözlüğü, Vikisözlük)
// t: açma anı (ms) · x, y, a, o: yer, dönüş, ölçek · e: kelimenin yazılacağı yer
const CICEK = [
  { k: 'çeçek', tr: 'çiçek', t: 1000, y: [330, 848, -72, .95], e: [165, 728], f: k => k.badem(badem1) },
  { k: 'til', tr: 'dil', t: 1500, y: [850, 735, 38, 1.18], e: [950, 822], f: k => k.lale(lale2) },
  { k: 'bala', tr: 'çocuk', t: 1350, y: [236, 610, -26, 1.12], e: [150, 645], f: k => k.lale(lale1) },
  { k: 'kün', tr: 'gün', t: 2450, y: [900, 455, 98, .72], e: [975, 352], f: k => k.lale(lale1) },
  { k: 'yürek', tr: 'yürek', t: 2350, y: [440, 205, -14, 1.02], e: [292, 118], f: k => k.badem(badem1) },
  { k: 'qardaş', tr: 'kardeş', t: 2300, y: [800, 226, 22, 1.42], e: [600, 128], f: k => k.karanfil(karanfil1) },
  { k: 'vatan', tr: 'vatan', t: 1500, y: [520, 560, 0, 1.62], e: [790, 490], f: k => k.gul(gul1) }];
let dal, yer; // çizilmiş dal ve ölçüsü

function acilis(ac) {
  Nakis.tohumla(7);
  const cv = $('#nakis'), W = cv.clientWidth, H = cv.clientHeight, dar = innerWidth <= 1020, s = dar ? Math.min(W / 985, H / 950) : Math.min((H - 92) / 945, innerWidth * .5 / 920), k = new Nakis.Kumas();
  yer = [dar ? W / 2 - 562 * s : W - 1055 * s, dar ? H - 935 * s : Math.max(92 + 12 * s, H - 935 * s), s];
  k.koy(yer[0], yer[1], 0, s, k => {
    // Ana dal alttan yukarı uzar, kollar dal oraya varınca çıkar
    [[0, [[470, 1040], [560, 900], [500, 740], [510, 590], [520, 440], [700, 330], [800, 210]], 7], [560, [[500, 740], [400, 740], [290, 690], [236, 600]], 5], [330, [[545, 850], [680, 850], [790, 800], [850, 720]], 5],
     [1600, [[520, 440], [430, 350], [410, 260], [440, 190]], 5], [1950, [[700, 330], [820, 380], [900, 450]], 4], [200, [[556, 895], [440, 900], [330, 845]], 4]].forEach(([t, p, w]) => k.zaman(t, k => k.sap(p, w, R.yes2)));
    // Yapraklar: son sayı açma anı (ms)
    [[545, 870, -70, 1.1, 420], [505, 760, 60, 1.1, 700], [395, 742, 200, .85, 900], [310, 700, 20, .8, 1150], [690, 850, 10, 1, 850], [770, 815, 160, .9, 1100], [440, 360, -80, .9, 1900], [412, 285, 65, .7, 2100], [640, 365, -40, .95, 1850], [745, 285, 110, .9, 2100], [840, 395, 10, .7, 2350], [470, 900, 190, .7, 500], [420, 898, -10, .7, 650]].forEach(([x, y, a, o, t], i) => k.zaman(t, k => k.yaprak(x, y, a, o, i % 2 ? R.yes : R.yes2, i % 2 ? R.yes2 : R.yes)));
    [[600, 880, 70, .9, 800], [350, 722, -30, .8, 1100], [560, 410, 40, .8, 1750], [860, 420, 130, .8, 2450], [740, 838, -20, .8, 1200]].forEach(([x, y, a, o, t]) => k.zaman(t, k => k.dalcik(x, y, a, o, R.yes2, R.kok)));
    CICEK.forEach((c, i) => k.zaman(c.t, k => { k.grup = i; k.koy(...c.y, c.f); k.grup = null; }));
  });
  dal = k.ciz(cv, { ac, golge: '#0b3a5c' });
}

const M = {
  karanfil: k => k.koy(0, 84, 0, 1.08, k => { k.sap([[0, 58], [0, 0]], 4, R.yes2); k.yaprak(0, 36, 62, .62, R.yes2, R.yes); k.yaprak(0, 36, -62, .62, R.yes, R.yes2); k.karanfil([R.koyu, R.pembe, R.ak, R.sari, R.yes2, R.yes]); }),
  gul: k => k.koy(0, 6, 0, 1.12, k => { k.zaman(1300, k => [40, 140, 220, 320].forEach(a => k.koy(0, 0, a, 1, k => k.yaprak(0, -84, 12, .5, R.yes2, R.yes)))); k.gul([R.ak, R.koyu, R.acik, R.sari, R.sari]); }),
  genc: k => { k.koy(-62, 104, -8, 1.02, k => { k.sap([[0, 34], [0, 0]], 3.5, R.yes2); k.lale([R.gok, R.ak, R.sari, R.sari, R.yes]); }); k.koy(74, 112, 8, 1.06, k => { k.sap([[0, 26], [0, 0]], 3.5, R.yes2); k.badem([R.ak, R.pembe, R.kok, R.sari, R.sari]); }); },
  sofra: k => k.koy(0, 6, 0, 1.2, k => { k.gul([R.gok, R.ak, R.ak, R.sari, R.sari], false); k.top(0, 0, 40, R.ak); k.koy(0, 34, 0, .47, k => k.lale([R.kok, R.koyu, R.sari, R.laci, R.yes2])); })
};
function motif(cv, ac) { Nakis.tohumla(11); const k = new Nakis.Kumas(), s = Math.min(cv.clientHeight / 300, cv.clientWidth / 320); k.koy(cv.clientWidth / 2, cv.clientHeight / 2, 0, s, M[cv.dataset.m]); k.ciz(cv, { ac, golge: '#000814' }); }
function bordur(ac) { // çiçek sayısı genişliğe göre seçilir ki uçta yarım çiçek kalmasın
  Nakis.tohumla(5); const cv = $('#bordur'), W = cv.clientWidth, s = cv.clientHeight / 150, n = Math.max(2, Math.round(W / (150 * s))), a = W / s / n, k = new Nakis.Kumas();
  k.koy(0, 0, 0, s, k => {
    k.sap(Array.from({ length: n + 2 }, (_, i) => [(i - .5) * a, i % 2 ? 56 : 98]), 3.4, R.yes2);
    for (let i = 0; i < n; i++) k.zaman(250 + i * 130, k => { const x = (i + .5) * a, gul = i % 2 === 0;
      if (i < n - 1) k.yaprak(x + a * .5, 77, gul ? 75 : 150, .5, gul ? R.yes2 : R.yes, gul ? R.yes : R.yes2);
      k.koy(x, gul ? 56 : 98, 0, gul ? .42 : .56, k => gul ? k.gul(gul1) : k.lale(i % 4 === 1 ? lale1 : lale2)); });
  });
  k.ciz(cv, { ac, golge: '#0b3a5c' });
}

/* Yedi kelime, yedi çiçek */
const dugme = $('#soyle'), soz = $('#soz'), etiket = $('#etiketler'); let sira = -1, tur = 0, final = false;
const BAS = soz.innerHTML;
function sifirla() { sira = -1; tur++; bitir(false); soz.innerHTML = BAS; dugme.textContent = 'İlk kelimeyi söyleyin'; dugme.hidden = false; etiket.textContent = ''; }
function bitir(d) { final = d; dugme.setAttribute('aria-disabled', !!d); etiket.classList.toggle('gizli', d === 'dal'); }
// Son kelimeden sonra: gül açılır, dal baştan filizlenir, kelimeler hep birlikte geri gelir
function kapanis() {
  const t = tur, sonra = (ms, f) => setTimeout(() => t === tur && f(), ms);
  bitir('gul'); dugme.textContent = 'Dal çiçek açıyor…';
  sonra(3700, () => { bitir('dal'); sonra(450, () => acilis(true)); });
  sonra(8900, () => { bitir(false); dugme.textContent = 'Baştan başlayın'; });
}
dugme.addEventListener('click', () => {
  if (final) return;
  if (sira === CICEK.length - 1) { sira = -1; etiket.textContent = ''; }
  const ilk = sira < 0, c = CICEK[++sira], n = sira;
  if (ilk) dal.kapat();
  setTimeout(() => {
    if (sira < n) return;
    dal.cicek(n);
    const e = document.createElement('span'); e.lang = 'crh'; e.textContent = c.k; e.style.fontSize = Math.max(17, 36 * yer[2]) + 'px'; e.style.left = yer[0] + c.e[0] * yer[2] + 'px'; e.style.top = yer[1] + c.e[1] * yer[2] + 'px'; etiket.append(e);
  }, ilk ? 1150 : 0);
  const son = n === CICEK.length - 1;
  soz.innerHTML = `<strong><span lang="crh">${c.k}</span></strong><p>${c.k === c.tr ? 'Türkçesiyle aynı' : `Türkçesi: ${c.tr}`}. ${son ? 'Yedi kelime, yedi çiçek. <a href="https://istanbulkirim.org/iletisim/dost-uye-kayit-formu/">Üye olun</a>, birlikte konuşalım.' : 'Yüksek sesle söyleyin.'}</p>`;
  if (son) kapanis(); else dugme.textContent = `Sıradaki kelime (${n + 1}/${CICEK.length})`;
});

/* Tarihi bağlayan iplik */
const yol = $('#yol'), P = document.querySelectorAll('#iplik path'), canli = P[1];
function iplik() {
  const r = yol.getBoundingClientRect(), dar = innerWidth <= 760;
  const n = [...yol.querySelectorAll('li')].map((l, i) => { const q = l.getBoundingClientRect(), b = l.firstElementChild.getBoundingClientRect(), y = b.top - r.top + b.height * .48; return dar ? [i % 2 ? 30 : 10, y] : [i % 2 ? q.left - r.left - 34 : q.left - r.left + Math.min(q.width, 385), y]; });
  const h2 = $('#ipbasi').getBoundingClientRect(); let o = dar ? [18, -20] : [h2.right - r.left + 12, h2.top - r.top + h2.height * .62], d = `M${o[0]} ${o[1]} `;
  for (const p of [...n, [r.width * (dar ? .06 : .5), r.height + 60]]) { const h = (p[1] - o[1]) / 2; d += `C${o[0]} ${o[1] + h} ${p[0]} ${p[1] - h} ${p[0]} ${p[1]} `; o = p; }
  P.forEach(p => p.setAttribute('d', d)); ilerle();
}
function ilerle() { const r = yol.getBoundingClientRect(), y = sakin ? 1e5 : innerHeight * .62 - r.top; canli.style.clipPath = `polygon(-50px -200px,5000px -200px,5000px ${y}px,-50px ${y}px)`; }
addEventListener('scroll', () => requestAnimationFrame(ilerle), { passive: true });

const hepsi = [...document.querySelectorAll('.motifler canvas')];
function kur(ilk) { sifirla(); acilis(ilk && !sakin); hepsi.forEach(c => motif(c)); bordur(); iplik(); }
kur(true);
// Aşağıdaki çiçekler ekrana girince bir kez, dokununca her seferinde açar
hepsi.forEach(c => c.addEventListener('click', () => motif(c, true)));
if (!sakin) { const g = new IntersectionObserver(l => l.forEach(e => { if (!e.isIntersecting) return; g.unobserve(e.target); e.target.id === 'bordur' ? bordur(true) : motif(e.target, true); }), { threshold: .45 }); [...hepsi, $('#bordur')].forEach(c => g.observe(c)); }
document.fonts && document.fonts.ready.then(iplik); addEventListener('load', iplik);
let w = innerWidth, z; addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(z); z = setTimeout(() => kur(false), 160); });
}
