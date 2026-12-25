function editShip(field, value) {
  const id = model.app.selectedShipId;
  model.domain.overrides[id] = {
    ...model.domain.overrides[id],
    [field]: value
  };
}

function setShipPublished(visible) {
  const shipId = model.app.selectedShipId;
  if (visible) model.domain.published.add(shipId);
  else model.domain.published.delete(shipId);
  updateView();
}

function saveShip() {
  updateView();
  toast('Endringer lagret for egen flåte.');
}
