type LandingSectionLabelProps = {
  number: string;
  label: string;
};

/**
 * Section kicker with number and label.
 */
export const LandingSectionLabel = ({ number, label }: LandingSectionLabelProps) => {
  return (
    <p className={styles.label}>
      <span className={styles.number}>{number}</span>
      <span>{label}</span>
    </p>
  );
};

const styles = {
  label: `section-label flex items-center gap-3`,
  number: `text-primary font-semibold`,
};
