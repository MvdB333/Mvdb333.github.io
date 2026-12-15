# Straatwijs in de Google Play Store – stappenplan

Deze map is de complete app. Jij hoeft alleen de accounts aan te maken en te uploaden.
Reken op ongeveer 1 uur werk, plus 14 dagen testen (verplicht voor nieuwe accounts).

Inhoud van deze map:
- `index.html`: de app, met de digibon-tips uit de Kwaliteitswijzer (met toestemming)
- `manifest.webmanifest`, `sw.js`, `icons/`, `fonts/`: maken er een installeerbare app van die offline werkt
- `img/borden/`: de verkeersborden (Wikimedia Commons, RVV 1990, publiek domein). Upload deze map mee, anders zie je lege vakjes
- `privacy.html` en `voorwaarden.html`: privacyverklaring en gebruiksvoorwaarden
- `.well-known/assetlinks.json`: koppelt de website aan de Android-app (vul je in bij stap 5)
- `.nojekyll`: leeg bestand, nodig voor GitHub Pages (anders wordt `.well-known` niet getoond)
- De Play Store-afbeeldingen en -teksten staan apart in `play-store-materiaal.zip` (map `store/`). Zet die NIET op GitHub.

---

## Stap 1 – E-mailadres
Het contactadres feitcodewijzer@gmail.com staat al in `privacy.html`, `voorwaarden.html` en de app. Vul hetzelfde adres in Play Console in.

## Stap 2 – Zet de app online met GitHub Pages (gratis)
De app moet op een eigen https-adres staan. GitHub Pages is gratis en bewaart elke versie, zodat je altijd terug kunt.
1. Maak een gratis account op https://github.com. Je gebruikersnaam komt in het adres, dus kies iets neutraals,
   bijvoorbeeld `mvdb-apps`.
2. Klik rechtsboven op **+ → New repository**. Noem hem precies `GEBRUIKERSNAAM.github.io`
   (bijvoorbeeld `mvdb-apps.github.io`). Kies **Public**. Klik **Create repository**.
   Het moet deze naam zijn: alleen dan staat `.well-known/assetlinks.json` op de plek waar Android hem zoekt.
3. Klik **uploading an existing file**. Sleep de **inhoud** van deze map (alle bestanden en mappen, niet de map zelf)
   in het vak. Klik **Commit changes**.
4. Controleer of `.well-known` en `.nojekyll` zijn meegekomen (op een Mac worden bestanden met een punt soms
   overgeslagen). Ontbreken ze? Klik **Add file → Create new file**, typ als naam `.well-known/assetlinks.json`
   en plak de inhoud van dat bestand. Doe hetzelfde voor `.nojekyll` (leeg laten).
5. Ga naar **Settings → Pages**. Kies bij *Source* **Deploy from a branch**, branch **main**, map **/ (root)** en klik **Save**.
6. Na een paar minuten staat de app op `https://GEBRUIKERSNAAM.github.io`. Open het adres op je telefoon in
   Chrome: je ziet "App installeren" of "Toevoegen aan startscherm".

Let op bij GitHub:
- De repository is openbaar: iedereen kan de bestanden zien. Dat is normaal voor een website. De gebruiksvoorwaarden
  regelen dat niemand de app mag kopiëren of verkopen.
- Upload **nooit** `signing.keystore` of `signing-key-info.txt` (stap 4). Die bewaar je alleen privé.
- Let op: omdat de repository openbaar is, kan iedereen ook de digibon-tips lezen.

Liever geen GitHub? Netlify werkt ook: ga naar https://app.netlify.com/drop en sleep deze map in het vak.

## Stap 3 – Maak een Google Play-ontwikkelaarsaccount
1. Ga naar https://play.google.com/console en kies **Persoonlijk account**.
2. Betaal eenmalig $25 en doorloop de identiteitscontrole (ID-bewijs en telefoonnummer). Dit kan een paar dagen duren.
3. Je openbare ontwikkelaarsnaam mag gewoon **Mvdb333** zijn.

