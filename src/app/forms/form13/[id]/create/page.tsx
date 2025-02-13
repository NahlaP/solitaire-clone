import { Form13CreateView } from "src/sections/forms/form13/view";


export const metadata = {
    title: 'Create Form 13'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form13CreatePage( { params }: Props ){
     const { id } = params;
     return <Form13CreateView unitId={id} />;
  }