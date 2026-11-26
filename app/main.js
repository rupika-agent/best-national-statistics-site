// Japan in Numbers — bootstrap: header search + hash router.
// The search box filters the indicator index (data.js) and jumps to the
// matching page; the router renders the page for the current hash.
import { INDICATORS } from './data.js';
import { route } from './views.js';

const searchInput = document.getElementById('search');
const searchResults = document.getElementById('search-results');

function renderSearch(q) {
  const query = q.trim().toLowerCase();
  if (query.length < 2) {
    searchResults.innerHTML = '';
    searchResults.hidden = true;
    return;
  }
  const hits = INDICATORS.filter((i) => i.label.toLowerCase().includes(query)
    || i.blurb.toLowerCase().includes(query)).slice(0, 8);
  searchResults.innerHTML = hits.length === 0
    ? `<li class="search-empty">No indicator matches “${q.trim()}”.</li>`
    : hits.map((h) => `<li><a href="${h.page}"><strong>${h.label}</strong><span>${h.blurb}</span></a></li>`).join('');
  searchResults.hidden = false;
}

searchInput.addEventListener('input', () => renderSearch(searchInput.value));
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchInput.value = '';
    renderSearch('');
    searchInput.blur();
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search')) {
    searchResults.hidden = true;
  }
});
searchResults.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (a) {
    searchInput.value = '';
    renderSearch('');
  }
});

window.addEventListener('hashchange', route);
route();
