const root = document.getElementById('ship-prototype'),
  scene = root.querySelector('#ship-scene');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[c]);
const btn = (label, action, cls = '', attrs = '') => `
    <button class="${cls}" data-action="${action}" ${attrs}>
        ${label}
    </button>
`;
const photo = (v, cls = '') => `
    <div class="ship-photo p${v.pic} ${cls}" role="img" aria-label="Illustrasjonsfoto av ${esc(v.name)}"></div>
`;
const publicationBadge = id => model.domain.published.has(id) ? `<span class="status">${ico('check-circle')} Publisert</span>` : `<span class="status draft">Utkast</span>`;
const spec = (label, val) => `
    <div class="spec">
        <label>
            ${label}
        </label>
        <div>
            ${esc(val || '–')}
        </div>
    </div>
`;

function panel(title, sub, actions, body) {
  return `
      <div class="heading">
          <div>
              <h1>
                  ${title}
              </h1>
              ${sub ? `<p class="muted">${sub}</p>` : ''}
          </div>
          <div class="actions">
              ${actions || ''}
          </div>
      </div>${body}
  `;
}
let toastTimer;

function toast(msg) {
  clearTimeout(toastTimer);
  const el = root.querySelector('#ship-toast');
  el.textContent = msg;
  el.classList.add('show');
  toastTimer = setTimeout(() => {
    if (el.isConnected) el.classList.remove('show');
  }, 3000);
}
