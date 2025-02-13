import { Form09BCreateView } from "src/sections/forms/form09B/view";


export const metadata = {
    title: 'Create Form 09B'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form09BCreatePage( { params }: Props ){
     const { id } = params;
     return <Form09BCreateView unitId={id} />;
  }