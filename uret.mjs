import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { sahneler } from './sahneler.mjs';

const owner = 'osmantugraseker35-lab';
const site = `https://${owner}.github.io/`;
const code = (repo) => `https://github.com/${owner}/${repo}`;
const download = (repo, file = `${repo}.exe`) => `${code(repo)}/releases/latest/download/${file}`;
const launcher = { published: true, url: `${code('project-launcher')}/releases/latest/download/project-launcher.exe`, name: { tr: 'Project Launcher', en: 'Project Launcher' }, color: '#4d4a12', kisa: { tr: 'tek pencereden', en: 'one window' } };

const programs = {
  cizelge: {
    repo: 'school-timetable', name: { tr: 'School Timetable', en: 'School Timetable' }, color: '#1f4d3a',
    kisa: { tr: 'ders programı', en: 'timetable' },
    tr: ['Okulun ders programını yapacağım.', 'Okulun türünü ve şube sayısını seç, dersler haftalık saatleriyle gelsin. Programı sayfa yapar, sen elle düzeltir, sınıf sınıf ya da öğretmen öğretmen resim olarak indirirsin.'],
    en: ['I have to make the school timetable.', 'Pick the kind of school and the number of classes. The page builds the timetable, you move lessons by hand and save each class or teacher as a picture.'],
  },
  suret: {
    repo: 'e-invoice-checker', name: { tr: 'E-Invoice Checker', en: 'E-Invoice Checker' }, color: '#7a1f2b',
    kisa: { tr: 'e-Fatura', en: 'Turkish e-invoice' },
    tr: ['e-Fatura geldi, XML’i açamıyorum.', 'Dosyayı sayfaya bırak, faturayı olduğu gibi gör. Toplamları ve imzayı denetler. Sertifikayı verene güvenilip güvenilmeyeceğine ve sertifikanın iptal edilip edilmediğine Kamu SM listelerinden kendisi bakar. Excel’e aktarır. Dosya bilgisayarından çıkmaz.'],
    en: ['I got a Turkish e-invoice and cannot open the XML.', 'Drop the file to see the invoice. It checks totals and signatures, and looks up the certificate issuer and revocation status in the Kamu SM lists on its own. Exports to Excel. Nothing is uploaded.'],
  },
  flowchartmaker: {
    repo: 'flowchartmaker', exe: 'flowchartmakerots.exe', name: { tr: 'flowchartmaker', en: 'flowchartmaker' }, color: '#1f3335', download: true,
    kisa: { tr: 'akış şeması', en: 'flowcharts' },
    tr: ['Akış şeması ödevim var.', 'Şemayı çiz, adım adım çalıştır, değişkenlerin nasıl değiştiğini gör. Windows, Linux ve Android için.'],
    en: ['I have flowchart homework.', 'Draw the chart, run it step by step and watch the variables change. For Windows, Linux and Android.'],
  },
  'baski-kontrol': {
    repo: 'print-check', name: { tr: 'Print Check', en: 'Print Check' }, color: '#33403d',
    kisa: { tr: 'STL denetimi', en: 'STL check' },
    tr: ['Bu STL düzgün basılır mı?', 'Modeli bırak, ince duvarı, destek isteyen yeri, açık kenarı ve tablaya sığıp sığmadığını göstersin. Kaç gram filament gideceğini de hesaplar.'],
    en: ['Will this STL print properly?', 'Drop the model to see thin walls, overhangs, open edges and whether it fits the bed. It also estimates filament weight and cost.'],
  },
  beraber: {
    repo: 'collab-editor', name: { tr: 'Collab Editor', en: 'Collab Editor' }, color: '#5a3a16',
    kisa: { tr: 'ortak yazı', en: 'shared editing' },
    tr: ['Ortak yazı düzenleyicisi kendi sunucumda dursun.', 'Birkaç kişi aynı metne yazar, bağlantı kopsa da devam eder, geri gelince hepsi birleşir. Kendi sunucunda hesap ve belge başına yetki var, birden çok süreçle çalışır, silinen metin kayıttan çıkar. Yayındaki sayfada hesap yok, tek tarayıcıda üç kişiyi canlandırır.'],
    en: ['I want a shared text editor on my own server.', 'Several people type in one text, keep going offline and merge when they reconnect. On your own server you get accounts, per-document permissions and multiple processes, and deleted text leaves the log. The public page has no accounts and simulates three people in one browser.'],
  },
  sapma: {
    repo: 'api-diff', name: { tr: 'API Diff', en: 'API Diff' }, color: '#153d39',
    kisa: { tr: 'API farkı', en: 'API drift' },
    tr: ['API yanıtında ne değişti?', 'İki JSON örneğini karşılaştır. Kaybolan alanları, yeni alanları ve tür değişikliklerini gör. Veriler tarayıcıda kalır. VS Code ve Visual Studio’da da çalışır.'],
    en: ['What changed in the API response?', 'Compare two JSON samples to spot missing fields, additions and type changes. Your data stays in the browser. Also available in VS Code and Visual Studio.'],
  },
  kordugum: {
    repo: 'regex-doctor', name: { tr: 'Regex Doctor', en: 'Regex Doctor' }, color: '#23315e',
    kisa: { tr: 'kilitlenen regex', en: 'slow regex' },
    tr: ['Bir metin sunucuyu kilitledi, hangi regex yüzünden?', 'Kilitlenen regexi ve onu kilitleyen metni bulur, aynı eşleştiğini kanıtladığı hızlı karşılığını yazar. Komut satırı ve ESLint kuralı var.'],
    en: ['One string hung my server. Which regex did it?', 'Finds the regex and the string that hangs it, then writes a fast one proven to match the same way. Command line and ESLint rule included.'],
  },
  kilit: {
    repo: 'pg-lock-check', name: { tr: 'PG Lock Check', en: 'PG Lock Check' }, color: '#17455c',
    kisa: { tr: 'Postgres kilidi', en: 'Postgres locks' },
    tr: ['Bu taşıma canlıdaki tabloyu kilitler mi?', 'SQL’i gömülü bir Postgres’te çalıştırır, hangi tablonun ne zamana kadar okunamadığını ya da yazılamadığını gösterir. --siki ile uyarılar da CI işini durdurur. VS Code ve Visual Studio’da da çalışır.'],
    en: ['Will this migration lock a live table?', 'Runs your SQL in an embedded Postgres and shows which tables cannot be read or written, and until when. Use --siki to fail CI on warnings. Also available in VS Code and Visual Studio.'],
  },
  kaynak: {
    repo: 'structural-merge', name: { tr: 'Structural Merge', en: 'Structural Merge' }, color: '#4b2e5e',
    kisa: { tr: 'git çakışması', en: 'git conflicts' },
    tr: ['Git çakışma diyor ama farklı yerleri değiştirdik.', 'Satırlara değil kodun yapısına bakarak birleştirir. Dokuz dil tanır, git merge sırasında kendiliğinden çalışır.'],
    en: ['Git says conflict, but we changed different things.', 'Merges by the structure of the code instead of its lines. Knows nine languages and runs inside git merge.'],
  },
  gerisar: {
    repo: 'python-rewind', name: { tr: 'Python Rewind', en: 'Python Rewind' }, color: '#1d4a63',
    kisa: { tr: 'Python geri sarma', en: 'Python rewind' },
    tr: ['Bu değişken ne zaman bozuldu?', 'Python programını satır satır kaydeder, ileri geri sardırır. Komut satırında --haric ile dosya ve klasörleri kaydın dışında tutabilirsin. VS Code ve Visual Studio’da da çalışır.'],
    en: ['When did this variable go wrong?', 'Records a Python program line by line and lets you scrub back and forth. Use --haric to skip files and folders in the trace. Also available in VS Code and Visual Studio.'],
  },
  kanca: {
    repo: 'webhook-delivery', name: { tr: 'Webhook Delivery', en: 'Webhook Delivery' }, color: '#5b2c00', download: true,
    kisa: { tr: 'webhook teslimi', en: 'webhooks' },
    tr: ['Karşı taraf kapalıyken webhook’lar kayboluyor.', 'Olayı diske yazar, imzalar, alıcı açılana kadar yeniden dener. Panelde geçmiş, kullanıcı hesapları ve dört yetki var. Aynı makinede birden çok sunucu aynı veritabanını paylaşabilir. Rust ile yazılmış tek dosya.'],
    en: ['Webhooks vanish when the other side is down.', 'Writes each event to disk, signs it and retries until the receiver is back. The web panel has user accounts and four roles. Several servers on one machine can share a database. One Rust binary.'],
  },
  cogunluk: {
    repo: 'raft-playground', name: { tr: 'Raft Playground', en: 'Raft Playground' }, color: '#26443a',
    kisa: { tr: 'Raft kümesi', en: 'Raft cluster' },
    tr: ['Raft’ta lider çökünce ne oluyor?', 'Beş sunuculu bir kümeyi tarayıcıda boz: sunucu kapat, hat kes, sonra zamanı geri sar.'],
    en: ['What happens in Raft when the leader dies?', 'Break a five-server cluster in the browser: stop servers, cut links, then rewind time.'],
  },
  defter: {
    repo: 'pure-python-sql', name: { tr: 'Pure Python SQL', en: 'Pure Python SQL' }, color: '#4a1420',
    kisa: { tr: 'SQL denemesi', en: 'try SQL' },
    tr: ['SQL denemek istiyorum, kurmadan.', 'Tablo aç, CSV yükle, SQL ile sor. Python ile yazılan veritabanında komut satırından CSV ve JSON çıktısı alabilirsin. VS Code ve Visual Studio’da da çalışır.'],
    en: ['I want to try SQL without installing anything.', 'Create a table, load a CSV, query it. The Python database also exports CSV and JSON from the command line. Also available in VS Code and Visual Studio.'],
  },
  hece: {
    repo: 'turkish-lang', name: { tr: 'Turkish Lang', en: 'Turkish Lang' }, color: '#7b2d12',
    kisa: { tr: 'Türkçe dil', en: 'Turkish language' },
    tr: ['Türkçe komutlarla program yazılır mı?', 'Türkçe sözdizimli, türleri denetlenen bir dil. Rust ile yazılmış derleyicisi tarayıcıda çalışır.'],
    en: ['Can you program with Turkish keywords?', 'A statically typed language with Turkish syntax. Its Rust compiler runs in the browser and emits WebAssembly.'],
  },
  arabul: {
    repo: 'static-search', name: { tr: 'Static Search', en: 'Static Search' }, color: '#1c2a52',
    kisa: { tr: 'Türkçe arama', en: 'Turkish search' },
    tr: ['Kelime ek alınca arama bulamıyor.', '“Kitaplarımızdan” yazınca “kitabı” geçen sayfayı da bulur. Komut satırında --desen ile hangi sayfaların aranacağını seç.'],
    en: ['Search misses Turkish words with suffixes.', 'Finds a page that says “kitabı” when you type “kitaplarımızdan”. Filter pages with --desen in the CLI.'],
  },
};
const everyone = ['cizelge', 'suret', 'flowchartmaker', 'baski-kontrol'];
const developers = ['sapma', 'kordugum', 'kilit', 'kaynak', 'gerisar', 'kanca', 'beraber', 'cogunluk', 'defter', 'hece', 'arabul'];

