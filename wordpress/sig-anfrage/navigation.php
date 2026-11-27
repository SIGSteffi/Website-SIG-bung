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
        #Content .sig-start-anfrage a {display:inline-flex;align-items:center;gap:.8em;min-height:48px;
            box-sizing:border-box;padding:10px 22px;border:2px solid white;border-radius:6px;
            background:#08395f;color:white;font-family:inherit;font-size:18px;
            font-weight:700;line-height:1.25;text-decoration:none;box-shadow:0 2px 8px #0005}
        #Content .sig-start-anfrage a:hover {background:#125878}
        #Content .sig-start-anfrage a:focus-visible {outline:3px solid #092c48;outline-offset:3px}
        #start .image_wrapper:has(> .sig-start-anfrage) {position:relative}
        #start .sig-start-anfrage {position:absolute;z-index:2;top:clamp(52px,6vw,88px);
            left:clamp(16px,3vw,40px);margin:0;padding:0}
        @media (max-width:767px) {
            .sig-start-anfrage {padding-top:12px}
            #start .sig-start-anfrage {top:auto;bottom:12px;left:12px}
        }
    </style>
    <div class="sig-start-anfrage"><a href="<?php echo esc_url($url); ?>">Gerüst anfragen <span aria-hidden="true">→</span></a></div>
    <?php
    // The server-rendered link also works when the homepage image or JavaScript is unavailable.
    add_action('wp_footer', 'sig_anfrage_im_startbild');
}

function sig_anfrage_im_startbild() {
    ?>
    <script>
        (() => {
            const link = document.querySelector('.sig-start-anfrage');
            const picture = document.querySelector('#start .image_wrapper');
            if (link && picture) picture.appendChild(link);
        })();
    </script>
    <?php
}
