interface PageContainerProps {
  children: React.ReactNode;
  /** `default` = max-w-6xl (dashboard, community). `wide` = max-w-7xl (matches the header and the Qur'an reader). */
  width?: 'default' | 'wide';
  className?: string;
}

const WIDTHS = {
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
} as const;

/** Centered, padded page column. The root layout no longer wraps pages, so full-bleed sections (like the Qur'an hero) can exist. */
export default function PageContainer({ children, width = 'default', className = '' }: PageContainerProps) {
  return (
    <div className={`${WIDTHS[width]} mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
  );
}
