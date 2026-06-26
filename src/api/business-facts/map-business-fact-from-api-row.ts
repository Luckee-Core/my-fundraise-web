import type { BusinessFact } from '@/model/business-context';

export type BusinessFactApiRow = {
  id: string;
  userId: string;
  sectionId: string;
  factKey: string;
  factValue: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export const mapBusinessFactFromApiRow = (row: BusinessFactApiRow): BusinessFact => ({
  id: row.id,
  userId: row.userId,
  sectionId: row.sectionId,
  factKey: row.factKey,
  factValue: row.factValue,
  sortOrder: row.sortOrder,
  createdAt: row.createdAt,
  updatedAt: row.updatedAt,
});
