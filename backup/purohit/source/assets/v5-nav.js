(() => {
  'use strict';
  const locations = [...document.querySelectorAll('.nav-locations')];
  document.addEventListener('click', e => {
    for (const panel of locations) if (panel.open && !panel.contains(e.target)) panel.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const panel = locations.find(x => x.open && x.contains(document.activeElement));
      if (panel) { panel.open = false; panel.querySelector('summary').focus(); }
    }
  });
  for (const panel of locations) panel.addEventListener('toggle', () => {
    if (panel.open) for (const other of locations) if (other !== panel) other.open = false;
  });

  const header = document.querySelector('.header');
  const container = header?.querySelector('.container');
  const logo = container?.querySelector('.logo');
  const nav = container?.querySelector('.nav');
  const actions = container?.querySelector('.header-actions');
  const mobileNav = document.getElementById('mobileNav');
  const menuClose = document.getElementById('menuClose');
  if (!header || !container || !logo || !nav || !actions) return;

  const desktop = window.matchMedia('(min-width:1181px)');
  const switchLayout = () => {
    let compact = !desktop.matches;
    if (desktop.matches) {
      // Measure the actual unshrunk desktop row, even when currently compact.
      // State is restored synchronously before the browser next paints.
      header.classList.remove('nav-compact');
      const style = getComputedStyle(container);
      const available = container.clientWidth - parseFloat(style.paddingLeft || '0') - parseFloat(style.paddingRight || '0');
      const gap = parseFloat(style.columnGap || '0') || 0;
      const required = logo.getBoundingClientRect().width + nav.getBoundingClientRect().width +
        actions.getBoundingClientRect().width + gap * 2;
      compact = required > available - 1;
    }
    header.classList.toggle('nav-compact', compact);
    if (compact) {
      const panel = nav.querySelector('.nav-locations[open]');
      if (panel) panel.open = false;
    } else if (mobileNav?.classList.contains('open')) {
      // Use the original page-specific close handler (body scroll/focus/ARIA).
      menuClose?.click();
      for (const panel of locations) if (!nav.contains(panel)) panel.open = false;
    }
  };
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; switchLayout(); });
  };
  schedule();
  window.addEventListener('resize', schedule, {passive:true});
  window.addEventListener('load', schedule, {once:true});
  document.addEventListener('DOMContentLoaded', schedule, {once:true});
  document.fonts?.ready.then(schedule).catch(() => {});
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    observer.observe(container);
  }
})();