const models = [
  ['KAAN_3D_Maket', 'KAAN', '1:72'], ['Hurkus_3D_Maket', 'HÜRKUŞ-II', '1:72'], ['ATAK_3D_Maket', 'T129 ATAK', '1:72'],
  ['gokbey3dbaski', 'Gökbey', '1:100'], ['Akinci_3D_Maket', 'AKINCI', '1:100'], ['TB2_3D_Maket', 'TB2', '1:70'],
  ['TB3_3D_Maket', 'TB3', '1:72'], ['ANKA_3D_Maket', 'ANKA-S', '1:100'], ['Aksungur_3D_Maket', 'AKSUNGUR', '1:144'],
  ['Altay_3D_Maket', 'ALTAY', '1:72'], ['Firtina_3D_Maket', 'T-155 Fırtına', '1:50'], ['KORKUT_3D_Maket', 'KORKUT', '1:50'],
  ['KAPLAN_STA_3D_Maket', 'KAPLAN STA', '1:36'], ['Pars_Izci_3D_Maket', 'PARS İZCİ', '1:72'], ['ZAHA_3D_Maket', 'ZAHA', '1:72'],
  ['Kirpi_II_3D_Maket', 'KİRPİ II', '1:50'], ['Ejder_Yalcin_3D_Maket', 'Ejder Yalçın', '1:36'], ['HISAR_A_3D_Maket', 'HİSAR A+', '1:72'],
  ['SIPER_3D_Maket', 'SİPER', '1:72'], ['yildirimhan3dbaski', 'Yıldırımhan', ''], ['TCG_Anadolu_3D_Maket', 'TCG Anadolu', '1:1000'],
  ['TCG_Istanbul_3D_Maket', 'TCG İstanbul', '1:600'], ['TCG_Pirireis_3D_Maket', 'TCG Pirireis', '1:350'], ['TCG_Ufuk_3D_Maket', 'TCG Ufuk', '1:569'],
  ['Sancar_SIDA_3D_Maket', 'SANCAR', '1:75'],
];

