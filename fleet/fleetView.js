function fleetRows(vs) {
  return vs.map(v => `
      <tr>
          <td>
              <div class="cellship">
                  ${coverPhoto(v, 'thumb')}
                  <div>
                      ${btn(esc(v.name), 'detail-' + v.id, 'name-btn')}
                      <span class="small muted">${esc(v.type)} · ${esc(v.loa)} m</span>
                  </div>
              </div>
          </td>
          <td>
              ${esc(v.built)}
          </td>
          <td>
              ${publicationBadge(v.id)}
          </td>
          <td>
              ${btn('Åpne', 'detail-' + v.id)}
          </td>
      </tr>
  `).join('') || '<tr><td colspan="4">Ingen skip matcher søket.</td></tr>';
}

function updateFleetFilter() {
  const vs = fleetMatches();
  root.querySelector('#fleet-rows').innerHTML = fleetRows(vs);
  root.querySelector('#fleet-count').textContent = `${vs.length} av ${model.domain.fleet.size} skip`;
}

function fleetPage() {
  const vs = fleetMatches();
  return panel('Min flåte', `${model.domain.fleet.size} skip i porteføljen · ${model.domain.published.size} publisert`, btn(ico('plus') + ' Legg til skip', 'go-search', 'primary'), `
      <div class="panel">
          <div class="toolbar">
              <div class="search">
                  ${ico('search')}
                  <input id="fleet-filter" aria-label="Søk i min flåte" placeholder="Søk i min flåte" value="${esc(model.viewState.fleet.filter)}">
              </div>
              ${btn(ico('external-link') + ' Forhåndsvis nettstedet', 'preview-site')}
          </div>
          <div class="tablewrap">
              <table class="fleet-table">
                  <thead>
                      <tr>
                          <th>Skip</th>
                          <th>Byggeår</th>
                          <th>Publisering</th>
                          <th>Handling</th>
                      </tr>
                  </thead>
                  <tbody id="fleet-rows">
                      ${fleetRows(vs)}
                  </tbody>
              </table>
          </div>
          <div class="foot" id="fleet-count" aria-live="polite">${vs.length} av ${model.domain.fleet.size} skip</div>
      </div>
      <div class="section-h" style="margin-top:22px">
          <h2>Nettpublisering</h2>
      </div>
      <div class="panel pad">
          <div class="row">
              <div>
                  <span class="status">${ico('globe')} Aktiv</span>
                  <p style="margin-top:7px;font-weight:600">
                      ${publicUrl}
                  </p>
                  <p class="muted small">${model.domain.published.size} skip synlige for besøkende</p>
              </div>
              <div class="spacer"></div>
              ${btn('Publiseringsinnstillinger', 'go-publishing')}
          </div>
      </div>
  `);
}
