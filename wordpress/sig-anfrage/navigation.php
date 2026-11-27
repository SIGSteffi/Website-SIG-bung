<?php
defined('ABSPATH') || exit;

// BeTheme uses the same WordPress main menu for its header and mobile side menu.
add_filter('wp_nav_menu_main-menu_items', 'sig_anfrage_menulink');

function sig_anfrage_zielseite() {
    $page = get_page_by_path('geruestanfrage', OBJECT, 'page');
    if (!$page || $page->post_status !== 'publish' || $page->post_password !== '' || !has_shortcode($page->post_content, 'sig_anfrage')) {
        return null;
    }
    return $page;
}

function sig_anfrage_menulink($items) {
    $page = sig_anfrage_zielseite();
    $url = $page ? get_permalink($page) : false;
    if (!$url) {
        return $items;
    }

    $links = new WP_HTML_Tag_Processor($items);
    $targets = [untrailingslashit($url), untrailingslashit(wp_make_link_relative($url))];
    while ($links->next_tag('a')) {
        $href = $links->get_attribute('href');
        if (is_string($href) && in_array(untrailingslashit($href), $targets, true)) {
            return $items;
        }
    }
    $current = is_page($page->ID);
    return $items . sprintf('<li class="menu-item menu-item-type-post_type menu-item-object-page%s"><a href="%s"%s><span>Anfrage stellen</span></a></li>',
        $current ? ' current-menu-item current_page_item' : '', esc_url($url), $current ? ' aria-current="page"' : '');
}

add_action('mfn_before_content', 'sig_anfrage_startknopf');

function sig_anfrage_startknopf() {
    if (!is_front_page()) {
        return;
    }
    $page = sig_anfrage_zielseite();
    $url = $page ? get_permalink($page) : false;
    if (!$url) {
        return;
    }
    ?>
    <style>
        .sig-start-anfrage {max-width:1200px;margin:0 auto;padding:160px 20px 12px;box-sizing:border-box}
        #Content a.sig-anfrage-button {display:inline-flex;align-items:center;justify-content:center;gap:.8em;min-height:48px;
            box-sizing:border-box;padding:10px 22px;border:2px solid white;border-radius:6px;
            background:#08395f;color:white;font-family:inherit;font-size:18px;
            font-weight:700;line-height:1.25;text-decoration:none;box-shadow:0 2px 8px #0005}
        #Content a.sig-anfrage-button:hover {background:#125878}
        #Content a.sig-anfrage-button:focus-visible {outline:3px solid #092c48;outline-offset:3px}
        .sig-kontakt-anfrage {padding:16px;text-align:center}
        #contact .sig-kontakt-anfrage {padding:16px 0 0}
        #contact .sig-anfrage-button {width:100%}
        #start .image_wrapper:has(> .sig-start-anfrage) {position:relative}
        #start .sig-start-anfrage {position:absolute;z-index:2;top:clamp(52px,6vw,88px);
            left:clamp(16px,3vw,40px);margin:0;padding:0}
        @media (max-width:767px) {
            .sig-start-anfrage {padding-top:12px}
            #start .sig-start-anfrage {top:auto;bottom:12px;left:12px}
        }
    </style>
    <div class="sig-start-anfrage"><?php sig_anfrage_button($url); ?></div>
    <?php
    // The server-rendered link also works when the homepage image or JavaScript is unavailable.
    add_action('mfn_after_content', static function () use ($url) {
        echo '<div class="sig-kontakt-anfrage">';
        sig_anfrage_button($url);
        echo '</div>';
    });
    add_action('wp_footer', 'sig_anfrage_buttons_platzieren');
}

function sig_anfrage_button($url) {
    printf('<a class="sig-anfrage-button" href="%s">Gerüst anfragen <span aria-hidden="true">→</span></a>', esc_url($url));
}

function sig_anfrage_buttons_platzieren() {
    ?>
    <script>
        (() => {
            const link = document.querySelector('.sig-start-anfrage');
            const picture = document.querySelector('#start .image_wrapper');
            if (link && picture) picture.appendChild(link);
            const contactLink = document.querySelector('.sig-kontakt-anfrage');
            const contactDetails = document.querySelector('#contact .get_in_touch_wrapper');
            if (contactLink && contactDetails) contactDetails.appendChild(contactLink);
        })();
    </script>
    <?php
}