## Stap 4 – Maak het Android-bestand met PWABuilder
1. Ga naar https://www.pwabuilder.com en vul je adres uit stap 2 in. Klik **Start**.
2. Klik **Package For Stores** en kies **Android → Generate Package**.
3. Vul in:
   - **Package ID:** bijvoorbeeld `nl.mvdb.feitcodewijzer` (dit kun je later nooit meer veranderen)
   - **App name:** Straatwijs · **Short name:** Straatwijs
   - **Signing key:** *Create new*. Vul je naam (Mvdb333) en een wachtwoord in.
4. Download de zip. Daarin zitten onder andere:
   - een `.aab`-bestand: dat upload je naar Google Play
   - `signing.keystore` en `signing-key-info.txt`: **bewaar deze goed** (bijvoorbeeld in je cloud). Zonder deze bestanden kun je de app nooit meer bijwerken.
   - `assetlinks.json`

## Stap 5 – Koppel de website aan de app
Dit zorgt ervoor dat de app er zonder adresbalk uitziet.
1. Upload in Play Console eerst de `.aab` (stap 6). Ga daarna naar **Testen en releasen → App-integriteit → App-ondertekening**.
2. Kopieer daar de **SHA-256-certificaatvingerafdruk** van de *app signing key*.
3. Open `.well-known/assetlinks.json` in deze map. Vul je package ID in bij `package_name`. Vul bij
   `sha256_cert_fingerprints` de vingerafdruk uit Play Console in. Zet die uit `assetlinks.json` van PWABuilder er ook bij, gescheiden door een komma.
4. Upload het aangepaste bestand opnieuw in GitHub (**Add file → Upload files**, zelfde map `.well-known`) en klik **Commit changes**.
5. Controleer: `https://JOUW-ADRES/.well-known/assetlinks.json` moet je bestand tonen.

## Stap 6 – App aanmaken in Play Console
1. **App maken**. Naam: Straatwijs. Taal: Nederlands. Type: App. Gratis.
2. Vul **Store-vermelding** in met de teksten en afbeeldingen uit `store/store-teksten.md`.
3. Vul de vragenlijsten in (privacybeleid, advertenties, gegevensveiligheid, contentclassificatie, doelgroep).
   De antwoorden staan in `store/store-teksten.md`.
4. Ga naar **Testen → Gesloten test** en maak een release met het `.aab`-bestand.
5. Voeg **minstens 12 testers** toe (Gmail-adressen van collega's, familie of vrienden). Zij moeten zich via de testlink
   aanmelden en de app installeren. Houd de test **14 dagen** aan de gang.
6. Daarna vraag je in Play Console **productietoegang** aan. Na goedkeuring (meestal een paar dagen) staat de app in de Play Store.

## Elk jaar bijwerken (nieuw Feitenboekje per 1 januari)
1. Laat de nieuwe gegevens verwerken in `index.html`.
2. Verhoog in `sw.js` de regel `const VERSIE = 'fw-2026-28';` (bijvoorbeeld naar `'fw-2027-1'`).
3. Upload `index.html` en `sw.js` opnieuw in GitHub (**Add file → Upload files**, bestaande bestanden worden overschreven). Klaar: telefoons krijgen de nieuwe versie vanzelf. Een nieuwe upload in de
   Play Store is daarvoor **niet** nodig, want de app laadt de website.

## Let op
- **Werkgever:** je bent in opleiding bij de politie. Meld de app voor de zekerheid bij je leidinggevende of
  docent voordat je hem openbaar zet. De app is gratis en particulier, maar het gaat wel over politiewerk.
- **Ontwikkelaarsverificatie:** Google laat vanaf 2026 alleen nog apps toe van ontwikkelaars met een geverifieerde
  identiteit. Rond de identiteitscontrole in Play Console dus volledig af.
- **Werktelefoon:** politietelefoons zijn meestal beheerd (MDM). Vraag bij ICT na of je zelf apps uit de Play Store
  mag installeren. Anders werkt de app alleen op je privételefoon. Via Chrome → "Toevoegen aan startscherm" kan het soms wel.
- Gebruik **geen** politielogo, politiekleuren of de woorden "Politie" of "OM" in de naam of het pictogram.
  De melding "geen officiële app" staat al in de app en in de store-tekst. Laat die staan.
