/* Category chips for the "More credentials" grid. */

export function initFilters() {
  const group = document.querySelector('.cert-filters');
  if (!group) return;

  const chips = Array.from(group.querySelectorAll('.chip'));
  const cards = Array.from(document.querySelectorAll('.cert[data-cat]'));

  group.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    cards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.cat !== filter;
      if (!card.hidden) card.classList.add('in');
    });
  });
}
