export enum TicketType {
    Admin = 'Admin',
    RDDProcess = 'RDD Process',
    Technical = 'Technical',
  }
  
  export enum AdminSubType {
    Unit = 'Unit',
    User = 'User',
    Tenants = 'Tenants',
    Companies = 'Companies',
    Categories = 'Categories',
  }
  
  export enum RDDProcessSubType {
    Units = 'Units',
  }

export type ITicket = {
    id: number;
    ticketNumber: string;
    subject: string;
    ticketType: TicketType | '';
    subTicketType: string;
    details: string;
    issueDate: string;
    status: 'Submitted' | 'In-Progress' | 'Closed';
    comments: string;
    createdBy: {
      userId: number;
      userName: string;
      role: string;
    };
}

