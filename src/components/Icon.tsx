import {
  BookOpen,
  BrainCircuit,
  Database,
  GraduationCap,
  HeartHandshake,
  MonitorSmartphone,
  Rocket,
  School,
  Server,
  Users,
  Wrench,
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
  frontend: MonitorSmartphone,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  tools: Wrench,
};

/** Renders the Lucide icon for a CV data icon key. */
export default function Icon({ name, size = 20 }: { name: IconKey; size?: number }) {
  const C = icons[name];
  return <C size={size} strokeWidth={2} aria-hidden="true" />;
}
