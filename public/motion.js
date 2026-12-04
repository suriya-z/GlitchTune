// Motion always plays, whatever the device's reduced-motion setting. `?motion=off` hands control back to the
// device setting in this browser, `?motion=on` restores always-on.
(function () {
  var d = document.documentElement, force = true;
  try {
    if (/[?&]motion=on/.test(location.search)) localStorage.setItem('motion', 'on');
    if (/[?&]motion=off/.test(location.search)) localStorage.setItem('motion', 'off');
    force = localStorage.getItem('motion') !== 'off';
  } catch (e) {}
  window.__MOTION__ = force;
  d.classList.add('js');
  if (force || !matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('motion');
})();
