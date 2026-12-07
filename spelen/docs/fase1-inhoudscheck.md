# Fase 1: inhoudscheck "elke dag samen spelen" (werktitel)

Datum: 7 december 2026. Status: klaar, wacht op akkoord. Er is nog niets gebouwd.

Dit rapport staat tijdelijk in de repo Vogels, in `spelen/`, net als het rapport van Zeezicht toen. Er is nog geen eigen plek (zie punt 1 hieronder). De proefweek om te printen staat in `spelen/docs/proefweek.md`.

**Hoe er is nagekeken.** Vier zoekrondes liepen naast elkaar:

- taal en muziek, met de vijf stellige beweringen;
- bouwen, regels, waarom-vragen, bewegen en schermtijd;
- liedjes, verhalen en de naam;
- de familie-repo's.

Bij elke bron staat hoe ver hij is nagekeken:

- **[gelezen]**: de pagina of de pdf zelf is gelezen;
- **[samenvatting]**: alleen het abstract is gelezen;
- **[niet geopend]**: alleen de gegevens zijn bekend, via zoekresultaten of via andere artikelen.

Een DOI is aangeklikt of via Crossref of Europe PMC opgezocht, tenzij er "niet nagekeken" staat. PubMed, de site van de EEF, de AAP en WHO IRIS weigerden automatische toegang. Daarvoor zijn Europe PMC en de officiële pagina's gebruikt die wel opengingen.

---

## Kort

1. **Er is iets veranderd sinds de briefing.** De vijf sites staan sinds 15 november samen op **fosje.com**, in de repo `sterrenstofai/fosje`, als één PWA met een hub ("Onderzoekjes met Fos"). Voggels.nl en de netlify.app-adressen sturen daarheen door. Mijn advies: maak dit geen zesde losse site, maar een pad op fosje.com (bijvoorbeeld `/spelen`) in die repo. Dan heb je meteen:
   - de PWA en het werken zonder internet;
   - de gedeelde fonts;
   - een kaart op de hub;
   - één Netlify-project.

   De regels daarvoor staan al in `fosje/CLAUDE.md` onder "Nieuw onderzoekje toevoegen":
   - sleutels in de opslag beginnen met de slug;
   - paden beginnen met `/<slug>/`;
   - geen eigen service worker.

   Dit moet jij beslissen (zie de open vragen).
2. **Van de vijf stellige beweringen houdt er geen stand zoals hij er staat.** Twee kloppen half, en dan alleen met een flinke kanttekening. De rest is niet aangetoond of misleidend. Geen ervan komt op de site. Zie de tabel hieronder.
3. **Per gebied is er wel een eerlijke "waarom dit spel"-tekst te schrijven.** Het patroon is overal hetzelfde: een kind wordt beter in wat het oefent. Dat iets doorwerkt naar andere vaardigheden ("slimmer worden") is nergens overtuigend aangetoond. Of 10 tot 15 minuten per dag meetbaar iets doet, is nooit onderzocht. Dat zeggen we op de site ook.
4. **Schermtijd.** De nieuwe *Richtlijn Gezond Schermgebruik* (Rijksoverheid, 2025) zegt voor 4 tot 8 jaar: **maximaal 1 uur per dag**. Het NJi zegt voor kleuters "een uur, verdeeld over de dag". De WHO zegt voor 2 tot 4 jaar "niet meer dan 1 uur; minder is beter". Voor de site:
   - een schermstukje duurt hoogstens 5 minuten;
   - het gebeurt altijd samen met de ouder;
   - aan het eind staat een duidelijk "nu verder zonder scherm".
5. **30 spellen, 5 per gebied, met spullen die thuis liggen.** 8 van de 30 krijgen een kort stuk op het scherm. De rest gebeurt aan tafel, op de grond of buiten.
6. **Uit de familie is veel te hergebruiken.**
   - De basis (kop, kinderversie, onderzoekjes met certificaat, "Mijn …", stem, geluid, nakijken en de tests) komt uit Zeezicht. In fosje staat de nieuwste versie.
   - Voor spellen met plaatjes zijn er **222 oude vogelplaten uit Voggels (publiek domein)**, 27 platen uit Zeezicht (publiek domein) en de tekeningen in code uit Voertuigen.
   - Voor het spel "Welk instrument hoor je?" zijn er 20 vrije instrumentklanken uit Ik hoor een geluidje.
   - **Er is nog geen memory-spel.** Dat moet nieuw.
7. **Liedjes:** 13 bekende kinderliedjes zijn traditioneel en vrij te gebruiken als we de melodie zelf in de browser maken en de tekst zelf typen. Drie zijn waarschijnlijk vrij maar pas na 1950 opgeschreven. Alles van Annie M.G. Schmidt, Hanna Lam en Kinderen voor Kinderen blijft eruit. **Verhalen:** Grimm, Andersen en Aesopus zijn vrij, maar we vertellen ze na in eigen woorden. Bestaande vertalingen zijn vaak nog beschermd.
8. **Naam:** "Wat doen we vandaag?" is de titel van een Bumba-boek. Voor "Hoe zit dat?", "Samen ontdekken" en "Spelenderwijs" bestaan al boeken, reeksen of peuteropvangen. "Fos zoekt het uit" en "Elke dag een spel" lijken vrij. Dat is alleen snel gezocht, niet in een merkenregister.
9. **Accentkleur:** ik raad **saliegroen `#C8DBA8`** aan (inkt `#1E1E1E` erop: 11,7:1). Koraalroze `#F6B6B0` (10,1:1) ligt dicht bij het perzik van Voggels (`#FCBC96`), dat ook op de hub staat.

---

## 1. De vijf stellige beweringen

