jQuery(function($){
  "use strict";
  var WA = "917006090130";

  // Inner pages: pull banner under the transparent header (same as home)
  if (!$('.tab-search').length) {
    var hh = $('header').height();
    $('.page-banner').css({'top': -hh, 'margin-bottom': -hh});
  }

  // Datepickers
  if ($.fn.datepicker) {
    $('.input-daterange').datepicker({format:'dd/mm/yyyy', autoclose:true, startDate:'today', maxViewMode:0});
  }

  // Forms -> WhatsApp message
  function sendWA($f){
    var lines = ['Hello Jammu Hills Tour and Travel,', 'Enquiry: ' + ($f.data('topic') || 'Tour')];
    $f.find('[data-label]').each(function(){
      var v = $.trim($(this).val());
      if (v) lines.push($(this).data('label') + ': ' + v);
    });
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
    var w = window.open(url, '_blank');
    if (!w) { window.location.href = url; }
  }
  $('form.wa-form').on('submit', function(e){ e.preventDefault(); sendWA($(this)); });
  $('form.wa-form button[type=submit]').on('click', function(e){
    var f = $(this).closest('form');
    e.preventDefault();
    if (f[0].checkValidity && !f[0].checkValidity()) { if (f[0].reportValidity) f[0].reportValidity(); return; }
    sendWA(f);
  });

  // Site search -> best matching page
  var map = [
    [/vaishno|vaishnodevi|katra|mata/, 'yatra-vaishnodevi.html'],
    [/machail|kishtwar/, 'yatra-machail.html'],
    [/amarnath/, 'yatra-amarnath.html'],
    [/heli|chopper/, 'chopper-katra.html'],
    [/taxi|cab|tempo|car/, 'travel.html'],
    [/kashmir|srinagar|gulmarg|pahalgam|sonamarg|dal/, 'kashmir-tour.html'],
    [/ladakh|leh|pangong|nubra/, 'ladakh-tour.html'],
    [/himachal|shimla|manali|dharamshala|dalhousie/, 'hp-tour.html'],
    [/punjab|amritsar|golden|wagah/, 'punjab-tour.html'],
    [/jammu|patnitop|sanasar|shiv/, 'jammu-tour.html'],
    [/maldives/, 'maldives-tour-package.html'],
    [/bali/, 'bali-tour-package.html'],
    [/dubai/, 'dubai-tour-package.html'],
    [/thailand|bangkok|phuket|pattaya/, 'thailand-tour-package.html'],
    [/singapore/, 'singapore-tour-package.html'],
    [/hotel|stay/, 'index.html#hotels'],
    [/about/, 'about-us.html'],
    [/gallery|photo/, 'gallery.html']
  ];
  $('.js-site-search').on('submit', function(e){
    e.preventDefault();
    var q = $.trim($(this).find('input[type=text]').val()).toLowerCase(), dest = 'contact.html';
    for (var i = 0; i < map.length; i++) { if (map[i][0].test(q)) { dest = map[i][1]; break; } }
    window.location.href = dest;
  });

  // Lightbox
  $(document).on('click', 'a.lb', function(e){
    e.preventDefault();
    $('#lightbox img').attr('src', $(this).attr('href'));
    $('#lightbox').addClass('open');
  });
  $('#lightbox').on('click', function(){ $(this).removeClass('open'); });
  $(document).on('keyup', function(e){ if (e.key === 'Escape') $('#lightbox').removeClass('open'); });

  // Dropdown menus on desktop: also open on hover-less touch devices via click on parent
  $('.navigation .dropdown > a.main-menu').on('click', function(e){ e.preventDefault(); });

  // Consistent scroll-reveal animations for text, photos and cards.
  (function(){
    var els = document.querySelectorAll('.page-section h2, .page-section h4, .page-section p, .page-section .tick-list, .side-photo, .contact-card, .cta-box, .services-box, .taxi-card, .gallery-grid a, .section-heading');
    for (var i=0;i<els.length;i++) els[i].classList.add('reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){ if(entry.isIntersecting){ entry.target.classList.add('reveal-visible'); io.unobserve(entry.target); } });
      }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
      els.forEach(function(el){ io.observe(el); });
    } else {
      els.forEach(function(el){ el.classList.add('reveal-visible'); });
    }
  })();

});
