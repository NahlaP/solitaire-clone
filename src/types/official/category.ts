export const CATEGORYAPI = "/categories" as const;

export interface ICategoryListItem {
  GSI1PK: string;
  SK: string;
  isDeleted: boolean;
  PK: string;
  GSI1SK: string;
}

export interface ICategory {
  categoryId: string;
  categoryName: string;
  formattedName: string;
  parentCategoryId: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
  GSI1SK: string;
  GSI1PK: string;
  PK: string;
  SK: string;
}

export interface ICreateCategory {
  categoryName: string;
  parentCategoryId: string;
  userId: string;
}