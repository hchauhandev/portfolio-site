// Spotlight follows the cursor; footer reports this page's own load time.
addEventListener('pointermove', e => { document.body.style.setProperty('--x', e.clientX + 'px'); document.body.style.setProperty('--y', e.clientY + 'px'); });
addEventListener('load', () => setTimeout(() => {
  const n = performance.getEntriesByType('navigation')[0], el = document.getElementById('self-perf');
  if (n && el) el.textContent = `This page loaded in ${Math.round(n.loadEventStart)} ms in your browser (first byte ${Math.round(n.responseStart)} ms).`;
}, 0));
