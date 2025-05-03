import { Company } from "src/sections/company/company-dialog";
import { COMPANYAPI, extractCompanyData, ICompanyList } from "src/types/official/company";
import awsAxios from "src/utils/aws-axios";
import { create } from "zustand";

interface CompanyStore {
  companies: Company[],
  fetchComapanies: () => Promise<void>,
}

export const useCompaniesStore = create<CompanyStore>((set) => ({
  companies: [],
  fetchComapanies: async () => {
    try {
      const { data }= await awsAxios.get(COMPANYAPI);

      const response = data as ICompanyList[];

      if (Array.isArray(response)) {
        const transformedCompanies: Company[] = response.map((item) => {
            const parsedData = extractCompanyData(item.GSI1SK);

            return {
              id: item.PK, // Use the primary key as the unique identifier
              name: parsedData.name, // Extracted name
              isParentCompany: parsedData.type === 'PARENT', // Determine if it's a parent company
              isOrphan: parsedData.type === 'ORPHAN', // Determine if it's an orphan
              parentCompanyId: parsedData.parentId || '', // Extract parent company ID or set to empty
            };
          });

        set({ companies: transformedCompanies });
      }


      // set({ companies: response.data });
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  },
}))