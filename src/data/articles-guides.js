// Step-by-step installation guides (shown in the "gidsen en handleidingen" carousel).
export const guideArticles = [
  {
    slug: 'player-account-aanmaken',
    category: 'Gids',
    art: 'UserRound',
    date: '2026-12-10',
    readTime: 4,
    title: 'Player-account aanmaken: companion app & apparaten koppelen',
    description: 'Zo maakt u een player-account aan, installeert u de companion app en koppelt u uw tv, telefoon en tablet aan uw IPTV abonnement.',
    intro: 'Veel IPTV apps werken met een eigen account, zodat uw zenderlijst en favorieten op al uw apparaten gelijk blijven. In deze gids leest u hoe u een account aanmaakt en uw apparaten koppelt.',
    sections: [
      {
        h: 'Waarom een player-account?',
        list: [
          'Uw playlist staat in de cloud, u hoeft niets opnieuw in te typen.',
          'Favorieten en instellingen blijven op elk apparaat gelijk.',
          'Nieuwe apparaten koppelt u in een paar seconden met een code.',
        ],
      },
      {
        h: 'Account aanmaken',
        steps: [
          'Download de companion app op uw telefoon via de App Store of Play Store.',
          'Kies "Account aanmaken" en vul uw e-mailadres en een wachtwoord in.',
          'Bevestig uw e-mailadres via de link in de bevestigingsmail.',
          'Voeg uw IPTV abonnement toe met uw Xtream Codes-gegevens of M3U-link.',
        ],
      },
      {
        h: 'Apparaten koppelen',
        steps: [
          'Open de player-app op uw tv. Er verschijnt een koppelcode op het scherm.',
          'Open de companion app op uw telefoon en kies "Apparaat toevoegen".',
          'Voer de code in of scan de QR-code.',
          'Uw tv laadt automatisch uw playlist en favorieten.',
        ],
        tip: 'Gebruikt u meerdere schermen tegelijk? Controleer hoeveel verbindingen uw abonnement toestaat.',
      },
    ],
    faq: [
      { q: 'Is het account gratis?', a: 'Bij de meeste apps wel. Sommige functies vragen een premium-versie van de app.' },
      { q: 'Kan ik een apparaat ontkoppelen?', a: 'Ja, in de companion app onder Apparaten.' },
    ],
  },
  {
    slug: 'iptv-op-iphone',
    category: 'Gids',
    art: 'Smartphone',
    date: '2026-12-06',
    readTime: 4,
    title: 'IPTV op iPhone: wat werkt wel en wat niet?',
    description: 'IPTV kijken op iPhone of iPad: welke apps werken, hoe stelt u ze in en wat zijn de beperkingen van iOS?',
    intro: 'Op een iPhone of iPad IPTV kijken kan prima, maar niet elke app die u van Android kent is beschikbaar. We laten zien wat wel werkt en hoe u het instelt.',
    sections: [
      {
        h: 'Wat werkt niet?',
        list: [
          'TiviMate is niet beschikbaar voor iOS.',
          'Apps installeren buiten de App Store is op de iPhone niet mogelijk.',
          'Achtergrondweergave werkt niet in elke app.',
        ],
      },
      {
        h: 'Wat werkt wel?',
        list: [
          'IPTVX: moderne app voor iPhone, iPad, Mac en Apple TV.',
          'GSE Smart IPTV: veel functies en ondersteuning voor M3U en Xtream Codes.',
          'Smarters Player Lite: eenvoudig en bekend.',
          'VLC: gratis, ideaal om een M3U-lijst snel te testen.',
        ],
      },
      {
        h: 'IPTV instellen op iPhone',
        steps: [
          'Open de App Store en installeer een van de bovenstaande apps.',
          'Open de app en kies "Playlist toevoegen".',
          'Kies Xtream Codes en vul de server-URL, gebruikersnaam en wachtwoord in.',
          'Wacht tot de zenders geladen zijn en begin met kijken.',
        ],
        tip: 'Kijk via AirPlay op uw tv: tik op het AirPlay-icoon in de player en kies uw Apple TV of AirPlay-tv.',
      },
    ],
    faq: [
      { q: 'Kost een IPTV app op iPhone geld?', a: 'Sommige apps zijn gratis, andere vragen een eenmalig bedrag of abonnement voor alle functies.' },
      { q: 'Werkt IPTV via 4G of 5G?', a: 'Ja, maar houd rekening met uw databundel: een uur HD kost al snel 2 tot 3 GB.' },
    ],
  },
  {
    slug: 'iptv-sony-smart-tv',
    category: 'Gids',
    art: 'Tv',
    date: '2026-12-01',
    readTime: 5,
    title: 'IPTV op Sony Smart TV instellen: complete BRAVIA-gids',
    description: 'IPTV instellen op een Sony BRAVIA Smart TV met Google TV of Android TV: app installeren, inloggen en de beste beeldinstellingen.',
    intro: 'Sony BRAVIA-tv’s draaien op Google TV of Android TV. Dat is goed nieuws: u heeft toegang tot de Play Store en dus tot de beste IPTV apps. In deze gids leest u hoe u IPTV instelt.',
    sections: [
      {
        h: 'Controleer uw model',
        p: [
          'Vrijwel alle BRAVIA-modellen vanaf 2015 draaien op Android TV of Google TV. Ziet u op het startscherm de Google Play Store? Dan kunt u deze gids volgen.',
        ],
      },
      {
        h: 'IPTV app installeren',
        steps: [
          'Druk op de Home-knop van uw afstandsbediening.',
          'Open de Google Play Store (bij Google TV: ga naar Apps > Apps zoeken).',
          'Zoek "TiviMate" of "IPTV Smarters Pro" en kies Installeren.',
          'Open de app en voeg uw playlist toe met uw Xtream Codes-gegevens.',
          'Wacht tot de zenders en de EPG geladen zijn.',
        ],
      },
      {
        h: 'Beste instellingen voor een BRAVIA',
        list: [
          'Zet de beeldmodus op "Standaard" of "Cinema" voor natuurlijke kleuren.',
          'Zet Motionflow laag of uit voor sport zonder vertraging.',
          'Verbind de tv met een netwerkkabel voor stabiele 4K-streams.',
        ],
        tip: 'Is uw BRAVIA traag geworden? Wis de cache van de app via Instellingen > Apps, of gebruik een losse streaming stick.',
      },
    ],
    faq: [
      { q: 'Heeft mijn oude Sony geen Play Store?', a: 'Gebruik dan een Fire TV Stick of Chromecast met Google TV via HDMI.' },
      { q: 'Kan ik 4K kijken?', a: 'Ja, met een 4K-model, een Diamond 4K-abonnement en minimaal 25 Mbps internet.' },
    ],
  },
  {
    slug: 'iptv-philips-smart-tv',
    category: 'Gids',
    art: 'Tv',
    date: '2026-11-26',
    readTime: 5,
    title: 'IPTV op Philips Smart TV instellen in 2027',
    description: 'IPTV op een Philips Smart TV: zo werkt het op Android TV/Google TV-modellen en op modellen met Titan OS of Saphi.',
    intro: 'Philips verkoopt tv’s met verschillende besturingssystemen. Hoe u IPTV instelt, hangt af van welk systeem uw tv gebruikt. In deze gids leggen we beide situaties uit.',
    sections: [
      {
        h: 'Welk systeem heeft uw Philips?',
        list: [
          'Android TV of Google TV: de duurdere modellen, met de Google Play Store.',
          'Titan OS of Saphi: de instapmodellen, met een beperkte app-winkel.',
        ],
        p: ['U ziet het verschil op het startscherm: staat daar de Google Play Store, dan heeft u Android TV of Google TV.'],
      },
      {
        h: 'Philips met Android TV of Google TV',
        steps: [
          'Open de Google Play Store via het startscherm.',
          'Zoek "TiviMate" of "IPTV Smarters Pro" en installeer de app.',
          'Open de app en log in met uw Xtream Codes-gegevens.',
          'Wacht tot de zenderlijst en de EPG geladen zijn.',
        ],
      },
      {
        h: 'Philips met Titan OS of Saphi',
        p: [
          'Op deze modellen zijn de meeste IPTV apps niet beschikbaar. De makkelijkste oplossing is een streaming stick, zoals een Fire TV Stick of Chromecast met Google TV. Sluit de stick aan op een HDMI-poort en volg onze gids voor die stick.',
        ],
        tip: 'Ambilight blijft gewoon werken met een streaming stick. Zet Ambilight op "Video" voor het mooiste effect.',
      },
    ],
    faq: [
      { q: 'Werkt IPTV op elke Philips tv?', a: 'Met een streaming stick wel, zolang de tv een HDMI-aansluiting heeft.' },
      { q: 'Welke stick raden jullie aan?', a: 'De Fire TV Stick 4K Max of de Chromecast met Google TV.' },
    ],
  },
  {
    slug: 'iptv-chromecast-google-tv',
    category: 'Gids',
    art: 'Cast',
    date: '2026-11-22',
    readTime: 4,
    title: 'IPTV op Chromecast met Google TV installeren (2027)',
    description: 'IPTV installeren op een Chromecast met Google TV of Google TV Streamer: app downloaden, inloggen en tips voor soepel beeld.',
    intro: 'Een Chromecast met Google TV is een betaalbare manier om van elke tv een IPTV-tv te maken. In deze gids installeert u in een paar minuten uw IPTV app.',
    sections: [
      {
        h: 'Wat heeft u nodig?',
        list: [
          'Een Chromecast met Google TV of een Google TV Streamer.',
          'Een Google-account.',
          'Uw IPTV abonnement met inloggegevens.',
        ],
      },
      {
        h: 'IPTV installeren',
        steps: [
          'Ga op het startscherm naar Apps en kies "Apps zoeken".',
          'Zoek "TiviMate" of "IPTV Smarters Pro".',
          'Kies Installeren en open de app.',
          'Voeg uw playlist toe met uw Xtream Codes-gegevens.',
          'Zet de app als favoriet op uw startscherm voor snelle toegang.',
        ],
      },
      {
        h: 'Tips voor soepel beeld',
        list: [
          'Gebruik bij de Chromecast een ethernetadapter voor een stabiele verbinding.',
          'Wis af en toe de cache van de app via Instellingen > Apps.',
          'Houd Google TV up-to-date via Instellingen > Systeem > Info > Systeemupdate.',
        ],
        tip: 'De Chromecast heeft weinig opslag. Verwijder apps die u niet gebruikt.',
      },
    ],
    faq: [
      { q: 'Kan ik ook vanaf mijn telefoon casten?', a: 'Ja, maar een app direct op de Chromecast werkt stabieler en sneller.' },
      { q: 'Werkt de oude Chromecast zonder Google TV?', a: 'Alleen via casten vanaf uw telefoon. Een IPTV app installeren kan daar niet.' },
    ],
  },
  {
    slug: 'iptv-fire-tv-stick',
    category: 'Gids',
    art: 'Cast',
    date: '2026-11-18',
    readTime: 5,
    title: 'IPTV op Fire TV Stick installeren en instellen',
    description: 'IPTV op een Amazon Fire TV Stick: app installeren via de Appstore of Downloader, inloggen en de beste instellingen.',
    intro: 'De Amazon Fire TV Stick is een van de populairste apparaten om IPTV te kijken: betaalbaar, snel en makkelijk aan te sluiten. In deze gids leest u stap voor stap hoe u IPTV installeert.',
    sections: [
      {
        h: 'Optie 1: via de Amazon Appstore',
        steps: [
          'Ga op het startscherm naar het zoek-icoon.',
          'Zoek "IPTV Smarters" of een andere IPTV player.',
          'Kies Downloaden en open de app.',
          'Log in met uw Xtream Codes-gegevens.',
        ],
      },
      {
        h: 'Optie 2: via de Downloader-app',
        p: ['Staat de gewenste app niet in de Appstore? Dan kunt u hem installeren via de officiële Downloader-app.'],
        steps: [
          'Installeer de app "Downloader" via de Amazon Appstore.',
          'Ga naar Instellingen > Mijn Fire TV > Opties voor ontwikkelaars.',
          'Zet "Apps van onbekende bronnen installeren" aan voor Downloader.',
          'Open Downloader en voer het officiële downloadadres van de app in.',
          'Installeer de app en zet de optie voor onbekende bronnen daarna weer uit.',
        ],
        tip: 'Ziet u "Opties voor ontwikkelaars" niet? Ga naar Instellingen > Mijn Fire TV > Info en klik zeven keer op de naam van uw Fire TV.',
      },
      {
        h: 'Beste instellingen',
        list: [
          'Zet onder Weergave en geluid de videoresolutie op "Automatisch".',
          'Gebruik bij voorkeur een ethernetadapter.',
          'Zet automatische app-updates aan.',
        ],
      },
    ],
    faq: [
      { q: 'Welke Fire TV Stick heb ik nodig?', a: 'Voor 4K de Fire TV Stick 4K of 4K Max. Voor HD is de gewone Fire TV Stick voldoende.' },
      { q: 'Is het veilig om apps via Downloader te installeren?', a: 'Alleen als u de app van de officiële website van de maker downloadt.' },
    ],
  },
  {
    slug: 'buffering-oplossen',
    category: 'Gids',
    art: 'Wifi',
    date: '2026-11-12',
    readTime: 4,
    title: 'IPTV vastgelopen? Buffering oplossen in 7 stappen',
    description: 'Last van buffering of een vastlopend IPTV beeld? Met deze 7 stappen lost u de meeste problemen zelf op.',
    intro: 'Buffering is de meest gehoorde klacht bij IPTV. Gelukkig is het meestal op te lossen zonder hulp. Doorloop deze zeven stappen en uw beeld is vaak direct weer stabiel.',
    sections: [
      {
        h: 'De 7 stappen',
        steps: [
          'Test uw internetsnelheid op het apparaat zelf. Voor HD heeft u minimaal 10 Mbps nodig, voor 4K 25 Mbps.',
          'Gebruik een netwerkkabel of een ethernetadapter in plaats van wifi.',
          'Herstart uw router, modem en tv of box.',
          'Wis de cache van uw IPTV app.',
          'Verhoog de buffergrootte in de instellingen van uw player.',
          'Kies tijdelijk een lagere kwaliteit, bijvoorbeeld HD in plaats van 4K.',
          'Werk uw app en de software van uw apparaat bij.',
        ],
      },
      {
        h: 'Wifi verbeteren',
        list: [
          'Zet de router zo dicht mogelijk bij de tv.',
          'Gebruik de 5 GHz-band in plaats van 2,4 GHz.',
          'Overweeg een mesh-systeem of powerline-adapter.',
        ],
        tip: 'Kijken meerdere mensen tegelijk Netflix, gamen of downloaden? Dat deelt uw bandbreedte. Probeer het eens als alleen de tv aan staat.',
      },
      {
        h: 'Nog steeds problemen?',
        p: [
          'Werkt het na alle stappen nog niet? Neem contact op met onze klantenservice en vermeld welk apparaat, welke app en welke zenders het betreft. Lees ook ons artikel over IPTV storingen voor meer oplossingen.',
        ],
      },
    ],
    faq: [
      { q: 'Helpt een VPN tegen buffering?', a: 'Meestal niet. Een VPN voegt juist een extra stap toe en kan uw verbinding vertragen.' },
      { q: 'Waarom buffert alleen één zender?', a: 'Dan ligt het vaak aan de bron van die zender. Meestal is dat binnen korte tijd opgelost.' },
    ],
  },
  {
    slug: 'beste-iptv-apps',
    category: 'Gids',
    art: 'CirclePlay',
    date: '2026-12-18',
    readTime: 5,
    title: 'De beste IPTV apps per apparaat (2027)',
    description: 'Welke IPTV app kiest u voor uw Smart TV, Fire TV Stick, Android box, iPhone of computer? Een overzicht van de beste players per apparaat.',
    intro: 'De app die u gebruikt bepaalt voor een groot deel hoe prettig IPTV kijken is: hoe snel zenders starten, hoe overzichtelijk de programmagids is en of u kunt terugkijken. Hieronder ziet u per apparaat welke apps het beste werken met uw Omni IPTV abonnement.',
    sections: [
      {
        h: 'Android TV, Android box en Fire TV Stick',
        list: [
          'TiviMate: de meest complete app met een overzichtelijke programmagids, opnemen en multiview (premium-versie).',
          'IPTV Smarters Pro: gratis, eenvoudig en geschikt voor live tv, films en series.',
          'OTT Navigator en Televizo: gratis alternatieven met veel instellingen.',
        ],
      },
      {
        h: 'Samsung en LG Smart TV',
        list: [
          'IBO Player Pro: werkt op Tizen (Samsung) en webOS (LG), activatie via het MAC-adres.',
          'SET IPTV en Smart IPTV: betaalde apps met een eenmalige licentie per tv.',
        ],
        tip: 'Heeft uw tv een trage processor? Een Fire TV Stick 4K of Android box geeft vaak een snellere en stabielere ervaring.',
      },
      {
        h: 'iPhone, iPad en Apple TV',
        list: [
          'iPlayTV en IPTVX: snelle apps met een duidelijke programmagids.',
          'GSE Smart IPTV: gratis en geschikt voor M3U-lijsten.',
        ],
      },
      {
        h: 'Windows en Mac',
        list: [
          'VLC Player: gratis en werkt direct met een M3U-link.',
          'IPTV Smarters Pro voor Windows of de webversie van uw player.',
        ],
      },
    ],
    faq: [
      { q: 'Is een betaalde app beter?', a: 'Niet altijd, maar betaalde apps hebben vaak een betere programmagids en extra functies zoals opnemen.' },
      { q: 'Kan ik één abonnement in meerdere apps gebruiken?', a: 'Ja, zolang u niet meer schermen tegelijk gebruikt dan uw abonnement toestaat.' },
    ],
  },
  {
    slug: 'iptv-op-android-box',
    category: 'Gids',
    art: 'Box',
    date: '2026-12-17',
    readTime: 4,
    title: 'IPTV installeren op een Android box: stap voor stap',
    description: 'Zo installeert u IPTV op uw Android box: app downloaden, inloggegevens invoeren en de beste instellingen voor stabiel beeld.',
    intro: 'Een Android box maakt van elke tv met een HDMI-poort een volwaardige IPTV-tv. De installatie duurt maar een paar minuten. In deze gids leest u precies wat u moet doen.',
    sections: [
      {
        h: 'Wat heeft u nodig?',
        list: [
          'Een Android box die is aangesloten op uw tv en internet.',
          'Uw Omni IPTV inloggegevens (Xtream Codes) of M3U-link uit de bevestigingsmail.',
          'Een stabiele internetverbinding, bij voorkeur via een netwerkkabel.',
        ],
      },
      {
        h: 'Installatie',
        steps: [
          'Open de Google Play Store op uw box.',
          'Zoek naar IPTV Smarters Pro of TiviMate en installeer de app.',
          'Open de app en kies "Inloggen met Xtream Codes API".',
          'Vul de gebruikersnaam, het wachtwoord en de server-URL uit uw e-mail in.',
          'Wacht tot de zenders, films en series zijn geladen.',
        ],
      },
      {
        h: 'Instellingen voor stabiel beeld',
        list: [
          'Zet de buffergrootte in de app op "groot" als het beeld hapert.',
          'Kies in de speler de hardware-decoder als die beschikbaar is.',
          'Herstart de box af en toe om het geheugen vrij te maken.',
        ],
        tip: 'Staat de app niet in de Play Store van uw box? Installeer dan de app Downloader en download de app via de officiële website van de maker.',
      },
    ],
    faq: [
      { q: 'Welke Android box is het beste voor IPTV?', a: 'Een box met minimaal 2 GB werkgeheugen en ondersteuning voor H.265, zoals een Nvidia Shield of Formuler.' },
    ],
  },
  {
    slug: 'tivimate-gids',
    category: 'Gids',
    art: 'Tv',
    date: '2026-12-16',
    readTime: 5,
    title: 'TiviMate installeren en instellen: complete gids',
    description: 'TiviMate installeren op uw Android TV of Fire TV Stick, uw playlist toevoegen en de programmagids instellen.',
    intro: 'TiviMate is een van de populairste IPTV players voor Android TV en Fire TV. De app is snel, overzichtelijk en heeft een programmagids die lijkt op die van een gewone tv-provider.',
    sections: [
      {
        h: 'TiviMate installeren',
        steps: [
          'Op Android TV: open de Play Store en installeer TiviMate IPTV Player.',
          'Op een Fire TV Stick: installeer eerst de app Downloader en download TiviMate via de officiële website.',
          'Open TiviMate en kies "Playlist toevoegen".',
        ],
      },
      {
        h: 'Uw playlist toevoegen',
        steps: [
          'Kies "Xtream Codes" als type.',
          'Vul de server-URL, gebruikersnaam en het wachtwoord uit uw Omni IPTV e-mail in.',
          'Geef de playlist een naam en kies "Volgende".',
          'TiviMate laadt nu de zenders en de programmagids (EPG).',
        ],
      },
      {
        h: 'Handige instellingen',
        list: [
          'Favorieten: houd OK ingedrukt op een zender om hem toe te voegen.',
          'Groepen verbergen: verberg landen die u niet gebruikt voor een overzichtelijke lijst.',
          'EPG vernieuwen: stel de programmagids in om elke dag automatisch bij te werken.',
        ],
        tip: 'Met TiviMate Premium kunt u opnemen, meerdere playlists gebruiken en vier zenders tegelijk bekijken (multiview).',
      },
    ],
    faq: [
      { q: 'Is TiviMate gratis?', a: 'De basisversie is gratis. Premium kost een klein bedrag per jaar of eenmalig.' },
      { q: 'Werkt TiviMate op een iPhone?', a: 'Nee, TiviMate is alleen beschikbaar voor Android TV en Fire TV.' },
    ],
  },
  {
    slug: 'ibo-player-pro',
    category: 'Gids',
    art: 'Monitor',
    date: '2026-12-15',
    readTime: 4,
    title: 'IBO Player Pro installeren en activeren',
    description: 'Zo installeert u IBO Player Pro op uw Samsung of LG Smart TV, vindt u het MAC-adres en voegt u uw playlist toe.',
    intro: 'IBO Player Pro is een populaire IPTV app voor Samsung en LG Smart TV’s. U koppelt uw abonnement niet via de tv zelf, maar via de website van IBO Player met het MAC-adres van uw tv.',
    sections: [
      {
        h: 'Installatie op uw tv',
        steps: [
          'Open de app-store van uw tv (Samsung Apps of LG Content Store).',
          'Zoek naar IBO Player Pro en installeer de app.',
          'Open de app. U ziet nu het MAC-adres en de device key van uw tv.',
        ],
      },
      {
        h: 'Playlist toevoegen',
        steps: [
          'Ga op uw telefoon of computer naar de officiële website van IBO Player Pro.',
          'Log in met het MAC-adres en de device key van uw tv.',
          'Kies "Playlist toevoegen" en plak uw M3U-link of Xtream Codes-gegevens.',
          'Start de app op uw tv opnieuw. De zenders worden nu geladen.',
        ],
        tip: 'Na een fabrieksreset van de tv kan het MAC-adres veranderen. Uw licentie kunt u dan via de website overzetten.',
      },
      {
        h: 'Activeren',
        p: ['Na de gratis proefperiode activeert u IBO Player Pro met een licentie per jaar of een levenslange licentie. Die betaalt u via de website van IBO Player, los van uw IPTV abonnement.'],
      },
    ],
    faq: [
      { q: 'Is IBO Player Pro hetzelfde als een IPTV abonnement?', a: 'Nee. IBO Player Pro is alleen de app. De zenders komen uit uw Omni IPTV abonnement.' },
    ],
  },
];
