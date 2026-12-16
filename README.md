# LEG & DRUK

Et dansk party-game command center bygget til tablet, mobil og desktop. Inspireret af Command Center-retningen i LEG&DRUK-designbeskrivelsen: sort krom, neon, store spilleflader og ét sammenhængende spilforløb.

## Start lokalt

Kræver Node.js 20.11 eller nyere. Ingen pakker skal installeres.

```sh
node scripts/serve.mjs
```

Åbn http://127.0.0.1:4173. Porten kan ændres med miljøvariablen `PORT`.

```sh
node --test tests/engine.test.mjs
node scripts/build.mjs
node scripts/serve.mjs dist
```

## Kvitteringen, tak!

Åbn **Spilpakker → Kvitteringen, tak! → Spil med pakken**. Genvejen `/#kvitteringen` åbner spillet direkte på den lokale server. En bærbar udgave med hele appen i én HTML-fil kan bygges med `node scripts/portable.mjs`. Den åbner på kioskspillet og behøver hverken server eller netforbindelse.

Værten indtaster 3–8 forskellige navne. En festtest har som standard seks runder. Med **Én tur til hver** får alle en tur som indkøber. Vælg **Start spillet** for at trække en hemmelig mission. Prøveknappen nedenunder giver en kendt første mission på et af de valgte niveauer.

Vælg **Grundpakken** eller tryk aktivt på **Under disken · 18+**. Begge pakker tilbyder seks runder og én tur til hver. En genkamp beholder holdet og pakken, nulstiller point og fortsætter i bunken.

### Under disken · 18+

Der er 18 kort med 54 missioner, 48 ekstravarer og 75 spørgsmål, der passer til bestemte varepar. Øvrige køb får et åbent spørgsmål. Vælg begge korttyper eller en favorit til hele spillet.

- **Forklar det lort** lader en anden spiller stille ét spørgsmål før afstemningen. Brug forslaget eller stil dit eget højt. Prøv kortet med sugekoppen og køb de første to varer for at høre om garantien.
- **Kunden har selv medbragt …** kommer hver tredje runde ved blandet spil. En anden spiller trækker, skriver eller siger en ekstra vare. Svar og facit ligger fast. Vælg denne korttype alene og tryk **Prøv brudesuiten** for at spille eksemplet med håndjern, glidecreme og slagterens nummerapparat.

Tryk **Ny bon** for et nyt kort til samme indkøber uden point. **Spring runden over** går videre til næste indkøber. Begge muligheder findes også i grundpakken. Et kasseret kort tæller som brugt i bunken. Den hemmelige skærm lukkes ved genindlæsning eller tab af fokus. Den offentlige bon kan genåbnes direkte under afstemningen.

### Grundpakken

Tryk på **Vælg selv** under **Antal runder**. I **Bland selv** kan du skrive tal direkte eller bruge plus og minus.

- Ret det samlede antal for at fordele runderne på de valgte niveauer. Tryk på fluebenene for at vælge niveauerne og fordele runderne ligeligt.
- Ret tallene på de enkelte niveauer for selv at bestemme fordelingen. Fem hyggelige, tre frække og nul grænseoverskridende giver fx otte runder i blandet rækkefølge.
- Vælg **Brug 8 runder** for at gemme eksemplet. Krydset lukker vinduet uden at ændre opsætningen. Tallene gemmes sammen med holdet i denne browser.

En omgang kan have 1–306 runder med højst 102 pr. niveau. Under **Skift** kan du også vælge en af de fire faste indstillinger.

| Missioner | Indhold | Scenarier |
|---|---|---:|
| Hyggelige (standard) | Skæve hverdagsuheld og søde påfund | 102 |
| Frække | Flirt, pinlige dates og frække hentydninger | 102 |
| Grænseoverskridende | Sex, tabuer og grove røverhistorier | 102 |
| Blandet | Alle tre niveauer, to runder af hver i en festtest | 306 |

Niveauet gælder hele scenariet med seks varer, tre mulige missioner og to forsvar pr. mission. Alle 15 varekombinationer er tilladt. Ved **Spil igen med samme hold** beholder I antal og fordeling. Hvert niveau har sin egen bunke, som først blandes igen, når alle scenarier på niveauet er brugt. I kan også ændre fordelingen fra resultatskærmen og beholde navnene.

Brug højttaleren til at slå kasselydene til eller fra. I **Spilleregler** kan I ændre appens indstilling for animationer. Spillet følger også enhedens indstilling for reduceret bevægelse.

1. Ræk telefonen videre. Indkøberen trykker **Jeg er klar**, vælger to varer og godkender.
2. Stryg hen over bonen eller tryk **Riv bonen af**, og vis så skærmen til bordet. De andre viser samtidig 1, 2 eller 3 fingre.
3. Afslør svaret og hør historien. Timeren er frivillig. Efter afsløringen kan I også læse to eksempler på køb.
4. Værten markerer de rigtige gæt og godkender. Hvert rigtigt gæt giver ét point. Hvis alle gætter rigtigt, er en fællesskål valgfri. Alle kan sige pas.

