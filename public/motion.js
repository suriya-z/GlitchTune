// Motion follows the device's reduced-motion setting: visitors who ask their system for less motion get the
// still site (WCAG 2.3.3). `?motion=on` forces motion on in this browser (to preview it on a device that asks for
// less), `?motion=off` hands control back to the device setting.
(function () {
  var d = document.documentElement, force = false;
  try {
    if (/[?&]motion=on/.test(location.search)) localStorage.setItem('motion', 'on');
    if (/[?&]motion=off/.test(location.search)) localStorage.removeItem('motion');
    force = localStorage.getItem('motion') === 'on';
  } catch (e) {}
  window.__MOTION__ = force;
  d.classList.add('js');
  if (force || !matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('motion');
})();
