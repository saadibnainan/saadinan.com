// Runs before first paint: sets the theme (localStorage, never a cookie) and marks that scripts run,
// so reveal styles only apply when the script that ends them will run too.
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  try {
    var t = localStorage.getItem('theme');
    if (t !== 'light' && t !== 'dark') t = 'dark'; // dark first, as the brand kit says; the switch remembers a choice
    d.dataset.theme = t;
  } catch (e) {}
})();
