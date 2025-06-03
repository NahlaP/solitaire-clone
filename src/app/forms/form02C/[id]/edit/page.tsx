import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form02CEditView } from "src/sections/forms/form02C/view";


export const metadata = {
    title: "Edit Form 02"
  }
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 12);

    if (!data) return <NotFoundView hideLayout />;

    return <Form02CEditView unitId={id} data={data} />;
  }
  