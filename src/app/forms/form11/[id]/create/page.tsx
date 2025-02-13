import { Form11CreateView } from "src/sections/forms/form11/view";


export const metadata = {
    title: 'Create Form 11'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form11CreatePage( { params }: Props ){
     const { id } = params;
     return <Form11CreateView unitId={id} />;
  }