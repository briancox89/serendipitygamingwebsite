// The eight tiles on the home page: press one to turn it over.
// Without this script every tile simply shows its words.
document.documentElement.classList.add('js');
document.querySelectorAll('.tile').forEach(function (tile) {
  tile.addEventListener('click', function () {
    tile.setAttribute('aria-expanded', String(tile.getAttribute('aria-expanded') !== 'true'));
  });
});
