/* One lightbox for certificates and gallery photos.
   Any element with data-cert-src opens it; browsing stays within its data-group. */

export function initLightbox() {
  const dlg = document.getElementById('certModal');
  if (!dlg || typeof dlg.showModal !== 'function') return;

  const $ = (id) => document.getElementById(id);
  const img = $('certModalImg');
  const stage = $('certModalBody');
  const zoomBtn = $('certZoomBtn');
  let items = [];
  let index = 0;

  const setZoom = (on) => {
    img.style.width = on ? Math.round(img.getBoundingClientRect().width * 2) + 'px' : '';
    stage.classList.toggle('zoomed', on);
    zoomBtn.textContent = on ? 'Zoom out' : 'Zoom in';
    zoomBtn.setAttribute('aria-pressed', String(on));
    stage.scrollLeft = on ? (stage.scrollWidth - stage.clientWidth) / 2 : 0;
    stage.scrollTop = on ? (stage.scrollHeight - stage.clientHeight) / 2 : 0;
  };
  const toggleZoom = () => setZoom(!stage.classList.contains('zoomed'));

  const show = (n) => {
    index = (n + items.length) % items.length;
    const item = items[index];
    setZoom(false);
    img.src = item.dataset.certSrc;
    img.alt = item.dataset.certTitle || '';
    $('certModalTitle').textContent = item.dataset.certTitle || '';
    $('certModalDesc').textContent = item.dataset.certDesc || '';
    $('certModalOpenNew').href = item.dataset.certSrc;
    $('certCounter').textContent = `${index + 1} / ${items.length}`;
    dlg.classList.toggle('single', items.length < 2);
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-cert-src]');
    if (!trigger) return;
    items = Array.from(document.querySelectorAll(`[data-cert-src][data-group="${trigger.dataset.group}"]`))
      .filter((el) => !el.closest('[hidden]'));
    show(items.indexOf(trigger));
    document.documentElement.classList.add('lb-open');
    dlg.showModal();
  });

  $('certPrevBtn').addEventListener('click', () => show(index - 1));
  $('certNextBtn').addEventListener('click', () => show(index + 1));
  zoomBtn.addEventListener('click', toggleZoom);
  img.addEventListener('click', toggleZoom);
  stage.addEventListener('click', (e) => { if (e.target === stage) dlg.close(); });

  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    else if (e.key === 'z' || e.key === 'Z') { e.preventDefault(); toggleZoom(); }
  });

  let startX = null;
  stage.addEventListener('touchstart', (e) => {
    startX = e.touches.length === 1 && !stage.classList.contains('zoomed') ? e.touches[0].clientX : null;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 60) show(index + (dx < 0 ? 1 : -1));
  });

  dlg.addEventListener('close', () => {
    setZoom(false);
    img.removeAttribute('src');
    document.documentElement.classList.remove('lb-open');
  });
}
