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

- Account maken en in de productcatalogus het vierkante fotoboek van 20 × 20 cm opzoeken, harde en zachte kaft. De product-uid's gaan in `GELATO_PRODUCT_UID_HARDCOVER` en `GELATO_PRODUCT_UID_SOFTCOVER`.
- Bestel eerst één boek voor jezelf. Kijk naar de snijranden, de rug en of de titel goed op de omslag staat. Dit deel is het minst zeker: de vorm van Gelato's antwoord op offerte en omslagmaten heb ik moeten aannemen.
- Stel in Gelato een melding in naar `/api/webhooks/gelato?s=<DRUKKER_WEBHOOK_SECRET>`, zodat de volgcode vanzelf bij de klant komt. Tot dat werkt kun je de volgcode in het beheer invullen.
- Een tweede drukker toevoegen is één blok code in `lib/providers/print.ts`; de goedkoopste offerte wint dan vanzelf.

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
