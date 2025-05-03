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

  console.log("Form data", data);

  return data;
}