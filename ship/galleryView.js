function imageMarkup(img, cls = '') {
  if (!img) return `
      <div class="ship-photo empty-photo ${cls}" role="img" aria-label="Ingen bilder valgt">Ingen bilder</div>
  `;
  const vessel = getSourceShip(img.vesselId),
    alt = img.origin === 'own' ? img.label : `${vessel.name} – ${img.label} (illustrasjonsfoto)`;
  if (img.origin === 'own') return `
      <img class="ship-photo gallery-upload ${cls}" src="${esc(img.url)}" alt="${esc(alt)}">
  `;
  if (img.index === 0) return `
      <div class="ship-photo p${vessel.pic} gallery-image ${cls}" role="img" aria-label="${esc(alt)}"></div>
  `;
  const x = (img.index - 1) * 100,
    y = (img.vesselId - 1) * 100 / 3;
  return `
      <div class="ship-photo supplement-photo gallery-image ${cls}" style="background-position:${x}% ${y}%"
          role="img" aria-label="${esc(alt)}"></div>
  `;
}

function coverPhoto(v, cls = '') {
  return imageMarkup(effectiveImages(v.id)[0], cls);
}

function galleryView(v, kind) {
  const list = galleryItems(kind, v.id),
    current = galleryCurrent(kind, v.id);
  if (!current) return `
      <div class="gallery-main-image empty-photo">Ingen bilder valgt</div>
  `;
  const index = list.findIndex(img => img.id === current.id);
  const zoom = imageMarkup(current, 'gallery-main-image') +
    '<span class="zoom-icon">' + ico('external-link') + ' Vis større</span>';
  const openButton = btn(zoom, 'open-gallery-' + kind + '-' + current.id, 'gallery-main',
    'aria-label="Vis større bilde: ' + esc(current.label) + '"');
  return `
      <div class="vessel-gallery" aria-label="${kind === 'source' ? 'Bilder fra Shipping Publications' : 'Bildegalleri'}">
          ${openButton}
          ${list.length > 1 ? `
          <div class="gallery-strip">
              ${btn('‹', 'gallery-step-' + kind + '-prev', 'gallery-arrow', 'aria-label="Forrige bilde"')}
              <div class="gallery-thumbs">
                  ${list.map(img => btn(imageMarkup(img), 'gallery-select-' + kind + '-' + img.id, 'gallery-thumb', 'aria-label="Vis ' + esc(img.label) + '" aria-pressed="' + (img.id === current.id) + '"')).join('')}
              </div>
              ${btn('›', 'gallery-step-' + kind + '-next', 'gallery-arrow', 'aria-label="Neste bilde"')}
          </div>
      ` : ''}
          <div class="gallery-caption">
              <span>
                  ${esc(current.label)}
                  ${current.origin === 'source' ? ' · Illustrasjonsfoto' : ''}
              </span>
              <span>${index + 1} av ${list.length}</span>
          </div>
      </div>
  `;
}

function photoRow(img, index, list, state, isHidden = false) {
  const local = img.origin === 'own';
  const mode = state.mode,
    editable = mode !== 'inherit' && !isHidden;
  const kind = isHidden ? 'hidden' : 'effective';
  let actions = '';
  if (isHidden) {
    actions = btn('Gjenopprett', 'restore-image-' + img.id);
  } else if (editable) {
    if (index !== 0) actions += btn('Gjør til hovedbilde', 'main-image-' + img.id);
    if (list.length > 1) {
      actions += btn('↑', 'order-image-up-' + img.id, 'order-button', 'aria-label="Flytt ' + esc(img.label) + ' opp" ' + (index === 0 ? 'disabled' : ''));
      actions += btn('↓', 'order-image-down-' + img.id, 'order-button', 'aria-label="Flytt ' + esc(img.label) + ' ned" ' + (index === list.length - 1 ? 'disabled' : ''));
    }
    actions += local ? btn('Fjern', 'remove-image-' + img.id, 'danger') : btn('Skjul', 'hide-image-' + img.id);
  }
  return `
      <div class="photo-row">
          <div>
              ${btn(imageMarkup(img), 'open-gallery-' + kind + '-' + img.id, 'photo-row-thumb', 'aria-label="Vis større bilde: ' + esc(img.label) + '"')}
          </div>
          <div class="photo-row-body">
              <div class="photo-row-title">
                  ${esc(img.label)}
                  ${!isHidden && index === 0 ? '<span class="main-badge">Hovedbilde</span>' : ''}
              </div>
              <div class="origin-label">
                  ${local ? 'Eget bilde' : 'Shipping Publications'}
                  ${isHidden ? ' · Skjult' : ''}
              </div> ${actions ? '<div class="photo-row-actions">' + actions + '</div>' : ''}
          </div>
      </div>
  `;
}

