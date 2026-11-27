/*-----------------------------------------------------/
 * 
 *   Styles Switcher
 * 
 *   Template Name: Euforia - Responsive Vcard Template
 *   Version: 1.2
 *   Author:  Lukasz Lelek (http://smq.ht2.pl)
 *   
------------------------------------------------------*/



// 全站主题设置：使用 localStorage 保存，跨页面、刷新后继续生效。
var SITE_THEME_STORAGE_KEY = 'siteThemeSettingsV1';
function siteThemeRead() {
    try { return JSON.parse(localStorage.getItem(SITE_THEME_STORAGE_KEY) || '{}') || {}; }
    catch (e) { return {}; }
}
function siteThemeSave(name, value) {
    try {
        var settings = siteThemeRead();
        settings[name] = value;
        localStorage.setItem(SITE_THEME_STORAGE_KEY, JSON.stringify(settings));
    } catch (e) { /* 浏览器禁用存储时仍允许当前页面切换 */ }
}

jQuery(document).ready(function($) {
    "use strict";
    
    // 页面加载时立即恢复之前保存的主题
    siteThemeApplySaved();
    
    // Resolve shared assets relative to this script, not the current URL.
    var scriptNode = document.currentScript;
    var scriptUrl = scriptNode && scriptNode.src ? scriptNode.src : (window.location.origin + '/assets/style-switcher/style-switcher.js');
    var assetBase = new URL('.', scriptUrl);
    var switcherCssUrl = new URL('style-switcher.css', assetBase).href;
    var switcherHtmlUrl = new URL('style-switcher.html', assetBase).href;

    if (!$('link[data-site-style-switcher="1"]').length) {
        $('<link>', { rel: 'stylesheet', href: switcherCssUrl, 'data-site-style-switcher': '1' }).appendTo('head');
    }

    var $host = $('#style-switcher');
    if (!$host.length) $host = $('<div id="style-switcher"></div>').appendTo('body');

    // Avoid duplicate requests/instances if the script is accidentally included twice.
    if ($host.data('siteSwitcherLoaded')) return;
    $host.data('siteSwitcherLoaded', true);

    $host.load(switcherHtmlUrl, function(response, status) {
        if (status !== 'success') {
            $host.removeData('siteSwitcherLoaded');
            return;
        }
        var $panel = $host.find('.style-switcher').first();
        var $toggle = $host.find('.icon-switcher').first();
        $toggle.attr({ role: 'button', tabindex: '0', 'aria-label': '打开或关闭样式切换器', 'aria-expanded': 'false' });

        // 面板 HTML 加载完成后同步一次已保存的选项高亮
        siteThemeApplySaved();

        var mobileMode = window.matchMedia('(hover: none), (pointer: coarse)').matches;
        var historyAdded = false;

        function togglePanel(force) {
            var open = typeof force === 'boolean'
                ? force
                : !$panel.hasClass('is-open');

            $panel.toggleClass('is-open', open);
            $toggle.attr('aria-expanded', open ? 'true' : 'false');

            // 手机端打开面板时，添加一条浏览器历史记录
            if (mobileMode && open && !historyAdded) {
                history.pushState({ styleSwitcher: true }, '', location.href);
                historyAdded = true;
            }

            // 手动关闭时，清理刚才添加的历史记录
            else if (mobileMode && !open && historyAdded) {
                historyAdded = false;
                history.back();
            }
        }

        // 浏览器返回键（或系统侧滑返回）关闭面板
        $(window).off('popstate.siteStyleMobile');
        $(window).on('popstate.siteStyleMobile', function() {
            if (historyAdded) {
                historyAdded = false;
                togglePanel(false);
            }
        });

        // 1. 点击图标切换开关
        $toggle.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            togglePanel();
        });

        $toggle.on('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePanel();
            }
            if (e.key === 'Escape') togglePanel(false);
        });

        $(document).on('keydown.siteStyleSwitcher', function(e) {
            if (e.key === 'Escape') togglePanel(false);
        });

        // 2. 点击面板外部空白处关闭
        $(document).off('click.siteStyleSwitcherOutside touchstart.siteStyleSwitcherOutside');
        $(document).on('click.siteStyleSwitcherOutside touchstart.siteStyleSwitcherOutside', function(e) {
            if ($panel.hasClass('is-open') && !$(e.target).closest('.style-switcher').length) {
                togglePanel(false);
            }
        });

        // 3. 手机端在面板上右滑关闭
        var touchStartX = 0;
        var touchStartY = 0;
        $panel.on('touchstart', function(e) {
            if (e.originalEvent.touches && e.originalEvent.touches.length === 1) {
                touchStartX = e.originalEvent.touches[0].clientX;
                touchStartY = e.originalEvent.touches[0].clientY;
            }
        });

        $panel.on('touchend', function(e) {
            if (!$panel.hasClass('is-open') || !e.originalEvent.changedTouches || !e.originalEvent.changedTouches.length) return;
            var deltaX = e.originalEvent.changedTouches[0].clientX - touchStartX;
            var deltaY = e.originalEvent.changedTouches[0].clientY - touchStartY;
            if (deltaX > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
                togglePanel(false);
            }
        });
    });

    // animate page transitions
    $host.on("change", "form .page-transitions", function () {
        var x = $(this).val();
        siteThemeSave('pageTransition', x);
        --x;
        if (window.PageTransitions && PageTransitions.updateAnimcursor) PageTransitions.updateAnimcursor(x);
    });

    // update portfolio padding
    $host.on("change", "form .pf-margin", function () {
        var v = $(this).val();
        siteThemeSave('portfolioMargin', v);
        $(".portfolio-colum")
            .removeClass('portfolio-nopadding portfolio-padding1 portfolio-padding2 portfolio-padding3 portfolio-padding4 portfolio-padding5 portfolio-padding6 portfolio-padding8 portfolio-padding10 portfolio-padding15 portfolio-padding20')
            .addClass(v);
        var $portfolio_grid = $('.portfolio-colum');
        if ($portfolio_grid.length && $.fn.shuffle) $portfolio_grid.shuffle('update');
    });
});

