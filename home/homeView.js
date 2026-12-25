function homePage() {
  return `
      <main class="home-body">
          <div class="home-grid">
              <section class="world-card source-card">
                  <div class="world-icon">
                      ${ico('database')}
                  </div>
                  <h2>Shipping Publications</h2>
                  <p>Søk i skipsdatabasen, se originale skipsopplysninger og legg skip til i din egen flåte.</p>
                  <div class="world-actions">
                      ${btn('Finn skip ' + ico('arrow-right'), 'go-search', 'world-primary')}
                  </div>
              </section>
              <section class="world-card fleet-card">
                  <div class="world-icon">
                      ${ico('ship')}
                  </div>
                  <h2>FleetPages</h2>
                  <p>Administrer din egen flåte og hvordan den presenteres på nettstedet ditt.</p>
                  <div class="world-actions">
                      ${btn('Min flåte ' + ico('arrow-right'), 'go-fleet', 'world-primary')}
                      ${btn('Publiseringsinnstillinger ' + ico('arrow-right'), 'go-publishing', 'world-secondary')}
                  </div>
              </section>
          </div>
      </main>
  `;
}