| Bewering | Oordeel | Waarom |
|---|---|---|
| "Muziek maakt witte stof aan" | **Klopt half**, voor instrumentles bij schoolkinderen. **Niet aangetoond** voor muziekspel bij een kind van 4. | De onderzoeken gaan over maanden tot jaren instrumentles, bij kleine groepen schoolkinderen of bij volwassen musici. Ze meten de structuur van bestaande witte stof (FA), niet het "aanmaken" ervan. |
| "Muziek laat beide hersenhelften samenwerken" | **Misleidend** | De hersenhelften werken altijd samen. Bij volwassen musici die voor hun 7e begonnen, is een deel van de hersenbalk groter, maar dat is een momentopname: of het door de muziek komt, is niet te zeggen. Het idee van een "linker- en rechterbrein" is een fabel. |
| "Een stimulerende omgeving geeft de IQ-score een flinke boost" | **Klopt half, en misleidend**. Valt ook onder de harde regel: geen IQ. | Een meta-analyse vond enkele IQ-punten na intensieve programma's en na interactief voorlezen. Vooral bij kinderen met een achterstand, uit weinig goede studies, en de winst ebt weg als het programma stopt. Het "Mozart-effect" bestaat niet. |
| "Taal is een van de sterkste voorspellers van later schoolsucces" | **Klopt half** | Bij de start van school voorspelt rekenen het sterkst, dan lezen, dan aandacht. "Taal" betekende daar vooral vroege leesvaardigheid. Het is een voorspelling, geen bewijs dat meer taal oefenen tot meer schoolsucces leidt. Het "30-miljoen-woorden-gat" is omstreden. Wat wel naar voren komt: heen-en-weer praten telt meer dan het aantal woorden. |
| "Complexe motoriek stuurt direct de aanleg van neurale netwerken" | **Niet aangetoond** | Een systematisch overzicht vond voor veel combinaties geen verband of te weinig bewijs. Alleen tussen complexe motoriek en hogere denkvaardigheden is er een zwak tot sterk verband (een samenhang, geen oorzaak). "Stuurt direct" is nergens op gebaseerd. |

Bronnen bij de tabel:

- Witte stof:
  - Hyde e.a. (2009), *J Neurosci* 29(10), 3019–25, https://doi.org/10.1523/JNEUROSCI.5118-08.2009 [niet geopend]
  - Habibi e.a. (2018), *Cerebral Cortex* 28(12), 4336–47, https://pmc.ncbi.nlm.nih.gov/articles/PMC6543906 [niet geopend]
  - Steele e.a. (2013), *J Neurosci* 33(3), 1282, https://doi.org/10.1523/JNEUROSCI.3578-12.2013 [niet geopend]
- Hersenhelften:
  - Schlaug e.a. (1995), *Neuropsychologia* 33(8), 1047–55, https://doi.org/10.1016/0028-3932(95)00045-5 [niet geopend]
  - Nielsen e.a. (2013), *PLOS ONE* 8(8), e71275, https://doi.org/10.1371/journal.pone.0071275 [niet geopend]
  - Let op: het getal "9% groter" dat online rondgaat, is niet nagekeken. Niet gebruiken.
- IQ:
  - Protzko, Aronson & Blair (2013), *Perspectives on Psychological Science* 8(1), 25–40, https://doi.org/10.1177/1745691612462585 [niet geopend; de precieze punten per soort programma niet nagekeken]
  - Protzko (2015), *Intelligence* 53, 202–10, https://doi.org/10.1016/j.intell.2015.10.006 [niet geopend]
  - Bailey e.a. (2017), *J Research on Educational Effectiveness* 10(1), 7–39, https://doi.org/10.1080/19345747.2016.1232459 [niet geopend]
  - Pietschnig, Voracek & Formann (2010), Mozart-effect, *Intelligence* 38, 314–23, https://doi.org/10.1016/j.intell.2010.03.001 [niet geopend]
- Voorspellers:
  - Duncan e.a. (2007), *Developmental Psychology* 43(6), 1428–46, https://pubmed.ncbi.nlm.nih.gov/18020822/ [niet geopend]
  - Sperry, Sperry & Miller (2019), *Child Development* 90(4), 1303–18 [niet geopend; DOI niet nagekeken]
  - Romeo e.a. (2018), *Psychological Science* 29(5), 700–10, https://doi.org/10.1177/0956797617742725 [niet geopend]
- Motoriek:
  - van der Fels e.a. (2015), *J Sci Med Sport* 18(6), 697–703, https://doi.org/10.1016/j.jsams.2014.09.007 [samenvatting]
  - Diamond (2000), *Child Development* 71(1), 44–56, https://doi.org/10.1111/1467-8624.00117 [niet geopend]

**Wat dit betekent voor de site.** Woorden als "IQ", "boost", "witte stof", "hersenhelften", "hersengroei" en "neurale netwerken" komen nergens voor. De site zegt wat een spel *oefent*, niet wat het *oplevert*.

---

## 2. Per gebied: wat het onderzoek zegt

Bij elk gebied staan eerst de bevindingen en dan een voorstel voor de tekst "Waarom dit spel": drie zinnen in gewone woorden, plus de kanttekening uit het onderzoek.

**Over de controlezin.** In de familie is de controlezin een *letterlijk* stukje tekst van de bronpagina, dat `nakijken.py` elke maand terugzoekt. Dat kan alleen bij open pagina's (WHO, NJi, de Richtlijn, de pdf's van Harvard, open artikelen in PMC en Frontiers), niet bij artikelen achter een betaalmuur. Daarom staat per gebied:

- een **open bron voor de controlezin** (de zin zelf kiezen we in fase 2, en `nakijken.py` moet hem dan letterlijk terugvinden);
- **"wat het onderzoek wel en niet laat zien"**: een zin die op de site onder de uitleg komt.

### 2.1 Voorlezen en doorvragen

**Bevindingen**

