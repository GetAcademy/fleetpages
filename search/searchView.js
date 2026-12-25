function findPage() {
  const list = matchingSource();
  const available = list.filter(ship => !model.domain.fleet.has(ship.id));
  const count = available.filter(ship => model.viewState.search.picked.has(ship.id)).length;
  const allPicked = count > 0 && count === available.length;
  return panel('Finn skip', '', '', `
      <div class="panel pad search-demo" style="margin-bottom:16px">
          <div class="search-line">
              <label class="field search" style="margin:0">
                  <span>Skipsnavn, rederi eller identifikator</span>
                  <input aria-label="Søk i skipsdatabasen" value="Fjordvik" disabled>
              </label>
              ${btn('Søk', 'do-search', 'primary', 'disabled')}
          </div>
          <div class="filter-grid">
              <label class="field">
                  <span>Skipstype / kategori</span>
                  <select disabled>
                      <option>Alle</option>
                  </select>
              </label>
              <label class="field">
                  <span>Flagg</span>
                  <select disabled>
                      <option>Alle</option>
                  </select>
              </label>
              <label class="field">
                  <span>Rederinasjon</span>
                  <select disabled>
                      <option>Alle</option>
                  </select>
              </label>
              <label class="field">
                  <span>Byggeår fra</span>
                  <input type="text" placeholder="År" disabled>
              </label>
              <label class="field">
                  <span>Byggeår til</span>
                  <input type="text" placeholder="År" disabled>
              </label>
          </div>
          <p class="demo-note">${ico('info')} Dette er et eksempelsøk. Søk og filtre er deaktivert i prototypen; treffene
              nedenfor er fiktive.</p>
      </div>
      <div class="panel">
          <div class="toolbar"><strong>${list.length} treff</strong>
              <div class="spacer"></div>
              ${btn(ico('plus') + ' Legg til i min flåte (' + count + ')', 'add-selected', 'cross-action', count ? '' : 'disabled')}
          </div>
          <div class="tablewrap">
              <table>
                  <thead>
                      <tr>
                          <th>
                              <input type="checkbox" aria-label="Velg alle nye skip" id="select-all"
                                  ${allPicked ? 'checked' : ''} ${available.length ? '' : 'disabled'}>
                          </th>
                          <th>Skip</th>
                          <th>IMO / MMSI</th>
                          <th>Byggeår</th>
                          <th></th>
                      </tr>
                  </thead>
                  <tbody>
                      ${list.map(searchRow).join('')}
                  </tbody>
              </table>
          </div>
      </div>
  `);
}

function searchRow(v) {
  const inFleet = model.domain.fleet.has(v.id);
  const picked = model.viewState.search.picked.has(v.id);
  return `
          <tr>
              <td>
                  <input aria-label="Velg ${esc(v.name)}" type="checkbox" data-pick="${v.id}" ${inFleet ? 'disabled checked' : picked ? 'checked' : ''}>
              </td>
              <td>
                  <div class="cellship">
                      ${photo(v, 'thumb')}
                      <div>
                          ${btn(esc(v.name), 'detail-' + v.id, 'name-btn')}
                          <span class="small muted">
                              ${esc(v.type)}
                          </span>
                      </div>
                  </div>
              </td>
              <td>
                  ${esc(v.imo || v.mmsi)}<br>
                  <span class="muted small">${esc(v.loa)} m · NOR</span>
              </td>
              <td>
                  ${esc(v.built)}
              </td>
              <td>
                  ${inFleet ? '<span class="status"> ' + ico('check-circle') + ' I min flåte</span>' : btn('+ Legg til i min flåte', 'add-' + v.id, 'cross-action')}
              </td>
          </tr>
      
  `;
}
