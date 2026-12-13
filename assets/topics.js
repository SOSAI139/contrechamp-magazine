const filters = document.querySelector('.topics');
const buttons = [...filters.querySelectorAll('button')];
const articles = [...document.querySelectorAll('[data-topic]')];
const results = document.querySelector('#resultats');

filters.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  const topic = selected.dataset.filter;
  let visible = 0;
  for (const article of articles) {
    article.hidden = topic !== 'all' && article.dataset.topic !== topic;
    if (!article.hidden) visible += 1;
  }

  results.textContent = visible === 1 ? '1 article affiché' : `${visible} articles affichés`;
});
