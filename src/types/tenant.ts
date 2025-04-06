import { TenantDetails } from "./forms/form";

export type ITenant = {
    parentCompany: string;
    company: string;
    address: string;
    leasingContactName1: string;
    leasingContactDesignation1: string;
    leasingContactNumber1: string;
    leasingContactEmail1: string;
    leasingContactName2: string;
    leasingContactDesignation2: string;
    leasingContactNumber2: string;
    leasingContactEmail2: string;
    officeAddress: string;
    status: string;
}