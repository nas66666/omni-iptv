// Feature icons map to lucide names in components/Icon.jsx.
const std = [
  { icon: 'Gem', text: 'HD/Full HD' },
  { icon: 'Monitor', text: '15.000+ zenders' },
  { icon: 'ListVideo', text: '50.000+ films en series' },
  { icon: 'CircleCheck', text: 'Zenders terugkijken' },
  { icon: 'Star', text: '99% uptime, snel en stabiel' },
  { icon: 'Headphones', text: '24/7 ondersteuning' },
];
const ultra = [
  { icon: 'Gem', text: 'UHD/4K' },
  { icon: 'Monitor', text: '17.000+ zenders' },
  { icon: 'ListVideo', text: '100.000+ films en series' },
  { icon: 'Star', text: '99% uptime, snel en stabiel' },
  { icon: 'CircleCheck', text: 'Zenders terugkijken' },
  { icon: 'Headphones', text: '24/7 ondersteuning' },
];

export const standardPlans = [
  { id: 'std-12', tier: 'PREMIUM IPTV', duration: '1 Jaar', price: 50, highlighted: true, features: std },
  { id: 'std-3', tier: 'PREMIUM IPTV', duration: '3 Maanden', price: 25, features: std },
  { id: 'std-6', tier: 'PREMIUM IPTV', duration: '6 Maanden', price: 35, features: std },
];

export const ultraPlans = [
  { id: 'ultra-6', tier: 'Diamond 4K IPTV', duration: '6 Maanden', price: 45, features: ultra },
  { id: 'ultra-12', tier: 'Diamond 4K IPTV', duration: '1 Jaar', price: 75, highlighted: true, bonus: '+1 maand gratis', features: ultra },
  { id: 'ultra-24', tier: 'Diamond 4K IPTV', duration: '2 Jaar', price: 120, features: ultra },
];
