import { Form10EditView } from "src/sections/forms/form10/view";

export const metadata = {
    title: 'Edit Form 10'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params: {id} }: Props ){
    return <Form10EditView unitId={id} />;
  }