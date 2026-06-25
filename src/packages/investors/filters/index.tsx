'use client';

type Props = {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
};

export const InvestorsFilters = (props: Props) => {
  const { searchTerm, onSearchTermChange } = props;

  return (
    <div className={styles.wrap}>
      <label className={styles.label} htmlFor="investors-search">
        Search
      </label>
      <input
        id="investors-search"
        type="search"
        className={styles.input}
        placeholder="Name or website…"
        value={searchTerm}
        onChange={(e) => {
          onSearchTermChange(e.target.value);
        }}
      />
    </div>
  );
};

const styles = {
  wrap: `
    mb-4 flex flex-col gap-1 sm:max-w-md
  `,
  label: `
    text-xs font-medium text-gray-600
  `,
  input: `
    rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900
    placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
  `,
};
