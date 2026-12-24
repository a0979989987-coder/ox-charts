
// 12/24 一條路：點過的課打勾、上面出現「接著走」。只記在這台裝置
(function () {
  'use strict';
  var K = 'ox-road', L = [].slice.call(document.querySelectorAll('.po[data-k]')), go = document.getElementById('go');
  function read() { try { return JSON.parse(localStorage.getItem(K) || '[]') || []; } catch (e) { return []; } }
  function paint() {
    var v = read(), nx = null, any = false;
    L.forEach(function (a) { var on = v.indexOf(a.getAttribute('data-k')) >= 0; a.classList.toggle('ok', on); any = any || on; if (!on && !nx) nx = a; });
    if (!go) return;
    go.hidden = !(any && nx); if (nx) { go.href = nx.getAttribute('href'); go.querySelector('b').textContent = nx.querySelector('b').textContent; go.setAttribute('data-k', nx.getAttribute('data-k')); }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-k]'); if (!a) return;
    var v = read(), k = a.getAttribute('data-k'); if (v.indexOf(k) < 0) v.push(k);
    try { localStorage.setItem(K, JSON.stringify(v)); } catch (x) { /* 無痕 */ }
  });
  window.addEventListener('pageshow', paint); paint();
})();
