import { Form05CreateView } from "src/sections/forms/form05/view";


export const metadata = {
    title: 'Create Form 05'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form05CreatePage( { params }: Props ){
     const { id } = params;
     return <Form05CreateView unitId={id} />;
  }