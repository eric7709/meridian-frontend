import { getPostIcon, isHeadPost } from '@/features/prefect';

export const GOLD = '#F5B301';
export const GOLD_DARK = '#B7791F';

interface PrefectMarkProps {
  title: string;
  size?: number;
  /** Colour for non-head icons, so the mark suits light and dark backgrounds. */
  color?: string;
  className?: string;
}

/** Gold, filled crown for Head Boy / Head Girl; the post's own icon for every other prefect post. */
export default function PrefectMark({ title, size = 14, color = 'currentColor', className }: PrefectMarkProps) {
  const Icon = getPostIcon(title);
  if (isHeadPost(title)) {
    return (
      <Icon
        size={size}
        aria-hidden="true"
        className={className}
        fill={GOLD}
        stroke={GOLD_DARK}
        strokeWidth={1.6}
        style={{ filter: 'drop-shadow(0 1px 1px rgba(120,80,0,0.35))' }}
      />
    );
  }
  return <Icon size={size} aria-hidden="true" className={className} color={color} />;
}
