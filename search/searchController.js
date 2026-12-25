function matchingSource() {
  return model.domain.ships;
}

function pickShip(id, checked) {
  if (checked) model.viewState.search.picked.add(id);
  else model.viewState.search.picked.delete(id);
}

function selectAllShips(checked) {
  for (const ship of matchingSource()) {
    if (!model.domain.fleet.has(ship.id)) pickShip(ship.id, checked);
  }
  updateView();
}

function addToFleet(id) {
  model.domain.fleet.add(id);
  model.viewState.search.picked.delete(id);
}

function addSelectedShips() {
  for (const id of model.viewState.search.picked) addToFleet(id);
  updateView();
  toast('Valgte skip lagt til i min flåte.');
}

function addShip(id) {
  addToFleet(id);
  updateView();
  toast(getSourceShip(id).name + ' er lagt til i min flåte.');
}
