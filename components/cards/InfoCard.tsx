'use client';

import { motion } from 'framer-motion';
import {
  Eye,
  Heart,
  Award,
  Users,
  Building2,
  Zap,
  Target,
  Store,
  Factory,
  Tractor,
  Clock,
  FileCheck,
  Shield,
  BadgeCheck,
  ClipboardList,
  FileText,
  HardHat,
  CheckCircle,
  Package,
  BookOpen,
  Route,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  eye: Eye,
  heart: Heart,
  award: Award,
  users: Users,
  building: Building2,
  zap: Zap,
  target: Target,
  store: Store,
  factory: Factory,
  tractor: Tractor,
  bookopen: BookOpen,
  route: Route,
  clock: Clock,
  filecheck: FileCheck,
  shield: Shield,
  badge: BadgeCheck,
  clipboard: ClipboardList,
  filetext: FileText,
  hardhat: HardHat,
  checkcircle: CheckCircle,
  package: Package,
};

interface InfoCardProps {
  title: string;
  description: string;
  iconName?: string;
  delay?: number;
  variant?: 'default' | 'bordered' | 'gradient';
}

export function InfoCard({
  title,
  description,
  iconName,
  delay = 0,
  variant = 'default',
}: InfoCardProps) {
  const Icon = iconName ? ICON_MAP[iconName] : null;

  const variants = {
    default:
      'border border-steel-200 bg-white hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5',
    bordered:
      'border-2 border-steel-200 bg-white hover:border-accent',
    gradient:
      'bg-gradient-to-br from-white to-steel-50 border border-steel-200 hover:shadow-xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className={`group rounded-2xl p-6 transition-all duration-300 ${variants[variant]}`}
    >
      {Icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light text-accent shadow-md transition-transform group-hover:scale-110">
          <Icon className="h-7 w-7" />
        </div>
      )}
      <h3 className="text-lg font-bold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-steel-600">{description}</p>
    </motion.div>
  );
}
