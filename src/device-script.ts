/**
 * Runs in <head> before first paint and on every resize. It is the only place that decides what counts as
 * mobile: the `mob:`/`desk:` Tailwind variants and useIsMobile both read the attribute it sets.
 */
export const deviceScript = `(function(){
  var ua=/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  function set(){document.documentElement.dataset.device=window.innerWidth<550||ua?'mobile':'desktop'}
  set();window.addEventListener('resize',set);
})()`;
