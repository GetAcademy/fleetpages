function presetTile(key, p) {
  const swatches = [p.background, p.brand, p.headline].map(color => `<i style="background:${color}"></i>`).join('');
  return btn(`<span class="swatches" aria-hidden="true">${swatches}</span>${p.label}`, 'preset-' + key, 'preset-tile', `aria-pressed="${matchesPreset(p)}"`);
}

function layoutOptions() {
  const options = [['cards', 'Kort', 'M3 4h7v16H3z M14 4h7v16h-7z M3 13h7m4 0h7'], ['list', 'Liste', 'M3 5h4v4H3z M3 15h4v4H3z M11 7h10M11 17h10'], ['feature', 'Stort bilde', 'M3 4h18v16H3z M3 16l6-6 4 4 3-3 5 5']];
  return options.map(([id, label, path]) => btn(`
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.7"><path d="${path}" /></svg>${label}
  `, 'layout-' + id, 'view-choice', `aria-pressed="${model.domain.publishing.layout === id}"`)).join('');
}

function colorField(id, label, value) {
  return `
      <label class="colorfield">
          <input type="color" id="${id}" value="${value}"> ${label}<span class="spacer"></span>
          <span class="color-value" id="${id}-value">
              ${value}
          </span>
      </label>
  `;
}

function previewButton(cls = 'primary') {
  return btn(ico('external-link') + ' Vis i full størrelse', 'preview-site', cls);
}

function miniPreview() {
  return `<div class="preview-browser ${model.viewState.publishing.device === 'mobile' ? 'device-mobile' : 'device-desktop'}">${publicShell(publicFleetBody(), true)}</div>`;
}

