export default interface ITicket {
    PK: string;
    SK: string;
    entityType: string;
    ticketType: string;
    priority: string;
    subject: string;
    description: string;
    requestorPK: string;
    requestorDetails: {
        userID: string;
        firstName: string;
        lastName: string;
        initials: string;
        address: string;
        email: string;
        phone: string;
        role: string;
    };
    tenantPK: string;
    tenantDetails: { retailerGroup: string; parentCompany: string; shop: string; address: string; };
    unitPK: string;
    unitDetails: { unitNumber: string; area: number; floor: string; zone: string; };
    rddPK: string;
    rddDetails: {
        userID: string;
        firstName: string;
        lastName: string;
        initials: string;
        address: string;
        email: string;
        phone: string;
        role: string;
    };
    rddLeadPK: string;
    rddLeadDetails: {
        userID: string;
        firstName: string;
        lastName: string;
        initials: string;
        address: string;
        email: string;
        phone: string;
        role: string;
    };
    carPK: string;
    carDetails: {
        userID: string;
        firstName: string;
        lastName: string;
        initials: string;
        address: string;
        email: string;
        phone: string;
        role: string;
    };
    smtPK: string;
    smtDetails: {
        userID: string;
        firstName: string;
        lastName: string;
        initials: string;
        address: string;
        email: string;
        phone: string;
        role: string;
    };
    isApproved: boolean;
    recordStatus: string;
    metaData: {
        dateCreated: Date;
        dateUpdated: Date;
        createdBy: string;
        updatedBy: string;
    };
    isDeleted: boolean;
}

