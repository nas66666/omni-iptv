export const brand = { name: 'Omni IPTV', tagline: 'Elk scherm. Eén abonnement.' };

// WhatsApp number that receives orders: digits only, with country code, no + or spaces (e.g. '447477220000').
// REQUIRED: while empty, WhatsApp asks the customer to pick a contact and the order never reaches you.
export const whatsappNumber = '212766024332';
const waNumber = whatsappNumber.replace(/\D/g, '');
if (!waNumber && import.meta.env?.DEV) console.warn('whatsappNumber is leeg in src/data/content.js: bestellingen komen niet bij u aan.');

export const whatsappUrl = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

// Opens WhatsApp in a way that works on phones (app) and desktop (new tab), without popup blockers swallowing it.
export function openWhatsApp(url) {
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (mobile) {
    window.location.href = url;
    return;
  }
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
}

// Short order reference so you can match the WhatsApp message to the payment.
export const newOrderId = () => `OMNI-${Date.now().toString(36).toUpperCase().slice(-6)}`;

export function whatsappOrderUrl({ orderId, plan, price, name, email, device, note }) {
  const clean = (v) => (v ?? '').toString().trim();
  const lines = [
    'Hallo Omni IPTV, ik wil graag bestellen:',
    '',
    orderId && `Bestelnummer: ${orderId}`,
    `Pakket: ${plan.tier} - ${plan.duration}${plan.bonus ? ` (${plan.bonus})` : ''}`,
    `Prijs: €${price}`,
    clean(name) && `Naam: ${clean(name)}`,
    clean(email) && `E-mail: ${clean(email)}`,
    clean(device) && `Apparaat: ${clean(device)}`,
    clean(note) && `Opmerking: ${clean(note)}`,
  ].filter((l) => typeof l === 'string');
  return whatsappUrl(lines.join('\n'));
}

