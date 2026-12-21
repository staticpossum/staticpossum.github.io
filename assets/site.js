(() => {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.getElementById(toggle.getAttribute('aria-controls'));
  const mobile = window.matchMedia('(max-width: 720px)');

  function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    navigation.hidden = mobile.matches && !open;
  }

  function syncNavigation() {
    toggle.hidden = !mobile.matches;
    setMenuOpen(false);
  }

  syncNavigation();
  mobile.addEventListener('change', syncNavigation);
  toggle.addEventListener('click', () => setMenuOpen(navigation.hidden));

  navigation.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!mobile.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setMenuOpen(false);
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !navigation.hidden) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  function closeOutsideMenu(event) {
    if (mobile.matches && !navigation.hidden && !toggle.contains(event.target) && !navigation.contains(event.target)) {
      setMenuOpen(false);
    }
  }
  document.addEventListener('click', closeOutsideMenu);
  document.addEventListener('focusin', closeOutsideMenu);
})();

for (const prompt of document.querySelectorAll('.prompt-examples .prompt')) {
  const quote = prompt.querySelector('blockquote');
  const copy = document.createElement('button');
  const status = document.createElement('span');
  const title = prompt.closest('details').querySelector('summary').textContent;
  copy.type = 'button';
  copy.textContent = 'Copy';
  copy.setAttribute('aria-label', `Copy ${prompt.querySelector('strong').textContent.toLowerCase()} for ${title}`);
  status.setAttribute('role', 'status');
  prompt.append(copy, status);
  let clear;
  copy.addEventListener('click', async () => {
    const text = Array.from(quote.querySelectorAll('p'), p => p.textContent).join('\n\n');
    clearTimeout(clear);
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied';
    } catch {
      window.getSelection().selectAllChildren(quote);
      status.textContent = 'Text selected. Use your device’s Copy command.';
    }
    clear = setTimeout(() => { status.textContent = ''; }, 4000);
  });
}

(() => {
  const collections = {
    vsphere: 'vsphere-entries',
    automation: 'automation-entries',
    horizon: 'horizon-entries'
  };
  for (const entry of window.portfolioEntries || []) {
    if (!Object.hasOwn(collections, entry.category)) continue;
    const target = document.getElementById(collections[entry.category]);
    if (!target) continue;
    const card = document.createElement('article');
    card.className = 'card';
    const scope = document.createElement('p');
    scope.className = 'scope';
    scope.textContent = entry.scope;
    const title = document.createElement('h3');
    title.textContent = entry.title;
    const summary = document.createElement('p');
    summary.textContent = entry.summary;
    card.append(scope, title, summary);
    target.append(card);
    if (entry.category === 'horizon') document.getElementById('horizon').hidden = false;
  }
})();
