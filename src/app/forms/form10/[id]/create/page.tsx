import { Form10CreateView } from "src/sections/forms/form10/view";


export const metadata = {
    title: 'Create Form 10'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form10CreatePage( { params }: Props ){
     const { id } = params;
     return <Form10CreateView unitId={id} />;
  }