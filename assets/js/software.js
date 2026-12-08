/* Progressive enhancement: the complete catalog remains usable without JavaScript. */
(function () {
  'use strict';
  var controls = document.getElementById('software-controls');
  if (!controls) return;

  var query = document.getElementById('software-query');
  var category = document.getElementById('software-category');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.software-card'));
  var count = document.getElementById('software-count');
  var empty = document.getElementById('software-empty');

  function filterTools() {
    var terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    var visible = 0;
    cards.forEach(function (card) {
      var matchesCategory = category.value === 'all' || card.dataset.category === category.value;
      var matchesQuery = terms.every(function (term) { return card.dataset.search.indexOf(term) !== -1; });
      card.hidden = !(matchesCategory && matchesQuery);
      if (!card.hidden) visible += 1;
    });
    count.textContent = visible === cards.length ? cards.length + ' lab tools' : visible + ' of ' + cards.length + ' lab tools';
    empty.hidden = visible !== 0;
  }

  function resetFilters() {
    query.value = '';
    category.value = 'all';
    filterTools();
    query.focus();
  }

  query.addEventListener('input', filterTools);
  category.addEventListener('change', filterTools);
  document.getElementById('software-reset').addEventListener('click', resetFilters);
  document.getElementById('software-empty-reset').addEventListener('click', resetFilters);
  controls.hidden = false;
  filterTools();
}());