- **Vaak voorlezen hangt samen met taal en vroege geletterdheid.** Bus, van IJzendoorn & Pellegrini (1995) vonden d = 0,59. Dat is grotendeels een samenhang, geen bewezen oorzaak. *Review of Educational Research* 65(1), 1–21. https://doi.org/10.3102/00346543065001001 [niet geopend]
- **Interactief voorlezen (vragen stellen, het kind laten vertellen) helpt bij de woorden die een kind zelf gebruikt,** maar **duidelijk minder bij kinderen van 4 tot 5 jaar** en bij kinderen met een risico op een achterstand. Mol, Bus, de Jong & Smeets (2008): d = 0,59 voor de eigen woordenschat. *Early Education and Development* 19(1), 7–26. https://doi.org/10.1080/10409280701838603 [samenvatting]
- **Nieuwere meta-analyses vinden kleinere effecten.**
  - Noble e.a. (2019): g = 0,19 gemiddeld. Vergeleken met kinderen die iets anders kregen (een actieve controlegroep) bijna nul, en op de lange termijn niet significant. *Educational Research Review* 28, 100290. https://doi.org/10.1016/j.edurev.2019.100290 [samenvatting]
  - Dowdall e.a. (2020), 19 RCT's met kinderen van 1 tot 6 jaar: taal die het kind zelf gebruikt d = 0,41, taal die het kind begrijpt d = 0,26. Bij weinig voorlezen weinig effect. *Child Development* 91(2), e383–e399. https://doi.org/10.1111/cdev.13225 [niet geopend]
- **Nederlandse bron:** Stichting Lezen, *Meer voorlezen, beter in taal* (Broekhof, 2025). Interactief voorlezen werkt het best. https://www.lezen.nl/wp-content/uploads/2021/03/Brochures-Meer-voorlezen-beter-in-taal-2024-ONLINE.pdf [gelezen]
- De EEF Early Years Toolkit kon niet worden geopend (de site weigerde de toegang).

**Waarom dit spel** (voorstel)
> Tijdens het voorlezen stop je even en stel je een open vraag: wat gebeurt er nu, waarom is hij verdrietig? Je kind oefent met nieuwe woorden, met zinnen maken en met een verhaal volgen. Het gaat om het gesprek: jij reageert op wat je kind zegt, en je kind op jou.

**Wat het onderzoek wel en niet laat zien:** samen voorlezen met vragen hangt gemiddeld samen met een grotere woordenschat. Bij kinderen van 4 en 5 jaar is dat verband kleiner. Er is niet onderzocht of één spelletje per dag verschil maakt.

**Open bron voor de controlezin:** de brochure van Stichting Lezen (pdf).

### 2.2 Bouwen en puzzelen

**Bevindingen**

- **Ruimtelijk inzicht is te oefenen.** Uttal e.a. (2013), 217 studies, g = 0,47. Dat gaat over alle leeftijden en vooral over gerichte training, niet over vrij spel. *Psychological Bulletin* 139(2), 352–402. https://doi.org/10.1037/a0028446 [samenvatting]
- **Puzzelen thuis hangt samen met ruimtelijke taken op 4,5 jaar.** Levine e.a. (2012), 53 kinderen. Een samenhang, geen proef. *Developmental Psychology* 48(2), 530–42. https://doi.org/10.1037/a0025913 [samenvatting]
- **Bouwen met blokjes hangt samen met rekenen op 3 jaar.** Verdine e.a. (2014). Een samenhang; ouders die meer ruimtewoorden gebruiken ("bovenop", "ernaast") lijken een rol te spelen. *Child Development* 85(3), 1062–76. https://doi.org/10.1111/cdev.12165 [samenvatting]
- **Training met echte spullen werkt beter dan op een computer.** Hawes, Gilligan-Lee & Mix (2022), 29 studies. Het effect is het kleinst bij de jongste kinderen. *Developmental Psychology* 58(1), 112–37. https://doi.org/10.1037/dev0001281 [samenvatting]
- **Niet gebruiken op de site:** Jirout & Newcombe (2015) maten met een onderdeel van een IQ-test.

**Waarom dit spel** (voorstel)
> Bij bouwen en puzzelen oefent je kind met kijken, draaien en passen: past dit stuk hier, en hoe moet het dan liggen? Gebruik je er woorden bij als "bovenop", "ernaast" en "omdraaien", dan oefen je samen ook de taal van de ruimte. Het gaat om samen proberen, niet om een toren die af is.

**Wat het onderzoek wel en niet laat zien:** ruimtelijk inzicht is te oefenen, en kinderen die meer puzzelen doen het gemiddeld beter op ruimtelijke taken. Dat tweede is een samenhang. Of het puzzelen de oorzaak is, is niet aangetoond.

**Open bron voor de controlezin:** de pdf van Harvard met activiteiten voor 3 tot 5 jaar (staat bij 2.4). Daarin staat "Increasingly complicated puzzles… exercising their visual working memory and planning skills". Dit is een praktijkgids, geen effectonderzoek.

### 2.3 Muziek en ritme

**Bevindingen**

- **Muziekles maakt kinderen niet "slimmer" in het algemeen.** Sala & Gobet (2020), 254 effecten, kinderen van 3 tot 16 jaar: in goed opgezette studies is het effect op algemene denkvaardigheden nul. *Memory & Cognition* 48(8), 1429–41. https://doi.org/10.3758/s13421-020-01060-2 [gelezen, open in PMC]
- **Andere onderzoekers vinden met dezelfde gegevens een klein effect,** dus de vraag is nog open. Bigand & Tillmann (2022), *Memory & Cognition* 50(2), 339–47, https://hal.archives-ouvertes.fr/hal-03384381 [niet geopend]. Cooper (2020), g = 0,28, https://doi.org/10.1177/0255761419881495 [niet geopend]. Eerlijk samengevat: hooguit klein, en omstreden.
- **Klein verband met het horen van klanken in woorden.** Gordon, Fehd & McCandliss (2015): d = 0,20 voor het horen van klanken in woorden (fonologisch bewustzijn), geen effect op vlot lezen. *Frontiers in Psychology* 6:1777. https://doi.org/10.3389/fpsyg.2015.01777 [gelezen]
- **Kleine proef met kleuters:** Degé & Schwarzer (2011), 41 kleuters, 10 minuten per dag, 20 weken muziek: de muziekgroep ging even goed vooruit in klanken horen als de groep die klanken oefende. *Frontiers in Psychology* 2:124. https://doi.org/10.3389/fpsyg.2011.00124 [niet geopend]

**Waarom dit spel** (voorstel)
> Bij dit spel klap, stamp of zing je samen op de maat en hak je woorden in stukjes. Je kind oefent met luisteren naar klanken, met een ritme volgen en met handen en voeten tegelijk bewegen. Het is vooral een vrolijk moment samen, zonder goed of fout.

