// import { IForm03 } from './forms/form03';

// export type PtlfDashboard = {
//   unitDetailsWidget: {
//     carContact: string;
//     companyId: string;
//     formId: number;
//     carFirstName: string;
//     updatedBy: string;
//     isDeleted: boolean;
//     tarFirstName: string;
//     designerId: string;
//     createdBy: string;
//     deliveryFirstName: string;
//     shopName: string;
//     designerInitials: string;
//     isOffline?: boolean;
//     designerFirstName: string;
//     parentCompanyId: string;
//     rddLeadInitials: string;
//     tarLastName: string;
//     subcategoryId: string;
//     rddLeadFirstName: string;
//     createdAt: string;
//     floor: string;
//     uploads: any[];
//     tarContact: string;
//     carEmail: string;
//     designerEmail: string;
//     deliveryEmail: string;
//     mepFirstName: string;
//     PK: string;
//     mepEmail: string;
//     createdByName: string;
//     categoryName: string;
//     customFields: Record<string, any>;
//     subcategoryName: string;
//     unitId: string;
//     deliveryContact: string;
//     mepLastName: string;
//     tarInitials: string;
//     deliveryId: string;
//     deliveryInitials: string;
//     formFields: {
//       buildingOpeningDate: string;
//       dateIssued: string;
//       conceptDesignDate: string;
//       permittedUse: string;
//       handOverDate: string;
//       approvedLeasingName: string;
//       estimatedOpeningDate: string;
//       leasingAdminName: string;
//       Term: string;
//       detailedDesignDate: string;
//       commencementDate: string;
//       dateContacted: string;
//       leaseExpiryDate: string;
//       notifiedBy: string;
//       contactPerson1: string;
//       fitOutPeriodDays: number;
//     };
//     mepId: string;
//     categoryId: string;
//     rddLeadLastName: string;
//     mepInitials: string;
//     'GSI-Units-SK': string;
//     designerContact: string;
//     rddLeadId: string;
//     deliveryLastName: string;
//     carLastName: string;
//     version: number;
//     rddLeadEmail: string;
//     companyName: string;
//     unitNumber: string;
//     tarEmail: string;
//     zone: string;
//     updatedByName: string;
//     designerLastName: string;
//     statusId: number;
//     estimatedTradeDate: string;
//     mepContact: string;
//     updatedAt: string;
//     'GSI-Units-PK': string;
//     rddLeadContact: string;
//     tarId: string;
//     carId: string;
//     parentCompanyName: string;
//     SK: string;
//   };
//   milestoneWidget: IForm03 | null;
//   rddFlowWidget: Array<{
//     formId: number;
//     name: string;
//     isActive: boolean;
//     isApproved: boolean;
//     statusId?: number;
//     statusName?: string;
//     submitterStatus: string;
//     submitterTask: string;
//     reviewerStatus: string;
//     reviewerTask: string;
//     prerequisites: number[];
//   }>;
//   tasksWidget: {
//     tasks: Array<{
//       formId: number;
//       formName: string;
//       status: string;
//       task: string;
//       assignedTo: string[];
//       taskType: string;
//     }>;
//   };
//   summary: {
//     totalForms: number;
//     activeForms: number;
//     approvedForms: number;
//     pendingForms: number;
//   };
// };




import { IForm03 } from './forms/form03';

export type PtlfDashboard = {
  unitDetailsWidget: {
    carContact: string;
    companyId: string;
    formId: number;
    carFirstName: string;
    updatedBy: string;
    isDeleted: boolean;
    tarFirstName: string;
    designerId: string;
    createdBy: string;
    deliveryFirstName: string;
    shopName: string;
    designerInitials: string;
    isOffline?: boolean;
    designerFirstName: string;
    parentCompanyId: string;
    rddLeadInitials: string;
    tarLastName: string;
    subcategoryId: string;
    rddLeadFirstName: string;
    createdAt: string;
    floor: string;
    uploads: any[];
    tarContact: string;
    carEmail: string;
    designerEmail: string;
    deliveryEmail: string;
    mepFirstName: string;
    PK: string;
    mepEmail: string;
    createdByName: string;
    categoryName: string;
    customFields: Record<string, any>;
    subcategoryName: string;

// new
  parentCategoryId?: string;
    parentCategoryName?: string;


    unitId: string;
    deliveryContact: string;
    mepLastName: string;
    tarInitials: string;
    deliveryId: string;
    deliveryInitials: string;
    formFields: {
      buildingOpeningDate: string;
      dateIssued: string;
      conceptDesignDate: string;
      permittedUse: string;
      handOverDate: string;
      approvedLeasingName: string;
      estimatedOpeningDate: string;
      leasingAdminName: string;
      Term: string;
      detailedDesignDate: string;
      commencementDate: string;
      dateContacted: string;
      leaseExpiryDate: string;
      notifiedBy: string;
      contactPerson1: string;
      fitOutPeriodDays: number;
    };
    mepId: string;
    categoryId: string;
    rddLeadLastName: string;
    mepInitials: string;
    'GSI-Units-SK': string;
    designerContact: string;
    rddLeadId: string;
    deliveryLastName: string;
    carLastName: string;
    version: number;
    rddLeadEmail: string;
    companyName: string;
    unitNumber: string;
    tarEmail: string;
    zone: string;
    updatedByName: string;
    designerLastName: string;
    statusId: number;
    estimatedTradeDate: string;
    mepContact: string;
    updatedAt: string;
    'GSI-Units-PK': string;
    rddLeadContact: string;
    tarId: string;
    carId: string;
    parentCompanyName: string;
    SK: string;
  };
  milestoneWidget: IForm03 | null;
  rddFlowWidget: Array<{
    formId: number;
    name: string;
    isActive: boolean;
    isApproved: boolean;
    statusId?: number;
    statusName?: string;
    submitterStatus: string;
    submitterTask: string;
    reviewerStatus: string;
    reviewerTask: string;
    prerequisites: number[];
  }>;
  tasksWidget: {
    tasks: Array<{
      formId: number;
      formName: string;
      status: string;
      task: string;
      assignedTo: string[];
      taskType: string;
    }>;
  };
  summary: {
    totalForms: number;
    activeForms: number;
    approvedForms: number;
    pendingForms: number;
  };
};

