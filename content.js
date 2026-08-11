(function () {
  const CONTAINER_SELECTOR =
    'main .container.gap--m.d-flex.justify-content-center .col-12.col-xl-10.col-xxxl-8';
  const ITEM_SELECTOR = '.card-list--list-item';
  const WRAPPER_CLASS = 'gcs-search-wrapper';
  const ANNOTATIONS_URL = chrome.runtime.getURL('card_annotations.json');

  let currentItems = [];
  let currentQuery = '';
  let annotations = {};

  function extractCardId(src) {
    if (!src) return null;
    const withoutQuery = src.split('?')[0];
    const segments = withoutQuery.split('/');
    return segments[segments.length - 1] || null;
  }

  function buildSearchText(item) {
    const img = item.querySelector('img[alt]');
    const alt = img ? img.alt : '';
    const cardId = img ? extractCardId(img.src) : null;
    const annotation = cardId ? annotations[`${cardId}.png`] : null;

    return [alt, annotation?.card_title, annotation?.card_number]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
  }

  function applyFilter() {
    currentItems.forEach((item) => {
      const searchText = buildSearchText(item);
      item.style.display = searchText.includes(currentQuery) ? '' : 'none';
    });
  }

  function buildSearchUI(inner) {
    const wrapper = document.createElement('div');
    wrapper.className = `col-12 ${WRAPPER_CLASS}`;

    const searchField = document.createElement('input');
    searchField.type = 'search';
    searchField.placeholder = 'Search...';
    searchField.className = 'gcs-search-field';

    wrapper.appendChild(searchField);

    const breakBefore = document.createElement('div');
    breakBefore.className = 'w-100';

    const breakAfter = document.createElement('div');
    breakAfter.className = 'w-100';

    inner.prepend(breakAfter);
    inner.prepend(breakBefore);
    inner.prepend(wrapper);

    searchField.addEventListener('input', () => {
      currentQuery = searchField.value.trim().toLowerCase();
      applyFilter();
    });
  }

  function init() {
    const inner = document.querySelector(CONTAINER_SELECTOR);
    if (!inner) return false;
    if (inner.querySelector(`.${WRAPPER_CLASS}`)) return true; // already initialized

    buildSearchUI(inner);
    currentItems = Array.from(inner.querySelectorAll(ITEM_SELECTOR));
    return true;
  }

  fetch(ANNOTATIONS_URL)
    .then((res) => res.json())
    .then((data) => {
      annotations = data;
    })
    .catch((err) => console.warn('Failed to load card annotations', err))
    .finally(() => {
      if (!init()) {
        const observer = new MutationObserver(() => {
          if (init()) observer.disconnect();
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }
    });
})();
