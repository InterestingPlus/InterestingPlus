import {
  FileCheck2,
  Globe,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Monitor,
  MonitorPlay,
  PhoneCall,
  RefreshCw,
  Rocket,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Monitor,
  Workflow,
  Sparkles,
  Server,
  Wrench,
  Layers,
  PhoneCall,
  FileCheck2,
  MonitorPlay,
  Rocket,
  ShieldCheck,
  RefreshCw,
  Shield,
  LifeBuoy,
};

export function getIconByName(name: string): LucideIcon {
  return ICON_MAP[name] ?? Globe;
}
