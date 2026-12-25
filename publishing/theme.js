const fontFamilies = {
  'Inter': '"Inter",system-ui,sans-serif',
  'Roboto': '"Roboto",Arial,sans-serif',
  'Montserrat': '"Montserrat",sans-serif',
  'Manrope': '"Manrope",sans-serif',
  'Work Sans': '"Work Sans",sans-serif',
  'DM Sans': '"DM Sans",sans-serif',
  'Oswald': '"Oswald",sans-serif',
  'Fraunces': '"Fraunces",Georgia,serif',
  'Cormorant Garamond': '"Cormorant Garamond",Georgia,serif',
  'Arial': 'Arial,Helvetica,sans-serif',
  'Verdana': 'Verdana,Geneva,sans-serif',
  'Georgia': 'Georgia,"Times New Roman",serif',
  'Tahoma': 'Tahoma,sans-serif',
  'Trebuchet': '"Trebuchet MS",sans-serif',
  'Palatino': '"Palatino Linotype",Palatino,serif',
  'System': 'system-ui,sans-serif'
};
const presets = {
  classic: {
    label: 'Maritim',
    layout: 'cards',
    background: '#f5f7f7',
    brand: '#087b83',
    headline: '#173a4b',
    font: 'Inter'
  },
  dark: {
    label: 'Mørk',
    layout: 'cards',
    background: '#142632',
    brand: '#70d9dc',
    headline: '#f0f6fa',
    font: 'Inter'
  },
  editorial: {
    label: 'Redaksjonell',
    layout: 'feature',
    background: '#f6efe4',
    brand: '#a35b32',
    headline: '#342b24',
    font: 'Georgia'
  },
  compact: {
    label: 'Kompakt',
    layout: 'list',
    background: '#eaf1f8',
    brand: '#245b9e',
    headline: '#18334e',
    font: 'Arial'
  }
};

function rgb(hex) {
  return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
}

function luminance(hex) {
  const [r, g, b] = rgb(hex).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
}
const darkBackground = hex => luminance(hex) < .22;

function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((a, b) => b - a);
  return (l1 + .05) / (l2 + .05);
}

function palette(bg) {
  const dark = darkBackground(bg);
  return {
    dark,
    surface: dark ? 'color-mix(in srgb,' + bg + ' 77%,#3f5d69)' : 'color-mix(in srgb,' + bg + ' 38%,#fff)',
    ink: dark ? '#edf4f7' : '#17343c',
    muted: dark ? '#b9cdd4' : '#536f78',
    line: dark ? '#405764' : '#dce5e8'
  };
}

function siteVars() {
  const settings = model.domain.publishing;
  const p = palette(settings.background);
  return `--brand:${settings.brand};--headline:${settings.headline};--site-bg:${settings.background};--site-surface:${p.surface};--site-text:${p.ink};--site-muted:${p.muted};--site-line:${p.line};--site-font:${fontFamilies[settings.font] || fontFamilies.Inter};color-scheme:${p.dark ? 'dark' : 'light'}`;
}
const isHex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

function matchesPreset(p) {
  const settings = model.domain.publishing;
  return p.layout === settings.layout && p.brand === settings.brand && p.headline === settings.headline && p.background === settings.background && p.font === settings.font;
}
