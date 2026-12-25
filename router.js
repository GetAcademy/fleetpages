const routes = {
  home: '/',
  search: '/finn-skip',
  fleet: '/min-flate',
  publishing: '/publisering/utseende',
  integration: '/publisering/integrasjon',
  address: '/publisering/publiseringsadresse',
  preview: '/forhandsvisning',
};

function routeFor(page, id) {
  if (page === 'ship') return '#/skip/' + id;
  if (page === 'publicShip') return '#/forhandsvisning/skip/' + id;
  return '#' + routes[page];
}

function navigate(page, id) {
  const hash = routeFor(page, id);
  if (location.hash === hash) readRoute();
  else location.hash = hash;
}

function parseRoute() {
  const path = location.hash.slice(1).replace(/\/$/, '') || '/';
  if (path === '/publisering') return { page: 'publishing' };

  const match = path.match(/^\/(skip|forhandsvisning\/skip)\/(\d+)$/);
  if (match) {
    const id = Number(match[2]);
    if (!model.domain.ships.some(ship => ship.id === id)) return { page: 'home' };
    if (match[1] === 'skip') return { page: 'ship', id };
    if (model.domain.published.has(id)) return { page: 'publicShip', id };
    return { page: 'preview' };
  }

  const page = Object.keys(routes).find(key => routes[key] === path);
  return { page: page || 'home' };
}

function readRoute() {
  const { page, id } = parseRoute();
  const hash = routeFor(page, id);
  if (location.hash !== hash) history.replaceState(null, '', hash);

  model.app.currentPage = page;
  if (id) model.app.selectedShipId = id;
  model.viewState.gallery.lightbox = null;
  updateView();

  // Gamle direktelenker åpner riktig del av den samlede innstillingssiden.
  if (page === 'address' || page === 'integration') {
    document.getElementById(page + '-section').scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}
