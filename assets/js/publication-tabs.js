const publicationTabs = Array.from(document.querySelectorAll('.publication-tabs [role="tab"]'));

function selectPublicationTab(selectedTab) {
  publicationTabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !isSelected;
  });
}

function activatePublicationTab(tab) {
  selectPublicationTab(tab);
  const hash = `#${tab.id}`;
  if (location.hash !== hash) history.pushState(null, '', hash);
}

function selectPublicationTabFromHash() {
  const tab = publicationTabs.find((item) => `#${item.id}` === location.hash);
  if (tab || !location.hash) selectPublicationTab(tab || publicationTabs[0]);
}

publicationTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activatePublicationTab(tab));
  tab.addEventListener('keydown', (event) => {
    const nextIndices = {
      ArrowLeft: (index + publicationTabs.length - 1) % publicationTabs.length,
      ArrowRight: (index + 1) % publicationTabs.length,
      Home: 0,
      End: publicationTabs.length - 1,
    };
    if (!Object.hasOwn(nextIndices, event.key)) return;

    event.preventDefault();
    const nextTab = publicationTabs[nextIndices[event.key]];
    activatePublicationTab(nextTab);
    nextTab.focus();
  });
});

window.addEventListener('hashchange', selectPublicationTabFromHash);
selectPublicationTabFromHash();