const folder = (repo) => repo.replace(/_3D_Maket$|3dbaski$/, '').toLowerCase().replaceAll('_', '-');

// models listesindeki sıraya göre: başlık, ilk, son.
const kinds = [
  [{ tr: 'Hava', en: 'Air' }, 0, 9],
  [{ tr: 'Kara', en: 'Land' }, 9, 17],
  [{ tr: 'Füze', en: 'Missiles' }, 17, 20],
  [{ tr: 'Deniz', en: 'Sea' }, 20, 25],
];

const words = {
  tr: {
    notice: 'Yazılımlar, maketler ve belgeler hata içerebilir. Önemli işlemlerden önce sonuçları doğrulayın ve verilerinizi yedekleyin. Hatalı hesaplama, eksik veya yanlış sonuç, veri kaybı, kullanım hatası ya da bu içeriklerin kullanımından doğabilecek diğer zararlar için yürürlükteki hukukun izin verdiği ölçüde hiçbir sorumluluk kabul etmiyorum.', disclaimer: 'Sorumluluk reddi',
    title: 'Ders programı, e-Fatura, 3D baskı: ücretsiz programlar ve maketler',
    description: 'Tarayıcıda açılan ücretsiz programlar: okul ders programı, e-Fatura XML görüntüleyici, STL kontrolü. KAAN, ALTAY, TB2 ve başka 3D baskı maketleri.',
    heading: 'Ne yapacaksın?', lead: 'Cümleni bul, programı aç. Hepsi ücretsiz, üyelik istemez.',
    open: 'Aç', download: 'İndir', app: 'Windows uygulamasını indir', windows: 'Windows için indir', others: 'Diğer sistemler', launcher: 'Project Launcher, yayımlanan programlarımı tek pencereden indirir, açar, günceller ve kaldırır. Dosya imzasız olduğu için Windows ilk açılışta uyarır.', board: 'Projeler', source: 'Kaynak kodu',
    models: 'Maket basacağım.', modelsLead: 'Türkiye’de yapılan araçların ölçekli maketleri. Baskı dosyaları ve montajı klasörlerinde. Resmî değildir, hobi projesidir.', model: '3D baskı maketi',
    developers: 'Kod yazıyorum.', other: 'English', otherLang: 'en', otherUrl: '../', skip: 'İçeriğe geç', dark: 'Koyu tema', light: 'Açık tema',
  },
  en: {
    notice: 'Software, models and documentation may contain errors. Verify results and back up your data before important operations. To the extent permitted by applicable law, I accept no liability for calculation errors, incomplete or incorrect results, data loss, user mistakes or other damage arising from use of this material.', disclaimer: 'Disclaimer',
    title: 'Regex, Postgres, git and Python tools, plus 3D-printable models',
    description: 'Free open source tools: find regexes that hang, see what a Postgres migration locks, merge git conflicts by structure, rewind Python programs. Plus 3D-printable scale models.',
    heading: 'What are you stuck on?', lead: 'Find your sentence, open the tool. All free, no sign-up.',
    open: 'Open', download: 'Download', app: 'Download the Windows app', windows: 'Download for Windows', others: 'Other systems', launcher: 'Project Launcher downloads, opens, updates and removes my released tools from one window. The file is unsigned, so Windows warns on first run.', board: 'Projects', source: 'Source code',
    models: 'I want to print a model.', modelsLead: 'Scale models of vehicles made in Turkey. Print files and assembly steps are in each folder. Unofficial fan projects.', model: '3D-printable model',
    developers: 'I write code.', everyone: 'I need to get something done.', other: 'Türkçe', otherLang: 'tr', otherUrl: 'tr/', skip: 'Skip to content', dark: 'Dark theme', light: 'Light theme',
  },
};

