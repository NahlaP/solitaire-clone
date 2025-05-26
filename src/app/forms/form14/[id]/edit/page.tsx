import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form14EditView } from "src/sections/forms/form14/view";

export const metadata = {
    title: 'Edit Form 14'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params }: Props ){

    const data = await getFormInformation(params.id, 23);

    if (!data) return <NotFoundView hideLayout />

    return <Form14EditView unitId={params.id} data={data} />;
  }