function updateDesignPreview() {
  const settings = model.domain.publishing;
  const live = root.querySelector('#settings-preview-content');
  if (!live) {
    updateView();
    return;
  }
  const scrollTop = live.querySelector('.preview-browser')?.scrollTop || 0;
  live.innerHTML = miniPreview();
  live.querySelector('.preview-browser').scrollTop = scrollTop;
  for (const [key, p] of Object.entries(presets)) root.querySelector(`[data-action="preset-${key}"]`).setAttribute('aria-pressed', String(matchesPreset(p)));
  for (const [id, value] of Object.entries({
    brand: settings.brand,
    headline: settings.headline,
    background: settings.background
  })) {
    const input = root.querySelector('#' + id),
      label = root.querySelector('#' + id + '-value');
    if (input && input.value !== value) input.value = value;
    if (label) label.textContent = value;
  }
  const dark = darkBackground(settings.background);
  for (const [id, isActive] of [['#tone-light', !dark], ['#tone-dark', dark]]) {
    const b = root.querySelector(id);
    if (b) {
      b.classList.toggle('selected', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    }
  }
  const notice = root.querySelector('#contrast-notice');
  if (notice) {
    const low = contrast(settings.headline, settings.background) < 3 || contrast(settings.brand, settings.background) < 3;
    notice.hidden = !low;
  }
}

function designPage() {
  const settings = model.domain.publishing;
  const dark = darkBackground(settings.background);
  const contrastLow = contrast(settings.headline, settings.background) < 3 || contrast(settings.brand, settings.background) < 3;
  return panel('Publiseringsinnstillinger', '', previewButton('') + btn('Lagre innstillinger', 'save-design', 'primary'), `
      <div class="settings-stack">
          <section class="panel preset-strip" id="appearance-section">
              <h2>Ferdige oppsett</h2>
              <div class="preset-grid">
                  ${Object.entries(presets).map(([key, p]) => presetTile(key, p)).join('')}
              </div>
          </section>
          <div class="settings-layout">
              <div class="settings-controls">
                  <section class="panel pad settings-section">
                      <h2>Visning</h2>
                      <div class="view-options">
                          ${layoutOptions()}
                      </div>
                      <h2>Farger og typografi</h2>
                      <div class="tone-controls">
                          ${btn('☀ Lyst', 'tone-light', !dark ? 'selected' : '', 'id="tone-light" aria-pressed="' + !dark + '"')}
                          ${btn('☾ Mørkt', 'tone-dark', dark ? 'selected' : '', 'id="tone-dark" aria-pressed="' + dark + '"')}
                      </div>
                      <div class="settings-colors">
                          ${colorField('brand', 'Aksentfarge', settings.brand)}
                          ${colorField('headline', 'Overskriftsfarge', settings.headline)}
                          ${colorField('background', 'Bakgrunnsfarge', settings.background)}
                      </div>
                      <p class="muted small" id="contrast-notice" style="margin-bottom:10px" ${contrastLow ? '' : 'hidden'}>En av fargene kan
                          ha svak kontrast mot bakgrunnen.</p>
                      <label class="field" style="margin-bottom:0">
                          <span>Skrifttype</span>
                          <select id="font">
                              ${Object.keys(fontFamilies).map(name => `<option value="${esc(name)}" ${settings.font === name ? 'selected' : ''}>${esc(name)}</option>`).join('')}
                          </select>
                      </label>
                  </section>
                  <section class="panel pad settings-section">
                      <h2>Felter i flåtevisningen</h2>
                      <div class="field-options">
                          ${fieldOptions()}
                      </div>
                  </section>
              </div>
              <section class="panel pad live-preview-panel">
                  <div class="section-h">
                      <h2>Forhåndsvisning</h2>
                      <div class="actions">
                          ${deviceButton('desktop', 'PC', 'monitor')}
                          ${deviceButton('mobile', 'Mobil', 'smartphone')}
                      </div>
                  </div>
                  <div id="settings-preview-content">
                      ${miniPreview()}
                  </div>
              </section>
          </div>
          ${addressSection()}
          ${integrationSection()}
          <div class="settings-actions-bottom">
              ${btn('Lagre innstillinger', 'save-design', 'primary')}
          </div>
      </div>
  `);
}

function addressSection() {
  return `
      <section class="panel pad settings-section" id="address-section">
          <div class="section-h">
              <h2>Publiseringsadresse</h2>
              <span class="status">${ico('check-circle')} Aktiv</span>
          </div>
          <p class="muted">Del flåtesidens egen adresse, eller vis den på rederiets nettsted.</p>
          <div class="row" style="margin-top:13px">
              <input id="public-url" aria-label="Publiseringsadresse" value="${publicUrl}" readonly
                  style="flex:1;min-width:150px">
              ${btn(ico('copy') + ' Kopier adresse', 'copy-url')}
          </div>
          <p class="muted small" style="margin-top:10px">Eksempeladresse · I prototypen brukes forhåndsvisningen for å se
              flåtesiden.</p>
      </section>
  `;
}

function integrationSection() {
  return `
      <section class="panel pad settings-section" id="integration-section">
          <h2>Integrasjon</h2>
          <h3 style="margin-top:15px">Tillatte domener</h3>
          <p class="muted small" style="margin-top:4px">Nettsteder som får bygge inn flåtevisningen.</p>
          ${model.domain.publishing.domains.map((d, i) => `
          <div class="domain-row">
              ${ico('check-circle')}<strong>
                  ${esc(d)}
              </strong>
              <div class="spacer"></div>
              ${btn('Fjern', 'remove-domain-' + i, 'plain')}
          </div>
      `).join('')}
          <div class="row">
              <input id="new-domain" value="${esc(model.viewState.publishing.domainDraft)}" aria-label="Nytt domene" placeholder="www.dittdomene.no"
                  style="flex:1;min-width:140px">
              ${btn('+ Legg til domene', 'add-domain')}
          </div>
          <div style="margin-top:24px;border-top:1px solid var(--line);padding-top:17px">
              <div class="section-h">
                  <h3>Integrasjonskode</h3>
                  ${btn(ico('copy') + ' Kopier kode', 'copy-code')}
              </div>
              <p class="muted small">Lim inn koden på siden der flåten skal vises.</p>
              <pre id="embed-code" class="code">&lt;div data-fleetpages-fleet="fjordvik"&gt;&lt;/div&gt;\n&lt;script src="https://fleet.example/embed.js" defer&gt;&lt;/script&gt;</pre>
              <div class="muted small">Eksempelkode for JavaScript-integrasjon. Ingen passord kreves for besøkende.</div>
          </div>
      </section>
  `;
}

function fieldOptions() {
  const labels = {
    type: 'Skipstype',
    built: 'Byggeår',
    length: 'Lengde',
    tonnage: 'Tonnasje',
    imo: 'IMO-nummer'
  };
  const fields = model.domain.publishing.fields;
  return Object.entries(labels).map(([key, label]) => `
    <label class="check-row">
      <input type="checkbox" data-field="${key}" ${fields[key] ? 'checked' : ''}> ${label}
    </label>
  `).join('');
}

function deviceButton(device, label, icon) {
  const active = model.viewState.publishing.device === device;
  return btn(ico(icon) + ' ' + label, 'device-' + device, active ? 'primary' : '',
    `aria-label="${label}" aria-pressed="${active}"`);
}