// Dosya adları sabit olduğu için tarayıcı eski kopyayı yeni sayfayla açabiliyor; adrese içerik özeti eklenir.
const digest = (data) => createHash('sha256').update(data).digest('hex').slice(0, 8);
const text = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const fonts = {};
const css = text('sayfa.css').replace(/url\((yazi\/[^)?]+)(\?v=\w+)?\)/g, (_, file) => {
  fonts[file] = `${file}?v=${digest(readFileSync(file))}`;
  return `url(${fonts[file]})`;
});
writeFileSync('sayfa.css', css);
const asset = { css: `sayfa.css?v=${digest(css)}`, js: `hareket.js?v=${digest(text('hareket.js'))}`, font: fonts['yazi/sofia-sans-condensed-latin-wght-normal.woff2'] };

// Görüntünün dile özel kopyası yoksa ortak dosya (<id>.webp) kullanılır.
const shot = (id, lang) => {
  const own = `resim/${id}.${lang}.webp`;
  const file = existsSync(own) ? own : `resim/${id}.webp`;
  return `${file}?v=${digest(readFileSync(file))}`;
};

const shots = {
  atolye: ['Project Launcher penceresi: projeler alt alta, her birinin yanında İndir düğmesi', 'The Project Launcher window: projects in a list, each with a Download button'],
  cizelge: ['Örnek okulun hazır ders programı: öğretmenler satırda, günler ve ders saatleri sütunda', 'A finished timetable for a sample school, with teachers as rows and lesson hours as columns'],
  suret: ['Örnek e-Arşiv faturası açık, IBAN’ı değiştirildiği için “imza geçersiz” damgası basılmış', 'A sample Turkish e-invoice with a “signature invalid” stamp because its IBAN was altered'],
  flowchartmaker: ['Tek mi çift mi şeması çalışırken: sıradaki kutu işaretli, sağda sayı isteniyor', 'An odd-or-even flowchart running: the current box is highlighted and the panel asks for a number'],
  'baski-kontrol': ['ALTAY kulesi modeli tablada, ince duvar ve çıkıntı uyarıları solda', 'The ALTAY turret model on the print bed with thin wall and overhang warnings'],
  sapma: ['İki JSON yanıtı yan yana, altında eklenen, silinen ve türü değişen alanlar', 'Two JSON responses side by side with added, removed and retyped fields listed below'],
  kordugum: ['Bir regexi 56 karakterin bir saniye kilitlediğini gösteren sonuç ve düğümün çizimi', 'A result saying 56 characters hang this regex for a second, with a diagram of the backtracking'],
  kilit: ['Bir Postgres taşımasının komut komut hangi tabloyu okumaya ve yazmaya kapattığı', 'A Postgres migration, statement by statement, showing which table it blocks for reads and writes'],
  kaynak: ['Aynı dosyanın üç sürümü yan yana: bizim, ortak ata ve onların değişikliği', 'Three versions of one file side by side: ours, base and theirs'],
  gerisar: ['Bir Python programının kaydı: hata veren satır, değişkenlerin değerleri ve zaman çizgisi', 'A recorded Python run: the failing line, variable values and a timeline'],
  kanca: ['Teslim listesi: gönderilen olaylar ve yeniden denenecek olanlar', 'A list of webhook deliveries, some delivered and some waiting for retry'],
  beraber: ['Ayşe, Berk ve Ceren adlı üç örnek yazarın metinleri birleşmiş ve aynı', 'Three sample writers whose texts have merged and match'],
  cogunluk: ['Beş sunuculu kümede seçilmiş lider ve aralarında giden iletiler', 'A five-server cluster with an elected leader and messages moving between nodes'],
  defter: ['Üç tabloluk kitaplık veritabanı ve geri gelmeyen kitapları soran SQL sorgusu', 'A three-table library database and an SQL query for books not yet returned'],
  hece: ['Kelimeleri hecelerine ayıran Türkçe sözdizimli program ve çıktısı', 'A program with Turkish keywords that splits words into syllables, and its output'],
  arabul: ['“kanatlarımızdakilerden” araması kök ve eklerine ayrılmış, altında bulunan sayfalar', 'A search for a heavily suffixed Turkish word, split into root and suffixes, with matching pages'],
};

