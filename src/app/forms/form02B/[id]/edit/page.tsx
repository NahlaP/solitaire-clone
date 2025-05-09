import { getFormInformation } from "src/lib/api";
import { Form02BEditView } from "src/sections/forms/form02B/view";

export const metadata = {
    title: "Edit Form 02"
  }
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 6);

    console.log(data);

    return <Form02BEditView unitId={id} data={data} />;
  }
  