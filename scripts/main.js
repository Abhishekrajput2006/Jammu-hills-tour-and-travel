jQuery(function($){
    "use strict";

    var SLZ = window.SLZ || {};


    /*=======================================
    =             MAIN FUNCTION             =
    =======================================*/

    SLZ.mainFunction = function(){

        var header_height = $('header').height();
        var tabBtn_height = $('.tab-search .nav-tabs .tab-btn-wrapper').height();
        $('.page-banner').css('top',header_height*(-1));
        $('.page-banner').css('margin-bottom',header_height*(-1) - tabBtn_height);

        //slide special offer
        $('.special-offer-list').slick({
            infinite: true,
            slidesToShow: 4,
            slidesToScroll: 4,
            speed: 2000,
            dots: false,
            responsive: [
                {
                    breakpoint: 1025,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3,
                        autoplay: true,
                        autoplaySpeed: 5000,
                        dots: true,
                        arrows: false
                    }
                },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2,
                        autoplay: true,
                        autoplaySpeed: 5000,
                        dots: true,
                        arrows: false
                    }
                },
                {
                    breakpoint: 481,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        autoplay: true,
                        autoplaySpeed: 5000,
                        dots: true,
                        arrows: false
                    }
                }
            ]
        });
        // ----------------------- WOW-JS --------------------------- //
        new WOW().init();
        // ----------------------- SELECTBOX --------------------------- //
        // change style for select box
        $(".selectbox").selectbox();

        // ----------------------- CLOSE DATEPICKER --------------------------- //
        $('.sbHolder').on('click', function(event){
            $('.input-daterange .tb-input, .date .tb-input').datepicker('hide');
        });

        $('body').on('click', function(event){
            if ( $('.sbHolder').has(event.target).length === 0 && !$('.sbHolder').is(event.target)) {
                $(".selectbox").selectbox('close');
            }
        });


        /*Book tour hotel datepicker*/
        if($(".find-hotel-widget .tb-input").length) {
            // DATE PICKER
            $('.input-daterange, .date .tb-input').datepicker({
                format: 'mm/dd/yy',
                maxViewMode: 0,
                autoclose: true
            });
        }
    };
    /*=======================================
    =           END MAIN FUNCTION           =
    =======================================*/


    /*=======================================
    =            HEADER & FOOTER            =
    =======================================*/
    SLZ.header_footerFunction = function() {

        // Show dropdown language on topbar
        $('.dropdown-text').on('click', function(){
            if ($(this).parent().find(".dropdown-topbar").hasClass('hide') === false) {
                $(this).parent().find(".dropdown-topbar").addClass('hide');
                $('.dropdown-topbar').addClass('hide');
            }
            else {
                $('.dropdown-topbar').addClass('hide');
                $(this).parent().find(".dropdown-topbar").removeClass('hide');
            }
        });
        $('body').on('click', function(event){
            if ( $('.dropdown-text').has(event.target).length === 0 && !$('.dropdown-text').is(event.target)) {
                $('.dropdown-topbar').addClass('hide');
            }
        });

        // ----------------------- BACK TOP --------------------------- //
        $('#back-top .link').on('click', function () {
            $('body,html').animate({
                scrollTop: 0
            }, 600);
            return false;
        });

        // ----------------------- SCROLL (single passive, rAF-throttled handler) --------------------------- //
        var $win = $(window);
        var $backLink = $('#back-top .link');
        var $headerMain = $('.header-main');
        var $navSearch = $('.nav-search');
        var winH = $win.height();
        var isDesktop = $win.width() > 768;
        var lastScroll = 50;
        var ticking = false;

        $win.on('resize', function () { winH = $win.height(); });

        function onScroll() {
            ticking = false;
            var st = window.pageYOffset || document.documentElement.scrollTop || 0;

            $backLink.toggleClass('show-btn', st > winH);

            if (!isDesktop) {
                // Close the mobile drawer on scroll. The header itself stays stable.
                if ($('body').hasClass('show-nav')) {
                    $('body').removeClass('show-nav');
                    $('.hamburger-menu-wrapper').removeClass('open');
                    $('.menu-mobile .dropdown-menu').removeClass('dropdown-focus');
                    $('.menu-mobile .icons-dropdown').removeClass('active');
                }
                $headerMain.removeClass('header-fixed hide-menu');
                return;
            }

            $headerMain.toggleClass('header-fixed', st > winH);

            if (st > lastScroll) {
                $headerMain.addClass('hide-menu');
                if (!$navSearch.hasClass('hide')) { $navSearch.addClass('hide'); }
            } else if (st < lastScroll) {
                $headerMain.removeClass('hide-menu');
            }

            if (st <= 200) {
                $headerMain.removeClass('hide-menu');
            } else if (st < winH && st > 0) {
                $headerMain.addClass('hide-menu');
            }
            lastScroll = st;
        }

        function requestTick() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(onScroll);
            }
        }
        window.addEventListener('scroll', requestTick, { passive: true });
        $win.on('load', onScroll);

        //js for menu PC
        if (isDesktop){

            // show menu for homepage 03 when click btn-menu
            $('.btn-menu').on('click', function(){
                $('.header-main').toggleClass('show-menu');
            });

            // Show - hide box search on menu
            $('.button-search').on('click', function () {
                $('.nav-search').toggleClass('hide');
            });

            //hide box seach when click outside
            $('body').on('click', function (event) {
                if ($('.button-search').has(event.target).length === 0 && !$('.button-search').is(event.target) && $('.nav-search').has(event.target).length === 0 && !$('.nav-search').is(event.target)) {
                    if ($('.nav-search').hasClass('hide') === false) {
                        $('.nav-search').toggleClass('hide');
                    }
                }
            });
        }

        // js show menu when screen < 1024px
        $('.hamburger-menu').on('click', function(){
            $('.hamburger-menu-wrapper').toggleClass('open');
            $('body').toggleClass('show-nav');
        });

        // Mobile drawer close button
        $('.mobile-menu-close').on('click', function(){
            $('body').removeClass('show-nav');
            $('.hamburger-menu-wrapper').removeClass('open');
            $('.menu-mobile .dropdown-menu').removeClass('dropdown-focus');
            $('.menu-mobile .icons-dropdown').removeClass('active');
        });

        // Mobile dropdowns: delegated click handler so every page/menu instance works reliably.
        $(document).off('click.mobileDropdown', '.menu-mobile .nav-links > .dropdown > .icons-dropdown')
          .on('click.mobileDropdown', '.menu-mobile .nav-links > .dropdown > .icons-dropdown', function(e){
              e.preventDefault();
              e.stopPropagation();
              var $item = $(this).closest('.dropdown');
              var $menu = $item.children('.dropdown-menu').first();
              var opening = !$menu.hasClass('dropdown-focus');
              // Close every other top-level dropdown first, including any inline display state.
              $('.menu-mobile .nav-links > .dropdown > .dropdown-menu')
                  .removeClass('dropdown-focus')
                  .css('display','');
              $('.menu-mobile .nav-links > .dropdown > .icons-dropdown').removeClass('active');
              if (opening) {
                  $menu.addClass('dropdown-focus').css('display','block');
                  $(this).addClass('active');
              }
          });

        $(document).off('click.mobileSubDropdown', '.menu-mobile .dropdown-submenu .icons-dropdown')
          .on('click.mobileSubDropdown', '.menu-mobile .dropdown-submenu .icons-dropdown', function(e){
              e.preventDefault();
              e.stopPropagation();
              $(this).parent().find('.dropdown-menu-2:first').toggleClass('dropdown-focus');
              $(this).toggleClass('active');
          });

        // Slide logo on footer
        $('.slide-logo-wrapper').slick({
            infinite: true,
            slidesToShow: 6,
            slidesToScroll: 6,
            autoplay: true,
            autoplaySpeed: 1,
            speed: 8000,
            arrows: false,
            pauseOnHover: false,
            responsive: [
                {
                    breakpoint: 769,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 481,
                    settings: {
                        slidesToShow: 3,
                         speed: 5000
                    }
                },
                {
                    breakpoint: 381,
                    settings: {
                        slidesToShow: 2

                    }
                }
            ]
        });
    };

    /*=======================================
    =         END HEADER & FOOTER           =
    =======================================*/



    /*======================================
    =            INIT FUNCTIONS            =
    ======================================*/

    $(document).ready(function(){
        SLZ.header_footerFunction();
        SLZ.mainFunction();
    });

    $(window).on('load', function() {

        if($(window).width() < 768) {
            setTimeout(function () {
                var header_height = $('header').height();
                var tabBtn_height = $('.tab-search .nav-tabs .tab-btn-wrapper').height();
                console.log(tabBtn_height);
                $('.page-banner').css('top',header_height*(-1));
                $('.page-banner').css('margin-bottom',header_height*(-1) - tabBtn_height);
            }, 100);
        };

        window.loading_screen = ()=>({
            logo: "assets/images/logo/logo-2.png",
            backgroundColor: '#fff',
            loadingHtml: "<div class='spinner sk-spinner-wave'><div class='rect1'></div><div class='rect2'></div><div class='rect3'></div><div class='rect4'></div><div class='rect5'></div></div>"
        });
        //window.loading_screen.finish();

        if ($(window).width() >= 768 && $(window).width() <= 1024) {
            $(window).on('resize', function(){
                location.reload();
            });
        }
    });


    /*======================================
    =          END INIT FUNCTIONS          =
    ======================================*/

});
