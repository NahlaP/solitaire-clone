import { Form12CreateView } from "src/sections/forms/form12/view";


export const metadata = {
    title: 'Create Form 12'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form12CreatePage( { params }: Props ){
     const { id } = params;
     return <Form12CreateView unitId={id} />;
  }