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
