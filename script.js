(function () {
  var top = document.getElementById('top');
  var progress = document.getElementById('progress');
  var onScroll = function () {
    top.classList.toggle('is-scrolled', window.scrollY > 40);
    document.body.classList.toggle('past-hero', window.scrollY > window.innerHeight * 0.6);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(3) : 0);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    burger.classList.toggle('is-open', open);
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  // порядок появления строк прайса + счётчик услуг на табах
  document.querySelectorAll('.list').forEach(function (l) {
    l.querySelectorAll('li').forEach(function (li, i) { li.style.setProperty('--i', i); });
  });
  document.querySelectorAll('.tab').forEach(function (t) {
    var l = document.getElementById(t.dataset.tab);
    if (!l) return;
    var sup = document.createElement('sup');
    sup.textContent = l.querySelectorAll('li:not(.note)').length;
    t.appendChild(sup);
  });

  // док записи прячется, когда на экране блок контактов
  var contacts = document.getElementById('contacts');
  if (contacts && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      document.body.classList.toggle('at-contacts', es[0].isIntersecting);
    }, { threshold: 0.25 }).observe(contacts);
  }

  // price tabs
  var tabs = document.querySelectorAll('.tab');
  var lists = document.querySelectorAll('.list');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-selected', 'false'); });
      lists.forEach(function (l) { l.classList.remove('is-on'); });
      t.classList.add('is-on');
      t.setAttribute('aria-selected', 'true');
      document.getElementById(t.dataset.tab).classList.add('is-on');
      t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });
  });

  // reveal on scroll
  var targets = document.querySelectorAll('.sec-head, .card, .steps li, .contacts > div, .facts__item');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  var all = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    all.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
  all.forEach(function (el) { io.observe(el); });

  // точки под каруселью акций
  var dots = document.getElementById('dots');
  var track = document.querySelector('.cards');
  if (dots && track) {
    var cs = track.querySelectorAll('.card');
    cs.forEach(function () { dots.appendChild(document.createElement('span')); });
    var ds = dots.children;
    var setDot = function () {
      var max = track.scrollWidth - track.clientWidth;
      var i = max > 0 ? Math.round(track.scrollLeft / max * (cs.length - 1)) : 0;
      for (var k = 0; k < ds.length; k++) ds[k].classList.toggle('is-on', k === i);
    };
    track.addEventListener('scroll', setDot, { passive: true });
    setDot();
  }

  // карточки в карусели на телефоне не должны ждать горизонтального «входа»
  var cards = document.querySelector('.cards');
  if (cards) cards.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('focusin', function () { c.classList.add('in'); });
  });
})();
