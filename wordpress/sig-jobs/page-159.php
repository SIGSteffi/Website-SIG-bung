<?php
/** Jobs page for SIG Gerüstbau. Header and footer come from the active theme. */
defined('ABSPATH') || exit;
add_action('wp_head', static function () {
    ?>
<style>
    .page-id-159 #Subheader {display:none}
#sig-jobs {color-scheme:light;--navy:#073966;--deep:#102e48;--ink:#172e42;--muted:#425d72;--line:#cbd9e4;--pale:#eaf2f8;--white:#fff}
    #sig-jobs * {box-sizing:border-box}
    #sig-jobs {margin:0;color:var(--ink);background:white;font:1rem/1.58 "Source Sans 3","Segoe UI",Arial,sans-serif}
    #sig-jobs a {color:var(--navy);text-underline-offset:.2em}
    #sig-jobs a:hover,#sig-jobs summary:hover {text-decoration:underline}
    #sig-jobs :focus-visible {outline:3px solid #bc570b;outline-offset:3px}
    #sig-jobs .sig-j-wrap {width:min(calc(100% - 2.5rem),70rem);margin-inline:auto}
    #sig-jobs .sig-j-hero-actions,#sig-jobs .sig-j-job-actions {display:flex;align-items:center}
    #sig-jobs .sig-j-crumb {font-size:.875rem;color:var(--muted);margin:1rem 0}
    #sig-jobs .sig-j-crumb span {margin-inline:.5em}
    #sig-jobs h1,#sig-jobs h2,#sig-jobs h3 {color:var(--deep);line-height:1.13;text-wrap:balance}
    #sig-jobs .sig-j-hero {display:grid;grid-template-columns:1.1fr 1fr;border-top:3px solid var(--navy);background:var(--pale)}
    #sig-jobs .sig-j-intro {padding:clamp(1.5rem,4vw,3.8rem);align-self:center}
    #sig-jobs h1 {margin:0 0 1rem;font-size:clamp(2.35rem,4.4vw,4rem);font-weight:700;letter-spacing:-.045em}
    #sig-jobs .sig-j-intro p {margin:0;max-width:38ch;color:var(--muted);font-size:clamp(1rem,1.5vw,1.14rem)}
    #sig-jobs .sig-j-hero-actions,#sig-jobs .sig-j-job-actions {gap:.6rem 1rem;flex-wrap:wrap;margin-top:1.35rem}
    #sig-jobs .sig-j-button {display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.6rem 1rem;border-radius:4px;background:var(--navy);color:white;font-weight:650;text-decoration:none}
    #sig-jobs .sig-j-button:hover {background:#0d4c7f;text-decoration:underline}
    #sig-jobs .sig-j-hero figure {position:relative;margin:0;min-height:15rem;overflow:hidden}
    #sig-jobs .sig-j-hero figure img {position:absolute;width:100%;height:100%;object-fit:cover;object-position:center 19%}
    #sig-jobs .sig-j-hero figcaption {position:absolute;bottom:0;right:0;background:#112c44e8;color:white;padding:.3rem .7rem;font-size:.8rem}
    #sig-jobs .sig-j-jobs {padding:clamp(2rem,4vw,3.5rem) 0}
    #sig-jobs .sig-j-jobs>h2,#sig-jobs .sig-j-contact h2 {margin:0 0 1.15rem;font-size:clamp(1.6rem,2.7vw,2.15rem);letter-spacing:-.025em}
    #sig-jobs .sig-j-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.2rem;align-items:start}
    #sig-jobs article {border:1px solid var(--line);border-top:3px solid #567d9d;padding:clamp(1.15rem,2.4vw,1.8rem);border-radius:3px}
    #sig-jobs h3 {margin:.2rem 0 .65rem;font-size:clamp(1.35rem,2.25vw,1.65rem)}
    #sig-jobs article p {margin:0 0 .8rem}
    #sig-jobs .sig-j-job-list {padding-left:1.25rem}
    #sig-jobs .sig-j-job-list li {margin:.18rem 0}
    #sig-jobs .sig-j-summary {color:var(--muted)}
    #sig-jobs .sig-j-details {margin-top:1.1rem;border-block:1px solid var(--line)}
    #sig-jobs summary {cursor:pointer;color:var(--navy);font-weight:650;padding:.75rem 0}
    #sig-jobs h4 {margin:1rem 0 .25rem;font-size:1rem}
    #sig-jobs .sig-j-details ul {padding-left:1.2rem;margin:.25rem 0 1rem}
    #sig-jobs .sig-j-contact {border-block:1px solid var(--line);background:var(--pale);padding:2rem 0}
    #sig-jobs .sig-j-contact .sig-j-wrap {display:flex;justify-content:space-between;align-items:start;gap:1.3rem;flex-wrap:wrap}
    #sig-jobs address {font-style:normal;color:var(--muted)}
    #sig-jobs .sig-j-contact p {margin:0}
    #sig-jobs .sig-j-contact a {display:inline-flex;align-items:center;min-height:44px;font-size:1.08rem;font-weight:650}
    @media(max-width:45rem){
      #sig-jobs .sig-j-wrap {width:min(calc(100% - 2rem),70rem)}
      #sig-jobs .sig-j-hero,#sig-jobs .sig-j-grid {grid-template-columns:1fr}
      #sig-jobs .sig-j-hero figure {min-height:0;aspect-ratio:2.45}
      #sig-jobs .sig-j-hero figure img {object-position:center 14%}
      #sig-jobs .sig-j-intro {padding:1.35rem}
      #sig-jobs .sig-j-hero-actions {margin-top:1rem}
      #sig-jobs .sig-j-contact .sig-j-wrap {display:block}#sig-jobs .sig-j-contact address {margin-top:1rem}
    }
    #sig-jobs .sig-j-wrap {float:none;clear:both}
    #sig-jobs ul {list-style:disc outside}
    #sig-jobs li {color:inherit}
    #sig-jobs h1,#sig-jobs h2,#sig-jobs h3,#sig-jobs h4 {font-family:inherit}
    #sig-jobs #stellen,#sig-jobs #kontakt {scroll-margin-top:6rem}
</style>
    <?php
}, 99);
get_header();
?>
<div id="Content"><main id="sig-jobs" tabindex="-1">
<div class="sig-j-wrap">
      <p class="sig-j-crumb"><a href="<?php echo esc_url(home_url('/')); ?>">Startseite</a><span aria-hidden="true">/</span>Jobs</p>
      <section class="sig-j-hero" aria-labelledby="jobtitel"><div class="sig-j-intro">
        <h1 id="jobtitel">Jobs im Gerüstbau</h1>
        <p>Ob auf dem Gerüst, im Lager oder in der Bauleitung – verstärken Sie unser Team in Niederzimmern. Unsere Baustellen liegen in Thüringen.</p>
        <div class="sig-j-hero-actions"><a class="sig-j-button" href="#stellen">Stellen ansehen <span aria-hidden="true">&nbsp;↓</span></a><a href="tel:+493620352118">036203 52118</a></div>
      </div><figure><img src="<?php echo esc_url(content_url('/uploads/2018/03/Schloss-Altenstein-768x1024.jpg')); ?>" width="768" height="1024" alt="Mehrstöckiges Fassadengerüst am Schloss Altenstein"><figcaption>Schloss Altenstein</figcaption></figure></section>
      <section id="stellen" class="sig-j-jobs" aria-labelledby="stellen-titel">
        <h2 id="stellen-titel">Unsere Stellenangebote</h2>
        <div class="sig-j-grid">
          <article><h3>Gerüstbau und Lager</h3>
            <ul class="sig-j-job-list"><li>Gerüstbau-Kolonnenführer (m/w/d)</li><li>Gerüstbauer (m/w/d)</li><li>Komplette Kolonne (m/w/d)</li><li>Lagerist/Kraftfahrer C/CE (m/w/d)</li></ul>
            <details class="sig-j-details"><summary>Ihr Profil und unser Angebot</summary>
              <h4>Das bringen Sie mit</h4><ul><li>Erfahrung im Gerüstbau</li><li>Teamfähigkeit und Zuverlässigkeit</li><li>Unternehmerisches Denken</li><li>Führerschein der Klasse C/CE</li></ul>
              <h4>Das bieten wir Ihnen</h4><ul><li>Abwechslungsreiche Tätigkeit und Einsätze in Thüringen</li><li>Übertarifliche Bezahlung</li><li>Unbefristeter Arbeitsvertrag</li></ul>
            </details>
            <div class="sig-j-job-actions"><a class="sig-j-button" href="mailto:info@siggeruestbau.de?subject=Bewerbung%20%E2%80%93%20Ger%C3%BCstbau%20und%20Lager">Per E-Mail bewerben</a></div>
          </article>
          <article><h3>Bauleiter Gerüstbau (m/w/d)</h3>
            <p class="sig-j-summary">Zum nächstmöglichen Zeitpunkt suchen wir Verstärkung für die Bauleitung. Sie leiten unsere Baustellen eigenständig, koordinieren Gerüstbauarbeiten und Personal und begleiten die Projekte von der Kalkulation bis zur Abrechnung.</p>
            <details class="sig-j-details"><summary>Aufgaben, Profil und unser Angebot</summary>
              <h4>Ihre Aufgaben</h4><ul><li>Organisatorische und technische Baustellenleitung</li><li>Kalkulation und Nachkalkulation</li><li>Koordination der Gerüstbauarbeiten und des Personals</li><li>Baubesprechungen, Aufmaß und Abrechnung</li></ul>
              <h4>Das bringen Sie mit</h4><ul><li>Fachspezifische Ausbildung und Kenntnis der Anforderungen auf Baustellen</li><li>Teamfähigkeit und Zuverlässigkeit</li><li>Analytisches Denken und Freude am Umgang mit Menschen</li></ul>
              <h4>Das bieten wir Ihnen</h4><ul><li>Gründliche Einarbeitung und eine verantwortungsvolle Position im Mittelstand</li><li>Anspruchsvolle Projekte in Thüringen</li><li>Übertarifliche Bezahlung</li><li>Firmenfahrzeug zur privaten Nutzung</li><li>Langfristige Zusammenarbeit mit Entwicklungsmöglichkeiten</li></ul>
            </details>
            <div class="sig-j-job-actions"><a class="sig-j-button" href="mailto:info@siggeruestbau.de?subject=Bewerbung%20%E2%80%93%20Bauleitung%20Ger%C3%BCstbau">Per E-Mail bewerben</a></div>
          </article>
        </div>
      </section>
    </div>
    <section class="sig-j-contact" id="kontakt"><div class="sig-j-wrap"><div><h2>Fragen zur Bewerbung?</h2><p>Rufen Sie uns an oder schreiben Sie uns.</p><a href="tel:+493620352118">036203 52118</a><br><a href="mailto:info@siggeruestbau.de">info@siggeruestbau.de</a></div>
      <address><strong>SIG Gerüstbau GmbH</strong><br>Am Stausee 1<br>99428 Grammetal, OT Niederzimmern</address></div></section>
</main></div>
<?php get_footer();
