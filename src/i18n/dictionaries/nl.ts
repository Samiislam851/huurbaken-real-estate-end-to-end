import type { Dictionary } from "../dictionary-type";

// Typed against the English dictionary, so a missing or extra key fails the build.
const nl: Dictionary = {
  meta: {
    title: "Huurbaken — Wij kopen verhuurd woningvastgoed",
    description:
      "Huurbaken koopt verhuurde woningen, appartementen, gebouwen en portefeuilles rechtstreeks van de eigenaar, met de huurders erin.",
  },
  nav: {
    links: {
      home: "Home",
      howItWorks: "Zo werkt het",
      whatWeBuy: "Wat wij kopen",
      about: "Over ons",
      faq: "FAQ",
      contact: "Contact",
    },
    login: "Inloggen",
    account: "Mijn account",
    logout: "Uitloggen",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    mainNav: "Hoofdmenu",
    mobileNav: "Mobiel menu",
    language: "Taal",
  },
  contact: {
    hours: "ma–vr, 9:00–17:00",
  },
  cta: {
    assess: "Beoordeel uw woning",
    callUs: "Bel ons",
    checkSuitability: "Bekijk of het past",
  },
  banner: {
    eyebrow: "Voor vastgoedeigenaren",
    titleLine1: "WIJ KOPEN VERHUURD",
    titleLine2: "WONINGVASTGOED",
    body: "Wilt u een woning, appartement of gebouw verkopen waarin huurders wonen? Huurbaken koopt rechtstreeks van eigenaren — de huurovereenkomsten blijven gewoon doorlopen, er zit geen makelaar tussen en u heeft van het eerste contact tot aan de notaris één koper als aanspreekpunt.",
    trust: ["Huurders en huurcontracten blijven", "Nooit openbaar te koop gezet", "Eén directe koper, geen makelaar"],
  },
  whatWeBuy: {
    eyebrow: "Wat Wij Kopen",
    titleLine1: "Verhuurd Woningvastgoed,",
    titleLine2: "Inclusief Huurders",
    items: [
      {
        title: "Woningen",
        description: "Eengezinswoningen die aan huurders zijn verhuurd, ook woningen met langlopende huurcontracten.",
      },
      {
        title: "Appartementen",
        description: "Losse verhuurde appartementen, of u nu één of meerdere appartementen in hetzelfde gebouw bezit.",
      },
      {
        title: "Gebouwen & Portefeuilles",
        description: "Complete woongebouwen en portefeuilles, volledig verhuurd, deels verhuurd of met leegstaande eenheden.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Zo Werkt Het",
    titleLine1: "In Vier Stappen Van",
    titleLine2: "Aanvraag Tot Verkoop",
    steps: [
      {
        title: "Meld Uw Woning Aan",
        description:
          "Maak een gratis account aan en voeg het type woning, het adres en de verhuursituatie toe aan uw profiel.",
      },
      {
        title: "Wij Beoordelen Het",
        description: "Ons team beoordeelt de gegevens en neemt contact met u op om eventuele vragen te bespreken.",
      },
      {
        title: "U Ontvangt Een Bod",
        description: "U krijgt een helder, vrijblijvend bod en beslist in uw eigen tempo.",
      },
      {
        title: "Tekenen Bij De Notaris",
        description: "Zodra u akkoord gaat, regelen wij de afspraak bij de notaris en de overdracht.",
      },
    ],
  },
  about: {
    eyebrow: "Waarom Huurbaken",
    titleLine1: "Een eenvoudige verkoop",
    titleLine2: "van verhuurd vastgoed",
    body: "Verhuurd vastgoed is op de vrije markt vaak lastig te verkopen. Wij zijn juist in deze woningen gespecialiseerd: bewoonde woningen zijn voor ons geen complicatie, maar precies wat we zoeken.",
    imageAlt: "Historische bakstenen herenhuizen aan een gracht",
    points: [
      "Verkopen met de huurders erin — bestaande huurcontracten lopen ongewijzigd door",
      "Eén directe koper: geen makelaar, geen bezichtigingen voor uw huurders",
      "Een helder, vrijblijvend bod voordat er iets wordt afgesproken",
      "Uw gegevens en die van uw huurders worden discreet behandeld",
    ],
  },
  keyFigures: {
    label: "Huurbaken in cijfers",
    items: [
      { value: 180, suffix: "+", label: "verhuurde woningen gekocht" },
      { value: 0, suffix: "", label: "huurders die moesten verhuizen" },
      { value: 1, suffix: "", label: "vast aanspreekpunt, van begin tot eind" },
      { value: 2, suffix: "", label: "talen: Nederlands en Engels" },
    ],
  },
  team: {
    eyebrow: "Ons team",
    titleLine1: "De mensen die u",
    titleLine2: "echt aan de lijn krijgt",
    intro:
      "Geen callcenter en geen doorverbinden. Als u contact opneemt, krijgt u een van ons — en die blijft uw aanspreekpunt tot de sleutels bij de notaris worden overgedragen.",
    members: [
      { name: "Arjun Mehta", role: "Hoofd aankoop", note: "Zorgt dat elk bod helder, eerlijk en goed te volgen is." },
      { name: "Daan Visser", role: "Eigenarensupport · NL & EN", note: "Vaak uw eerste aanspreekpunt — bespreekt het graag in het Nederlands." },
      { name: "Thomas Becker", role: "Huur & juridisch", note: "Kent het Duitse huurrecht door en door, en legt het uit in gewone taal." },
      { name: "Jonas Weber", role: "Bezichtigingen", note: "Komt één keer langs, op een moment dat u en uw huurders uitkomt." },
    ],
  },
  reviews: {
    eyebrow: "Ervaringen van eigenaren",
    titleLine1: "In hun eigen woorden,",
    titleLine2: "na de verkoop aan ons",
    items: [
      {
        quote:
          "Ik had de verkoop van het appartement van mijn overleden moeder twee jaar uitgesteld vanwege de huurders. Huurbaken regelde het rustig, en de huurders merkten er nauwelijks iets van.",
        name: "Monika S.",
        detail: "Appartement in Leipzig",
      },
      {
        quote:
          "Vanuit Utrecht zag ik op tegen de verkoop van een pand in Duitsland. Daan legde elke stap in het Nederlands uit, dus bij de notaris waren er geen verrassingen.",
        name: "Pieter de G.",
        detail: "Pand met zes woningen, Düsseldorf",
      },
      {
        quote:
          "Eerlijke antwoorden en een bod dat ik zelf kon narekenen. Eén bezichtiging, geen open huis, en mijn huurders bleven gewoon wonen.",
        name: "Klaus W.",
        detail: "Woning in Hannover",
      },
    ],
  },
  contactSection: {
    title: "Eigenaar van een verhuurde woning?",
    body: "Vertel ons erover. Bel of mail ons met het type woning, de locatie en de verhuursituatie, dan nemen wij contact met u op om het vrijblijvend te bespreken.",
    phone: "Telefoon",
    email: "E-mail",
    hours: "Openingstijden",
  },
  chat: {
    title: "Chat met ons",
    intro: "Vragen over de verkoop van uw verhuurde woning? Stuur ons een bericht.",
    placeholder: "Typ een bericht…",
    send: "Versturen",
    open: "Chat openen",
    close: "Chat sluiten",
    error: "Uw bericht kon niet worden verstuurd. Probeer het opnieuw.",
    underConstruction: "Bedankt voor uw bericht. Onze chatassistent is momenteel in ontwikkeling en binnenkort beschikbaar. Neem in de tussentijd telefonisch of per e-mail contact met ons op — ons team helpt u graag verder.",
  },
  footer: {
    tagline: "Huurbaken koopt verhuurd woningvastgoed rechtstreeks van de eigenaar — met de huurders en hun huurcontracten erin.",
    navigation: "Navigatie",
    whatWeBuy: "Wat Wij Kopen",
    contact: "Contact",
    propertyTypes: ["Verhuurde woningen", "Verhuurde appartementen", "Woongebouwen", "Vastgoedportefeuilles"],
    rights: "Alle rechten voorbehouden.",
    backToTop: "Terug naar boven",
    privacy: "Privacyverklaring",
  },
  comparison: {
    eyebrow: "Direct vs. Vrije Markt",
    titleLine1: "Waarom aan ons verkopen",
    titleLine2: "in plaats van openbaar?",
    intro:
      "Een verhuurde woning verkoopt u anders dan een lege. Zo verhoudt een directe verkoop aan Huurbaken zich tot het openbaar aanbieden van uw woning op de vrije markt.",
    colTopic: "Onderwerp",
    colDirect: "Verkopen aan Huurbaken",
    colMarket: "Openbaar te koop zetten",
    rows: [
      {
        topic: "Uw huurders",
        direct: "Blijven gewoon wonen. Wij kopen met de bestaande huurcontracten en hebben hoogstens één bezoek nodig, in overleg met u.",
        market: "Krijgen te maken met herhaalde bezichtigingen, en veel particuliere kopers zoeken juist een lege woning om zelf te bewonen.",
      },
      {
        topic: "Privacy",
        direct: "Vertrouwelijk beoordeeld. Uw woning verschijnt nooit op een woningportaal.",
        market: "Foto's, adres en vraagprijs zijn zichtbaar voor huurders, buren en iedereen die zoekt.",
      },
      {
        topic: "Met wie u te maken heeft",
        direct: "Eén koper, van het eerste gesprek tot aan de notaris.",
        market: "Makelaars, veel geïnteresseerden, hun banken en hun adviseurs.",
      },
      {
        topic: "Zekerheid",
        direct: "Een helder bod dat u kunt aannemen of afwijzen voordat er iets bindend is.",
        market: "Heronderhandelingen over de prijs en kopers die afhaken als financiering of keuring tegenvalt.",
      },
      {
        topic: "Moeite voor u",
        direct: "U deelt de belangrijkste gegevens één keer; documenten vragen we pas op als ze nodig zijn.",
        market: "Een verkoopbrochure maken, reacties beantwoorden en bezichtigingen rond de huurders plannen.",
      },
    ],
  },
  legal: {
    eyebrow: "Verkopen In Duitsland",
    titleLine1: "De juridische punten die tellen",
    titleLine2: "bij verhuurd vastgoed",
    intro:
      "De verkoop van een verhuurde woning in Duitsland volgt duidelijke regels. Dit zijn de punten waar eigenaren ons het vaakst naar vragen.",
    points: [
      {
        law: "§ 566 BGB",
        title: "Kauf bricht nicht Miete",
        body: "Koop breekt geen huur. De koper neemt elk bestaand huurcontract over op dezelfde voorwaarden, inclusief de borg van de huurder (§ 566a BGB). Uw huurders behouden hun rechten en hun woning.",
      },
      {
        law: "§ 311b BGB",
        title: "Elke verkoop gaat via een notaris",
        body: "Een koopovereenkomst voor vastgoed is alleen geldig als notariële akte. De notaris is onpartijdig, leest de akte aan beide partijen voor en regelt de stappen tot aan de overdracht.",
      },
      {
        law: "§ 577 BGB",
        title: "Het voorkooprecht van de huurder",
        body: "Is een appartement na de start van de huur gesplitst in appartementsrechten, dan mag die huurder het bij de eerste verkoop op dezelfde voorwaarden kopen. Dit controleren wij meteen aan het begin.",
      },
      {
        law: "Grundbuch",
        title: "Eigendom gaat over in het kadaster",
        body: "De eigendom gaat over zodra de koper in het Duitse kadaster (Grundbuch) staat. Een voormerking beschermt de koper in de tussentijd, en de koopsom wordt betaald zodra de notaris bevestigt dat aan alle voorwaarden is voldaan.",
      },
    ],
    disclaimer: "Algemene informatie, geen juridisch advies. Bespreek uw eigen situatie met een notaris of advocaat.",
  },
  faqPage: {
    meta: {
      title: "Veelgestelde vragen — Huurbaken",
      description:
        "Antwoorden voor eigenaren die verhuurd vastgoed in Duitsland verkopen: huurders en huurcontracten, de notaris, kosten, accounts en hoe Huurbaken met uw gegevens omgaat.",
    },
    eyebrow: "Veelgestelde vragen",
    title: "Vragen van vastgoedeigenaren",
    intro:
      "Duidelijke antwoorden over het verkopen van een verhuurde woning aan Huurbaken, de rechten van uw huurders en wat er met uw gegevens gebeurt.",
    groups: [
      {
        title: "Verkopen aan Huurbaken",
        items: [
          {
            question: "Wat voor vastgoed koopt Huurbaken?",
            answer:
              "Verhuurd woningvastgoed in Duitsland: woningen, losse appartementen, complete woongebouwen en portefeuilles — volledig verhuurd, deels verhuurd of met enkele leegstaande eenheden.",
          },
          {
            question: "Zit ik ergens aan vast als ik de gegevens van mijn woning deel?",
            answer:
              "Nee. Gegevens delen en een bod ontvangen is gratis en vrijblijvend. Een verkoop wordt pas bindend als beide partijen de koopakte bij de notaris ondertekenen.",
          },
          {
            question: "Moet de woning eerst gerenoveerd worden?",
            answer:
              "Nee. Wij bekijken woningen in elke staat, ook oudere gebouwen die onderhoud of energiebesparende maatregelen nodig hebben. De staat van de woning verwerken we gewoon in het bod.",
          },
          {
            question: "Wie betaalt de notariskosten en de overdrachtsbelasting?",
            answer:
              "Als koper betaalt Huurbaken de notaris- en kadasterkosten en de overdrachtsbelasting (Grunderwerbsteuer), zoals in Duitsland gebruikelijk is. Er komt geen makelaar aan te pas, dus ook geen makelaarscourtage.",
          },
          {
            question: "Ik woon in Nederland of elders in het buitenland. Kan ik toch aan u verkopen?",
            answer:
              "Ja. Wij werken in het Nederlands en Engels met eigenaren buiten Duitsland. Bij de notaris kan een tolk aanwezig zijn, en in veel gevallen kunt u zich laten vertegenwoordigen met een notariële volmacht.",
          },
        ],
      },
      {
        title: "Huurders & de wet",
        items: [
          {
            question: "Wat gebeurt er met mijn huurders als ik verkoop?",
            answer:
              "Voor hen verandert er niets. Volgens de Duitse wet (§ 566 BGB, Kauf bricht nicht Miete) neemt de koper elk huurcontract over op dezelfde voorwaarden, inclusief de borg. Huurders behouden hun contract, hun huur en hun rechten.",
          },
          {
            question: "Heb ik toestemming van mijn huurders nodig om te verkopen?",
            answer:
              "Nee. U kunt verkopen zonder toestemming van uw huurders. Een eventueel bezoek plannen we vooraf met u, zodat het hen zo min mogelijk stoort, en na de overdracht horen de huurders wie hun nieuwe verhuurder is en waar zij de huur betalen.",
          },
          {
            question: "Mag mijn huurder het appartement als eerste kopen?",
            answer:
              "Soms. Is het appartement na de start van de huur gesplitst in appartementsrechten, dan heeft de huurder bij de eerste verkoop een voorkooprecht (§ 577 BGB). Dit controleren we vroeg, zodat er geen verrassingen zijn.",
          },
        ],
      },
      {
        title: "Uw account & uw gegevens",
        items: [
          {
            question: "Heb ik een account nodig?",
            answer:
              "Voor het bekijken van de site en nagaan of uw woning past, heeft u geen account nodig. Om de gegevens van uw woning in te dienen, maakt u een gratis account aan met uw e-mailadres en een wachtwoord, zodat elke woning aan u gekoppeld is en u de status kunt volgen.",
          },
          {
            question: "Wat gebeurt er met mijn gegevens?",
            answer:
              "Wij gebruiken uw gegevens alleen om uw woning te beoordelen en daarover contact met u op te nemen. Wij verkopen uw gegevens niet en gebruiken geen advertentietrackers. In onze privacyverklaring leest u wat we opslaan, waarom en hoe lang.",
          },
        ],
      },
    ],
    ctaTitle: "Nog een vraag?",
    ctaBody: "Bel of mail ons — we bespreken het graag met u.",
    ctaButton: "Neem contact op",
  },
  auth: {
    backToSite: "Terug naar de website",
    showPassword: "Wachtwoord tonen",
    hidePassword: "Wachtwoord verbergen",
    signingIn: "Bezig met inloggen…",
    creatingAccount: "Account wordt aangemaakt…",
    errors: {
      invalidCredentials: "E-mailadres of wachtwoord is onjuist.",
      registrationFailed: "We konden met deze gegevens geen account aanmaken. Heeft u al een account? Log dan in.",
      generic: "Er ging iets mis. Probeer het opnieuw.",
    },
    login: {
      meta: { title: "Inloggen eigenaar — Huurbaken", description: "Log in op uw Huurbaken-account als eigenaar." },
      title: "Inloggen eigenaar",
      subtitle: "Vul uw gegevens in",
      loginFirst: "Log eerst in.",
      email: "E-mailadres",
      emailPlaceholder: "naam@voorbeeld.nl",
      password: "Wachtwoord",
      passwordPlaceholder: "Voer uw wachtwoord in",
      forgot: "Wachtwoord vergeten?",
      submit: "Inloggen",
      newHere: "Nieuw hier?",
      createAccount: "Maak een account aan",
    },
    register: {
      meta: {
        title: "Account aanmaken — Huurbaken",
        description: "Maak een gratis Huurbaken-account aan om uw woning in te dienen.",
      },
      title: "Maak uw account aan",
      subtitle: "Dien uw woning in en volg de status",
      name: "Volledige naam",
      namePlaceholder: "Uw volledige naam",
      email: "E-mailadres",
      emailPlaceholder: "naam@voorbeeld.nl",
      phone: "Telefoonnummer (optioneel)",
      phonePlaceholder: "+31 of +49 ...",
      password: "Wachtwoord",
      passwordPlaceholder: "Minimaal 8 tekens",
      privacyBefore: "Door een account aan te maken gaat u akkoord met onze",
      privacyLink: "privacyverklaring",
      submit: "Account aanmaken",
      haveAccount: "Heeft u al een account?",
      signIn: "Inloggen",
    },
  },
  accountPage: {
    meta: { title: "Mijn account — Huurbaken", description: "Uw Huurbaken-account als eigenaar." },
    eyebrow: "Mijn account",
    welcome: "Welkom,",
    intro: "U bent ingelogd. De woningen die u indient, verschijnen hier.",
    details: "Accountgegevens",
    name: "Naam",
    email: "E-mail",
    role: "Rol",
    logout: "Uitloggen",
  },
  privacyPage: {
    meta: {
      title: "Privacyverklaring — Huurbaken",
      description:
        "Hoe Huurbaken persoonsgegevens op deze website verzamelt, gebruikt en beschermt, en welke rechten u heeft onder de AVG.",
    },
    eyebrow: "Privacy",
    title: "Privacyverklaring",
    updated: "Laatst bijgewerkt: 6 december 2026",
    intro:
      "Deze verklaring legt uit welke persoonsgegevens Huurbaken verwerkt als u deze website gebruikt, waarom wij dat doen en welke rechten u heeft onder de Algemene Verordening Gegevensbescherming (AVG).",
    sections: [
      {
        title: "1. Wie is verantwoordelijk",
        body: [
          "Huurbaken is de verwerkingsverantwoordelijke voor de persoonsgegevens die via deze website worden verwerkt. Voor privacyvragen bereikt u ons via het e-mailadres onderaan deze verklaring.",
        ],
        list: [],
      },
      {
        title: "2. Wat wij verzamelen",
        body: ["Wij verzamelen alleen wat nodig is voor het beschreven doel:"],
        list: [
          "Bezoek aan de website: technische gegevens die uw browser meestuurt, zoals IP-adres, datum en tijd, de opgevraagde pagina en het type browser, bewaard in serverlogs.",
          "Taalkeuze: een cookie die onthoudt of u Engels of Nederlands heeft gekozen.",
          "Geschiktheidscheck: uw antwoorden worden gebruikt om een uitkomst te tonen en niet aan uw identiteit gekoppeld opgeslagen.",
          "Account: uw naam, e-mailadres, optioneel telefoonnummer en een veilig gehasht wachtwoord — nooit het wachtwoord zelf.",
          "Aangemelde woningen: het type woning, het adres, de verhuursituatie, optionele prijsinformatie, uw bericht en het moment waarop u toestemming gaf.",
          "Contact met ons: de inhoud van uw e-mail of de aantekeningen van uw telefoongesprek.",
        ],
      },
      {
        title: "3. Waarom wij ze gebruiken en op welke grondslag",
        body: [],
        list: [
          "Om uw account aan te maken, uw woning te beoordelen en op uw verzoek een bod voor te bereiden — art. 6 lid 1 sub b AVG (maatregelen voorafgaand aan een overeenkomst).",
          "Om de website veilig te houden, spam en misbruik te voorkomen en fouten op te lossen — art. 6 lid 1 sub f AVG (ons gerechtvaardigd belang bij een veilige, werkende dienst).",
          "Om uw aangemelde woning te verwerken op basis van de toestemming die u in het formulier geeft — art. 6 lid 1 sub a AVG. U kunt uw toestemming altijd intrekken; dat doet niets af aan de verwerking daarvoor.",
          "Om gegevens te bewaren die wij wettelijk moeten bewaren, bijvoorbeeld bij afgeronde aankopen — art. 6 lid 1 sub c AVG.",
        ],
      },
      {
        title: "4. Wie uw gegevens ontvangt",
        body: [
          "Alleen de medewerkers van Huurbaken die uw verzoek behandelen, kunnen uw gegevens inzien. Wij werken met hosting-, database- en e-maildienstverleners die gegevens in onze opdracht verwerken op basis van een verwerkersovereenkomst (art. 28 AVG). Wij verkopen uw gegevens niet en gebruiken geen advertentie- of trackingtools.",
          "Verwerkt een dienstverlener gegevens buiten de Europese Economische Ruimte, dan gebeurt dat alleen met passende waarborgen, zoals de modelcontractbepalingen van de EU.",
        ],
        list: [],
      },
      {
        title: "5. Hoe lang wij ze bewaren",
        body: [],
        list: [
          "Serverlogs: maximaal 14 dagen.",
          "Uw account: tot u ons vraagt het te verwijderen.",
          "Aangemelde woningen die niet tot een aankoop leiden: uiterlijk twee jaar na ons laatste contact verwijderd.",
          "Gegevens van afgeronde aankopen: zo lang als de fiscale en handelsrechtelijke wetgeving voorschrijft, meestal tot tien jaar.",
        ],
      },
      {
        title: "6. Cookies",
        body: [
          "Wij gebruiken alleen strikt noodzakelijke cookies: één die uw taalkeuze maximaal een jaar onthoudt en, zodra u inlogt, een sessiecookie die u ingelogd houdt. Wij gebruiken geen analytische of marketingcookies, dus een cookiebanner is niet nodig.",
        ],
        list: [],
      },
      {
        title: "7. Uw rechten",
        body: ["U heeft het recht om:"],
        list: [
          "de persoonsgegevens in te zien die wij over u hebben (art. 15 AVG);",
          "onjuiste gegevens te laten corrigeren (art. 16 AVG);",
          "uw gegevens te laten verwijderen (art. 17 AVG);",
          "de verwerking te laten beperken (art. 18 AVG);",
          "uw gegevens in een overdraagbaar formaat te ontvangen (art. 20 AVG);",
          "bezwaar te maken tegen verwerking op basis van ons gerechtvaardigd belang (art. 21 AVG);",
          "uw toestemming op elk moment in te trekken;",
          "een klacht in te dienen bij een toezichthouder voor gegevensbescherming, bijvoorbeeld die in uw woonland, zoals de Autoriteit Persoonsgegevens in Nederland.",
        ],
      },
      {
        title: "8. Wijzigingen",
        body: [
          "Wij passen deze verklaring aan als onze website of de wet verandert. De datum bovenaan laat zien wanneer ze voor het laatst is herzien.",
        ],
        list: [],
      },
    ],
    contactTitle: "Vragen over privacy",
    contactBody: "Mail ons en wij antwoorden binnen een maand, zoals de AVG vereist:",
  },
  eligibilityPage: {
    meta: { title: "Beoordeel uw woning | Huurbaken", description: "Ontdek in vier korte vragen of Huurbaken uw verhuurde woning kan kopen. Anoniem en gratis." },
    eyebrow: "Geschiktheidscheck",
    title: "Past uw woning bij ons?",
    intro: "Vier korte vragen, ongeveer 30 seconden. Anoniem: wij bewaren uw antwoorden niet. Dit is een indicatie, geen bod.",
    stepOf: "Stap {current} van {total}",
    questions: { type: "Wat voor woning is het?", location: "Waar ligt de woning?", rental: "Is de woning momenteel verhuurd?", units: "Hoeveel wooneenheden?" },
    types: { HOUSE: "Huis", APARTMENT: "Appartement", BUILDING: "Gebouw", PORTFOLIO: "Portefeuille" },
    postalCode: "Postcode",
    rental: { OCCUPIED: "Volledig verhuurd", PARTIALLY_OCCUPIED: "Deels verhuurd", VACANT: "Leeg", UNKNOWN: "Weet ik niet zeker" },
    units: "Aantal eenheden",
    back: "Terug",
    next: "Volgende",
    seeResult: "Bekijk resultaat",
    results: { SUITABLE: "Mogelijk geschikt", UNSURE: "Niet zeker — laten we praten", UNLIKELY: "Waarschijnlijk niet geschikt" },
    reasons: {
      fits: "Uw woning past bij wat wij kopen. Dien haar in en wij nemen contact met u op over de volgende stappen.",
      portfolioTeam: "Uw woning past bij wat wij kopen. Vanwege de omvang neemt ons portefeuilleteam het persoonlijk op.",
      vacant: "Wij kopen vooral verhuurde woningen, maar een lege woning kan toch passen. Laten we het bespreken.",
      unknownRental: "De verhuursituatie bepaalt veel. Bel ons, dan zoeken we het samen uit.",
      outsideArea: "De woning ligt buiten de gebieden waar wij momenteel kopen.",
    },
    thinkWrong: "Denkt u dat we ons vergissen? Bel ons — wij bekijken elke woning afzonderlijk.",
    startSubmission: "Start uw aanvraag",
    callUs: "Bel ons",
    emailUs: "Mail ons",
    changeAnswers: "Antwoorden wijzigen",
  },
  sellPage: {
    eyebrow: "Verkoop uw woning",
    title: "Het aanvraagformulier komt binnenkort",
    intro: "We leggen de laatste hand aan het online formulier. Uw antwoorden uit de check zijn in deze browser bewaard en worden straks voor u ingevuld. Bel of mail ons tot die tijd.",
  },
};

export default nl;
