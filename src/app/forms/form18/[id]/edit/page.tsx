import { Form18EditView } from "src/sections/forms/form18/view";

export const metadata = {
    title: 'Edit Form 18'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params }: Props ){
    return <Form18EditView unitId={params.id} />;
  }