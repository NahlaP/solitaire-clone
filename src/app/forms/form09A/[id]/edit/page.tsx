import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form09AEditView } from "src/sections/forms/form09A/view";

export const metadata = {
    title: 'Edit Form 09A'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params: {id} }: Props ){

    const data = await getFormInformation(id, 17);

    if (!data) return <NotFoundView hideLayout />

    return <Form09AEditView unitId={id} data={data} />;
    
  }