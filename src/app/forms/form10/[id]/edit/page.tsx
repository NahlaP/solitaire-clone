import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form10EditView } from "src/sections/forms/form10/view";

export const metadata = {
    title: 'Edit Form 10'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 19);
    
    console.log("Form 10 Edit Data: ", data);

    if (!data) return <NotFoundView hideLayout />

    return <Form10EditView unitId={id} data={data} />;
  }