// Standalone pages linked from the footer, served at /<slug> by src/pages/InfoPage.jsx.
// Section shape matches the blog articles: { h, p: [..], list?: [..], steps?: [..], tip? }.
// The legal pages are a general starting point, not legal advice: have them checked before launch
// and fill in the company details below (empty fields are left out of the pages).
import { footerContact } from './content.js';

export const company = {
  name: 'Omni IPTV',
  kvk: '', // KvK-nummer
  vat: '', // btw-nummer
  address: 'Stadhouderskade 125, 1074 AV Amsterdam',
  email: footerContact.email,
};

const updated = '2026-12-22';
const companyLines = [
  `Bedrijfsnaam: ${company.name}`,
  `Adres: ${company.address}`,
  `E-mail: ${company.email}`,
  company.kvk && `KvK-nummer: ${company.kvk}`,
  company.vat && `Btw-nummer: ${company.vat}`,
].filter(Boolean);

const region = (city, extra) => ({
  slug: `iptv-${city.toLowerCase().replace(/\s+/g, '-')}`,
  group: "Regio's",
  title: `IPTV ${city}`,
  description: `IPTV kopen in ${city}: live tv, sport, films en series op al uw apparaten. Snelle levering, geen contract en support in het Nederlands.`,
  intro: `Woont u in ${city} en wilt u tv kijken via internet? Met Omni IPTV kijkt u live zenders, sport, films en series op uw Smart TV, telefoon of tablet, zonder kabel en zonder contract.`,
  sections: [
    {
      h: `Waarom IPTV in ${city}?`,
      p: [extra],
      list: [
        '17.000+ live zenders, waaronder alle Nederlandse en Belgische zenders.',
        'Films en series on demand en zenders terugkijken.',
        'Werkt op Smart TV, Fire TV Stick, Android box, iPhone, iPad en computer.',
      ],
    },
    {
      h: 'Internet en snelheid',
      p: [`De meeste aansluitingen in ${city} zijn snel genoeg voor IPTV. Voor HD raden we minimaal 10 Mbps aan, voor 4K minimaal 25 Mbps. Gebruik bij voorkeur een netwerkkabel voor het meest stabiele beeld.`],
    },
    {
      h: 'Zo begint u',
      steps: [
        'Kies een abonnement en reken veilig af.',
        'U ontvangt uw inloggegevens meestal binnen een uur per e-mail.',
        'Installeer een IPTV app en log in. Klaar.',
      ],
    },
  ],
});

