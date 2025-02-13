import { Form07CreateView } from "src/sections/forms/form07/view";


export const metadata = {
    title: 'Create Form 07'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form07CreatePage( { params }: Props ){
     const { id } = params;
     return <Form07CreateView unitId={id} />;
  }