export const navLinks = [
  { label: 'IPTV Kopen', href: '/#pricing' },
  { label: 'Vergelijken', href: '/#compare' },
  { label: 'Premium', href: '/#pricing' },
  { label: '4K IPTV', href: '/#ultra' },
  { label: 'Blog', href: '/blog' },
  { label: 'Over Ons', href: '/over-ons' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/#faq' },
];

// Poster carousel: each entry is an image slot from src/data/assets.js (vod-1 ... vod-4).
export const posters = [
  { asset: 'vod-1' },
  { asset: 'vod-2' },
  { asset: 'vod-3' },
  { asset: 'vod-4' },
  { asset: 'vod-5' },
  { asset: 'movie-1' },
  { asset: 'movie-2' },
  { asset: 'movie-3' },
  { asset: 'movie-4' },
  { asset: 'movie-5' },
  { asset: 'movie-6' },
  { asset: 'movie-7' },
  { asset: 'movie-8' },
];

export const features = [
  { asset: 'feature-1', title: 'Snelste IPTV aanbieders service', text: 'Ons wereldwijde servernetwerk stuurt elke stream via de kortste route, met extra capaciteit voor Nederland en België. Zo start elk kanaal snel en blijft het beeld stabiel.' },
  { asset: 'feature-2', title: 'Hoge streamingkwaliteit', text: 'Van SD tot 4K/UHD: u kiest zelf de beeldkwaliteit die het beste werkt met uw internetverbinding en uw scherm.' },
  { asset: 'feature-3', title: 'Live ondersteuning', text: 'Een vraag of probleem? Ons supportteam is dagelijks bereikbaar via chat en e-mail en helpt u persoonlijk verder.' },
];

export const trust = [
  { icon: 'Ban', title: 'Geen contract', text: 'U betaalt één keer voor de gekozen periode. Geen abonnementsvoorwaarden, geen opzegtermijn en geen kleine lettertjes.' },
  { icon: 'ReceiptText', title: 'Geen verborgen kosten', text: 'Premium al vanaf €25 per kwartaal. De prijs die u ziet is de prijs die u betaalt, zonder installatie- of activatiekosten.' },
  { icon: 'CalendarX', title: 'Geen automatische verlenging', text: 'Na afloop van uw periode stopt het abonnement vanzelf. Verlengen doet u alleen als u dat zelf wilt.' },
];

export const comparison = {
  columns: ['Omni IPTV', 'Aanbieder B', 'Aanbieder C'],
  rows: [
    { feature: 'Primaire sterkte', values: [{ text: 'Infrastructuur & stabiliteit' }, 'Grote zenderlijst', 'Budgetgericht'] },
    { feature: 'Zenderkwaliteit', values: [{ badge: '4K & UHD', text: 'Geoptimaliseerd' }, 'Voornamelijk HD/FHD', 'Standaard HD (gecomprimeerd)'] },
    { feature: 'Servertechnologie', values: [{ gold: 'Geavanceerd CDN', text: '(geen buffering)' }, 'Standaard hosting', 'Proxy-gebaseerd'] },
    { feature: 'VOD-bibliotheek', values: [{ text: 'Gecureerde', gold: '4K/UHD', after: 'bibliotheek' }, 'Groot, tragere updates', 'Wisselende kwaliteit'] },
    { feature: 'Klantenservice', values: [{ check: true, text: '24/7 menselijke chat met voorrang' }, 'Alleen e-mail', 'Ticketsysteem (traag)'] },
    { feature: 'Anti-freeze technologie', values: [{ gold: 'Versie 12', text: '(nieuwste generatie)' }, 'Standaard anti-freeze', 'Basis'] },
  ],
};

export const stats = [
  { icon: 'Laugh', value: '2367+', label: 'Tevreden klanten' },
  { icon: 'Monitor', value: '17000+', label: 'Kanalen' },
  { icon: 'Film', value: '90000+', label: 'Films & series' },
];

export const orderSteps = [
  { icon: 'ShoppingCart', title: 'Plaats je bestelling', text: 'Kies het abonnement dat bij u past, vul de gegevens van uw apparaat in en voeg eventueel een opmerking toe. Selecteer een betaalmethode en rond de bestelling af.' },
  { icon: 'MonitorUp', title: 'Ontvang uw account', text: 'Binnen 15 tot 30 minuten staan uw inloggegevens in uw mailbox. Niets ontvangen? Kijk ook in uw spamfolder of stuur ons een bericht, dan helpen we u direct.' },
  { icon: 'Smile', title: 'Geniet van uw IPTV-service!', text: 'Installeer de app op uw favoriete apparaat, log in en kijk direct naar al uw zenders, films en series.' },
];

export const guides = [
  { slug: 'player-account-aanmaken', title: 'Player-account aanmaken: companion app & apparaten koppelen', art: 'UserRound', label: 'Account aanmaken' },
  { slug: 'iptv-op-iphone', title: 'IPTV op iPhone: wat werkt wel en wat niet?', art: 'Smartphone', label: 'IPTV op iPhone' },
  { slug: 'iptv-sony-smart-tv', title: 'IPTV op Sony Smart TV instellen: complete gids', art: 'Tv', label: 'IPTV op Sony Smart TV' },
  { slug: 'iptv-philips-smart-tv', title: 'IPTV op Philips Smart TV instellen in 2027', art: 'Tv', label: 'IPTV op Philips Smart TV' },
  { slug: 'iptv-chromecast-google-tv', title: 'IPTV op Chromecast met Google TV installeren', art: 'Cast', label: 'IPTV op Chromecast' },
  { slug: 'iptv-fire-tv-stick', title: 'IPTV op Fire TV Stick installeren en instellen', art: 'Cast', label: 'IPTV op Fire TV Stick' },
  { slug: 'buffering-oplossen', title: 'IPTV vastgelopen? Buffering oplossen in 7 stappen', art: 'Wifi', label: 'Buffering oplossen' },
];

// Long-form blog teasers (2-column grid). `more` is the link text, `href` the future article URL.
export const blogs = [
  {
    slug: 'wat-is-iptv',
    q: 'Wat is IPTV en hoe werkt het?',
    body: [
      'IPTV staat voor Internet Protocol Television: u kijkt televisie via uw internetverbinding in plaats van via een kabel of schotel. Zenders, films en series worden als datastroom naar uw apparaat gestuurd, zodat u overal kunt kijken waar u internet heeft. Er zijn drie vormen: live tv, video on demand (VOD) en time-shifted tv, waarmee u programma’s later terugkijkt.',
      'Het grote voordeel is flexibiliteit: één IPTV abonnement werkt op uw tv, telefoon, tablet en laptop. Wel is een stabiele internetverbinding belangrijk om haperingen te voorkomen. Wilt u precies weten hoe de techniek achter IPTV in elkaar zit?',
    ],
    more: 'Lees onze uitleg over wat IPTV is',
  },
  {
    slug: 'iptv-pakket',
    q: 'Wat zit er in een IPTV pakket?',
    body: [
      'Een IPTV pakket is alles wat u krijgt wanneer u een IPTV-dienst afneemt: toegang tot duizenden live zenders, een elektronische programmagids (EPG) en een bibliotheek met films en series. Veel pakketten bieden ook extra functies, zoals zenders terugkijken of een programma pauzeren.',
      'Pakketten verschillen sterk van elkaar. Het ene richt zich op internationale zenders, het andere op sport of 4K-kwaliteit. Let daarom op het aantal zenders, de beeldkwaliteit, het aantal schermen en de klantenservice.',
    ],
    more: 'Bekijk ons overzicht van het IPTV pakket',
  },
  {
    slug: 'tv-kijken-zonder-abonnement',
    q: 'Hoe kan ik digitaal tv kijken zonder abonnement?',
    body: [
      'Wilt u tv kijken zonder vast contract? Dat kan. De publieke omroepen bieden veel programma’s gratis online aan, en er zijn legale gratis apps met reclame-ondersteunde zenders. Ook bij ons IPTV abonnement kiest u een vaste periode zonder automatische verlenging.',
      'Gratis opties hebben wel beperkingen: minder zenders, weinig live sport en wisselende beeldkwaliteit. In onze gids zetten we de legale mogelijkheden op een rij, met de voor- en nadelen van elk.',
    ],
    more: 'Lees de gids over digitaal tv kijken zonder abonnement',
  },
  {
    slug: 'beste-iptv-player-android',
    q: 'Wat is de beste IPTV player voor Android?',
    body: [
      'Op een Android TV, Android box of smartphone bepaalt de player-app voor een groot deel hoe prettig u kijkt. Niet elke app is even stabiel en de functies verschillen: denk aan EPG-ondersteuning, favorietenlijsten, ondertiteling en opnemen.',
      'In onze vergelijking testen we de populairste Android-players op gebruiksgemak, snelheid en compatibiliteit. Daarnaast leest u stap voor stap hoe u de app installeert en uw IPTV abonnement toevoegt.',
    ],
    more: 'Bekijk de beste IPTV players voor Android',
  },
  {
    slug: 'iptv-vlc-player',
    q: 'Hoe gebruik ik IPTV met de VLC Player?',
    body: [
      'VLC is een gratis mediaspeler die al jaren populair is, en hij werkt ook prima voor IPTV. Omdat VLC M3U-afspeellijsten ondersteunt, voegt u uw zenderlijst in een paar klikken toe en kunt u direct beginnen met kijken.',
      'Een groot pluspunt is dat VLC op bijna elk platform draait: Windows, macOS, Linux, Android en iOS. In onze handleiding leest u welke instellingen zorgen voor soepel beeld en hoe u buffering voorkomt.',
    ],
    more: 'Lees de handleiding IPTV met VLC Player',
  },
  {
    slug: 'beste-iptv-app-apple-tv',
    q: 'Wat is de beste IPTV app voor Apple TV?',
    body: [
      'Niet elke IPTV app is beschikbaar in de App Store van Apple TV, en de apps die er zijn verschillen flink in kwaliteit. Wij hebben de bekendste apps getest op stabiliteit, gebruiksgemak, EPG-weergave en ondersteuning voor meerdere schermen.',
      'In het artikel leest u ook hoe u IPTV op Apple TV instelt zonder ingewikkelde stappen. Zo verandert u uw Apple TV in een complete IPTV-box.',
    ],
    more: 'Bekijk de beste IPTV apps voor Apple TV',
  },
  {
    slug: 'beste-iptv-box-2027',
    q: 'Wat is de beste IPTV box van 2027?',
    body: [
      'Een goede IPTV box maakt een groot verschil voor beeldkwaliteit en snelheid. We vergelijken de nieuwste modellen van dit jaar op processor, werkgeheugen, opslag, wifi-ondersteuning en of ze 4K en HDR aankunnen.',
      'Of u nu een eenvoudige box zoekt om gewoon tv te kijken of een krachtig model voor 4K-streams en meerdere apps: onze review laat zien welke box het beste past bij uw wensen en budget.',
    ],
    more: 'Lees de review van de beste IPTV box van 2027',
  },
  {
    slug: 'iptv-kastje',
    q: 'Wat is een IPTV kastje en hoe werkt het?',
    body: [
      'Een IPTV kastje is een klein apparaat dat u via HDMI op uw televisie aansluit. Het kastje maakt verbinding met internet en speelt uw IPTV zenders af, ook op een tv die zelf geen apps ondersteunt.',
      'Vergeleken met een smart-tv app is een kastje vaak sneller en stabieler, zeker met een bekabelde verbinding. We bespreken de verschillende soorten, van instapmodellen tot uitgebreide varianten, en welke de beste prijs-kwaliteitverhouding bieden.',
    ],
    more: 'Alles over het IPTV kastje',
  },
  {
    slug: 'iptv-storing',
    q: 'Wat moet ik doen bij een IPTV storing?',
    body: [
      'Een storing midden in een wedstrijd of film is vervelend. Meestal ligt de oorzaak bij de internetverbinding, een overbelaste server of verkeerde instellingen in de app of box.',
      'In ons artikel leest u hoe u stap voor stap de oorzaak vindt: van een snelheidstest en het herstarten van uw router tot het wissen van de app-cache. Vaak bent u binnen een paar minuten weer online, zonder te hoeven wachten op de klantenservice.',
    ],
    more: 'Lees wat u kunt doen bij een IPTV storing',
  },
  {
    slug: 'iptv-smarters-pro-werkt-niet',
    q: 'Waarom werkt IPTV Smarters Pro soms niet meer?',
    body: [
      'IPTV Smarters Pro is een van de meest gebruikte IPTV apps, maar soms werkt de app niet zoals verwacht. Veelvoorkomende oorzaken zijn onjuiste inloggegevens, een verlopen abonnement, een verouderde versie van de app of een tijdelijk serverprobleem.',
      'In onze gids doorloopt u de belangrijkste controles: gegevens opnieuw invoeren, de cache wissen, de app bijwerken of opnieuw installeren. Werkt het dan nog niet? Dan noemen we alternatieve apps die u tijdelijk kunt gebruiken.',
    ],
    more: 'Oplossingen als IPTV Smarters Pro niet werkt',
  },
  {
    slug: 'iptv-dreambox',
    q: 'Hoe werkt een IPTV abonnement met een Dreambox?',
    body: [
      'Een Dreambox is een Linux-ontvanger die bekendstaat om zijn stabiliteit en uitgebreide instellingen. Met de juiste plug-in gebruikt u uw IPTV abonnement op de Dreambox en bekijkt u al uw zenders in de vertrouwde interface.',
      'Het instellen is wat technischer dan bij een gewone app, maar het resultaat is een krachtige en betrouwbare kijkervaring. Onze handleiding legt uit welke plug-ins u nodig heeft en hoe u alles stap voor stap configureert.',
    ],
    more: 'Lees de handleiding IPTV op Dreambox',
  },
  {
    slug: 'gratis-iptv',
    q: 'Wat zijn de mogelijkheden om gratis IPTV te gebruiken?',
    body: [
      'Er zijn legale manieren om gratis IPTV te kijken, bijvoorbeeld via de online platforms van publieke omroepen en gratis apps met reclame-ondersteunde zenders. We zetten de beste legale opties op een rij en laten zien welke apps u ervoor kunt gebruiken.',
      'Let op bij onbekende gratis streams: die zijn vaak onstabiel, vol pop-ups of zelfs onveilig voor uw apparaat. In ons artikel leest u hoe u betrouwbare bronnen herkent en uzelf beschermt.',
    ],
    more: 'Bekijk de legale opties om gratis IPTV te kijken',
  },
];

export const faqAccordion = [
  { q: 'Hoe snel ontvang ik mijn IPTV abonnement?', a: 'Meestal binnen 15 tot 30 minuten na betaling. Diamond 4K-bestellingen worden met voorrang verwerkt. U ontvangt uw inloggegevens per e-mail.' },
  { q: 'Welke betaalmethoden accepteren jullie?', a: 'iDEAL, Bancontact, Klarna, creditcard (Visa en Mastercard), Google Pay en Apple Pay. Alle betalingen lopen via een beveiligde betaalprovider.' },
  { q: 'Kan ik IPTV eerst testen?', a: 'Ja. Neem contact op met onze klantenservice voor een korte testperiode, zodat u de beeldkwaliteit op uw eigen apparaten kunt controleren.' },
  { q: 'Welke internetsnelheid heb ik nodig?', a: 'Voor HD raden we minimaal 10 Mbps aan, voor 4K minimaal 25 Mbps. Een bekabelde verbinding of 5 GHz wifi geeft het meest stabiele beeld.' },
  { q: 'Wat is het verschil tussen Premium en Diamond 4K?', a: 'Premium biedt HD/Full HD-kwaliteit. Diamond 4K voegt UHD/4K-streams, een grotere VOD-bibliotheek en voorrang op onze snelste servers en klantenservice toe.' },
  { q: 'Op welke apparaten werkt IPTV?', a: 'Op Smart TV’s (Samsung, LG, Sony, Philips), Android-boxen, Amazon Fire TV Stick, Apple TV, iPhone en iPad, Android-telefoons, MAG box, KODI en computers.' },
  { q: 'Werkt IPTV ook in België?', a: 'Ja, onze servers zijn geoptimaliseerd voor zowel Nederland als België. Ook elders in de EU kunt u gewoon kijken.' },
  { q: 'Heb ik een VPN nodig?', a: 'Nee, een VPN is niet nodig. Gebruikt u er toch een, kies dan een server dicht bij uw locatie voor de beste snelheid.' },
  { q: 'Wordt mijn abonnement automatisch verlengd?', a: 'Nee. Uw abonnement stopt automatisch na de gekozen periode. Verlengen doet u alleen als u dat zelf wilt.' },
  { q: 'Wat als een zender niet werkt?', a: 'Onze monitoring schakelt automatisch over op een back-upbron. Blijft het probleem bestaan? Meld het via de chat, dan lossen we het meestal binnen enkele uren op.' },
  { q: 'Kan ik later upgraden naar Diamond 4K?', a: 'Ja, u kunt op elk moment upgraden. U betaalt alleen het verschil voor de resterende periode.' },
  { q: 'Welke IPTV app moet ik gebruiken?', a: 'Dat hangt af van uw apparaat. In onze gidsen en handleidingen leest u per apparaat welke app we aanraden en hoe u die instelt.' },
  { q: 'Hoe neem ik contact op met de klantenservice?', a: 'Via de live chat of per e-mail op support@omniptv.com. We reageren meestal binnen enkele uren, ook in het weekend.' },
];

export const channelCategories = ['All', 'Sports', 'News', 'Movies', 'Kids', 'Music', 'Documentary'];

// Fictional channel names used as placeholders.
export const channels = [
  { name: 'Arena Sports 1', category: 'Sports', quality: '4K', type: 'Live' },
  { name: 'Arena Sports 2', category: 'Sports', quality: 'FHD', type: 'Live' },
  { name: 'Velocity Motor', category: 'Sports', quality: 'FHD', type: 'Live' },
  { name: 'Goal Zone', category: 'Sports', quality: '4K', type: 'Live' },
  { name: 'World Report 24', category: 'News', quality: 'FHD', type: 'Live' },
  { name: 'Metro News', category: 'News', quality: 'HD', type: 'Live' },
  { name: 'Market Pulse', category: 'News', quality: 'HD', type: 'Live' },
  { name: 'Cinema Prime', category: 'Movies', quality: '4K', type: 'VOD' },
  { name: 'Classic Reels', category: 'Movies', quality: 'HD', type: 'VOD' },
  { name: 'Action Max', category: 'Movies', quality: 'FHD', type: 'Live' },
  { name: 'Thriller Night', category: 'Movies', quality: 'FHD', type: 'VOD' },
  { name: 'Tiny Toons Club', category: 'Kids', quality: 'HD', type: 'Live' },
  { name: 'Story Time', category: 'Kids', quality: 'HD', type: 'VOD' },
  { name: 'Junior Science', category: 'Kids', quality: 'FHD', type: 'Live' },
  { name: 'Beat Radio', category: 'Music', quality: 'HD', type: 'Live' },
  { name: 'Live Stage', category: 'Music', quality: 'FHD', type: 'VOD' },
  { name: 'Planet Wild', category: 'Documentary', quality: '4K', type: 'Live' },
  { name: 'History Vault', category: 'Documentary', quality: 'FHD', type: 'VOD' },
  { name: 'Deep Ocean', category: 'Documentary', quality: '4K', type: 'VOD' },
];

// Footer columns. Pages live in src/data/pages.js (served at /<slug>), guides in src/data/articles-guides.js and articles-blog.js.
export const footerLinks = [
  { heading: "Pagina's", links: [{ label: 'IPTV Kopen', href: '/' }, { label: 'Proefabonnement', href: '/proefabonnement' }, { label: 'IPTV Blog', href: '/blog' }] },
  {
    heading: 'Gidsen',
    links: [
      ['Wat is IPTV?', 'wat-is-iptv'],
      ['Beste IPTV Apps', 'beste-iptv-apps'],
      ['IPTV op Android Box', 'iptv-op-android-box'],
      ['TiviMate Gids', 'tivimate-gids'],
      ['IBO Player Pro', 'ibo-player-pro'],
      ['IPTV Smarters Pro', 'iptv-smarters-pro-werkt-niet'],
      ['IPTV Storing Oplossen', 'iptv-storing'],
      ['IPTV Kastje Kopen', 'iptv-kastje'],
    ].map(([label, slug]) => ({ label, href: `/blog/${slug}` })),
  },
  {
    heading: "Regio's",
    links: [['IPTV Amsterdam', 'iptv-amsterdam'], ['IPTV Rotterdam', 'iptv-rotterdam'], ['IPTV Den Haag', 'iptv-den-haag']]
      .map(([label, slug]) => ({ label, href: `/${slug}` })),
  },
  {
    heading: 'Beleid',
    links: [
      ['Over Ons', 'over-ons'],
      ['Hoe wij testen', 'hoe-wij-testen'],
      ['Contact', 'contact'],
      ['Algemene Voorwaarden', 'algemene-voorwaarden'],
      ['Privacybeleid', 'privacybeleid'],
      ['Restitutiebeleid', 'restitutiebeleid'],
      ['Geschillenregeling', 'geschillenregeling'],
      ['Cookiebeleid', 'cookiebeleid'],
      ['DMCA', 'dmca'],
      ['Over de auteur', 'over-de-auteur'],
    ].map(([label, slug]) => ({ label, href: `/${slug}` })),
  },
];

export const footerContact = {
  email: 'support@omniptv.com',
  address: 'Stadhouderskade 125, Amsterdam',
  responseTime: 'Reactietijd: 5 minuten',
};
