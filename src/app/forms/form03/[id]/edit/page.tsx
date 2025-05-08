import { getFormInformation } from "src/lib/api";
import { Form03EditView } from "src/sections/forms/form03/view";

export const metadata = {
    title: 'Form 03 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 2);

    console.log("Form 03 Edit Page Data: ", data);

    return <Form03EditView unitId={id} data={data} />
  }