**Wat het onderzoek wel en niet laat zien:** er is een klein verband tussen muziek maken en het horen van klanken in woorden. Dat muziek kinderen in het algemeen slimmer maakt, is in goed onderzoek niet gevonden.

**Open bron voor de controlezin:** Gordon e.a. (2015) of Sala & Gobet (2020), allebei open.

### 2.4 Spelletjes met regels en geheugen

Dit is het gebied met het meeste onderzoek naar executieve functies: iets onthouden, een impuls stoppen en wisselen van regel.

**Bevindingen**

- **Kinderen worden beter in precies wat ze oefenen, vooral met herhaling en een uitdaging die langzaam groeit.** Kinderen die er het minst goed in zijn, gaan het meest vooruit. Diamond & Lee (2011), *Science* 333, 959–64. https://doi.org/10.1126/science.1204529 [samenvatting]
- **"Wide transfer does not seem to occur"**: het werkt niet door naar andere vaardigheden. Diamond & Ling (2016), *Developmental Cognitive Neuroscience* 18, 34–48. https://doi.org/10.1016/j.dcn.2015.11.005 [samenvatting]
- **De meta-analyses:**
  - Kleuters van 3 tot 6 jaar: g = 0,35 op de geoefende taken, en **geen** extra effect op gedrag of leren. Scionti e.a. (2020), *Frontiers in Psychology* 10:2812, https://doi.org/10.3389/fpsyg.2019.02812 [samenvatting]
  - Op taken die op de training lijken g = 0,44; op andere vaardigheden g = 0,11, niet significant. Kassai e.a. (2019), *Psychological Bulletin* 145(2), 165–88, https://doi.org/10.1037/bul0000180 [samenvatting]
  - Geen overtuigend bewijs dat het effect blijft. Takacs & Kassai (2019), *Psychological Bulletin* 145(7), 653–97, https://doi.org/10.1037/bul0000195 [samenvatting]
  - Geheugentraining werkt niet door naar intelligentie, lezen of rekenen. Melby-Lervåg, Redick & Hulme (2016), *Perspectives on Psychological Science* 11(4), 512–34, https://doi.org/10.1177/1745691616635612 [samenvatting]
- **Programma's in de klas zijn wisselend.**
  - Tools of the Mind: Blair & Raver (2014) vonden een positief effect, vooral op scholen met veel armoede. https://doi.org/10.1371/journal.pone.0112393 [samenvatting]
  - Een grote proef van vier jaar vond "no positive effects … on any of the outcomes". Nesbitt & Farran (2021), https://doi.org/10.1111/mono.12425 [samenvatting]
  - "Hoofd, schouders, knie en teen"-spellen in de klas: zelfbeheersing d = 0,31, niet significant. McClelland e.a. (2019), https://doi.org/10.3389/fpsyg.2019.02365 [samenvatting]
- **Bordspel met getallen:** ongeveer een uur, verdeeld over korte keren, met een lineair bord van 1 tot 10 verbeterde het getalbegrip van kleuters, ook 9 weken later. Hetzelfde spel met kleuren in plaats van getallen deed dat niet. Ramani & Siegler (2008), *Child Development* 79(2), 375–94. https://doi.org/10.1111/j.1467-8624.2007.01131.x [samenvatting]. Dit gaat over tellen, niet over executieve functies. Het is wel een goed en eenvoudig spel.
- **Praktijkgids:** Harvard Center on the Developing Child, *Executive Function Activities for 3- to 5-year-olds*: doen-alsof-spel, vertellen, bewegingsliedjes, stopdans, sorteren en dan van regel wisselen, en puzzels die steeds iets moeilijker worden. "Adapt activities to match the skills of each child." https://developingchild.harvard.edu/wp-content/uploads/2024/10/Executive-Function-Activities-for-3-to-5-year-olds.pdf [gelezen]

**Waarom dit spel** (voorstel)
> In spelletjes als "Jantje zegt" of memory oefent je kind met wachten, iets onthouden en wisselen als de regel verandert. Begin makkelijk en maak het stapje voor stapje lastiger. Plezier gaat voor.

**Wat het onderzoek wel en niet laat zien:** kinderen worden beter in precies wat ze oefenen. Dat dit doorwerkt naar andere dingen, of op de lange termijn blijft, is niet overtuigend aangetoond.

**Open bron voor de controlezin:** de pdf van Harvard of Scionti e.a. (2020, open in Frontiers).

### 2.5 Waarom-vragen

**Bevindingen**

- **Kleuters stellen veel vragen om informatie, en vragen door als het antwoord niets zegt.** Chouinard (2007), *Monographs of the SRCD* 72(1). https://doi.org/10.1111/j.1540-5834.2007.00412.x [samenvatting]. Dit is een beschrijving, geen proef.
- **Kinderen van 2 tot 5 jaar zijn tevreden met een echte uitleg, en vragen door of verzinnen zelf een uitleg als ze die niet krijgen.** Frazier, Gelman & Wellman (2009), *Child Development* 80(6), 1592–1611. https://doi.org/10.1111/j.1467-8624.2009.01356.x [samenvatting]
- **Volwassenen verschillen in hoe ze waarom-vragen beantwoorden: met echte uitleg of met een rondje ("omdat het zo is").** Kurkul & Corriveau (2018), *Child Development* 89(1). https://doi.org/10.1111/cdev.12726 [samenvatting]
- **"Serve and return":** "responsive, back-and-forth exchanges between a young child and a caring adult". Harvard Center on the Developing Child. https://developingchild.harvard.edu/resources/serve-and-return/ [gelezen]
- **"Dat weet ik niet, laten we kijken" is niet als aanpak onderzocht.** Uit ander onderzoek blijkt zelfs dat kinderen van 3 en 4 minder leren van iemand die onzeker lijkt. Gebruik de zin dus als een eerlijke manier om samen te gaan zoeken, en presenteer hem niet als bewezen. Niet in detail nagekeken: https://pmc.ncbi.nlm.nih.gov/articles/PMC3810952