Tryk på rundetallet for at se stillingen eller begynde forfra. I kan forlade pakken og fortsætte fra spilvælgeren. Navne, køb og point gemmes separat i denne browser under `leg-druk.kiosk.v1` og `leg-druk.kiosk.v1.setup`. Brug samme fil eller webadresse og samme browser for at fortsætte. Flytning af HTML-filen, privat browsing eller begrænsninger på lokal lagring kan påvirke dette. Den fælles apps JSON-eksport omfatter ikke kioskspillet.

Spillet skjuler facit i brugerfladen. Der er ingen adgangskode, og en person med adgang til browserens lagring kan læse den gemte omgang. Et afbrudt hemmeligt valg gemmes med den neutrale overdragelse som startskærm.

## Det kan appen

- Seks spilmotorer: Lucky Spin med sekventielt hjulstop, to terninger, roulette, kort, 12 Mystery Boxes og Random, som vælger næste motor.
- Fire kortpakker med 67 originale danske kort og det selvstændige spil Kvitteringen, tak! med 306 grundscenarier og 18 ekstra scenarier i Under disken.
- 2–16 spillere, individuelle ture, 3/5/10/20 runder, fem intensitetsniveauer, pause og spring over.
- Smart Random udtømmer den relevante pulje før gentagelser og balancerer kategorier pr. spiller, når motoren ikke vælger en kategori.
- Action Board med drag-and-drop, tastaturvenlige flytteknapper, spillerfordeling, filtre, kortvisning og gennemført-status.
- Studio med egne kort, timer og valg af næste spilmotor. Kort med et næste trin gemmes på boardet, og samme spiller fortsætter. Kæder er begrænset til otte trin.
- Game Master med kategori, bonus, wildcard, Chaos Mode, ekstra kort, spillerskip og afslutning.
- Fire temaer, valgfri lyd, reduceret bevægelse og automatisk tema pr. pakke.
- Resultatoversigt og finale, der afvikler boardkort ét ad gangen.
- Automatisk lagring på enheden samt JSON-eksport og valideret import.
- Alkoholfri som standard. Voksne kan aktivere en valgfri skål; ingen mængder eller drikkepres.
- Web-app-manifest og offline-cache efter første onlinebesøg på et HTTPS-hostet site. Skrifttyper har lokale systemfallbacks.

## Udgivelse på GitHub Pages

Appen udgives fra `main` → `/docs` på GitHub Pages:

https://tobiasmejlvang-afk.github.io/Leg-Druk/

Efter ændringer i kildekoden skal den publicerede kopi bygges igen og committes sammen med ændringerne:

```sh
npm run build:pages
```

Det svarer til `node scripts/build.mjs --docs`. Bygget kopierer appens filer til `docs/` og tilføjer `.nojekyll`. Alle stier er relative, så appen fungerer under `/Leg-Druk/`. Ingen database, API-nøgler eller serverfunktioner er nødvendige.

GitHub Actions kører tests og build og kontrollerer, at `docs/` svarer til kildekoden. GitHub Pages udgiver derefter fra mappen. `node scripts/build.mjs` bygger stadig til `dist/` til andre statiske webhosts.

## Data og afgrænsning

Dette er en fælles skærm-app. Data bliver i browserens localStorage; der er ingen login, cloudsynkronisering eller multiplayer på tværs af enheder. Eksportér aftenen for at flytte den. Browserrydning fjerner den lokale lagring. Ingen virkelige penge, køb eller væddemål. Parpakken indeholder samtaler og frivillige fælles udfordringer, ikke eksplicit indhold.

Designmaterialets fem koncepter er fortolket til én samlet app. Studio bygger indhold og enkle spilforløb med motorovergange; det er ikke en generel grafisk programmeringseditor.

## Struktur

- `src/kiosk/` indeholder spillets regler, scenarier, visninger og typografi. Spilvælgeren genbruger den fælles pakkekomponent, og spillet bruger appens knapper, ikoner, lyd og bevægelsesindstillinger.
- Kør `npm test` for alle tre testsæt. Efter `npm run portable` kan browserprøverne køres med `node qa/play-party.cjs`, `node qa/under-disken.cjs` og `node qa/under-layout.cjs`. De kræver Playwright og en Chromium-browser.

- `src/data.js` – spilpakker, kort, kategorier og motorer.
- `src/engine.js` – spiltilstand, kortpulje, ture, lagring og importvalidering.
- `src/app.js` – brugerflade, animationer, timer og interaktioner.
- `src/styles.css` – temaer og responsive layouts.
- `tests/engine.test.mjs` – tests af centrale spilregler og datahåndtering.
- `sw.js` – offline-cache for appens kernefiler.

DM Sans, Barlow Condensed, Lilita One og IBM Plex Mono ligger lokalt med licenser i `public/fonts/`. Bonfiguren er en original AI-genereret illustration til pakken.

