import React from 'react';
import { useLocale, type Locale } from '@/context/LocaleContext';
import { getAvailabilityTierMeta } from '@/lib/availabilityTiers';

export interface AvailabilityBadgeProps {
  availability?: string | null;
  locale?: Locale;
  className?: string;
  showPrefix?: React.ReactNode;
}

export const AvailabilityBadge: React.FC<AvailabilityBadgeProps> = ({
  availability,
  locale: localeProp,
  className = '',
  showPrefix,
}) => {
  const { locale: contextLocale } = useLocale();
  const meta = getAvailabilityTierMeta(availability, localeProp || contextLocale);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] leading-tight whitespace-nowrap ${meta.badgeClass} ${className}`.trim()}
    >
      {showPrefix}
      <span className="font-mono">{meta.label}</span>
    </span>
  );
};

export type SemanticTone = 'success' | 'warning' | 'danger' | 'info' | 'muted';

const TONE_CLASSES: Record<SemanticTone, string> = {
  success:
    'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/40',
  warning:
    'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40',
  danger:
    'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/40',
  info:
    'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/40',
  muted:
    'bg-slate-100 text-slate-700 border-slate-300 dark:bg-zinc-800/80 dark:text-zinc-300 dark:border-zinc-700',
};

export interface StatusBadgeProps {
  tone: SemanticTone;
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  tone,
  children,
  className = '',
  title,
}) => (
  <span
    title={title}
    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold leading-tight whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`.trim()}
  >
    {children}
  </span>
);
