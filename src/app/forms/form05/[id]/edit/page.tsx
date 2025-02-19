import { Form05EditView } from "src/sections/forms/form05/view";

export const metadata = {
    title: 'Edit Form 05'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params: {id} }: Props ){
    return <Form05EditView unitId={id} />;
  }