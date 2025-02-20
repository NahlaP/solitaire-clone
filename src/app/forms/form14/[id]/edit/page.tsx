import { Form14EditView } from "src/sections/forms/form14/view";

export const metadata = {
    title: 'Edit Form 14'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params }: Props ){
    return <Form14EditView unitId={params.id} />;
  }