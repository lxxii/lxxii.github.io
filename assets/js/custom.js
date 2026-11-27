/*
 *   Template Name: Euforia - Responsive Vcard Template
 *   Version: 2.0
 *   Author:  Lukasz Lelek
 *   Website: www.ht2.pl
*/

/*
	TABLE CONTENTS
	-------------------------------
           
           - PRELOADER & PAGE TRANSITIONS (requires: functions.js)
           - BLOG MASONRY                 (requires: masonry.pkgd.min.js)
           - ADD NEW STYLE "max-height"   (requires: functions.js)
           - DL-MENU                      (requires: functions.js)
           - LOAD FULL SCREEN IMAGE       (requires: backstretch.min.js)
           - TEXT ROTATOR                 (requires: owl.carousel.min.js)
           - TESTIMONIALS                 (requires: owl-carousel.min.js)
           - PORTFOLIO FILTER CATEGORY    (requires: jquery.shuffle.min.js)
           - PORTFOLIO HOVERDIR           (requires: jquery.hoverdir.js)
           - CONTACT FORM VALID           (requires: functions.js)
           - TOOLTIP                      (requires: bootstrap.min.js)

	------------------------------- 
*/
(function($) {
 "use strict";

    
$(document).ready(function() {

    /*==========================================
       PRELOADER & PAGE TRANSITIONS
       Start the interface when the DOM is ready.
       Do not wait for every image/background resource.
    =====================================================*/

    $("nav").addClass('activ');

    // Reveal the first screen as soon as the DOM is ready.
    $(".preloader").stop(true, true).delay(0).fadeOut(250);

    // Initialize navigation transitions without waiting for window.load.
    PageTransitions.init({
        pages: $('.page-wrapper'),
        menu: 'ul.dl-menu',
        animcursor: 55,
        nextAnimcursor: true
    });

}); // end DOM ready


/*==========================================
   BLOG MASONRY
   Keep layout calculation after images have loaded.
=====================================================*/

$(window).on('load', function() {
    var containerBlog = document.querySelector('.blog-masonry');
    if (containerBlog) {
        new Masonry(containerBlog, {
            itemSelector: '.item',
            columnWidth: containerBlog.querySelector('.item-sizer')
        });
    }
}); // end window load  


$(document).ready(function() {
    
    
    /*==========================================
       ADD NEW STYLE "max-height" (requires: functions.js)
    =====================================================*/
    
    addMenuHeight();
    
    
    /*==========================================
       DL-MENU (requires: functions.js)
    =====================================================*/  
    
    // Initialize once. Re-running _init() on an existing instance would
    // attach duplicate delegated submenu handlers.
    $('#dl-menu').each(function() {
        if (!$.data(this, 'dlmenu')) {
            $(this).dlmenu();
        }
    });

 
    /*==========================================
       LOAD FULL SCREEN IMAGE (requires: backstretch.min.js)
    =====================================================*/
    
    var homeBg = document.querySelector('.home-bg');
    if (homeBg) {       
        $('.home-bg').backstretch("assets/img/bg/1.jpg");     
    }
    


    /*==========================================
       TEXT ROTATOR (requires: owl-carousel.min.js)
     =====================================================*/
    
    $('.rotate-text').owlCarousel({
        loop: true,
        dots: false,
        nav: false,
        margin: 0,
        items: 1,
        autoplay: true,
        autoplayTimeout: 4000,
        autoplayHoverPause: false,
        animateOut: 'slideOutDown',
        //animateIn: 'flipInX'
        animateIn: 'zoomIn'
    });
    
    
     /*==========================================
       TESTIMONIALS (requires: owl-carousel.min.js)
     =====================================================*/
    
    $(".testimonials").owlCarousel({
        //animateOut: "slideOutDown",
        animateIn: "flipInX",
        items:1,
        autoplay:true,
        autoplayTimeout:5000,
        autoplayHoverPause:true,
        smartSpeed:450,
        loop: true,
        dots: false,
        nav: true,
        navContainerClass: "testimonials-owl-nav"
    });  
     
     
   
    /*==========================================
      PORTFOLIO FILTER CATEGORY (requires:functions.js, jquery.shuffle.min.js)
    =====================================================*/
    
    shuffle_init('#portfolio-filter');
     
     
    /*==========================================
       PORTFOLIO HOVERDIR (requires: jquery.hoverdir.js)
     =====================================================*/ 
    
    $('.portfolio-hover > figure').each(function () {
        $(this).hoverdir({hoverDelay: 75 });
    });
   
    
    /*==========================================
       CONTACT FORM VALID (requires: functions.js)
     =====================================================*/
    
    contact_form_validate();
    
    
    /*==========================================
       PARALLAX (requires: functions.js,jquery.stellar.min)
     =====================================================*/
    
    stellar_init('.content');
    
    
    /*==========================================
       TOOLTIP (requires: bootstrap.min.js)
    =====================================================*/
    
    $("body").tooltip({selector: '[data-toggle=tooltip]'});
    
    
   

}); // end document ready


$(window).resize(function() {
    
        
    /*==========================================
       ADD NEW STYLE "max-height" (requires: functions.js)
    =====================================================*/
    addMenuHeight();
    
    
    
}); // end window resize

    
})(jQuery);


/* GLOBAL MOBILE MENU CLICK FALLBACK v2
   Capture the real button click before page-level handlers can cancel it.
   This is shared by all pages and intentionally does not edit HTML files.
*/
(function () {
    'use strict';

    function bindGlobalMobileMenu() {
        if (document.documentElement.dataset.globalMobileMenuBound === '1') return;
        document.documentElement.dataset.globalMobileMenuBound = '1';

        document.addEventListener('click', function (event) {
            var target = event.target;
            var button = target && target.closest
                ? target.closest('nav .menu-button-mobile')
                : null;

            if (!button || window.innerWidth > 991) return;

            var nav = button.closest('nav');
            var menu = nav ? nav.querySelector('.menu-box') : null;
            if (!menu) return;

            event.preventDefault();
            event.stopPropagation();
            if (typeof event.stopImmediatePropagation === 'function') {
                event.stopImmediatePropagation();
            }

            var opening = !menu.classList.contains('dl-show');
            menu.classList.toggle('dl-show', opening);
            button.classList.toggle('close', opening);
            button.setAttribute('aria-expanded', opening ? 'true' : 'false');
        }, true);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindGlobalMobileMenu, { once: true });
    } else {
        bindGlobalMobileMenu();
    }
})();
