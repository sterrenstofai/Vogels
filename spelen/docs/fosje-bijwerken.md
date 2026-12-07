# fosje.com bijwerken: Fos zoekt het uit

Briefing om fosje.com bij te werken. Geef dit bestand aan een nieuwe sessie in de repo `sterrenstofai/fosje`, of volg de stappen zelf. Lees eerst `CLAUDE.md` in die repo; de regels daar gaan voor.

## Waar het nu staat (7 december 2026)
- **Live:** https://fosje.com/uitzoeken. Productietak: `claude/upbeat-keller-htfzo2`. Netlify zet elke push op die tak binnen een paar minuten live.
- **Voorkant (ouder en kind samen):**
  - `/uitzoeken/`: het spel van vandaag, met één grote knop.
  - `/uitzoeken/spel/<slug>`: één stap per scherm, dan "Vond je het leuk?" en "Hoe ging het?" met grote plaatjes, en een stempel.
- **Voor ouders:**
  - `/uitzoeken/ouders`: alle spellen en de week.
  - `/uitzoeken/ouders/<slug>`: uitleg, bronnen, makkelijker of moeilijker, kijkpunten.
  - `/uitzoeken/mijn`, `/uitzoeken/onderzoekjes` (de zes stempels) en `/uitzoeken/hoe-dit-werkt`.
- **Code:**
  - site: `public/uitzoeken/`;
  - scripts, data en tests: `pijplijn/uitzoeken/`, uitgelegd in `pijplijn/uitzoeken/README.md`;
  - workflow: `.github/workflows/uitzoeken-nakijken.yml`, die elke maand de bronzinnen nakijkt.
- **Nog niet gedaan:** een kaart op de hub (`public/index.html`). De site is nu alleen te vinden via het adres.

## 1. Kaart op de hub
Elk onderzoekje heeft op de hub een blok in de lijst `ONDERZOEKJES` in `public/index.html`. Voeg dit blok toe, na Zeezicht:

```js
{
  slug:"uitzoeken", titel:"Fos zoekt het uit", sub:"elke dag samen een spel", waar:"BINNEN OF BUITEN, TIEN MINUTEN",
  kleur:"#C8DBA8", diep:"#93AE6B", icoon:"loep", geluid:"klap", beeld:"<FOTO OF TEKENING VAN FOS, base64 JPEG>",
  status:"live", url:"/uitzoeken", knop:"Speel bij Fos zoekt het uit",
  vraag:"Papa, wat gaan we vandaag doen?", wie:"Fos", wieRol:"onderzoeker, 4 jaar",
  wat:"Elke dag één spel van tien minuten, samen met je kind: voorlezen, muziek, regels, bouwen, waarom-vragen en buiten. Op het scherm staat steeds één ding, groot, zodat je kind zelf mag tikken. Voor ouders staat erbij wat een spel oefent en wat het onderzoek wel en niet laat zien. We beloven niet dat je kind er slimmer van wordt.",
  kunnen:[
    {titel:"Spel van vandaag", tekst:"Elke dag een ander soort spel, met één grote knop om te beginnen.", icoon:"loep"},
    {titel:"Samen tikken", tekst:"Eén stap per scherm. Jij leest voor, je kind tikt op de grote pijl.", icoon:"oog"},
    {titel:"Zes stempels", tekst:"Na elk spel: vond je het leuk, hoe ging het, en een stempel.", icoon:"ster"}
  ],
  stappen:[
    {titel:"Open het spel van vandaag", tekst:"Kijk samen naar het plaatje en tik op de groene knop.", tekening:"telefoon", beeld:"<base64>"},
    {titel:"Pak wat je nodig hebt", tekst:"Blokken, een bal, een boek: het staat op het eerste scherm.", tekening:"wijs", beeld:"<base64>"},
    {titel:"Speel samen", tekst:"Tien minuten, aan tafel, op de grond of buiten.", tekening:"buiten", beeld:"<base64>"},
    {titel:"Hoe ging het?", tekst:"Kies samen een gezichtje en een plaatje. Dan krijg je een stempel.", tekening:"telefoon", beeld:"<base64>"}
  ],
  nodig:["Een telefoon of tablet","Tien minuten samen","Soms iets uit huis: blokken, een bal, een boek"]
}
```

