import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Rocket,
  School,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/data/cv";

const icons: Record<IconKey, LucideIcon> = {
  graduation: GraduationCap,
  school: School,
  book: BookOpen,
  rocket: Rocket,
  users: Users,
  heart: HeartHandshake,
};

/** Renders the Lucide icon for a CV data icon key. */
export default function Icon({ name, size = 20 }: { name: IconKey; size?: number }) {
  const C = icons[name];
  return <C size={size} strokeWidth={2} aria-hidden="true" />;
}
