function choosePreset(key) {
  const settings = model.domain.publishing;
  const p = presets[key];
  if (!p) return;
  settings.layout = p.layout;
  settings.background = p.background;
  settings.brand = p.brand;
  settings.headline = p.headline;
  settings.font = p.font;
  updateView();
}

function chooseTone(dark) {
  const settings = model.domain.publishing;
  settings.background = dark ? '#102630' : '#f5f7f7';
  if (contrast(settings.headline, settings.background) < 4.5) settings.headline = dark ? '#f0f7fa' : '#173a4b';
  if (contrast(settings.brand, settings.background) < 3) settings.brand = dark ? '#66d8d0' : '#087b83';
  updateView();
}

function applyColorChange(id, value) {
  const settings = model.domain.publishing;
  if (!isHex(value)) return;
  if (id === 'brand') settings.brand = value;
  else if (id === 'headline') settings.headline = value;
  else if (id === 'background') {
    const changedTone = darkBackground(settings.background) !== darkBackground(value);
    settings.background = value;
    if (changedTone) {
      const dark = darkBackground(value);
      if (contrast(settings.headline, settings.background) < 4.5) settings.headline = dark ? '#f0f7fa' : '#173a4b';
      if (contrast(settings.brand, settings.background) < 3) settings.brand = dark ? '#66d8d0' : '#087b83';
    }
  }
  updateDesignPreview();
}
const designStorageKey = 'fleetpages-design';

function saveSettings() {
  try {
    window.localStorage.setItem(designStorageKey, JSON.stringify(model.domain.publishing));
    toast('Innstillingene er lagret i denne nettleseren.');
  } catch {
    toast('Kunne ikke lagre i nettleseren.');
  }
}

function restoreSettings() {
  const settings = model.domain.publishing;
  try {
    const saved = JSON.parse(window.localStorage.getItem(designStorageKey) || 'null');
    if (!saved) return;
    if (['cards', 'list', 'feature'].includes(saved.layout)) settings.layout = saved.layout;
    if (isHex(saved.brand)) settings.brand = saved.brand;
    if (isHex(saved.headline)) settings.headline = saved.headline;
    if (isHex(saved.background)) settings.background = saved.background;
    if (Object.hasOwn(fontFamilies, saved.font)) settings.font = saved.font;
    for (const key of Object.keys(settings.fields)) {
      if (typeof saved.fields?.[key] === 'boolean') settings.fields[key] = saved.fields[key];
    }
    if (Array.isArray(saved.domains) && saved.domains.every(d => typeof d === 'string')) settings.domains = saved.domains;
  } catch {
    // Behold standardvalgene hvis nettleseren ikke kan lese lagrede innstillinger.
  }
}

function changePublicationOption(input) {
  const settings = model.domain.publishing;
  const {
    id,
    value
  } = input;
  if (input.dataset.field) {
    settings.fields[input.dataset.field] = input.checked;
  } else if (id === 'font' && Object.hasOwn(fontFamilies, value)) {
    settings.font = value;
  } else return;
  updateDesignPreview();
}

function addDomain() {
  const settings = model.domain.publishing;
  const input = root.querySelector('#new-domain');
  const value = input.value.trim().toLowerCase();
  if (!value || settings.domains.includes(value)) {
    toast(value ? 'Domenet er allerede lagt til.' : 'Skriv inn et domene.');
    input.focus();
    return;
  }
  settings.domains.push(value);
  model.viewState.publishing.domainDraft = '';
  updateView();
}

function handlePublishingAction(action) {
  const settings = model.domain.publishing;
  if (action.startsWith('preset-')) return choosePreset(action.slice(7));
  if (action === 'tone-light' || action === 'tone-dark') return chooseTone(action === 'tone-dark');
  if (action === 'save-design') return saveSettings();
  if (action === 'copy-url') return copyText('public-url');
  if (action === 'copy-code') return copyText('embed-code');
  if (action === 'add-domain') return addDomain();
  if (action.startsWith('layout-')) settings.layout = action.slice(7);
  else if (action.startsWith('device-')) model.viewState.publishing.device = action.slice(7);
  else if (action.startsWith('remove-domain-')) settings.domains.splice(Number(action.slice(14)), 1);
  else return;
  updateView();
}

async function copyText(id) {
  const el = root.querySelector('#' + id);
  try {
    await navigator.clipboard.writeText(el.value || el.textContent);
    toast('Kopiert');
  } catch {
    if (el.select) el.select();
    else {
      const range = document.createRange();
      range.selectNodeContents(el);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    toast('Teksten er valgt – kopier den.');
  }
}
