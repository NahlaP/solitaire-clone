import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form06EditView } from "src/sections/forms/form06/view";

export const metadata = {
    title: 'Form 06 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default async function Page( { params:{id} }: Props ){

    const data = await getFormInformation(id, 10);

    if (!data) return <NotFoundView hideLayout />;

    return <Form06EditView unitId={id} data={data} />;
  }