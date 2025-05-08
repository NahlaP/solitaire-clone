import { MainDashboardView } from "src/sections/dashboard/view";
import { NotFoundView } from "src/sections/error";
import { baseURL } from "src/utils/aws-axios";

interface Props {
  params: { id: string };
}
export default async function Page({params: { id }}:Props) {

  const fetchPLTF = async ()  => {
    const response = await fetch(`${baseURL}/forms/unit/${id}/form/${1}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // cache: "no-cache"
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    return data;
  }

  const fetchPLTFData = await fetchPLTF();

  if (!fetchPLTFData) return (
    <NotFoundView
      hideLayout
    />
  )

  return (
    <MainDashboardView  data={fetchPLTFData} />
  )
}