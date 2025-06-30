import { s } from '@fullcalendar/core/internal-common';
import axios from 'axios';
import { arrayLast } from 'embla-carousel/components/utils';
import { revalidatePath } from 'next/cache';
import { form } from 'src/theme/core/components/form';
import { IBaseForm, IResponseForm, IUpload, IUploadUrl } from 'src/types/base';
import { POSTPTLFAPI } from 'src/types/ptlf';
import { IAddSignature } from 'src/types/signature';
import awsAxios, { baseURL } from 'src/utils/aws-axios';

export async function getFormInformation(id: string, formNumber: number) {
  const response = await fetch(`${baseURL}/forms/unit/${id}/form/${formNumber}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-cache',
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();

  return data;
}

export async function setBaseData(id: string, formId: number): Promise<IBaseForm> {
  const response = await fetch(`${baseURL}/forms/unit/${id}/form/${1}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }

  const result = (await response.json()) as IResponseForm;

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
    zone: result.zone || '',
    carId: result.carId,
    createdByName: result.createdByName,
    updatedByName: result.updatedByName,
    userName: result.userName,
    uploads: result.uploads || [],
  };
}

export interface IUploadForm {
  field: string;
  file: File;
}

/**
 *
 * @param form JSON DATA TO SUBMIT
 */
export async function saveData(
  form: Record<string, any>,
  uploads?: IUploadForm[],
  removeFiles?: string[],
  singatures?: IAddSignature[],
  removeSignatures?: string[]
) {
  try {
    const uploadList =
      uploads?.map((upload) => ({
        field: upload.field,
        fileName: upload.file.name,
      })) || [];

    const payload: any = {
      ...form,
    };
    if (uploadList.length > 0) {
      payload.uploads = [
        // ...payload.uploads,
        // ...(payload.uploads || []),
        ...uploadList,
      ];
    } else {
    }

    if (removeFiles && removeFiles.length > 0) {
      payload.signatureDeleteList = removeFiles;
    }

    if (singatures && singatures.length > 0) {
      payload.signatures = singatures;
    }

    console.log('Create DATA PAYLOAD:', payload);

    const { data } = await awsAxios.post(POSTPTLFAPI, payload);

    console.log('Server Resonse FORM API CREATE FORM', data);

    if ('message' in data) {
      return {
        success: false,
        message: data.message as string,
      };
    } else {
      // revalidatePath(`/unit/${encodeURIComponent(form.unitId)}`);

      if (Array.isArray(data.uploadUrls) && data.uploadUrls.length > 0 && uploads) {
        const uploadUrls: IUploadUrl[] = data.uploadUrls;
        const uploadData = await Promise.all(
          uploadUrls.map((upload) => {
            const uploadUrl = upload.uploadUrl;
            const file = uploads.find((file) => file.file.name === upload.fileName)?.file;
            if (!file) {
              throw new Error(`File not found for field: ${upload.field}`);
            }
            console.log(file.name, 'uploadUrl', uploadUrl);
            return axios.put(uploadUrl, file, {
              headers: {
                'Content-Type': file.type,
              },
            });
          })
        );

        console.log('AWS Response', uploadData);
      }

      return {
        success: true,
        message: 'Form saved successfully',
      };
    }
  } catch (error) {
    console.error('Error saving data', error);
    return {
      success: false,
      message: 'Failed to save data',
    };
  }
}

/**
 *
 * @param id Units ID, must be url encoded
 * @param formId Form ID 1-31
 * @param form JSON DATA TO SUBMIT
 * @param userId User ID of editing user
 * @param uploads List of files to upload
 * @param removeFiles List of files to remove (KEY FROM AWS S3)
 */
export async function editData(
  id: string,
  formId: number,
  form: Record<string, any>,
  userId: string,
  uploads?: IUploadForm[],
  removeFiles?: string[],
  singatures?: IAddSignature[],
  removeSignatures?: string[]
) {
  try {
    const uploadList =
      uploads?.map((upload) => ({
        field: upload.field,
        fileName: upload.file.name,
      })) || [];

    const payload: any = {
      ...form,
    };

    if (uploadList.length > 0) {
      payload.uploadList = uploadList;
    }

    if (removeFiles && removeFiles.length > 0) {
      payload.deleteList = removeFiles;
    }

    if (singatures && singatures.length > 0) {
      payload.signatures = singatures;
    }

    if (removeSignatures && removeSignatures.length > 0) {
      console.log('REMOVE SIGNATURES', removeSignatures);
      payload.signatureDeleteList = removeSignatures;
    }

    console.log('SENT EDIT FORM PAYLOAD ', payload);

    const { data } = await awsAxios.put(`${POSTPTLFAPI}/unit/${id}/form/${formId}`, {
      ...payload,
      updatedBy: userId,
    });

    console.log('Server Resonse FORM API EDIT', data);

    if ('message' in data) {
      return {
        success: false,
        message: data.message as string,
      };
    } else {
      // revalidatePath(`/unit/${encodeURIComponent(id)}`);

      if (uploads && Array.isArray(data.uploadUrls) && data.uploadUrls.length > 0) {
        const uploadUrls: IUploadUrl[] = data.uploadUrls;
        const dataAWS = await Promise.all(
          uploadUrls.map((upload) => {
            const uploadUrl = upload.uploadUrl;
            const file = uploads.find((file) => file.file.name === upload.fileName)?.file;
            if (!file) {
              throw new Error(`File not found for field: ${upload.field}`);
            }

            console.log(file.name, 'uploadUrl', uploadUrl);
            return axios.put(uploadUrl, file, {
              headers: {
                'Content-Type': file.type,
              },
            });
          })
        );

        console.log('AWS Response', dataAWS);
      }

      return {
        success: true,
        message: 'Form saved successfully',
        reviewerUploads: data.reviewerUploadUrls || undefined,
      };
    }
  } catch (error) {
    throw error;
  }
}
