(function () {
  const CONTAINER_SELECTOR =
    'main .container.gap--m.d-flex.justify-content-center .col-12.col-xl-10.col-xxxl-8';
  const ITEM_SELECTOR = '.card-list--list-item';
  const WRAPPER_CLASS = 'gcs-search-wrapper';

  let currentItems = [];
  let currentQuery = '';

  function applyFilter() {
    currentItems.forEach((item) => {
      const img = item.querySelector('img[alt]');
      const alt = img ? img.alt.toLowerCase() : '';
      item.style.display = alt.includes(currentQuery) ? '' : 'none';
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

  if (!init()) {
    const observer = new MutationObserver(() => {
      if (init()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