**Waarom dit spel** (voorstel)
> Kleuters stellen veel vragen om echt te snappen hoe iets zit, en ze vragen door als het antwoord niet klopt. In dit spel bedenk je samen een vraag, raad je eerst en zoek je het dan uit. Weet je het zelf niet? Zeg dat gerust, en zoek het samen op.

**Wat het onderzoek wel en niet laat zien:** jonge kinderen vragen gericht om uitleg en vragen door. Of dit spel daar iets aan verandert, is niet onderzocht.

**Open bron voor de controlezin:** de pagina "serve and return" van Harvard.

### 2.6 Buiten spelen en bewegen

**Bevindingen**

- **WHO (2019), richtlijn voor kinderen onder de 5:** voor 3 en 4 jaar "at least 180 minutes in a variety of types of physical activities … of which at least 60 minutes is moderate- to vigorous intensity physical activity, spread throughout the day; more is better". Ook: "Sedentary screen time should be no more than 1 hour; less is better". En: "When sedentary, engaging in reading and storytelling with a caregiver is encouraged". https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more [gelezen]. Hoe sterk de WHO het bewijs per aanbeveling vindt, is niet nagekeken.
- **Gezondheidsraad, *Beweegrichtlijnen 2017*:** kinderen van 4 tot 18 jaar minstens een uur per dag matig intensief bewegen. https://www.gezondheidsraad.nl/documenten/adviezen/2017/08/22/beweegrichtlijnen-2017 [gelezen; de "drie keer per week spier- en botversterkend" komt uit een tweede bron]. Voor kinderen onder de 4 adviseert de Gezondheidsraad sinds 2022 de WHO-richtlijn: https://www.nji.nl/actueel/gebruik-who-richtlijn-als-beweegadvies [gelezen]
- **Avontuurlijk buiten spelen (klimmen, hoogte, snelheid):** overwegend positief voor bewegen en sociaal gedrag. Er is meer goed onderzoek nodig. Brussoni e.a. (2015), https://doi.org/10.3390/ijerph120606423 [samenvatting]
- **Bewegen is geen hersentraining.** Diamond & Ling (2019): sport en bewegen horen bij de minst effectieve manieren om executieve functies te verbeteren. https://doi.org/10.1016/j.dcn.2018.05.001 [alleen de titel]. Beweging staat op de site dus als gezond en als oefening met je lijf.

**Waarom dit spel** (voorstel)
> Rennen, klimmen, balanceren en springen: je kind oefent met het eigen lijf en ontdekt wat het durft. De WHO raadt kinderen van 3 en 4 jaar veel beweging aan, verspreid over de dag. Een beetje spannend mag; jij blijft in de buurt.

**Wat het onderzoek wel en niet laat zien:** de richtlijnen gaan over beweging en gezondheid, niet over leren of slim worden.

**Open bron voor de controlezin:** de WHO-pagina en de pagina van het NJi.

---

## 3. Schermtijd voor een kind van 4

| Bron | Wat er staat | Nagekeken |
|---|---|---|
| Rijksoverheid, *Richtlijn Gezond Schermgebruik voor Opvoeders* (2025) | "0 – 2 jaar: geen scherm; 2 – 4 jaar: maximaal 30 minuten per dag; 4 – 8 jaar: maximaal 1 uur per dag". Ook: geen schermen bij het eten en in de slaapkamer, en de "20-20-2"-regel (na 20 minuten scherm 20 seconden in de verte kijken, en 2 uur per dag buiten). De richtlijn noemt de tijden zelf "een indicatie"; wat een kind doet en met wie, telt meer. https://open.overheid.nl/documenten/e8f325dd-a4b4-4b5e-a4ba-97c33449c183/file | gelezen |
| NJi, "Wat is een goede schermtijd voor mijn kind?" | Kleuters: "Je kunt denken aan een schermtijd van een uur, verdeeld over de dag", buiten school. Op de kleuterpagina staat ook "Kijk en doe zoveel mogelijk mee". https://www.nji.nl/kennis/mediaopvoeding/wat-is-goede-schermtijd-mijn-kind | gelezen |
| Mediaopvoeding.nl, aangehaald door GGD Hart voor Brabant | 4 tot 6 jaar: "10 à 15 minuten schermtijd per keer en maximaal 1 uur per dag". https://www.ggdhvb.nl/app/uploads/2024/04/7-herkenbare-vragen-over-media-en-opvoeden-beantwoord.pdf | gelezen |
| WHO (2019) | 2 tot 4 jaar: "no more than 1 hour; less is better". | gelezen |
| AAP (2016), *Media and Young Minds* | 2 tot 5 jaar: hoogstens 1 uur per dag, goede programma's, samen kijken. https://doi.org/10.1542/peds.2016-2591 | via een nieuwsbericht, niet de tekst zelf |

- Opvoeden.nl stuurt nu door naar nji.nl/ouders.
- Een schermadvies van de Gezondheidsraad is niet gevonden. De briefing vermoedde er een uit 2021; dat lijkt een vergissing.

**Wat dit betekent voor de site:**

1. Een stukje op het scherm duurt **hoogstens 5 minuten** en eindigt met een scherm "Klaar! Nu verder zonder scherm".
2. **Altijd samen**: de ouder zit erbij, en het scherm geeft het startsein of het geluid. Het spelen zelf gebeurt ernaast.
3. Geen automatisch afspelen, geen "volgende" die vanzelf doorgaat, geen eindeloze lijst.
4. Op de pagina "Hoe dit werkt" staat het advies, met bron: hoogstens 1 uur per dag voor 4 tot 8 jaar, en de tijd op deze site telt mee.
5. De kinderversie is een keuzepagina met grote plaatjes plus de 8 korte spellen. Er komt niets bij om in te blijven hangen.

---

## 4. Eerste lijst: 30 spellen

Duur is inclusief klaarzetten. **Scherm** betekent dat er een kort stuk op de site is voor Fos. Bij "kaart" staat er alleen iets voor de ouder om te lezen of te laten zien.

### Voorlezen en doorvragen

