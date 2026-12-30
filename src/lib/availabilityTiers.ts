import type { Locale } from '@/context/LocaleContext';

export type AvailabilityTierKey =
  | '1H-high'
  | '1H-low'
  | '24H'
  | '72H'
  | '240H'
  | '480H'
  | 'unavailable'
  | 'unknown'
  | 'other';

export type TierEmphasis = 'high' | 'medium' | 'muted';

export interface AvailabilityTierMeta {
  key: AvailabilityTierKey;
  emphasis: TierEmphasis;
  rank: number;
  inStock: boolean;
  label: string;
  /** Container classes (background + border) tuned for >= 4.5:1 WCAG AA in light & dark */
  containerClass: string;
  /** Text classes tuned for >= 4.5:1 WCAG AA on containerClass in light & dark */
  textClass: string;
  /** Pill classes for compact standalone badges (e.g., on /monitor) */
  badgeClass: string;
}

export function isAvailabilityInStock(status?: string | null): boolean {
  return Boolean(status && status !== 'unavailable' && status !== 'unknown');
}

export function normalizeAvailabilityTier(status?: string | null): AvailabilityTierKey {
  if (!status || status === 'unknown') return 'unknown';
  switch (status) {
    case '1H-high':
    case '1H-low':
    case '24H':
    case '72H':
    case '240H':
    case '480H':
    case 'unavailable':
      return status;
    default:
      return 'other';
  }
}

export function getAvailabilityTierMeta(
  status?: string | null,
  locale: Locale = 'en'
): AvailabilityTierMeta {
  const key = normalizeAvailabilityTier(status);

  switch (key) {
    case '1H-high':
      return {
        key,
        emphasis: 'high',
        rank: 100,
        inStock: true,
        label: '1H-High',
        containerClass:
          'bg-emerald-50 dark:bg-emerald-500/20 border-emerald-500/70 dark:border-emerald-400/50',
        textClass: 'text-emerald-900 dark:text-emerald-200 font-bold',
        badgeClass:
          'bg-emerald-700 text-white border-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200 dark:border-emerald-400/50 font-bold',
      };
    case '1H-low':
      return {
        key,
        emphasis: 'high',
        rank: 90,
        inStock: true,
        label: '1H-Low',
        containerClass:
          'bg-emerald-50/90 dark:bg-emerald-500/15 border-emerald-400/80 dark:border-emerald-500/40',
        textClass: 'text-emerald-800 dark:text-emerald-300 font-bold',
        badgeClass:
          'bg-emerald-100 text-emerald-900 border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/40 font-semibold',
      };
    case '24H':
      return {
        key,
        emphasis: 'medium',
        rank: 80,
        inStock: true,
        label: '24H',
        containerClass:
          'bg-sky-50 dark:bg-sky-500/15 border-sky-300 dark:border-sky-400/40',
        textClass: 'text-sky-900 dark:text-sky-200 font-semibold',
        badgeClass:
          'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/40 font-semibold',
      };
    case '72H':
      return {
        key,
        emphasis: 'medium',
        rank: 70,
        inStock: true,
        label: '72H',
        containerClass:
          'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-400/40',
        textClass: 'text-amber-900 dark:text-amber-200 font-semibold',
        badgeClass:
          'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/15 dark:text-amber-200 dark:border-amber-400/40 font-semibold',
      };
    case '240H':
      return {
        key,
        emphasis: 'medium',
        rank: 60,
        inStock: true,
        label: '240H',
        containerClass:
          'bg-orange-50 dark:bg-orange-500/15 border-orange-300 dark:border-orange-400/40',
        textClass: 'text-orange-900 dark:text-orange-200 font-semibold',
        badgeClass:
          'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-500/15 dark:text-orange-200 dark:border-orange-400/40 font-semibold',
      };
    case '480H':
      return {
        key,
        emphasis: 'medium',
        rank: 50,
        inStock: true,
        label: '480H',
        containerClass:
          'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-300 dark:border-indigo-400/40',
        textClass: 'text-indigo-900 dark:text-indigo-200 font-semibold',
        badgeClass:
          'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-500/15 dark:text-indigo-200 dark:border-indigo-400/40 font-semibold',
      };
    case 'unavailable':
      return {
        key,
        emphasis: 'muted',
        rank: 1,
        inStock: false,
        label: locale === 'zh-CN' ? '无货' : locale === 'fr' ? 'Rupture' : 'Out',
        containerClass:
          'bg-slate-100/80 dark:bg-zinc-900/70 border-slate-200 dark:border-zinc-800',
        textClass: 'text-slate-700 dark:text-zinc-400 font-medium',
        badgeClass:
          'bg-slate-100 text-slate-700 border-slate-300 dark:bg-zinc-900/80 dark:text-zinc-400 dark:border-zinc-700 font-medium',
      };
    case 'unknown':
      return {
        key,
        emphasis: 'muted',
        rank: 0,
        inStock: false,
        label: '—',
        containerClass:
          'bg-slate-50 dark:bg-zinc-900/50 border-slate-200 dark:border-zinc-800',
        textClass: 'text-slate-600 dark:text-zinc-400 font-medium',
        badgeClass:
          'bg-slate-100 text-slate-700 border-slate-200 dark:bg-zinc-900/60 dark:text-zinc-400 dark:border-zinc-800 font-medium',
      };
    default:
      return {
        key: 'other',
        emphasis: 'medium',
        rank: 40,
        inStock: true,
        label: status || '—',
        containerClass:
          'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-300 dark:border-cyan-400/40',
        textClass: 'text-cyan-900 dark:text-cyan-200 font-semibold',
        badgeClass:
          'bg-cyan-100 text-cyan-900 border-cyan-300 dark:bg-cyan-500/15 dark:text-cyan-200 dark:border-cyan-400/40 font-semibold',
      };
  }
}

export type QueueStatusKey =
  | 'pending'
  | 'running'
  | 'paused'
  | 'completed'
  | 'failed';

export interface QueueStatusMeta {
  badgeClass: string;
  dotClass: string;
  i18nKey: string;
}

export const QUEUE_STATUS_META: Record<QueueStatusKey, QueueStatusMeta> = {
  running: {
    badgeClass:
      'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/40',
    dotClass: 'bg-emerald-600 dark:bg-emerald-400',
    i18nKey: 'queue.status.running',
  },
  pending: {
    badgeClass:
      'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40',
    dotClass: 'bg-amber-600 dark:bg-amber-400',
    i18nKey: 'queue.status.pending',
  },
  paused: {
    badgeClass:
      'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-400/40',
    dotClass: 'bg-orange-600 dark:bg-orange-400',
    i18nKey: 'queue.status.paused',
  },
  completed: {
    badgeClass:
      'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/40',
    dotClass: 'bg-sky-600 dark:bg-sky-400',
    i18nKey: 'queue.status.completed',
  },
  failed: {
    badgeClass:
      'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/40',
    dotClass: 'bg-rose-600 dark:bg-rose-400',
    i18nKey: 'queue.status.failed',
  },
};

export function getQueueStatusMeta(status: string): QueueStatusMeta {
  if (status in QUEUE_STATUS_META) {
    return QUEUE_STATUS_META[status as QueueStatusKey];
  }
  return {
    badgeClass:
      'bg-slate-100 text-slate-800 border-slate-300 dark:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700',
    dotClass: 'bg-slate-500 dark:bg-zinc-400',
    i18nKey: 'queue.status.pending',
  };
}
