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
      contact: "Contact",
    },
    login: "Inloggen",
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
    discuss: "Bespreek uw woning",
    checkSuitability: "Bekijk of het past",
  },
  banner: {
    eyebrow: "Voor vastgoedeigenaren",
    titleLine1: "WIJ KOPEN VERHUURD",
    titleLine2: "WONINGVASTGOED",
    body: "Wilt u een woning, appartement of gebouw verkopen waarin huurders wonen? Huurbaken koopt rechtstreeks van eigenaren — de huurovereenkomsten blijven gewoon doorlopen, er zit geen makelaar tussen en u heeft van het eerste contact tot aan de notaris één koper als aanspreekpunt.",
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
    imageAlt: "Woningvastgoed",
    points: [
      "Verkopen met de huurders erin — bestaande huurcontracten lopen ongewijzigd door",
      "Eén directe koper: geen makelaar, geen bezichtigingen voor uw huurders",
      "Een helder, vrijblijvend bod voordat er iets wordt afgesproken",
      "Uw gegevens en die van uw huurders worden discreet behandeld",
    ],
  },
  contactSection: {
    title: "Eigenaar van een verhuurde woning?",
    body: "Vertel ons erover. Bel of mail ons met het type woning, de locatie en de verhuursituatie, dan nemen wij contact met u op om het vrijblijvend te bespreken.",
    emailSubject: "Aanvraag woning",
    phone: "Telefoon",
    email: "E-mail",
    hours: "Openingstijden",
  },
  footer: {
    tagline: "Huurbaken koopt verhuurd woningvastgoed rechtstreeks van de eigenaar — met de huurders en hun huurcontracten erin.",
    navigation: "Navigatie",
    whatWeBuy: "Wat Wij Kopen",
    contact: "Contact",
    propertyTypes: ["Verhuurde woningen", "Verhuurde appartementen", "Woongebouwen", "Vastgoedportefeuilles"],
    rights: "Alle rechten voorbehouden.",
    backToTop: "Terug naar boven",
  },
};

export default nl;
