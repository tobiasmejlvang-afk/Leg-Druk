# Afprøv Kvitteringen, tak!

Selve spillet kræver ingen eksterne pakker. Fra projektets rod kan reglerne testes med Node.js 20.11 eller nyere.

```sh
node --test tests/engine.test.mjs tests/kiosk.test.mjs
```

De fem ekstra browsertest kræver Playwright-biblioteket og Chromium eller Edge. De bruger en separat, midlertidig browserprofil. Byg først HTML-filen og kør derefter testene fra projektets rod.

```sh
node scripts/portable.mjs
node qa/play-party.cjs
node qa/extra.cjs
node qa/effects.cjs
node qa/levels.cjs
node qa/mixer.cjs
```

- Den første test spiller seks runder med Tobias, Liv og Bo. Den skifter det gemte facit midlertidigt for at kontrollere, at hverken tekst, styling eller tilgængelighedsmærkater i den offentlige visning afslører det rigtige svar. Den prøver også dobbelttryk, delt førsteplads, genindlæsning, simuleret baggrundsskift og en ny omgang.
- Den anden test prøver bl.a. datemissionen, strøg og knapper, tidsudløb, 3 og 8 spillere, manuel afslutning, genoptagelse og skift til en eksisterende kortpakke. Den tager skærmbilleder i både mobil- og tabletformat i mappen `qa/`.
- Den tredje test kontrollerer animationer, lyde og nedtælling med effekter slået til og fra samt med systemets indstilling for reduceret bevægelse. Den måler Web Audio-kald i browseren.
- Den fjerde test vælger alle fire niveauer med simulerede tryk. Den tjekker alle seks runder i hver trækning, ser første mission og varer, genindlæser og skifter niveau med samme navne på telefon og tablet.
- Den femte test prøver »Bland selv« med tal, plus, minus og flueben. Den tester ugyldige valg, annullering, genindlæsning, otte oversprungne runder, en genkamp, et enkelt niveau og alle 306 scenarier. Den springer direkte til sidste overdragelse i det længste spil ved at ændre testprofilens lokale rundetæller.
- For at teste vejen fra den oprindelige app, start `node scripts/serve.mjs` i en anden terminal og kør `node qa/extra.cjs http://127.0.0.1:4173/`.

Berøring, baggrundsskift og skærmstørrelser er simuleret. Testene kan ikke bekræfte adfærden ved fysisk skærmlås eller i Samsung Internet på en Galaxy Tab S8 Ultra.
