import { Form13ACreateView } from "src/sections/forms/form13A/view";


export const metadata = {
    title: 'Create Form 13A'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form13ACreatePage( { params }: Props ){
     const { id } = params;
     return <Form13ACreateView unitId={id} />;
  }