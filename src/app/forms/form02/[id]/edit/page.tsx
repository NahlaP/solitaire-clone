import { getFormInformation } from "src/lib/api";
import { Form02EditView } from "src/sections/forms/form02/view";

export const metadata = {
    title: "Edit Form 02"
  }
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 3);

    return <Form02EditView unitId={id} data={data} />;
  }
  