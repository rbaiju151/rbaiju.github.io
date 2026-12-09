const filters = document.querySelector('[data-project-filters]');

if (filters) {
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const cards = [...document.querySelectorAll('[data-disciplines]')];
  const count = document.querySelector('[data-project-count]');

  filters.addEventListener('click', (event) => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;

    const filter = selected.dataset.filter;
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button === selected));
    });

    let visible = 0;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.disciplines.split(' ').includes(filter);
      card.hidden = !match;
      if (match) visible += 1;
    });
    count.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
  });

  filters.hidden = false;
}

document.querySelectorAll('.media img').forEach((photo) => {
  const revealPhoto = () => {
    if (photo.naturalWidth === 0 || (photo.naturalWidth === 1 && photo.naturalHeight === 1)) return;
    photo.removeAttribute('aria-hidden');
    photo.closest('.media').classList.add('has-photo');
  };

  if (photo.complete) revealPhoto();
  else photo.addEventListener('load', revealPhoto, { once: true });
});