export const pages = [
  {
    slug: 'proefabonnement',
    group: "Pagina's",
    title: 'IPTV proefabonnement',
    description: 'Test Omni IPTV eerst op uw eigen apparaat voordat u een abonnement kiest. Vraag een proefperiode aan via WhatsApp.',
    intro: 'Twijfelt u nog? Test Omni IPTV eerst op uw eigen tv of telefoon. Zo ziet u zelf hoe snel de zenders starten en hoe goed het beeld is, voordat u een abonnement kiest.',
    sections: [
      {
        h: 'Zo vraagt u een proefperiode aan',
        steps: [
          'Stuur ons een bericht via WhatsApp of e-mail en vermeld uw apparaat.',
          'U ontvangt korte tijd later uw tijdelijke inloggegevens.',
          'Installeer een IPTV app en test de zenders, films en series.',
          'Tevreden? Kies een abonnement. U hoeft niets op te zeggen als u stopt.',
        ],
      },
      {
        h: 'Wat kunt u testen?',
        list: [
          'Live zenders uit Nederland, België en de rest van de wereld.',
          'Beeldkwaliteit en snelheid op uw eigen internetverbinding.',
          'De programmagids en het aanbod aan films en series.',
        ],
        tip: 'Test het liefst op het moment dat u normaal kijkt, bijvoorbeeld tijdens een wedstrijd op zaterdagavond.',
      },
    ],
    cta: { label: 'Bekijk abonnementen', href: '/#pricing' },
  },
  region('Amsterdam', 'In een drukke stad als Amsterdam wilt u kijken wanneer het u uitkomt, ook onderweg of op een tweede scherm. Met IPTV heeft u geen kabelaansluiting of schotel nodig: alleen internet.'),
  region('Rotterdam', 'Of u nu Feyenoord live wilt volgen of een nieuwe serie wilt bingen: in Rotterdam kijkt u met IPTV alles op één plek, zonder vast contract bij een kabelaanbieder.'),
  region('Den Haag', 'In Den Haag kijkt u met IPTV het nieuws, sport en uw favoriete series op elk apparaat in huis, ook in een appartement zonder kabelaansluiting.'),
  {
    slug: 'over-ons',
    group: 'Beleid',
    title: 'Over Omni IPTV',
    description: 'Wie is Omni IPTV? Lees over onze dienst, onze werkwijze en hoe we u helpen bij het kiezen en installeren van IPTV.',
    intro: 'Omni IPTV levert IPTV abonnementen aan klanten in Nederland en België. Ons doel is simpel: tv kijken via internet moet makkelijk, stabiel en eerlijk geprijsd zijn.',
    sections: [
      {
        h: 'Waar we voor staan',
        list: [
          'Duidelijke prijzen: eenmalig betalen, geen contract en geen automatische verlenging.',
          'Snelle levering: meestal binnen een uur uw inloggegevens per e-mail.',
          'Persoonlijke hulp via WhatsApp en e-mail, ook bij de installatie.',
        ],
      },
      {
        h: 'Officiële website',
        p: ['De enige officiële website van Omni IPTV is omniptv-tv.com. Twijfelt u over een website of een bericht dat ons merk gebruikt? Neem dan contact met ons op voordat u betaalt.'],
      },
    ],
  },
  {
    slug: 'hoe-wij-testen',
    group: 'Beleid',
    title: 'Hoe wij testen',
    description: 'Hoe testen wij IPTV apps, apparaten en onze eigen dienst? Lees onze werkwijze achter de gidsen en vergelijkingen op deze website.',
    intro: 'Onze gidsen en vergelijkingen zijn gebaseerd op eigen tests. Hieronder leest u hoe we dat doen, zodat u weet waar onze adviezen op gebaseerd zijn.',
    sections: [
      {
        h: 'Apparaten en apps',
        p: ['We installeren elke app zelf op de apparaten die we beschrijven, zoals Fire TV Stick, Android TV, Samsung en LG Smart TV’s en iPhone. We volgen de stappen precies zoals in de gids en passen de gids aan als een app verandert.'],
      },
      {
        h: 'Waar we op letten',
        list: [
          'Hoe snel een zender start en of het beeld stabiel blijft.',
          'Hoe overzichtelijk de programmagids en de zenderlijst zijn.',
          'Wat een app kost en welke functies alleen in de betaalde versie zitten.',
        ],
      },
      {
        h: 'Updates',
        p: ['Apps en apparaten veranderen regelmatig. We controleren onze gidsen periodiek en vermelden de datum van de laatste update bij elk artikel.'],
      },
    ],
  },
  {
    slug: 'contact',
    group: 'Beleid',
    title: 'Contact',
    description: 'Neem contact op met Omni IPTV via WhatsApp of e-mail. We helpen u met bestellen, installeren en technische vragen.',
    intro: 'Heeft u een vraag over een abonnement, de installatie of een storing? Neem contact met ons op. We reageren meestal binnen enkele minuten.',
    sections: [
      {
        h: 'Contactgegevens',
        list: companyLines,
      },
      {
        h: 'Snel geholpen',
        list: [
          'WhatsApp: 24/7 bereikbaar, gebruik de chatknop rechtsonder op de website.',
          `E-mail: ${company.email}`,
          'Vermeld bij een technische vraag uw apparaat en de app die u gebruikt.',
        ],
      },
    ],
  },
  {
    slug: 'algemene-voorwaarden',
    group: 'Beleid',
    legal: true,
    title: 'Algemene voorwaarden',
    description: 'De algemene voorwaarden van Omni IPTV voor het bestellen en gebruiken van een IPTV abonnement.',
    intro: `Deze algemene voorwaarden gelden voor elke bestelling bij ${company.name}. Door een bestelling te plaatsen gaat u akkoord met deze voorwaarden.`,
    sections: [
      { h: '1. Gegevens van de aanbieder', list: companyLines },
      { h: '2. Het aanbod', p: ['Wij leveren toegang tot een IPTV dienst voor de looptijd die u bij uw bestelling kiest. De inhoud en het aantal zenders kunnen in de loop van de tijd veranderen.'] },
      { h: '3. Bestellen en betalen', p: ['Een bestelling is definitief nadat de betaling is ontvangen. De prijzen op de website zijn in euro’s en inclusief btw. Een abonnement wordt eenmalig betaald en wordt niet automatisch verlengd.'] },
      { h: '4. Levering', p: ['Na ontvangst van de betaling ontvangt u uw inloggegevens per e-mail, meestal binnen een uur. Bij drukte kan dit langer duren.'] },
      { h: '5. Gebruik', list: [
        'Het abonnement is voor persoonlijk gebruik en mag niet worden doorverkocht.',
        'U mag het abonnement op het aantal schermen tegelijk gebruiken dat bij uw abonnement hoort.',
        'Bij misbruik kunnen wij de toegang beëindigen.',
      ] },
      { h: '6. Herroepingsrecht', p: ['Omdat het om een digitale dienst gaat die direct na betaling wordt geleverd, vervalt het herroepingsrecht zodra de levering is gestart en u daar bij de bestelling uitdrukkelijk mee heeft ingestemd. Lees ons restitutiebeleid voor de mogelijkheden bij problemen.'] },
      { h: '7. Aansprakelijkheid', p: ['Wij doen ons best om een stabiele dienst te leveren, maar kunnen niet garanderen dat de dienst altijd zonder onderbreking beschikbaar is. Wij zijn niet aansprakelijk voor storingen die buiten onze invloed liggen, zoals problemen met uw internetverbinding of apparaat.'] },
      { h: '8. Klachten', p: [`Klachten kunt u melden via ${company.email}. Wij reageren binnen 14 dagen. Lees ook onze geschillenregeling.`] },
      { h: '9. Toepasselijk recht', p: ['Op deze voorwaarden is Nederlands recht van toepassing.'] },
    ],
  },
  {
    slug: 'privacybeleid',
    group: 'Beleid',
    legal: true,
    title: 'Privacybeleid',
    description: 'Hoe Omni IPTV omgaat met uw persoonsgegevens volgens de AVG.',
    intro: `${company.name} respecteert uw privacy. In dit privacybeleid leest u welke gegevens wij verzamelen, waarom en hoe lang we ze bewaren.`,
    sections: [
      { h: 'Welke gegevens verzamelen wij?', list: [
        'Naam en e-mailadres, om uw bestelling te leveren en contact met u te houden.',
        'Gegevens over uw apparaat, als u die doorgeeft voor hulp bij de installatie.',
        'Betaalgegevens worden verwerkt door onze betaalprovider; wij slaan geen bank- of kaartgegevens op.',
        'Berichten die u ons via WhatsApp of e-mail stuurt.',
      ] },
      { h: 'Waarom gebruiken wij uw gegevens?', list: [
        'Om uw bestelling uit te voeren en uw inloggegevens te sturen.',
        'Om u te helpen bij vragen en storingen.',
        'Om te voldoen aan wettelijke verplichtingen, zoals de bewaarplicht voor de administratie.',
      ] },
      { h: 'Bewaartermijn', p: ['Wij bewaren uw gegevens niet langer dan nodig is. Administratieve gegevens bewaren we zeven jaar, zoals de wet voorschrijft.'] },
      { h: 'Delen met anderen', p: ['Wij verkopen uw gegevens nooit. We delen ze alleen met partijen die nodig zijn om de dienst te leveren, zoals onze betaalprovider en e-maildienst.'] },
      { h: 'Uw rechten', p: [`U heeft het recht om uw gegevens in te zien, te laten corrigeren of te laten verwijderen. Stuur hiervoor een e-mail naar ${company.email}. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.`] },
    ],
  },
  {
    slug: 'restitutiebeleid',
    group: 'Beleid',
    legal: true,
    title: 'Restitutie- en retourbeleid',
    description: 'Wanneer krijgt u uw geld terug bij Omni IPTV? Lees ons restitutiebeleid.',
    intro: 'Wij willen dat u tevreden bent. Werkt de dienst niet zoals beloofd, dan zoeken we samen naar een oplossing.',
    sections: [
      { h: 'Eerst een oplossing', p: ['De meeste problemen zijn snel opgelost met de juiste app of instellingen. Neem daarom eerst contact met ons op, dan helpen we u persoonlijk verder.'] },
      { h: 'Wanneer krijgt u geld terug?', list: [
        'Als u uw inloggegevens niet binnen 24 uur na betaling heeft ontvangen.',
        'Als de dienst door een fout aan onze kant niet werkt en wij het niet binnen redelijke tijd kunnen oplossen.',
      ] },
      { h: 'Wanneer niet?', list: [
        'Als het probleem ligt aan uw internetverbinding of apparaat.',
        'Als u het abonnement al langere tijd zonder problemen heeft gebruikt.',
      ] },
      { h: 'Aanvragen', p: [`Stuur een e-mail naar ${company.email} met uw bestelgegevens en een korte omschrijving. We reageren binnen 3 werkdagen. Een terugbetaling gebeurt via dezelfde betaalmethode.`] },
    ],
  },
  {
    slug: 'geschillenregeling',
    group: 'Beleid',
    legal: true,
    title: 'Geschillenregeling',
    description: 'Wat kunt u doen als u een klacht heeft over Omni IPTV en we samen niet tot een oplossing komen?',
    intro: 'Heeft u een klacht? Dan lossen we die het liefst samen met u op. Hieronder leest u hoe dat werkt.',
    sections: [
      { h: 'Klacht indienen', steps: [
        `Stuur uw klacht naar ${company.email} met uw bestelgegevens.`,
        'U ontvangt binnen 3 werkdagen een bevestiging.',
        'Binnen 14 dagen ontvangt u een inhoudelijke reactie.',
      ] },
      { h: 'Komen we er samen niet uit?', p: ['Dan kunt u uw klacht voorleggen via het Europese ODR-platform voor online geschillen (ec.europa.eu/consumers/odr) of aan de bevoegde rechter in Nederland.'] },
    ],
  },
  {
    slug: 'cookiebeleid',
    group: 'Beleid',
    legal: true,
    title: 'Cookiebeleid',
    description: 'Welke cookies en vergelijkbare technieken gebruikt de website van Omni IPTV?',
    intro: 'Op deze pagina leest u welke cookies en vergelijkbare technieken deze website gebruikt en waarvoor.',
    sections: [
      { h: 'Wat zijn cookies?', p: ['Cookies zijn kleine bestanden die een website op uw apparaat opslaat. Ze zorgen er bijvoorbeeld voor dat de website onthoudt wat u heeft gekozen.'] },
      { h: 'Welke cookies gebruiken wij?', list: [
        'Functionele opslag: om bijvoorbeeld te onthouden dat u een melding heeft gesloten. Hiervoor is geen toestemming nodig.',
        'Analytische of marketingcookies plaatsen wij alleen met uw toestemming.',
      ] },
      { h: 'Cookies verwijderen', p: ['U kunt cookies en opgeslagen gegevens op elk moment verwijderen via de instellingen van uw browser.'] },
    ],
  },
  {
    slug: 'dmca',
    group: 'Beleid',
    legal: true,
    title: 'DMCA en auteursrecht',
    description: 'Meld een mogelijke inbreuk op auteursrecht op de website van Omni IPTV.',
    intro: 'Wij respecteren het auteursrecht. Denkt u dat materiaal op deze website inbreuk maakt op uw rechten? Laat het ons weten.',
    sections: [
      { h: 'Een melding doen', p: [`Stuur een e-mail naar ${company.email} met:`], list: [
        'Uw naam en contactgegevens.',
        'Een omschrijving van het werk waarop u rechten heeft.',
        'De pagina of afbeelding op onze website waar het om gaat.',
        'Een verklaring dat u de rechthebbende bent of namens de rechthebbende handelt.',
      ] },
      { h: 'Wat doen wij?', p: ['Wij beoordelen elke melding zorgvuldig en verwijderen materiaal snel als de melding terecht is.'] },
    ],
  },
  {
    slug: 'over-de-auteur',
    group: 'Beleid',
    title: 'Over de redactie',
    description: 'Wie schrijft de gidsen en artikelen op de website van Omni IPTV?',
    intro: 'De gidsen en artikelen op deze website worden geschreven door het team van Omni IPTV: mensen die dagelijks klanten helpen met het installeren en gebruiken van IPTV.',
    sections: [
      { h: 'Wat we schrijven', list: [
        'Stap-voor-stap installatiegidsen voor apps en apparaten.',
        'Oplossingen voor veelvoorkomende problemen, zoals buffering en storingen.',
        'Uitleg over IPTV, apparaten en internetsnelheid.',
      ] },
      { h: 'Onze werkwijze', p: ['Elke gids is gebaseerd op eigen tests. Lees meer op de pagina Hoe wij testen.'] },
    ],
  },
].map((p) => ({ updated, ...p }));

export const getPage = (slug) => pages.find((p) => p.slug === slug);
