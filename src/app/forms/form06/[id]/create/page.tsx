import { Form06CreateView } from "src/sections/forms/form06/view";


export const metadata = {
    title: 'Create Form 06'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form06CreatePage( { params }: Props ){
     const { id } = params;
     return <Form06CreateView unitId={id} />;
  }