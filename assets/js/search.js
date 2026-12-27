(function () {
  var index = null;
  function load() {
    if (index) return Promise.resolve(index);
    return fetch('/assets/search-index' + (document.documentElement.lang === 'fr' ? '.fr' : '') + '.json').then(function (r) { return r.json(); }).then(function (j) { return (index = j); });
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function run(box, out) {
    var q = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!q.length) { out.hidden = true; return; }
    load().then(function (idx) {
      var hits = [];
      idx.forEach(function (e) {
        var h = e.heading.toLowerCase(), p = e.page.toLowerCase(), t = e.text.toLowerCase(), s = 0;
        for (var i = 0; i < q.length; i++) {
          var w = q[i], sc = (h.indexOf(w) > -1 ? 5 : 0) + (p.indexOf(w) > -1 ? 2 : 0) + (t.indexOf(w) > -1 ? 1 : 0);
          if (!sc) return;
          s += sc;
        }
        hits.push([s, e]);
      });
      hits.sort(function (a, b) { return b[0] - a[0]; });
      out.innerHTML = hits.length ? hits.slice(0, 8).map(function (h) {
        var e = h[1];
        return '<a href="' + e.url + '"><strong>' + esc(e.heading) + '</strong><span>' + esc(e.section ? e.section + ' / ' + e.page : e.page) + '</span></a>';
      }).join('') : '<p>' + (document.documentElement.lang === 'fr' ? 'Aucun résultat' : 'No results') + '</p>';
      out.hidden = false;
    });
  }
  document.querySelectorAll('.doc-search').forEach(function (wrap) {
    var box = wrap.querySelector('input'), out = wrap.lastElementChild;
    function go() { run(box, out); }
    box.addEventListener('input', go);
    box.addEventListener('focus', go);
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { out.hidden = true; box.blur(); }
      var first = out.querySelector('a');
      if (e.key === 'Enter' && first && !out.hidden) location.href = first.href;
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) out.hidden = true; });
  });
  document.addEventListener('keydown', function (e) {
    var box = document.querySelector('.home-search') || document.getElementById('doc-search');
    if (box && e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); box.focus(); }
  });
})();
