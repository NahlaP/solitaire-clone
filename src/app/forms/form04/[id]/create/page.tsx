import { Form04CreateView } from "src/sections/forms/form04/view";


export const metadata = {
    title: 'Create Form 04'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form04CreatePage( { params }: Props ){
     const { id } = params;
     return <Form04CreateView unitId={id} />;
  }