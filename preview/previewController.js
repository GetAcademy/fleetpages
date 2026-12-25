function openPreview(id) {
  const page = model.app.currentPage;
  if (page !== 'preview' && page !== 'publicShip') model.viewState.preview.returnPage = page;
  navigate(id ? 'publicShip' : 'preview', id);
}

function closePreview() {
  navigate(model.viewState.preview.returnPage);
}
