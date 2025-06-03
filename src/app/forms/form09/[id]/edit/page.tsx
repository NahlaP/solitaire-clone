import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form09EditView } from "src/sections/forms/form09/view";

export const metadata = {
    title: 'Form 09 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 15);

    console.log("Form 09 data", data);
    if (!data) return <NotFoundView hideLayout />

    return <Form09EditView unitId={id} data={data} />;
  }