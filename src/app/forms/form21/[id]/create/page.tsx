import { Form21CreateView } from "src/sections/forms/form21/view";


export const metadata = {
    title: 'Create Form 21'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form21CreatePage( { params }: Props ){
     const { id } = params;
     return <Form21CreateView unitId={id} />;
  }