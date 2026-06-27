import { LANDING_BRAND_NAME } from '../content/landing-content';

type LandingBrandMarkProps = {
  className?: string;
};

/**
 * Landing page brand mark (text logo).
 */
export const LandingBrandMark = ({ className }: LandingBrandMarkProps) => {
  return (
    <span className={className ?? styles.mark}>
      {LANDING_BRAND_NAME}
    </span>
  );
};

const styles = {
  mark: `text-sm font-semibold tracking-tight`,
};
