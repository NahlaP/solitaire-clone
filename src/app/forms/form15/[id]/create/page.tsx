import { Form15CreateView } from "src/sections/forms/form15/view";


export const metadata = {
    title: 'Create Form 15'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form15CreatePage( { params }: Props ){
     const { id } = params;
     return <Form15CreateView unitId={id} />;
  }