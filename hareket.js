// Tema düğmesi: seçim yoksa sistem ayarı geçerli, seçim iki dilde ortak saklanır.
const dugme = document.querySelector('.tema');
if (dugme) {
  const kok = document.documentElement;
  const sistem = matchMedia('(prefers-color-scheme: dark)');
  const koyu = () => (kok.dataset.tema ? kok.dataset.tema === 'koyu' : sistem.matches);
  const yaz = () => { dugme.textContent = dugme.dataset[koyu() ? 'acik' : 'koyu']; };
  dugme.addEventListener('click', () => {
    kok.dataset.tema = koyu() ? 'acik' : 'koyu';
    try { localStorage.setItem('tema', kok.dataset.tema); } catch {}
    yaz();
  });
  sistem.addEventListener('change', yaz);
  // Geri tuşuyla dönülen sayfa öbür dilde yapılan seçimi de alsın.
  addEventListener('pageshow', () => {
    try { const t = localStorage.getItem('tema'); if (t === 'koyu' || t === 'acik') kok.dataset.tema = t; } catch {}
    yaz();
  });
  yaz();
  dugme.hidden = false;
}

// Dil bağlantısına basınca seçim saklanır, yoksa kök adres eski seçime döner.
const dil = document.querySelector('header a[hreflang]');
dil?.addEventListener('click', () => { try { localStorage.setItem('dil', dil.hreflang); } catch {} });

// Tabela ve çizimler görünür olunca bir kez oynar.
if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
  const harfler = 'abcçdefgğhıijklmnoöprsştuüvyz';

  const karistir = (el) => {
    const ad = el.querySelector('b');
    if (!ad) return;
    const son = ad.dataset.ad ??= ad.textContent;
    const bas = performance.now() + Number(el.style.getPropertyValue('--i')) * 70;
    const adim = (simdi) => {
      const oturan = Math.floor((simdi - bas - 120) / 40);
      ad.textContent = [...son].map((h, i) => (i < oturan || h === ' ' ? h : harfler[Math.floor(simdi / 60 + i * 7) % harfler.length])).join('');
      if (oturan < son.length) requestAnimationFrame(adim);
    };
    requestAnimationFrame(adim);
  };

  const goz = new IntersectionObserver((girenler) => {
    for (const { isIntersecting, target } of girenler) {
      if (!isIntersecting) continue;
      goz.unobserve(target);
      target.classList.remove('kur');
      karistir(target);
    }
  }, { threshold: 0.35 });

  for (const el of document.querySelectorAll('.sahne, .tabela a')) {
    el.classList.add('anim', 'kur');
    goz.observe(el);
  }
}
