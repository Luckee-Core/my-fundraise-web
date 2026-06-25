'use client';

type InvestorDetailHeaderOverflowMenuProps = {
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
};

/**
 * Kebab actions for the investor detail header (edit / delete).
 */
export const InvestorDetailHeaderOverflowMenu = (props: InvestorDetailHeaderOverflowMenuProps) => {
  const { onEdit, onDelete, onClose } = props;

  return (
    <div className={styles.menu} role="menu">
      <button
        type="button"
        className={styles.item}
        role="menuitem"
        onClick={() => {
          onEdit();
          onClose();
        }}
      >
        Edit
      </button>
      <button
        type="button"
        className={styles.itemDanger}
        role="menuitem"
        onClick={() => {
          onDelete();
          onClose();
        }}
      >
        Delete
      </button>
    </div>
  );
};

const styles = {
  menu: `
    absolute right-0 top-full z-50 mt-1 w-44 rounded-md border border-gray-200 bg-white py-1 shadow-lg
  `,
  item: `
    w-full px-3 py-2 text-left text-sm text-gray-800
    hover:bg-gray-50
  `,
  itemDanger: `
    w-full px-3 py-2 text-left text-sm text-red-700
    hover:bg-red-50
  `,
};
