export type TicketStatus = 'Open' | 'In Progress' | 'Closed';

export enum TicketCategory {
    Admin = 'Admin',
    RDDProcess = 'RDD Process',
    Technical = 'Technical',
  }
  
  export enum AdminSubCategory {
    Unit = 'Unit',
    User = 'User',
    Tenants = 'Tenants',
    Companies = 'Companies',
    Categories = 'Categories',
  }
  
  export enum RDDProcessSubCategory {
    Units = 'Units',
  }

//export type ITicket = {
//    id: number;
//    ticketNumber: string;
//    subject: string;
//    ticketType: TicketType | '';
//    subTicketType: string;
//    details: string;
//    issueDate: string;
//    status: 'Open' | 'In-Progress' | 'Closed';
//    comments: string;
//    createdBy: {
//      userId: number;
//      userName: string;
//     role: string;
//   };
//}

export interface ITicket {
    ticketId: string;
    subject: string;
    description: string;
    status: TicketStatus;
    category: TicketCategory;
    subCategory: string;
    unitId?: string;
    submitterId: string;
    submitterName: string;
    assignedToId?: string;
    assignedToName?: string;
    resolution?: string;
    isDeleted: boolean;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    dateSubmitted: string;
    dateClosed?: string;
  }