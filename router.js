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
  if (page === 'shipPreview') return '#/skip/' + id + '/forhandsvisning';
  if (page === 'publicShip') return '#/forhandsvisning/skip/' + id;
  return '#' + routes[page];
}

function navigate(page, id, state = null) {
  const hash = routeFor(page, id);
  if (location.hash !== hash) history.pushState(state, '', hash);
  readRoute();
}

function parseRoute() {
  const path = location.hash.slice(1).replace(/\/$/, '') || '/';
  if (path === '/publisering') return { page: 'publishing' };

  const editorPreview = path.match(/^\/skip\/(\d+)\/forhandsvisning$/);
  if (editorPreview) {
    const id = Number(editorPreview[1]);
    return model.domain.fleet.has(id) ? { page: 'shipPreview', id } : { page: 'fleet' };
  }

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
  if (isPreview(page)) {
    model.viewState.preview = history.state?.origin ?? {
      returnPage: page === 'shipPreview' ? 'ship' : 'publishing',
      returnShipId: page === 'shipPreview' ? id : null,
      scrollTop: 0,
    };
  }
  model.viewState.gallery.lightbox = null;
  updateView();

  // Gamle direktelenker åpner riktig del av den samlede innstillingssiden.
  if (history.state?.scrollTop != null) {
    window.scrollTo(0, history.state.scrollTop);
  } else if (page === 'address' || page === 'integration') {
    document.getElementById(page + '-section').scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}
