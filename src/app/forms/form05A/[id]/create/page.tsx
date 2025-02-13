import { Form05ACreateView } from "src/sections/forms/form05A/view";


export const metadata = {
    title: 'Create Form 05A'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form05ACreatePage( { params }: Props ){
     const { id } = params;
     return <Form05ACreateView unitId={id} />;
  }