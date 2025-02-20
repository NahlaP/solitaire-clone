import { Form11EditView } from "src/sections/forms/form11/view";


export const metadata = {
    title: 'Form 11 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form11CreatePage( { params }: Props ){
     const { id } = params;
     return <Form11EditView unitId={id} />;
  }