Wat er nog moet:
- **Beelden van Fos.** Er is één beeld nodig voor de kaart en één per stap (vier in totaal). Dat zijn eigen foto's of tekeningen van Thijs, geen AI-beelden. Maak ze op dezelfde maat en in dezelfde stijl als bij Zeezicht: JPEG, base64, recht in het blok.
- **Icoon `loep`.** Dit groot icoon zit nog niet in `ICOON` (bij `ICOON_KLEIN` wel). Voeg een vergrootglas in lijnen toe, in dezelfde stijl als `schelp` en `fiets`.
- **Geluid `klap`.** Elke kaart heeft een eigen geluid. Voeg in `BRON` een klapritme toe, nagemaakt met Web Audio zoals de andere, en in `levenHTML` een kleine animatie. Kies je liever een bestaand geluid, zet dan bijvoorbeeld `geluid:"voertuig"`.
- **Kleuren controleren.** `kleur` is het saliegroen van de site. Kijk of `diep` past naast de andere kaarten.
- **CLAUDE.md bijwerken.** Haal "Het heeft (nog) geen kaart op de hub" weg, en voeg het geluid toe aan de lijst met geluiden per kaart.

Testen:
1. Start de testserver met `python3 tools/server.py 8080`.
2. Open de hub op mobiel en op desktop, en open de kaart.
3. Controleer dat het geluid pas start na een tik, en dat er geen fouten in de console staan.

Zet het daarna live, maar pas na akkoord van Thijs: de hub is de voorpagina van alles.

## 2. De spellen aanpassen
- **Een spel toevoegen of veranderen.** Pas `pijplijn/uitzoeken/data/spellen.json` aan. Per spel:
  - `stappen`: kort, want elke stap komt groot op één scherm;
  - `doorvragen`;
  - `makkelijker` en `moeilijker`: het eerste item wordt het advies na het spel;
  - `kijk`: 2 of 3 kijkpunten.
- **Uitleg en bronnen.** Die staan in `data/gebieden.json`. Een `controlezin` moet letterlijk in de samenvatting of op de bronpagina staan; anders haalt het script hem weg.
- **Daarna draaien**, vanuit `pijplijn/uitzoeken`:
  1. `python3 scripts/nakijken.py` (bij nieuwe bronnen);
  2. `python3 scripts/bouw_site_data.py`;
  3. vanuit de root van de repo: `python3 tools/bewaarlijst.py uitzoeken`.
- **Testen**, met de server aan (`python3 tools/server.py 8766` in de root), vanuit `pijplijn/uitzoeken`:
  - `node tests/klikken.js`;
  - `node tests/schermen.js`;
  - `node tests/toegankelijk.js`.

## 3. Regels die altijd gelden
- Geen beloftes over IQ, slimmer worden of hersengroei. De site zegt wat een spel oefent, niet wat het oplevert.
- Geen punten, ranglijsten, reeksen of meldingen. Geen cookies en geen tracking; alles blijft op het apparaat.
- Een stukje op het scherm duurt hoogstens vijf minuten, en je doet het samen.
- Opslagsleutels beginnen met `uitzoeken:`. Gebruik absolute paden met `/uitzoeken/`, en doe geen verzoeken buiten `/uitzoeken/` en `/shared/`.
- Geen AI-beelden. Zet bij elk beeld de maker en de licentie.
- De naam en het merk van "Freek in het wild" komen nergens op de site; het thema wilde dieren mag wel.
- Live zetten (pushen naar `claude/upbeat-keller-htfzo2`) gebeurt pas na akkoord van Thijs.
