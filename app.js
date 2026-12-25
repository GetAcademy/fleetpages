const views = {
  home: homePage,
  search: findPage,
  fleet: fleetPage,
  ship: detailPage,
  publishing: designPage,
  address: designPage,
  integration: designPage,
  preview: publicFleet,
  publicShip: publicDetail,
  shipPreview: publicDetail,
};

function updateView() {
  const page = model.app.currentPage;
  let content = views[page]();
  if (page === 'home') {
    scene.className = 'scene home';
  } else if (isPreview(page)) {
    scene.className = 'scene preview';
    content = previewToolbar() + content;
  } else {
    const section = currentSection();
    const combined = page === 'ship' && section === 'fleet';
    scene.className = combined ? 'scene combined' : section === 'search' ? 'scene source' : 'scene own';
    if (section === 'publishing') scene.classList.add('settings-scene');
    content = appHeader() + `<main class="main">${content}</main>`;
  }
  scene.innerHTML = '<div id="ship-toast" class="toast" role="status"></div>' + content + lightboxMarkup();
}

function onClick(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    if (event.target.classList.contains('lightbox')) closeLightbox();
    return;
  }

  const action = button.dataset.action;
  if (action === 'go-preview' || action === 'preview-site' || action === 'preview-ship') return openPreview();
  if (action.startsWith('go-')) return navigate(action.slice(3));
  if (action.startsWith('detail-')) return navigate('ship', Number(action.slice(7)));
  if (action === 'close-preview') return closePreview();
  if (action.startsWith('public-')) return openPreview(Number(action.slice(7)));
  if (action === 'add-selected') return addSelectedShips();
  if (/^add-\d+$/.test(action)) return addShip(Number(action.slice(4)));
  if (action === 'save') return saveShip();
  if (currentSection() === 'publishing') return handlePublishingAction(action);
  handleGalleryAction(action);
}

function onChange({ target }) {
  if (target.id === 'photo-mode') return changePhotoMode(target.value);
  if (target.id === 'upload-photos') return addUploads(target.files);
  if (target.id === 'publish-toggle') return setShipPublished(target.checked);
  if (target.id === 'select-all') return selectAllShips(target.checked);
  if (target.dataset.pick) {
    pickShip(Number(target.dataset.pick), target.checked);
    return updateView();
  }
  if (target.dataset.field || target.id === 'font') changePublicationOption(target);
}

function onInput({ target }) {
  if (target.dataset.edit) return editShip(target.dataset.edit, target.value);
  if (target.id === 'fleet-filter') return setFleetFilter(target.value);
  if (target.id === 'new-domain') model.viewState.publishing.domainDraft = target.value;
  if (target.type === 'color') applyColorChange(target.id, target.value);
}

root.addEventListener('click', onClick);
root.addEventListener('input', onInput);
root.addEventListener('change', onChange);
root.addEventListener('keydown', event => {
  if (model.viewState.gallery.lightbox) return handleGalleryKey(event);
  if (event.key === 'Enter' && event.target.id === 'new-domain') addDomain();
});
window.addEventListener('hashchange', readRoute);
restoreSettings();
readRoute();
