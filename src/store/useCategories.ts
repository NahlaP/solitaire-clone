import { Category } from "src/sections/category/view/category-list";
import { CATEGORYAPI, ICategoryListItem } from "src/types/official/category";
import awsAxios from "src/utils/aws-axios";
import { create } from "zustand";

interface CategoryStore {
  categories: Category[];
  fetchCategories: () => Promise<void>;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  fetchCategories: async () => {
    const { data } = await awsAxios.get(CATEGORYAPI);

      const response = data as ICategoryListItem[];

      if (Array.isArray(response) && response.length > 0) {
          const categoryList = response.map((item) => {
            const splitItem = item.GSI1SK.split('#');
            const name = splitItem[1];
            const parent = splitItem[2];
            let parentId = '';

            if (parent !== 'ROOT') {
              parentId = 'CATEGORY#' + splitItem[3];
            }

            return {
              id: item.PK,
              name: name ? name.replace(/_/g, ' ') : '',
              isParent: parent === 'ROOT',
              parentId: parentId,
            };
          })

          set({ categories: categoryList });
      }
  },
}));