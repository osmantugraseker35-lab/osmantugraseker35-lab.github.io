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
      ad.textContent = [...son].map((h, i) => (i < oturan ? h : harfler[Math.floor(simdi / 60 + i * 7) % harfler.length])).join('');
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
