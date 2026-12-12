import {
  Activity,
  CalendarCheck,
  Droplets,
  Ear,
  Flower2,
  HeartPulse,
  Mic,
  Moon,
  RefreshCw,
  Ruler,
  Scan,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Thermometer,
  UserRound,
  Wind,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const MAP: Record<string, ComponentType<LucideProps>> = {
  droplets: Droplets,
  thermo: Thermometer,
  mic: Mic,
  ear: Ear,
  flower: Flower2,
  spin: RefreshCw,
  moon: Moon,
  ruler: Ruler,
  scissors: Scissors,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  shield: ShieldCheck,
  heart: HeartPulse,
  scan: Scan,
  wind: Wind,
  calendar: CalendarCheck,
  user: UserRound,
  activity: Activity,
};

export default function ServiceIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = MAP[name] ?? Activity;
  return <Icon {...props} />;
}
