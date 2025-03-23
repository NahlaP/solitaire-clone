import { UnitDetails } from "./forms/form";
import { TenantDetails } from "./forms/form";
import { MetaData } from "./forms/form";

export type IUnit = {
    unitLists: (UnitDetails & {
        id: number;
        deliveryManager: string; 
        designManager: string;
        tenant: TenantDetails;
        metaData: MetaData;
        version: number;
        currentVersion: number;})[] | null;
}
