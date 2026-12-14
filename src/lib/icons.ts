import {
  Activity,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  ChartLine,
  Compass,
  EyeOff,
  Factory,
  Filter,
  Funnel,
  Gauge,
  Gem,
  GraduationCap,
  Hand,
  Handshake,
  Layers,
  Magnet,
  Map,
  Megaphone,
  Rocket,
  Search,
  ShoppingBag,
  Shuffle,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export const icons: Record<string, LucideIcon> = {
  compass: Compass,
  megaphone: Megaphone,
  target: Target,
  trending: TrendingUp,
  bot: Bot,
  "eye-off": EyeOff,
  filter: Filter,
  activity: Activity,
  shuffle: Shuffle,
  chart: ChartLine,
  hand: Hand,
  rocket: Rocket,
  sparkles: Sparkles,
  users: Users,
};

export const industryIcons: Record<string, LucideIcon> = {
  "real-estate": Building2,
  education: GraduationCap,
  "msme-manufacturing": Factory,
  "d2c-ecommerce": ShoppingBag,
  "professional-services": Briefcase,
};

export const stageIcons: LucideIcon[] = [Search, Gem, Magnet, Funnel, TrendingUp];
export const approachIcons: LucideIcon[] = [Search, Map, Layers, Gauge];
export const whyIcons: LucideIcon[] = [Target, Briefcase, Layers, BarChart3, Sparkles, Handshake];
