export const CATEGORYAPI = "/categories" as const;

export interface ICategory {
  categoryId: string;
  categoryName: string;
  formattedName: string;
  parentCategoryId: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  createdBy: string;
  updatedBy: string;
}