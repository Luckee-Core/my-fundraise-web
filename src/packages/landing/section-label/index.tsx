type LandingSectionLabelProps = {
  number: string;
  label: string;
};

/**
 * Numbered section label for landing sections.
 */
export const LandingSectionLabel = ({ number, label }: LandingSectionLabelProps) => {
  return (
    <p className={styles.root}>
      <span className={styles.number}>{number}</span>
      <span>{label}</span>
    </p>
  );
};

const styles = {
  root: `section-label flex items-center gap-2`,
  number: `text-primary`,
} as const;
