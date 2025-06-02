import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form11EditView } from "src/sections/forms/form11/view";


export const metadata = {
    title: 'Form 11 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Form11CreatePage( { params }: Props ){
     const { id } = params;

    const data = await getFormInformation(id, 21);

    if (!data) return <NotFoundView hideLayout />;
     
     return <Form11EditView unitId={id} data={data} />;
  }