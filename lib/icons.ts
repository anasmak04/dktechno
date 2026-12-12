import {
  BadgeCheck,
  Cctv,
  ClipboardList,
  Clock,
  HardHat,
  Headset,
  Network,
  Phone,
  ShieldCheck,
  Snowflake,
  SolarPanel,
  Tag,
  Users,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** Correspondance nom d'icône (utilisé dans site-config) → composant lucide. */
export const icons = {
  BadgeCheck,
  Cctv,
  ClipboardList,
  Clock,
  HardHat,
  Headset,
  Network,
  Phone,
  ShieldCheck,
  Snowflake,
  SolarPanel,
  Tag,
  Users,
  Waves,
  Wrench,
  Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
