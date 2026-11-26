<?php
defined('ABSPATH') || exit;

// BeTheme uses the same WordPress main menu for its header and mobile side menu.
add_filter('wp_nav_menu_main-menu_items', 'sig_anfrage_menulink');

function sig_anfrage_menulink($items) {
    $page = get_page_by_path('geruestanfrage', OBJECT, 'page');
    if (!$page || $page->post_status !== 'publish' || $page->post_password !== '' || !has_shortcode($page->post_content, 'sig_anfrage')) {
        return $items;
    }
    $url = get_permalink($page);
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
