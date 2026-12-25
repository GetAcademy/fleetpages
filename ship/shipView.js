function sourceDetail(v, combined) {
  return `
      <section class="ship-world source-detail">
          <header class="world-heading">
              <div>
                  <h2>${ico('database')} ${combined ? 'Shipping Publications' : 'Originale skipsopplysninger'}</h2>
                  ${combined ? '<p>Kildedata · kun lesing</p>' : ''}
              </div>
          </header>
          <div class="world-content">
              <div class="photo-top">
                  <div>
                      ${galleryView(v, 'source')}
                  </div>
                  <div class="photo-facts">
                      <h3>Hovedopplysninger</h3>
                      <div class="specs">
                          ${spec('Skipsnavn', v.name)}
                          ${spec('Skipstype', v.type)}
                          ${spec('IMO-nummer', v.imo)}
                          ${spec('MMSI', v.mmsi)}
                          ${spec('Kallesignal', v.call)}
                          ${spec('Flagg', v.flag)}
                      </div>
                  </div>
              </div>
              <section class="world-section">
                  <h3>Rederi og bygging</h3>
                  <div class="specs">
                      ${spec('Rederi', v.company)}
                      ${spec('Eierrolle', 'Managing owner')}
                      ${spec('Byggeår', v.built)}
                      ${spec('Skrogmateriale', 'Aluminium')}
                  </div>
              </section>
              <section class="world-section">
                  <h3>Mål og tonnasje</h3>
                  <div class="specs">
                      ${spec('Lengde (LOA)', v.loa + ' m')}
                      ${spec('Bredde', v.breadth + ' m')}
                      ${spec('Bruttotonnasje', v.gt + ' GT')}
                      ${spec('Servicefart', v.speed + ' kn')}
                  </div>
              </section>
              <section class="world-section">
                  <h3>Kapasitet og utstyr</h3>
                  <div class="specs">
                      ${spec('Kapasitet', 'Batteripakke')}
                      ${spec('Fremdrift', 'Hybrid')}
                      ${spec('Utstyr', 'Dekkskran / vinsj')}
                  </div>
              </section>
          </div>
      </section>
  `;
}

function overrideField(label, key, value, original) {
  return `
      <label class="field">
          <span>
              ${label}
          </span>
          <input data-edit="${key}" value="${esc(value || '')}" placeholder="${esc(original)}">
      </label>
  `;
}

function ownDetail(v) {
  const local = model.domain.overrides[v.id] || {};
  return `
      <section class="ship-world own-detail">
          <header class="world-heading">
              <div>
                  <h2>${ico('ship')} Min flåte</h2>
                  <p>Egne opplysninger og overstyringer</p>
              </div>
              ${btn(ico('external-link') + ' Forhåndsvis fartøy', 'preview-ship', 'cross-action')}
          </header>
          <div class="world-content">
              <section class="world-section">
                  <h3 style="margin-bottom:6px">Presentasjon</h3>
                  <p class="muted small" style="margin-bottom:14px">Tomme overstyringsfelt bruker verdiene fra
                      skipsdatabasen.</p>
                  ${overrideField('Visningsnavn', 'name', local.name, v.name)}
                  ${overrideField('Visningstype', 'type', local.type, v.type)}
                  <label class="field">
                      <span>Presentasjonstekst</span>
                      <textarea data-edit="desc" placeholder="Skriv en egen beskrivelse av skipet">${esc(local.desc || '')}</textarea>
                  </label>
              </section>
              ${imageManager(v)}
              <section class="world-section">
                  <h3>Nettpublisering</h3>
                  <label class="check-row" style="margin-top:13px">
                      <input type="checkbox" id="publish-toggle" ${model.domain.published.has(v.id) ? 'checked' : ''}> Vis skipet på nettstedet
                  </label>
              </section>
              <div class="save-row">
                  ${btn('Lagre endringer', 'save', 'cross-action')}
              </div>
          </div>
      </section>
  `;
}

function detailPage() {
  const v = getSourceShip(model.app.selectedShipId),
    inFleet = model.domain.fleet.has(v.id);
  const actions = inFleet ? '' : btn(ico('plus') + ' Legg til i min flåte', 'add-' + v.id, 'cross-action');
  return panel(esc(v.name), '', actions, `<div class="ship-columns ${inFleet ? 'both' : ''}">${sourceDetail(v, inFleet)}${inFleet ? ownDetail(v) : ''}</div>`);
}