| # | Spel | Spullen | Duur | Waar | Scherm |
|---|---|---|---|---|---|
| 1 | **Wat gebeurt er nu?** Stop bij een bladzijde en laat Fos raden. | een prentenboek dat je al hebt | 10 min | binnen | kaart met vragen; de ouder vult de titel in |
| 2 | **Drie plaatjes op een rij:** vertel het verhaal na in de goede volgorde. | — (of zelf drie tekeningen maken) | 10 min | binnen | **ja**: drie plaatjes slepen, op het scherm of op papier |
| 3 | **Een ander einde:** lees het boek nog een keer en verzin samen een nieuw einde. | het boek van gisteren | 10 min | binnen | nee |
| 4 | **Vertelkaart:** wie, waar, en wat gaat er mis? Kies samen en vertel. | knuffels | 15 min | binnen | kaart (plaatjes uit de familie) |
| 5 | **Knuffeltheater:** speel het verhaal na met knuffels. | knuffels, een doek | 15 min | binnen | nee |

### Bouwen en puzzelen

| # | Spel | Spullen | Duur | Waar | Scherm |
|---|---|---|---|---|---|
| 6 | **De hoogste toren die blijft staan:** waarom valt hij om? | blokken of Duplo | 10–15 min | binnen | nee |
| 7 | **Een brug voor de auto:** hoe kom je over de "rivier"? | blokken, speelgoedauto, blauwe doek | 15 min | binnen | nee |
| 8 | **Bouwkaart nabouwen** | Duplo | 10–15 min | binnen | **ja**: bouwkaart, getekend in code |
| 9 | **Vormenpuzzel (tangram):** maak een vis, een huis of een raket. | papier en schaar, of op het scherm | 10 min | binnen | **ja**: tangram |
| 10 | **Wiens schaduw is dit?** | zaklamp, 5 voorwerpen | 10 min | binnen, schemer | nee |

### Muziek en ritme

| # | Spel | Spullen | Duur | Waar | Scherm |
|---|---|---|---|---|---|
| 11 | **Klap het na:** een kort ritme, eerst 3 klappen, dan 4 en dan 5. | — | 5–10 min | overal | **ja**: de browser speelt het ritme (nagemaakt) |
| 12 | **Hard en zacht, snel en langzaam** | pan, houten lepel | 10 min | binnen | nee (zoals "Potten en pannen") |
| 13 | **Rammelpotjes:** maak ze en raad wat erin zit. | potjes met deksel, rijst, pasta, knopen | 15 min | binnen | nee |
| 14 | **Welk instrument hoor je?** | — | 5 min | binnen | **ja**: vrije klanken uit Ik hoor een geluidje |
| 15 | **Namen in stukjes klappen:** o-li-fant, Fos, zee-hond. | — | 5–10 min | overal | kaart met plaatjes |

### Spelletjes met regels en geheugen

| # | Spel | Spullen | Duur | Waar | Scherm |
|---|---|---|---|---|---|
| 16 | **Memory** met vogels, zeedieren of voertuigen | — (of zelfgemaakte kaartjes) | 10 min | binnen | **ja**: memory, nieuw te maken |
| 17 | **Wat is er weg?** | dienblad, 4 tot 6 dingen, theedoek | 10 min | binnen | nee |
| 18 | **Jantje zegt** en "hoofd, schouders, knie en teen", maar dan andersom | — | 5–10 min | overal | nee |
| 19 | **Stoplichtspel:** groen is lopen, oranje is sluipen, rood is stilstaan. | rood, oranje en groen papier | 10 min | binnen of buiten | nee |
| 20 | **Getallenbord:** dobbelen en vakjes vooruit op een bord van 1 tot 10. | dobbelsteen, stoepkrijt of papier | 10–15 min | binnen of buiten | kaart (bord om te printen) |

### Waarom-vragen

| # | Spel | Spullen | Duur | Waar | Scherm |
|---|---|---|---|---|---|
| 21 | **Drijft het of zinkt het?** Eerst raden, dan proberen. | bak water, 8 dingen uit huis | 15 min | binnen | nee (link naar "Drijft een ei?" in Zeezicht) |
| 22 | **Waar gaat de plas heen?** Teken een rand om de plas en kijk later terug. | stoepkrijt, een plas | 2 × 5 min | buiten | nee |
| 23 | **Het vragenpotje:** Fos stelt een vraag en jij schrijft hem op. | — | 5 min | overal | **ja**: alleen op dit apparaat |
| 24 | **Hoe lang is je schaduw?** Teken hem 's ochtends en 's middags. | stoepkrijt, zon | 2 × 5 min | buiten | nee (link naar De Ruimte) |
| 25 | **Welk ijsblokje smelt het eerst?** In de zon, in de schaduw, in je hand. | 3 ijsblokjes, schoteltjes | 15 min | binnen en buiten | nee |

### Buiten spelen en bewegen

| # | Spel | Spullen | Duur | Waar | Scherm |
|---|---|---|---|---|---|
| 26 | **Stoepkrijtparcours:** springen, slingeren, stilstaan. | stoepkrijt | 15 min | buiten (stoep, niet op straat) | nee |
| 27 | **Balanceren** op een stoeprand of op een touw op de grond, met een hand vast. | touw | 10 min | buiten of binnen | nee |
| 28 | **Gooien en vangen,** en daarna in de emmer gooien. | zachte bal, emmer | 10 min | buiten | nee |
| 29 | **Speurtocht:** iets ronds, iets ruws, iets geels, iets dat zingt. | zakje | 15 min | buiten | **ja**: speurkaart om af te vinken |
| 30 | **Dierenloopjes** (regenspel): loop als een krab, spring als een kikker, sluip als een vos. | — | 10 min | binnen | nee |

**Veiligheid** staat bij elk buitenspel: altijd met een volwassene erbij, niet op straat, niet bij water zonder zwemvest. Ook bij de ijsblokjes en de bak water blijft er een volwassene bij.

---

## 5. Wat er al is in de familie

