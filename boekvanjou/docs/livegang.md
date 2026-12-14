# Van testversie naar open winkel

Alles hieronder is klaar in de code. Per onderdeel is één account met een sleutel nodig. Zet de sleutels in de instellingen van de site (zie `.env.example`); elk onderdeel schakelt dan vanzelf van test naar echt. In `/beheer` staat bovenaan welke onderdelen echt zijn.

Doe ze in deze volgorde en probeer na elke stap één bestelling.

## 1. Site online (gedaan)

- De testversie staat op https://boekvanjou.netlify.app, in het Netlify-team Sterrenstof, project `boekvanjou`.
- Ingesteld: `SITE_URL`, `CRON_SECRET` en `STORE=blobs`. Een hele testbestelling is daar doorlopen, tot en met de drukbestanden.
- De site wordt nu met de hand geüpload. Koppel het project in Netlify aan de repo (basismap `boekvanjou`) om bij elke wijziging vanzelf te publiceren.
- Nog doen: `boekvanjou.nl` registreren en als domein aan het project hangen, daarna `SITE_URL` aanpassen. Zet `ADMIN_EMAILS` op je eigen adres om `/beheer` te zien.
- Zolang betalen, platen of drukker nog nagemaakt zijn, vraagt de site zoekmachines om weg te blijven.

## 2. Mail (Resend)

- Account maken, je domein toevoegen en de DNS-regels zetten die Resend geeft.
- `RESEND_API_KEY` en `MAIL_VAN` invullen.
- Controleer: inloggen via `/mijn` moet een mail opleveren. In `/beheer/mail` zie je per bericht of het verstuurd is.

## 3. Betalen (Mollie)

- Account maken, iDEAL aanzetten. Mollie vraagt KvK en een bankrekening; goedkeuring duurt meestal een paar dagen.
- Eerst de testsleutel in `MOLLIE_API_KEY`, dan de echte.
- Controleer: betalen, terugkomen op de fotopagina, en terugbetalen vanuit het beheer.

## 4. Platen (Google Gemini; Higgsfield is reserve)

- Sleutel van aistudio.google.com in `GEMINI_API_KEY`, met betaald gebruik aan op het project van de sleutel. Model: Nano Banana 3.
- De rest van dit hoofdstuk gaat over de reserve.


- API-sleutel maken op console.higgsfield.ai en saldo storten. Dit is een ander saldo dan de credits in je abonnement.
- `HIGGSFIELD_KEY_ID` en `HIGGSFIELD_KEY_SECRET` invullen.
- Controleer met een foto van je eigen kind. Let op gelijkenis, op de prijs per plaat in de console, en of een heel boek binnen een paar minuten klaar is.
- Het model (Grok Image 2.0) is met de hand geprobeerd met een verzonnen kind: twaalf platen, één herkenbaar kind in één stijl. Dat is het voorbeeldboek op de site.

## 5. Drukker (Gelato)

- Gekoppeld: `GELATO_API_KEY` staat in Netlify. Productcodes, omslagmaten en offertes zijn getest tegen het echte account (december 2026).
- Het boek: vierkant fotoboek 200 × 200 mm, 30 bladzijden, harde of zachte kaft. De productcodes staan in `lib/providers/print.ts`.
- Prijs naar NL volgens de offerte: harde kaft € 15,46 plus € 5,52 verzending (DHL, 7 tot 9 dagen, gedrukt in Duitsland); zachte kaft € 11,72 plus € 4,69 (8 tot 11 dagen, Polen).
- Een volledige testbestelling kwam als concept bij Gelato aan; Gelato verwerkte het drukbestand zonder opmerkingen en maakte er een voorbeeld van.
- Bestellingen gaan als **concept** naar Gelato zolang `GELATO_ORDER_TYPE` niet op `order` staat: er wordt dan niets gedrukt of betaald. Zet het pas op `order` na het goedkeuren van het proefboek.
- Nog doen: één echt proefboek laten drukken en nakijken (snijranden, rug, kleuren); een melding van Gelato instellen naar `/api/webhooks/gelato?s=<DRUKKER_WEBHOOK_SECRET>` voor de volgcode, en die melding met een echte zending controleren.

## 6. Advertenties (Meta)

- Het beheer telt zelf bezoek en bestellingen per bron, zonder cookies. Dat werkt al zonder koppeling.
- Voor uitgaven, pauzeren en budgetten: maak in Meta Business een systeemgebruiker met een token met het recht `ads_management`, en zet `META_ADS_TOKEN` en `META_AD_ACCOUNT` in de instellingen.
- Zet in elke advertentie het adres met `?utm_source=meta&utm_campaign={{campaign.id}}`. Zonder dat kan het beheer een bestelling niet aan een campagne koppelen.
- Budget bijstellen werkt alleen bij campagnes met het budget op campagneniveau.
- Automatisch bijsturen staat standaard uit. Zet het pas aan nadat je een week met de hand hebt gestuurd en het advies vertrouwt; stel eerst het hoogste dagbudget in.
- De koppeling is geschreven naar de documentatie van Meta en getest tegen een nagemaakte dienst, nog niet met een echt advertentieaccount. Nieuwe advertenties maken gaat nog in Meta zelf.

## 7. Voor de winkel opengaat

- De echte tekst van het boekje in `lib/stories.ts` zetten, met per plaat een beeldopdracht, en het voorbeeldboek opnieuw laten maken.
- Bedrijfsgegevens invullen in de privacytekst en de voorwaarden, en beide laten nakijken. Met de beelddienst, de drukker, Mollie en Resend een verwerkersovereenkomst sluiten; foto's van kinderen zijn gevoelig.
- De naam Boek van jou nakijken in het merkenregister (BOIP).
- De prijs vastzetten zodra de echte drukprijs en de prijs per plaat bekend zijn (`lib/pricing.ts`, daarna `npm run prijs`).

## Bekende beperkingen

- De rem op misbruik en het slot per bestelling tellen per serverproces. Bij veel verkeer horen daar gedeelde tellers voor in de plaats.
- Inloggen gaat alleen met een link per mail; er zijn geen wachtwoorden.
- Er is één verhaal. Een nieuw verhaal toevoegen is een blok in `lib/stories.ts` plus een voorbeeldboek.
- Bezorgen kan alleen in Nederland en België.
