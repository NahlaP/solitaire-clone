import { Form09CreateView } from "src/sections/forms/form09/view";


export const metadata = {
    title: 'Create Form 09'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form09CreatePage( { params }: Props ){
     const { id } = params;
     return <Form09CreateView unitId={id} />;
  }