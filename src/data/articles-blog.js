// Full blog articles. Section shape: { h, p: [..], list?: [..], steps?: [..], tip? }.
// Add `image: '/images/blog/<slug>.jpg'` to show a cover photo instead of the placeholder.
export const blogArticles = [
  {
    slug: 'flix-iptv-installeren',
    category: 'Handleiding',
    art: 'Tv',
    date: '2026-12-29',
    readTime: 6,
    title: 'Flix IPTV installeren op Samsung, LG en Android TV (2027)',
    description: 'Flix IPTV installeren en instellen: zo vind je het MAC-adres, upload je je M3U-playlist via de website en activeer je de app na de proefperiode.',
    intro: 'Flix IPTV is een populaire IPTV player voor Smart TV’s, Android TV en Fire TV. De app heeft een modern menu met aparte rijen voor live tv, films en series. Net als bij veel tv-apps zet u uw zenderlijst er niet op de tv zelf in, maar via de website van Flix IPTV met het MAC-adres van uw toestel. In deze gids leest u stap voor stap hoe dat werkt.',
    sections: [
      {
        h: 'Op welke apparaten werkt Flix IPTV?',
        list: [
          'Samsung Smart TV (Tizen) en LG Smart TV (webOS), via de app-store van de tv.',
          'Android TV, Google TV en Android boxen, via de Google Play Store.',
          'Amazon Fire TV Stick, via de Amazon Appstore of de app Downloader.',
        ],
        tip: 'Vindt u Flix IPTV niet in de app-store van uw tv? Dan ondersteunt uw tv-model de app waarschijnlijk niet. Een Fire TV Stick of Android box is dan het eenvoudigste alternatief.',
      },
      {
        h: 'Flix IPTV installeren',
        steps: [
          'Open de app-store van uw tv of streamingapparaat en zoek naar "Flix IPTV".',
          'Installeer de app en open hem.',
          'Op het startscherm ziet u het MAC-adres van uw toestel. Noteer het of maak er een foto van.',
        ],
      },
      {
        h: 'Uw playlist uploaden',
        steps: [
          'Ga op uw telefoon of computer naar de officiële website van Flix IPTV en open de pagina voor het uploaden van een playlist.',
          'Vul het MAC-adres van uw tv in, precies zoals het op het scherm staat.',
          'Plak de M3U-link uit uw Omni IPTV bevestigingsmail en geef de playlist een naam.',
          'Bevestig en start de app op uw tv opnieuw. De zenders, films en series worden nu geladen.',
        ],
        tip: 'Kopieer de M3U-link in één keer uit de e-mail, zonder spatie aan het begin of eind. Een verkeerd teken in het MAC-adres of de link is de meest voorkomende reden dat de lijst niet laadt.',
      },
      {
        h: 'Activeren na de proefperiode',
        p: [
          'Flix IPTV is na de installatie een korte periode gratis te gebruiken. Daarna activeert u de app per toestel met een betaalde licentie, die u op de website van Flix IPTV koopt. Bekijk de actuele prijs en voorwaarden op die website, want die kunnen veranderen.',
          'Let op: de licentie is alleen voor de app. De zenders komen uit uw IPTV abonnement. U betaalt dus twee dingen apart: de player en het abonnement.',
        ],
      },
      {
        h: 'Problemen oplossen',
        list: [
          'De playlist laadt niet: controleer het MAC-adres en de M3U-link en upload de playlist opnieuw.',
          'Geen programmagids: wacht na het laden een paar minuten en vernieuw de EPG in de instellingen van de app.',
          'Het beeld hapert: herstart de tv en gebruik waar mogelijk een netwerkkabel in plaats van wifi.',
          'Na een fabrieksreset werkt de app niet meer: het MAC-adres kan dan zijn veranderd. Upload de playlist opnieuw met het nieuwe adres.',
        ],
      },
    ],
    faq: [
      { q: 'Is Flix IPTV een IPTV abonnement?', a: 'Nee. Flix IPTV is alleen een app om zenders af te spelen. U heeft daarnaast een IPTV abonnement nodig, zoals Premium of Diamond 4K van Omni IPTV.' },
      { q: 'Werkt Flix IPTV met Xtream Codes?', a: 'Flix IPTV werkt het eenvoudigst met een M3U-link. Heeft u alleen Xtream Codes-gegevens, vraag dan de M3U-link aan bij de klantenservice.' },
      { q: 'Kan ik Flix IPTV op meerdere tv’s gebruiken?', a: 'Ja, maar elk toestel heeft een eigen MAC-adres en een eigen licentie. Let ook op hoeveel schermen uw abonnement tegelijk toestaat.' },
    ],
  },
  {
    slug: 'smart-iptv-app-instellen',
    category: 'Handleiding',
    art: 'Monitor',
    date: '2026-12-29',
    readTime: 6,
    title: 'Smart IPTV app instellen in 2027: playlist uploaden en activeren',
    description: 'Smart IPTV (SIPTV) instellen op je Samsung of LG tv: MAC-adres vinden, M3U-playlist uploaden via de website, activeren en veelvoorkomende fouten oplossen.',
    intro: 'Smart IPTV, ook wel SIPTV genoemd, is een van de oudste en bekendste IPTV apps voor Smart TV’s. De app is eenvoudig: u ziet een lijst met zenders en kunt direct kijken. Ook hier zet u uw zenderlijst via een website op de tv, met het MAC-adres van uw toestel. Deze gids laat zien hoe u dat doet en waar u op moet letten.',
    sections: [
      {
        h: 'Is Smart IPTV geschikt voor u?',
        p: ['Smart IPTV is vooral handig als u een oudere of eenvoudige Smart TV heeft en alleen live tv wilt kijken. De app is minder uitgebreid dan bijvoorbeeld TiviMate of IBO Player Pro: films en series zijn er minder overzichtelijk in. Wilt u vooral VOD kijken, kies dan een app met aparte menu’s voor films en series.'],
        list: [
          'Werkt op veel Samsung- en LG-tv’s en op Android TV.',
          'Eenvoudig menu, geschikt voor live zenders.',
          'Werkt met een M3U-link, niet met Xtream Codes-inloggegevens.',
        ],
      },
      {
        h: 'De app installeren en het MAC-adres vinden',
        steps: [
          'Open de app-store van uw tv en zoek naar "Smart IPTV".',
          'Installeer de app en open hem.',
          'Het MAC-adres van uw tv staat op het scherm. Noteer het nauwkeurig.',
        ],
        tip: 'Staat Smart IPTV niet in de app-store van uw tv? Dan is de app voor uw model niet beschikbaar. Kies in dat geval een andere app of een streamingstick.',
      },
      {
        h: 'Uw M3U-playlist uploaden',
        steps: [
          'Ga op uw telefoon of computer naar de officiële website van Smart IPTV (siptv.eu) en open de pagina voor het uploaden van een playlist.',
          'Vul het MAC-adres van uw tv in.',
          'Plak de M3U-link uit uw Omni IPTV bevestigingsmail.',
          'Bevestig en start de app op uw tv opnieuw. De zenderlijst wordt nu geladen.',
        ],
      },
      {
        h: 'Activeren na de proefperiode',
        p: [
          'Smart IPTV is na de installatie een korte periode gratis te gebruiken. Daarna activeert u de app met een eenmalige licentie per tv, die u op de website van Smart IPTV betaalt. De actuele prijs ziet u op die website.',
          'Ook hier geldt: de licentie is voor de app, niet voor de zenders. Uw zenders komen uit uw IPTV abonnement.',
        ],
      },
      {
        h: 'Veelvoorkomende fouten',
        list: [
          'Fout bij het laden van de playlist: controleer of u een M3U-link gebruikt en geen Xtream Codes-gegevens.',
          'Verkeerde tv gekoppeld: het MAC-adres op de website moet precies overeenkomen met dat op het scherm.',
          'Geen programmagids: Smart IPTV leest de EPG uit de playlist. Vraag uw aanbieder om een M3U-link met EPG.',
          'Zenders starten traag: herstart de tv en gebruik een netwerkkabel als dat kan.',
        ],
      },
    ],
    faq: [
      { q: 'Wat is het verschil tussen Smart IPTV en een IPTV abonnement?', a: 'Smart IPTV is alleen de app. Het IPTV abonnement levert de zenders, films en series die u in de app bekijkt.' },
      { q: 'Werkt Smart IPTV met Xtream Codes?', a: 'Nee, Smart IPTV werkt met een M3U-link. Vraag de M3U-link aan bij uw aanbieder als u alleen Xtream Codes-gegevens heeft.' },
      { q: 'Moet ik na een fabrieksreset opnieuw betalen?', a: 'Meestal niet, zolang het MAC-adres van de tv hetzelfde blijft. Upload alleen uw playlist opnieuw.' },
    ],
  },
  {
    slug: 'beste-iptv-aanbieder-nederland-2027',
    category: 'Uitleg',
    art: 'Star',
    date: '2026-12-26',
    readTime: 8,
    title: 'Beste IPTV aanbieder Nederland 2027: waar let je op?',
    description: 'Op zoek naar de beste IPTV aanbieder in Nederland in 2027? Met deze 8 punten vergelijk je IPTV providers op stabiliteit, zenders, prijs, support en betrouwbaarheid.',
    intro: 'Er zijn in 2027 honderden IPTV aanbieders actief in Nederland, en op het eerste gezicht lijken ze allemaal hetzelfde te beloven: duizenden zenders, 4K en een lage prijs. Toch zijn de verschillen groot zodra u gaat kijken. In deze gids leest u waar de beste IPTV aanbieder zich in onderscheidt, zodat u een provider kiest die ook over een jaar nog werkt.',
    sections: [
      {
        h: 'Waarom kiezen lastig is',
        p: [
          'Bijna elke IPTV provider gebruikt dezelfde woorden op zijn website. Het echte verschil zit in dingen die u pas merkt na aankoop: hoe stabiel de servers zijn tijdens een topwedstrijd, hoe snel u antwoord krijgt bij een probleem en of de aanbieder over drie maanden nog bestaat.',
          'Daarom is het slim om IPTV aanbieders niet alleen op prijs en aantal zenders te vergelijken, maar op een vaste lijst criteria.',
        ],
      },
      {
        h: '8 punten om IPTV aanbieders te vergelijken',
        list: [
          'Stabiliteit: buffert het beeld tijdens live sport op zaterdagavond, het drukste moment van de week?',
          'Zenderaanbod: staan alle Nederlandse en Belgische zenders erin, met een werkende programmagids (EPG)?',
          'Beeldkwaliteit: is er echt 4K voor sport en films, of alleen HD met een 4K-label?',
          'Films en series: hoe groot is de VOD-bibliotheek en hoe snel komen nieuwe titels erbij?',
          'Support: is er een Nederlandstalige helpdesk via WhatsApp of e-mail, en hoe snel reageert die?',
          'Proefperiode: kunt u eerst testen op uw eigen apparaat voordat u een heel jaar betaalt?',
          'Prijs en voorwaarden: één duidelijke prijs, geen automatische verlenging en geen verborgen kosten.',
          'Betrouwbaarheid: een vaste website, duidelijke contactgegevens en een veilige betaalmethode.',
        ],
      },
      {
        h: 'Rode vlaggen bij een IPTV provider',
        list: [
          'Een prijs die veel lager ligt dan bij andere aanbieders, bijvoorbeeld een jaar voor een paar euro.',
          'Alleen een wisselend WhatsApp-nummer, zonder website, adres of e-mail.',
          'Geen proefperiode en de vraag om direct voor een lange periode te betalen.',
          'Een website die de naam en het logo van een bekende aanbieder nabootst op een ander domein.',
        ],
        tip: 'Controleer altijd of u op de officiële website van de aanbieder bent. Bij Omni IPTV is dat omniptv-tv.com.',
      },
      {
        h: 'Wat kost een goede IPTV aanbieder in 2027?',
        p: [
          'Een betrouwbaar IPTV abonnement kost in Nederland meestal tussen de €25 voor drie maanden en €50 tot €75 per jaar, afhankelijk van 4K en het aantal schermen. Bij Omni IPTV begint Premium bij €25 per kwartaal en kost het populairste jaarpakket €50. Diamond 4K, met 4K-kwaliteit en voorrang op de snelste servers, kost €75 per jaar inclusief een maand extra.',
          'Betaalt u veel minder, dan bespaart de aanbieder vaak op servercapaciteit. Dat merkt u vooral tijdens drukke momenten.',
        ],
      },
      {
        h: 'Zo test u een IPTV aanbieder zelf',
        steps: [
          'Vraag een proefperiode aan en installeer de app op het apparaat waarop u echt gaat kijken.',
          'Test op een druk moment, zoals tijdens een Eredivisie-wedstrijd of op vrijdagavond.',
          'Kijk of de programmagids klopt en of terugkijken werkt.',
          'Stuur de helpdesk een vraag en let op hoe snel en duidelijk het antwoord is.',
        ],
      },
    ],
    faq: [
      { q: 'Wat is de beste IPTV aanbieder van Nederland?', a: 'Dat hangt af van wat u belangrijk vindt, maar een goede aanbieder combineert stabiele servers, alle Nederlandse zenders met EPG, Nederlandstalige support en een proefperiode.' },
      { q: 'Hoeveel zenders heb ik echt nodig?', a: 'De meeste kijkers gebruiken maar een paar honderd zenders. Let vooral op of uw favoriete zenders stabiel werken, niet op het totale aantal.' },
      { q: 'Kan ik een IPTV aanbieder eerst testen?', a: 'Ja. Bij Omni IPTV kunt u via de pagina Proefabonnement eerst testen op uw eigen apparaat.' },
    ],
  },
  {
    slug: '4k-iptv-2027',
    category: 'Uitleg',
    art: 'Gem',
    date: '2026-12-26',
    readTime: 6,
    title: '4K IPTV in 2027: wat heb je nodig voor haarscherp beeld?',
    description: 'IPTV in 4K kijken? Lees welke tv, internetsnelheid, apparaat en app je nodig hebt voor 4K IPTV, en waarom niet elke zender in 4K uitzendt.',
    intro: 'Steeds meer sportwedstrijden, films en series zijn beschikbaar in 4K. Met een 4K IPTV abonnement kijkt u die in vier keer zoveel detail als Full HD. Maar alleen een 4K-pakket is niet genoeg: ook uw tv, internet en apparaat moeten meedoen. In deze gids ziet u precies wat u nodig heeft.',
    sections: [
      {
        h: 'Wat is 4K IPTV?',
        p: [
          '4K, ook wel Ultra HD of UHD genoemd, heeft een resolutie van 3840 × 2160 pixels. Dat is vier keer zoveel als Full HD. Vooral op grote schermen vanaf 55 inch ziet u het verschil: gras op het voetbalveld, gezichten in close-up en tekst in beeld zijn veel scherper.',
          'Met 4K IPTV ontvangt u die beelden via internet. Niet elke zender zendt in 4K uit: meestal gaat het om sportkanalen, speciale 4K-zenders en films en series in de VOD-bibliotheek.',
        ],
      },
      {
        h: 'Wat heeft u nodig?',
        list: [
          'Een 4K-tv, bij voorkeur met HDR.',
          'Een internetverbinding van minimaal 25 Mbps, liefst 50 Mbps of meer als anderen in huis ook internet gebruiken.',
          'Een apparaat dat 4K en de codec H.265 (HEVC) ondersteunt, zoals een Fire TV Stick 4K, Nvidia Shield, Formuler-box of een recente Smart TV.',
          'Een IPTV app die 4K goed afspeelt, zoals TiviMate of IPTV Smarters Pro.',
          'Een 4K IPTV abonnement, zoals Diamond 4K van Omni IPTV.',
        ],
      },
      {
        h: 'Netwerkkabel of wifi?',
        p: ['4K-streams gebruiken veel data. Via wifi kan de snelheid schommelen, zeker als de router ver weg staat. Een netwerkkabel geeft de meest stabiele verbinding. Kan dat niet, gebruik dan een 5 GHz-wifinetwerk of een powerline-adapter.'],
        tip: 'Test uw snelheid op het apparaat zelf, niet op uw telefoon. Open Speedtest op de tv of box om te zien wat er echt aankomt.',
      },
      {
        h: '4K instellen in de app',
        steps: [
          'Kies in uw zenderlijst de groep met 4K- of UHD-zenders.',
          'Zet in de speler-instellingen de hardware-decoder aan.',
          'Stel de buffer in op "groot" als het beeld bij het starten even hapert.',
          'Controleer in de beeldinstellingen van de tv dat de HDMI-ingang op "verbeterd" of "UHD Color" staat.',
        ],
      },
      {
        h: 'Premium of Diamond 4K?',
        p: ['Heeft u geen 4K-tv of een langzamere verbinding, dan is Premium in Full HD meestal genoeg. Kijkt u op een groot 4K-scherm en vooral veel live sport, dan geeft Diamond 4K het scherpste beeld en voorrang op de snelste servers tijdens drukke momenten.'],
      },
    ],
    faq: [
      { q: 'Hoeveel Mbps heb ik nodig voor 4K IPTV?', a: 'Minimaal 25 Mbps per 4K-stream. Met 50 Mbps of meer heeft u marge voor andere apparaten in huis.' },
      { q: 'Werkt 4K IPTV op elke Smart TV?', a: 'Alleen als de tv 4K en H.265 ondersteunt en er een goede IPTV app voor bestaat. Anders geeft een 4K-streamingstick vaak een beter resultaat.' },
      { q: 'Zendt elke zender in 4K uit?', a: 'Nee. 4K is vooral beschikbaar voor sport, speciale UHD-zenders en films en series. Andere zenders kijkt u in HD of Full HD.' },
    ],
  },
  {
    slug: 'mytv-online-3-instellen',
    category: 'Handleiding',
    art: 'Box',
    date: '2026-12-26',
    readTime: 6,
    title: 'MyTV Online 3 instellen op je Formuler: complete gids 2027',
    description: 'MyTV Online 3 instellen op een Formuler box: portal toevoegen, MAC-adres vinden, programmagids laden en de beste instellingen tegen haperend beeld.',
    intro: 'MyTV Online 3 is de standaard IPTV app op Formuler-boxen zoals de Z11 Pro en Z11 Pro Max. De app is snel en overzichtelijk, maar werkt anders dan apps op een Smart TV: u koppelt uw abonnement via een portal of via Xtream Codes. In deze gids leest u stap voor stap hoe dat werkt.',
    sections: [
      {
        h: 'Voordat u begint',
        list: [
          'Een Formuler box met de nieuwste software (Instellingen > Systeemupdate).',
          'Uw IPTV inloggegevens: een portal-URL (MAC-koppeling) of Xtream Codes-gegevens.',
          'Bij een portal: het MAC-adres van uw box, dat de aanbieder aan uw abonnement koppelt.',
        ],
      },
      {
        h: 'Het MAC-adres vinden',
        steps: [
          'Open MyTV Online 3.',
          'Het MAC-adres staat onderaan het startscherm, of onder Instellingen > Info.',
          'Stuur dit adres naar uw IPTV aanbieder als u met een portal werkt.',
        ],
        tip: 'Het MAC-adres begint bij Formuler meestal met 00:1E:B8. Typ het nauwkeurig over: één verkeerd teken en de portal werkt niet.',
      },
      {
        h: 'Portal of Xtream Codes toevoegen',
        steps: [
          'Kies in MyTV Online 3 "Add Portal" of "Portal toevoegen".',
          'Voor een portal: vul een naam en de portal-URL in die u van uw aanbieder kreeg.',
          'Voor Xtream Codes: kies het type Xtream Codes en vul de server-URL, gebruikersnaam en het wachtwoord in.',
          'Sla op en kies de nieuwe portal. De zenders, films en series worden geladen.',
        ],
      },
      {
        h: 'Programmagids (EPG) laden',
        p: ['Bij de meeste aanbieders laadt de programmagids automatisch. Is hij leeg, ga dan naar de instellingen van de portal en kies "EPG vernieuwen". Wacht een paar minuten: het laden van een volledige gids kan even duren.'],
      },
      {
        h: 'Beste instellingen tegen haperend beeld',
        list: [
          'Gebruik een netwerkkabel in plaats van wifi.',
          'Zet de buffer in de spelerinstellingen op "groot".',
          'Schakel automatisch starten van de laatste zender uit als de box traag opstart.',
          'Herstart de box na een update of als hij lang heeft aangestaan.',
        ],
      },
    ],
    faq: [
      { q: 'Is MyTV Online 3 gratis?', a: 'Ja, de app zit standaard op Formuler-boxen. U heeft alleen een IPTV abonnement nodig voor de zenders.' },
      { q: 'Werkt MyTV Online 3 op andere apparaten?', a: 'Nee, de app is gemaakt voor Formuler-boxen. Op andere apparaten gebruikt u bijvoorbeeld TiviMate of IPTV Smarters Pro.' },
      { q: 'Mijn portal laadt niet, wat nu?', a: 'Controleer of het MAC-adres goed is doorgegeven en of de portal-URL precies klopt, inclusief /c/ aan het einde als uw aanbieder dat opgeeft.' },
    ],
  },
  {
    slug: 'net-iptv-installeren',
    category: 'Handleiding',
    art: 'Tv',
    date: '2026-12-26',
    readTime: 5,
    title: 'Net IPTV installeren en activeren op je Smart TV (2027)',
    description: 'Net IPTV installeren op een Samsung, LG of Android TV: zo vind je het MAC-adres, upload je je playlist en activeer je de app.',
    intro: 'Net IPTV is een eenvoudige IPTV player voor Smart TV’s, vooral populair op Samsung en LG. U zet uw zenderlijst er niet op de tv zelf in, maar via de website van Net IPTV, met het MAC-adres van uw tv. In deze handleiding leest u hoe dat in een paar minuten lukt.',
    sections: [
      {
        h: 'Wat heeft u nodig?',
        list: [
          'Een Samsung (Tizen), LG (webOS) of Android TV.',
          'Uw M3U-link van uw IPTV abonnement, te vinden in de bevestigingsmail.',
          'Een telefoon of computer om de playlist te uploaden.',
        ],
      },
      {
        h: 'Net IPTV installeren',
        steps: [
          'Open de app-store van uw tv en zoek naar "Net IPTV".',
          'Installeer de app en open hem.',
          'Op het scherm verschijnen het MAC-adres en een code. Noteer ze of maak een foto.',
        ],
      },
      {
        h: 'Uw playlist uploaden',
        steps: [
          'Ga op uw telefoon of computer naar de officiële website van Net IPTV.',
          'Vul het MAC-adres van uw tv in.',
          'Kies "Playlist toevoegen" en plak uw M3U-link.',
          'Start de app op uw tv opnieuw. Uw zenders worden nu geladen.',
        ],
        tip: 'Plak de M3U-link in één keer, zonder spaties aan het begin of einde. Een extra spatie is de meest voorkomende reden dat de lijst niet laadt.',
      },
      {
        h: 'Activeren na de proefperiode',
        p: ['Net IPTV is na installatie een korte periode gratis te gebruiken. Daarna activeert u de app met een eenmalige licentie per tv, die u op de website van Net IPTV betaalt. Die licentie staat los van uw IPTV abonnement: Net IPTV is alleen de speler, de zenders komen van uw aanbieder.'],
      },
      {
        h: 'Problemen oplossen',
        list: [
          'Zenders laden niet: controleer de M3U-link en upload de playlist opnieuw.',
          'Geen programmagids: voeg de EPG-link van uw aanbieder toe op de website van Net IPTV.',
          'Beeld hapert: herstart de tv en gebruik indien mogelijk een netwerkkabel.',
        ],
      },
    ],
    faq: [
      { q: 'Is Net IPTV hetzelfde als een IPTV abonnement?', a: 'Nee. Net IPTV is alleen de app om zenders af te spelen. U heeft daarnaast een IPTV abonnement nodig.' },
      { q: 'Werkt Net IPTV met Xtream Codes?', a: 'Net IPTV werkt vooral met M3U-links. Vraag uw aanbieder om de M3U-link als u alleen Xtream Codes-gegevens heeft.' },
    ],
  },
  {
    slug: 'iptv-kodi-instellen',
    category: 'Handleiding',
    art: 'Monitor',
    date: '2026-12-26',
    readTime: 6,
    title: 'IPTV op Kodi instellen in 2027: stap voor stap met PVR IPTV Simple Client',
    description: 'IPTV kijken via Kodi? Zo installeer je de PVR IPTV Simple Client, voeg je je M3U-link en programmagids toe en kijk je live tv in Kodi.',
    intro: 'Kodi is een gratis mediaspeler die werkt op Windows, Mac, Android, Fire TV en Raspberry Pi. Met de officiële add-on PVR IPTV Simple Client kijkt u live tv met een volledige programmagids, direct in Kodi. In deze gids leest u hoe u dat instelt.',
    sections: [
      {
        h: 'Wat heeft u nodig?',
        list: [
          'Kodi 21 of nieuwer, te downloaden via kodi.tv of de app-store van uw apparaat.',
          'De M3U-link van uw IPTV abonnement.',
          'Optioneel: de EPG-link (XMLTV) voor de programmagids.',
        ],
      },
      {
        h: 'PVR IPTV Simple Client installeren',
        steps: [
          'Open Kodi en ga naar Instellingen (het tandwiel) > Add-ons.',
          'Kies "Installeren vanuit repository" > Kodi Add-on repository > PVR clients.',
          'Selecteer "PVR IPTV Simple Client" en kies Installeren.',
        ],
        tip: 'Gebruik alleen de officiële Kodi-repository. Add-ons van onbekende bronnen kunnen uw apparaat onveilig maken.',
      },
      {
        h: 'Uw M3U-link en programmagids toevoegen',
        steps: [
          'Open de instellingen van PVR IPTV Simple Client en kies "Add add-on configuration".',
          'Onder "General": kies bij Location "Remote path (Internet address)" en plak uw M3U-link.',
          'Onder "EPG": plak de EPG-link van uw aanbieder.',
          'Sla op en herstart Kodi. Onder "TV" in het hoofdmenu ziet u nu uw zenders.',
        ],
      },
      {
        h: 'Kodi sneller en stabieler maken',
        list: [
          'Zet onder Instellingen > PVR & Live TV "Zenders laden bij opstarten" alleen aan als u het nodig heeft.',
          'Gebruik een netwerkkabel voor de meest stabiele stream.',
          'Zet hardware-versnelling aan onder Instellingen > Speler > Video.',
        ],
      },
    ],
    faq: [
      { q: 'Is IPTV via Kodi legaal?', a: 'Kodi zelf is legaal. Of het kijken legaal is, hangt af van de bron van de zenders. Gebruik een aanbieder met duidelijke voorwaarden.' },
      { q: 'Kan ik films en series uit mijn abonnement in Kodi kijken?', a: 'PVR IPTV Simple Client is bedoeld voor live tv. Voor films en series werkt een app als TiviMate of IPTV Smarters Pro vaak prettiger.' },
      { q: 'Mijn programmagids blijft leeg, wat nu?', a: 'Controleer de EPG-link en wacht na het opslaan een paar minuten. Herstart Kodi als de gids daarna nog leeg is.' },
    ],
  },
  {
    slug: 'wat-is-iptv',
    category: 'Uitleg',
    art: 'BookOpen',
    date: '2026-12-02',
    readTime: 6,
    title: 'Wat is IPTV en hoe werkt het?',
    description: 'Wat is IPTV precies? Lees hoe televisie via internet werkt, welke vormen er zijn (live tv, VOD en terugkijken) en wat u nodig heeft om te beginnen.',
    intro: 'IPTV is in korte tijd een van de populairste manieren geworden om televisie te kijken. Maar wat is het precies, hoe werkt het technisch en wat heeft u nodig? In dit artikel leggen we het stap voor stap uit, zonder ingewikkelde vaktaal.',
    sections: [
      {
        h: 'IPTV in het kort',
        p: [
          'IPTV staat voor Internet Protocol Television. In plaats van via een coaxkabel, schotel of antenne ontvangt u televisie via uw internetverbinding. Het beeld wordt in kleine datapakketjes naar uw apparaat gestuurd en daar direct weer samengevoegd tot een vloeiende stream.',
          'Omdat alles via internet loopt, bent u niet gebonden aan één tv of één kamer. U kijkt op uw Smart TV, maar net zo makkelijk op uw telefoon, tablet of laptop, thuis of onderweg.',
        ],
      },
      {
        h: 'De drie vormen van IPTV',
        p: ['Onder IPTV vallen eigenlijk drie verschillende manieren van kijken:'],
        list: [
          'Live tv: gewone tv-zenders die u live volgt, net als via de kabel. Ideaal voor nieuws en sport.',
          'Video on demand (VOD): een bibliotheek met films en series die u start wanneer u wilt.',
          'Time-shifted tv: programma’s terugkijken of pauzeren, zodat u nooit meer iets mist.',
        ],
      },
      {
        h: 'Hoe werkt IPTV technisch?',
        p: [
          'Een IPTV aanbieder ontvangt zenders, zet ze om naar een digitaal formaat en verspreidt ze via servers. Wanneer u een zender kiest, vraagt uw app de stream op bij de dichtstbijzijnde server. Een goed CDN (content delivery network) zorgt ervoor dat de afstand tussen u en de server zo klein mogelijk is.',
          'Uw app of box ontvangt de stream, buffert een paar seconden vooruit en speelt het beeld af. De zenderlijst en de programmagids (EPG) worden apart geladen, zodat u kunt zien wat er nu en straks te zien is.',
        ],
      },
      {
        h: 'Wat heeft u nodig?',
        list: [
          'Een stabiele internetverbinding: minimaal 10 Mbps voor HD en 25 Mbps voor 4K.',
          'Een geschikt apparaat: Smart TV, Android box, Fire TV Stick, Apple TV, telefoon of computer.',
          'Een IPTV app of player, zoals IPTV Smarters Pro, TiviMate of VLC.',
          'Een IPTV abonnement met inloggegevens of een M3U-link.',
        ],
        tip: 'Gebruik waar mogelijk een netwerkkabel in plaats van wifi. Dat geeft het meest stabiele beeld, zeker bij live sport.',
      },
      {
        h: 'Voordelen en aandachtspunten',
        p: [
          'De grootste voordelen zijn flexibiliteit, een enorm aanbod en vaak een lagere prijs dan traditionele tv. U heeft geen installateur nodig en kunt binnen een paar minuten kijken.',
          'Let wel op de kwaliteit van de aanbieder. Een goedkope dienst met overvolle servers zorgt voor haperend beeld. Kies daarom een aanbieder met stabiele servers, goede klantenservice en duidelijke voorwaarden.',
        ],
      },
    ],
    faq: [
      { q: 'Is IPTV hetzelfde als streamen?', a: 'IPTV is een vorm van streamen, maar gericht op tv-zenders en een programmagids. Streamingdiensten bieden vaak alleen films en series.' },
      { q: 'Heb ik een Smart TV nodig?', a: 'Nee. Met een Fire TV Stick, Chromecast of Android box maakt u van elke tv met HDMI een IPTV-tv.' },
    ],
  },
  {
    slug: 'iptv-pakket',
    category: 'Uitleg',
    art: 'Package',
    date: '2026-11-28',
    readTime: 5,
    title: 'Wat zit er in een IPTV pakket?',
    description: 'Wat krijgt u bij een IPTV pakket? Zenders, EPG, VOD, terugkijken en meer. Plus de belangrijkste punten om pakketten te vergelijken.',
    intro: 'Bij het vergelijken van IPTV aanbieders ziet u veel verschillende pakketten voorbijkomen. Maar wat zit er nu eigenlijk in een IPTV pakket, en waar moet u op letten? We zetten het voor u op een rij.',
    sections: [
      {
        h: 'De basis van elk IPTV pakket',
        list: [
          'Live zenders: van nationale en regionale zenders tot internationale kanalen.',
          'EPG (Electronic Program Guide): een digitale tv-gids met het programma per zender.',
          'VOD-bibliotheek: films en series die u op elk moment start.',
          'Inloggegevens of een M3U-link om het pakket in uw app te laden.',
        ],
      },
      {
        h: 'Extra functies',
        p: ['Goede pakketten bieden meer dan alleen zenders. Denk aan:'],
        list: [
          'Zenders terugkijken (catch-up) tot enkele dagen terug.',
          'Pauzeren en terugspoelen van live tv.',
          'Meerdere schermen tegelijk.',
          'Verschillende beeldkwaliteiten: SD, HD, Full HD en 4K/UHD.',
        ],
      },
      {
        h: 'Waarin pakketten van elkaar verschillen',
        p: [
          'Niet elk IPTV pakket is hetzelfde. Sommige richten zich op internationale content, andere op sport of juist op 4K-kwaliteit. Het aantal zenders zegt ook niet alles: duizend stabiele zenders zijn meer waard dan tienduizend zenders die steeds haperen.',
          'Kijk daarom vooral naar de stabiliteit van de servers, de beeldkwaliteit, de klantenservice en de voorwaarden. Wordt uw abonnement automatisch verlengd? Zijn er verborgen kosten?',
        ],
      },
      {
        h: 'Premium of Diamond 4K?',
        p: [
          'Bij Omni IPTV kiest u tussen twee pakketten. Premium biedt HD/Full HD-kwaliteit en is ideaal als u op een gewone HD-tv kijkt. Diamond 4K voegt UHD/4K-streams, een grotere bibliotheek en voorrang op de snelste servers toe.',
        ],
        tip: 'Heeft u geen 4K-scherm? Dan ziet u geen verschil en is Premium de slimste keuze.',
      },
    ],
    faq: [
      { q: 'Hoeveel zenders heb ik echt nodig?', a: 'De meeste kijkers gebruiken maar een paar tientallen zenders. Kijk dus vooral of uw favoriete zenders stabiel werken.' },
      { q: 'Zit sport bij het pakket inbegrepen?', a: 'Dat verschilt per aanbieder en per regio. Bekijk het zenderoverzicht voordat u bestelt.' },
    ],
  },
  {
    slug: 'tv-kijken-zonder-abonnement',
    category: 'Uitleg',
    art: 'Radio',
    date: '2026-11-20',
    readTime: 5,
    title: 'Hoe kan ik digitaal tv kijken zonder abonnement?',
    description: 'Tv kijken zonder vast abonnement? Ontdek de legale gratis opties, zoals publieke omroepen en gratis zender-apps, en wanneer een flexibel IPTV pakket beter is.',
    intro: 'Steeds meer mensen willen af van dure, langlopende tv-contracten. Maar kun je eigenlijk wel digitaal tv kijken zonder abonnement? Ja, dat kan, al zitten er wel wat beperkingen aan. We bespreken de legale mogelijkheden.',
    sections: [
      {
        h: 'Gratis kijken via publieke omroepen',
        p: [
          'De publieke omroepen bieden veel van hun programma’s gratis online aan. In Nederland kunt u via NPO Start een groot deel van het aanbod live en achteraf bekijken. In België bieden VRT MAX en VTM GO gratis toegang tot veel programma’s, vaak alleen met een gratis account.',
        ],
      },
      {
        h: 'Gratis zender-apps met reclame',
        p: [
          'Er zijn ook legale apps met gratis zenders die betaald worden door reclame, ook wel FAST-kanalen genoemd. Denk aan Pluto TV, Samsung TV Plus en LG Channels. U vindt er films, series, nieuws en themazenders, zonder abonnement.',
        ],
      },
      {
        h: 'De beperkingen van gratis opties',
        list: [
          'Weinig of geen live sport en premium zenders.',
          'Veel reclame tussen en tijdens programma’s.',
          'Het aanbod verschilt per land en verandert regelmatig.',
          'Geen centrale programmagids voor al uw zenders.',
        ],
      },
      {
        h: 'Flexibel IPTV zonder contract',
        p: [
          'Wilt u meer zenders, maar geen vast contract? Dan is een IPTV pakket met een vaste periode een goede middenweg. Bij Omni IPTV betaalt u één keer voor 3, 6, 12 of 24 maanden. Er is geen opzegtermijn en het abonnement stopt automatisch.',
        ],
        tip: 'Pas op met onbekende "gratis IPTV-lijsten" op internet. Die zijn vaak onstabiel en kunnen schadelijke software bevatten.',
      },
    ],
    faq: [
      { q: 'Is NPO Start gratis?', a: 'Een groot deel van het aanbod is gratis te bekijken. Voor extra content zonder reclame is er een betaalde variant.' },
      { q: 'Heb ik een Smart TV nodig voor gratis apps?', a: 'De meeste apps werken op Smart TV’s, telefoons, tablets en streaming sticks.' },
    ],
  },
  {
    slug: 'beste-iptv-player-android',
    category: 'Apps',
    art: 'Smartphone',
    date: '2026-11-14',
    readTime: 6,
    title: 'Wat is de beste IPTV player voor Android?',
    description: 'De beste IPTV players voor Android TV, Android box en smartphone vergeleken: TiviMate, IPTV Smarters Pro, OTT Navigator en VLC. Inclusief installatie-uitleg.',
    intro: 'Kijkt u IPTV op een Android TV, Android box of smartphone? Dan maakt de keuze van uw player-app een groot verschil. We vergelijken de populairste apps en laten zien hoe u ze installeert.',
    sections: [
      {
        h: 'Waar let u op bij een IPTV player?',
        list: [
          'Stabiliteit: de app moet snel schakelen tussen zenders zonder vast te lopen.',
          'EPG-ondersteuning: een overzichtelijke tv-gids.',
          'Gebruiksgemak: een duidelijke interface die goed werkt met een afstandsbediening.',
          'Extra functies: favorieten, terugkijken, ondertiteling en opnemen.',
        ],
      },
      {
        h: 'Populaire IPTV players voor Android',
        list: [
          'TiviMate: favoriet bij veel gebruikers dankzij de overzichtelijke EPG en snelle zapfunctie. Gemaakt voor Android TV; sommige functies vragen een premium-versie.',
          'IPTV Smarters Pro: gebruiksvriendelijk, ondersteunt Xtream Codes en M3U, en werkt op tv en telefoon.',
          'OTT Navigator: veel instelmogelijkheden en goede ondersteuning voor terugkijken.',
          'VLC: gratis en eenvoudig, ideaal om snel een M3U-lijst te testen.',
        ],
      },
      {
        h: 'Zo installeert u een IPTV player',
        steps: [
          'Open de Google Play Store op uw Android-apparaat.',
          'Zoek op de naam van de app, bijvoorbeeld "TiviMate" of "IPTV Smarters Pro".',
          'Klik op Installeren en open de app.',
          'Kies "Playlist toevoegen" en voer uw Xtream Codes-gegevens of M3U-link in.',
          'Wacht tot de zenders en de EPG geladen zijn en begin met kijken.',
        ],
        tip: 'Gebruik bij voorkeur de Xtream Codes-login. Die laadt de EPG en de VOD-bibliotheek vaak automatisch mee.',
      },
      {
        h: 'Onze aanbeveling',
        p: [
          'Voor Android TV en Android boxen raden we TiviMate aan. Op een telefoon of tablet is IPTV Smarters Pro een uitstekende keuze. Wilt u gewoon snel iets testen? Dan is VLC de makkelijkste optie.',
        ],
      },
    ],
    faq: [
      { q: 'Zijn deze apps gratis?', a: 'De meeste hebben een gratis versie. Voor extra functies betaalt u soms een klein bedrag.' },
      { q: 'Kan ik dezelfde app op meerdere apparaten gebruiken?', a: 'Ja, maar let op het aantal schermen dat uw abonnement tegelijk toestaat.' },
    ],
  },
  {
    slug: 'iptv-vlc-player',
    category: 'Handleiding',
    art: 'CirclePlay',
    date: '2026-11-08',
    readTime: 5,
    title: 'Hoe gebruik ik IPTV met de VLC Player?',
    description: 'IPTV kijken met VLC Player: zo opent u een M3U-afspeellijst op Windows, Mac, Android en iOS, plus de beste instellingen tegen buffering.',
    intro: 'VLC is een van de bekendste gratis mediaspelers ter wereld, en hij is ook prima geschikt voor IPTV. In deze handleiding leest u hoe u uw M3U-lijst in VLC opent en welke instellingen zorgen voor soepel beeld.',
    sections: [
      {
        h: 'Waarom VLC voor IPTV?',
        list: [
          'Gratis en zonder reclame.',
          'Werkt op Windows, macOS, Linux, Android en iOS.',
          'Ondersteunt M3U- en M3U8-afspeellijsten.',
          'Ideaal om snel te testen of uw streams werken.',
        ],
      },
      {
        h: 'IPTV openen in VLC op de computer',
        steps: [
          'Download VLC via de officiële website videolan.org en installeer het programma.',
          'Open VLC en kies in het menu Media > Netwerkstream openen (op Mac: Bestand > Open netwerk).',
          'Plak uw M3U-link in het invoerveld.',
          'Klik op Afspelen. VLC laadt nu de zenderlijst.',
          'Open de afspeellijst (Ctrl + L) om tussen zenders te wisselen.',
        ],
      },
      {
        h: 'IPTV in VLC op Android en iPhone',
        p: [
          'Installeer VLC via de Play Store of App Store. Open de app, ga naar het tabblad Netwerk of Streams en kies "Netwerkstream openen". Plak uw M3U-link en tik op Afspelen.',
        ],
      },
      {
        h: 'Instellingen tegen buffering',
        steps: [
          'Ga naar Extra > Voorkeuren en kies onderaan "Alles" bij Instellingen tonen.',
          'Open Invoer / Codecs.',
          'Zet Netwerkbuffer (ms) op 3000 tot 5000.',
          'Sla op en start VLC opnieuw.',
        ],
        tip: 'Een grotere buffer betekent een paar seconden vertraging, maar veel minder haperingen.',
      },
      {
        h: 'Beperkingen van VLC',
        p: [
          'VLC heeft geen uitgebreide tv-gids en geen terugkijkfunctie. Voor dagelijks gebruik op uw tv raden we daarom een gespecialiseerde IPTV app aan, zoals TiviMate of IPTV Smarters Pro.',
        ],
      },
    ],
    faq: [
      { q: 'Kan VLC de EPG tonen?', a: 'Nee, VLC toont alleen de zenderlijst. Voor een tv-gids heeft u een IPTV app nodig.' },
      { q: 'Werkt VLC op een Smart TV?', a: 'Op Android TV wel, via de Play Store. Op andere Smart TV’s meestal niet.' },
    ],
  },
  {
    slug: 'beste-iptv-app-apple-tv',
    category: 'Apps',
    art: 'Tv',
    date: '2026-11-01',
    readTime: 5,
    title: 'Wat is de beste IPTV app voor Apple TV?',
    description: 'De beste IPTV apps voor Apple TV getest: stabiliteit, EPG, gebruiksgemak en prijs. Plus een stappenplan om IPTV op Apple TV in te stellen.',
    intro: 'Apple TV is een snelle en stabiele streamingbox, maar het vinden van een goede IPTV app is niet altijd eenvoudig. Niet elke populaire Android-app is beschikbaar in de App Store. We bespreken de beste opties.',
    sections: [
      {
        h: 'Waar let u op?',
        list: [
          'Beschikbaarheid in de tvOS App Store.',
          'Ondersteuning voor Xtream Codes en M3U.',
          'Een duidelijke EPG en snelle zapfunctie.',
          'Werkt de app goed met de Siri Remote?',
        ],
      },
      {
        h: 'Populaire IPTV apps voor Apple TV',
        list: [
          'iPlayTV: strak ontwerp en een overzichtelijke tv-gids. Eenmalige aanschaf.',
          'IPTVX: moderne interface, werkt ook op iPhone, iPad en Mac.',
          'GSE Smart IPTV: veel functies en ondersteuning voor diverse formaten.',
          'Smarters Player Lite: eenvoudig en vertrouwd voor gebruikers van IPTV Smarters.',
        ],
      },
      {
        h: 'IPTV instellen op Apple TV',
        steps: [
          'Open de App Store op uw Apple TV.',
          'Zoek de gewenste app en installeer deze.',
          'Open de app en kies "Playlist toevoegen" of "Login with Xtream Codes".',
          'Voer uw gegevens in. Tip: gebruik de Apple TV Remote-app op uw iPhone om makkelijker te typen.',
          'Laad de zenders en de EPG en begin met kijken.',
        ],
        tip: 'Gebruik bij een Apple TV 4K een bekabelde verbinding voor het beste 4K-beeld.',
      },
      {
        h: 'Onze aanbeveling',
        p: [
          'Zoekt u gebruiksgemak en een mooie tv-gids? Kies dan iPlayTV. Gebruikt u meerdere Apple-apparaten? Dan is IPTVX handig, omdat het overal hetzelfde werkt.',
        ],
      },
    ],
    faq: [
      { q: 'Werkt TiviMate op Apple TV?', a: 'Nee, TiviMate is alleen beschikbaar voor Android TV.' },
      { q: 'Welke Apple TV heb ik nodig?', a: 'Een Apple TV HD of 4K met tvOS. Voor 4K-streams heeft u een Apple TV 4K nodig.' },
    ],
  },
  {
    slug: 'beste-iptv-box-2027',
    category: 'Apparaten',
    art: 'Box',
    date: '2026-10-25',
    readTime: 6,
    title: 'Wat is de beste IPTV box van 2027?',
    description: 'De beste IPTV box van 2027 vergeleken: Nvidia Shield, Fire TV Stick 4K Max, Google TV Streamer en Formuler. Inclusief koopadvies per budget.',
    intro: 'Een goede IPTV box maakt een groot verschil voor beeldkwaliteit, snelheid en gebruiksgemak. Welke box past het beste bij u? We vergelijken de populairste modellen en geven advies per budget.',
    sections: [
      {
        h: 'Waar let u op bij een IPTV box?',
        list: [
          'Processor en werkgeheugen: minimaal 2 GB RAM voor soepel zappen.',
          'Netwerk: een ethernetpoort of wifi 6 voor stabiele 4K-streams.',
          'Ondersteuning voor 4K, HDR en Dolby Vision.',
          'Toegang tot de Google Play Store of een andere app-winkel.',
          'Regelmatige software-updates.',
        ],
      },
      {
        h: 'Populaire IPTV boxen',
        list: [
          'Nvidia Shield TV Pro: krachtig, snel en jarenlang ondersteund. De favoriet van veel liefhebbers.',
          'Amazon Fire TV Stick 4K Max: betaalbaar, compact en geschikt voor 4K en wifi 6.',
          'Google TV Streamer: Android TV met de Play Store en een bekabelde netwerkpoort.',
          'Formuler-boxen: speciaal gemaakt voor IPTV, met een eigen app en uitgebreide EPG.',
        ],
      },
      {
        h: 'Advies per budget',
        list: [
          'Tot €70: Fire TV Stick 4K Max. Prima voor de meeste huishoudens.',
          '€100 tot €150: Google TV Streamer of een Formuler-box.',
          'Meer dan €150: Nvidia Shield TV Pro voor maximale snelheid en toekomstbestendigheid.',
        ],
        tip: 'Koop bij voorkeur een box met ethernetpoort. Een bekabelde verbinding is de beste bescherming tegen buffering.',
      },
      {
        h: 'Conclusie',
        p: [
          'Voor de meeste kijkers is een Fire TV Stick 4K Max de beste prijs-kwaliteitverhouding. Wilt u het snelste en meest stabiele apparaat? Dan is de Nvidia Shield TV Pro nog altijd moeilijk te verslaan.',
        ],
      },
    ],
    faq: [
      { q: 'Heb ik een box nodig als ik een Smart TV heb?', a: 'Niet altijd, maar een box is vaak sneller en heeft meer apps dan de ingebouwde software van een tv.' },
      { q: 'Werkt een box ook op een oude tv?', a: 'Ja, zolang de tv een HDMI-aansluiting heeft.' },
    ],
  },
  {
    slug: 'iptv-kastje',
    category: 'Apparaten',
    art: 'HardDrive',
    date: '2026-10-18',
    readTime: 4,
    title: 'Wat is een IPTV kastje en hoe werkt het?',
    description: 'Wat is een IPTV kastje, hoe sluit u het aan en wat zijn de voordelen ten opzichte van een Smart TV app? Alles wat u moet weten.',
    intro: 'Een IPTV kastje is een van de eenvoudigste manieren om IPTV op uw televisie te kijken. Maar hoe werkt zo’n kastje precies, en heeft u er wel een nodig? We leggen het uit.',
    sections: [
      {
        h: 'Wat is een IPTV kastje?',
        p: [
          'Een IPTV kastje is een klein apparaat dat u via HDMI op uw tv aansluit. Het maakt verbinding met internet, draait een IPTV app en stuurt het beeld naar uw televisie. Zo maakt u van elke tv met een HDMI-poort een IPTV-tv.',
        ],
      },
      {
        h: 'Zo sluit u een IPTV kastje aan',
        steps: [
          'Sluit het kastje met een HDMI-kabel aan op uw tv.',
          'Steek de stekker in het stopcontact en zet de tv op de juiste HDMI-ingang.',
          'Verbind het kastje met internet, bij voorkeur via een netwerkkabel.',
          'Installeer een IPTV app en log in met uw abonnementsgegevens.',
        ],
      },
      {
        h: 'Voordelen ten opzichte van een Smart TV app',
        list: [
          'Sneller: een kastje heeft vaak een krachtigere processor dan een tv.',
          'Meer apps: u heeft toegang tot meer IPTV players.',
          'Stabieler: dankzij de ethernetpoort en regelmatige updates.',
          'Meeneembaar: neem het kastje mee op vakantie of naar een andere kamer.',
        ],
      },
      {
        h: 'Welke soorten zijn er?',
        p: [
          'Er zijn eenvoudige instapmodellen zoals streaming sticks, Android-boxen met de Play Store en gespecialiseerde IPTV-boxen zoals MAG en Formuler. Lees ons artikel over de beste IPTV box van 2027 voor een uitgebreide vergelijking.',
        ],
        tip: 'Koop uw kastje bij een bekende winkel. Goedkope merkloze boxen krijgen vaak geen updates.',
      },
    ],
    faq: [
      { q: 'Is een IPTV kastje hetzelfde als een IPTV box?', a: 'Ja, dat zijn twee woorden voor hetzelfde apparaat.' },
      { q: 'Zitten er zenders op het kastje?', a: 'Nee, het kastje is alleen het apparaat. De zenders krijgt u via uw IPTV abonnement.' },
    ],
  },
  {
    slug: 'iptv-storing',
    category: 'Problemen oplossen',
    art: 'TriangleAlert',
    date: '2026-10-10',
    readTime: 5,
    title: 'Wat moet ik doen bij een IPTV storing?',
    description: 'IPTV storing of haperend beeld? Volg dit stappenplan: internet testen, router herstarten, cache wissen en instellingen controleren.',
    intro: 'Niets is zo vervelend als een storing midden in een wedstrijd of film. Gelukkig kunt u de meeste problemen zelf oplossen. Volg dit stappenplan en u bent vaak binnen een paar minuten weer online.',
    sections: [
      {
        h: 'Veelvoorkomende oorzaken',
        list: [
          'Een trage of instabiele internetverbinding.',
          'Een overbelast wifi-netwerk.',
          'Een tijdelijk probleem bij de server van de aanbieder.',
          'Verouderde app of een volle cache.',
          'Onjuiste inloggegevens of een verlopen abonnement.',
        ],
      },
      {
        h: 'Stappenplan bij een storing',
        steps: [
          'Doe een snelheidstest op hetzelfde apparaat. Heeft u minder dan 10 Mbps? Dan ligt het waarschijnlijk aan uw verbinding.',
          'Herstart uw router en uw tv of box: haal de stekker 30 seconden uit het stopcontact.',
          'Gebruik indien mogelijk een netwerkkabel in plaats van wifi.',
          'Wis de cache van uw IPTV app of installeer de app opnieuw.',
          'Controleer of uw abonnement nog actief is en of uw gegevens kloppen.',
          'Probeer een andere zender. Werkt alleen één zender niet? Dan is het vaak een tijdelijke storing aan de kant van de bron.',
        ],
        tip: 'Zet andere apparaten die veel internet gebruiken, zoals downloads of game-updates, even op pauze.',
      },
      {
        h: 'Wanneer neemt u contact op?',
        p: [
          'Heeft u alle stappen doorlopen en werkt het nog steeds niet? Neem dan contact op met onze klantenservice. Vermeld welk apparaat en welke app u gebruikt en welke zenders niet werken. Dan kunnen we u het snelst helpen.',
        ],
      },
    ],
    faq: [
      { q: 'Waarom hapert het beeld alleen ’s avonds?', a: 'Rond de avond is het internetverkeer het drukst. Een bekabelde verbinding en een grotere buffer in uw app helpen.' },
      { q: 'Moet ik mijn app opnieuw installeren?', a: 'Alleen als het wissen van de cache niet helpt. Noteer eerst uw inloggegevens.' },
    ],
  },
  {
    slug: 'iptv-smarters-pro-werkt-niet',
    category: 'Problemen oplossen',
    art: 'Wrench',
    date: '2026-10-02',
    readTime: 5,
    title: 'Waarom werkt IPTV Smarters Pro soms niet meer?',
    description: 'IPTV Smarters Pro werkt niet? Ontdek de oorzaken en oplossingen: inloggegevens controleren, cache wissen, app bijwerken en alternatieve apps.',
    intro: 'IPTV Smarters Pro is een van de meest gebruikte IPTV apps. Toch gebeurt het regelmatig dat de app niet meer laadt of foutmeldingen geeft. In dit artikel leest u wat de oorzaken zijn en hoe u het oplost.',
    sections: [
      {
        h: 'Veelvoorkomende oorzaken',
        list: [
          'Een typfout in de gebruikersnaam, het wachtwoord of de server-URL.',
          'Een verlopen abonnement.',
          'Een verouderde versie van de app.',
          'Een volle of beschadigde cache.',
          'Een tijdelijk serverprobleem bij de aanbieder.',
        ],
      },
      {
        h: 'Oplossing 1: controleer uw gegevens',
        p: [
          'Controleer of de server-URL compleet is, inclusief http:// en het poortnummer (bijvoorbeeld :8080). Let op hoofdletters in uw gebruikersnaam en wachtwoord. Verwijder eventueel het profiel en voeg het opnieuw toe.',
        ],
      },
      {
        h: 'Oplossing 2: wis de cache',
        steps: [
          'Ga op uw Android-apparaat naar Instellingen > Apps.',
          'Kies IPTV Smarters Pro.',
          'Tik op Opslag en daarna op Cache wissen.',
          'Start de app opnieuw.',
        ],
      },
      {
        h: 'Oplossing 3: werk de app bij of installeer opnieuw',
        p: [
          'Kijk in de Play Store of App Store of er een update beschikbaar is. Helpt dat niet? Verwijder de app volledig, herstart uw apparaat en installeer de app opnieuw.',
        ],
        tip: 'Noteer uw inloggegevens voordat u de app verwijdert. Na herinstallatie moet u ze opnieuw invoeren.',
      },
      {
        h: 'Alternatieve apps',
        p: [
          'Werkt het nog steeds niet? Probeer dan tijdelijk een andere app zoals TiviMate, OTT Navigator of VLC. Werken uw gegevens daar wel, dan ligt het probleem bij de app. Werken ze nergens, neem dan contact op met de klantenservice.',
        ],
      },
    ],
    faq: [
      { q: 'Wat betekent "Authorization failed"?', a: 'Uw gebruikersnaam, wachtwoord of server-URL klopt niet, of uw abonnement is verlopen.' },
      { q: 'Is IPTV Smarters Pro gratis?', a: 'De basisversie is gratis te downloaden. U heeft wel een eigen IPTV abonnement nodig.' },
    ],
  },
  {
    slug: 'iptv-dreambox',
    category: 'Handleiding',
    art: 'Satellite',
    date: '2026-09-24',
    readTime: 6,
    title: 'Hoe werkt een IPTV abonnement met een Dreambox?',
    description: 'IPTV op een Dreambox of andere Enigma2-ontvanger: wat heeft u nodig, welke plug-ins gebruikt u en hoe stelt u alles stap voor stap in?',
    intro: 'De Dreambox staat al jaren bekend als een stabiele en veelzijdige ontvanger. Wist u dat u er ook uw IPTV abonnement op kunt gebruiken? In deze handleiding leest u hoe dat werkt.',
    sections: [
      {
        h: 'Wat is een Dreambox?',
        p: [
          'Een Dreambox is een Linux-ontvanger op basis van Enigma2. Oorspronkelijk gemaakt voor satelliet- en kabeltelevisie, maar dankzij plug-ins ook geschikt voor IPTV. Hetzelfde geldt voor vergelijkbare Enigma2-ontvangers zoals Vu+ en Zgemma.',
        ],
      },
      {
        h: 'Wat heeft u nodig?',
        list: [
          'Een Dreambox of andere Enigma2-ontvanger met een recente image, zoals OpenATV of OpenPLi.',
          'Een netwerkverbinding, bij voorkeur bekabeld.',
          'Uw IPTV abonnement: Xtream Codes-gegevens of een M3U-link.',
          'Een computer om de ontvanger te bedienen via de webinterface of FTP.',
        ],
      },
      {
        h: 'Stappenplan',
        steps: [
          'Werk de image van uw ontvanger bij naar de nieuwste versie.',
          'Installeer via het menu Plug-ins een IPTV-plug-in, bijvoorbeeld e2m3u2bouquet of een Xtream-plug-in.',
          'Open de plug-in en voer uw server-URL, gebruikersnaam en wachtwoord of M3U-link in.',
          'Laat de plug-in de zenderlijsten (bouquets) aanmaken.',
          'Herstart de ontvanger. Uw IPTV-zenders staan nu in de vertrouwde zenderlijst.',
        ],
        tip: 'Stel de plug-in zo in dat de zenderlijst automatisch dagelijks wordt bijgewerkt.',
      },
      {
        h: 'Voor- en nadelen',
        p: [
          'Het grote voordeel is dat u IPTV kijkt in de vertrouwde Dreambox-omgeving, met de EPG en opnamefuncties. Het nadeel is dat het instellen technischer is dan bij een gewone app. Bent u niet zo technisch? Dan is een Android box met TiviMate een makkelijker alternatief.',
        ],
      },
    ],
    faq: [
      { q: 'Kan ik IPTV opnemen op een Dreambox?', a: 'Ja, als uw ontvanger een harde schijf of USB-opslag heeft en de plug-in dat ondersteunt.' },
      { q: 'Werkt dit ook op een Vu+?', a: 'Ja, de werkwijze is gelijk voor de meeste Enigma2-ontvangers.' },
    ],
  },
  {
    slug: 'gratis-iptv',
    category: 'Uitleg',
    art: 'Gift',
    date: '2026-09-15',
    readTime: 5,
    title: 'Wat zijn de mogelijkheden om gratis IPTV te gebruiken?',
    description: 'Gratis IPTV kijken? Dit zijn de legale gratis opties, zoals publieke omroepen en FAST-zenders, en de risico’s van onbekende gratis lijsten.',
    intro: 'Gratis IPTV klinkt aantrekkelijk, en er zijn ook echt legale mogelijkheden. Tegelijk circuleren er veel onbetrouwbare "gratis lijsten". We laten zien wat wel kan, en waar u beter voor uitkijkt.',
    sections: [
      {
        h: 'Legale gratis IPTV-opties',
        list: [
          'NPO Start: veel programma’s van de Nederlandse publieke omroep live en terug te kijken.',
          'VRT MAX en VTM GO: gratis kijken naar veel Vlaamse programma’s, met een gratis account.',
          'Pluto TV, Samsung TV Plus en LG Channels: gratis themazenders met reclame.',
          'Officiële YouTube-kanalen van zenders en nieuwsorganisaties.',
        ],
      },
      {
        h: 'Welke apps gebruikt u?',
        p: [
          'De meeste gratis diensten hebben een eigen app voor Smart TV, telefoon en streaming sticks. Op Samsung- en LG-tv’s zijn de gratis zenders vaak al ingebouwd. U heeft dan geen extra app nodig.',
        ],
      },
      {
        h: 'De risico’s van onbekende gratis lijsten',
        list: [
          'Ze werken vaak maar kort en vallen regelmatig uit.',
          'Ze staan vol pop-ups en misleidende advertenties.',
          'Downloads kunnen malware bevatten.',
          'U weet niet wie erachter zit of wat er met uw gegevens gebeurt.',
        ],
        tip: 'Installeer nooit apps van onbekende websites. Gebruik alleen officiële app-winkels.',
      },
      {
        h: 'Wanneer is een betaald pakket beter?',
        p: [
          'Wilt u live sport, internationale zenders en een stabiel beeld zonder reclame? Dan is een betaald IPTV abonnement de betere keuze. Bij Omni IPTV zit u niet vast aan een contract en betaalt u alleen voor de periode die u kiest.',
        ],
      },
    ],
    faq: [
      { q: 'Is gratis IPTV legaal?', a: 'Officiële diensten van omroepen en bekende FAST-apps zijn legaal. Onbekende lijsten met betaalde zenders zijn dat meestal niet.' },
      { q: 'Kan ik gratis zenders combineren met mijn abonnement?', a: 'Ja, gebruik gewoon beide apps naast elkaar.' },
    ],
  },
];
