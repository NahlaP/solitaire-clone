import { Form12EditView } from "src/sections/forms/form12/view";

export const metadata = {
    title: 'Edit Form 12'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params }: Props ){
    return <Form12EditView unitId={params.id} />;
  }