// Her projenin kendi işini anlatan küçük çizimi. Durağan hâl son karedir,
// hareket sayfa.css'te yalnızca başlangıç kareleri olarak tanımlı.

const zaman = (g, s, ek = '') => ` style="--g:${g}s${s ? `;--s:${s}s` : ''}${ek}"`;
const kutu = (x, y, w, h, cls, ek = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}"${ek}/>`;
const yazi = (x, y, t, cls = 'd', ek = '') => `<text x="${x}" y="${y}" class="${cls}"${ek}>${t}</text>`;
const cizgi = (d, cls = 'c', ek = '') => `<path d="${d}" class="${cls}" pathLength="1"${ek}/>`;
const nokta = (x, y, r, cls, ek = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"${ek}/>`;
const grup = (cls, g, s, ic, ek = '') => `<g class="${cls}"${zaman(g, s, ek)}>${ic}</g>`;
const tik = (x, y, g) => cizgi(`M${x} ${y}l5 5 10-11`, 'c s-c ciz', zaman(g, 0.3));
const carpi = (x, y) => cizgi(`M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16`, 'c s-c');

const cizelge = (tr) => {
  const gunler = tr ? ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dersler = [[0, 0, 2, 'a'], [1, 0, 1, 'b'], [3, 0, 2, 'a'], [4, 0, 1, 'c'], [2, 1, 2, 'b'], [0, 2, 1, 'c'], [1, 1, 2, 'a'], [3, 2, 1, 'b'], [4, 1, 2, 'c'], [0, 3, 2, 'b'], [2, 3, 1, 'a'], [3, 3, 2, 'c'], [1, 3, 1, 'c'], [4, 3, 1, 'a']];
  const ad = tr ? { a: 'Mat', b: 'Fiz', c: 'Tar' } : { a: 'Math', b: 'Phys', c: 'Hist' };
  const ton = { a: 'd', b: 's', c: 'y' };
  return gunler.map((g, i) => yazi(48 + i * 66, 16, g, 'd orta')).join('')
    + Array.from({ length: 25 }, (_, i) => kutu(18 + (i % 5) * 66, 26 + Math.floor(i / 5) * 34, 60, 30, 'z')).join('')
    + dersler.map(([x, y, h, k], i) => grup('kay', 0.1 + i * 0.11, 0.45,
      kutu(19 + x * 66, 27 + y * 34, 58, h * 34 - 6, ton[k]) + yazi(48 + x * 66, 46 + y * 34, ad[k], 'm orta'), `;--x:${(i % 3 - 1) * 90}px;--y:${190 - y * 20}px`)).join('')
    + grup('kay', 1.9, 0.6, kutu(151, 129, 58, 28, 'bos s-c'), ';--x:-132px;--y:-68px');
};

const suret = (tr) => kutu(70, 8, 190, 184, 'd')
  + yazi(84, 32, tr ? 'e-Fatura' : 'e-Invoice', 'm kalin')
  + [48, 62, 76, 90].map((y, i) => kutu(84, y, 100 - i * 9, 6, 'm soluk') + kutu(214, y, 32, 6, 'm soluk')).join('')
  + kutu(84, 104, 162, 1.5, 'm') + yazi(84, 122, tr ? 'Ödenecek' : 'Payable', 'm') + yazi(246, 122, '8.421,60', 'm son kalin')
  + [tr ? 'Toplamlar' : 'Totals', tr ? 'İmza' : 'Signature', tr ? 'Sertifika' : 'Certificate'].map((t, i) => tik(276, 58 + i * 34, 0.5 + i * 0.45) + yazi(274, 80 + i * 34, t, 'd kucuk')).join('')
  + grup('bas', 1.9, 0.5, `<g transform="rotate(-12 165 160)">${kutu(104, 140, 122, 40, 'muhur')}${yazi(165, 166, tr ? 'DENETLENDİ' : 'CHECKED', 'muhur-yazi orta')}</g>`);

const flowchartmaker = (tr) => {
  const yak = (g, ic) => grup('yan', g, 0.55, ic);
  return cizgi('M90 34v14M90 74v14M90 138v18M132 113h38v45', 'c')
    + yak(0.1, kutu(52, 8, 76, 26, 'c yuvarlak') + yazi(90, 26, tr ? 'Başla' : 'Start', 'd orta'))
    + yak(0.6, `<path d="M58 48h80l-16 26H42z" class="c"/>` + yazi(90, 66, tr ? 'x oku' : 'read x', 'd orta'))
    + yak(1.1, `<path d="M90 88l42 25-42 25-42-25z" class="c"/>` + yazi(90, 118, 'x &gt; 0', 'd orta'))
    + yak(1.6, kutu(126, 158, 88, 26, 'c') + yazi(170, 176, 'y = x * 2', 'd orta'))
    + yak(2.1, kutu(52, 156, 62, 30, 'c yuvarlak') + yazi(83, 176, tr ? 'Bitir' : 'End', 'd orta'))
    + cizgi('M126 171H114', 'c ciz', zaman(1.9, 0.3))
    + kutu(238, 44, 108, 96, 'z') + yazi(252, 68, tr ? 'Değişkenler' : 'Variables', 'd kucuk')
    + grup('belir', 0.7, 0.3, yazi(252, 100, 'x = 7', 'd buyuk'))
    + grup('belir', 1.7, 0.3, yazi(252, 128, 'y = 14', 'sari buyuk'));
};

const baski = (tr) => {
  const katman = Array.from({ length: 17 }, (_, i) => {
    const y = 180 - i * 9;
    const [x, w] = i < 5 ? [70, 150] : i < 11 ? [112, 66] : i < 14 ? [112, 130] : [138, 14];
    const ince = i >= 14;
    return kutu(x, y, w, 7, ince ? 's' : 'd', ` ${zaman(0.15 + i * 0.1, 0.2).trim()} data-k`).replace(`class="${ince ? 's' : 'd'}"`, `class="${ince ? 's' : 'd'} belir"`);
  }).join('');
  return katman + cizgi('M40 189h250', 'c')
    + grup('tara', 0.15, 1.8, kutu(50, 34, 220, 2, 's'))
    + grup('belir', 2, 0.35, cizgi('M154 45h60', 'c s-c') + yazi(220, 49, tr ? 'ince duvar' : 'thin wall', 'sari'))
    + grup('belir', 2.35, 0.35, cizgi('M230 90v22', 'c s-c kesik') + yazi(222, 130, tr ? 'destek ister' : 'needs support', 'sari'));
};

const sapma = (tr) => {
  const satir = (x, y, t, cls = 'd') => yazi(x, y, t, `${cls} kod`);
  return yazi(16, 22, tr ? 'eski yanıt' : 'old response', 'd kucuk') + yazi(196, 22, tr ? 'yeni yanıt' : 'new response', 'd kucuk')
    + kutu(10, 32, 158, 140, 'z') + kutu(190, 32, 160, 140, 'z')
    + ['"id": 41', '"eposta": "a@b.co"', '"tutar": 250', '"durum": "ok"'].map((t, i) => satir(20, 60 + i * 30, t)).join('')
    + satir(200, 60, '"id": 41')
    + grup('gecici', 0.3, 1.2, satir(200, 90, '"eposta": "a@b.co"'))
    + grup('belir', 1.4, 0.3, kutu(196, 75, 148, 22, 'bos s-c kesik') + satir(204, 90, tr ? 'alan kayıp' : 'field gone', 'sari'))
    + grup('belir', 1.9, 0.3, kutu(196, 105, 148, 22, 's') + satir(200, 120, '"tutar": "250"', 'm'))
    + satir(200, 150, '"durum": "ok"')
    + grup('belir', 2.4, 0.3, yazi(180, 192, tr ? 'sayıydı, metin olmuş' : 'was a number, now a string', 'sari orta'));
};

const kordugum = (tr) => {
  const dal = [];
  const ek = (x, y, d, a) => {
    if (d > 4) return;
    [-1, 1].forEach((k) => {
      const ny = y + k * a;
      dal.push(cizgi(`M${x} ${y}L${x + 52} ${ny}`, 'c ince ciz', zaman(0.15 + d * 0.28, 0.28)));
      ek(x + 52, ny, d + 1, a / 2);
    });
  };
  ek(24, 74, 1, 30);
  return yazi(16, 16, '/^(\\w+\\s?)*$/', 'd kod') + dal.join('')
    + grup('belir', 1.4, 0.3, yazi(252, 70, tr ? '56 karakter' : '56 characters', 'sari') + yazi(252, 90, tr ? '1 saniye' : '1 second', 'sari buyuk'))
    + yazi(16, 152, '/^(\\w+(?!\\w)\\s?)*$/', 'd kod')
    + cizgi('M24 172H330', 'c s-c ciz kalin-c', zaman(2.1, 0.35))
    + tik(336, 170, 2.45)
    + grup('belir', 2.5, 0.3, yazi(24, 194, tr ? 'aynı eşleşir, doğrusal' : 'same matches, linear time', 'd kucuk'));
};

const kilit = (tr) => {
  const t = tr ? 'sipariş' : 'orders';
  return kutu(20, 14, 150, 108, 'c') + kutu(20, 14, 150, 26, 'd') + yazi(95, 32, t, 'm orta kalin')
    + [66, 92].map((y) => cizgi(`M20 ${y}h150`)).join('') + cizgi('M72 40v82M122 40v82')
    + grup('kay', 0.5, 0.4, cizgi('M78 72V62a17 17 0 0 1 34 0v10', 'c s-c kalin-c') + kutu(70, 70, 50, 38, 's') + nokta(95, 86, 5, 'm') + kutu(93, 88, 4, 11, 'm'), ';--y:-70px')
    + yazi(190, 38, 'ALTER TABLE', 'd kod') + grup('belir', 0.5, 0.2, yazi(190, 58, tr ? 'anında biter' : 'done instantly', 'd kucuk'))
    + yazi(190, 92, 'CREATE INDEX', 'd kod') + grup('belir', 1, 0.2, yazi(190, 112, tr ? 'uzun sürer' : 'takes long', 'd kucuk'))
    + yazi(20, 150, tr ? 'kilit' : 'lock', 'd kucuk')
    + kutu(20, 158, 24, 14, 'd') + grup('uza', 1, 1.6, kutu(46, 158, 294, 14, 'd'))
    + grup('uza', 0.5, 2.1, kutu(20, 176, 320, 6, 's'))
    + grup('belir', 2.6, 0.3, yazi(340, 198, tr ? 'tablo sonuna kadar kapalı' : 'table stays closed to the end', 'sari son kucuk'));
};

const kaynak = (tr) => {
  const sol = tr ? 'biri' : 'you', sag = tr ? 'öteki' : 'them';
  const [en, boy] = tr ? ['en', 'boy'] : ['w', 'h'];
  const cagri = (x, y, a, b) => kutu(x, y, 150, 30, 'z') + yazi(x + 12, y + 20, `ciz(${a}, ${b})`, 'd kod');
  return yazi(20, 20, sol, 'd kucuk') + yazi(198, 20, sag, 'd kucuk')
    + cagri(20, 28, `<tspan class="sari">${en}</tspan>`, 'y') + cagri(190, 28, 'x', `<tspan class="sari">${boy}</tspan>`)
    + cizgi('M95 60C95 100 180 90 180 118', 'c ciz', zaman(0.4, 0.6)) + cizgi('M265 60C265 100 180 90 180 118', 'c ciz', zaman(0.4, 0.6))
    + nokta(180, 120, 6, 's belir', zaman(1, 0.2))
    + kutu(90, 138, 180, 36, 'c')
    + yazi(112, 162, 'ciz(', 'd kod buyuk') + yazi(177, 162, ',', 'd kod buyuk') + yazi(228, 162, ')', 'd kod buyuk')
    + grup('kay', 1.1, 0.6, yazi(150, 162, en, 'sari kod buyuk'), ';--x:-90px;--y:-114px')
    + grup('kay', 1.45, 0.6, yazi(190, 162, boy, 'sari kod buyuk'), ';--x:80px;--y:-114px')
    + grup('belir', 2.1, 0.3, yazi(180, 195, tr ? 'iki değişiklik de duruyor' : 'both changes kept', 'd orta kucuk'));
};

const gerisar = (tr) => {
  const kod = ['for i in range(n):', '  if a[i] &lt; 0:', '    toplam = a[i]', '  else:', '    toplam += a[i]'];
  const sozlu = tr ? kod : ['for i in range(n):', '  if a[i] &lt; 0:', '    total = a[i]', '  else:', '    total += a[i]'];
  return grup('don', 1.2, 1.2, kutu(10, 62, 214, 24, 's soluk'), ';--y:48px')
    + sozlu.map((t, i) => yazi(20, 30 + i * 23, t.replace(/^ +/, (b) => '&#160;'.repeat(b.length)), 'd kod')).join('')
    + yazi(246, 26, tr ? 'toplam' : 'total', 'd kucuk')
    + ['4', '13', '−2', '6'].map((v, i) => grup('belir', 0.15 + i * 0.2, 0.2, kutu(246, 36 + i * 30, 90, 24, v === '−2' ? 's' : 'z') + yazi(291, 53 + i * 30, v, v === '−2' ? 'm orta kalin' : 'd orta'))).join('')
    + cizgi('M20 176h320', 'c')
    + Array.from({ length: 17 }, (_, i) => cizgi(`M${20 + i * 20} 171v10`)).join('')
    + grup('don', 1.2, 1.2, nokta(180, 176, 10, 's'), ';--x:160px')
    + grup('belir', 2.4, 0.3, yazi(20, 156, tr ? 'burada bozulmuş' : 'it broke here', 'sari'));
};

const kanca = (tr) => {
  const uc = (y, ad) => kutu(262, y, 86, 36, 'c') + yazi(305, y + 23, ad, 'd orta');
  const paket = (g, s, y, cls = 'kay') => grup(cls, g, s, kutu(236, y - 8, 16, 16, 's'), `;--x:-138px;--y:${100 - y}px`);
  return kutu(12, 76, 84, 48, 'd') + yazi(54, 97, tr ? 'kanca' : 'server', 'm orta kalin') + yazi(54, 114, tr ? 'diskte' : 'on disk', 'm orta kucuk')
    + cizgi('M96 100C170 100 180 32 262 32M96 100H262M96 100C170 100 180 168 262 168', 'c ince')
    + uc(14, tr ? 'ödeme' : 'billing') + uc(82, tr ? 'depo' : 'stock') + uc(150, tr ? 'posta' : 'mail')
    + paket(0.2, 0.8, 32) + tik(236, 12, 1) + paket(0.4, 0.8, 168) + tik(236, 148, 1.2)
    + grup('gecici', 0.3, 1.9, kutu(262, 82, 86, 36, 's') + yazi(305, 105, tr ? 'kapalı' : 'down', 'm orta kalin'))
    + grup('gecici', 0.3, 0.9, kutu(150, 92, 16, 16, 's'), ';--x:0px')
    + grup('sek', 1.2, 0.9, kutu(150, 92, 16, 16, 's'))
    + grup('gecici', 1.4, 0.9, yazi(180, 130, tr ? 'yeniden dene' : 'retry', 'sari orta'))
    + paket(2.4, 0.7, 100) + tik(236, 80, 3.05);
};

const beraber = (tr) => {
  const s = tr ? ['Yarın', 'saat onda', 'buluşalım'] : ['Let us', 'meet at ten', 'tomorrow'];
  const x = [24, 110, 228];
  const imlec = (i, g) => grup('kay', g, 0.8, kutu(x[i] + [58, 96, 84][i] - (tr ? 8 : 0), 80, 3, 30, i === 1 ? 'd' : 's') + yazi(x[i] + [58, 96, 84][i] - (tr ? 8 : 0), 74, ['A', 'B', 'C'][i], i === 1 ? 'd orta kucuk' : 'sari orta kucuk'), ';--x:-50px');
  return kutu(12, 56, 336, 70, 'z')
    + grup('ac', 0.2, 0.8, yazi(x[0], 104, s[0], 'd iri'))
    + grup('ac', 0.4, 0.8, yazi(x[1], 104, s[1], 'd iri'))
    + grup('kay', 2.3, 0.6, grup('ac', 0.6, 0.8, yazi(x[2], 104, s[2], 'sari iri')), ';--x:-20px;--y:70px')
    + imlec(0, 0.2) + imlec(1, 0.4) + grup('belir', 2.8, 0.2, imlec(2, 0))
    + grup('gecici', 0.8, 1.8, cizgi('M228 136v16', 'c s-c kesik') + carpi(228, 144) + yazi(244, 149, tr ? 'bağlantı yok' : 'offline', 'sari kucuk'))
    + grup('belir', 3, 0.3, tik(24, 150, 3) + yazi(46, 156, tr ? 'üç kopya aynı' : 'all three copies match', 'd'));
};

const cogunluk = (tr) => {
  const y = [[180, 34], [262, 92], [232, 174], [128, 174], [98, 92]];
  return y.map(([a, b], i) => y.slice(i + 1).map(([c, d]) => cizgi(`M${a} ${b}L${c} ${d}`, 'c soluk ince')).join('')).join('')
    + [0, 2, 3, 4].map((i) => cizgi(`M262 92L${y[i][0]} ${y[i][1]}`, 'c s-c ciz', zaman(1.8, 0.45))).join('')
    + y.map(([a, b], i) => nokta(a, b, 22, i === 1 ? 'kume s' : 'kume d') + yazi(a, b + 5, 'ABCDE'[i], 'm orta kalin')).join('')
    + grup('gecici', 0.1, 1.2, nokta(180, 34, 22, 's') + yazi(180, 39, 'A', 'm orta kalin') + yazi(214, 30, tr ? 'lider' : 'leader', 'sari'))
    + grup('belir', 1.1, 0.25, nokta(180, 34, 24, 'ortu') + carpi(180, 34) + yazi(214, 30, tr ? 'çöktü' : 'crashed', 'd'))
    + grup('belir', 1.7, 0.3, yazi(292, 88, tr ? 'yeni' : 'new', 'sari') + yazi(292, 106, tr ? 'lider' : 'leader', 'sari'));
};

const defter = (tr) => {
  const r = tr ? [['kitap', 'geri'], ['Tutunamayanlar', 'evet'], ['Kürk Mantolu', 'hayır'], ['İnce Memed', 'evet']] : [['book', 'returned'], ['Dune', 'yes'], ['Emma', 'no'], ['Ulysses', 'yes']];
  const sorgu = tr ? "SELECT kitap WHERE geri = 'hayır'" : "SELECT book WHERE returned = 'no'";
  return grup('ac', 0.1, 1, yazi(20, 26, sorgu, 'sari kod'))
    + r.map(([a, b], i) => grup(i ? 'kay' : 'belir', 0.2 + i * 0.2, 0.4,
      kutu(20, 42 + i * 34, 320, 30, i === 0 ? 'd' : 'z') + yazi(32, 62 + i * 34, a, i ? 'd' : 'm kalin') + yazi(248, 62 + i * 34, b, i ? 'd' : 'm kalin'), ';--y:-24px;--x:90px')).join('')
    + grup('belir', 1.6, 0.3, kutu(18, 108, 324, 34, 'bos s-c'))
    + grup('belir', 2, 0.3, yazi(340, 196, tr ? '1 satır' : '1 row', 'd son kucuk'));
};

const hece = (tr) => {
  const kod = tr ? ['<tspan class="sari">işlev</tspan> kare(n: tam) -> tam {', '&#160;&#160;n * n', '}'] : ['<tspan class="sari">işlev</tspan> kare(n: tam) -> tam {', '&#160;&#160;n * n', '}'];
  return kod.map((t, i) => grup('ac', 0.1 + i * 0.45, 0.45, yazi(24, 32 + i * 24, t.replace('->', '-&gt;'), 'd kod'))).join('')
    + cizgi('M180 92v28m-8-9l8 9 8-9', 'c s-c ciz', zaman(1.5, 0.35))
    + ['00', '61', '73', '6d', '01', '00', '00', '00'].map((b, i) => grup('kay', 1.8 + i * 0.09, 0.3, kutu(24 + i * 40, 132, 34, 30, i < 4 ? 'd' : 'z') + yazi(41 + i * 40, 152, b, i < 4 ? 'm kod orta' : 'd kod orta'), ';--y:-22px')).join('')
    + grup('belir', 2.6, 0.3, yazi(24, 188, tr ? 'WebAssembly çıktısı, tarayıcıda derlenir' : 'WebAssembly output, built in the browser', 'd kucuk'));
};

const arabul = (tr) => {
  const ek = [['kitap', 30, 78], ['lar', 112, 46], ['ımız', 164, 56], ['dan', 226, 52]];
  return kutu(20, 14, 320, 40, 'c') + nokta(318, 32, 7, 'c') + cizgi('M323 37l7 7')
    + ek.map(([t, x, w], i) => grup('ayril', 0.9, 0.5, kutu(x, 20, w, 28, i ? 'z' : 's') + yazi(x + w / 2, 40, t, i ? 'd orta iri' : 'm orta iri'), `;--x:${[0, -4, -8, -12][i]}px`)).join('')
    + grup('belir', 1.3, 0.3, yazi(30, 76, tr ? 'kök' : 'stem', 'sari kucuk') + yazi(112, 76, tr ? 'ekler' : 'suffixes', 'd kucuk'))
    + kutu(20, 96, 320, 92, 'z') + kutu(34, 112, 200, 7, 'd soluk') + kutu(34, 170, 250, 7, 'd soluk')
    + grup('belir', 2, 0.35, kutu(124, 130, 64, 26, 's'))
    + yazi(34, 149, 'Raftaki', 'd iri') + grup('yansi', 2, 0.35, yazi(156, 149, 'kitabı', 'm orta iri')) + yazi(196, 149, 'okudu.', 'd iri');
};

export const sahneler = {
  cizelge: [cizelge, 'Ders kutuları haftalık tabloya oturuyor', 'Lessons settling into a weekly timetable'],
  suret: [suret, 'Faturanın toplamı, imzası ve sertifikası denetlenip mühür basılıyor', 'An invoice has its totals, signature and certificate checked and gets stamped'],
  flowchartmaker: [flowchartmaker, 'Akış şeması adım adım çalışıyor, x ve y değerleri görünüyor', 'A flowchart runs step by step and shows x and y'],
  'baski-kontrol': [baski, 'Model katman katman taranıyor, ince duvar ve destek isteyen yer işaretleniyor', 'A model is scanned layer by layer, marking a thin wall and an overhang'],
  sapma: [sapma, 'İki yanıt karşılaştırılıyor: bir alan kaybolmuş, bir sayı metne dönmüş', 'Two responses compared: one field is gone, one number became a string'],
  kordugum: [kordugum, 'Geri izleme dalları çoğalan regex ve doğrusal karşılığı', 'A backtracking regex branching out, and its linear replacement'],
  kilit: [kilit, 'Taşıma bitene kadar tablonun üstünde kalan kilit', 'A lock stays on the table until the migration ends'],
  kaynak: [kaynak, 'İki kişinin aynı satırdaki iki değişikliği birleşiyor', 'Two edits to the same line are merged'],
  gerisar: [gerisar, 'Kayıt geri sarılıyor, değerin bozulduğu satır bulunuyor', 'A recording rewinds to the line where the value went wrong'],
  kanca: [kanca, 'Olay üç adrese gidiyor, kapalı olana yeniden deneniyor', 'An event goes to three endpoints and is retried for the one that is down'],
  beraber: [beraber, 'Üç imleç aynı satıra yazıyor, kopan geri gelince metin birleşiyor', 'Three cursors type in one line; the disconnected one returns and the text merges'],
  cogunluk: [cogunluk, 'Beş sunuculu kümede lider çöküyor, yenisi seçiliyor', 'In a five-server cluster the leader crashes and a new one is elected'],
  defter: [defter, 'CSV satırları tabloya iniyor, sorgu bir satırı buluyor', 'CSV rows land in a table and a query finds one'],
  hece: [hece, 'Türkçe kod WebAssembly baytlarına derleniyor', 'Turkish code compiles to WebAssembly bytes'],
  arabul: [arabul, '“kitaplarımızdan” köküne ayrılıyor, “kitabı” geçen satır bulunuyor', '“kitaplarımızdan” is split into its stem and finds the line with “kitabı”'],
};