**Waar de code staat.** De nieuwste versie van elke site staat nu in `sterrenstofai/fosje`, onder `public/<slug>/`. Die versie is aangepast aan het delen van één domein. Neem daaruit over, niet uit de oude repo's. Voor eigen code is er geen LICENSE-bestand, maar het is allemaal eigen werk.

| Onderdeel | Beste bron | Opmerking |
|---|---|---|
| Kop en voet (`familie.css`, `familie.js`) | Zeezicht | Overgenomen uit Voertuigen; de iconen zijn inline SVG. |
| `stijl.css` | Zeezicht (354 regels) | De schoonste basis. |
| Kinderversie (`kinderen.js` en `kinderen.html`) | Zeezicht | Met een keuzepagina en het kloppende handje. |
| Onderzoekjes met certificaat (`onderzoekjes.js`) | Zeezicht | Een A4-canvas van 1240 × 877 px; downloaden met `toBlob`. |
| "Mijn …" (`mijn.js`, `mijnpagina.js`) | Zeezicht | Staat in localStorage; in fosje met de slug ervoor. |
| Stem en nagemaakte geluiden (`stem.js`) | Voertuigen (95 regels) | `zeg`, `stil`, en nagemaakte klanken: `bel`, `klik`, `fluit` en meer. |
| Geluidsspeler, iOS-proof (`geluid.js`) | Voggels of De Ruimte (volledig), Zeezicht (compact) | — |
| Drumgeluiden en tonen (Web Audio) | Ik hoor een geluidje, `onderzoekjes.js` ("Potten en pannen", "Hoog en laag") | Basis voor spel 11 en 12. |
| "Tik de maat mee" | Ik hoor een geluidje | Bijna direct te gebruiken voor spel 11. |
| `tellijst` (afvinklijst) | Zeezicht | Basis voor de speurtocht (spel 29). |
| Plaatjesquiz ("geluid plus drie foto's") | Ik hoor een geluidje en Voggels | Basis voor spel 14. |
| Uit-elkaar-weergave | Voertuigen (`kern.js`) | Voor "wat hoort waar?". |
| `nakijken.py` | Voertuigen (meerdere bestanden) of Zeezicht | Zoekt de controlezin letterlijk op de bronpagina. |
| `bouw_site_data.py` | Zeezicht | — |
| Testserver | `fosje/tools/server.py` | Leest `netlify.toml`, met CSP. |
| Tests (`klikken.js`, `schermen.js`, `toegankelijk.js`) | Zeezicht | Alleen Zeezicht heeft de axe-test. |
| Fonts (Geist, OFL) | `fosje/public/shared/fonts/` | Niet kopiëren, maar ernaar verwijzen. |
| **Memory** | **bestaat nog niet** | Nieuw te maken. |

**Plaatjes**

| Bron | Aantal | Licentie | Bruikbaar voor |
|---|---|---|---|
| Voggels, oude platen (Naumann, Sepp, Gould) | 222 | publiek domein (215), "No restrictions" (6), CC0 (1); gegevens in `data/platen.json` | memory, verhaalplaatjes, legpuzzel |
| Zeezicht, oude platen (Bloch, Haeckel, Iconographia) | 27 | publiek domein | idem |
| Zeezicht, foto's | 34 | vooral CC BY en CC BY-SA | alleen met maker; bij een legpuzzel (bewerkt beeld) geldt de share-alike-voorwaarde. Liever de platen. |
| Voertuigen, tekeningen in code | 11 SVG's en 12 renders | eigen werk | memory, bouwkaarten, "wat hoort waar?" |
| De Ruimte, foto's | 21 | NASA (20), CC BY 4.0 (1) | met bronvermelding |
| Ik hoor een geluidje, instrumentfoto's | 41 | gemengd CC BY en CC BY-SA | spel 14, met maker |

**Geluid**

- **Ik hoor een geluidje:** 20 klanken van de University of Iowa (vrij, zonder voorwaarden) en 6 van Commons (CC BY-SA en PD). Gegevens in `data/klanken.json`.
- **Voggels:** de vogelzang komt van xeno-canto, bijna allemaal **CC BY-NC-SA**. Afspelen vanaf xeno-canto, met de maker erbij, kan. Niet kopiëren en niet bewerken.
- **Zeezicht:** 4 opnames in het publieke domein (NOAA, NPS) en de gewone zeehond onder CC BY-SA.
- **De Ruimte:** 5 opnames onder CC BY 4.0.
- **Nagemaakt in de browser:** de klanken uit `stem.js` van Voertuigen en de drumgeluiden uit Ik hoor een geluidje. Label: "nagemaakt".

**Onderzoekjes die al bestaan en passen** (een link maken, niet nabouwen):

- "Drijft een ei?" (Zeezicht), bij spel 21;
- "Potten en pannen" en "Tik de maat mee" (Ik hoor een geluidje), bij spel 11 en 12;
- "Tel de vogels in je tuin" (Voggels), bij spel 29;
- "Bouw een fiets van karton" (Voertuigen), bij bouwen;
- "Zwaar en licht" (De Ruimte), bij de waarom-vragen.

---

## 6. Liedjes en verhalen

**Het recht.** Werk is vrij 70 jaar na het overlijden van de maker (dus in 2026: maker overleden in 1955 of eerder). Anoniem werk is vrij 70 jaar na de eerste uitgave. Tekst en melodie tellen apart. Opnames en moderne bewerkingen hebben hun eigen rechten. Dit is geen juridisch advies.

**Vrij: traditioneel, opgeschreven in de 19e eeuw of eerder.** Bronnen: Nederlandse Liederenbank (Meertens), Wikipedia en DBNL.

- Altijd is Kortjakje ziek (tekst rond 1700; melodie "Ah vous dirai-je maman", 1761)
- In de maneschijn
- Schipper mag ik overvaren
- Jan Huygen in de ton
- Twee emmertjes water halen
- Klein, klein kleutertje
- Slaap kindje slaap
- Klap eens in je handjes (blij, blij, blij)
- Hop hop hop, paardje in galop
- Zeg Roodkapje
- Ik zag twee beren
- Zagen, zagen, wiedewiedewagen
- Poesje mauw (gebruik een 19e-eeuwse tekst)

