# FleetPages

Dette er en statisk prototype bygd på emne 2-måten. Åpne index.html direkte, eller kjør `python -m http.server 8000` i rotmappen. GitHub Pages bruker de samme filene.

- `model.js` inneholder én modell. `app` holder gjeldende side og skip, `viewState` holder midlertidige valg, og `domain` holder dataene. Kildedata og rederiets overstyringer er adskilt.
- `router.js` leser URL-fragmentet. `app.js` kobler hendelser til controllere og velger riktig visning i `updateView()`.
- Finn den aktuelle siden i `home/`, `search/`, `fleet/`, `ship/`, `publishing/` eller `preview/`. View-funksjoner returnerer HTML. Controllere oppdaterer modellen og ber om ny visning. Behold fokus i tekstfelt ved å oppdatere bare den delen som endres under inntasting.
- `navigationView.js` lager menyen. Fargene i `css/navigation.css` deles med forsiden. Annen CSS ligger i egne filer under `css/`. Bildene i `images/` er to WebP-filer med flere bilder i hver.
- Skript lastes med vanlige script-tagger i index.html. Nye funksjoner må være definert når app.js starter. Bruk `esc()` for tekst fra bruker eller data i HTML.
- `preview/previewView.js` brukes både på publiseringssiden og i full forhåndsvisning. Lagrede publiseringsvalg bruker localStorage-nøkkelen `fleetpages-design`. Flåteendringer og opplastede bilder lever bare i minnet.

Test berørte sider på PC og mobil. Sjekk gjerne både et eget skip (#/skip/1) og et skip utenfor flåten (#/skip/4) ved endringer i navigasjonen.
