(() => {
  const filters = document.querySelector('.bot-filters');
  const categories = [...document.querySelectorAll('.bot-category')];
  const buttons = categories.map(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = category.getAttribute('aria-label');
    button.setAttribute('aria-controls', category.id);
    button.addEventListener('click', () => select(category));
    filters.append(button);
    return button;
  });

  function select(active) {
    categories.forEach((category, i) => {
      category.hidden = category !== active;
      buttons[i].setAttribute('aria-pressed', String(category === active));
    });
  }

  function followAnchor() {
    const target = document.getElementById(location.hash.slice(1));
    const category = target?.closest('.bot-category');
    if (category) {
      select(category);
      filters.scrollIntoView();
    }
    if (target?.matches('details')) target.open = true;
  }
  filters.hidden = false;
  select(categories[0]);
  followAnchor();
  window.addEventListener('hashchange', followAnchor);

  document.querySelectorAll('.tour-controls').forEach(initTour);
})();

function initTour(controls) {
  const slides = [...controls.closest('section').querySelectorAll('.tour-slide')];
  let current = 0;
  function showSlide(step) {
    current = (current + step + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    const title = slides[current].querySelector('figcaption strong').textContent;
    controls.querySelector('span').textContent = (current + 1) + ' / ' + slides.length + ' · ' + title;
  }
  controls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => showSlide(Number(button.dataset.step)));
  });
  controls.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showSlide(-1);
    if (event.key === 'ArrowRight') showSlide(1);
  });
  showSlide(0);
  controls.hidden = false;
}
