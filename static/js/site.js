document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('mobileNav');
  if (btn && nav) btn.addEventListener('click', function () { nav.classList.toggle('open'); });
  // Wrap article tables for horizontal scroll on mobile
  document.querySelectorAll('.prose-ep table').forEach(function (t) {
    var w = document.createElement('div'); w.className = 'table-wrap';
    t.parentNode.insertBefore(w, t); w.appendChild(t);
  });
});
