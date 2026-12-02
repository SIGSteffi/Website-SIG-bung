(() => {
  'use strict';
  const config = window.SIGStatistikConfig;
  if (!config || !config.endpoint || document.getElementById('sig-statistik-panel')) return;
  const demo = config.demo === true;
  const endpoint = new URL(config.endpoint, location.href);
  if (endpoint.origin !== location.origin || (!demo && !/^https?:$/.test(endpoint.protocol))) return;
  const cookie = 'sig_statistik_v1';
  let temporaryChoice = '';
  function choice() {
    if (demo) return temporaryChoice;
    return document.cookie.split(';').map(part => part.trim())
      .find(part => part.startsWith(cookie + '='))?.slice(cookie.length + 1) || '';
  }
  const paths = { '': 'start', referenzen: 'referenzen', geruestanfrage: 'anfrage', vermietung: 'vermietung',
    jobs: 'jobs', downloads: 'downloads', datenschutz: 'datenschutz', impressum: 'impressum' };
  function pageCode(url) {
    const slug = url.pathname.replace(/^\/(index\.php\/)?/, '').replace(/\/$/, '');
    if (slug === 'impressum/datenschutz') return 'datenschutz';
    return Object.hasOwn(paths, slug) ? paths[slug] : 'sonstige';
  }
  const currentPage = demo ? 'anfrage' : pageCode(location);
  const sections = {about:'unternehmen', leistungen:'leistungen', contact:'kontakt',
    kontakt:'kontakt', vermietung:'vermietung', stellen:'stellen'};
  const seenSections = new Set();
  const visibleSections = new Set();
  const pending = new Set();
  let enabled = false;
  let observer;
  let timer;
  let visibleSince = null;
  let elapsed = 0;
  let ticks = 0;

  function send(event, code) {
    if (!enabled || choice() !== 'ja') return false;
    const controller = new AbortController();
    pending.add(controller);
    try {
      fetch(endpoint.href, { method:'POST', credentials:'same-origin', cache:'no-store',
        referrerPolicy:'strict-origin', keepalive:true, signal:controller.signal,
        headers:{'Content-Type':'application/json'}, body:JSON.stringify({event,code}) })
        .catch(() => {}).finally(() => pending.delete(controller));
    } catch { pending.delete(controller); return false; }
    return true;
  }
  // Only the form's finite vocabulary may cross this interface.
  const formCodes = {
    form_start:['montage','miete'], form_switch:['montage','miete'],
    form_submit:['montage','miete'], form_success:['montage','miete'],
    form_step:['montage_gebaeude','montage_arbeiten','montage_projekt','montage_extras',
      'montage_kontakt','montage_uebersicht','miete_miete','miete_projekt','miete_kontakt','miete_uebersicht'],
    form_error:['montage','miete'].flatMap(route =>
      ['pflicht','dateityp','dateigroesse','dateisumme','dateianzahl','versand','kopie'].map(error => route+'_'+error))
  };
  window.SIGStatistik = { event: (name, code) =>
    Object.hasOwn(formCodes, name) && formCodes[name].includes(code) && send(name, code) };

  function clicked(e) {
    const link = e.target.closest?.('a[href]');
    if (!link || link.closest('#sig-statistik-panel, #wpadminbar, #sig-statistik-einstellungen')) return;
    const url = new URL(link.href, location.href);
    let code;
    if (url.protocol === 'tel:') code = 'telefon';
    else if (url.protocol === 'mailto:') code = link.closest('article') && currentPage === 'jobs' ? 'bewerbung' : 'email';
    else if (url.origin === location.origin) {
      const target = pageCode(url);
      if (target === 'anfrage') code = url.searchParams.get('weg') === 'miete' ? 'miete' : 'anfrage';
      else if (['jobs','referenzen','downloads'].includes(target)) code = target;
      else code = 'navigation';
    }
    if (!code) return;
    const area = link.closest('#contact,#kontakt,.sig-kontakt-anfrage') ? 'kontakt' : link.closest('#start,.sig-j-hero,.sig-start-anfrage') ? 'startbild'
      : link.closest('footer') ? 'fuss' : link.closest('header,nav,#Side_slide') ? 'kopf' : 'inhalt';
    send('click',code);
    send('click_area',area);
    if (code === 'anfrage' || code === 'miete') send('anfrage_einstieg',code+'_'+area);
  }
  function recordTime() {
    if (visibleSince !== null) {
      const now = performance.now();
      elapsed += now-visibleSince;
      visibleSince = now;
      const blocks = Math.min(40, Math.floor(elapsed/15000));
      while (ticks < blocks) { ticks++; send('active_15s',currentPage); }
      if (ticks >= 40) clearInterval(timer);
    }
  }
  function visibility() {
    sync();
    recordTime();
    visibleSince = enabled && document.visibilityState === 'visible' ? performance.now() : null;
    countVisibleSections();
  }
  function countVisibleSections() {
    if (!enabled || document.visibilityState !== 'visible') return;
    for (const element of visibleSections) {
      const code = sections[element.id];
      if (!seenSections.has(code) && send('section_view', code)) seenSections.add(code);
    }
  }
  function sync() {
    const value = choice();
    if ((value === 'ja') === enabled) return;
    enabled = value === 'ja';
    if (enabled) {
      send('page_view', currentPage);
      visibleSince = document.visibilityState === 'visible' ? performance.now() : null;
      timer = setInterval(visibility, 15000);
      document.addEventListener('click', clicked, true);
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) visibleSections.add(entry.target);
            else visibleSections.delete(entry.target);
          }
          countVisibleSections();
        }, {rootMargin:'0px 0px -15% 0px'});
        document.querySelectorAll(Object.keys(sections).map(id => '[id="'+id+'"]').join(','))
          .forEach(el => observer.observe(el));
      }
    } else {
      clearInterval(timer);
      observer?.disconnect();
      visibleSections.clear();
      document.removeEventListener('click', clicked, true);
      pending.forEach(controller => controller.abort());
      pending.clear();
      visibleSince = null; elapsed = 0; ticks = 0; seenSections.clear();
    }
    window.dispatchEvent(new CustomEvent('sig-statistik-zustimmung', {detail:enabled}));
  }

  const panel = document.createElement('section');
  panel.id = 'sig-statistik-panel';
  panel.setAttribute('aria-labelledby','sig-statistik-titel');
  panel.innerHTML = '<div class="sig-s-inner"><h2 id="sig-statistik-titel" tabindex="-1">Cookies und Statistik</h2>'
    +'<p>Dürfen wir zählen, welche Seiten und Bereiche Sie ansehen, worauf Sie klicken und wie weit Sie bei einer Anfrage kommen? Das hilft uns, Schwierigkeiten im Formular zu finden. Ihre Anfrage funktioniert mit beiden Optionen.</p>'
    +'<details><summary>Was wird gespeichert?</summary><p>Ihre Auswahl gilt 180 Tage in diesem Browser. Mit Ihrer Zustimmung zählt SIG Gerüstbau Seitenaufrufe, sichtbare Zeit in 15-Sekunden-Abschnitten (bis zu zehn Minuten je Seite), Klicks und Anfrageschritte einschließlich Fehlern und Versandbestätigungen. In der Statistik speichern wir Tageszahlen für 90 Tage. Formulareingaben, Dateien, IP-Adressen und Besucherkennungen werden nicht in die Statistik aufgenommen. Ihre Zustimmung können Sie jederzeit unter „Datenschutzeinstellungen“ widerrufen.</p></details>'
    +'<a class="sig-s-privacy">Datenschutzerklärung</a><p class="sig-s-status" role="status"></p><div class="sig-s-actions">'
    +'<button type="button" data-choice="nein">Nur notwendige</button><button type="button" data-choice="ja">Statistik erlauben</button></div></div>';
  panel.querySelector('a').href = config.privacyUrl || '/impressum/datenschutz/';
  const settings = document.createElement('button');
  settings.id='sig-statistik-einstellungen'; settings.type='button';
  settings.textContent='Datenschutzeinstellungen';
  settings.setAttribute('aria-controls',panel.id);
  const footer = document.querySelector('footer .copyright') || document.querySelector('footer, [role="contentinfo"]') || document.body;
  footer.append(settings);
  document.body.append(panel);
  function show(open) {
    panel.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
    const value = choice();
    panel.querySelector('.sig-s-status').textContent = value === 'ja' ? 'Aktuelle Auswahl: Statistik erlaubt.'
      : value === 'nein' ? 'Aktuelle Auswahl: nur notwendige Cookies.' : '';
  }
  let returnFocus;
  settings.addEventListener('click', () => {
    returnFocus = settings;
    show(true);
    panel.querySelector('h2').focus();
  });
  let channel;
  try { channel = !demo && window.BroadcastChannel ? new BroadcastChannel('sig-statistik-auswahl') : null; } catch {}
  if (channel) channel.onmessage = () => {sync(); show(!['ja','nein'].includes(choice()));};
  panel.addEventListener('click', e => {
    const next = e.target.closest('[data-choice]')?.dataset.choice;
    if (next !== 'nein' && next !== 'ja') return;
    if (demo) temporaryChoice = next;
    else document.cookie = cookie+'='+next+'; Path=/; Max-Age=15552000; SameSite=Lax'+(location.protocol==='https:' ? '; Secure' : '');
    sync();
    show(false);
    channel?.postMessage('geaendert');
    if (returnFocus) returnFocus.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('pageshow',visibility);
  window.addEventListener('pagehide',() => {recordTime();visibleSince=null;});
  show(!['ja','nein'].includes(choice()));
  sync();
})();
