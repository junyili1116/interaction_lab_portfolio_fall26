// Article preview: replace data-url values in index.html with exact article URLs when available.
const previewEmpty = document.querySelector('#preview-empty');
const previewStory = document.querySelector('#preview-story');
const previewImage = document.querySelector('#preview-image');
const previewTitle = document.querySelector('#preview-title');
const previewCredit = document.querySelector('#preview-credit');
const previewRead = document.querySelector('#preview-read');
const previewImageLink = document.querySelector('#preview-image-link');
const previewCount = document.querySelector('#preview-count');
function selectStory(card, index) {
  const copy = card.nextElementSibling;
  const title = copy.querySelector('span')?.textContent.trim() || copy.textContent.trim();
  const credit = copy.querySelector('em')?.textContent.trim() || '';
  previewImage.src = card.querySelector('img').src;
  previewImage.alt = title;
  previewTitle.textContent = title;
  previewCredit.textContent = credit;
  const url = card.dataset.url || 'https://www.google.com/search?q=' + encodeURIComponent('site:purple.fr ' + title);
  previewRead.href = url;
  previewImageLink.href = url;
  previewRead.textContent = card.dataset.url ? 'READ ARTICLE ↗' : 'FIND ARTICLE ↗';
  previewCount.textContent = String(index + 1).padStart(2, '0') + ' / 08 ARTICLES';
  previewEmpty.hidden = true;
  previewStory.hidden = false;
  storyCards.forEach(c => c.classList.toggle('is-selected', c === card));
}
storyCards.forEach((card, index) => {
  card.addEventListener('pointerenter', () => selectStory(card, index));
  card.addEventListener('focus', () => selectStory(card, index));
  card.addEventListener('click', () => selectStory(card, index));
  card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectStory(card, index); } });
});
