/* Festi'Loire Roller - JS léger, compatible navigateurs anciens (ES5) */
(function () {
  'use strict';

  // Menu mobile
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  function closeMenu() {
    menu.className = menu.className.replace(/\s*open/, '');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) { closeMenu(); } else {
      menu.className += ' open';
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { closeMenu(); }
  });

  // Lien actif selon la section visible (scrollspy)
  var links = menu.querySelectorAll('a[href^="#"]');
  function onScroll() {
    var y = window.pageYOffset + 120, current = null, i, el;
    for (i = 0; i < links.length; i++) {
      el = document.querySelector(links[i].getAttribute('href'));
      if (el && el.offsetTop <= y) { current = links[i]; }
    }
    for (i = 0; i < links.length; i++) {
      links[i].className = links[i].className.replace(/\s*active/, '');
    }
    if (current && !/btn/.test(current.className)) { current.className += ' active'; }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Vidéo YouTube chargée au clic (pas de cookie tiers avant)
  var video = document.querySelector('[data-youtube]');
  if (video) {
    video.querySelector('.video-play').addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + video.getAttribute('data-youtube') + '?autoplay=1&rel=0';
      iframe.title = 'Vidéo Festi\'Loire Roller';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
      iframe.setAttribute('allowfullscreen', '');
      video.innerHTML = '';
      video.appendChild(iframe);
    });
  }

  // Formulaire de contact forms.app, chargé quand la section approche
  var form = document.getElementById('contact-form');
  var formLoaded = false;
  function loadForm() {
    if (formLoaded || !form) { return; }
    formLoaded = true;
    var id = form.getAttribute('data-formsapp');
    var s = document.createElement('script');
    s.src = 'https://my.forms.app/static/iframe.js';
    s.onload = function () {
      if (window.formsapp) {
        new window.formsapp(id, { width: '100%', height: 'formHeight' });
      }
    };
    s.onerror = function () {
      form.innerHTML = '<p class="center">Formulaire indisponible : écrivez-nous à <a href="mailto:festi.loire.roller@gmail.com">festi.loire.roller@gmail.com</a>.</p>';
    };
    form.setAttribute('formsappId', id);
    document.body.appendChild(s);
  }
  if (form) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { loadForm(); io.disconnect(); }
      }, { rootMargin: '400px' });
      io.observe(form);
    } else {
      loadForm();
    }
  }
})();
