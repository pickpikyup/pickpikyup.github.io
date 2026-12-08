/*!
 * Clean Blog v1.0.0 (http://startbootstrap.com)
 * Copyright 2015 Start Bootstrap
 * Licensed under Apache 2.0 (https://github.com/IronSummitMedia/startbootstrap/blob/gh-pages/LICENSE)
 */

 /*!
 * Hux Blog v1.6.0 (http://startbootstrap.com)
 * Copyright 2016 @huxpro
 * Licensed under Apache 2.0 
 */

// Tooltip Init
// Unuse by Hux since V1.6: Titles now display by default so there is no need for tooltip
// $(function() {
//     $("[data-toggle='tooltip']").tooltip();
// });


// make all images responsive
/* 
 * Unuse by Hux
 * actually only Portfolio-Pages can't use it and only post-img need it.
 * so I modify the _layout/post and CSS to make post-img responsive!
 */
// $(function() {
//  $("img").addClass("img-responsive");
// });

// responsive tables
$(document).ready(function() {
    var $tables = $(".post-container table").not(".table-responsive table");
    $tables.addClass("table").wrap("<div class='table-responsive'></div>");

    // tell the reader a table can be swiped sideways (only when it overflows)
    // (off-screen tables are not laid out because of `content-visibility: auto`,
    //  so each one is measured when it comes near the viewport)
    function checkOverflow(el) {
        var wide = el.scrollWidth > el.clientWidth + 2,
            $prev = $(el).prev(".table-scroll-hint");
        if (wide && !$prev.length) {
            $(el).before("<small class='table-scroll-hint'>← 左右滑动查看完整表格 →</small>");
        } else if (!wide && $prev.length) {
            $prev.remove();
        }
    }
    var $wrappers = $(".post-container .table-responsive");
    if ($wrappers.length && "IntersectionObserver" in window) {
        var io = new IntersectionObserver(function(entries) {
            entries.forEach(function(e) {
                if (e.isIntersecting) checkOverflow(e.target);
            });
        }, { rootMargin: "300px 0px" });
        $wrappers.each(function() { io.observe(this); });
        var resizeTimer;
        $(window).on("resize orientationchange", function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                $wrappers.each(function() { io.unobserve(this); io.observe(this); });
            }, 200);
        });
    }
});

// tap a post image to view it full screen (tap again for full resolution)
$(document).ready(function() {
    var $imgs = $(".post-container img").filter(function() {
        return !$(this).closest("a").length;
    });
    if (!$imgs.length) return;

    var $viewer = $("<div class='img-viewer' role='dialog' aria-label='image viewer'>" +
            "<button type='button' class='img-viewer-close' aria-label='close'>&times;</button>" +
            "<img alt=''></div>").appendTo("body"),
        $big = $viewer.find("img");

    function close() {
        $viewer.removeClass("open actual");
        $("html").removeClass("img-viewer-lock");
        $big.removeAttr("src");
    }

    $imgs.addClass("zoomable").on("click", function() {
        $big.attr({ src: this.currentSrc || this.src, alt: this.alt || "" });
        $viewer.addClass("open").scrollTop(0).scrollLeft(0);
        $("html").addClass("img-viewer-lock");
    });

    $big.on("click", function(e) {
        e.stopPropagation();
        $viewer.toggleClass("actual");
    });
    $viewer.on("click", close);
    $(document).on("keydown", function(e) {
        if (e.keyCode === 27 && $viewer.hasClass("open")) close();
    });
});

// responsive embed videos
$(document).ready(function() {
    $('iframe[src*="youtube.com"]').wrap('<div class="embed-responsive embed-responsive-16by9"></div>');
    $('iframe[src*="youtube.com"]').addClass('embed-responsive-item');
    $('iframe[src*="vimeo.com"]').wrap('<div class="embed-responsive embed-responsive-16by9"></div>');
    $('iframe[src*="vimeo.com"]').addClass('embed-responsive-item');
});

// Navigation Scripts to Show Header on Scroll-Up
jQuery(document).ready(function($) {
    var MQL = 1170;

    //primary navigation slide-in effect
    if ($(window).width() > MQL) {
        var $nav = $('.navbar-custom'),
            $catalog = $('.side-catalog'),
            headerHeight = $nav.height(),
            bannerHeight = $('.intro-header .container').height(),
            previousTop = 0,
            ticking = false,
            navFixed = false,
            navVisible = false,
            catalogShown = false,
            catalogFixed = null;

        // read scrollTop once per frame and only touch the DOM when the state really changes
        function update() {
            ticking = false;
            var currentTop = window.pageYOffset || document.documentElement.scrollTop;

            if (currentTop < previousTop) {
                //if scrolling up...
                if (currentTop > 0 && navFixed) {
                    if (!navVisible) { $nav.addClass('is-visible'); navVisible = true; }
                } else if (navFixed || navVisible) {
                    $nav.removeClass('is-visible is-fixed');
                    navFixed = navVisible = false;
                }
            } else {
                //if scrolling down...
                if (navVisible) { $nav.removeClass('is-visible'); navVisible = false; }
                if (currentTop > headerHeight && !navFixed) { $nav.addClass('is-fixed'); navFixed = true; }
            }
            previousTop = currentTop;

            //adjust the appearance of side-catalog
            if (!catalogShown) { $catalog.show(); catalogShown = true; }
            var shouldFix = currentTop > (bannerHeight + 41);
            if (shouldFix !== catalogFixed) {
                $catalog.toggleClass('fixed', shouldFix);
                catalogFixed = shouldFix;
            }
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }, { passive: true });
    }
});
