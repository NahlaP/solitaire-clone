import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form18EditView } from "src/sections/forms/form18/view";

export const metadata = {
    title: 'Edit Form 18'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params }: Props ){ 

    const data = await getFormInformation(params.id, 28);

    if (!data) return <NotFoundView hideLayout />

    return <Form18EditView unitId={params.id} data={data} />;
  }