// Runs before first paint: sets the theme (localStorage, never a cookie) and marks that scripts run,
// so reveal styles only apply when the script that ends them will run too.
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  try {
    var t = localStorage.getItem('theme');
    if (t !== 'light' && t !== 'dark') t = 'dark'; // dark first, as the brand kit says; the switch remembers a choice
    d.dataset.theme = t;
    // The phone's address and status bar take this colour: keep it on the page's paper, not stuck on dark
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = t === 'light' ? '#f0eee9' : '#151310';
  } catch (e) {}
})();