function switcher_pt_autonext(v) {
        siteThemeSave('ptAutonext', v);
        if(v === 'true'){
            PageTransitions.updateNextAnimcursor(true);
        }else {
            PageTransitions.updateNextAnimcursor(false);
        }       
        switcher_panel_activ('pt-autonext',v); 
}

function switcher_color(v) {
        siteThemeSave('color', v);
        if(document.querySelector('link[rel="stylesheet/less"]')) {
            // EDIT TO LESS 
            less.modifyVars({'@color-default': '@color-'+v});   
        } else {
            // EDIT TO CSS
            $("#site-theme-color").remove();
            $("head").append('<link id="site-theme-color" rel="stylesheet" href="https://cdn.jsdelivr.net/gh/lxxii/lxxii.github.io@latest/assets/css/theme-' + v + '.css">');
            //$("link#style-color").attr("href", "https://cdn.jsdelivr.net/gh/lxxii/lxxii.github.io@latest/assets/css/theme-" + v + ".css");  
        }
        switcher_panel_activ('color-selector','bg-'+v); 

        // 新增联动：切换主题色时，自动解除 RGB 锁定，让 Logo 跟着新主题变色
        reset_logo_color();
}

function switcher_bg_nav(v) {
        siteThemeSave('navBackground', v);
        $("nav").attr('class','activ '+v);
               
        switcher_panel_activ('bg-nav',v);  
}

function switcher_bg_page(v) {
        siteThemeSave('pageBackground', v);
        $(".page-wrapper")
                .removeClass('page-white')
                .removeClass('page-dark')
                .removeClass('page-gray-light')
                .removeClass('page-metalic')
                .addClass(v);
        switcher_panel_activ('bg-page',v); 
}

function switcher_logo(v) {
    siteThemeSave('logoStyle', v);
    $(".logo")
        .removeClass('logo-v1')
        .removeClass('logo-v2')
        .addClass('logo-' + v)
        .css('background-color', ''); // 清除可能残留的行内背景色，完全交还给原主题 CSS 控制
    switcher_panel_activ('logo_box', v);       
}

function switcher_logo_color(v) {
    // 仅当颜色值为 'auto' 或为空时，恢复 Logo 自动跟随主题；支持 CSS 颜色名称及 HEX/RGB 颜色值
    if (!v || v === 'auto') {
        reset_logo_color();
        return;
    }

    // 保存当前 RGB 色值
    siteThemeSave('logoColor', v);
    
    // 实时改变 SVG 图标颜色（锁定自定义色）
    $(".logo-img, .logo-svg").css("color", v);
    $(".logo-svg path, .logo-svg rect, .logo-svg circle, .logo-svg polygon").attr("fill", v);
    
    // 同步更新拾色器方块颜色与右侧色值文字
    if ($("#logo_rgb_picker").length) {
        $("#logo_rgb_picker").val(v);
    }
    if ($("#logo_rgb_text").length) {
        $("#logo_rgb_text").text(v);
    }
}

function reset_logo_color() {
    siteThemeSave('logoColor', 'auto');

    // 1. 清除行内 color，恢复读取主题 CSS 的文字/图标颜色
    $(".logo-img, .logo-svg").css("color", "");
    
    // 2. 关键修复：不要 removeAttr("fill")，而是改为 currentColor，让 SVG 自动跟随主题色！
    $(".logo-svg path, .logo-svg rect, .logo-svg circle, .logo-svg polygon").attr("fill", "currentColor");

    if ($("#logo_rgb_text").length) {
        $("#logo_rgb_text").text("跟随主题");
    }
}

