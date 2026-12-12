import {
  BadgeCheck,
  Tractor,
  Store,
  House,
  HouseWifi,
  Hotel,
  Building2,
  BedDouble,
  Cctv,
  ClipboardList,
  Clock,
  Factory,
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
  Tractor,
  Store,
  House,
  HouseWifi,
  Hotel,
  Building2,
  BedDouble,
  Cctv,
  ClipboardList,
  Clock,
  Factory,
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

/** Icône de chaque secteur d'intervention (maisons, maisons intelligentes, industrie). */
export const sectorIcons = {
  home: "House",
  smart: "HouseWifi",
  industrial: "Factory",
} as const satisfies Record<"home" | "smart" | "industrial", IconName>;

export const sectorKeys = ["home", "smart", "industrial"] as const;
