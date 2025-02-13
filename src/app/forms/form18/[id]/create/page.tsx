import { Form18CreateView } from "src/sections/forms/form18/view";


export const metadata = {
    title: 'Create Form 18'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form18CreatePage( { params }: Props ){
     const { id } = params;
     return <Form18CreateView unitId={id} />;
  }