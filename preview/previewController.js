function isPreview(page) {
  return ['preview', 'publicShip', 'shipPreview'].includes(page);
}

function openPreview(id) {
  const { currentPage, selectedShipId } = model.app;
  // Behold utgangspunktet også når man går videre til et annet fartøy.
  const origin = isPreview(currentPage) ? model.viewState.preview : {
    returnPage: currentPage,
    returnShipId: currentPage === 'ship' ? selectedShipId : null,
    scrollTop: window.scrollY,
  };

  if (currentPage === 'ship') {
    navigate('shipPreview', selectedShipId, { origin });
  } else {
    navigate(id ? 'publicShip' : 'preview', id, { origin });
  }
}

function closePreview() {
  const { returnPage, returnShipId, scrollTop } = model.viewState.preview;
  navigate(returnPage, returnShipId, { scrollTop });
}
