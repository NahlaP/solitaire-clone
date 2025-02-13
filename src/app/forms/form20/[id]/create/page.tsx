import { Form20CreateView } from "src/sections/forms/form20/view";


export const metadata = {
    title: 'Create Form 20'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form20CreatePage( { params }: Props ){
     const { id } = params;
     return <Form20CreateView unitId={id} />;
  }