import type { BusinessContextSection } from '@/model/business-context';

export type BusinessContextSectionApiRow = {
  id: string;
  userId: string;
  sectionKey: string;
  label: string;
  description: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export const mapBusinessContextSectionFromApiRow = (
  row: BusinessContextSectionApiRow,
): BusinessContextSection => ({
  id: row.id,
  userId: row.userId,
  sectionKey: row.sectionKey,
  label: row.label,
  description: row.description,
  sortOrder: row.sortOrder,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt,
});
