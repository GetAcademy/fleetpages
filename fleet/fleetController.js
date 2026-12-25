function fleetMatches() {
  const q = model.viewState.fleet.filter.trim().toLowerCase();
  return [...model.domain.fleet].map(getFleetShip).filter(v => !q || [v.name, v.type, v.imo, v.mmsi, v.call].some(x => String(x ?? '').toLowerCase().includes(q)));
}

function setFleetFilter(value) {
  model.viewState.fleet.filter = value;
  updateFleetFilter();
}
