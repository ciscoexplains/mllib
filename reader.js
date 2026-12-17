(function () {
  if (!document.querySelector('.article-header')) return;
  var bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  function update() {
    var h = document.documentElement;
    var p = h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1);
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
  }
  addEventListener('scroll', update, { passive: true });
  update();
  var first = document.querySelector('.section p');
  if (first) first.classList.add('drop');
  var links = [].slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (!('IntersectionObserver' in window) || !links.length) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || !map[e.target.id]) return;
      links.forEach(function (a) { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
      map[e.target.id].classList.add('is-current');
      map[e.target.id].setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-10% 0px -80% 0px' });
  document.querySelectorAll('.abstract[id], .section[id]').forEach(function (s) { io.observe(s); });
})();
