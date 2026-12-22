import { useEffect, useState } from 'react';
import Hero from '../components/Hero.jsx';
import PosterRow from '../components/PosterRow.jsx';
import FeatureStrip from '../components/FeatureStrip.jsx';
import DevicePreview from '../components/DevicePreview.jsx';
import TrustSection from '../components/TrustSection.jsx';
import WarningNotice from '../components/WarningNotice.jsx';
import PricingSection from '../components/PricingSection.jsx';
import ComparisonTable from '../components/ComparisonTable.jsx';
import ChooseProvider from '../components/ChooseProvider.jsx';
import RedBand from '../components/RedBand.jsx';
import GuidesCarousel from '../components/GuidesCarousel.jsx';
import BlogGrid from '../components/BlogGrid.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import CheckoutModal from '../components/CheckoutModal.jsx';
import { standardPlans, ultraPlans } from '../data/plans.js';
import useSeo from '../lib/useSeo.js';

export default function Home() {
  const [selected, setSelected] = useState(null);
  useSeo(
    'IPTV Kopen bij de beste IPTV aanbieders Nederland | Omni IPTV',
    'IPTV kopen bij Omni IPTV: Premium en Diamond 4K IPTV abonnement met 17.000+ zenders en 100.000+ films en series. Snelle levering, geen contract, 24/7 support in Nederland en België.'
  );

  // Scroll to "/#section" after arriving from another page.
  useEffect(() => {
    if (!window.location.hash) return;
    const t = setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
        <main>
          <Hero />
          <PosterRow />
          <FeatureStrip />
          <DevicePreview />
          <TrustSection />
          <WarningNotice />
          <PricingSection
            id="pricing"
            title="Premium IPTV Abonnement"
            subtitle="IPTV kopen doe je met het complete IPTV Nederland abonnement"
            intro="Premium is ons meest gekozen IPTV abonnement. U krijgt alle live zenders, sport en de complete film- en seriebibliotheek in scherpe Full HD, op dezelfde stabiele servers als onze duurdere pakketten. Kijkt u op een HD- of Full HD-scherm? Dan is Premium de slimste keuze: u betaalt alleen voor de beeldkwaliteit die uw tv echt laat zien."
            plans={standardPlans}
            onSelect={setSelected}
          />
          <PricingSection
            id="ultra"
            title="Diamond 4K IPTV Abonnement"
            subtitle="IPTV kopen doe je met het complete IPTV Nederland abonnement"
            intro="Kijkt u op een 4K-scherm, of wilt u dat uw beeld ook tijdens de drukste wedstrijden stabiel blijft? Kies dan Diamond 4K IPTV. U krijgt voorrang op onze snelste servers, toegang tot de 4K/UHD-bibliotheek en klantenservice met voorrang. Na uw bestelling ontvangt u uw inloggegevens meestal binnen een uur per e-mail."
            plans={ultraPlans}
            onSelect={setSelected}
          />
          <ComparisonTable />
          <ChooseProvider />
          <RedBand />
          <GuidesCarousel />
          <BlogGrid />
          <FaqAccordion />
        </main>
      {selected && <CheckoutModal selection={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
