import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form02AEditView } from "src/sections/forms/form02A/view";

export const metadata = {
    title: "Edit Form 02"
  }
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 4);

    console.log(data);

    if (!data) return <NotFoundView hideLayout />;

    return <Form02AEditView unitId={id} data={data} />;
  }
  