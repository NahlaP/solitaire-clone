import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form05EditView } from "src/sections/forms/form05/view";

export const metadata = {
    title: 'Edit Form 05'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 9);

    console.log("Form 05 Edit Page Data: ", data);
    if (!data) return <NotFoundView hideLayout />

    return <Form05EditView unitId={id} data={data} />;
  }