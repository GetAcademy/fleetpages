function currentSection() {
  const { currentPage, selectedShipId } = model.app;
  if (currentPage === 'ship') {
    return model.domain.fleet.has(selectedShipId) ? 'fleet' : 'search';
  }
  if (currentPage === 'address' || currentPage === 'integration') return 'publishing';
  return currentPage;
}

function menuLink(page, label, icon = '') {
  const current = model.app.currentPage === page ? 'page' : 'location';
  const marker = currentSection() === page ? `aria-current="${current}"` : '';
  return `<a href="${routeFor(page)}" data-nav="${page}" ${marker}>
            ${icon ? ico(icon) : ''}${label}
          </a>`;
}

function appHeader() {
  const source = currentSection() === 'search';
  return `
    <header class="app-header ${source ? 'source-header' : 'own-header'}">
      <div class="context-brand">
        <span class="mark">${ico(source ? 'database' : 'waves')}</span>
        <div>
          <div class="context-name">${source ? 'Shipping Publications' : 'FleetPages'}</div>
          ${source ? '<div class="context-note">Skipsdatabasen · kildedata (kun lesing)</div>' : ''}
        </div>
      </div>
      <nav class="global-nav" aria-label="Hovedmeny">
        ${menuLink('home', 'Forside')}
        <div class="menu-group source-card" role="group" aria-label="Shipping Publications">
          ${menuLink('search', 'Finn skip', 'database')}
        </div>
        <div class="menu-group fleet-card" role="group" aria-label="FleetPages">
          ${menuLink('fleet', 'Min flåte', 'ship')}
          ${menuLink('publishing', 'Publiseringsinnstillinger')}
        </div>
      </nav>
    </header>`;
}
