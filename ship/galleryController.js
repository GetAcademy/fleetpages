const sourceLabels = [['Forfra', 'Ved kai', 'Akterfra'], ['Sideprofil', 'Akterfra', 'Ved kai'], ['Forfra', 'Fra siden', 'Ovenfra'], ['Ved kai', 'Under fart', 'Sideprofil']];

function sourceImages(id) {
  const v = getSourceShip(id);
  return sourceLabels[v.id - 1].map((label, index) => ({
    id: 's' + v.id + '-' + (index + 1),
    label,
    origin: 'source',
    vesselId: v.id,
    index
  }));
}

function imageSettings(id) {
  return model.domain.photos[id] || (model.domain.photos[id] = {
    mode: 'inherit',
    hidden: [],
    own: [],
    order: []
  });
}

function effectiveImages(id) {
  const state = imageSettings(id),
    source = sourceImages(id);
  if (state.mode === 'inherit') return source;
  const available = state.mode === 'own' ? [...state.own] : [...source.filter(img => !state.hidden.includes(img.id)), ...state.own];
  // Retain explicit order for known IDs; newly received source images automatically append.
  const byId = new Map(available.map(img => [img.id, img]));
  const ordered = state.order.map(key => byId.get(key)).filter(Boolean);
  return [...ordered, ...available.filter(img => !state.order.includes(img.id))];
}

function galleryItems(kind, id) {
  return kind === 'source' ? sourceImages(id) : kind === 'hidden' ? sourceImages(id).filter(img => imageSettings(id).hidden.includes(img.id)) : effectiveImages(id);
}

function gallerySelection(kind, id) {
  const gallery = model.viewState.gallery;
  return (kind === 'source' ? gallery.sourceSelection : gallery.publicSelection)[id];
}

function setGallerySelection(kind, id, imageId) {
  const gallery = model.viewState.gallery;
  (kind === 'source' ? gallery.sourceSelection : gallery.publicSelection)[id] = imageId;
}

function galleryCurrent(kind, id) {
  const list = galleryItems(kind, id);
  return list.find(img => img.id === gallerySelection(kind, id)) || list[0];
}

function stepGallery(kind, delta) {
  const shipId = model.app.selectedShipId;
  const list = galleryItems(kind, shipId);
  if (!list.length) return;
  const index = list.findIndex(img => img.id === galleryCurrent(kind, shipId)?.id);
  setGallerySelection(kind, shipId, list[(index + delta + list.length) % list.length].id);
  updateView();
}

function handleGalleryAction(a) {
  const shipId = model.app.selectedShipId;
  const gallery = model.viewState.gallery;
  if (a.startsWith('gallery-select-')) {
    const m = a.match(/^gallery-select-(source|public)-(.+)$/);
    if (m) {
      setGallerySelection(m[1], shipId, m[2]);
      updateView();
    }
    return true;
  }
  if (a.startsWith('gallery-step-')) {
    const m = a.match(/^gallery-step-(source|public)-(prev|next)$/);
    if (m) stepGallery(m[1], m[2] === 'prev' ? -1 : 1);
    return true;
  }
  if (a.startsWith('open-gallery-')) {
    const m = a.match(/^open-gallery-(source|public|effective|hidden)-(.+)$/);
    if (m) {
      gallery.returnAction = a;
      gallery.lightbox = {
        kind: m[1],
        id: shipId,
        imageId: m[2]
      };
      updateView();
      focusLightbox();
    }
    return true;
  }
  if (a === 'close-lightbox') {
    closeLightbox();
    return true;
  }
  if (a === 'lightbox-prev' || a === 'lightbox-next') {
    stepLightbox(a === 'lightbox-prev' ? -1 : 1);
    return true;
  }
  const m = a.match(/^(main-image|order-image-up|order-image-down|hide-image|restore-image|remove-image)-(.+)$/);
  if (!m) return false;
  const [, command, id] = m,
    state = imageSettings(shipId),
    list = effectiveImages(shipId),
    index = list.findIndex(img => img.id === id);
  if (state.mode === 'inherit') return true;
  if (command === 'hide-image' && state.mode === 'custom' && sourceImages(shipId).some(img => img.id === id)) {
    state.hidden = [...new Set([...state.hidden, id])];
  } else if (command === 'restore-image') {
    state.hidden = state.hidden.filter(key => key !== id);
  } else if (command === 'remove-image') {
    const own = state.own.find(img => img.id === id);
    if (own && own.url) URL.revokeObjectURL(own.url);
    state.own = state.own.filter(img => img.id !== id);
    state.order = state.order.filter(key => key !== id);
  } else if (index !== -1) {
    const ids = list.map(img => img.id);
    if (command === 'main-image') {
      ids.splice(index, 1);
      ids.unshift(id);
    } else {
      const to = index + (command === 'order-image-up' ? -1 : 1);
      if (to < 0 || to >= ids.length) return true;
      [ids[index], ids[to]] = [ids[to], ids[index]];
    }
    state.order = ids;
  }
  delete gallery.publicSelection[shipId];
  updateView();
  return true;
}

function addUploads(files) {
  const shipId = model.app.selectedShipId;
  const gallery = model.viewState.gallery;
  const state = imageSettings(shipId);
  let accepted = 0;
  for (const file of files) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) continue;
    state.own.push({
      id: 'u' + shipId + '-' + gallery.nextUploadId++,
      label: file.name,
      origin: 'own',
      vesselId: shipId,
      url: URL.createObjectURL(file)
    });
    accepted++;
  }
  delete gallery.publicSelection[shipId];
  updateView();
  toast(accepted ? `${accepted} ${accepted === 1 ? 'bilde lagt' : 'bilder lagt'} til.` : 'Ingen bilder lagt til. Bruk JPG, PNG eller WebP, opptil 10 MB per bilde.');
}

function closeLightbox() {
  const gallery = model.viewState.gallery;
  const target = gallery.returnAction;
  gallery.lightbox = null;
  gallery.returnAction = null;
  updateView();
  if (target) {
    const b = root.querySelector('[data-action="' + target + '"]');
    if (b?.focus) b.focus();
  }
}

function stepLightbox(delta) {
  const gallery = model.viewState.gallery;
  if (!gallery.lightbox) return;
  const list = galleryItems(gallery.lightbox.kind, gallery.lightbox.id);
  if (!list.length) return;
  const index = list.findIndex(img => img.id === gallery.lightbox.imageId);
  gallery.lightbox.imageId = list[(index + delta + list.length) % list.length].id;
  updateView();
  focusLightbox();
}

function changePhotoMode(mode) {
  const shipId = model.app.selectedShipId;
  imageSettings(shipId).mode = mode;
  delete model.viewState.gallery.publicSelection[shipId];
  updateView();
}

function handleGalleryKey(e) {
  if (!model.viewState.gallery.lightbox) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeLightbox();
    return;
  }
  if (e.key === 'Tab') {
    const el = root.querySelector('.lightbox-inner');
    const buttons = el?.querySelectorAll('button');
    if (buttons?.length) {
      const first = buttons[0],
        last = buttons[buttons.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    return;
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    stepLightbox(e.key === 'ArrowLeft' ? -1 : 1);
    return;
  }
}
