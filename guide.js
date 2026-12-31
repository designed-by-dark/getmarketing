/* table of contents of the guides: closed on phones, marks the section being read */
(function () {
  var toc = document.querySelector('.gl-toc');
  if (!toc) return;
  if (window.matchMedia('(max-width: 1000px)').matches) {
    toc.open = false;
    toc.addEventListener('click', function (e) { if (e.target.closest('a')) toc.open = false; });
    return;
  }
  var links = [].slice.call(toc.querySelectorAll('a')), last;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      if (last) last.classList.remove('on');
      last = links.filter(function (a) { return a.hash === '#' + e.target.id; })[0];
      if (last) last.classList.add('on');
    });
  }, { rootMargin: '-15% 0px -75% 0px' });
  links.forEach(function (a) { var t = document.getElementById(a.hash.slice(1)); if (t) io.observe(t); });
})();
