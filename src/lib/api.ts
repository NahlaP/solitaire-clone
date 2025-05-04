import { form } from "src/theme/core/components/form";
import { IBaseForm, IResponseForm } from "src/types/base";
import { baseURL } from "src/utils/aws-axios";

export async function getFormInformation(id: string, formNumber: number) {
  const response = await fetch(`${baseURL}/forms/unit/${id}/form/${formNumber}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();

  return data;
}

export async function setBaseData(id: string, formId: number):Promise<IBaseForm> {
  const response = await fetch(`${baseURL}/forms/unit/${id}/form/${1}`, {
    method: "GET",
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }

  const result = await response.json() as IResponseForm;

  return {
    unitId: result.unitId,
    formId: formId,
    unitNumber: result.unitNumber,
    shopName: result.shopName,
    floor: result.floor,
    deliveryId: result.deliveryId,
    deliveryFirstName: result.deliveryFirstName,
    deliveryLastName: result.deliveryLastName,
    deliveryInitials: result.deliveryInitials,
    deliveryEmail: result.deliveryEmail,
    designerId: result.designerId,
    designerFirstName: result.designerFirstName,
    designerLastName: result.designerLastName,
    designerInitials: result.designerInitials,
    designerEmail: result.designerEmail,
    tarId: result.tarId,
    tarFirstName: result.tarFirstName,
    tarLastName: result.tarLastName,
    tarInitials: result.tarInitials,
    tarEmail: result.tarEmail,
    companyId: result.companyId,
    companyName: result.companyName,
    parentCompanyId: result.parentCompanyId,
    parentCompanyName: result.parentCompanyName,
    statusId: result.statusId,
    createdBy: result.createdBy,
    estimatedTradeDate: result.estimatedTradeDate,
    categoryId: result.categoryId,
    categoryName: result.categoryName,
    subcategoryId: result.subcategoryId,
    subcategoryName: result.subcategoryName,
    carContact: result.carContact,
    carFirstName: result.carFirstName,
    carLastName: result.carLastName,
    carEmail: result.carEmail,
    zone: result.zone || "",
    carId: result.carId
  };
}