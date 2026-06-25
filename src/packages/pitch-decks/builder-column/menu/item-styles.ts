/**
 * Shared Tailwind classes for Pitch Deck Studio overflow menu rows (title + description).
 */
export const menuItemStyles = {
  item: `
    block w-full px-3 py-2.5 text-left transition-colors hover:bg-gray-50
    disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white
  `,
  itemTitle: `block text-sm font-semibold text-gray-900`,
  itemDesc: `mt-0.5 block text-xs leading-snug text-gray-500`,
} as const;