function imageManager(v) {
  const state = imageSettings(v.id),
    list = effectiveImages(v.id);
  const modes = [['inherit', 'Følg skipsdatabasen'], ['custom', 'Tilpass bildeutvalget'], ['own', 'Kun egne bilder']];
  const copy = state.mode === 'inherit' ? 'Alle kildebildene følger skipsdatabasen automatisk.' : state.mode === 'custom' ? 'Velg hvilke kildebilder som vises, og legg til egne. Nye kildebilder blir automatisk med.' : 'Bilder fra skipsdatabasen brukes ikke. Velg og administrer dine egne bilder.';
  const hidden = state.mode === 'custom' ? sourceImages(v.id).filter(img => state.hidden.includes(img.id)) : [];
  return `
      <section class="world-section">
          <h3>Bilder</h3>
          <label class="field photo-mode-label">
              <span>Bildemodus</span>
              <select id="photo-mode">
                  ${modes.map(([value, label]) => `<option value="${value}" ${state.mode === value ? 'selected' : ''}>${label}</option>`).join('')}
              </select>
          </label>
          <p class="gallery-manager-copy">
              ${copy}
          </p>
          <div class="photo-manager-list">
              ${list.map((img, i) => photoRow(img, i, list, state)).join('') || '<p class="portfolio-image-note">Ingen bilder valgt for publisering.</p>'}
          </div> ${hidden.length ? `
          <details class="hidden-gallery" open>
              <summary>Skjulte kildebilder (${hidden.length})</summary>
              <div class="photo-manager-list">
                  ${hidden.map((img, i) => photoRow(img, i, hidden, state, true)).join('')}
              </div>
          </details>
      ` : ''} ${state.mode !== 'inherit' ? `
          <div class="gallery-upload-box">
              <label for="upload-photos">Legg til egne bilder</label>
              <input class="upload-control" type="file" id="upload-photos" accept="image/jpeg,image/png,image/webp" multiple>
              <p class="portfolio-image-note">JPG, PNG eller WebP (maks. 10 MB per bilde). Bildene brukes bare lokalt i
                  prototypen.</p>
          </div>
      ` : ''}
      </section>
  `;
}

function lightboxMarkup() {
  const gallery = model.viewState.gallery;
  if (!gallery.lightbox) return '';
  const list = galleryItems(gallery.lightbox.kind, gallery.lightbox.id);
  const img = list.find(x => x.id === gallery.lightbox.imageId) || list[0];
  if (!img) return '';
  const index = list.findIndex(x => x.id === img.id);
  return `
      <div class="lightbox" role="dialog" aria-modal="true" aria-label="Stort bilde">
          <div class="lightbox-inner">
              <header class="lightbox-head"><strong>${esc(getSourceShip(gallery.lightbox.id).name)} · ${esc(img.label)}</strong>
                  ${btn('Lukk ×', 'close-lightbox', '', 'id="lightbox-close"')}
              </header>
              ${imageMarkup(img, 'lightbox-photo')}
              <div class="lightbox-footer">
                  ${list.length > 1 ? btn('‹ Forrige', 'lightbox-prev') : ''}
                  <span>${index + 1} av ${list.length}</span>
                  ${list.length > 1 ? btn('Neste ›', 'lightbox-next') : ''}
              </div>
          </div>
      </div>
  `;
}

function focusLightbox() {
  const close = root.querySelector('#lightbox-close');
  if (close?.focus) close.focus();
}