const escape = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// ?lang= ya da kayıtlı seçim başka dili gösteriyorsa o sayfaya geçer. Kayıtlı seçim yalnızca kök adreste uygulanır.
const choose = (lang) => `{ const q = new URLSearchParams(location.search).get('lang'); let d = q === 'tr' || q === 'en' ? q : null; try { if (d) localStorage.setItem('dil', d);${lang === 'en' ? " else d = localStorage.getItem('dil');" : ''} } catch {} if (d === '${lang === 'en' ? 'tr' : 'en'}') location.replace('${lang === 'en' ? 'tr/' : '../'}' + location.hash); }`;

function page(lang) {
  const w = words[lang];
  const up = lang === 'en' ? '' : '../';
  const url = lang === 'en' ? site : `${site}tr/`;
  const row = (id, level, big) => {
    const p = programs[id];
    const [sentence, text] = p[lang];
    const name = p.name[lang];
    const main = p.download ? `${code(p.repo)}/releases/latest` : `${site}${p.repo}/?lang=${lang}`;
    const exe = download(p.repo, p.exe);
    const link = (cls, href, label) => `<a${cls && ` class="${cls}"`} href="${href}">${label}<span class="gizli">: ${name}</span></a>`;
    const buttons = [
      p.download ? link('ac', exe, w.windows) : link('ac', main, w.open),
      p.download ? link('', main, w.others) : link('indir', exe, w.windows),
      link('', code(p.repo), w.source),
    ].join(' ');
    const [draw, altTr, altEn] = sahneler[id];
    return `      <article id="${id}" class="${big ? 'genis' : 'satir'}" style="--renk: ${p.color}">
        <div class="yazi">
          <h${level}><a href="${main}">${escape(sentence)}</a></h${level}>
          <p><b>${name}.</b> ${escape(text)}</p>
          <p class="git">${buttons}</p>
        </div>
        <div class="sahne"><svg viewBox="0 0 360 200" width="360" height="200" fill="none" stroke="currentColor" stroke-width=".7" role="img" aria-label="${escape(lang === 'tr' ? altTr : altEn)}">${draw(lang === 'tr')}</svg></div>
        <img src="${up}${shot(id, lang)}" alt="${escape(shots[id][lang === 'tr' ? 0 : 1])}" width="1280" height="800"${id === 'cizelge' && lang === 'tr' ? '' : ' loading="lazy"'}>
      </article>`;
  };
  const forEveryone = `    <section${lang === 'en' ? ' aria-labelledby="herkes"' : ''}>
${lang === 'en' ? `      <h2 id="herkes" class="ara">${w.everyone}</h2>\n` : ''}${everyone.map((id) => row(id, lang === 'en' ? 3 : 2, true)).join('\n')}
    </section>`;
  const forDevelopers = `    <section aria-labelledby="kod">
      <h2 id="kod" class="ara">${w.developers}</h2>
      <div class="editor">
        <h3>VS Code &amp; Visual Studio</h3>
        <p>${lang === 'tr' ? 'Python Rewind, Pure Python SQL, PG Lock Check ve API Diff’i açık dosyan üzerinde çalıştır. VS Code eklentisini veya Visual Studio Harici Araçlar paketini indir.' : 'Run Python Rewind, Pure Python SQL, PG Lock Check and API Diff on the current file. Get the VS Code extension or the Visual Studio External Tools package.'}</p>
        <p class="git"><a href="${code('editor-tools')}/releases/latest/download/Editor-Araclari.vsix">VS Code (.vsix)</a> <a href="${code('editor-tools')}/releases/latest/download/VisualStudio.zip">Visual Studio (.zip)</a> <a href="${code('editor-tools')}#readme">${lang === 'tr' ? 'Kurulum' : 'Setup'}</a></p>
      </div>
${developers.map((id) => row(id, 3, false)).join('\n')}
    </section>`;
  const forPrinters = `    <section aria-labelledby="maket" class="maketler">
      <h2 id="maket">${w.models}</h2>
      <p>${w.modelsLead}</p>
${kinds.map(([kind, from, to]) => `      <h3>${kind[lang]}</h3>
      <ul>
${models.slice(from, to).map(([repo, name, scale]) => `        <li><a href="${code('scale-models')}/tree/main/${folder(repo)}"><img src="${up}resim/${repo}.webp" alt="${name} ${scale && `${scale} `}${w.model}" width="720" height="450" loading="lazy"><span>${name}</span>${scale && ` <span class="olcek">${scale}</span>`}</a></li>`).join('\n')}
      </ul>`).join('\n')}
    </section>`;
  const order = lang === 'tr' ? [forEveryone, forDevelopers, forPrinters] : [forDevelopers, forEveryone, forPrinters];
  const tiles = (lang === 'tr' ? [...everyone, ...developers] : [...developers, ...everyone]).map((id) => ({ id, ...programs[id] }));
  if (launcher.published) tiles.push({ id: 'atolye', ...launcher });
  const board = tiles
    .map((p, i) => `        <li><a href="#${p.id}" style="--renk: ${p.color}; --i: ${i}" aria-label="${p.name[lang]}: ${p.kisa[lang]}"><b>${p.name[lang]}</b><span>${p.kisa[lang]}</span></a></li>`).join('\n');
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${w.title}</title>
    <meta name="description" content="${w.description}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${site}">
    <link rel="alternate" hreflang="tr" href="${site}tr/">
    <link rel="alternate" hreflang="x-default" href="${site}">
    <script>${choose(lang)}</script>
    <meta property="og:type" content="website">
    <meta property="og:title" content="${w.title}">
    <meta property="og:description" content="${w.description}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${site}resim/paylasim.jpg">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%231f4d3a'/%3E%3Cpath d='M9 12a7 7 0 1 1 9 7v3m0 3v3' stroke='%23fff' stroke-width='4' fill='none'/%3E%3C/svg%3E">
    <link rel="preload" href="${up}${asset.font}" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="${up}${asset.css}">
    <meta name="color-scheme" content="light dark">
    <script>try { const t = localStorage.getItem('tema'); if (t === 'koyu' || t === 'acik') document.documentElement.dataset.tema = t; } catch {}</script>
    <script src="${up}${asset.js}" defer></script>
  </head>
  <body>
    <a class="atla" href="#icerik">${w.skip}</a>
    <header>
      <p><a href="https://github.com/${owner}">${owner}</a> <span><button type="button" class="tema" data-koyu="${w.dark}" data-acik="${w.light}" hidden></button> <a href="${w.otherUrl}" lang="${w.otherLang}" hreflang="${w.otherLang}">${w.other}</a></span></p>
      <h1>${w.heading}</h1>
      <p class="giris">${w.lead}</p>${launcher.published ? `
      <div class="baslatici" id="atolye">
        <p><a href="${launcher.url}">${w.app}</a> <span>${w.launcher}</span> <a class="kaynak" href="${code('project-launcher')}">${w.source}<span class="gizli">: ${launcher.name[lang]}</span></a></p>
        <img src="${up}${shot('atolye', lang)}" alt="${escape(shots.atolye[lang === 'tr' ? 0 : 1])}" width="860" height="620">
      </div>` : ''}
      <nav aria-label="${w.board}">
        <ul class="tabela">
${board}
        </ul>
      </nav>
      <a href="#uyari">${w.disclaimer}</a>
    </header>
    <main id="icerik">
${order.join('\n')}
    </main>
    <footer id="uyari"><h2>${w.disclaimer}</h2><p>${w.notice}</p></footer>
  </body>
</html>
`;
}

mkdirSync('tr', { recursive: true });
writeFileSync('index.html', page('en'));
writeFileSync('tr/index.html', page('tr'));
const live = Object.values(programs).filter((p) => !p.download).map((p) => `${site}${p.repo}/`);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[site, `${site}tr/`, ...live].map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);

// Adı değişen depoların eski Pages yolları. Proje eski adla yayındayken bu sayfalar görünmez.
const moved = {
  cizelge: 'school-timetable', suret: 'e-invoice-checker', 'baski-kontrol': 'print-check', beraber: 'collab-editor',
  kaynak: 'structural-merge', arabul: 'static-search', kordugum: 'regex-doctor', 'kordugum/en': 'regex-doctor/en',
  hece: 'turkish-lang', cogunluk: 'raft-playground', sapma: 'api-diff', gerisar: 'python-rewind',
  defter: 'pure-python-sql', kilit: 'pg-lock-check',
};
for (const [from, to] of Object.entries(moved)) {
  mkdirSync(from, { recursive: true });
  writeFileSync(`${from}/index.html`, `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>Moved to ${to}</title>
    <link rel="canonical" href="${site}${to}/">
    <script>location.replace('/${to}/' + location.search + location.hash);</script>
    <noscript><meta http-equiv="refresh" content="0; url=/${to}/"></noscript>
  </head>
  <body>
    <p>This page moved to <a href="/${to}/">${site}${to}/</a></p>
  </body>
</html>
`);
}

// İngilizce eskiden /en/ altındaydı.
mkdirSync('en', { recursive: true });
writeFileSync('en/index.html', `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="robots" content="noindex">
    <title>Moved</title>
    <link rel="canonical" href="${site}">
    <script>location.replace('/?lang=en' + location.hash);</script>
    <noscript><meta http-equiv="refresh" content="0; url=/"></noscript>
  </head>
  <body>
    <p>This page moved to <a href="/">${site}</a></p>
  </body>
</html>
`);
