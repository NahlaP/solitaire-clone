import { Form17CreateView } from "src/sections/forms/form17/view";


export const metadata = {
    title: 'Create Form 17'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form17CreatePage( { params }: Props ){
     const { id } = params;
     return <Form17CreateView unitId={id} />;
  }