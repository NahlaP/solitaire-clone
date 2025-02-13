import { Form09ACreateView } from "src/sections/forms/form09A/view";


export const metadata = {
    title: 'Create Form 09A'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form09ACreatePage( { params }: Props ){
     const { id } = params;
     return <Form09ACreateView unitId={id} />;
  }