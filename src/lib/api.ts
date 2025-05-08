import { s } from "@fullcalendar/core/internal-common";
import { form } from "src/theme/core/components/form";
import { IBaseForm, IResponseForm } from "src/types/base";
import { POSTPTLFAPI } from "src/types/ptlf";
import awsAxios, { baseURL } from "src/utils/aws-axios";

export async function getFormInformation(id: string, formNumber: number) {
  const response = await fetch(`${baseURL}/forms/unit/${id}/form/${formNumber}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: "no-cache"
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

/**
 * 
 * @param form JSON DATA TO SUBMIT
 */
export async function saveData(form: Object) {
  try {
    
    const { data } = await awsAxios.post(
      POSTPTLFAPI,
      {
        ...form
      }
    )

    console.log("SERVER RESPONSE",data)

    if ("message" in data) {
      return {
        success: false,
        message: data.message as string,
      }
    } else {
      return {
        success: true,
        message: "Form saved successfully",
      }
    }

  } catch (error) {
    return {
      success: false,
      message: "Failed to save data",
    };
  }
}

/** 
  * 
  * @param id Units ID, must be url encoded
  * @param formId Form ID 1-31
  * @param form JSON DATA TO SUBMIT
  * @param userId User ID of editing user
*/
export async function editData(id: string, formId: number, form: Object, userId: string) {
  try {
    console.log({
      url: `${POSTPTLFAPI}/unit/${id}/form/${formId}`,
      data: {
        ...form,
        updatedBy: userId,
      }
    })
    const { data } = await awsAxios.put(
      `${POSTPTLFAPI}/unit/${id}/form/${formId}`,
      {
        ...form,
        updatedBy: userId,
      }
    )

    if ("message" in data) {
      return {
        success: false,
        message: data.message as string,
      }
    } else {
      return {
        success: true,
        message: "Form saved successfully",
      }
    }

  } catch (error) {
    throw error;
  }
}