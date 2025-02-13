import { Form16CreateView } from "src/sections/forms/form16/view";


export const metadata = {
    title: 'Create Form 16'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form16CreatePage( { params }: Props ){
     const { id } = params;
     return <Form16CreateView unitId={id} />;
  }