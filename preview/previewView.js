function publicShell(body, mini = false) {
  return `
      <div class="public ${mini ? 'mini-public' : ''}" style='${siteVars()}'>
          <header class="public-top">
              <div class="public-word">FJORDVIK<small>HAVDRIFT</small></div>
              <div class="public-nav">
                  <span>Om oss</span><strong>Vår flåte</strong>
                  <span>Kontakt</span>
              </div>
          </header>
          ${body}
          <div class="public-foot">Fjordvik Havdrift AS · Eksempelvisning</div>
      </div>
  `;
}

function publicFacts(v) {
  const items = [
    ['length', 'Lengde', v.loa + ' m'],
    ['built', 'Byggeår', v.built],
    ['tonnage', 'Tonnasje', v.gt + ' GT'],
    ['imo', 'IMO-nummer', v.imo || '–']
  ].filter(([key]) => model.domain.publishing.fields[key]);
  if (!items.length) return '';
  const facts = items.map(([key, label, value]) =>
    `<div data-public-field="${key}"><b>${esc(value)}</b>${label}</div>`
  );
  return `<div class="shipfacts">${facts.join('')}</div>`;
}

function publicCard(v) {
  return `
      <article class="public-card">
          ${coverPhoto(v)}
          <div class="pcbody">
              <h2>
                  ${esc(v.name)}
              </h2>
              ${model.domain.publishing.fields.type ? `<p data-public-field="type">${esc(v.type)}</p>` : ''}
              ${publicFacts(v)}
              ${btn('Se fartøy ' + ico('arrow-right'), 'public-' + v.id)}
          </div>
      </article>
  `;
}

function publicFleetBody() {
  const vs = [...model.domain.published].map(getFleetShip);
  return `
      <div class="public-body">
          <div class="public-title">Vår flåte</div>
          <p class="site-intro">Fartøy tilpasset krevende maritime operasjoner langs norskekysten.</p>
          <div class="public-grid ${model.domain.publishing.layout}">
              ${vs.map(publicCard).join('') || '<p>Ingen fartøy publisert.</p>'}
          </div>
      </div>
  `;
}

function publicFleet() {
  return publicShell(publicFleetBody());
}

function publicDetail() {
  const v = getFleetShip(model.app.selectedShipId);
  return publicShell(`
      <div class="public-body">
          <div class="breadcrumb">
              ${btn(model.app.currentPage === 'shipPreview' ? 'Se hele flåten' : '← Tilbake til flåten', 'go-preview', 'plain')}
          </div>
          <div class="public-title">
              ${esc(v.name)}
          </div>
          <p class="site-intro">${esc(v.type)} · ${esc(v.built)}</p>
          <div class="public-detail">
              <div>
                  ${galleryView(v, 'public')}
              </div>
              <div class="facts-panel">
                  <h2>Tekniske spesifikasjoner</h2>
                  <div class="specs">
                      ${spec('Lengde', v.loa + ' m')}
                      ${spec('Bredde', v.breadth + ' m')}
                      ${spec('Byggeår', v.built)}
                      ${spec('Bruttotonnasje', v.gt + ' GT')}
                      ${spec('Hastighet', v.speed + ' kn')}
                      ${spec('IMO-nummer', v.imo)}
                  </div>
              </div>
          </div>
          ${v.desc ? `
          <div class="public-info">
              <h2 style="margin-bottom:8px">Om fartøyet</h2>
              <p>
                  ${esc(v.desc)}
              </p>
          </div>
      ` : ''}
      </div>
  `);
}

function previewToolbar() {
  const { returnPage, returnShipId } = model.viewState.preview;
  const { currentPage, selectedShipId } = model.app;
  const draft = currentPage === 'shipPreview' && !model.domain.published.has(selectedShipId);
  const fromSettings = ['publishing', 'address', 'integration'].includes(returnPage);
  let backLabel = '← Tilbake til min flåte';
  if (fromSettings) backLabel = '← Tilbake til publiseringsinnstillinger';
  if (returnPage === 'ship') {
    backLabel = selectedShipId === returnShipId
      ? '← Tilbake til redigering'
      : '← Rediger ' + esc(getFleetShip(returnShipId).name);
  }

  return `
    <div class="preview-toolbar">
      <div>
        <strong>${draft ? 'Forhåndsvisning av utkast' : 'Forhåndsvisning'}</strong>
        <span class="small">${draft ? 'Fartøyet er ikke publisert.' : 'Slik ser siden ut for besøkende.'}</span>
      </div>
      <div class="actions">
        ${btn(backLabel, 'close-preview', 'preview-return')}
        ${fromSettings ? '' : btn('Publiseringsinnstillinger', 'go-publishing', 'primary')}
      </div>
    </div>
  `;
}