function switcher_menu_activ(v) {
        siteThemeSave('menuActive', v);
        $(".dl-menu")
                .removeClass('menu-active-v1')
                .removeClass('menu-active-v2')
                .removeClass('menu-active-v3')
                .addClass(v);
        switcher_panel_activ('menu_active',v); 
}

function switcher_menu_hover(v) {
        siteThemeSave('menuHover', v);
        $(".dl-menu")
                .removeClass('menu-hover-v1 menu-hover-v2 menu-hover-v3')
                .addClass(v);
        switcher_panel_activ('menu_hover',v); 
}

function switcher_menu_text_pos(v) {
        siteThemeSave('menuTextPosition', v);
        $(".dl-menu")
                .removeClass('menu-left')
                .removeClass('menu-right')
                .removeClass('menu-center')
                .addClass(v);
        switcher_panel_activ('menu_text_pos',v); 
}

function switcher_menu_text_weight(v) {
        siteThemeSave('menuTextWeight', v);
        $(".dl-menu")
                .removeClass('menu-weight300')
                .removeClass('menu-weight400')
                .removeClass('menu-weight700')
                .removeClass('menu-weight900')
                .addClass(v);
        switcher_panel_activ('menu_text_weight',v); 
}

function switcher_socialicon(v) {
        siteThemeSave('socialIcon', v);
        $("footer ul.social-icons")
                .removeClass('social-v1')
                .removeClass('social-v2')
                .removeClass('social-v3')
                .addClass(v);
        switcher_panel_activ('socialicon',v);   
}

function switcher_panel_activ(box,param) {
   
    $(".box-switcher."+box+" a").removeClass('active');
    $(".box-switcher."+box+" ."+param).addClass('active'); 
    
} 



function switcher_pf_hover(v) {
        siteThemeSave('portfolioHover', v);
        $(".portfolio-hover")
                .removeClass('hover-v1')
                .removeClass('hover-v2')
                .addClass(v);
        switcher_panel_activ('portfolio-hover',v);   
}
function switcher_pf_hover2(v) {
        siteThemeSave('portfolioHoverColor', v);
        $(".portfolio-hover")
                .removeClass('hover-white')
                .removeClass('hover-default')
                .addClass(v);
        switcher_panel_activ('portfolio-hover2',v);   
}
function switcher_pf_hover3(v) {
        siteThemeSave('portfolioHoverScale', v);
        $(".portfolio-hover")
                .removeClass('hover-scale')
                .addClass(v);
        switcher_panel_activ('portfolio-hover3',v);   
}



// 在每个页面加载时恢复用户上次选择的设置。
function siteThemeApplySaved() {
    var s = siteThemeRead();
    if (s.color) switcher_color(s.color);
    if (s.navBackground) switcher_bg_nav(s.navBackground);
    if (s.pageBackground) switcher_bg_page(s.pageBackground);
    if (s.logoStyle) switcher_logo(s.logoStyle);
    if (s.logoColor) switcher_logo_color(s.logoColor);
    if (s.menuActive) switcher_menu_activ(s.menuActive);
    if (s.menuHover) switcher_menu_hover(s.menuHover);
    if (s.menuTextPosition) switcher_menu_text_pos(s.menuTextPosition);
    if (s.menuTextWeight) switcher_menu_text_weight(s.menuTextWeight);
    if (s.socialIcon) switcher_socialicon(s.socialIcon);
    if (s.portfolioHover) switcher_pf_hover(s.portfolioHover);
    if (s.portfolioHoverColor) switcher_pf_hover2(s.portfolioHoverColor);
    if (s.portfolioHoverScale) switcher_pf_hover3(s.portfolioHoverScale);
    if (s.ptAutonext && window.PageTransitions) switcher_pt_autonext(s.ptAutonext);
    if (s.portfolioMargin) {
        jQuery('.portfolio-colum').removeClass('portfolio-nopadding portfolio-padding1 portfolio-padding2 portfolio-padding3 portfolio-padding4 portfolio-padding5 portfolio-padding6 portfolio-padding8 portfolio-padding10 portfolio-padding15 portfolio-padding20').addClass(s.portfolioMargin);
        if (jQuery.fn.shuffle && jQuery('.portfolio-colum').length) jQuery('.portfolio-colum').shuffle('update');
    }
    if (s.pageTransition && window.PageTransitions && PageTransitions.updateAnimcursor) {
        var n = parseInt(s.pageTransition, 10) - 1;
        if (!isNaN(n)) PageTransitions.updateAnimcursor(n);
    }
}
