import type { LucideProps } from "lucide-react";
import { icons, type IconName } from "@/lib/icons";

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" {...props} />;
}
