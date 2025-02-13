import { Form14CreateView } from "src/sections/forms/form14/view";


export const metadata = {
    title: 'Create Form 14'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form14CreatePage( { params }: Props ){
     const { id } = params;
     return <Form14CreateView unitId={id} />;
  }