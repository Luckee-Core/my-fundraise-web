import { BrandLogo } from '@/components/brand-logo';
import { LANDING_BRAND_NAME } from '../content/landing-content';

type LandingBrandMarkProps = {
  href?: string;
};

/**
 * Landing brand mark — Luckee lightning logo, product name, "A Luckee app".
 */
export const LandingBrandMark = ({ href = '#top' }: LandingBrandMarkProps) => {
  return (
    <a href={href} className={styles.root}>
      <BrandLogo className={styles.logo} />
      <span className={styles.textBlock}>
        <span className={styles.name}>{LANDING_BRAND_NAME}</span>
        <span className={styles.sub}>A Luckee app</span>
      </span>
    </a>
  );
};

const styles = {
  root: `flex cursor-pointer items-center gap-2.5`,
  logo: `h-8 w-auto shrink-0 text-primary`,
  textBlock: `flex min-w-0 flex-col leading-tight`,
  name: `text-[15px] font-semibold tracking-tight`,
  sub: `text-[11px] text-muted-foreground`,
} as const;
