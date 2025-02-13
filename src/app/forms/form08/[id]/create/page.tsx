import { Form08CreateView } from "src/sections/forms/form08/view";


export const metadata = {
    title: 'Create Form 08'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form08CreatePage( { params }: Props ){
     const { id } = params;
     return <Form08CreateView unitId={id} />;
  }