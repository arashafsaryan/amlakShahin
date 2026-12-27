import {
  Building2,
  Building,
  Home,
  House,
  Map as MapIcon,
  Store,
  Handshake,
  KeyRound,
  TrendingUp,
  BadgeCheck,
  ShieldCheck,
  Scale,
  Target,
  HeartHandshake,
  Lightbulb
} from 'lucide-react';

export const ICONS = {
  'building-2': Building2,
  building: Building,
  home: Home,
  house: House,
  map: MapIcon,
  store: Store,
  handshake: Handshake,
  key: KeyRound,
  trending: TrendingUp,
  'badge-check': BadgeCheck,
  'shield-check': ShieldCheck,
  scale: Scale,
  target: Target,
  'heart-handshake': HeartHandshake,
  lightbulb: Lightbulb
};

export function getIcon(name) {
  return ICONS[name] || Building2;
}