Zoeken in de Liederenbank gaat zo: `https://www.liederenbank.nl/resultaatlijst.php?zoekveld=<woorden>&zoekop=allewoordenlied&sorteer=jaar&lan=nl&wc=true`

**Waarschijnlijk vrij, maar pas na 1950 opgeschreven.** De melodie is vrij en het risico laag. Liever eigen woorden op de oude melodie:

- Hoofd, schouders, knie en teen: de melodie is "There Is a Tavern in the Town" uit 1883; de Nederlandse tekst is bekend vanaf 1965.
- Op een grote paddenstoel: geen maker gevonden; de melodie is 18e-eeuws.
- Hansje Pansje Kevertje: zelfde melodie als de paddenstoel.

**Niet gebruiken:**

- Annie M.G. Schmidt (overleden 1995, beschermd tot 2065);
- Hanna Lam (overleden 1988, volgens één bron);
- Kinderen voor Kinderen;
- alles met een maker uit de 20e eeuw.

Let ook op: de tekeningen in *Old Dutch Nursery Rhymes* (1917) zijn van Willebeek le Mair (overleden 1966). Die zijn tot 2037 beschermd.

**"Riekje"** uit de briefing kon ik niet thuisbrengen. Wat is de eerste regel?

**Vrije bronteksten:**

- J.P. Heije, *Al de kinderliederen*: https://www.gutenberg.org/ebooks/29856
- Van Vloten, *Nederlandsche baker- en kinderrijmen* (1894): https://dbnl.org/tekst/vlot002nede11_01/

**Hoe we ze gebruiken.** De melodie spelen we zelf in de browser (Web Audio, label "nagemaakt") en de tekst typen we zelf over. Geen opnames van anderen.

**Verhalen om na te vertellen.** Steeds in eigen woorden, want vertalingen en de Disney-versies zijn beschermd:

- Grimm: De wolf en de zeven geitjes, De Bremer stadsmuzikanten, Het zoete pap;
- Perrault: Roodkapje;
- Andersen: Het lelijke jonge eendje, De prinses op de erwt;
- Aesopus: De haas en de schildpad, De leeuw en de muis, De vos en de raaf;
- De reuzenraap (Afanasjev).

**Beeld voor verhalen:**

- de eigen familieplaten;
- Rijksmuseum (CC0 voor werk in het publieke domein);
- Walter Crane en Randolph Caldecott op Commons (licentie per bestand nakijken);
- Delpher (alleen met het icoon "geen rechten").

---

## 7. Een korte proef

Een week van zeven spellen staat in **`spelen/docs/proefweek.md`**: één A4 om te printen, met per dag het spel, de spullen en drie vakjes om in te vullen (hoe lang duurde het, lachte hij, wilde hij nog een keer?). Deze week kost geen scherm.

---

## 8. Naam en kleur

| Naam | Gevonden | Advies |
|---|---|---|
| Wat doen we vandaag? | Een Bumba-boek met deze titel (Studio 100, 2014) | Liever niet als naam; wel goed als kop op de voorpagina |
| Elke dag een spel | Niets precies; wel "Jellespelletjes – Elke dag een nieuw spelletje" | Lijkt vrij, maar is algemeen |
| Hoe zit dat? | Meerdere kinderboeken en -reeksen, en een oud Teleac-programma | Niet doen |
| Samen ontdekken | Een boek van Woezel & Pip, een reeks van Usborne | Niet doen |
| Spelenderwijs | Een gewoon woord, en de naam van peuteropvangen | Niet doen |
| Fos zoekt het uit | Niets gevonden | Lijkt vrij |

Er is alleen snel op internet gezocht, niet in een merkenregister. Kijk zelf na op https://www.tmdn.org/tmview of https://www.boip.int.

**Accentkleur.** Contrast van de inkt (`#1E1E1E`) op de kleur:

- saliegroen `#C8DBA8`: 11,7:1;
- koraalroze `#F6B6B0`: 10,1:1.

Allebei ruim boven 4,5:1. De hub van fosje.com gebruikt al perzik, lavendel, geel, lichtblauw en mint. Koraalroze ligt dicht bij perzik, daarom mijn voorkeur voor saliegroen.

---

## Besluiten (7 december)

- **Naam:** Fos zoekt het uit.
- **Plek:** een pad op fosje.com, in de repo `sterrenstofai/fosje`, met een kaart op de hub. Het ritme ("elke dag") wijkt af van de hub ("op zaterdag"), maar het onderwerp past: samen iets leren en uitzoeken. Geen eigen repo nodig.

## 9. Open vragen voor jou

1. **Waar komt het te staan?** Een pad op fosje.com in de repo `fosje` (mijn advies), of een eigen repo en een eigen Netlify-project, zoals in de briefing? Voor fosje geldt:
   - de productiebranch is nu `claude/upbeat-keller-htfzo2`, nog niet `main` (zie de open punten in `fosje/CLAUDE.md`);
   - de hub heeft een eigen stijl: kaarten met vlakke illustraties van Fos, en het lettertype Feature. Wil je hier ook een kaart op de hub?
2. **De hub gaat over "op zaterdag een onderzoekje".** Dit wordt "elke dag een spel". Past dat ritme onder dezelfde hub, of wordt het een eigen ingang?
3. **De naam** (en daarmee de slug, bijvoorbeeld `/spelen`).
4. **Hoeveel tijd per dag?** Ik heb de spellen op 10 tot 15 minuten gezet, met een paar van 5. Zie de proefweek.
5. **Het weer.** Een plaats intikken, of geen weer en dan zelf kiezen tussen "binnen" en "buiten"? Dat laatste is het eenvoudigst en vraagt geen locatie.
6. **Mag Fos zelf op de site?** Mijn voorstel: de kinderversie bevat alleen de 8 korte spellen, en altijd samen.
7. **Waar speelt Fos nu het liefst mee?** Dat bepaalt de plaatjes voor memory en de verhaaltjes.
8. **De accentkleur:** saliegroen (mijn advies) of koraalroze?
9. **"Riekje":** wat is de eerste regel?

Ik wacht op je akkoord voordat ik iets bouw.
