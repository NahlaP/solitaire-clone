import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form08EditView } from "src/sections/forms/form08/view/form08-edit-view";

export const metadata = {
    title: 'Edit Form 08'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async  function Page( { params:{id} }: Props ){

    const data = await getFormInformation(id, 16);

    if (!data) return <NotFoundView hideLayout />

    return <Form08EditView unitId={id} data={data} />;
  }