import {
  Rocket, Monitor, Headset, Ban, ReceiptText, CalendarX, Laugh, Film, ShoppingCart, MonitorUp, Smile,
  UserRound, Smartphone, Tv, Cast, Wifi, Gem, ListVideo, CircleCheck, Star, Headphones, CircleHelp,
  BookOpen, Package, Radio, CirclePlay, Box, HardDrive, Wrench, TriangleAlert, Satellite, Gift,
} from 'lucide-react';

const map = {
  Rocket, Monitor, Headset, Ban, ReceiptText, CalendarX, Laugh, Film, ShoppingCart, MonitorUp, Smile,
  UserRound, Smartphone, Tv, Cast, Wifi, Gem, ListVideo, CircleCheck, Star, Headphones,
  BookOpen, Package, Radio, CirclePlay, Box, HardDrive, Wrench, TriangleAlert, Satellite, Gift,
};

// Resolves icon names stored in src/data as strings. Add new icons to the map above.
export default function Icon({ name, ...props }) {
  const Cmp = map[name] ?? CircleHelp;
  return <Cmp aria-hidden="true" {...props} />;
}
